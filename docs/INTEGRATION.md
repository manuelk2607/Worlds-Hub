# Integration unabhängiger Worlds

## Neue Worlds an das gemeinsame Auth-SDK anbinden

Für einen neuen Worker zuerst einen eigenen lokalen Sitzungsablauf mit dem bestehenden SDK aufsetzen. Die Identität kommt aus Worlds Hub. Die Anwendung verwaltet ihre eigene Sitzung und bestimmt selbst, ob und wie sie ein lokales Profil anlegt. Die produktive OIDC-Registrierung und das Freischalten der Empfänger erfolgen erst zur Abnahme der jeweiligen Anwendung.

1. `@worlds-hub/auth` 0.1.9 aus dem privaten Repository `manuelk2607/Worlds-Auth-SDK` mit dem vollständigen Commit pinnen. Die geprüfte Paket-URL lautet `git+https://github.com/manuelk2607/Worlds-Auth-SDK.git#2489a4bc6f93a9c72f0b7e22fe1a5ec47059cf38`. Die SQL-Vorlage als eigene nummerierte Migration übernehmen und mit dem Migrationswerkzeug der World prüfen.
2. In einem leeren **Anwendungs-PostgreSQL** die [Sitzungstabellen](../packages/auth/postgres-session-schema.sql) als Migrationsrolle anlegen. Die Vorlagen verwenden die vom `PostgresAuthStore` erwarteten Tabellen in `public` und benötigen keinen Zugang zur zentralen Identity-Datenbank. Der Laufzeitrolle ausschließlich die dokumentierten Rechte geben. Beispiel für eine bereits vorhandene, getrennte Rolle `worlds_app`:

   ```sql
   GRANT USAGE ON SCHEMA public TO worlds_app;
   GRANT SELECT, INSERT, DELETE ON public.worlds_auth_transactions, public.worlds_auth_sessions TO worlds_app;
   GRANT SELECT, INSERT ON public.worlds_auth_replays TO worlds_app;
   GRANT SELECT, INSERT, UPDATE ON public.worlds_session_revocations TO worlds_app;
   ```

3. Serverseitig mit `PostgresAuthStore(query, true)` und dem eigenen OIDC-Client konfigurieren. Der Link „Mit Worlds anmelden“ bzw. „Sign in with Worlds“ führt zu `GET /auth/start` mit einem erlaubten relativen `next` und `ui_locales=de|en`. `startLoginLink` startet PKCE, `GET /auth/callback` nutzt `callback`, `session` liest die projektspezifische Sitzung und `POST /auth/logout` nutzt `logout` mit Origin- und CSRF-Prüfung. `POST /auth/backchannel-logout` ist der separate OIDC-Empfänger des Identitätsanbieters. Im UI genügen ein beschrifteter Link und die vorhandenen Projektstile.
4. `POST /auth/events/session-revoked` mit `receiveSessionRevocation` und `store.applySessionRevocation` anbinden. Hub-Signer, exakte HTTPS-Empfängeradresse, Identitätsaussteller und öffentlichen Prüfschlüssel fest konfigurieren. Für die spätere Produktivschaltung den OIDC-Client mit exakt `/auth/callback` und `/api` in IdP und Hub registrieren. Die App in der bestehenden Hub-Projektliste und der Empfängerliste `productionSessionServices` aufnehmen. Der Hub vergleicht bei zentraler Kontolöschung den vollständigen produktiven Empfängersatz mit der Projektliste. Bei der Abnahme Passwortwechsel, Abmeldung und Kontolöschung mit Testidentität prüfen. Der Empfang eines Sitzungsevents beendet App-Sitzungen. Für projektspezifische Daten ist ein eigener, dokumentierter Lösch- oder Aufbewahrungspfad nötig.
5. Die optionale sprachliche Rückkehr über `AuthConfig.localePreference` und das private `WorldsLocale`-Binding anbinden. Bei Ausfall der Sprachabfrage trifft der reguläre sichere Rücksprung zu. DE/EN, Pfade, Cookie-Geltungsbereich und Datenminimierung folgen dem [Sprachvertrag](I18N.md).
6. Die App prüft die Migration mit ihrer Laufzeitrolle und verwendet ihre eigenen Wartungsroutinen für abgelaufene Transaktionen, Sitzungen und Replay-Einträge. `expires` und `revoked_through` sind Unix-Millisekunden. Die Laufzeitrolle kann die Widerrufstabelle nicht leeren. Aufbewahrung und Bereinigung der Sperrmarken müssen die Lebenszeit alter Sitzungen und verspätete Events berücksichtigen. Keine Anwendung übernimmt die Tabelle eines anderen Projekts.

