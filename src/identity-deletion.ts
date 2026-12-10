import { createAuthServer, NEON_AUTH_SESSION_COOKIE_NAME, resolveNeonAuthLogging } from '@neon/auth/server';
import { sessionEventMaxDelay, sessionRevocationPath } from '../packages/auth/session-revocation.ts';
import { revokeHubSessionStatements } from './hub-session-revocation.ts';
import { receiptErasureDigest, type ReceiptErasureEnv } from './migration-receipts.ts';
import type { ProjectSessionEvents } from './project-session-events.ts';
import { projects } from './projects.ts';

export interface IdentityDeletionEnv extends ReceiptErasureEnv {
  IDENTITY_ACCOUNT_DELETION_ENABLED?: string;
  IDENTITY_ACCOUNT_DELETION_PILOT?: string;
  IDENTITY_DELETION_ISSUER?: string;
  IDENTITY_DELETION_ADMIN_SUBJECT?: string;
  IDENTITY_DELETION_ADMIN_SESSION?: string;
  IDENTITY_DELETION_NEON_KEY?: string;
  IDENTITY_DELETION_NEON_PROJECT?: string;
  IDENTITY_DELETION_NEON_BRANCH?: string;
}

interface DeletionPilot { subject: string; expiresAt: number }

export interface IdentityDeletion {
  issuer: string;
  db: D1Database;
  projects: ProjectSessionEvents;
  adminSubject?: string;
  pilot?: DeletionPilot;
  remove(subject: string): Promise<void>;
}

type AdminResult<T> = { data: T | null; error: unknown };
type AdminApi = {
  listUsers(input: { query: { filterField: string; filterOperator: 'eq'; filterValue: string; limit: number } }):
    Promise<AdminResult<{ users: { id: string }[]; total: number }>>;
  removeUser(input: { userId: string }): Promise<AdminResult<unknown>>;
};

const validSubject = (id: string) => /^[A-Za-z0-9_-]{1,256}$/.test(id);
const quiet = resolveNeonAuthLogging({ logLevel: 'silent' });

export function parseDeletionPilot(raw: string | undefined, now = Date.now()): DeletionPilot | undefined {
  if (!raw) return;
  try {
    const { subject, expiresAt } = JSON.parse(raw) as Partial<DeletionPilot>;
    if (typeof subject === 'string' && validSubject(subject) && typeof expiresAt === 'number' &&
      Number.isSafeInteger(expiresAt) && expiresAt > now && expiresAt <= now + 90 * 60_000) return { subject, expiresAt };
  } catch { return; }
}

export function deletionAllows(config: Pick<IdentityDeletion, 'adminSubject' | 'pilot'>, subject: string, now = Date.now()) {
  return validSubject(subject) && subject !== config.adminSubject &&
    (!config.pilot || (config.pilot.subject === subject && config.pilot.expiresAt > now));
}

function providerSessionCookie(value: string | undefined) {
  if (!value || value.length > 1536) return;
  try {
    // Neon SDK callbacks expose the decoded cookie, while browser headers use its wire form.
    const decoded = decodeURIComponent(value);
    if (/^[A-Za-z0-9_.=+/_-]{20,512}$/.test(decoded)) return encodeURIComponent(decoded);
  } catch { return; }
}

export class NeonDeletionFailure extends Error {
  readonly phase: 'integration' | 'delete-user';
  readonly httpStatus?: number;

  constructor(phase: 'integration' | 'delete-user', httpStatus?: number) {
    super(phase === 'integration' ? 'Deletion administration is unavailable' : 'Provider deletion was not confirmed');
    this.phase = phase;
    this.httpStatus = httpStatus;
  }
}

export function accountDeletionDiagnostic(error: unknown) {
  if (!(error instanceof NeonDeletionFailure)) return 'HUB_DELETION';
  const phase = error.phase === 'integration' ? 'NEON_INTEGRATION' : 'NEON_DELETE_USER';
  return error.httpStatus === undefined ? phase : `${phase} HTTP ${error.httpStatus}`;
}

export function warnAccountDeletionRetry(error: unknown) {
  const marker = 'Identity deletion job needs a retry';
  if (error instanceof NeonDeletionFailure) {
    console.warn(marker, { provider: 'Neon', phase: error.phase, httpStatus: error.httpStatus ?? null });
    return;
  }
  console.warn(marker);
}

