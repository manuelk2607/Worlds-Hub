# Worlds Hub

Eigenständiger Einstieg für Music-Worlds, Sprachwelten, IT-Worlds und Slop Urself.
Adventskalender bleibt unabhängig.

Worlds Hub ist der produktive Anmeldeweg für alle vier Anwendungen. Neon Auth
verwaltet die zentrale Identität und verifiziert E-Mail-Adressen per Code. Hub
und Apps verwenden eigene OIDC-Clients mit PKCE und eigene Sitzungen. Im Hub
können Nutzer ihr Konto verwalten, ihre Daten abrufen, ihre Worlds-Sitzungen
projektübergreifend beenden und ihr zentrales Konto löschen.

Verknüpfte Altprofile behalten ihre Projekt-ID und ihre Inhalte. Die
[Migrationsübersicht](docs/MIGRATION-INVENTORY.md) dokumentiert die bestätigten
Übernahmen und die noch selbst übernehmbaren Profile.

## Lokal

Node >=22.22, empfohlen Node 26. `npm ci`, `npm run check`, `npm run dev`.
Vorschau: http://127.0.0.1:4173. `npm test` baut zuerst das tatsächliche Worker-Artefakt.
Kein Frontend-Framework, keine externen Fonts, Bilder, Analyse- oder Werbeskripte.
Worker und Browserlogik sind TypeScript; esbuild bündelt alle Assets in einen ESM-Worker.

## Struktur

- `src/`: HTML vom Server, zugängliche Navigation, Themenwechsel und Projektübersicht.
- `packages/auth/`: OIDC Code/PKCE, serverseitige Sessions, CSRF, Logout und Linking-Vertrag.
- `migrations/`: Hub-D1-Schema für Sitzungen, Sprachpräferenzen, Migrationsnachweise und Aufträge zur Abmeldung und Kontolöschung.
- `tests/`: signierter Test-OIDC-Anbieter, zwei isolierte RPs, echtes SQLite und HTTP-/SEO-Tests.
- `docs/ARCHITECTURE.md`: Entscheidung, Grenzen, Bedrohungen, Domain- und Logout-Verhalten.
- `docs/INTEGRATION.md`: konkrete Änderungen pro Repository, Pilot und Rollback.
- `docs/OPERATIONS.md`: Konfiguration, Bereitstellung, Aktivierungs- und SEO-Prüfung.
- `docs/VERIFICATION.md`: produktive Abnahme mit Belegen für Hub und Projekte.
- `PROGRESS.md`: verifizierter Fortschritt, offene Aufgaben und nächste Schritte.

## Produktion und Veröffentlichung

Der [produktive Hub](https://worlds-hub.maki26.workers.dev/) läuft auf Cloudflare.
`npm run deploy:check` prüft das Worker-Paket. Die Live-Prüfung für die aktuelle
Konfiguration läuft mit `EXPECT_DEVICE_SIGN_OUT_PRODUCTION=true EXPECT_ACCOUNT_DELETION_PRODUCTION=true npm run smoke`.
Wähle bei GitHub-Veröffentlichungen `account_deletion_production=true`, um die
freigegebene Selbstlöschung zu behalten. Details stehen in der
[Cloudflare-Anleitung](docs/CLOUDFLARE.md), im [Kontobetrieb](docs/IDENTITY-LIFECYCLE.md)
und in der [Kostenübersicht](docs/COSTS.md).

## Private Zusatzvorschau

Sites-ID steht in `.openai/hosting.json`. Das Build-Artefakt ist `dist/server/index.js`.
Separate Cloudflare-Worker-Konfiguration liegt in `wrangler.jsonc`. Deren Origin vor eigener
Bereitstellung anpassen. Zugangsdaten gehören in Secrets. Die vier Anwendungen behalten ihre
Repositories, Deployments, Datenbanken, URLs, Canonicals und Search-Console-Properties.

Eine private Vorschau startet mit geschlossener Authentifizierung und
Indexierung. Produktive Anmeldungen verwenden den Cloudflare-Worker.
