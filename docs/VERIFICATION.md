# Worlds Hub – Produktionsabnahme

Stand: 13.12.2026 UTC. Die Tabelle nennt die für die Worlds-Integration
zuletzt belegten Releases. Frühere Piloten, Rücknahmen und Sicherungen stehen
in [PROGRESS.md](../PROGRESS.md) und in der [Migrationsübersicht](MIGRATION-INVENTORY.md).

## Produktive Funktionen und Prüfungen

| Anwendung | Commit und Cloudflare-Worker-Version | Nachweis |
| --- | --- | --- |
| [Worlds Hub](https://worlds-hub.maki26.workers.dev/) | `e201af4` · `1e183e46-c596-4284-88dc-3013eb0b0b31` | 102 Tests, Typprüfung, Lint, Audit, Build und separate Live-Prüfung bestanden. Der private Sprachdienst ist veröffentlicht. Beide Sitemap-Formate liefern dieselben zehn URLs. Das ICO-Favicon antwortet mit HTTP 200. [Upload](https://github.com/manuelk2607/Worlds-Hub/actions/runs/49138423333) · [Live-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/49138650788) |
| [Music-Worlds](https://music-worlds.maki26.workers.dev/) | `1c74cb3` · `c9425b6c-b573-499c-89f1-9ca762c7bfa9` | Profil-Einstieg nach Sprachwelten-Vorbild. Produktionslauf mit Tests, Integration, Build, Upload und Live-Prüfung bestanden. Chromium und WebKit bestätigten die Übernahme der zentralen Sprache mit lokalen Testdaten. Die frühere Kontoabnahme bestätigte die bestehende Profil-ID. [Release](https://github.com/manuelk2607/Music-Worlds/actions/runs/49034575462) · [Sprachübernahme](https://github.com/manuelk2607/Music-Worlds/actions/runs/48961109228) |
| [Sprachwelten](https://sprachwelten.maki26.workers.dev/) | `6130be1` · `5c601753-9912-4e2a-a3a5-8188fa9d336c` | CI, Browserprüfungen, DE/EN-Routen, Worlds-Anmeldung und Abmeldeempfänger bestanden. Die bereinigte Version enthält 41 öffentliche Dateien. Die frühere Kontoabnahme bestätigte die bestehenden Beiträge und Rollen. [CI](https://github.com/manuelk2607/Sprachwelten/actions/runs/48960914076) |
| [IT-Worlds](https://it-worlds.maki26.workers.dev/) | `2600c05` · `bc0ef8e2-4985-40a2-98be-77be7ad1767b` | Profil-Einstieg am Desktop und mobil. Lokale Tests, GitHub-Qualitätsprüfung und Build bestanden. Deutsche und englische Kontoroute, Worlds-Anmeldung und Abmeldeempfänger bestanden live. Die frühere Kontoabnahme bestätigte alle drei Lernfortschritte. [Prüflauf](https://github.com/manuelk2607/IT-Worlds/actions/runs/49034560968) |
| [Slop Urself](https://slopurself.maki26.workers.dev/) | `6040b67` · `bd882a82-283e-466a-80d4-0d38497fc9f1` | Chromium- und WebKit-CI mit Zehn-Spieler-Archivpartie bestanden. Die öffentliche Generierung ist gesperrt. Die frühere Kontoabnahme bestätigte Lobby, Statistik, Archiv und persönliche Hugging-Face-Verknüpfung. [CI](https://github.com/manuelk2607/Slop_Urself/actions/runs/49101522392) |

## Anmeldung, Sitzungen und Daten

Der Hub-Lauf mit Commit `6f0c4f5` bestätigte die korrigierte öffentliche
Produktionsprüfung in GitHub Actions. Build, Tests, Audit sowie die
Live-Prüfung für Abmeldung und Kontolöschung bestanden. GitHub übersprang
alle Upload-Schritte. [Prüflauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48804881849)

Worlds Hub liegt im eigenständigen [Repository](https://github.com/manuelk2607/Worlds-Hub).
Neon Auth verwaltet die zentrale Identität, E-Mail-Bestätigung und Zugangsdaten.
Der Hub und die vier Anwendungen verwenden getrennte OIDC-Clients mit
Authorization Code und PKCE sowie eigene, an den jeweiligen Host gebundene
Sitzungscookies. Rollen, Inhalte und lokale Profil-IDs liegen in den vier
Projektdatenbanken. D1 speichert Hub-Sitzungen, Sprachpräferenzen sowie
pseudonyme Zuordnungs- und Sicherheitsnachweise. Adventskalender ist unabhängig.

Die produktive Browserabnahme bestätigte die Wiederverwendung einer zentralen
Sitzung in allen vier Projekten. Beim projektübergreifenden Abmelden waren
nach Neuladen alle vier Sitzungen beendet. Die vier Projektdatenbanken
bestätigten den Widerruf. Registrierung und E-Mail-Bestätigung wurden mit
dem produktiven Hub geprüft. Der vollständige Passwort-Reset mit echter
E-Mail-Zustellung wurde isoliert in DE und EN abgenommen. Der Reset widerruft
Anmeldesitzungen bei Neon Auth. Für bestehende Projektsitzungen führt der
Hub nach erneuter Anmeldung zur Aktion „Auf allen Geräten abmelden“. Der
produktive Safari-Test vom 11.12. bestätigte den automatischen Widerruf nach
einem regulären Passwortwechsel. Ein bestätigtes Testkonto hatte vorher aktive
Sitzungen im Hub und in allen vier Welten. Der Hub bestätigte vier Zustellungen.
Nach Neuladen zeigten alle fünf Tabs wieder die Anmeldung. Der Inhaber
meldete sich mit dem neuen Passwort wieder im selben Hub-Konto an. Die zentrale
Selbstlöschung ist seit 10.12. produktiv. Ein separater Produktivtest löschte
ein freigegebenes synthetisches Konto und bestätigte vier Zustellungen.
[Abmeldelauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/44168123138) ·
[Kontobetrieb und Sicherungen](IDENTITY-LIFECYCLE.md)

Pro Projekt ist ein Altprofil nach bestätigter Eigentümerschaft verknüpft.
Die Übernahme prüft Altprofil und zentrale Anmeldung getrennt. Zwei
Sprachwelten-Profile warten noch auf den Nachweis der Inhaber. Ein IT- und
vier Slop-Testprofile wurden nach Sicherung und lokaler Rücknahmeprüfung
gelöscht. Separate produktive Abfragen bestätigten die Löschung und den
Erhalt der übrigen Lern-, Spiel- und Videodaten.
[Migrationsübersicht](MIGRATION-INVENTORY.md)

## Oberfläche, Sprachen und Auffindbarkeit

Die Hub-Startseite zeigt alle vier Projektkacheln. Sprachwahl, Dark Mode,
Kontoseiten, Projektlinks und Übernahmehilfe sind auf Deutsch und Englisch
verfügbar. Die erste Wahl folgt der Browsersprache mit Deutsch als Rückfall.
Die Präferenz kann im zentralen Profil gespeichert werden. Alle vier Projekte übernehmen die zentrale Sprache beim nächsten
Worlds-Rücksprung. Privat gebundene Worker-Verbindungen übernehmen nur die
Sprache. Slop Urself wendet sie auf die Worlds-Oberfläche und das Spiel an.
Der Kontoinhaber wählte Englisch im Hub und
bestätigte den automatischen Wechsel nach der Anmeldung in IT-Worlds,
Sprachwelten, Music-Worlds und Slop Urself im Produktivbetrieb.
Benutzertexte bleiben in ihrer Originalsprache. [Sprachvertrag](I18N.md)

Der DE/EN-Schalter im Spiel ist seit Slop-Worker
`bd882a82-283e-466a-80d4-0d38497fc9f1` produktiv. Chromium und WebKit
bestätigten die Sprachwahl und Speicherung bei Desktop- und Mobilbreite.
Lokale Browserprüfungen bestätigten den Wechsel in einem aktiven Raum
und mit einem simulierten angemeldeten Worlds-Profil. Der Live-Release
bestätigte die aktive zentrale Anmeldung und die Generierungssperre.
GitHub Actions bestand unter Chromium. Der WebKit-Gesamtlauf bestand
die Sprachprüfungen und meldete im Zehn-Spieler-Test am lokalen
Cloudflare-Modell ein Zeitlimit. Die nachgeschärfte Prüfung wartet auf die
Bestätigung jeder einzelnen Stimme. Danach bestanden die vollständigen
GitHub-Läufe in Chromium und WebKit, einschließlich aller 81 Stimmen der
Zehn-Spieler-Partie. [CI](https://github.com/manuelk2607/Slop_Urself/actions/runs/49101522392)

Anonyme Produktionsabrufe bestätigten die gegenseitige Verlinkung am 11.12.
Beide Hub-Startseiten verlinken alle vier Welten. Die öffentlichen
Einstiegspunkte aller vier Projekte liefern HTTP 200 und enthalten im HTML
einen direkten Link zurück zum Hub.

Am 11.12. lieferten GET und HEAD der Hub-Sitemap HTTP 200. Die XML-Sitemap
enthält zehn öffentliche DE/EN-URLs. Alle zehn liefern ohne Weiterleitung
HTTP 200, haben jeweils einen eigenen Titel, eine eigene Meta-Beschreibung
und einen Canonical auf die exakte Sitemap-URL. Die fünf Sprachpaare
stimmen in HTML und XML gegenseitig überein, einschließlich `x-default`.
Beide Startseiten liefern ein sprachlich passendes `WebSite`-Schema mit
vier Projektverweisen. Der Google-Verifizierungstag steht im
HTML-Head beider Startseiten. Konto- und Identitätsseiten liefern `noindex`
und `no-store`. Die Search-Console-Inhaberschaft wurde bestätigt. Der letzte
einsehbare Bericht vom 09.12. zeigte die deutsche Startseite als indexiert
und für die Sitemap einen Abruffehler. Am 11.12. zeigte die Search Console
weiterhin den Fehler zum Abruf vom 09.12. Der Live-Test derselben Sitemap
meldete am 11.12. „Crawling erlaubt: Ja“ und „Seitenabruf: Erfolgreich“.
Google bestätigte die erneute Einreichung. Die Detailansicht nennt den
11.12. als neues Lesedatum und meldet weiterhin einen Abruffehler mit null
erkannten Seiten. Seit dem 12.12. liefert der Hub zusätzlich eine Text-Sitemap
mit denselben zehn URLs. Direkte Produktionsabrufe bestätigten HTTP 200 für
GET und HEAD sowie die Verweise auf beide Formate in `robots.txt`.
Suchmaschinen können beide Formate dort entdecken. Der Kontoinhaber reichte
`sitemap.txt` am 12.12. in Search Console ein und meldete unmittelbar danach
den Status „Konnte nicht abgerufen werden“. Dieser Befund stammt aus seinem
Bericht. Die letzte geprüfte Anzeige meldete keine manuellen Maßnahmen.
Der direkte Vergleich vom 13.12. zeigte „Erfolgreich“ für IT-Worlds und
Sprachwelten. Im Hub zeigte die Detailansicht für `/sitemap.xml` den 12.12.
als Lesedatum, null erkannte Seiten und keinen spezifischen Fehlercode.
Alle drei öffentlichen XML-Sitemaps antworteten auf GET und HEAD mit HTTP 200.
Die zehn Hub-Zielseiten waren direkt mit HTTP 200, eigener Canonical-Adresse
und `index,follow` abrufbar. Die Search Console zeigte zunächst nur `/sitemap.xml`
in der Hub-Liste. Nach erneuter Einreichung am 13.12. zeigte sie für
`/sitemap.txt` „Erfolgreich“, den 13.12. als Lesedatum und zehn erkannte
Seiten. Für `/sitemap.xml` meldete sie weiterhin „Konnte nicht abgerufen
werden“. Beide Dateien enthalten dieselben zehn URLs.
Die Zahl der von Google indexierten Hub-Seiten wurde nicht erneut erhoben.
[XML-Sitemap](https://worlds-hub.maki26.workers.dev/sitemap.xml) ·
[Text-Sitemap](https://worlds-hub.maki26.workers.dev/sitemap.txt) ·
[Google-Hilfe zum Sitemap-Bericht](https://support.google.com/webmasters/answer/7451001) ·
[Search Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fworlds-hub.maki26.workers.dev%2F)

Der Crawling-Bericht meldete am 11.12. keine Hostprobleme, und Google
bewertet `robots.txt` als gültig. Von vier ausgewiesenen Anfragen vom
02.12. lieferten die Startseite, das Client-Skript und `/favicon.svg`
HTTP 200. Der einzige ausgewiesene HTTP 404 betraf `/favicon.ico`.
Der Bericht enthält keinen Beispielabruf für `/sitemap.xml` und erklärt
die Meldung des separaten Sitemap-Berichts daher nicht.
Am 13.12. veröffentlichte der Hub das bestehende Symbol als 64×64-ICO und
verlinkte es in beiden Sprachfassungen. Die Live-Prüfung bestätigte HTTP 200
für GET und HEAD, den richtigen Inhaltstyp und die exakten veröffentlichten
Dateibytes. Google hat den neuen Favicon-Abruf noch nicht bestätigt.
[Crawling-Bericht](https://search.google.com/search-console/settings/crawl-stats?resource_id=https%3A%2F%2Fworlds-hub.maki26.workers.dev%2F)

Direkte, anonyme Produktionsabrufe am 11.12. bestätigten `noindex` für
Sprachwelten-Profil und Verwaltung sowie die IT-Worlds-Fortschrittsseite.
Diese IT-Seite lädt den persönlichen Lernstand aus einer geschützten API.
Die Profil-API von Music-Worlds und die Statistik-API von Slop Urself
antworteten ohne Anmeldung mit HTTP 401, `noindex` und `no-store`.
Ein ungültiger Sprachwelten-Raumpfad lieferte HTTP 404. Die Raumroute
verwendet im Quellcode die privaten Seitenmetadaten.

## Kosten und verbleibende Abnahme

Der belegte Neon-Tarif ist Free. Die Ablesung vom 11.12. lag bei allen fünf
Projekten innerhalb des freien Rechenkontingents. Die fünf öffentlichen
Repositories verwenden kostenfreie GitHub-Standardrunner. Der Kontoinhaber
bestätigte für Cloudflare und GitHub jeweils 0,00 EUR bis zum 11.12.2026.
[Kosten, Messdaten und Tarifquellen](COSTS.md)

Die Begleitung der zwei verbleibenden Sprachwelten-Übernahmen ist an den
Auftraggeber übergeben. Die Inhaber bestätigen beide Anmeldungen im
produktiven Dialog. Die Search Console verarbeitet die Text-Sitemap. Ihr
separater XML-Eintrag meldet weiterhin einen Abruffehler. Die öffentliche
Slop-Videogenerierung bleibt gesperrt. Die Browserabnahme verwendete das
Archivspiel mit persönlicher HF-Verbindung.
