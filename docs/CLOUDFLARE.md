# Produktives Cloudflare-Deployment

- URL: https://worlds-hub.maki26.workers.dev/
- Repository: https://github.com/manuelk2607/Worlds-Hub (öffentlich)
- Worker: `worlds-hub`; Konto `ec3c070d8e4f88d2fc533d7d797f2daa`, bestehender Namespace `maki26.workers.dev`.
- Konfiguration: `wrangler.jsonc` und der produktive Release-Schritt. Hub-D1,
  zentrale Worlds-Identität für vier Anwendungen, öffentliche Indexierung,
  projektübergreifende Abmeldung und Kontolöschung sind aktiv.
- Aktuelle Quelle, Cloudflare-Version und geprüfter Release stehen in der
  [Produktionsabnahme](VERIFICATION.md).
- Erster erfolgreicher Lauf: https://github.com/manuelk2607/Worlds-Hub/actions/runs/41741651197
- Source: `47197466126bcd6ac03dc74ca5d9fd771940d32d`
- Cloudflare-Version: `ffe180c9-a53c-4764-a2a1-053bd0f07817`

## Nachvollziehbarer Ablauf

`.github/workflows/cloudflare.yml` läuft ausschließlich über `workflow_dispatch`. Gepinnte Actions-Commits, `contents: read`, maximal 10 Minuten, keine Artefakt-Uploads. Standard `deploy=false` führt Prüfungen aus. Mit `verify_deployed=true` prüft derselbe Lauf zusätzlich den veröffentlichten Worker einschließlich Abmeldung und Kontolöschung. Ein produktiver Lauf prüft und deployt denselben Checkout von `main` und
führt anschließend `npm run smoke` aus. `deploy=true` verwendet regulär
die vier produktiven Abmeldeempfänger und den internen IT-Worlds-Dienst
für Migrationsnachweise. Die bisherige explizite Angabe
`device_sign_out_production=true` wird weiterhin akzeptiert. Der getrennte
Pilotmodus erfordert `device_sign_out_pilot=true` und seine eigenen Secrets.

```sh
gh workflow run cloudflare.yml --repo manuelk2607/Worlds-Hub --ref main -f verify_deployed=true
gh workflow run cloudflare.yml --repo manuelk2607/Worlds-Hub --ref main -f deploy=true -f account_deletion_production=true
```

Vor jedem weiteren Lauf das vorhandene freie Actions-Kontingent beachten. Beim ersten Lauf: GitHub Free, 0.01 USD von 12.00 USD verwendet, 0 GB von 0.5 GB Storage. Keine zusätzlichen Kosten oder Upgrades veranlasst. Aktuelle Grenzen in `COSTS.md`.

## Freigabe und Rücknahme des SDK-Infrastrukturstands

1. Den geprüften Hub-Stand erst nach Freigabe auf `main` übernehmen. Vor dem Upload die aktuell aktive Version und ihren Anteil mit `wrangler deployments list --name worlds-hub` im richtigen Cloudflare-Konto festhalten. Letzter per Releaseprotokoll belegter Stand ist `e201af4` mit Version `1e183e46-c596-4284-88dc-3013eb0b0b31`. Die Versionsabfrage am Freigabetag bleibt maßgeblich.
2. Den manuellen Workflow mit `deploy=true` und `account_deletion_production=true` starten. Dadurch bleiben die vier Abmeldeempfänger, der private IT-Worlds-Dienst und die aktive Kontolöschung gebunden. Falls der produktive Search-Console-Tag gesetzt ist, denselben Wert über `google_site_verification` übergeben. Vorhandene Secrets, D1-Bindung und Datenbank beibehalten. Für diesen Stand ist keine Hub- oder Bestandsdatenbankmigration erforderlich.
3. Deployment-ID sichern und die Workflow-Smokes für öffentliche Seiten, Loginstart, Abmeldung und Kontolöschroute prüfen. Für eine Auth-Abnahme nach dem Upload ein vorhandenes freigegebenes Testkonto verwenden. Falls der Release fehlschlägt, zuerst unterscheiden, ob bereits ein Upload stattgefunden hat. Bei einer produktiven Regression auf die unmittelbar vorher verifizierte Cloudflare-Version zurückrollen und die gleichen Smokes ausführen.
4. Zum Rückrollen im Hub-Konto `wrangler rollback <vorherige-version> --name worlds-hub` verwenden. Der Versionsrollback erfasst Worker-Code und -Konfiguration. Er setzt keinen Datenbankzustand zurück. [Cloudflare-Rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)