export function neonDeletionClient(env: IdentityDeletionEnv, issuer: string) {
  const { IDENTITY_DELETION_NEON_KEY: key, IDENTITY_DELETION_NEON_PROJECT: project,
    IDENTITY_DELETION_NEON_BRANCH: branch } = env;
  if (!key || !/^[\x21-\x7e]{16,512}$/.test(key) || !project || !/^[a-z0-9-]{1,63}$/.test(project) ||
      !branch || !/^br-[a-z0-9-]{1,60}$/.test(branch)) return;
  const endpoint = `https://console.neon.tech/api/v2/projects/${project}/branches/${branch}/auth`;
  const headers = { authorization: `Bearer ${key}`, accept: 'application/json' };
  async function providerRequest(url: string, method: 'GET' | 'DELETE') {
    try {
      // Workers supports manual redirects. Both callers reject redirect statuses.
      return await fetch(url, { method, headers, redirect: 'manual', signal: AbortSignal.timeout(8000) });
    } catch {
      throw new NeonDeletionFailure(method === 'GET' ? 'integration' : 'delete-user');
    }
  }
  async function verifyIntegration() {
    const config = await providerRequest(endpoint, 'GET');
    if (!config.ok) throw new NeonDeletionFailure('integration', config.status);
    const integration = await config.json() as { auth_provider?: string; branch_id?: string; base_url?: string } | null;
    if (integration?.auth_provider !== 'better_auth' || integration.branch_id !== branch || integration.base_url !== issuer) {
      throw new Error('Deletion issuer does not match the Neon branch');
    }
  }
  return {
    verifyIntegration,
    async remove(subject: string, stillAllowed: () => boolean) {
      await verifyIntegration();
      if (!validSubject(subject) || !stillAllowed()) throw new Error('Invalid deletion target');
      const result = await providerRequest(`${endpoint}/users/${subject}`, 'DELETE');
      // A generic 404 does not establish that the account is absent.
      if (result.status !== 200 && result.status !== 204) throw new NeonDeletionFailure('delete-user', result.status);
    },
  };
}

export function identityDeletionConfig(
  env: IdentityDeletionEnv, issuer: string, cookieSecret: string,
  db: D1Database, recipients: ProjectSessionEvents | undefined, now = Date.now(),
): IdentityDeletion | undefined {
  const adminSubject = env.IDENTITY_DELETION_ADMIN_SUBJECT;
  const adminSession = providerSessionCookie(env.IDENTITY_DELETION_ADMIN_SESSION);
  const mode = env.IDENTITY_ACCOUNT_DELETION_ENABLED;
  const pilot = parseDeletionPilot(env.IDENTITY_ACCOUNT_DELETION_PILOT, now);
  const hasManagementConfig = [env.IDENTITY_DELETION_NEON_KEY, env.IDENTITY_DELETION_NEON_PROJECT,
    env.IDENTITY_DELETION_NEON_BRANCH].some(value => value !== undefined);
  const neon = neonDeletionClient(env, issuer);
  // A stale pilot setting must never broaden access to the full directory.
  if ((mode === 'pilot' ? !pilot || pilot.subject === adminSubject : mode !== 'true' || !neon || env.IDENTITY_ACCOUNT_DELETION_PILOT !== undefined) ||
      env.MIGRATION_RECEIPT_ERASURE_ENABLED !== 'true' ||
      env.IDENTITY_DELETION_ISSUER !== issuer ||
      (hasManagementConfig
        ? !neon || adminSubject !== undefined || env.IDENTITY_DELETION_ADMIN_SESSION !== undefined
        : !adminSubject || !validSubject(adminSubject) || !adminSession) ||
      recipients?.identityIssuer !== issuer || recipients.db !== db) return;
  const expected = projects.flatMap(project => project.url ? [new URL(project.url).origin + sessionRevocationPath] : []);
  if (recipients.audiences.length !== expected.length ||
      !expected.every(audience => recipients.audiences.includes(audience) && recipients.recipients?.has(audience))) return;
  return {
    issuer, db, projects: recipients, adminSubject, pilot,
    async remove(subject) {
      const stillAllowed = () => deletionAllows({ adminSubject, pilot }, subject);
      if (!stillAllowed()) throw new Error('Invalid deletion target');
      if (neon) return neon.remove(subject, stillAllowed);
      const admin = createAuthServer({
        baseUrl: issuer, cookieSecret, sessionDataTtl: 1, log: quiet,
        context: () => ({
          getCookies: () => NEON_AUTH_SESSION_COOKIE_NAME + '=' + adminSession,
          setCookie: () => {},
          getOrigin: () => new URL(issuer).origin,
          getHeader: () => null,
          getFramework: () => 'worlds-hub',
        }),
      });
      const session = await admin.getSession({ query: { disableCookieCache: true, disableRefresh: true } });
      const user = session.data?.user as { id: string; role?: unknown } | undefined;
      if (session.error || user?.id !== adminSubject || session.data?.session?.userId !== adminSubject ||
          typeof user?.role !== 'string' || !user.role.split(',').includes('admin')) {
        throw new Error('Deletion administration is unavailable');
      }
      const api = admin.admin as AdminApi;
      const exists = async () => {
        const result = await api.listUsers({ query: { filterField: 'id', filterOperator: 'eq', filterValue: subject, limit: 2 } });
        const { users, total } = result.data ?? {};
        if (result.error || !Array.isArray(users) || total !== users.length ||
            users.length > 1 || users.some(row => row.id !== subject)) throw new Error('Deletion target lookup failed');
        return users.length === 1;
      };
      if (!(await exists())) return;
      if (!stillAllowed()) throw new Error('Invalid deletion target');
      const result = await api.removeUser({ userId: subject });
      if (result.error || await exists()) throw new Error('Provider deletion was not confirmed');
    },
  };
}

