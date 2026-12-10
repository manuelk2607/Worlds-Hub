import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { migrationReceiptType } from '../packages/auth/migration-receipts.ts';
import { sessionEventMaxDelay, sessionRevocationPath } from '../packages/auth/session-revocation.ts';
import {
  identityDeletionConfig, NeonDeletionFailure, processAccountDeletion, pruneCompletedAccountDeletions,
  requestAccountDeletion, warnAccountDeletionRetry,
} from '../src/identity-deletion.ts';
import { migrationConfig, receiptErasureDigest, receiveMigrationReceipt } from '../src/migration-receipts.ts';
import { productionProjectSessionEventConfig, productionSessionServices } from '../src/project-session-events.ts';
import { sqliteD1 } from './sqlite-helper.ts';

const issuer = 'https://auth.example/worlds/auth';
const hub = 'https://worlds-hub.maki26.workers.dev';
const owner = 'owner-fixture';
const admin = 'admin-fixture';
const adminCookie = 'test-admin-cookie-fixture.a+b/c=';
const control = 'control-fixture';

async function deletionRecipients(binding: D1Database) {
  const { privateKey } = await generateKeyPair('EdDSA', { extractable: true });
  const clients = productionSessionServices.map(({ service }) => {
    const origin = `https://${service}.maki26.workers.dev`;
    return { clientId: service, name: service, redirects: [origin + '/auth/callback'], resource: origin + '/api' };
  });
  const projectConfig = productionProjectSessionEventConfig({
    WORLDS_SESSION_EVENT_PRIVATE_JWK: JSON.stringify({ kid: 'delete-fixture', ...await exportJWK(privateKey) }),
    ...Object.fromEntries(productionSessionServices.map(({ binding }) => [
      binding, { fetch: async () => new Response(null, { status: 202 }) },
    ])),
  }, hub, issuer, clients, binding)!;
  return { clients, projectConfig };
}

test('Neon deletion verifies the configured branch and separates the pilot from public mode', async t => {
  const { db, binding } = await sqliteD1();
  t.after(() => db.close());
  const { projectConfig } = await deletionRecipients(binding);
  const now = Date.now();
  const env = {
    IDENTITY_ACCOUNT_DELETION_ENABLED: 'pilot',
    IDENTITY_ACCOUNT_DELETION_PILOT: JSON.stringify({ subject: owner, expiresAt: now + 60_000 }),
    MIGRATION_RECEIPT_ERASURE_ENABLED: 'true',
    IDENTITY_DELETION_ISSUER: issuer,
    IDENTITY_DELETION_NEON_KEY: 'test-neon-management-key',
    IDENTITY_DELETION_NEON_PROJECT: 'project-fixture',
    IDENTITY_DELETION_NEON_BRANCH: 'br-fixture',
  };
  const configure = (changes: Partial<typeof env> & { IDENTITY_DELETION_ADMIN_SESSION?: string } = {}) =>
    identityDeletionConfig({ ...env, ...changes }, issuer, '', binding, projectConfig, now);
  assert.equal(configure({ IDENTITY_DELETION_NEON_KEY: undefined }), undefined);
  assert.equal(configure({ IDENTITY_DELETION_NEON_BRANCH: 'br-fixture/users' }), undefined);
  assert.equal(configure({ IDENTITY_DELETION_ADMIN_SESSION: adminCookie }), undefined);
  assert.equal(configure({ IDENTITY_ACCOUNT_DELETION_ENABLED: 'true' }), undefined);
  const publicMode = { IDENTITY_ACCOUNT_DELETION_ENABLED: 'true', IDENTITY_ACCOUNT_DELETION_PILOT: undefined };
  assert.equal(configure({ ...publicMode, IDENTITY_DELETION_NEON_KEY: undefined }), undefined);
  assert.equal(configure({ ...publicMode, IDENTITY_DELETION_ADMIN_SESSION: adminCookie }), undefined);
  const publicDeletion = configure(publicMode)!;
  assert.equal(publicDeletion.pilot, undefined);
  const deletion = configure()!;
  const calls: string[] = [];
  const targets: string[] = [];
  let branch = 'br-unrelated';
  let configurationRedirect = false;
  let deleteStatus = 404;
  const endpoint = 'https://console.neon.tech/api/v2/projects/project-fixture/branches/br-fixture/auth';
  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    assert.equal(request.headers.get('authorization'), `Bearer ${env.IDENTITY_DELETION_NEON_KEY}`);
    assert.equal(request.redirect, 'manual');
    calls.push(request.method);
    if (request.method === 'GET') {
      assert.equal(request.url, endpoint);
      if (configurationRedirect) return new Response(null, { status: 307, headers: { location: 'https://other.invalid/auth' } });
      return Response.json({ auth_provider: 'better_auth', branch_id: branch, base_url: issuer });
    }
    assert.equal(request.method, 'DELETE');
    assert.ok(request.url.startsWith(`${endpoint}/users/`));
    targets.push(request.url.slice(`${endpoint}/users/`.length));
    return new Response(null, { status: deleteStatus });
  });
  await assert.rejects(deletion.remove(control), /Invalid deletion target/);
  await assert.rejects(deletion.remove('../control'), /Invalid deletion target/);
  assert.deepEqual(calls, []);
  await assert.rejects(deletion.remove(owner), /does not match the Neon branch/);
  assert.deepEqual(calls, ['GET']);
  branch = 'br-fixture';
  configurationRedirect = true;
  await assert.rejects(deletion.remove(owner), { phase: 'integration', httpStatus: 307 });
  assert.deepEqual(calls, ['GET', 'GET']);
  configurationRedirect = false;
  await assert.rejects(deletion.remove(owner), { message: 'Provider deletion was not confirmed', phase: 'delete-user', httpStatus: 404 });
  deleteStatus = 307;
  await assert.rejects(deletion.remove(owner), { phase: 'delete-user', httpStatus: 307 });
  deleteStatus = 202;
  await assert.rejects(deletion.remove(owner), /deletion was not confirmed/);
  deleteStatus = 204;
  await deletion.remove(owner);
  await publicDeletion.remove(control);
  assert.deepEqual(calls, ['GET', 'GET', 'GET', 'DELETE', 'GET', 'DELETE', 'GET', 'DELETE', 'GET', 'DELETE', 'GET', 'DELETE']);
  assert.deepEqual(targets, [owner, owner, owner, owner, control]);
});

