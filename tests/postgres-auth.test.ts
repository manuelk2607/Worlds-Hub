import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { backchannelLogout, callback, logout, session, startLoginLink } from '../packages/auth/oidc.ts';
import { PostgresAuthStore } from '../packages/auth/postgres-store.ts';
import { cookieHeader, provider } from './helpers.ts';

test('a new World can run the standard auth flow with the SDK schema and a limited Postgres role', async t => {
  const db = new PGlite();
  try {
    await db.exec(await readFile('packages/auth/postgres-session-schema.sql', 'utf8'));
    await db.exec(`
      CREATE ROLE project_runtime;
      CREATE ROLE unrelated_runtime;
      GRANT USAGE ON SCHEMA public TO project_runtime, unrelated_runtime;
      GRANT SELECT, INSERT, DELETE ON public.worlds_auth_transactions, public.worlds_auth_sessions TO project_runtime;
      GRANT SELECT, INSERT ON public.worlds_auth_replays TO project_runtime;
      GRANT SELECT, INSERT, UPDATE ON public.worlds_session_revocations TO project_runtime;
      SET ROLE unrelated_runtime;
    `);
    for (const table of ['worlds_auth_transactions', 'worlds_auth_sessions', 'worlds_auth_replays', 'worlds_session_revocations']) {
      await assert.rejects(db.query(`SELECT 1 FROM public.${table}`), { code: '42501' });
    }
    await db.exec('RESET ROLE; SET ROLE project_runtime;');
    await assert.rejects(db.query('DELETE FROM public.worlds_session_revocations'), { code: '42501' });

    const store = new PostgresAuthStore(async (sql, params) =>
      (await db.query<Record<string, unknown>>(sql, params)).rows, true);
    const idp = await provider('EdDSA');
    t.mock.method(globalThis, 'fetch', idp.fetch);
    const config = {
      ...idp.config('https://new-world.test'),
      store,
      returnPaths: ['/spiel', '/en/play'],
      signedOutPaths: { de: '/spiel', en: '/en/play' },
      localePreference: {
        service: { async getLocale() { return 'en' as const; } },
        returnPath: () => '/en/play',
      },
    };
    const signIn = async () => {
      const start = await startLoginLink(new Request(config.origin + '/auth/start?next=/spiel', {
        headers: { 'sec-fetch-mode': 'navigate', 'sec-fetch-dest': 'document' },
      }), config);
      const request = new Request(idp.authorize(start.headers.get('location')!), {
        headers: { cookie: cookieHeader(start) },
      });
      const response = await callback(request, config);
      assert.equal(response.status, 303);
      assert.equal(response.headers.get('location'), '/en/play');
      assert.ok(response.headers.getSetCookie().some(cookie => cookie.startsWith('__Host-worlds-locale=en;')));
      await assert.rejects(callback(request, config), /Expired transaction/);
      return cookieHeader(response);
    };

    let cookie = await signIn();
    const browser = () => new Request(config.origin, { headers: { cookie } });
    const signedIn = await session(browser(), config);
    assert.equal(signedIn?.sub, 'user-1');
    const signOut = await logout(new Request(config.origin + '/auth/logout?locale=en', {
      method: 'POST',
      headers: { cookie, origin: config.origin },
      body: new URLSearchParams({ csrf: signedIn!.csrf }),
    }), config);
    assert.equal(signOut.status, 303);
    assert.equal(signOut.headers.get('location'), '/en/play');
    assert.equal(await session(browser(), config), null);

    cookie = await signIn();
    assert.ok(await session(browser(), config));
    const logoutToken = await idp.logoutToken();
    const backchannelRequest = () => new Request(config.origin + '/auth/backchannel-logout', {
      method: 'POST',
      body: new URLSearchParams({ logout_token: logoutToken }),
    });
    assert.equal((await backchannelLogout(backchannelRequest(), config)).status, 200);
    assert.equal(await session(browser(), config), null);
    await assert.rejects(backchannelLogout(backchannelRequest(), config), /Replay/);

    cookie = await signIn();
    await store.applySessionRevocation({
      eventId: 'hub-revocation-fixture',
      identityIssuer: config.issuer,
      subject: 'user-1',
      revokedThrough: Date.now(),
    });
    assert.equal(await session(browser(), config), null);
  } finally {
    await db.close();
  }
});
