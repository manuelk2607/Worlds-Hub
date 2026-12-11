# Central account lifecycle acceptance

Status: 2026-12-11. The release evidence below covers the existing Managed
Better Auth identity, project IDs, and production account lifecycle.

| Capability | Evidence | Remaining acceptance |
| --- | --- | --- |
| Registration, email verification, Hub login | User-confirmed OTP and real production callbacks for Hub and all four worlds. The owner confirmed access to the four linked project profiles. | Account migrations still awaiting ownership proof are tracked in the [migration inventory](MIGRATION-INVENTORY.md). |
| Password change | Native QA API preserves the subject, rejects the old password and revokes a second session. The Hub reuses the project sign-out queue after a successful change. Signed delivery, retry, and fresh sign-in UI were tested locally. | Authenticated end-to-end verification against all four production receivers |
| Password bounds | Native QA rejects 129 characters with `PASSWORD_TOO_LONG`; no account created. Hub rejects oversized credentials before forwarding them; accepts existing eight-character logins unchanged | Verified in deployed `504ec19`; new passwords require 12 characters, maximum 128. Both browsers passed locally with simulated responses; CI and live checks passed |
| Password reset | Actual signed QA delivery and native reset passed: one-use token, stable subject, old password denied, both old provider sessions revoked, unrelated account preserved. Browser/BFF acceptance passed against the real QA provider (Chromium DE, WebKit EN, 320 px). | After sign-in with the new password, the Hub directs the user to the separate all-device logout action to end existing project sessions. |
| Self-deletion | The scoped production pilot passed with the project-scoped Neon key on 2026-12-10. The test confirmed removal of the test account and its session, preservation of both control accounts, and acknowledgement from the four project receivers. The approved public release followed that day. | A lost provider response before the local confirmation is saved still requires reconciliation if Neon never returns a success status. |
| Cross-project logout | Native SDK `revokeSessions()` revoked both sessions of an ordinary test account while preserving the control. The owner confirmed sign-out in all four production worlds after reload. The scoped deletion pilot also confirmed delivery to all four production receivers. | Authenticated four-world end-to-end testing for password change and reset remains tracked separately. |

## Provider configuration limits