test('deletion retry diagnostics expose only a provider stage and HTTP status', t => {
  const warning = t.mock.method(console, 'warn', () => {});
  const failure = new NeonDeletionFailure('delete-user', 403);
  failure.cause = new Error('test-session-secret and test-account');
  warnAccountDeletionRetry(failure);
  warnAccountDeletionRetry(new Error('test-persistence-details'));
  assert.deepEqual(warning.mock.calls.map(call => call.arguments), [
    ['Identity deletion job needs a retry', { provider: 'Neon', phase: 'delete-user', httpStatus: 403 }],
    ['Identity deletion job needs a retry'],
  ]);
});

test('deletion confirms the exact target, recovers failed cleanup and fences late Hub writes', async t => {
  const { db, binding } = await sqliteD1();
  t.after(() => db.close());
  for (const file of [
    '0003_user_preferences.sql', '0004_migration_receipts.sql', '0005_hub_session_revocations.sql',
    '0006_project_session_revocation_delivery.sql', '0007_identity_deletion.sql', '0008_identity_receipt_erasure.sql',
  ]) db.exec(await readFile('migrations/' + file, 'utf8'));

  const { clients, projectConfig } = await deletionRecipients(binding);
  const now = Date.now();
  const expiresAt = now + 60 * 60_000;
  const pilotSecret = JSON.stringify({ subject: owner, expiresAt });
  const env = {
    IDENTITY_ACCOUNT_DELETION_ENABLED: 'pilot',
    IDENTITY_ACCOUNT_DELETION_PILOT: pilotSecret,
    MIGRATION_RECEIPT_ERASURE_ENABLED: 'true',
    IDENTITY_DELETION_ISSUER: issuer,
    IDENTITY_DELETION_ADMIN_SUBJECT: admin,
    IDENTITY_DELETION_ADMIN_SESSION: adminCookie,
  };
  const cookieSecret = 'test-only-cookie-key-at-least-32-characters';
  assert.equal(identityDeletionConfig({}, issuer, cookieSecret, binding, projectConfig), undefined);
  assert.equal(identityDeletionConfig({ ...env, MIGRATION_RECEIPT_ERASURE_ENABLED: 'false' }, issuer, cookieSecret, binding, projectConfig), undefined);
  assert.equal(identityDeletionConfig(env, 'https://foreign.example', cookieSecret, binding, projectConfig), undefined);
  assert.equal(identityDeletionConfig(env, issuer, cookieSecret, binding, { ...projectConfig, recipients: new Map() }), undefined);
  for (const invalidCookie of ['valid-looking-session-cookie%0A', 'valid-looking-session-cookie%253B', 'valid-looking-session-cookie;other=secret']) {
    assert.equal(identityDeletionConfig({ ...env, IDENTITY_DELETION_ADMIN_SESSION: invalidCookie }, issuer, cookieSecret, binding, projectConfig), undefined);
  }
  assert.ok(identityDeletionConfig({ ...env, IDENTITY_DELETION_ADMIN_SESSION: encodeURIComponent(adminCookie) }, issuer, cookieSecret, binding, projectConfig));
  const config = identityDeletionConfig(env, issuer, cookieSecret, binding, projectConfig)!;
  assert.deepEqual(config.pilot, { subject: owner, expiresAt });

  for (const badPilot of [undefined, '{', ...[
    { subject: owner, expiresAt: now }, { subject: owner, expiresAt: now + 90 * 60_000 + 1 },
    { subject: admin, expiresAt: now + 60_000 },
  ].map(pilot => JSON.stringify(pilot))]) {
    assert.equal(identityDeletionConfig({ ...env, IDENTITY_ACCOUNT_DELETION_PILOT: badPilot }, issuer, cookieSecret, binding, projectConfig, now), undefined);
  }
  assert.equal(identityDeletionConfig({ ...env, IDENTITY_ACCOUNT_DELETION_ENABLED: 'true', IDENTITY_ACCOUNT_DELETION_PILOT: undefined }, issuer, cookieSecret, binding, projectConfig, now), undefined);
  await assert.rejects(requestAccountDeletion(config, control, now), /Invalid deletion target/);
  await assert.rejects(config.remove(control), /Invalid deletion target/);
  db.prepare('INSERT INTO identity_deletion_jobs (issuer,subject,requested_at,next_attempt) VALUES (?,?,?,?)').run(issuer, control, now - 1, now - 1);
  assert.equal(await processAccountDeletion(config, now), false);
  await requestAccountDeletion(config, owner, now);
  assert.equal(await processAccountDeletion(config, expiresAt, owner), false);
  assert.deepEqual(db.prepare('SELECT subject,next_attempt FROM identity_deletion_jobs ORDER BY next_attempt').all().map(({subject,next_attempt})=>[subject,next_attempt]), [
    [control, now - 1], [owner, now],
  ]);
  db.prepare('DELETE FROM identity_deletion_jobs WHERE subject=?').run(control);
  const users = new Set([admin, owner, control]);
  const removals: string[] = [];
  let providerRole = 'user';
  t.mock.method(globalThis, 'fetch', async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    const url = new URL(request.url);
    assert.ok(url.href.startsWith(issuer + '/'));
    assert.ok(request.headers.get('cookie')?.endsWith('=' + encodeURIComponent(adminCookie)));
    if (url.pathname.endsWith('/get-session')) {
      return Response.json({ user: { id: admin, role: providerRole }, session: { userId: admin } });
    }
    if (url.pathname.endsWith('/admin/list-users')) {
      assert.equal(url.searchParams.get('filterField'), 'id');
      assert.equal(url.searchParams.get('filterValue'), owner);
      const matches = users.has(owner) ? [{ id: owner }] : [];
      return Response.json({ users: matches, total: matches.length });
    }
    assert.ok(url.pathname.endsWith('/admin/remove-user'));
    const { userId } = await request.json() as { userId: string };
    assert.equal(userId, owner);
    removals.push(userId);
    users.delete(userId);
    return Response.json({ success: true });
  });

  const insertSession = db.prepare('INSERT INTO auth_sessions (id,issuer,subject,payload,expires) VALUES (?,?,?,?,?)');
  const preference = db.prepare('INSERT INTO user_preferences VALUES (?,?,?,?)');
  const receipt = db.prepare('INSERT INTO migration_receipts VALUES (?,?,?,?,?,?,?)');
  const accountRef = (subject: string) => (subject === owner ? 'a' : 'b').repeat(64);
  for (const subject of [owner, control]) {
    insertSession.run(subject, issuer, subject, '{}', now + 1000);
    preference.run(issuer, subject, 'en', now);
    receipt.run('it-worlds', issuer, subject, accountRef(subject), 1, 'confirmed', now);
  }
  await assert.rejects(requestAccountDeletion(config, admin, now));
  await requestAccountDeletion(config, owner, now);
  await requestAccountDeletion(config, owner, now + 1);
  assert.equal(await processAccountDeletion(config, now, control), false);
  assert.equal(await processAccountDeletion(config, now), false);
  await assert.rejects(processAccountDeletion(config, now, owner), /administration is unavailable/);
  assert.deepEqual(removals, []);
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM erased_identity_receipts').get()?.total, 0);
  assert.equal(await processAccountDeletion(config, now + 1, owner), false);

  providerRole = 'admin';
  db.exec(`CREATE TRIGGER simulate_store_failure BEFORE DELETE ON migration_receipts
    BEGIN SELECT RAISE(ABORT, 'simulated storage failure'); END;`);
  const retry = now + 10 * 60_000;
  await assert.rejects(processAccountDeletion(config, retry, owner), /simulated storage failure/);
  assert.deepEqual(removals, [owner]);
  assert.ok(db.prepare('SELECT 1 FROM auth_sessions WHERE subject=?').get(owner));
  assert.equal(db.prepare('SELECT removed_at FROM identity_deletion_jobs').get()?.removed_at, null);
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM project_session_revocation_delivery').get()?.total, 0);
  assert.equal(db.prepare('SELECT subject_digest FROM erased_identity_receipts').get()?.subject_digest,
    await receiptErasureDigest(issuer, owner));

  db.exec('DROP TRIGGER simulate_store_failure');
  // The provider may be unavailable when the Hub retries its local cleanup.
  providerRole = 'user';
  const finalAttempt = retry + 10 * 60_000;
  assert.equal(await processAccountDeletion({ ...config, pilot: undefined }, finalAttempt), true);
  assert.equal(await processAccountDeletion(config, finalAttempt, owner), false);
  assert.deepEqual(removals, [owner]);
  assert.deepEqual([...users], [admin, control]);
  for (const table of ['auth_sessions', 'user_preferences', 'migration_receipts']) {
    assert.deepEqual(db.prepare(`SELECT subject FROM ${table}`).all().map(row => row.subject), [control]);
  }
  const deliveries = db.prepare('SELECT audience,subject FROM project_session_revocation_delivery ORDER BY audience').all();
  assert.deepEqual(deliveries.map(row => row.audience), clients.map(client => new URL(client.resource).origin + sessionRevocationPath).sort());
  assert.ok(deliveries.every(row => row.subject === owner));
  assert.throws(() => insertSession.run('late', issuer, owner, '{}', finalAttempt + 1000), /Worlds identity removed/);
  assert.throws(() => preference.run(issuer, owner, 'de', finalAttempt), /Worlds identity removed/);
  assert.equal(receipt.run('it-worlds', issuer, owner, accountRef(owner), 2, 'confirmed', finalAttempt).changes, 0);
  await pruneCompletedAccountDeletions(config, finalAttempt + sessionEventMaxDelay + 1000);
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM identity_deletion_jobs').get()?.total, 1);
  db.exec('DELETE FROM project_session_revocation_delivery');
  await pruneCompletedAccountDeletions(config, finalAttempt + sessionEventMaxDelay + 1000);
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM identity_deletion_jobs').get()?.total, 0);
  const markers = db.prepare('SELECT subject_digest FROM erased_identity_receipts').all();
  assert.deepEqual(markers.map(row => row.subject_digest), [await receiptErasureDigest(issuer, owner)]);
  assert.doesNotMatch(JSON.stringify(markers), /owner-fixture|auth\.example/);

  const signingKey = await generateKeyPair('EdDSA', { extractable: true });
  const kid = 'receipt-fixture';
  const migration = migrationConfig({
    MIGRATION_RECEIPTS_ENABLED: 'true', MIGRATION_RECEIPT_ERASURE_ENABLED: 'true',
    MIGRATION_RECEIPT_KEYS: JSON.stringify({ 'it-worlds': { kid, ...await exportJWK(signingKey.publicKey) } }),
  }, hub, issuer, binding)!;
  async function deliver(subject: string) {
    const url = hub + '/api/migrations/receipts/it-worlds';
    const body = await new SignJWT({ identity_issuer: issuer, account_ref: accountRef(subject), revision: 2, state: 'confirmed' })
      .setProtectedHeader({ alg: 'EdDSA', typ: migrationReceiptType, kid })
      .setIssuer('https://it-worlds.maki26.workers.dev').setAudience(url).setSubject(subject)
      .setIssuedAt().setExpirationTime('4m').sign(signingKey.privateKey);
    return receiveMigrationReceipt(new Request(url, { method: 'POST', headers: { 'content-type': 'application/jwt' }, body }), migration);
  }
  assert.deepEqual(await (await deliver(owner)).json(), { result: 'stale' });
  assert.deepEqual(await (await deliver(control)).json(), { result: 'stored' });
  assert.equal(db.prepare('SELECT revision FROM migration_receipts WHERE subject=?').get(control)?.revision, 2);
  assert.equal(db.prepare('SELECT 1 FROM migration_receipts WHERE subject=?').get(owner), undefined);
});
