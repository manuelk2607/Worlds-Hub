-- Initial migration for a new World's own PostgreSQL database.
-- The application's migration owner creates these tables and grants its runtime role access.
CREATE TABLE public.worlds_auth_transactions (
  id text PRIMARY KEY,
  payload jsonb NOT NULL,
  expires bigint NOT NULL
);
CREATE INDEX worlds_auth_transactions_expiry ON public.worlds_auth_transactions (expires);

CREATE TABLE public.worlds_auth_sessions (
  id text PRIMARY KEY,
  issuer text NOT NULL,
  subject text NOT NULL,
  sid text,
  payload jsonb NOT NULL,
  expires bigint NOT NULL
);
CREATE INDEX worlds_auth_sessions_identity ON public.worlds_auth_sessions (issuer, subject, sid);
CREATE INDEX worlds_auth_sessions_expiry ON public.worlds_auth_sessions (expires);

CREATE TABLE public.worlds_auth_replays (
  id text PRIMARY KEY,
  expires bigint NOT NULL
);
CREATE INDEX worlds_auth_replays_expiry ON public.worlds_auth_replays (expires);

CREATE TABLE public.worlds_session_revocations (
  issuer text NOT NULL,
  subject text NOT NULL,
  revoked_through bigint NOT NULL,
  PRIMARY KEY (issuer, subject)
);

REVOKE ALL ON public.worlds_auth_transactions, public.worlds_auth_sessions,
  public.worlds_auth_replays, public.worlds_session_revocations FROM PUBLIC;
