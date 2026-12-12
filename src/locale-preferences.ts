import type { Locale } from './i18n/core.ts';

export async function readLocalePreference(db: D1Database, issuer: string, subject: string): Promise<Locale | null> {
 const row = await db.prepare('SELECT locale FROM user_preferences WHERE issuer = ? AND subject = ?')
  .bind(issuer, subject).first<{ locale: string }>();
 return row?.locale === 'de' || row?.locale === 'en' ? row.locale : null;
}

export async function localeForWorld(env: {
 AUTH_ENABLED?: string;
 OIDC_ISSUER?: string;
 AUTH_DB?: D1Database;
}, issuer: string, subject: string): Promise<Locale | null> {
 if (env.AUTH_ENABLED !== 'true' || !env.AUTH_DB || !issuer || issuer !== env.OIDC_ISSUER ||
     typeof subject !== 'string' || subject.length === 0 || subject.length > 255) return null;
 return readLocalePreference(env.AUTH_DB, issuer, subject);
}