export async function requestAccountDeletion(config: IdentityDeletion, subject: string, now = Date.now()) {
  if (!deletionAllows(config, subject, now)) throw new Error('Invalid deletion target');
  await config.db.prepare(`INSERT INTO identity_deletion_jobs (issuer,subject,requested_at,next_attempt)
    VALUES (?,?,?,?) ON CONFLICT(issuer,subject) DO NOTHING`).bind(config.issuer,subject,now,now).run();
}

export async function processAccountDeletion(config: IdentityDeletion, now = Date.now(), target?: string) {
  // A scoped pilot requires a fresh confirmation through the account route.
  if (config.pilot && target === undefined) return false;
  if (target !== undefined && !deletionAllows(config, target, now)) return false;
  // Keep the lock long enough for an in-flight provider request.
  const job = await config.db.prepare(`UPDATE identity_deletion_jobs SET next_attempt=?
    WHERE issuer=? AND subject=(SELECT subject FROM identity_deletion_jobs
      WHERE issuer=? AND removed_at IS NULL AND next_attempt<=? AND (? IS NULL OR subject=?)
      ORDER BY requested_at LIMIT 1)
    RETURNING subject`).bind(now + 10 * 60_000,config.issuer,config.issuer,now,target??null,target??null).first<{subject:string}>();
  if (!job) return false;
  const erasedDigest = await receiptErasureDigest(config.issuer,job.subject);
  const providerRemoved = await config.db.prepare('SELECT 1 FROM erased_identity_receipts WHERE subject_digest=?')
    .bind(erasedDigest).first();
  if (!providerRemoved) {
    await config.remove(job.subject);
    // Keep confirmed provider removal even if local cleanup needs another attempt.
    await config.db.prepare('INSERT OR IGNORE INTO erased_identity_receipts(subject_digest) VALUES (?)').bind(erasedDigest).run();
  }
  const finishedAt = Math.max(now,Date.now());
  await config.db.batch([
    config.db.prepare(`UPDATE identity_deletion_jobs SET removed_at=?
      WHERE issuer=? AND subject=? AND removed_at IS NULL`).bind(finishedAt,config.issuer,job.subject),
    ...revokeHubSessionStatements(config.db,config.issuer,job.subject,finishedAt,config.projects),
    config.db.prepare('DELETE FROM user_preferences WHERE issuer=? AND subject=?').bind(config.issuer,job.subject),
    config.db.prepare('DELETE FROM migration_receipts WHERE identity_issuer=? AND subject=?').bind(config.issuer,job.subject),
  ]);
  return true;
}

export async function pruneCompletedAccountDeletions(config: Pick<IdentityDeletion, 'db' | 'issuer' | 'pilot'>, now: number) {
  const target = config.pilot?.subject ?? null;
  await config.db.prepare(`DELETE FROM identity_deletion_jobs WHERE rowid IN (
    SELECT job.rowid FROM identity_deletion_jobs job
    WHERE job.issuer=? AND job.removed_at<?
      AND (? IS NULL OR job.subject=?)
      AND NOT EXISTS (SELECT 1 FROM project_session_revocation_delivery pending
        WHERE pending.identity_issuer=job.issuer AND pending.subject=job.subject)
    ORDER BY removed_at LIMIT 100)`).bind(config.issuer,now-sessionEventMaxDelay,target,target).run();
}