The OpenAPI listing by itself does not establish that a provider option is
enabled. [Neon's Admin documentation](https://neon.com/docs/auth/guides/plugins/admin)
requires an admin role for Admin APIs.
The managed [user management guide](https://neon.com/docs/auth/guides/user-management)
documents password changes and currently lists email address changes as unsupported.

On 2026-11-25 the existing QA and production issuers both advertised
`/delete-user` in OpenAPI and returned 401 for an unauthenticated request.
Better Auth 1.7.16 runs its session check before testing whether self-deletion
is enabled. This result therefore does not supersede the earlier authenticated
QA 404. The current [Neon CLI options](https://neon.com/docs/cli/neon-auth#configuration)
document no self-deletion switch, while the
[Neon management API](https://neon.com/docs/auth/guides/manage-auth-api)
documents branch-user administration. Keep the existing release gate until
the provider confirms a supported activation path or a scoped operator
credential is approved. Repeat an authenticated probe only if the provider
configuration or support changes.

After a successful password change, the production Hub revokes existing Hub
sessions and atomically queues signed revocations for the four worlds. The
browser starts a fresh central sign-in with the new password so that a
replacement session from the same revocation second cannot reestablish
older project access. The UI reports any outstanding project acknowledgement.

For the remaining production browser check, use a distinct, email-verified
test identity in a private window. Each project's OIDC callback establishes
a local session before profile creation or linking. Open the four sign-in
flows and verify those sessions before changing the test password in the Hub.
Reload each existing project tab before starting any fresh sign-in and verify
that it offers sign-in again. Music-Worlds and IT-Worlds expose the session
state at `/api/worlds/status`. Sprachwelten and Slop Urself show it on
`/auth/worlds`. The test needs neither project profile writes nor HF access.

Apply D1 migrations 0007 and 0008 before turning on
`MIGRATION_RECEIPT_ERASURE_ENABLED`. Verify receipt acceptance for other
identities before enabling `IDENTITY_ACCOUNT_DELETION_ENABLED`. The deletion
transaction stores a domain-separated SHA-256 digest of issuer and subject,
removes the receipt, and queues project revocations together. The digest is
pseudonymous and stays in D1 after the job is cleaned up because a project
may generate a fresh signature for an older queued receipt. The production
configuration keeps receipt erasure enabled when new deletions are disabled.
Any Worker rollback after a deletion must preserve the guard and its D1 data.
The confirmation is bound to the identity shown in the browser. If a separate
tab switched accounts, the Hub requests a fresh sign-in before accepting it.

The native `revokeSessions()` method uses the account's existing session.
In the already expiring Sprachwelten QA branch `br-twilight-river-ba9t32rl`,
it returned 200 and revoked both own sessions while a separate account's
session stayed valid. The final aggregate check found two synthetic accounts
with zero active sessions in that branch. No role or provider setting changed.

The Hub implementation uses migration 0005 and
`IDENTITY_DEVICE_SIGN_OUT_ENABLED=true` with matching Hub and managed issuers.
The action verifies the subject without a cache refresh, records a short-lived
Hub revocation marker and atomically removes that subject's Hub sessions
before asking the provider to revoke its native sessions. The database rejects
late callbacks with an older or missing signed authentication time for that
subject. Existing sessions for other accounts remain valid. Provider failure
returns partial completion and preserves the browser's native session for a
retry. The migrations are deployed. The general action is active and the
owner confirmed that all four project sessions ended after reloading.

For connected projects, migration 0006 stores pending deliveries atomically
with the Hub revocation. Each deployment selects the registered recipients
for its scope and supplies `WORLDS_SESSION_EVENT_PRIVATE_JWK` as an Ed25519
private JWK secret (`kid`, `kty`, `crv`, `x`, `d`). Each recipient pins
the public fields. Delivery uses the exact HTTPS host of
the registered callback and a separate CAEP route. Signed event data contains
the central issuer, subject and revocation time. No password, email, session
cookie or provider token is forwarded.

A recipient acknowledges only a committed update. The Hub retries pending
deliveries hourly for up to 24 hours using the same cutoff. Delayed
acknowledgements cannot erase a newer queued action. The interface reports
pending acknowledgements explicitly.

### Expiring live sign-out pilot

The manual Cloudflare workflow accepts `device_sign_out_pilot=true` on
`main` alongside `deploy=true`. This mode requires the applied D1
revocation migrations and two reachable test workers.

- Store `IDENTITY_DEVICE_SIGN_OUT_PILOT` as a repository secret containing
  the verified subject and an absolute future expiry in Unix milliseconds.
- Store `WORLDS_SESSION_EVENT_PRIVATE_JWK` as a separate repository secret.
  Its public half must match both test workers. The pilot derives its
  recipients from the exact Sprachwelten Test and Slop Urself Test
  callbacks in the registry.
- Sign into the Hub account and both test workers in the same browser.
  Confirm the action on `/identity/account` and check that all three
  sessions have ended. A pending acknowledgement appears in the Hub UI
  and may be retried during the authorized window.
- Restore the prior inactive Worker version after the test, then remove
  the two temporary GitHub secrets. Confirm that the sign-out route is
  gated again. The D1 schema and committed revocations survive the Worker
  version change.

### Expiring live account-deletion pilot

The normal production release uses `account_deletion_production=true` to
keep public self-deletion active. The historical scoped test used a separately
authorized dispatch on `main` with `deploy=true` and
`account_deletion_pilot=true`. Use the existing production issuer and four
production recipients with D1 migrations 0007 and 0008 already applied.
First record fresh provider and D1 recovery points, the current Worker
version and the synthetic fixtures. The temporary administrator's provider
role can manage the issuer's directory.

- Set `IDENTITY_ACCOUNT_DELETION_PILOT` to the synthetic target subject
  and absolute `expiresAt` in Unix milliseconds, at most 90 minutes ahead.
  Set `IDENTITY_DELETION_ADMIN_SUBJECT` and
  `IDENTITY_DELETION_ADMIN_SESSION` for a distinct temporary test
  administrator. Supply these as secrets only.
- Confirm that an anonymous visitor and another authenticated identity
  cannot access the action. Submit only for the verified synthetic target
  after reviewing its account and confirming with its current password.
  Verify provider absence, Hub cleanup and all four delivery acknowledgements.
- Close the pilot with an ordinary deployment and confirm HTTP 404 from
  the deletion route. Revoke the temporary role and sessions and remove the
  three pilot secrets from the Worker and GitHub. Remove only approved
  fixtures. Keep the D1 schema and receipt guard enabled.
- With the receipt guard enabled, the hourly task still purges completed
  jobs after the 24-hour delivery window once their delivery queue is empty.
  This cleanup requires no administrator session. It retains the digest
  needed to reject late receipts and leaves incomplete jobs untouched.
- If the pilot expires with an unfinished job, compare the target's
  provider existence with its D1 job and pending deliveries before any
  wider activation. If the provider already removed the target, reconcile
  cleanup under the same separately approved target scope. Never restore
  an older Worker that could accept that identity's migration receipts.

The native SDK Admin namespace supports targeted session revocation and user
removal in the isolated QA branch. The three fixtures were removed and the
original 13 QA accounts and sessions were preserved. See [QA evidence](NATIVE-ADMIN-QA.md).

On 2026-12-01 the distinct temporary production administrator was used for the
single approved target. Its role was removed, both fixtures and their sessions
were cleared, and all three temporary secrets were removed from both GitHub and
the Worker. Public deletion returns HTTP 404 with `no-store`; the receipt
guard remains active. A standing runtime credential requires separate approval
because the provider admin role can manage the directory.
[Pilot CI and deployment](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46603970839)
[Closure CI and deployment](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46604164431)

### Standing Neon deletion credential

The Hub can use a project-scoped Neon API key instead of the temporary native
administrator session. It requires `IDENTITY_DELETION_NEON_KEY` as an encrypted
Worker secret plus `IDENTITY_DELETION_NEON_PROJECT` and
`IDENTITY_DELETION_NEON_BRANCH`. The worker confirms the branch and exact
Managed Better Auth issuer through Neon before sending the bound account ID.
It uses the Worker runtime's `manual` redirect handling and rejects redirect
responses, unconfirmed removal, and mixed credential configurations. Both
modes retain the existing target, CSRF, password proof and project receiver
checks.

After the separate authorization for this key and target, use the existing
`account_deletion_pilot` workflow input with `use_neon_deletion_key=true` and
`deploy=true`. Provide `IDENTITY_ACCOUNT_DELETION_PILOT` and
`IDENTITY_DELETION_NEON_KEY` as repository secrets. Deployment verifies the
key against the pinned production branch before uploading the Worker. Do not
leave temporary administrator secrets in the Worker when changing providers.
Close the pilot with `deploy=true` and `close_account_deletion_pilot=true`.
The workflow disables deletion, checks HTTP 404, removes the pilot target
from the Hub Worker, and runs its production checks. Remove the matching
temporary GitHub secret. The approved project key stays encrypted in both
services. If the key is suspected of exposure, revoke it and remove both
stored copies.

For a single approved diagnostic retry, set its expiry within the ten-minute
retry interval. The test job runs only after a fresh password confirmation
from the target account. A scheduled run cannot start a pilot job. The
verified pilot identity can see the failure phase and an available HTTP status.

On 2026-12-10 the corrected Worker completed the scoped test with the
project-scoped key. A read of Neon after the browser confirmation found zero
rows for the target account and its session. The other two account IDs matched
the pre-test inventory. The browser reported all Worlds sessions ended, which
requires four project acknowledgements and a committed Hub cleanup.

The Hub saves its pseudonymous receipt marker as soon as the provider confirms
removal. If later Hub cleanup fails, the job resumes from that marker and does
not call the provider again. A timeout or storage failure before the marker is
saved can still leave the provider outcome ambiguous. Open jobs stay queued
until a successful provider response or verified reconciliation of the exact
subject. Neon documents a general error response for this endpoint and does
not specify the status for an already removed user. A generic error must not
be treated as proof of deletion. The standard deployment keeps the route closed.
[Neon branch Auth management](https://neon.com/docs/auth/guides/manage-auth-api) ·
[Neon user deletion](https://neon.com/docs/reference/api/auth/delete-branch-neon-auth-user)

After the Neon-key pilot passes and the public rollout is approved, remove
the pilot target and any temporary administrator secrets from the Worker
and GitHub. Keep the approved `IDENTITY_DELETION_NEON_KEY` repository secret.
Run the workflow on `main` with `deploy=true` and
`account_deletion_production=true`. The public mode uses only the project key,
checks the pinned Neon branch before upload and checks that anonymous requests
are denied even with a valid CSRF cookie.

The approved release ran on 2026-12-10 at 22:11 UTC from `ea0545a` as
Worker `9e39226e-3bd3-4e8f-b194-4d213b150c7e`. The preflight found zero
unfinished D1 deletion jobs and two Neon accounts, with the pilot account
absent. Recovery references are D1 bookmark
`000003e7-00000000-0000513d-cd4b5d2f55b7fa7037e48b642aba037f` and Neon
`2026-12-10T22:08:04.688506Z` (WAL `0/2DABA18`). The workflow passed all 99
tests, the dependency audit and the DE/EN production checks, including the
four project sign-out endpoints and anonymous deletion rejection.
[Production deployment](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48659512714)

Select `account_deletion_production=true` on later releases to retain public
deletion. An ordinary deployment closes the route while retaining the receipt
guard. Check HTTP 404 after closing. If close was due to suspected credential
exposure, revoke the Neon key and remove the Worker and GitHub secrets. Reconcile
unfinished jobs before reopening.

The currently documented OAuth client management fields do not include
`backchannel_logout_uri` or `post_logout_redirect_uris`. The QA instance's
native OpenAPI schema lists those fields for `/oauth2/create-client`, but a
request from an authenticated synthetic ordinary user returned 401. That probe
created no OAuth client and its session was signed out. This does not prove
that an administrative route or future provider version cannot support it.
Do not claim functioning cross-project logout from discovery metadata alone.

## Controlled recovery test

After the user's explicit approval, a temporary receiver accepted signed
recovery deliveries for the existing QA branch `br-jolly-leaf-ba8vt1pe`.
It verified the detached EdDSA signature, timestamp, event ID, exact synthetic
user and the QA issuer in the signed native reset URL. Unsigned requests were
rejected. Reset links and passwords stayed in process memory and were not logged.

The cloned provider reports the original parent endpoint in
`context.endpoint_id`, even though the signed reset URL and account belong
to QA. That diagnostic context is not a reliable branch discriminator. All
branches share signing keys, so signature verification alone is also
insufficient. Pin the actual issuer in the signed native URL and the unique
fixture identity before using a reset token.

Native acceptance passed: invalid token denied, configured return URL retained,
valid token consumed once, stable subject, old password rejected, two previous
sessions revoked, and the unrelated account still active. Fixture sessions were
then revoked. Both branches' original settings were compared after restoration;
webhooks are disabled and the parent configuration is unchanged. Receiver and
tunnel were stopped. Aggregate-only SQL confirmed eight recovery fixtures and
zero active recovery sessions in QA, with zero such fixtures in the parent
(one account). No personal account or project mapping was changed. Initial
diagnostic attempts account for the additional inactive QA fixtures.

## Browser recovery acceptance

The existing two synthetic fixtures were reused; no additional accounts were
created. Chromium (DE) and WebKit (EN), both at 320 px, passed the actual forgot
form, signed delivery, navigation through the native QA link, the provider's
redirect back to the reset form, and the reset POST through the unmodified Hub
BFF. Changing DE/EN retained the entered password. After success the token was
removed from the address, the localized confirmation was visible, both previous
sessions were invalid, the old password was rejected, the new login retained the
subject, the unrelated account remained active, and token replay was denied.

This used the local production build under the configured Hub test origin via
Playwright routing and the real QA provider. WebKit's intercepted request metadata
omits cookies added later by its network layer; the in-process adapter therefore
forwards cookies from that isolated browser context's own cookie jar. A separate
unintercepted live WebKit EN check used a nonexistent synthetic address and passed
the actual deployed form, secure cookie and CSRF checks without changing an account.
No production identity issuer was replaced or relaxed.

Afterward, original configuration fields were identical for QA and the primary
pilot, delivery was disabled, and the receiver and tunnel were closed. All fixture
sessions were revoked. These unchanged-setting statements describe cleanup of the
authorized QA test; the subsequent controlled policy rollout is recorded below.

## Central pilot policy rollout

After QA recovery passed and its temporary delivery was restored, the single
setting `revoke_sessions_on_password_reset` was changed from `false` to `true`
on the central `sso-pilot` branch. A fresh management read and complete settings
comparison confirmed exactly that one change. Email verification, OTP delivery,
trusted origins, plugins, OAuth providers and the disabled webhook are unchanged.
This affects future resets; no personal password was reset as part of rollout.
The deployed Hub smoke checks passed afterward. Actual account-reset behaviour
was verified in QA, not by resetting the personal central account.

This native setting does not establish revocation of Hub or project sessions.
Cross-project session revocation remains a separate unresolved acceptance item.

The reset page now removes the token from the browser address as soon as the
page loads. An unsuccessful submission can retry while the page stays open.
After a successful reset, the next sign-in offers a checkbox to end all
existing Worlds sessions, including the new sign-in. It is unchecked by
default. The Hub checks that the verified session still belongs to the
account returned by sign-in before accepting the account-bound request.
The existing signed revocation queue handles all four project acknowledgements.
Signing in without selecting the checkbox opens the account page.

The supported Managed Better Auth webhook events cover delivery of a reset
link or code. They do not report completion. That delivery event also replaces
the built-in email sender if enabled. The Hub keeps the existing sender and
requires the verified account session to identify whom to sign out.
[Neon webhook event reference](https://neon.com/docs/auth/guides/webhooks#supported-events)

## Sources checked on 2026-11-08

- [Neon user management and password limits](https://neon.com/docs/auth/guides/user-management)
- [Neon management API](https://neon.com/docs/auth/guides/manage-auth-api)
- [Project-scoped key permissions](https://neon.com/docs/manage/api-keys)
- [OAuth client update fields](https://neon.com/docs/reference/api/auth/update-neon-auth-o-auth-client)
- [Signed webhook delivery](https://neon.com/docs/auth/guides/webhooks)

## Native Logout-Metadaten: begrenzte QA-Abnahme

Nach ausdrücklicher Freigabe wurde genau ein neues synthetisches QA-Konto
vorübergehend auf `admin` gesetzt. Frische Anmeldung und Sitzungsabruf bestätigten
die Rolle; native Clientregistrierung antwortete weiterhin mit 401 ohne
JSON-Felder. Kein Client angelegt, keine Rückkanalzustellung versucht und keine
bestehende Konfiguration geändert. Rolle zurückgenommen, danach ausdrücklich
freigegebene Entfernung ausschließlich dieses neuen Testkontos über die native
Verwaltung. Nachkontrolle: null Konto-/Sitzungszeilen für die exakte Fixture-ID.
Dies beweist die konkrete native Ablehnung, nicht die Abwesenheit jedes denkbaren
Anbieterwegs. Globale Projektabmeldung bleibt unbewiesen. Vollständiges Protokoll
und Cleanup: `NATIVE-LOGOUT-QA.md`.
## Produktionsabnahme für projektübergreifenden Widerruf

Der öffentliche Einstieg ist standardmäßig geschlossen. Die
Produktionsoption im bestehenden GitHub-Workflow erwartet die vier
exakten Freigaben und Worker-Bindings für Music-Worlds, Sprachwelten,
IT-Worlds und Slop Urself. Der private Ed25519-Schlüssel gehört in das
Hub-Secret `WORLDS_SESSION_EVENT_PRODUCTION_PRIVATE_JWK`.
Die vier Empfänger erhalten ausschließlich den passenden öffentlichen
Schlüssel als `WORLDS_HUB_SESSION_EVENT_JWK`. Die Freigabeskripte prüfen
das Schlüsselpaar und die vier Empfangsrouten vor Veröffentlichung.
Der anonyme Test verlangt HTTP 400 für ein unsigniertes Ereignis.
Er bestätigt die Aktivierung des Empfängers, erreicht aber dessen
Datenbank nicht. Vor dem ersten Upload den Live-Katalog von Music-Worlds
und die Erreichbarkeit der Widerrufstabellen prüfen. Bei Neon HTTP 402
oder einem ausgefallenen Katalog keine Empfänger veröffentlichen.
Vor Aktivierung im Hub muss jeder Empfänger ein signiertes Ereignis für
eine nicht existierende Testidentität nach dem Speichern mit HTTP 202
bestätigen. Fehlerstatus je Empfänger und Prüfphase vor der Rücknahme
erfassen; HTTP 503 nach gültiger Signatur weist auf eine fehlgeschlagene
Speicherung hin. Die Zuordnung zu einem real angemeldeten Konto wird
anschließend im Browser geprüft.

Ein autorisierter Kontoinhaber bestätigt die zentrale Abmeldung und
prüft danach den geschützten Zugriff in allen vier Projekten. Der Hub
meldet eine noch ausstehende Zustellung. Die bisherige D1-Warteschlange
wiederholt fehlende Zustellungen mit dem ursprünglichen Widerrufszeitpunkt.
Gruppen von höchstens vier Empfängern lassen Verbindungsspielraum für
D1-Bestätigungen im kostenlosen Workers-Tarif. Bei Fehler zuerst die
bisherige Hub-Version wiederherstellen. Bereits bestätigte Abmeldungen
behält das jeweilige Projekt bei. Reguläre Hub-Deployments auf `main` erhalten
die vier produktiven Empfänger und den IT-Worlds-Nachweisdienst automatisch. [Cloudflare Workers-Limits](https://developers.cloudflare.com/workers/platform/limits/)
