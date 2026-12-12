# Worlds Hub – Produktionsabnahme

Stand: 12.12.2026 UTC. Die Tabelle nennt die für die Worlds-Integration
zuletzt belegten Releases. Frühere Piloten, Rücknahmen und Sicherungen stehen
in [PROGRESS.md](../PROGRESS.md) und in der [Migrationsübersicht](MIGRATION-INVENTORY.md).

## Produktive Funktionen und Prüfungen

| Anwendung | Commit und Cloudflare-Worker-Version | Nachweis |
| --- | --- | --- |
| [Worlds Hub](https://worlds-hub.maki26.workers.dev/) | `a9d9f4f` · `a2e9a901-ec12-4476-a83a-b9faf76a5e3e` | 99 Tests, Typprüfung, Lint, Audit, Build und Live-Prüfung bestanden. XML- und Text-Sitemap liefern dieselben zehn URLs und sind in `robots.txt` verlinkt. Die Übernahmehilfe in DE/EN wurde mit Chromium bei 1440 px und WebKit bei 320 px geprüft. [Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48958844436) · [Frühere Browserprüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48755471331) |
| [Music-Worlds](https://music-worlds.maki26.workers.dev/) | `7ab87dc` · `6c14886c-23d5-4d2f-a2a5-0d5aafbb8d22` | 65 Tests, 474 isolierte Integrationsprüfungen, Worlds-Anmeldung mit Profilkontinuität und Live-Prüfung. Das verknüpfte Gastprofil nutzt seine bestehende Profil-ID. Navigation zum Hub in DE/EN einschließlich mobiler Fußzeile. [Release](https://github.com/manuelk2607/Music-Worlds/actions/runs/48753896511) |
| [Sprachwelten](https://sprachwelten.maki26.workers.dev/) | `6db0023` · `abb81556-40b5-4980-8bb1-fb1e4ea786ae` | 241 Tests, 204 Browserfälle und isolierte Auth- und HTTP-Integration. Die bestätigte Zuordnung erhält die ursprüngliche Profil-ID und Rollen. Der Inhaber sah seine bisherigen Beiträge nach der Worlds-Anmeldung. [Prüfungen](https://github.com/manuelk2607/Sprachwelten/actions/runs/48662030040) · [Integration](https://github.com/manuelk2607/Sprachwelten/actions/runs/48662029981) |
| [IT-Worlds](https://it-worlds.maki26.workers.dev/) | `72f6f77` · `634a8044-9181-4a6a-b6fc-b0e70fcef7d9` | 142 Tests bestanden, 11 optionale übersprungen. Typprüfung, Build, 528 öffentliche Sitemap-Seiten und private Zugriffsgrenzen geprüft. Der Inhaber bestätigte alle drei bisherigen Lernfortschritte nach der Umstellung. [Prüfung](https://github.com/manuelk2607/IT-Worlds/actions/runs/47216156783) |
| [Slop Urself](https://slopurself.maki26.workers.dev/) | `604f35f` · `010325c5-87b5-45dc-9ad7-bfde681c6f00` | 18 Prüfungen am produktiven Worker. Die erneute Anmeldung öffnete das bisherige Spielprofil mit Lobby, Statistik und Archiv. Die persönliche Hugging-Face-Verknüpfung blieb am Profil, die Sperre für öffentliche Videogenerierung blieb aktiv. [Produktionsprüfung](https://github.com/manuelk2607/Slop_Urself/actions/runs/47131826175) |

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
Die Präferenz kann im zentralen Profil gespeichert werden. Die Übernahme
durch Schwesteranwendungen ist über einen gemeinsamen Sprachvertrag
vorbereitet. Benutzertexte bleiben in ihrer Originalsprache. [Sprachvertrag](I18N.md)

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
Bericht. Die Ergebnisse von Googles automatischen Wiederholungsversuchen
stehen aus. Die letzte geprüfte Anzeige meldete keine manuellen Maßnahmen.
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
produktiven Dialog. Google meldet beim erneuten XML-Abruf weiterhin einen
Fehler. Für die am 12.12. eingereichte Text-Sitemap bleibt der erfolgreiche
Abruf offen. Der nächste Abgleich ist für den 15.12. vorgesehen. Falls Google
den Abruf weiterhin als fehlgeschlagen meldet, sind die Fehlerdetails für
diesen Eintrag der nächste Anhaltspunkt. Die öffentliche Slop-Videogenerierung
bleibt gesperrt. Die Browserabnahme verwendete das Archivspiel mit
persönlicher HF-Verbindung.