Das SDK hält Anmelde- und Widerrufslogik gemeinsam. Projektadapter behalten ihre Routen, UI-Frameworks, Autorisierung, Legacy-Verknüpfungen und Datenbestände. Die Vorlage ist für neue Datenbanken bestimmt. Bereits eingerichtete Worlds verwenden ihre vorhandenen Migrationen und Rollen weiter.

### Freigabe für eine neue World

- Die private Installation wurde mit frischem npm-Cache und `npm ci` in einem neuen Test-Worker geprüft. Wrangler bündelte alle sieben Exporte im Dry-Run. npm speichert den GitHub-Pin als SSH-Adresse im Lockfile. Im Test wurde nur diese Adresse per Git-Konfiguration auf HTTPS umgeschrieben und mit dem vorhandenen GitHub-Login authentifiziert.
- Bei der ersten Einrichtung der gehosteten CI den Build-Runner mit eigenen Leserechten ausschließlich für `Worlds-Auth-SDK` ausstatten. Für SSH ist ein Nur-Lese-Deploy-Key möglich. Für HTTPS die Umschreibung nur für die Paketquelle setzen und die Anmeldedaten über den Credential Helper des Build-Jobs bereitstellen. Das Standard-`GITHUB_TOKEN` eines anderen Repositories genügt dafür nicht. Zugangsdaten gehören ausschließlich in den Build-Kontext. Paket-URL, Lockfile und Worker-Laufzeit brauchen keine Zugangsdaten. [GitHub-Token-Berechtigungen](https://docs.github.com/en/actions/concepts/security/github_token) · [Deploy-Keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)
- Lokale Entwicklung und Build können vor einem Hub-Deployment beginnen. Für die produktive Worlds-Anmeldung muss der neue OIDC-Client sowohl bei Neon Auth als auch in `IDENTITY_CLIENTS` des Hub-Workers registriert sein. Passende App-Origin, Aussteller, Client-ID, Redirect, Resource und Signaturalgorithmus fest konfigurieren. Ein OIDC-Client-Secret ist nur beim entsprechenden Clienttyp nötig und bleibt serverseitig.
- Für die fünfte und jede weitere produktive World die Projektliste und die Empfängerliste samt Worker-Binding gemeinsam ausrollen. Erst dann deckt der Hub die neue World bei zentraler Abmeldung, Passwortwechsel und Kontolöschung ab. Der Release-Stand akzeptiert bis zu 20 registrierte Abmeldeempfänger. Aktuell sind vier konfiguriert. Das optionale Sprach-Binding `WorldsLocale` existiert bereits.
- Neue Worlds mit Kontositzungen führen die mitgelieferte Migration in ihrer eigenen Anwendungsdatenbank aus. Sie brauchen eine getrennte Laufzeitrolle, den öffentlichen Prüfschlüssel für Hubs Abmeldeereignisse und bei der Produktionseinrichtung einen dokumentierten Umgang mit ihren eigenen Profildaten bei Kontolöschung. Der private Signaturschlüssel bleibt im Hub. Auf bestehende Worlds die SQL-Vorlage nicht erneut anwenden.
- Slop Urself bleibt auf seinem gepinnten Adapter. Ein direkter Wechsel auf 0.1.9 kollidiert mit dem für Spielersitzungen ausgewerteten Rückgabewert von `putSession` und dem erwarteten `prompt=login` der erneuten Anmeldung. Für einen späteren Slop-Upgrade zuerst beide Verträge gezielt anpassen und abnehmen.

## Historische Integrationsplanung

Der folgende Projektplan enthält historische Zwischenstände. Maßgeblich für
bereits implementierte und tatsächlich geprüfte Teile ist `PROGRESS.md`.
Der unten ergänzte Managed-Session-Vertrag erlaubt einen gültigen bestehenden
Eigentumsnachweis für normale verwaltete Konten; die alte Anforderung einer
frischen Projektanmeldung bleibt für privilegierte Konten bestehen.

Keine der folgenden produktiven Änderungen wurde angewendet. Dieser Plan gehört zum neuen Hub-Repository. Kein gemeinsames Datenbank-Monolith, keine Passwortübertragung, keine automatische E-Mail-Zuordnung.

## Pilot: IT-Worlds

Kleinster Umfang: nur persönliche Lernfortschritte; daher zuerst isolierte IT-Worlds-Umgebung, kein produktiver Cutover.

1. Neue Branch im Repository und ausdrücklich isoliertes Neon-/Auth-Testziel vorbereiten. Keine produktiven Login-Variablen ersetzen. Datenbanksicherung und Restore in eine isolierte Datenbank wirklich proben; Ergebnis/Revision notieren. Datenkopien und Aufbewahrung nach bestehender Projektregel behandeln.
2. Eigenen OIDC-Client `it-worlds` beim zentralen IdP registrieren, Redirect `<pilot-origin>/auth/callback`, Backchannel `<pilot-origin>/auth/backchannel-logout`; später Produktions-Origin zusätzlich exakt registrieren. `worlds_identity_links` additiv über die vorhandene `migrations/`-Pipeline anlegen; Typ/FK auf `neon_auth.user.id` UUID anpassen. Vorlage: `project-link-schema.sql`, nicht direkt ausführen.
3. Auth-Paket als kleines versioniertes Modul einbinden, eigene Session-DB anbinden und serverseitige Feature-Flag-Routen unter `/auth/*` ergänzen. Bestehende `/api/auth/*`-Proxy-Routen und `@neondatabase/auth` bleiben für den alten Login und Eigentumsnachweis erhalten.
4. `worker/index.ts:getProgress` erweitert seine Identitätsauflösung um validierte OIDC-Session **und** lokales Mapping. Für gemappte Benutzer `local_user_id` setzen, unveränderte `app.user_id`-RLS-Transaktion weiterverwenden. Zentrale `sub` niemals direkt in `learning_progress.user_id` einsetzen.
5. `src/scripts/account.ts`, `progress-client.ts`, `src/pages/konto.astro`: zusätzliche opt-in Worlds-Anmeldung und explizite Verknüpfungsbestätigung. Fehlendes Mapping führt zum Linking-Dialog, nie zu Zugriff auf alte Lernstände. Alte Anmeldung bleibt verfügbar. Deutsche/englische UI gemeinsam pflegen.
6. Beide Konten frisch nachweisen: zentraler IdP-Reauth mit validiertem auth_time (max_age=0 erst nach Behebung der in IDENTITY-PILOT.md dokumentierten Provider-Schleife) und bisheriges Neon-Reauth mit dem offiziellen SDK. Sessiongebundenen Proof serverseitig speichern, Bestätigung mit Origin+CSRF; Mapping/Audit/Proof-Verbrauch in EINER DB-Transaktion. Das Auth-Paket kann den zentralen Proof nur aus einer validierten Sitzung mit frischem signiertem auth_time ableiten; im Neon-Pilot bleibt diese Funktion mangels Anbieterfreigabe praktisch gesperrt.
7. Tests: Account A/B, gleicher E-Mail-Wert bei unterschiedlichen Konten, anderer Issuer, fehlende/abgelaufene Sitzung, paralleles Linking, Konflikte, alter Login parallel, RLS, Recovery, E-Mail-Verifikation, Browser-Neuladen und Ausfall des IdP. Keine synthetischen Adminrechte vergeben.
8. Bestehende Tests plus `npm run check`, `npm test`, `npm run build`, isolierte `test:accounts` und dokumentierte manuelle Browserabnahme. Nach bestandenem echtem Pilot erst produktive Client-/Origin-Konfiguration ergänzen. Kein DB-Cutover erforderlich.

## Sprachwelten

- `feature/worlds-hub-sso` enthält die additive Migration 027. Sie ist im separaten, leeren Neon-QA-Projekt mit einem echten Managed-Auth-Konto und den gemeinsamen Postgres-Adaptern geprüft. Die Fremdschlüssel zeigen auf `neon_auth."user".id`. `app_admins`, Beiträge und Lern-/Heftbesitz verwenden weiter die lokale UUID.
- Einen serverseitigen Resolver für die bestehenden Session-Lesewege in `lib/http.ts`, `lib/contributor.ts`, `lib/player-name.ts`, `app/api/learning/{route.ts,vocabulary/route.ts}` und `app/api/entries/[id]/route.ts` anbinden. Das Ergebnis ist die lokale UUID. Bei gleichzeitig aktiven, verschiedenen Konten ist ein ausdrücklicher Kontowechsel erforderlich. Die bestehenden Admin-Gates in `lib/admin.ts` und `app/api/admin/access/route.ts` bleiben im Pilot an die Managed-Sitzung plus `app_admins` gebunden.
- `lib/auth/client.ts`/`provider.tsx`, `components/auth-dialog.tsx`, `app/api/auth/[...path]`: bisherigen Managed-Login erhalten, Worlds optional hinzufügen. Keine ungetestete Änderung des Neon-SDK-Proxys.
- Sprachwelten verwendet das gemeinsame Auth-Modul als Abhängigkeit mit
  festem Paket-Commit und Prüfsumme. `auth-v0.1.0` ist aus `packages/auth`
  mit `git subtree split --prefix=packages/auth` erzeugt. Die Pilot-Routen
  und der Resolver für Lernaktivität und Vokabelhefte sind im Featurebranch
  integriert. Gäste bleiben `guest:` und werden weder nach Name noch E-Mail
  beansprucht.
- Beiträge, Moderationsaudit, Revisionen, private Audio-Dateien, Notebooks und richtungsbezogene Fortschritte weiter an historische IDs binden. Tabellen nicht umschreiben.
- Nach Integration: typecheck, lint, Übersetzungsabdeckung, audit, Unit- und isolierte Auth-/Persistence-/Room-/Notebook-Tests nach dortigem `AGENTS.md`. Existierende Datenbank und Worker-Secrets behalten. Deployment nur in den vorhandenen Worker `sprachwelten`, nicht dessen altes Sites-Projekt.

## Slop Urself

- `feature/worlds-hub-sso` enthält den deaktivierten Callback- und Linking-Pilot
  für Node und Cloudflare. `docs/WORLDS-PILOT.md` im Projekt dokumentiert
  Schema, isoliertes Ziel, exakte OIDC-Redirects und die lokale Abnahme.
  Die Link-Transaktion behält `user_profiles.id` und prüft Passwortversion,
  zentrale Sitzung, signiertes `auth_time` und Audit gemeinsam.
- Website-Login in `src/auth/session.ts` um optionalen OIDC-/Mapping-Pfad erweitern. Rückgabevertrag `Account` mit bestehender `id`, `name`, `authVersion` erhalten. `profileAuthConfig`, `accountIsCurrent`, Passwortschutz, Kontosperren und bestehende Adminsitzung bleiben wirksam.
- Die Pfade in `src/server/cloudflare/worker.ts`, `room.ts`, `services.ts` UND `src/server/node.ts` müssen dieselbe Identität serverseitig validieren. WebSocket-/Raum-Authentifizierung und bestehende Session-Widerrufe mitprüfen. Zentralen Browsercookie niemals als Spiel-Bearertoken ausgeben.
- `src/database/schema.ts`/bestehenden Migrationsprozess für lokale Links ergänzen; keine historischen Profile/Spieler/Statistiken/Jobs umschlüsseln. Besonderheit passwortloser Profile siehe Architekturentscheidung: Name allein ist keine Eigentümerschaft.
- `src/auth/huggingface.ts` und `src/server/huggingface.ts` behalten OAuth-/Device-Flow. `hf-connection:*`, `hf-job:*`, Quota-Reservierungen und `accountId` bleiben unangetastet. Keine HF-Credentials an Hub/IdP senden.
- Reale Generation muss bei fehlender/abgelaufener/falscher persönlicher HF-Verbindung scheitern, auch mit gültigem SSO. Weiterhin `requirePlayerHf`, Besitz-/Quota-/Job- und Moderationschecks ausführen. Keine globale HF-Token-Fallback-Freigabe einführen.
- E2E-Pflicht: Login mit/ohne Passwort, Worlds-Mapping, anderes Konto im selben Browser, HF-OAuth und Device Flow, Job-Fortsetzung, Kontingentbelastung, Logout, Socket-Reconnect, Sicherheits-/Moderationsfreigaben. Kein echter kostenpflichtiger Generierungsjob ohne separaten Auftrag.

## Music-Worlds

Produktive Adresse am 2026-11-04 bestätigt: https://music-worlds.maki26.workers.dev/ (HTTP 200). Der Hub verlinkt die frühe Version direkt. Repository https://github.com/manuelk2607/Music-Worlds ist zugänglich, aber beim read-only Checkout noch leer. Die ausgelieferte Auth-/Datenarchitektur ist deshalb nicht prüfbar; keine Quelltexte oder Konten verändern. Nach Vorliegen des Codes eigenen OIDC-Client und eigene Session-DB integrieren. Neue lokale Benutzer-ID nur nach expliziter Registrierung; keine Migration bestehender Music-Daten behaupten.

## Projektübergreifende Navigation / Fortschritte

Ein normaler Link „Worlds Hub“ pro Projekt genügt zunächst. Optional ein gemeinsamer Projekt-Switcher aus derselben öffentlichen Registry; keine Tokens und keine persönlichen Daten im Link. Fortschritts-Aggregation im Hub bleibt ausgeschaltet, bis jede Anwendung eine dokumentierte, autorisierte, minimale Schnittstelle bereitstellt. Keine Scraping-/Browser-Sessions als Ersatz verwenden.

## Rollback

Feature-Flag abschalten, neue OIDC-Sessions widerrufen, alte Anmeldungen weiter anbieten. Additive Links/Proofs zur Prüfung erhalten; nicht Daten/Accounts zurückmigrieren oder Tabellen ungeprüft löschen. Bei Widerruf einer Verknüpfung alle dazugehörigen App-Sessions und Proofs invalidieren. Rollen, Inhalte, Lernstände und HF-Zuordnungen bleiben auf alten IDs und benötigen keine Rückschreibung.

## Konkreter Postgres-Mapping-Store

`packages/auth/postgres-links.ts` implementiert den LinkStore-Vertrag mit parametrisierten Abfragen im jeweiligen Projekt-Postgres. Bestätigen ist ein einzelnes datenänderndes CTE: Proof nur mit passender validierter Sitzung und vor Ablauf löschen, Mapping ohne UPSERT einfügen und Audit schreiben. Jede Unique-/FK-/Audit-Verletzung rollt den gesamten Befehl einschließlich Proof-Verbrauch zurück. Ein Konflikt überschreibt niemals einen Eigentümer.

Die Schema-Vorlage bleibt REVIEW ONLY. Vor Aktivierung im jeweiligen Repository dessen tatsächlichen historischen Kontoschlüssel/Fremdschlüssel, Runtime-Rolle, Rechte und Migrationstest ergänzen. Keine zentrale Mapping-Datenbank für alle Apps, kein PUBLIC-Grant und keine Übernahme einer zentralen Rolle. Query-Adapter ausschließlich serverseitig; Identitäten/Proofs niemals aus einem Browser-Body übernehmen.

Lokale PGlite-Tests (Postgres/WASM, nur Dev-Abhängigkeit) führen dieses echte SQL aus: dualer Proof, konkurrierende Bestätigung, Sitzung/Expiry, beide Eigentümer-Constraints, FK, SQL-Parameter und absichtlich scheiterndes Audit mit vollständigem Rollback. Historische IDs und Rollen bleiben gleich. PGlite hat eine einzelne Verbindung; echte parallele Neon-Verbindungen und produktive RLS müssen weiterhin im isolierten App-Pilot geprüft werden. Keine produktive Datenbank für diese Tests verwendet.

## Direkter Anmeldelink

Der gemeinsame Client bietet neben dem bestehenden geschützten POST-Start
`startLoginLink` für einen gewöhnlichen Link auf die eigene `/auth/start`-Route.
Diese GET-Route akzeptiert ausschließlich eine Top-Level-Dokumentnavigation,
prüft die eigene Origin und erstellt dieselbe kurzlebige PKCE-/State-/Nonce-
Transaktion. Der Browser wird direkt zum zentralen Anmeldedienst und anschließend
zur registrierten Anwendung zurückgeführt. Weder Cookie-Freigabe noch ein
zwischen den Anwendungen weitergereichter Sitzungstoken sind erforderlich.
Die POST-Start-, Callback- und Logout-Prüfungen werden dadurch nicht gelockert.

## Übernahme aus einer bestehenden Managed-Auth-Sitzung

Paket 0.1.4 ergänzt `prepareManagedSessionLink` und
`confirmManagedSessionLink` auf demselben atomaren `LinkStore`. Die Anwendung
muss den Eigentümer bei beiden Aktionen mit dem offiziellen serverseitigen
Managed-Auth-Sitzungsabruf prüfen. Nur Aussteller, Konto-ID, Sitzungs-ID,
ursprünglicher Erstellungszeitpunkt, Ablauf und aktueller Prüfzeitpunkt gehen
in den serverinternen Nachweis; keine Cookies, Tokens, Passwörter oder E-Mails.
Die Rollenprüfung erfolgt anhand der tatsächlichen lokalen Anwendungsrechte.

Eine normale noch gültige verwaltete Sitzung darf älter als fünf Minuten sein.
Ihr Alter wird nicht als frischer Login ausgegeben. Die letzte Anbieterprüfung
muss weniger als 15 Sekunden zurückliegen. Privilegierte lokale Konten benötigen
weiterhin eine höchstens fünf Minuten alte Quellanmeldung oder einen getrennten,
ausdrücklich geprüften Eigentumsnachweis. Der zentrale signierte `auth_time`
muss in beiden Fällen frisch sein. Jeder HTTP-Adapter muss Origin, CSRF,
Formulargröße und erlaubte Rücksprünge selbst prüfen und darf keine vom Browser
gelieferten Identitäts- oder Sitzungsfelder als Nachweis verwenden.

Der einmalige Proof ist über einen domänenspezifischen JSON-/SHA-256-Wert an
beide Konten, Aussteller und Sitzungen sowie den lokalen Privilegzustand gebunden.
Ein Wechsel oder Widerruf vor Bestätigung verhindert die Übernahme. Seine
gespeicherte Frist endet spätestens mit der ursprünglichen Quellsitzungsfrist,
der zentralen Frischefrist oder nach fünf Minuten. Ein späteres Verlängern der
Anbietersitzung verlängert diesen Proof nicht. Bestehende Zuordnungen werden
weiterhin weder überschrieben noch anhand gleicher Namen/E-Mails zusammengeführt.

Dieser Weg gilt ausdrücklich nicht für öffentliche Benutzernamen, Gast-Cookies
oder allein durch Namenseingabe ausgestellte Slop-Sitzungen. Dort bleibt ein
gesonderter vertrauenswürdiger Eigentumsnachweis erforderlich. Bestehende
Passwort-/Managed-Reauth-/HF-Review-Funktionen bleiben unverändert. Das Paket
allein aktiviert keine Projektmigration; die HTTP-/SDK-Anbindung und reale
SSO-Abnahme müssen je Projekt folgen.


Paketveröffentlichungen entstehen weiterhin mit
`git subtree split --prefix=packages/auth`; der markierte Commit muss
`@worlds-hub/auth` direkt an der Wurzel enthalten. Der versehentlich auf die
Hub-Wurzel gesetzte Tag `auth-v0.1.2` wird nicht als Paketquelle verwendet und
nicht nachträglich umgeschrieben. Version 0.1.3 ist die korrigierte
Paketveröffentlichung des identischen Linkstarts. Vor der Verwendung stets
Paketname, Version, Exporte und Inhalt des markierten Commits prüfen.

Version 0.1.5 ergänzt `./session-revocation` für serverseitige
Sitzungswiderrufe. Der Empfänger erwartet die genaue HTTPS-Empfängeradresse,
den gepinnten Ed25519-Schlüssel des Hubs und die Identität des zentralen
Anbieters. Der Vorgang wird erst nach dem Datenbank-Commit mit 202 quittiert.
Ein verspäteter oder wiederholter Widerruf erhält später authentifizierte
Sitzungen. Apps nutzen die Datenbankoption erst nach Anlage von
`worlds_session_revocations` mit `(issuer, subject)` als Primärschlüssel
und `revoked_through` in Millisekunden.

[OpenID CAEP](https://openid.net/specs/openid-caep-1_0-final.html) ·
[IETF SET-Zustellung](https://www.rfc-editor.org/rfc/rfc8935.html)

Version 0.1.6 ergänzt `./migration-receipts` für signierte Nachweise
abgeschlossener Kontoübernahmen. Projektadapter lesen bestätigte Änderungen
aus ihrem Audit, behandeln Fehler als wiederholbar und speichern gemeldete
Konflikte zur Prüfung. Der Nachweis enthält einen Hash der lokalen Referenz.