## Credential und Freigaben

Der Nutzer hat Cloudflare-Zugriff nur zusätzlich auf `manuelk2607/Worlds-Hub` bestätigt. Bestehende GitHub-App-Zuordnungen anderer Projekte wurden nicht verändert. Ein wiederverwendeter `it-worlds`-Build-Token und der breite automatische Cloudflare-Token wurden verworfen; die automatische Prüfung hatte Cross-Projekt-Reuse abgelehnt.

Nach separater ausdrücklicher Genehmigung wurde ein eigener Token `worlds-hub deploy` mit ausschließlich `Workers Scripts: Edit` für das bestehende Konto angelegt, Ablauf **2027-02-02**. Dieses Cloudflare-Recht ist kontoweit und kann technisch auch andere Worker-Scripts bearbeiten; diese Restreichweite wurde vor Freigabe ausdrücklich genannt. Der Workflow nutzt ihn nur für `worlds-hub`.

Der Token liegt ausschließlich verschlüsselt unter `CLOUDFLARE_API_TOKEN` in den Repository-Secrets. Kein Klartext in Dateien/Git/Logs und keine Übernahme in persönliche CLI-Konfiguration. Rechtzeitig vor Ablauf einen gleich begrenzten Token genehmigt rotieren und das Secret aktualisieren; nie stattdessen einen persönlichen Global API Key einsetzen.

Die bestehende lokale Wrangler-Anmeldung ist abgelaufen. Das hat keinen Einfluss auf die erfolgreiche Actions-Bereitstellung. `npm run deploy:check` funktioniert ohne produktiven Zugang.

## Verifikation des ersten Releases

44 Tests, Typprüfung, ESLint, Build, Dependency-Audit, Worker-Upload und produktive Smoke-Tests erfolgreich. Alle fünf öffentlichen Seiten, Konto, Styles/Script, robots.txt, Sitemap, Canonicals, OG, 404 und die deaktivierten SSO-Routen wurden real abgerufen. HTTP liefert 308 zur gewünschten HTTPS-Adresse; HTTPS liefert 200 mit gültiger Zertifikatsprüfung. Live-Browseransicht funktioniert ohne Konsolenfehler.

Die ursprüngliche Sites-Veröffentlichung bleibt private Zusatzvorschau. Cloudflare Workers Builds wurde nicht mit einem breiten automatisch erzeugten Token aktiviert; die Produktion verwendet den geprüften GitHub-Actions-Weg.

Aktualisierte Landingpage/Music-Verknüpfung und deaktivierte Identity-Komponenten: Actions 41802178235, Source ea28a97, erfolgreich einschließlich 44 Tests und Live-Smoke.

## Ursprünglicher isolierter Identity-Pilot

Neue D1 worlds-hub-auth, UUID e9da655e-ef44-457b-8b85-d1d6268456e4, EU-Jurisdiktion; Schema ausschließlich dort über die Dashboard-Konsole angewandt und Tabellen/Indizes verifiziert. Der begrenzte Deploy-Token erhält keine zusätzlichen D1-Verwaltungsrechte. Binding nutzt die bekannte UUID. Cookie-Signatur wird ausschließlich auf ausdrücklichen Workflow-Aufruf initialisiert; bestehende Schlüssel bleiben erhalten.

Hub-Pilot Source 266f937, Actions 41804879438, Version 4b6de522-078c-4f9d-a8e4-22de0c575f82: 45 Tests und Produktions-Smoke erfolgreich. Echte Safari-Abnahme: verifiziertes zentrales Konto, persönliche OAuth-Freigabe, signaturgeprüfter Code-/Token-/Userinfo-Ablauf, `/konto` zeigt eigene aktive Hub-Sitzung. Welten noch nicht produktiv umgestellt.
