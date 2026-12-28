# Worlds Hub — Fortschritt

## Gemeinsame Infrastruktur und Auth-Release 0.1.9

- SDK 0.1.9 ist für neue Worlds im privaten GitHub-Repository `manuelk2607/Worlds-Auth-SDK` unter `2489a4b` verfügbar. GitHub verweigert den anonymen Zugriff. Der bisherige öffentliche Paketbranch bleibt für bestehende Verbraucher erhalten. Gegenüber 0.1.8 ändern sich die Paketversion und die neue SQL-Vorlage. Laufzeitcode und sieben vorhandene Exporte sind identisch.
- Hub-Kandidat `1cfb00a` mit Build, Typprüfung und 104 bestandenen Tests geprüft. npm meldet keine Findings bei Produktionsabhängigkeiten. Cloudflare-Dry-Run mit vier Abmeldeempfängern, D1, IT-Dienst und aktiver Kontolöschung sowie die fünf produktiven OIDC-Loginstarts geprüft. Der Kandidat wurde nicht produktiv ausgerollt.
- Ein isolierter neuer Worker installierte das SDK mit `npm ci` und frischem Cache aus dem privaten Git-Commit. Alle sieben Exporte wurden im Wrangler-Dry-Run gebündelt. Anmeldung, Sprachübernahme, Abmeldung und Widerruf liefen mit Test-IdP, PGlite und der paketierten SQL-Vorlage. Der produktive Build-Runner einer neuen World erhält seinen eigenen Lesezugang bei deren Einrichtung.
- Wechsel auf 0.1.9 in isolierten Kopien der bestehenden Worlds geprüft. IT-Worlds `8ef5312` mit 15 bestandenen Tests, einem übersprungenen optionalen PostgreSQL-Test, Astro-Prüfung und Dry-Run. Sprachwelten `3ee9f1b` mit 40 Tests, 48 Browserfällen und Worker-Build. Music-Worlds `0d838a3` mit fünf Tests, Typprüfung und Worker-Build. Slop Urself `e853b55` bleibt auf seinem funktionierenden Adapter (38 Tests, ein optionaler Skip, Dry-Run). Der direkte Austausch scheitert dort am Sitzungsadapter und ändert den erneuten Login.
- Der lokale SDK-Einstieg für Geo und weitere Worlds steht. Ein neuer produktiver Client benötigt Registrierung bei Neon Auth und einen Hub-Rollout. Die fünfte World braucht zusätzlich ihre private Empfängerbindung. Für den geprüften Hub-Stand sind keine produktiven Datenbankmigrationen nötig. [Integrationsvertrag](docs/INTEGRATION.md) · [Bereitstellung und Rücknahme](docs/CLOUDFLARE.md). Die Release-Abnahme ist abgeschlossen. Registrierung, gehosteter CI-Lauf und produktiver Login folgen bei der ersten neuen World.

## Produktivrollout · 27.12.2026

- Hub-Release `30a61d7` mit Auth-SDK 0.1.9 ist live. [Actions 52119602675](https://github.com/manuelk2607/Worlds-Hub/actions/runs/52119602675) veröffentlichte Cloudflare-Version `bc170dcf-167f-4e87-8882-3bfd714a2c10` um 14:02 UTC. Cloudflare bestätigt 100 Prozent Traffic. Die vorherige Version `1e183e46-c596-4284-88dc-3013eb0b0b31` ist weiterhin als Rollback verfügbar. Ein Rollback war nicht erforderlich.
- 104 Tests, Build, Dependency-Audit und Live-Smokes bestanden. Hub-Anmeldung und lokale Abmeldung im Browser bestanden. OIDC-Starts, registrierte Rücksprungadressen und die von Neon angeforderten Hub-Anmeldeseiten wurden für alle vier Worlds bestätigt. Fremde Origins wurden bei Login, Abmeldung und Widerruf abgewiesen. Der Live-Tail der geprüften Hub-Anfragen zeigte keine Warnungen oder Ausnahmen.
- Cookie-Secret, D1-Bindung, die vier Abmeldeempfänger und der IT-Dienst sind weiterhin vorhanden. Die produktive Kontolöschroute und der Search-Console-Tag blieben aktiv. Keine Datenbankmigration und kein Deployment einer anderen World.
- IT-Worlds erreichte eine aktive Anmeldung, Music-Worlds die Auswahl zur Profilanlage. Sprachwelten erreichte mit dem isolierten Testkonto die Freigabeseite im Hub. Für den Rücksprung braucht die Fernsteuerung Zugriff auf genau dieses Safari-Fenster. Die Freigabeprüfung hat das Auslesen des anderen Vordergrundfensters abgelehnt. Nach Freigabe im Testfenster sind der Sprachwelten-Rücksprung, die Slop-Urself-Anmeldung und die globale Abmeldung mit vier aktiven Projektsitzungen zu prüfen.

## Erweiterung um Knowledge und Trivia · 27.12.2026

- Planungsentwurf mit Codeabgleich aller fünf GitHub-Repositories und Prüfung der Quellenlizenzen erstellt. [Architektur](docs/ARCHITECTURE.md) · [Umsetzungsplan](docs/IMPLEMENTATION_PLAN.md) · [Abnahme](docs/ACCEPTANCE.md).
- Entschieden: Classic Pub Quiz erscheint zuerst. Das private Live Pub Quiz folgt als eigene Freigabe.
- Entschieden: Der Host benötigt ein Worlds-Konto. Gäste nehmen am privaten Live Pub Quiz per befristetem Raumcode teil.
- Entschieden: IT-Worlds und Sprachwelten stellen die beiden Startpakete für Knowledge bereit. Geo Worlds folgt später.
- Planung freigegeben: Knowledge und Trivia teilen einen Spiele-Worker mit eigenem Release außerhalb des Hub-Workers. Inhalte, Regeln und Statistiken bleiben getrennt.
- Nächster Schritt nach separatem Umsetzungsauftrag: Paket P0 für Verträge und redaktionelle Testbestände.
- Verifiziert: Quellpfade, GitHub-Stände, öffentliche Anbieterbedingungen und Dokumentverweise. Funktions-, Last- und Abnahmetests gehören zur späteren Umsetzung. Keine Migration oder Bereitstellung.

## Abschlussstand 18.12.2026

Worlds Hub ist funktional abgeschlossen. Der lokale Branch und `origin/main`
wurden mit GitHub abgeglichen; der veröffentlichte Hub entspricht dem
Quellstand `e201af4`, spätere Änderungen betreffen ausschließlich Dokumentation.
Die Sprachübernahme in allen vier Welten wurde vom Kontoinhaber bestätigt.
Die Hub-Text-Sitemap war in der Search Console erfolgreich (zehn Seiten).

Slop Urself: Die nicht vorhandene Text-Sitemap wurde aus der Search Console
entfernt, `sitemap.xml` am 18.12. erneut eingereicht. Der direkte Abruf, auch
mit Googlebot-Kennung, liefert ohne Weiterleitung HTTP 200 und `application/xml`;
das XML ist wohlgeformt und die robots.txt erlaubt den Abruf. Google meldete
unmittelbar danach weiterhin „Konnte nicht abgerufen werden“. Die tatsächliche
Verarbeitung durch Google bleibt abzuwarten; bei anhaltendem Fehler den
Sitemap-Bericht in der Search Console erneut prüfen. Eine Googlebot-Kennung
beweist nicht den Abruf von Googles tatsächlichen Servern.

Stand: 2026-12-13 (UTC)

IT-Worlds (`2600c05`) und Music-Worlds (`1c74cb3`) zeigen produktiv
den Profilknopf mit Personensymbol und einen direkten Link zur
Kontoverwaltung im Hub nach dem Vorbild von Sprachwelten. Anonyme
Live-Browserprüfungen in DE/EN und Prüfungen mit lokalen Testsitzungen
bestanden. Die projektbezogenen Profilfunktionen bleiben erreichbar.

Die automatische Sprachübernahme beim Worlds-Login ist in allen vier
Projekten produktiv. Die Auswahl wird im Hub-Profil gespeichert. Nach der
Anmeldung übernimmt jedes Projekt DE oder EN über den privaten Hub-Dienst
und behält das angeforderte Ziel. Datenbanktabellen, Rollen und Zuordnungen
wurden nur lesend geprüft. Keine Datenbankmigration.

| Worker | Quellcommit | Produktive Version |
| --- | --- | --- |
| Worlds Hub | `e201af4` | `1e183e46-c596-4284-88dc-3013eb0b0b31` |
| Music-Worlds | `1c74cb3` | `c9425b6c-b573-499c-89f1-9ca762c7bfa9` |
| IT-Worlds | `2600c05` | `bc0ef8e2-4985-40a2-98be-77be7ad1767b` |
| Sprachwelten | `6130be1` | `5c601753-9912-4e2a-a3a5-8188fa9d336c` |
| Slop Urself | `6040b67` | `bd882a82-283e-466a-80d4-0d38497fc9f1` |

Tests, Builds und produktive öffentliche Prüfungen bestanden. Workerd prüfte
beide gültigen Sprachwerte, fehlende Präferenz, fremden Aussteller und den
privaten Abruf. Chromium und WebKit bestätigten die Übernahme mit Testdaten
bei widersprechender lokaler Sprache. Slop Urself nutzt die Präferenz für
die Worlds-Oberfläche und das Spiel. Der Kontoinhaber bestätigte produktiv die
automatische Übernahme von Englisch nach der Anmeldung in allen vier
Projekten. Sprachwelten und Slop wurden nach Erkennung
lokaler Synchronisierungskopien mit bereinigten Paketen erneut ausgerollt.
[Produktionsabnahme](docs/VERIFICATION.md) · [Sprachvertrag](docs/I18N.md)

Slop Urself hat jetzt einen DE/EN-Schalter im Spiel. Die Wahl bleibt beim
Neuladen gespeichert. Ein Wechsel erhält Anmeldung, Raum und Eingaben.
Produktiv geprüft in Chromium (1280 Pixel) und WebKit (320 Pixel).
Spieloberfläche bis `6040b67`, Worker `bd882a82-283e-466a-80d4-0d38497fc9f1`.
Die Übernahme der zentral gespeicherten Sprache beim SSO bleibt aktiv.

Die [Produktionsabnahme](docs/VERIFICATION.md) bündelt die belegten Releases,
Prüfungen, übernommenen Profile und offenen Nachweise. Sitemap-GET und -HEAD
liefern weiterhin HTTP 200. Direkte Produktionsabrufe bestätigten
`noindex` an privaten Oberflächen und APIs der vier Welten. Am 11.12.
bestätigte Googles Live-Test den Sitemap-Abruf. Google nahm die Sitemap
erneut an. Die Detailansicht zeigte am 11.12. einen Abruffehler und null
erkannte Seiten. `a9d9f4f` veröffentlichte die Text-Sitemap.
`/sitemap.txt` liefert produktiv dieselben zehn öffentlichen URLs wie das
XML. GET und HEAD liefern HTTP 200. Die produktive `robots.txt` verweist
auf beide Formate. Vorabumgebungen veröffentlichen keine Sitemap-Adressen.
99 Tests, Typprüfung, Lint, Build, Audit und die Live-Prüfung einschließlich
Kontolöschroute bestanden. Der Kontoinhaber reichte die Text-Sitemap am
12.12. ein und meldete zunächst einen Abruffehler.
[GitHub-Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48958844436)

Der Vergleich vom 13.12. bestätigt erfolgreiche XML-Einträge für Sprachwelten
und IT-Worlds. Die Detailansicht des Hubs nennt den 12.12. als Lesedatum und
weiterhin null erkannte Seiten. Alle drei XML-Dateien liefern HTTP 200 und
sind gültiges XML. Alle zehn Hub-Ziele liefern HTTP 200 und ihre eigene
Canonical-Adresse. Die Text-Sitemap erschien beim Vergleich zunächst nicht
in der Einreichungsliste. Nach der erneuten Einreichung am 13.12. bestätigte
die Search Console den Abruf von `/sitemap.txt` mit „Erfolgreich“ und zehn
erkannten Seiten.
Der XML-Eintrag meldet weiterhin „Konnte nicht abgerufen werden“. Beide
Dateien enthalten dieselben zehn öffentlichen Seiten.
[Search Console](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fworlds-hub.maki26.workers.dev%2F)

Der HTTP 404 für `/favicon.ico` aus dem Crawling-Bericht ist produktiv
behoben. Beide Startseiten verlinken das bestehende Symbol als 64×64-ICO.
Typprüfung, Lint, Build, Audit und 102 Tests bestanden. Die erste Prüfung
direkt nach dem Upload erhielt noch eine Seite ohne den neuen Link. Die
[separate Live-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/49138650788)
bestand ohne weiteren Upload, einschließlich Abmeldung und Kontolöschroute.
Die [Slop-Urself-CI](https://github.com/manuelk2607/Slop_Urself/actions/runs/49101522392)
bestätigt den Zehn-Spieler-Test in Chromium und WebKit.

Der produktive Passwortwechsel eines bestätigten Testkontos beendete in
Safari die vorher aktiven Sitzungen im Hub und in allen vier Welten.
Der Hub bestätigte vier Zustellungen. Nach Neuladen zeigten alle fünf Tabs
wieder die Anmeldung. Die Anmeldung mit dem neuen Passwort im selben
Testkonto gelang. [Kontobetrieb](docs/IDENTITY-LIFECYCLE.md)

Die Hub-Kontoseite bietet vor und nach der Anmeldung eine aufklappbare
Übernahmehilfe in DE und EN. Sie führt zu den bestehenden Anleitungen und
erklärt, dass ein Altprofil vor dem Anlegen eines neuen Profils übernommen
werden sollte. Bei fehlender Anmeldedienst-Konfiguration zeigt der Hub
den Ausfallhinweis. 99 Tests, Typprüfung, Lint, Audit, Build und Worker-
Trockenlauf bestanden. Chromium bei 1440 px und WebKit bei 320 px prüften
Tastatur, Touch, den Sprachwechsel bei geöffneter Hilfe und die Links.

`e6e9652` läuft als Worker `6034de20-ddcb-491c-98ec-75a8fdc9f0ef`.
Der GitHub-Lauf lud den Worker erfolgreich hoch. Die erste Live-Prüfung
zählte die Linkziele und ihre Sprachwechselattribute doppelt. Die korrigierte
Prüfung vergleicht die vier `href`-Ziele beider Kontoseiten und bestand live
einschließlich Anmeldung, Abmeldeempfängern und Kontolöschroute. Dafür war
kein weiterer Upload erforderlich.
[GitHub-Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48755471331)

GitHub Actions kann den laufenden Worker mit `verify_deployed=true` prüfen.
Lauf `48804881849` bestand Build, Tests, Audit und den Live-Test
einschließlich Abmeldung und Kontolöschroute. Alle Upload-Schritte wurden
übersprungen. [GitHub-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48804881849)

Music-Worlds verlinkt den Hub auf Deutsch und Englisch in der gewählten
Sprache. Der Link steht am Desktop im Seitenkopf und mobil im Seitenfuß.
Chromium und WebKit, 65 Tests, 474 Integrationsprüfungen sowie die beiden
produktiven Sprachfassungen der Navigation wurden erfolgreich geprüft.
[Music-Worlds-Release](https://github.com/manuelk2607/Music-Worlds/actions/runs/48753896511)

Nach Sicherung und lokaler Rücknahmeprüfung sind fünf freigegebene
Testprofile produktiv gelöscht. IT-Worlds behält 16 Lernfortschritte,
darunter die drei bestätigten. Slop behält seine Spiel- und Videodaten.
Vier Altprofile sind produktiv verknüpft. Die Begleitung der beiden
verbleibenden Sprachwelten-Übernahmen ist an den Auftraggeber übergeben.
[Migrationsübersicht](docs/MIGRATION-INVENTORY.md)

Der IT-Worlds-Eigentümerzugang wurde rotiert. Ein neuer Datenbankzugriff
über die Eigentümerrolle und die getrennte Anwendungsrolle funktionierte.
Die Kontoseite antwortete mit HTTP 200, die private Lernfortschritts-API
ohne Anmeldung mit HTTP 401.

Die Neon-Produktionsprojekte lagen am 11.12. im Free-Kontingent.
Cloudflare Analytics meldete für den 10.12. UTC 1.014 Aufrufe der fünf
Worlds-Worker sowie 882 gelesene und 327 geschriebene Hub-D1-Zeilen.
Der Kontoinhaber bestätigte für Cloudflare und GitHub bis zum 11.12.2026
jeweils 0,00 EUR.
[Kosten](docs/COSTS.md)

Wrangler 4.171.0, `minimatch` 11.0.12 und `cross-spawn` 7.1.2 schließen die
fünf Befunde im vollständigen npm-Audit. Der Audit meldet null Befunde.
99 Tests, Typprüfung, Lint, Build und Worker-Trockenlauf bestanden. Die
Prüfsummen des gebauten Workers und der Hosting-Datei sind identisch.

Die dauerhafte Selbstlöschung ist seit 22:11 UTC produktiv. `ea0545a`
läuft als Worker `9e39226e-3bd3-4e8f-b194-4d213b150c7e`.
Vor der Freigabe meldete D1 null offene Löschaufträge. Die D1-Sicherung und
der Neon-Wiederherstellungspunkt stehen in [IDENTITY-LIFECYCLE.md](docs/IDENTITY-LIFECYCLE.md).
Der [Produktionslauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48659512714)
bestand 99 Tests, Typprüfung, Lint, Build, Audit und den Live-Smoke-Test.
Geprüft sind die Kontoeinstellungen auf Deutsch und Englisch, der Schutz vor
anonymen Löschanfragen und die vier Abmeldeempfänger. Die tatsächliche Löschung
war bereits im produktiven Einzeltest erfolgreich.

Zentrale Anmeldung und projektübergreifende Abmeldung laufen in allen vier
Welten. Jede Welt hat einen bestätigten Migrationsnachweis an den Hub
geliefert. Die getrennten Projektzuordnungen erhalten lokale IDs und
Berechtigungen.

Sprachwelten verwendet seit 22:14 UTC ebenfalls ausschließlich Worlds Hub
für reguläre Anmeldungen. `e19b275` startete als Worker
`eebdf8d6-5cca-4dac-8f38-b727058bb9fa`. Die Live-Prüfung bestätigte beide
Sprachen, PKCE, den Abmeldeempfänger und HTTP 403 ohne Sitzungscookie am
alten Anmeldeweg. Zwei Altprofile sind weiter selbst übernehmbar. Vor dem
Upload gab es keine gültigen Altsitzungen oder Übergangseinträge. Die
Datenbankstruktur blieb unverändert. Rücknahmeversion `98dcddf7`.
[Sprachwelten-Release](https://github.com/manuelk2607/Sprachwelten/pull/1)

Der anschließende [Beitragshotfix](https://github.com/manuelk2607/Sprachwelten/commit/6db0023)
läuft als Worker `abb81556-40b5-4980-8bb1-fb1e4ea786ae`. „Meine Beiträge“
öffnet aus beiden Bereichen mit allen eigenen Beiträgen. Das bestätigte
Altprofil hat 79 sichtbare Spielbeiträge, keine Lernbeiträge und einen
bereits gelöschten Beitrag. Lokal bestanden 241 Tests und vier gezielte
Browserfälle. Live lief der neue Browsercode. Anonyme Beitragsabfragen
blieben mit HTTP 401 gesperrt. Der Inhaber des verknüpften Altprofils
bestätigte die sichtbaren Beiträge nach der Worlds-Anmeldung.

Der Hub-Workflow enthält eine ausdrückliche Auswahl für die öffentliche
Kontolöschung nach erfolgreichem Neon-Pilot. Sie verlangt den projektspezifischen
Schlüssel, prüft den Produktionszweig und weist Pilot- oder Admin-Sitzungen in
diesem Modus ab. Standardveröffentlichungen halten die Route geschlossen.
97 Tests, Typprüfung, Lint, Build und vier Worker-Trockenläufe bestanden.
Sechs Fehlkonfigurationen wurden vor dem Upload abgewiesen. `96a4920` lief
als Hub-Worker `876af7a8-774e-4d72-b658-e917902d4ac0` mit geschlossener
Löschroute. Die [GitHub-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/47074747826)
stoppte beim ersten Versuch vor dem Hub-Upload, weil Sprachwelten den
Abmeldeempfänger nicht erreichte. Nach Rücknahme des Sprachwelten-Workers
bestand derselbe Hub-Lauf inklusive Live-Prüfung.

Am 03.12. wurde der freigegebene Neon-Editor-Schlüssel für Worlds Hub
Identity angelegt. Der lesende Zugriff auf den vorgesehenen Auth-Zweig
bestand, der Zugriff auf IT-Worlds wurde abgewiesen. Der Schlüssel ist
verschlüsselt in GitHub und Cloudflare hinterlegt. Vor dem Einzeltest lagen
Neon-Zeitpunkt `2026-12-03T22:36:01.229Z` (`0/2CB0C70`) und D1-Bookmark
`00000333-0000001e-00005136-117032e926dbe4e8ac1cd52b960f5f0d` vor.
Der [Pilot](https://github.com/manuelk2607/Worlds-Hub/actions/runs/47219085923)
aktivierte die Route für genau ein neues, verifiziertes Testkonto.
Die Eingabe des richtigen Passworts erzeugte um 22:38:09 UTC einen
D1-Auftrag mit Wiederholungszeitpunkt 22:48:09 UTC. Neon hatte das Konto
und seine Sitzung danach weiterhin. D1 bestätigte null Zustellungen, null
Projektzuordnungen und keine abgeschlossene Löschung. Das andere zentrale
Konto blieb vorhanden. Der genaue Fehler der Provider-Anfrage ist offen.

Die [Schließung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/47220254309)
bestand inklusive Produktionsprüfung. Nach Entfernen des befristeten
Testziels aus GitHub und Cloudflare läuft Worker
`6e964bda-88bd-4938-851f-5f24bbd63faa` zu 100 Prozent. Die Route liefert
HTTP 404. Der Auftrag bleibt gespeichert und wird bei geschlossener Route
nicht erneut ausgelöst. Die neue lokale Diagnose protokolliert nur Phase
und HTTP-Status der fehlgeschlagenen Neon-Anfrage. 98 Tests, Typprüfung,
Lint, Build und Artefaktprüfung bestanden. Der gezielte Wiederholungsversuch
steht noch aus.

Am 09.12. wurde die Anzeige des Fehlercodes auf das angemeldete Testkonto
beschränkt. Die öffentliche Antwort enthält weiterhin nur den Status des
Löschauftrags. Der Schließschritt des Workflows prüft HTTP 404, entfernt die
befristete Cloudflare-Zielkennung und behält den Projektschlüssel. Die
unvereinbaren Freigabemodi und die Schließung wurden lokal simuliert.
98 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Die Route
bleibt geschlossen, bis der einzelne Wiederholungsversuch freigegeben ist.
Der [GitHub-Lauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48401518284)
für `ab9adca` bestand inklusive Abhängigkeitsprüfung ohne Veröffentlichung.
Die Diagnose ist im späteren Sitemap-Release enthalten. Die Löschroute
lieferte nach dessen Upload weiterhin HTTP 404.

Der freigegebene Wiederholungsversuch vom 09.12. lief bis 21:11:11 UTC nur
für das vorhandene Testkonto. Vor dem Versuch wurden der D1-Zeitpunkt
`2026-12-09T21:02:00Z` und der Neon-Zeitpunkt `2026-12-09T21:03:11.040Z`
mit WAL `0/2D1E758` erfasst. Der Browser meldete `NEON_INTEGRATION` ohne
HTTP-Status. Neon bestätigte weiterhin Zielkonto und Sitzung. Der Worker
erreichte die Löschanfrage nicht.
[GitHub-Pilot](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48404659715)

Ein lokaler Lauf mit Cloudflares Worker-Laufzeit reproduzierte den Fehler:
`redirect: 'error'` wirft dort vor dem Netzwerkaufruf. Der korrigierte Client
verwendet `redirect: 'manual'` und weist Weiterleitungen sowohl bei der
Integrationsprüfung als auch bei der Löschung ab. Ein lesender Lauf mit dem
gebündelten Client und einem synthetischen Schlüssel erreichte Neon und
erhielt erwartungsgemäß HTTP 401. 99 Tests, Typprüfung, Lint, Build und
Artefaktprüfung bestanden.

Der zweite [Schließlauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48405126472/attempts/2)
veröffentlichte Worker `6d3c61b9-520d-4138-bcdc-803f5f0decef`, brach aber
bei der unmittelbar anschließenden Prüfung vor dem Entfernen der
Cloudflare-Testbindung ab. Nach Ablauf der Freigabe bestätigte ein
Live-Abruf HTTP 404. Das befristete GitHub-Secret ist entfernt. Der
Schließworkflow wartet nun begrenzt auf HTTP 404, bevor er die Testbindung
entfernt. Der projektspezifische Neon-Schlüssel bleibt hinterlegt.
Der [erneute Schließlauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48508559703)
veröffentlichte am 10.12. `9cf8a0d` mit dem korrigierten Neon-Client und
geschlossener Löschroute. Cloudflare bestätigte die Entfernung der
Testbindung. 99 Tests, Typprüfung, Lint, Build, Artefaktprüfung, Audit und
Produktionsprüfung bestanden. Der Fehler ist in der Worker-Laufzeit behoben.
Die Löschung über den Projektschlüssel muss noch an einem freigegebenen
Testkonto durchgängig bestätigt werden.

Vor dem nächsten Einzeltest wurde eine Lücke bei der Zeitsteuerung
geschlossen. Ein offener Testauftrag wartet auf die erneute Bestätigung
mit dem Passwort im Browser. Der stündliche Lauf kann ihn im Testmodus
nicht starten. Reguläre Aufträge behalten ihre automatische Wiederholung.
99 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Die Testfreigabe bleibt geschlossen, bis der einzelne Versuch genehmigt ist.

Der genehmigte Einzeltest vom 10.12. verwendet D1-Zeitpunkt
`2026-12-10T08:54:00Z` und Neon-Zeitpunkt `2026-12-10T08:54:12.967232Z`
mit WAL `0/2D65318`. Vor dem Test lagen ein Zielkonto mit einer Sitzung
und zwei weitere Konten vor. `3454a8a` wurde als befristeter Worker
`8a58e82a-e6ea-4273-b6fa-c662d3278017` veröffentlicht.
Der [Aktivierungslauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48509145657)
bestand 99 Tests und Audit. Die sofortige Prüfung der Kontoseite las noch
die Fassung ohne Testschaltfläche. Die anschließende Live-Prüfung bestand
in beiden Sprachen. Die Kontoseitenprüfung wartet nun kurz auf den
erwarteten Wechsel. Beide Richtungen und die Abbruchgrenze wurden simuliert.

Der Einzeltest war erfolgreich. Der Browser bestätigte die Löschung und
die Abmeldung in allen vier Welten. Die lesende Neon-Prüfung fand weder
Testkonto noch Testsitzung. Die beiden übrigen Konten sind dieselben wie
vor dem Test. Der [Schließlauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48509680492)
veröffentlichte `38353c3` als Worker `b7d5353b-4a9c-4c6f-821b-decdd76106a4`.
99 Tests, Audit und der Live-Smoke-Test mit geschlossener Löschroute
bestanden. Die Testbindung ist aus Cloudflare und GitHub entfernt. Danach
folgte die separat genehmigte Produktivfreigabe.

Die Löschbestätigung ist an das im Browser angezeigte Worlds-Konto gebunden.
Nach einem Kontowechsel in einem anderen Tab lehnt der Hub die alte
Bestätigung vor der Passwortprüfung ab. Die normale Worker-Konfiguration
behält den Schutz vor verspäteten Nachweisen bereits gelöschter Konten bei.
97 Tests, Typprüfung, Lint, Build, Artefaktprüfung und Worker-Trockenlauf
bestanden. Chromium bei 1440 px in DE und WebKit bei 320 px in EN prüften
mit Testkonten den Abbruch und die veraltete Bestätigung.
`cc4623a` läuft als Worker `fce6b3e2-86a7-4e60-a715-ae6506af9c69`.
Der [Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/47073897904)
bestand inklusive Audit und Produktions-Smoke-Test. Ein separater Live-Abruf
bestätigte den aktualisierten Browser-Code, die geschlossene Löschroute
(HTTP 404, `no-store`) und den Google-Tag auf beiden Startseiten.

Vier von ursprünglich 20 Altprofilen sind verknüpft. Sieben können ihre
Inhaber weiterhin selbst übernehmen. Neun Altprofile ohne nachweisbaren
Übernahmeweg wurden am 02.12. nach Sicherung und lokaler Rücknahmeprüfung
entfernt. Music-Worlds behält alle 16 Beiträge, davon acht mit gelöster
Autorenzuordnung. Slop Urself behält die vollständige Spiel- und Videohistorie.
Produktiv bestätigt sind die Datenbankbestände, der Music-Katalog und der
Slop-Anmeldestart. Dafür war kein Worker-Upload erforderlich.
[Migrationsbestand](docs/MIGRATION-INVENTORY.md)
Am 09.12. bestätigten lesende Produktionsabfragen weiterhin vier
übernommene und sieben selbst übernehmbare Altprofile. Slop Urself hat ein
zusätzliches neues Worlds-Profil. Der Music-Katalog enthält weiterhin 16
Beiträge. Bei acht ist die Redaktion im Beitragsereignis dokumentiert,
acht wurden ohne Quellautor importiert. Die beiden befristeten Neon-Sicherungen
vom 02.12. sind abgelaufen.

IT-Worlds verwendet seit dem 03.12. produktiv ausschließlich Worlds für den
Lernstand. Das bisherige Konto dient nur als Eigentumsnachweis. Ein bereits
angeforderter Rücksetzlink bleibt nutzbar. `72f6f77` läuft als Worker
`634a8044-9181-4a6a-b6fc-b0e70fcef7d9`, Rücknahme `829c21a6-f3fc-4249-9791-4a196195d212`.
Live bestätigt sind DE/EN-Anmeldestart mit PKCE, geschlossener alter
Anmeldeweg, der Abmeldeempfänger und 528 öffentliche Sitemap-Seiten. Vor
dem Upload gab es keine aktive Sitzung eines unverknüpften Altprofils. Die
Datenbank enthält 17 Lernfortschrittszeilen. Der Inhaber des verknüpften
Profils bestätigte alle drei bisherigen Lernfortschritte nach der Umstellung.
142 Tests, Typprüfung, Build und Trockenlauf bestanden, elf Tests übersprungen.
Keine Schemamigration. [GitHub-Prüfung](https://github.com/manuelk2607/IT-Worlds/actions/runs/47216156783)

Der [Sprachwelten-Entwurf](https://github.com/manuelk2607/Sprachwelten/pull/1)
`e18c631` beschränkt die bisherige Anmeldung auf die Profilübernahme.
Persönliche Funktionen verlangen eine zugeordnete Worlds-Sitzung. 235 Tests,
20 DE/EN-Browserfälle auf Desktop und Mobilgeräten, Typprüfung, Lint, Build
und Veröffentlichungstrockenlauf bestanden. Der erste GitHub-Lauf stoppte
beim Abhängigkeitsaudit. `92aaf09` aktualisiert die vier betroffenen indirekten
Pakete. Im [neuen GitHub-Lauf](https://github.com/manuelk2607/Sprachwelten/actions/runs/47006982229)
bestanden der vollständige Audit, die automatisierten Tests, der Build,
beide Worker-Paketprüfungen sowie 156 allgemeine und 48 Worlds-Browserfälle.
Die Änderung benötigt keine neue Datenbankmigration. Nach erneuter
Cloudflare-Anmeldung ist die laufende Rücknahmeversion `98dcddf7` bestätigt.
Version `5be5a511` lieferte nach Upload für beide Lernseiten und für die
Worlds-Anmeldung HTTP 404. Der Worker wurde auf `98dcddf7` zurückgesetzt.
Live bestätigt sind DE/EN-Lernseiten und Kontoseiten, der PKCE-Anmeldestart
und der Abmeldeempfänger. Die ausschließliche Anmeldung wartet auf ein
erneutes Deployment. Keine Datenbankänderung bei der Rücknahme. `d61603f`
prüft DE/EN-Lernseiten und Anmelderouten am gebauten Worker vor dem Upload.
Der frische Build bestand den Trockenlauf, fehlende Routen wurden abgewiesen.
Die [GitHub-Prüfung](https://github.com/manuelk2607/Sprachwelten/actions/runs/47076109361)
bestand inklusive 156 allgemeiner und 48 Worlds-Browserfälle.
Der Vergleich der Cloudflare-Pakete zeigt 36 statt 52 Routen im fehlerhaften
Worker. `b50435c` speichert die bisherige Version für die Rücknahme und
prüft die öffentlichen Lern- und Anmelderouten auch nach dem Upload.
Typprüfung, Lint, zwei gezielte Tests und der Produktions-Trockenlauf
bestanden. Die [GitHub-Prüfung für `b50435c`](https://github.com/manuelk2607/Sprachwelten/actions/runs/47127070532)
bestand inklusive 156 allgemeiner und 48 Worlds-Browserfälle. Die
Live-Veröffentlichung erfolgt im Terminal des Betreibers.
`04d15c3` prüft zusätzlich, dass die alte Sitzungsabfrage anonym HTTP 403
liefert. Die aktive Rücknahmeversion liefert HTTP 200 und wird damit sicher
erkannt. Der frische Mac-Build bestand den Trockenlauf ohne Dateiüberwachung.
[GitHub](https://github.com/manuelk2607/Sprachwelten/actions/runs/47129860409)
bestätigt `04d15c3` mit beiden Paketprüfungen und 204 Browserfällen.
Die produktive Bestandsabfrage fand zwei übernehmbare Altprofile, null aktive
Altanmeldungen und null gültige Übergangseinträge. `e19b275` wiederholt diese
Leseprüfung direkt vor der ersten Umstellung und stoppt bei laufenden
Altsitzungen oder unklarem Prüfergebnis. Sechs gezielte Tests, Typprüfung,
Lint und der Trockenlauf eines frischen Builds außerhalb von Documents
bestanden. Das geprüfte Paket war damit für den Upload bereit.
Der [GitHub-Lauf](https://github.com/manuelk2607/Sprachwelten/actions/runs/47215620543)
für `e19b275` bestand beide Browser-Suiten. Zu diesem Zeitpunkt lief die
Rücknahmeversion `98dcddf7`.
Am 09.12. bestand auch der zweite GitHub-Lauf. Nach Ablauf des alten
temporären Ordners wurde das Paket aus demselben Commit frisch gebaut und
im Trockenlauf geprüft. Die Sprachwelten-README enthält den wiederholbaren
Terminalablauf einschließlich der erneuten Cloudflare-Anmeldung.

Music-Worlds verwendet seit dem 02.12. in Produktion ausschließlich die
Worlds-Anmeldung. Der Gastweg ist gesperrt. Der Test mit gültiger alter
Gastsitzung und separater Worlds-Sitzung bestand in bestehender QA. Live
bestätigt sind der gesperrte Gastweg, die Worlds-Anmelderoute und der
anonyme Zugriffsschutz. `6afa2ae` lief als Worker
`5e34ad1c-aa11-4d1c-991e-064358ac60de`.
[Music-Worlds-Release](https://github.com/manuelk2607/Music-Worlds/actions/runs/46888919480)
Die Hub-Detailseiten weisen in DE und EN auf den jetzt geltenden Weg hin.
97 Hub-Tests, Typprüfung, Lint und Build bestanden. `e562adc` läuft als
Hub-Worker `09a362c8-f10b-4ee7-a801-d46995bdcfd1`. Live bestätigt sind die
beiden aktualisierten Kontohinweise und der erhaltene Google-Tag auf beiden
Startseiten. [Hub-Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46889525263)
Der spätere Music-Worlds-Release `4f02ff9` ist als Worker
`4473bd70-2e52-41c9-9ad4-32fe2649534e` dokumentiert. Die Prüfung am 09.12.
bestätigte den exakten Commit, DE/EN, die separate Sprachaktualisierung und
weiterhin ausschließliche Worlds-Anmeldung. Der Release prüfte auch den
Erhalt von Formularen, Spieleinstellungen und späten Profilantworten.
[Music-Worlds-Sprachrelease](https://github.com/manuelk2607/Music-Worlds/actions/runs/47006425299)

Slop Urself verwendet produktiv ausschließlich Worlds für neue Anmeldungen.
Die vier offenen passwortgeschützten Profile können ihre Inhaber nach einer
frischen Worlds-Anmeldung weiter übernehmen. Spieler-ID, Spieldaten und
persönliche Hugging-Face-Verbindung bleiben bei dieser Zuordnung erhalten.
Gültige bestehende Sitzungen laufen bis zu ihrem ursprünglichen Ablauf.
Das bereits veröffentlichte `604f35f` läuft als Worker
`010325c5-87b5-45dc-9ad7-bfde681c6f00`. Das Release-Protokoll bestätigt
18 Produktionsprüfungen, HTTP 409 ohne neues Sitzungscookie beim alten
Anmeldeversuch sowie Lobby, Statistik und Archiv beim verknüpften Profil.
Der unabhängige Live-Abruf bestätigt Version, persönliche HF-Pflicht und
aktive Generierungssperre. Keine erneute Veröffentlichung oder Migration.
[GitHub-Prüfung](https://github.com/manuelk2607/Slop_Urself/actions/runs/47131826175)

Die Hub-Detailseiten zeigen auf Deutsch und Englisch den aktuellen
Übernahmeweg für IT-Worlds und Slop Urself nach der Worlds-Anmeldung.
97 Hub-Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
`7dc60ea` läuft als Worker `1f2ae64f-a27b-460e-a02d-f557d3402c37`.
Die [GitHub-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/47217870556)
bestand inklusive Produktionsabnahme. Live bestätigt sind alle vier neuen
Texte und der Google-Bestätigungstag auf beiden Startseiten.
Die befristete Cloudflare-Anmeldung für beide Projekt-Worker wurde beendet.

Der vorherige Slop-Release verlangte für die Verknüpfung die alte Sitzung,
das bisherige Passwort und eine frisch bestätigte Worlds-Anmeldung. Die
damaligen Hub-Texte beschrieben diese Schritte auf Deutsch und Englisch. Die
produktive Slop-Konfiguration bestätigte Worlds-Übergang, persönliche
Hugging-Face-Pflicht und aktive Generierungssperre. Keine Änderung am
Slop-Worker oder an seinen Profildaten.
`316edc6` läuft als Hub-Worker `30a662bb-8633-4083-b6b9-d6d330d24d76`.
Der [GitHub-Lauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46890260630)
bestand inklusive Typprüfung, Lint, Tests, Build und Abhängigkeitsprüfung.
Der unabhängige Live-Abruf bestätigte beide Übersetzungen, die passenden
Slop-Links und den Google-Bestätigungstag auf beiden Startseiten.

Am 09.12. lagen alle fünf Neon-Projekte bei höchstens 6,46 CU-Stunden in der
laufenden Monatsperiode. Die Neon-API bestätigt den Free-Tarif. Der
[Kostenstand](docs/COSTS.md) enthält den gemessenen Projektverbrauch und
kennzeichnet die älteren Cloudflare- und GitHub-Abrechnungswerte.

Der befristete produktive Kontolöschtest vom 01.12. bestand mit dem echten
Anmeldedienst und allen vier Projekt-Empfängern. Die öffentliche Löschroute
ist wieder geschlossen. Der spätere Test des dauerhaften Neon-Schlüssels
blieb beim Löschauftrag stehen, wie oben dokumentiert.

Nach bestätigter Provider-Löschung speichert der Hub den pseudonymen
Nachweis vor der lokalen Bereinigung. Der Regressionstest simuliert einen
Fehler bei der Bereinigung und einen anschließend nicht verfügbaren
Provider. Der nächste Versuch beendet die Bereinigung und erstellt alle
vier Widerrufsaufträge ohne erneuten Provider-Aufruf. 97 Tests, Typprüfung,
Lint, Build, Artefakt- und Abhängigkeitsprüfung bestanden. Der neue Ablauf
verwendet das bestehende D1-Schema. Unklare Provider-Antworten vor dem
Speichern des Nachweises bleiben bis zur Prüfung offen.
Der [Release-Lauf für `ae230b7`](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46951439919)
und sein Produktions-Smoke-Test meldeten Erfolg. Die verfügbaren
Job-Protokolle wiesen keine Worker-Versions-ID aus. Der unabhängige
Live-Abruf bestätigte HTTP 404 für die weiterhin geschlossene Löschroute
und den Google-Bestätigungstag auf beiden Startseiten.

Der Hub unterstützt die Neon-Verwaltungs-API als Alternative zur befristeten
Admin-Sitzung. Der lokale Test prüft die Bindung an Projektzweig, Aussteller
und Testkonto sowie die Ablehnung uneindeutiger Antworten. 97 Tests,
Typprüfung, Lint, Build und Artefaktprüfung bestanden. Neon bestätigte lesend
den Produktionszweig und den dazugehörigen Aussteller. [GitHub Actions für
`5dd384b`](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46838771262)
bestand inklusive Abhängigkeitsprüfung. Die öffentliche Aktivierung steht aus.
Der Veröffentlichungsablauf unterstützt die Neon-Anbindung zunächst nur für
ein Testkonto mit Ablaufzeit. Der Worker-Upload prüft den festgelegten
Neon-Zweig mit dem Schlüssel. 97 Tests und drei lokale Wrangler-Dry-Runs
bestanden. Die beiden Testmodi erhielten ausschließlich ihre eigenen
Zugangsdaten, das Standard-Deployment keinen Löschzugang. Unvollständige
und gemischte Einstellungen wurden abgewiesen. Es wurde nichts veröffentlicht.

## Datum der Projektverknüpfungen im Kontodatenexport

Der Hub-Download enthält zu eigenen Projektverknüpfungen Projekt, Status
und den Zeitpunkt der Erfassung im ISO-Format. Die bisherige Statusliste
bleibt als JSON-Feld erhalten. Der Export enthält nur Nachweise zum
bestätigten Konto und seinem Anmeldedienst. Interne Referenzen, andere
Konten und Sitzungsschlüssel bleiben ausgeschlossen. 96 Tests,
Typprüfung, Lint, Build und Artefaktprüfung bestanden.
`b09eaeb` läuft als Worker `af60aa00-3a2e-4526-8098-c094d51a0eb8`.
[GitHub Actions](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46728199516)
bestätigte Tests, Audit, Veröffentlichung und Produktions-Smoke-Test.
Live geprüft sind der Datenschutzhinweis in DE/EN, die Schutzheader und die
Abweisung einer Exportanfrage ohne CSRF-Nachweis. Den Inhalt einer
angemeldeten Exportanfrage prüft der lokale SQLite-Test.

## Hinweis zur gemeinsamen Anmeldung

Der Kontohinweis auf der DE/EN-Startseite beschreibt die bereits aktive
Anmeldung in allen vier Welten und führt zum Hub-Konto. Die Projektlinks
und Hinweise zur Übernahme bestehender Profile bleiben erreichbar.
96 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Chromium bei 1440 px und WebKit bei 320 px bestätigten beide Sprachen,
den Sprachwechsel, den passenden Kontolink und alle vier Kacheln.
`7e16a8f` wurde als Worker `14d6d619-f97c-4916-ae64-9c32477928f3`
veröffentlicht. Die [GitHub-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46725914470)
und der Live-Abruf von Hinweis, Kontolink und vier Kacheln in DE/EN waren erfolgreich.

## Befristeter Löschtest für genau ein Testkonto

Der Hub kann einen Löschtest auf ein verifiziertes synthetisches Konto und
höchstens 90 Minuten begrenzen. Anfragen und Hintergrundaufträge prüfen
das Ziel und den Ablaufzeitpunkt. Das getrennte Administratorkonto ist
ausgeschlossen. Chromium DE bei 1440 px und WebKit EN bei 320 px prüften
die Schaltfläche lokal mit simulierten anonymen, Kontroll- und Zielkonten.
[Ablauf und Rücknahme](docs/IDENTITY-LIFECYCLE.md#expiring-live-account-deletion-pilot)

Vor der Aktivierung am 01.12. wurden D1-Bookmark
`000002dc-00000026-00005134-847fef594abd36dc753f77230e24ef6a`
und der Neon-Wiederherstellungspunkt `2026-12-01T08:04:58.244Z`
(`0/2907518`, sechs Stunden Verlauf) festgehalten. Für eine erneute
Produktionsänderung sind frische Wiederherstellungspunkte nötig.

Der Lauf auf `6def6b9` mit dem Code aus `c09a663` bestand mit 96 Tests,
Typprüfung, Lint, Build, Audit und Live-Prüfung. Die produktive Löschroute
wies das Kontrollkonto, fehlenden CSRF-Nachweis und ein falsches Passwort
ab. Mit dem richtigen Passwort wurde das synthetische Zielkonto gelöscht.
Alle vier produktiven Empfänger bestätigten die Zustellung. Die zweite
Zielsitzung endete, die Kontrollsitzung blieb gültig. Das Zielkonto hatte
keine Projektprofile oder Projektdaten. [Aktivierung und CI](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46603970839)

Die anschließende [Rücknahme](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46604164431)
schloss die Löschroute. Beide Testkonten samt Sitzungen, die temporäre
Admin-Rolle und die drei Test-Secrets in GitHub und Cloudflare sind
entfernt. Das bestehende zentrale Konto und die vier bestätigten
Migrationsnachweise blieben erhalten. Die zuletzt geprüfte
Cloudflare-Version `5a6833e8` lief mit 100 Prozent Traffic. Der
Produktions-Smoke-Test nach Entfernen der Secrets bestand einschließlich
geschlossener Löschroute, OIDC-Anmeldestart, CSRF, DE/EN-Routen und SEO.

Die stündliche Bereinigung entfernt abgeschlossene Löschaufträge auch nach
Schließung der Route und Widerruf des Admin-Zugangs. Sie wartet das
24-Stunden-Zustellfenster und eine leere Zustellwarteschlange für das
betroffene Konto ab. Offene Aufträge und der pseudonyme Schutz vor
verspäteten Migrationsnachweisen bleiben erhalten. Die Bereinigung ist
lokal mit simulierten D1-Zeilen verifiziert. Direkt nach dem produktiven
Test war der abgeschlossene Auftrag vorhanden und seine Zustellwarteschlange
leer.

## Übernahme bestehender Profile finden

Die vier Hub-Detailseiten erklären den verfügbaren Übernahmeweg in DE/EN
und verlinken direkt zum passenden Projektkonto. Der Hinweis für
Music-Worlds setzt eine aktive Gastsitzung und ein angebotenes Verfahren
voraus. Passwortlose Slop-Profile brauchen eine bestätigte Einzelfreigabe.
94 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Chromium
bei 1440 px und WebKit bei 320 px prüften alle Hinweise, Links und ihren
Sprachwechsel. Die Authentifizierung und die Zuordnungslogik sind von
dieser Änderung unberührt.
`d0141ef` läuft als Worker `428c8e48-258f-4384-91fe-fd531b77ca50`.
Die [GitHub-Veröffentlichung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45855611529)
bestand. Alle acht Detailseiten lieferten live den erwarteten Hinweis,
Canonical und Kontolink. Die verlinkten Kontoseiten antworteten mit HTTP 200.

## Wiederanlauf bei vorübergehend gestörter Hub-Anmeldung

Auch ein Ausfall beim OIDC-Rücksprung führt zur lokalisierten Meldung mit
Rückweg zum Konto. Jeder Abruf beim Anmeldedienst hat acht Sekunden Zeit.
Der unterbrochene Rücksprung bleibt einmalig, vorhandene Hub-Sitzungen
bleiben gültig. 94 Tests bestanden. Ein Dienstfehler beim Token-Abruf und
ein Timeout beim Signaturschlüssel wurden simuliert. Der anschließende
frische Anmeldestart funktionierte mit signiertem Rücksprung im Test.
`b44808d` läuft als Worker `d17af1b4-0cae-4088-9f89-04f57195c433`.
[CI und produktiver Smoke-Test](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45850599237)
bestätigten regulären Anmeldestart, PKCE und die Ablehnung eines ungültigen
Rücksprungs. Die simulierten Providerfehler waren auf den lokalen Test begrenzt.
Music-Worlds verwendet denselben zeitbegrenzten OIDC-Transport. Der
DE/EN-Hinweis führt zum Profil zurück und ist bei abgelaufener Transaktion
live geprüft. `71bf289` läuft als Worker `2c8f8dcc-03ed-4432-87ce-f665bf27330f`.
[Music-Worlds-Prüfung und Deployment](https://github.com/manuelk2607/Music-Worlds/actions/runs/45851673877)

Wenn die Anbieterkonfiguration beim Start der Anmeldung nicht erreichbar
ist, antwortet der Hub mit lokalisiertem HTTP 503 und begrenzt die Abfrage
auf acht Sekunden. Ohne JavaScript führt ein Link zurück zum Konto. Mit
JavaScript bleibt das vorhandene Formular für einen neuen Versuch bereit.
Eine gestörte Anfrage setzt keine Transaktions- oder Sitzungscookies.
93 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Chromium
DE bei 1440 px und WebKit EN bei 320 px prüften den simulierten Ausfall mit
und ohne JavaScript. `a6cf33a` läuft als Worker
`24b7f36f-a64e-4527-ad82-5eaacb00fb13`. Der produktive Anmeldestart
funktionierte in DE und EN mit PKCE. Die [GitHub-Produktionsprüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45849933562)
bestand einschließlich des Zugriffsschutzes und der Ablehnung eines
Rücksprungs ohne gültige Anmeldetransaktion. Der Ausfall wurde lokal simuliert.

## Kurzfristige Projektausfälle auf Landing- und Detailseiten

`PROJECTS_UNAVAILABLE` zeigt bestätigte Ausfälle pro Welt in DE/EN.
Kacheln und Detailseiten behalten ihre direkten Links. Die Texte zur
vorhandenen Worlds-Anmeldung und zur Übernahme bestehender Profile
sind in beiden Sprachen aktualisiert. 92 Tests, Typprüfung, Lint, Build
und Artefaktprüfung bestanden. Chromium bei 1440 px und WebKit bei
320 px prüften vier simulierte Statusmeldungen im Dark Mode, den
Sprachwechsel und den Hinweis auf der Detailseite.
`1c9a365` läuft als Worker `fb5b7d5e-7741-4775-a4c3-3ef0a9b8a275`.
[CI und Deployment](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45834133156)
sind grün. DE/EN-Startseiten und IT-Worlds-Detailseiten lieferten live
HTTP 200, korrekte Canonicals und die erwarteten Projektlinks. Derzeit
ist kein Ausfall im Hub konfiguriert.

## Rücksprung von der Identitätsseite zum Hub-Konto

„Zum Hub-Konto“ startet aus der aktiven zentralen Sitzung den vorhandenen
OIDC-Ablauf mit PKCE. Das Ziel ist die DE/EN-Kontoseite mit eigener
Hub-Sitzung. 91 Tests, Typprüfung, Lint und Build bestanden. Chromium bei
1440 px und WebKit bei 320 px prüften Anmeldebeginn, temporären Fehler,
Wiederholung und signierten Rücksprung mit simuliertem Anbieter.
`159be47` läuft als Worker `f0774974-28cf-4bdc-8ea5-6bbfdbd2f4c1`.
Der [Live-Smoketest](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45833399096)
bestätigte den Button in beiden Sprachen und den produktiven OIDC-Start.
Der Rücksprung mit aktivem persönlichem Konto wurde für diesen Button lokal
simuliert.

## Sprachpräferenz bei zwei aktiven Sitzungen

Identitätsseiten lesen und ändern die Sprache nur für das beim
Anmeldedienst verifizierte Konto. Hub-Seiten verwenden wie bisher die eigene
Hub-Sitzung, sofern vorhanden. Ein fehlendes Anmeldekonto lässt den
Sprachwechsel auf den Identitätsseiten lokal. 90 Tests, Typprüfung, Lint
und Build bestanden. Chromium bei 1440 px und WebKit bei 320 px prüften
zwei unterschiedliche Testkonten im selben Browser und die Abmeldung
eines davon mit simuliertem Anmeldedienst.
`b791e27` läuft als Worker `0db6dea8-4704-488a-9034-e10e1ca65dca`.
Der ausgelieferte Browsercode entspricht dem geprüften Build. Beide
Präferenzrouten weisen anonyme Zugriffe mit HTTP 401 und `no-store` ab.
Die produktive Löschfunktion ist weiterhin deaktiviert.
[GitHub Actions](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45832407777)

## Löschabnahme im bestehenden QA-Zweig

Drei neu erzeugte Testkonten bestätigten die getrennte Admin-Anmeldung und
die verifizierte Zielidentität. Die Hub-Konfiguration stoppte vor dem
Löschaufruf. Die Prüfung wird auf dekodierte und URL-kodierte Neon-Cookies
normalisiert und lehnt Header-Trennzeichen weiter ab. 90 Tests, Typprüfung,
Lint und Build bestanden. Die temporäre Rolle sowie alle drei Testkonten
und Sitzungen wurden entfernt. Die 13 bestehenden QA-Konten und sieben
Sitzungen waren vor und nach dem Test per Prüfsumme identisch.
Der freigegebene Wiederholungstest am 27.11. bestand mit drei neuen
synthetischen Konten. Fehlender CSRF-Nachweis und falsches Passwort lösten
keinen Löschauftrag aus. Das richtige Passwort löschte das Zielkonto in
Neon und beendete seine zwei Sitzungen, während das Kontrollkonto aktiv
blieb. Der Hub entfernte im lokalen D1-Modell Sitzungen, Sprachpräferenz und
Migrationsnachweis des Ziels. Vier lokale Empfänger bestätigten die
signierten Abmeldungen. Die temporäre QA-Admin-Rolle wurde zurückgenommen.
Danach waren alle drei Testkonten und ihre Sitzungen entfernt. Die vorherigen
13 Konten und sieben Sitzungen hatten identische Prüfsummen. Keine
Produktivlöschung.

Die separat freigegebenen D1-Migrationen 0007 und 0008 sind seit 27.11. auf
`worlds-hub-auth` angewendet. Vorheriger Time-Travel-Wiederherstellungspunkt
`0000027a-00000000-00005130-44caa3977668262fb732743be5e33a23`.
Die Nachprüfung fand zwei leere Tabellen, einen Index und drei Trigger.
Vier Übernahmenachweise und eine Sprachpräferenz blieben erhalten. Die
Hub-Kontoseite und der PKCE-Start funktionierten live in DE und EN. Die
öffentliche Löschroute blieb geschlossen und lieferte HTTP 404.

## Lokalisierte öffentliche Projektziele

Start-, Detail- und Abmeldeseiten wählen die veröffentlichten DE/EN-Ziele
von Music-Worlds, Sprachwelten und IT-Worlds. Slop Urself nutzt seine
gemeinsame öffentliche Startadresse. Beim Sprachwechsel aktualisieren
sich die Ziele direkt. Chromium bei 1440 px und WebKit bei 320 px
prüften die Links ohne Neuladen sowie die bestehenden Kontoziele.
90 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Die drei englischen Projektadressen antworteten live mit HTTP 200 und
`lang="en"`.
`89c2f2e` läuft als Worker `d42f6c75-0d82-4cbe-8d8e-a4b358dbf3ef`.
Die englische Landingpage lieferte ihre erwarteten Projektlinks im
[Produktionscheck](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45830802532).

## Abmeldung direkt nach der Passwort-Wiederherstellung

Nach erfolgreichem Reset kann der Nutzer beim erneuten Anmelden ausdrücklich
die Abmeldung auf allen Geräten auswählen. Die Auswahl ist standardmäßig
aus. Der Hub prüft, ob die aktuelle Sitzung weiterhin zu dem soeben
bestätigten Konto gehört, und nutzt die bestehende Abmeldung mit vier
Empfängern und Zustellstatus. Ohne Auswahl öffnet sich das Konto.
90 Tests, Typprüfung, Lint und Build bestanden. Chromium DE und WebKit EN
prüften mit simuliertem Anmeldedienst je fünf Fälle, darunter keine Auswahl,
ausstehende Zustellung und eine inzwischen gewechselte Sitzung.
`cb0ac42` läuft als Worker `c456cacf-81c8-4804-91e9-f59266468b00`.
Der [Produktionscheck](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45829764296)
bestätigte die DE/EN-Reset-Ansichten und den anonymen Zugriffsschutz.
Ein echter Reset mit anschließender Abmeldung in den vier Welten wurde in
diesem Release noch nicht abgenommen.

## Produktiver Hub-Standard für Abmeldung und Nachweise

`deploy=true` paketiert auf `main` regulär alle vier produktiven
Abmeldeempfänger und den internen IT-Nachweisdienst. Der frühere
explizite Produktionsschalter wird weiter akzeptiert. Der getrennte
Pilot bleibt an seine eigenen Eingaben gebunden.
90 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Beide Deployment-Trockenläufe wählten die erwarteten Bindings. Sieben
Kombinationen der Workflow-Freigaben wurden über dessen Prüfschritt getestet.
Der Standardaufruf veröffentlichte `951ee9a` als Worker
`e1b29146-0833-451e-a6ad-016130bd1759` und bestand den Live-Smoketest.
Der Upload bestätigte die IT-Worlds-Dienstbindung. Rücknahmeversion
`898c93c4-5b70-4033-ba81-8dc1f0f3245d`.
[GitHub Actions](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45826291589)

## Rückwege aus den Projekten zum Hub

Alle vier Welten verlinken den Hub produktiv. Die DE/EN-Darstellung der
neuen Links ist lokal bei Desktop- und Mobilbreite geprüft. Die drei am
27.11. veröffentlichten Versionen erhalten jeweils 100 Prozent des Verkehrs.

| Projekt | Code | Worker | Rücknahme | Prüfung |
| --- | --- | --- | --- | --- |
| Sprachwelten | `3278175` | `98dcddf7-a0dc-4001-92de-7dd9207f658e` | `a699a346-0847-47a5-a95e-da3dcc5d577b` | DE/EN-Start und Lernen mit Hub-Link. Unvollständige OAuth-Rücksprünge liefern HTTP 400 mit lokalisiertem Rückweg. Regulärer PKCE-Start in beiden Sprachen. [235 Tests und 204 Browserfälle](https://github.com/manuelk2607/Sprachwelten/actions/runs/45856720653) |
| IT-Worlds | `a6ad092` | `829c21a6-f3fc-4249-9791-4a196195d212` | `96ea3c9b-5814-4a36-be61-0ac2cd9cb976` | DE/EN-Start und Konto, aktiver Abmeldeempfänger, 528 indexierbare Seiten bytegenau zum Build. Der erste unmittelbare Abruf von `/lernen/` wich ab. [GitHub Actions](https://github.com/manuelk2607/IT-Worlds/actions/runs/45647576735) |
| Slop Urself | `05cb5b8` | `67db3ee6-a214-4e87-8de5-ebf77b5b72ff` | `7a68c388-8edf-4b6f-a031-c4f184339f7f` | Deutscher Hub-Link, englisches Ziel im Live-Skript, DE/EN-Anmeldung, Abmeldeempfänger und aktive persönliche Hugging-Face-Pflicht. [GitHub Actions](https://github.com/manuelk2607/Slop_Urself/actions/runs/45792725831) |

Die drei Standard-Deployments prüften die bestehenden Datenbankstrukturen.
Es wurden keine Migrationen angewendet. Nach der zuvor abgewiesenen
Wrangler-Anmeldung gelang der Upload mit einem kontoeigenen Editor-Zugang
ausschließlich für die drei Worker. Nach der Verifizierung wurde dieser
Zugang widerrufen. Cloudflare bestätigte HTTP 401 für den widerrufenen Schlüssel,
die temporäre lokale Kopie wurde entfernt.

## SEO und Search Console

Der Hub erlaubt Crawlern, `noindex` auf Konto- und Identitätsseiten zu lesen.
Die zehn öffentlichen DE/EN-Seiten bleiben die einzigen Sitemap-Einträge.
Protokoll- und API-Pfade sowie private Vorschauen bleiben in `robots.txt`
gesperrt. Alle 90 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Der bestehende GitHub-Workflow nimmt den öffentlichen Tag-Wert an und
prüft ihn nach dem Upload im anonymen HTML-Head von `/` und `/en/`.
97 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Lokale
Probeläufe bestätigten die optionale Cloudflare-Variable, die Ablehnung eines
ganzen Tags und den Produktionscheck mit beiden Sprachversionen.
Der bereitgestellte Tag wurde am 02.12. mit `de60761` als Worker-Version
`a4850031-303a-441a-ab42-40d77d09abd9` veröffentlicht. Der unabhängige
Live-Abruf und der [GitHub-Lauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/46841507105)
bestätigten den Tag im HTML-Head beider Sprachen. Am 03.12. zeigte die
[Hub-Property](https://search.google.com/search-console/settings?resource_id=https%3A%2F%2Fworlds-hub.maki26.workers.dev%2F)
bestätigte Inhaberschaft. Die öffentliche Sitemap lieferte HTTP 200 mit zehn
kanonischen URLs. Googles URL-Live-Test bestätigte den Abruf. Der
[Sitemap-Bericht](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fworlds-hub.maki26.workers.dev%2F)
zeigte für den vorherigen Abruf noch einen Fehler. Google hat die erneute
Einreichung bestätigt. Der Bericht zeigte noch keine verarbeitete Sitemap.
Am 09.12. zeigte Search Console genau eine indexierte URL, die deutsche
Startseite `/`, zuletzt gecrawlt am 02.12. Der Sitemap-Bericht meldete
weiterhin „Konnte nicht abgerufen werden“. Der öffentliche GET-Abruf
lieferte zehn gültige URLs mit Sprachverweisen. Eine HEAD-Anfrage lieferte
HTTP 404. Der Worker beantwortet HEAD für Sitemap und robots.txt jetzt
mit korrektem Medientyp und ohne Inhalt. 99 Tests, Typprüfung, Lint, Build
und Artefaktprüfung bestanden. `adf8897` läuft als Worker
`3b6ce958-850e-4cc6-8a3c-6832f943bcab`. Beide öffentlichen Abrufmethoden,
der Google-Tag auf beiden Startseiten und die geschlossene Löschroute
sind live bestätigt. [GitHub-Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48403304210)
Google bestätigte am 09.12. die erneute Einreichung nach der Korrektur.
Der Sitemap-Bericht weist weiterhin einen Abruffehler aus. Ob die frühere
HEAD-Antwort die Ursache war, bleibt offen.
Erster Upload aus `1a71e7e` als Worker `39382b6c-db56-4e35-884d-64cf151be218`.
Der unmittelbare GitHub-Livecheck las noch die vorige `robots.txt`.
Nach dem Upload bestätigte der direkte Abruf die neuen Regeln und 14
HTML-Antworten mit `noindex` und `no-store`. Die Liveprüfung wartet bei der
bekannten alten Antwort begrenzt auf die Veröffentlichung am Edge.
Der erneute [GitHub-Lauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45646388528)
aus `b3521e5` ist grün. Worker `898c93c4-5b70-4033-ba81-8dc1f0f3245d`.
Die zehn öffentlichen URLs hatten gültige Canonicals und gegenseitige
DE/EN-Alternativen.

## Drei genehmigte Produktions-Releases

| Projekt | Produktive Funktion | Worker | Rücknahme | Nachweis |
| --- | --- | --- | --- | --- |
| IT-Worlds | Selbstübernahme mit frischer Worlds- und IT-Anmeldung | `96ea3c9b` | `163de77f` | [Release](https://github.com/manuelk2607/IT-Worlds/commit/cff39a2) |
| Sprachwelten | Rücksprung zur angeforderten Seite und korrigierter Nachweisversand | `a699a346` | `4b62fb37` | [Release](https://github.com/manuelk2607/Sprachwelten/commit/27d4cb1) |
| Slop Urself | Rückkehr zur Raumeinladung nach Worlds-Anmeldung | `7a68c388` | `756c193c` | [Release](https://github.com/manuelk2607/Slop_Urself/commit/eccb05b) |

Alle drei Worker laufen zu 100 Prozent. CI und gezielte Live-Prüfungen
bestanden. Die produktiven Datenbanken wurden lesend geprüft und melden
je Projekt eine bestehende Zuordnung. IT-Worlds zählt 17 Lernfortschritte,
Sprachwelten vier Projektprofile und Slop Urself 13 Profile. Die befristete
Cloudflare-Anmeldung ist beendet. Der erste echte Rücksprung in einen Raum
und die erste Übernahme im neuen IT-Modus stehen für die persönliche Abnahme aus.
Der [Neon-Verbrauch und die Freikontingente](docs/COSTS.md) wurden aktualisiert.

## Standard-Releases der vier Welten

Alle vier `main`-Branches enthalten den jeweils produktiv belegten
SSO-Anwendungscode. Die Standard-Deploys paketieren die bestehende
Worlds-Anmeldung mit den projektspezifischen Prüfungen. Lokale
Trockenläufe, GitHub-Prüfungen und öffentliche Live-Statusabfragen
bestanden. Die Paketänderungen wurden in GitHub veröffentlicht.
[Music-Worlds](https://github.com/manuelk2607/Music-Worlds/commit/04b121d) ·
[Sprachwelten](https://github.com/manuelk2607/Sprachwelten/commit/87e7280) ·
[IT-Worlds](https://github.com/manuelk2607/IT-Worlds/commit/4ba9b0c) ·
[Slop Urself](https://github.com/manuelk2607/Slop_Urself/commit/5ff3aa1)

## Direkte Projektkonten im Hub

Die DE/EN-Kontoseite verlinkt zu den vier Projektkonten. Beim Sprachwechsel
werden die Ziele ohne Neuladen aktualisiert. Bestätigte und widerrufene
Zuordnungen sowie fehlende Übernahmenachweise sind separat gekennzeichnet.
90 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Chromium
bei 1440 px und WebKit bei 320 px bestätigten Sprachwechsel und Layout.
Alle acht lokalisierten Ziele antworteten mit HTTP 200. Chromium bestätigte
zusätzlich beide Music-Worlds-Profilansichten mit zentralem Anmeldelink.
Commit `e40e45d` ist als Worker `74749b86-6f48-4363-86d6-d73d225d3b9a` live.
Beide Hub-Kontoseiten lieferten anonym die erwarteten Links und `noindex`.
Der ausgelieferte Browsercode entspricht dem geprüften Build.
[GitHub Actions](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45645411524)
bestätigt Deployment und Produktionsprüfung.

## Anmeldung und Datenschutz auf aktuellem Stand

Die DE/EN-Hinweise auf der Startseite und im Anmeldedialog beschreiben
die produktive zentrale Anmeldung. Der Datenschutz erklärt, welche
Verknüpfungsdaten der Hub speichert, und verweist zum Identitätsdatenexport.
89 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Chromium bei 1440 px und WebKit bei 320 px bestätigten beide Sprachen,
die Navigation zum Datenschutz und den lokalisierten Link zur Kontoseite.
`e0b7154` ist als Worker `e0a1f0bc-5a17-471a-9e26-cb91c31251d0` live.
DE/EN-Startseite, Anmeldedialog und Datenschutz inklusive privater
Indexierungskennzeichnung sind produktiv geprüft. Der Hub wurde mit den
vier projektübergreifenden Abmeldeverbindungen und dem privaten
IT-Nachweisempfänger veröffentlicht.
[GitHub-Lauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45499356220)

## Sprachpräferenz mit zentraler Sitzung

Die Profil-Sprache kann nach reiner Worlds-Anmeldung ohne zusätzliche
Hub-Sitzung gelesen und gespeichert werden. Der Hub prüft dafür die
zentrale Sitzung beim fest hinterlegten Aussteller. Nach Anmeldung auf
derselben Seite liest die Oberfläche die gespeicherte Sprache erneut.
88 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Chromium am Desktop und WebKit bei 320 px prüften mit einer simulierten
Anmeldung das Laden und Umschalten in beiden Sprachen.
`858208f` ist als Worker `35af3f3a-965b-4882-bdfb-aa92e75dd6ec` live.
[GitHub](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45498423585)
bestätigt den Build, vier Abmeldeempfänger und den produktiven Smoke-Test.
Der private IT-Nachweisempfänger ist gebunden. Live wurde das identische
Browser-Skript ausgeliefert. Anonyme Lesezugriffe und fremde Schreibzugriffe
wurden abgewiesen. Der authentifizierte Ablauf ist mit Testdaten geprüft.

## Sprachwelten-Altprofil produktiv übernommen

Für das bestätigte Kontopaar wurde nur die Zuordnung zum leeren Profil nach
bereit bestätigter Neon-Sicherung und transaktionaler Prüfung gelöst.
Der Kontoinhaber bestätigte die Übernahme im Browser und sieht seine
Beiträge wieder. Dieselbe zentrale Identität wie bei IT-Worlds verwendet
jetzt die ursprüngliche, verifizierte Sprachwelten-Konto-ID. Produktiv
bestätigt sind eine aktive Worlds-Sitzung, ein Übernahme-Audit, 80 erhaltene
Beiträge und eine erhaltene Adminrolle. Die geprüften Projekttabellen
behielten ihre Prüfsummen. Das leere Profil wurde unverknüpft erhalten.
Zwei weitere Sprachwelten-Altkonten benötigen einen Eigentumsnachweis.
Der zentrale Migrationsnachweis ist jetzt gespeichert und im Konto sichtbar.

## Zentrale Sprachwelten-Nachweise – Hub produktiv bestätigt

Nach ausdrücklicher Freigabe wurde vor der Schemaänderung der D1-
Wiederherstellungspunkt `00000203-00000000-0000512c-33510807ef61b74ec79bc04b1912fee5`
festgehalten. Die Nachweistabelle fehlte. Nur Migration 0004 wurde
angewendet. Die Hub-Konfiguration akzeptiert ausschließlich den
öffentlichen Sprachwelten-Prüfschlüssel. Der private Schlüssel gehört in
den bestehenden Sprachwelten-Worker. Rücknahmeversionen: Hub `024ad424`,
Sprachwelten `50558258`. Lokaler signierter Empfang, Wiederholung,
Konfliktbehandlung und private Statusanzeige geprüft.

Hub-Release `df2430c` ist als Worker `13e9b934-7723-481a-a4da-51389fa2d716`
zu 100 % live ([GitHub](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45190639296)).
Die produktive Abmeldung blieb aktiv. Nur Sprachwelten-Nachweise werden
angenommen. Der kontrollierte Erstversand bestätigte genau einen bestehenden
Nachweis, Revision 2, ohne Konflikt. Sprachwelten-Audit und D1 stimmen
überein. Der Kontoinhaber bestätigte „Zuordnung bestätigt“ auf der Hub-
Kontoseite. Sprachwelten `51a1395` läuft mit aktivem automatischem Versand
als Worker `4b62fb37-27a4-496d-8b7a-48f25d12a7d6` zu 100 %.
[GitHub](https://github.com/manuelk2607/Sprachwelten/actions/runs/45190637262)
bestand nach dem Next.js-Patch mit 234 Tests und 190 Browserfällen.
DE/EN, PKCE, Übernahmeschutz und Abmelde-Empfänger bestanden live.
Der erste Nachweis wurde per Einzellauf zugestellt. Ein weiterer
automatischer Zustelllauf steht aus.

## Slop-Urself-Nachweis im Hub bestätigt

Eigener öffentlicher Slop-Prüfschlüssel ergänzt. Der vorhandene
Sprachwelten-Schlüssel und die D1-Tabelle bleiben in Verwendung. Der
Slop-Sender meldet nur die exakte, nachgewiesene Übernahme eines Altprofils
oder deren Rücknahme. Hub `92243e10` läuft zu 100 %, einschließlich der
bestehenden Abmeldung ([GitHub](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45263056059)).
Der Erstversand bestätigte genau einen Nachweis, Revision 1, ohne Konflikt.
Der Kontoinhaber sieht „Zuordnung bestätigt“. Rücknahme: Hub `13e9b934`,
Slop `5ca81c49`. Slop-Worker `ae3e169a-b868-4f59-bed8-ae61779a715a`
läuft zu 100 % mit täglichem Versand. GitHub mit PostgreSQL 17, Chromium
und WebKit sowie Live-Prüfungen für PKCE, Abmeldung und HF-Pflicht bestanden.
Der Erstversand war ein Einzellauf. Eine weitere automatische Zustellung
wurde live noch nicht beobachtet. IT-Worlds und Music-Worlds fehlen beim
zentralen Nachweis.

## IT-Worlds-Nachweis produktiv bestätigt

Der produktive Nur-Lese-Abgleich bestätigt genau eine vorhandene
Altprofilübernahme. Der IT-Worlds-Stand `7d0c93c` enthält Migration 009,
den signierten Sender und den vorgesehenen täglichen Versand.
[GitHub](https://github.com/manuelk2607/IT-Worlds/actions/runs/45266022475)
bestand einschließlich PostgreSQL 18. Nach der bestätigten Neon-Sicherung
`br-purple-hill-bauxj1e4` wurde Migration 009 angewendet. Profile, Lernstände
und Zuordnungen blieben per Prüfsumme erhalten. Hub-Version `59d1b615`
nimmt den eigenen öffentlichen Prüfschlüssel an. Der freigegebene
Einzelversand meldete einen bestätigten Nachweis, Revision 1, ohne Konflikt.
[Hub-Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45386080215)
mit aktiver globaler Abmeldung bestand. Die vier Projekte haben damit
jeweils einen bestätigten Nachweis geliefert. Cloudflares fünf kostenlose
Zeitpläne sind belegt. Der IT-Sender wird deshalb über den vorhandenen
Hub-Zeitplan um 03:17 UTC intern aufgerufen. Hub-Version
`10fca8eb-653d-4e4f-953e-705c6a0a8c25` und IT-Worker `163de77f` laufen
zu 100 %. Der interne Dienst und die vier Abmeldeverbindungen sind aktiv.
Private Zustellung mit Signatur und Quittung bestand in der lokalen
Worker-Laufzeit. Der tägliche Produktionslauf steht aus.
[Hub-Prüfung und Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45388263227)
bestanden mit 87 Tests. Rücknahme zuerst Hub `59d1b615`, danach IT-Worker
`50474787`.

Der Worker-Test hat die nicht unterstützte Fetch-Option `redirect: error`
im gemeinsamen Sender nachgewiesen. Auth 0.1.7 verwendet `manual` und
weist 3xx vor dem Lesen des Inhalts ab. IT-Worlds und Music-Worlds nutzen
die Korrektur produktiv. [Music-Worlds-Release](https://github.com/manuelk2607/Music-Worlds/actions/runs/45389185697)
mit aktiver Worlds-Anmeldung und 03:17-UTC-Zeitplan bestand. Slop Urself
nutzt die Korrektur seit Worker-Version `756c193c-b151-4e96-818c-0860e7ea7a30`
produktiv. Live geprüft sind DE/EN, der PKCE-Anmeldestart, die Zugriffssperre
für anonyme Verknüpfungen und die persönliche HF-Pflicht. Es gibt weiterhin
13 Altprofile und eine bestätigte Zuordnung. Der nächste echte Versand
steht aus. Sprachwelten hat beide Browser-Prüfungen und den Cloudflare-
Trockenlauf bestanden. Für die Veröffentlichung fehlt der kurzzeitige
Cloudflare-Zugang.
[Sprachwelten](https://github.com/manuelk2607/Sprachwelten/actions/runs/45448999477) ·
[Slop Urself](https://github.com/manuelk2607/Slop_Urself/commit/5395a71)

## Music-Worlds-Nachweis produktiv zugestellt

Der produktive Nur-Lese-Abgleich bestätigt eine vorhandene Übernahme
mit derselben zentralen Identität wie der verifizierte Slop-Nachweis.
Migration 008 und der signierte Sender bestanden lokal und im
[QA-Lauf](https://github.com/manuelk2607/Music-Worlds/actions/runs/45267464276).
Die Music-Sicherung `br-mute-dust-b9q9wt0a` ist bereit. Der Hub erhält
nur den eigenen öffentlichen Prüfschlüssel für Music-Worlds. Version
`cc6b011e-5b9b-49b2-bd33-3a4e28a5ea2e`; Rücknahme auf `92243e10`.
[Hub-Release](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45268080562)
mit aktiver globaler Abmeldung bestanden. Die Eingänge für Sprachwelten,
Slop Urself und Music-Worlds weisen unsignierte Anfragen ab.

Music-Worlds läuft als Worker `8e97e0e5-e8ec-413a-b28f-9df8e8852bc4`.
[Produktionslauf](https://github.com/manuelk2607/Music-Worlds/actions/runs/45268081000)
bestand. Migration 008 ist mit bestätigter Prüfsumme angewendet. Der Hub
bestätigte den signierten Nachweis für das freigegebene Altprofil, Revision 1,
ohne Konflikt. Musikprofile, Beiträge, Ergebnisse und die ursprüngliche
Zuordnung stimmen per Prüfsumme überein. Die persönliche Kontoansicht und
eine automatische Zustellung sind noch nicht beobachtet.

## Passwortänderung beendet Worlds-Sitzungen

Nach dem Passwort-Reset entfernt der Hub den Reset-Token sofort aus der
Browseradresse. Nach bestätigtem Reset führt die erneute Anmeldung in die
Kontoverwaltung zur vorhandenen Aktion „Auf allen Geräten abmelden“. DE und
EN erklären, dass der Nutzer die Aktion auslösen muss. Neon bietet keinen
Webhook für den bestätigten Abschluss. Die Mailzustellung bleibt wie bisher.
87 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Chromium DE
am Desktop und WebKit EN bei 320 px bestanden mit simuliertem Reset,
Wiederholung nach einem Fehler, erneuter Anmeldung und Abmeldebestätigung.
`d50b79d` ist als Worker `97e206ce-71f5-4822-93a7-eec0ea0f9984` live.
Die [GitHub-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45442479177)
und die direkten DE/EN-Abfragen bestätigen beide Seiten, das aktualisierte
Browser-Skript und den Datenschutz der Reset-Seite. Die vier
Abmeldeverbindungen und der private IT-Nachweisempfänger sind aktiv.
Rücknahmeversion `10fca8eb`. Es wurde kein echtes Passwort zurückgesetzt.

Nach bestätigter Passwortänderung verwendet der Hub die bestehende
projektübergreifende Abmeldung. Alte Rücksprünge werden abgefangen, und
nicht erreichbare Empfänger bleiben für einen erneuten Versand vorgemerkt.
Die Kontoseite führt zu einer frischen Anmeldung mit dem neuen Passwort.
DE/EN melden vollständige oder ausstehende Zustellung getrennt.
86 Tests, Typprüfung, Lint und Build bestanden. Chromium DE bei 1440 px
und WebKit EN bei 320 px bestanden mit simulierten Antworten.
`434f398` ist produktiv als Worker `13f07ec7-fbf4-41e4-bbb8-c94620749208`.
[GitHub und Live-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45276942714)
bestanden, einschließlich vier erreichbarer Abmeldeempfänger, DE/EN und
abgewiesener anonymer Passwortänderung. Rücknahme auf `cc6b011e` erhält
die bereits aktive projektübergreifende Abmeldung. Eine echte
Passwortänderung mit offenen Sitzungen in allen vier Welten ist noch nicht
abgenommen. Der separate Passwort-Reset beendet Anmeldesitzungen bei Neon.

## Zentrale Kontolöschung lokal umgesetzt

Die Kontoseite verlangt die ausdrückliche Bestätigung und das aktuelle
Worlds-Passwort. Der Server prüft die aktive Identität und das Passwort
über den dokumentierten Endpunkt des Anmeldedienstes, bevor er den Auftrag
erfasst. Migration 0007 und der Hintergrundablauf räumen Hub-Sitzungen,
Spracheinstellung und Migrationsnachweise gemeinsam auf und stellen vier
Sitzungswiderrufe zu. Der SQLite-Test deckt einen Ausfall nach erfolgreicher
Löschung, den Wiederanlauf und ein unberührtes Kontrollkonto ab.
85 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Chromium
Desktop DE und WebKit bei 320 px EN prüften mit simulierten Antworten
Abbruch, falsches Passwort, ausstehenden Auftrag und Sprachwechsel.
Migration 0008 verhindert auch nach dem Aufräumen des Löschauftrags,
dass ein verspäteter, gültig signierter Projektnachweis die gelöschte
Zuordnung neu speichert. Der Hub hält dafür nur den SHA-256-Abdruck aus
Aussteller und Konto-ID. Der Test bestätigt die gemeinsame Rücknahme
bei einem Speicherfehler und den Empfang für ein anderes Konto.
Alle 85 Tests und die Anwendung der acht Migrationen in lokalem D1
bestanden. Typprüfung, Lint, Build und Artefaktprüfung sind grün.
Der Cloudflare-Trockenlauf und die
[GitHub-Prüfung](https://github.com/manuelk2607/Worlds-Hub/actions/runs/45269687327)
für `cbacd57` bestanden.
Produktiv sind 0007 und 0008 noch ausstehend und die Funktion ist
deaktiviert. Das aktuelle Neon-OpenAPI-Schema listet `delete-user` und
`change-email`. Die ausgelesene verwaltete Konfiguration enthält dafür
keine eigenen Schalter. Für die Selbstlöschung fehlt ein erfolgreich
geprüfter Aufruf mit einem normalen Testkonto.

## IT-Worlds produktiv angebunden

Die Selbstübernahme ist in `feature/worlds-it-self-service` vorbereitet.
Der Nur-Lese-Abgleich bestätigt zwei Altprofile, eines bereits verbunden.
Das verbleibende Profil kann nach der Freischaltung mit zwei frischen
Anmeldungen und ausdrücklicher Bestätigung übernommen werden. Die bisherige
Profil-ID und ihre Lernstände bleiben bestehen. 141 lokale Tests, Cloudflare-
Trockenlauf und [GitHub](https://github.com/manuelk2607/IT-Worlds/actions/runs/45397308296)
bestanden für `73847b4`. Die Freischaltung benötigt Cloudflare-Zugang,
keine weitere Migration. Rücknahme auf IT-Worker `163de77f`.

Der Worlds-Login ist auf IT-Worlds live, Worker
`db925d3d-0b15-4412-b0f0-fd4be9e902b7`. Reale Anmeldung, Rücksprung und
Wiederanmeldung nach lokaler Abmeldung ohne erneutes Passwort sind bestätigt.
Migrationen 003–007 wurden mit bereiter Neon-Sicherung eingespielt. Die zwei
Altkonten und 17 Lernfortschrittszeilen stimmten vor und nach dem Eingriff
per Prüfsumme überein. Die bestehende Anmeldung bleibt für Altkonten
verfügbar. Ein bisheriges IT-Konto ist inzwischen übernommen. Der zentrale
Widerruf ist produktiv bestätigt (siehe Abmeldung unten).
[IT-Worlds-Fortschritt](https://github.com/manuelk2607/IT-Worlds/blob/2065f13/PROGRESS.md)

Neue IT-Lernprofile sind mit `31c8bbb` lokal und in GitHub geprüft. Der
erste produktive Lauf von Migration 008 rollte zurück, weil die drei
Inhalts-Fremdschlüssel nach einer früheren Auth-Wiederherstellung fehlen.
Die korrigierte Fassung berücksichtigt beide Datenbankstände. Sie lässt
die 13 alten Fortschrittszeilen ohne aktuelle Identität erhalten und
weist sie keinem Profil zu. Nach ausdrücklicher Zustimmung wurde die
korrigierte Migration am 17.11. in einer Transaktion angewendet. Frische
Neon-Sicherung: `br-lively-forest-ba8hp4o5` (ohne Compute). Prüfsummen
bestätigen unveränderte zwei Altkonten, zwei Provider-Zuordnungen und
17 Lernfortschritte. Es entstand keine Worlds-Kontoverknüpfung.

**Neue IT-Lernprofile über Worlds sind produktiv freigeschaltet.**
Worker `aa30a5b2-9eaf-41a1-a895-0db596a19e40` läuft zu 100 %.
DE/EN-Konto, PKCE, Profilschutz, geschlossene Verknüpfung, Abmelde-Empfänger
und Live-SEO bestanden. Eine echte Profilanlage mit einem angemeldeten
Produktionskonto wurde nicht ausgelöst. Rücknahme auf `acb62c46`
erhält die bereits aktive zentrale Abmeldung.
[GitHub Quality](https://github.com/manuelk2607/IT-Worlds/actions/runs/43960459900)

Die Übernahme ist für genau ein nachgewiesenes IT-Altprofil mit drei
Lernfortschritten freigegeben. `54fa77d` ist als Worker-Version
`b2ef4a0c-faca-46ee-bdd4-bd16f60c82c2` live; Rücknahme `aa30a5b2`.
Frische Sicherung `br-rough-pine-ba27cunb`, keine weitere Migration.
GitHub Quality, DE/EN-Kontovorschau im lokalen Browser und Live-Schutz
bestanden. Der Kontoinhaber bestätigte beide Konten im Browser. Die
Datenbank verifiziert eine aktive Worlds-Sitzung, genau eine Zuordnung
zur bisherigen IT-Profil-ID derselben zentralen Identität wie in
Music-Worlds und Slop Urself, einen Audit-Eintrag und drei unveränderte
Lernfortschritte. Insgesamt blieben 17 Fortschrittszeilen erhalten.
Das zweite IT-Altprofil benötigt weiterhin einen Eigentumsnachweis.

Der Kontoinhaber bestätigte auch die produktiven Worlds-Rücksprünge zu
„Lernen“ in Sprachwelten und „Dein bisheriges Musikprofil“ in Music-Worlds.
Ein Datenbankabgleich bestätigte dieselbe aktive zentrale Identität in
Sprachwelten, Music-Worlds und IT-Worlds. Sprachwelten verwendete ein
Worlds-Profil. Der spätere Abgleich des bisherigen Musikprofils steht unten.

Slop Urself: Die freigegebene Profilerstellung für bestätigte Worlds-Konten
ist mit `2e5a65a` live. Worker `0e3e6114-7a24-48ad-beee-991e8372168b`
bedient 100 % des Traffics. Die bisherige lokale Neuregistrierung ist
geschlossen. DE/EN-Live-Einstieg, Zugriffsschutz und persönliche
Hugging-Face-Pflicht sind bestätigt. Der Kontoinhaber erreichte sein
bisheriges Profil und die Lobby ohne erneutes Passwort. Daten und Zuordnung
behielten ihre Prüfsummen. Die produktiven Slop- und Sprachwelten-Zuordnungen
bestätigen dieselbe Worlds-Identität. Beim späteren Abgleich lagen keine
vier gleichzeitig aktiven Sitzungen vor.
[GitHub CI](https://github.com/manuelk2607/Slop_Urself/actions/runs/43766307425)

Music-Worlds: `c7936bb` ist für das ausdrücklich freigegebene Kontopaar
live. Worker `759b3fdd-da23-4369-9667-302ae5bc8bc1`, 100 % Traffic.
Die Neon-Sicherung `br-frosty-bar-b90srija` ist bereit. PostgreSQL,
Browser DE/EN, GitHub CI und Live-Smoke bestanden. Zwei Musikprofile und
16 Beiträge behielten ihre Prüfsummen. Der Kontoinhaber bestätigte den
Ablauf im bisherigen Browser. Eine produktive Zuordnung verbindet die
ursprüngliche Gastprofil-UUID mit derselben zentralen Identität wie in
Slop Urself. Das zweite Musikprofil ist noch nicht zugeordnet.
[GitHub CI](https://github.com/manuelk2607/Music-Worlds/actions/runs/43768076585)

## Landingpage

Die DE/EN-Projektübersicht zeigt alle vier Kacheln direkt unter der
Überschrift. Filterleiste, Filterlogik und Ergebniszähler wurden entfernt.
82 Tests und Build bestanden. Chromium (1440 px) und WebKit (390 px)
bestätigten beide Sprachen lokal und nach Veröffentlichung. Live seit
15.11.2026 als Worker-Version `66b18803-8a90-43cc-83dc-c7d4edd34de8`
aus Commit `c69a46a`, GitHub-Lauf **43697991731**.

## Abmeldung in beiden Testwelten bestätigt

Die separat geprüfte Produktionsoption erfordert alle vier registrierten
Produktions-Callbacks, vier direkte Worker-Verbindungen und einen
passenden Signaturschlüssel. Ein fehlender Bestandteil schließt die
Abmeldeaktion. Der Hub verarbeitet Zustellungen in Gruppen von vier.
83 Tests, Typprüfung, Lint, Build und beide Cloudflare-Trockenläufe
bestanden. Die Veröffentlichung für Hub und vier Projekte ist freigegeben.
Die Gerätefreigabe gelang am 17.11. Die Veröffentlichung stoppte beim ersten Empfänger
Music-Worlds. Die Empfangsprüfung mit neuem Schlüssel wurde auch nach
getrenntem Staging und Deployment nicht bestätigt. Die Rücknahme ist
verifiziert: Version `759b3fdd-da23-4369-9667-302ae5bc8bc1` läuft zu 100 %
(Deployment `192ac9cd-e270-4e81-bb23-71e388c27f10`). Die übrigen drei
Projekt-Worker und der Hub wurden nicht geändert. Es wurde kein privater
Hub-Schlüssel hinterlegt und kein Konto abgemeldet. Die befristete Wrangler-
Anmeldung wurde beendet.

Nach Wiederaufnahme: Neon blockierte Music-Worlds bei 7.262 von 7.200
Rechensekunden (SQL: HTTP 402, Live-Katalog: HTTP 500). Das genehmigte
projektspezifische Limit liegt jetzt bei 100 CU-Stunden im kostenlosen
Tarif. Live-Katalog wieder HTTP 200; die Widerrufstabelle, der Trigger für
Gast-Sitzungen und die Schreibrechte der Worker-Rolle sind produktiv
bestätigt. Der gebaute Worker lieferte lokal HTTP 400 für unsignierte
Nachrichten, HTTP 503 bei simuliertem Neon 402 und HTTP 202 nach simulierter
Speicherung. Der HTTP-Status des früheren signierten Live-Versuchs ist
nicht protokolliert.

**Projektübergreifende Abmeldung produktiv freigeschaltet.** Vor dem
Hub-Deployment wiesen alle vier Empfänger unsignierte Nachrichten mit
HTTP 400 ab und speicherten ein signiertes Ereignis für eine nicht
existierende Testidentität (HTTP 202). Versionen bei jeweils 100 % Traffic:

| Worker | Neue Version | Rücknahmeversion |
| --- | --- | --- |
| Worlds Hub | `024ad424-2702-468b-93d0-03a62ebc96de` | `66b18803-8a90-43cc-83dc-c7d4edd34de8` |
| Music-Worlds | `33431568-a564-4cb5-8dce-5329bc30693c` | `759b3fdd-da23-4369-9667-302ae5bc8bc1` |
| Sprachwelten | `50558258-6d52-4b34-9c58-7430870bd823` | `1cbcf695-c943-47c4-8a92-393147d7c1af` |
| IT-Worlds | `acb62c46-94bb-41e1-8abd-7391e10f51b2` | `db925d3d-0b15-4412-b0f0-fd4be9e902b7` |
| Slop Urself | `5ca81c49-c8d4-4d5a-ab94-c22ccbe84772` | `0e3e6114-7a24-48ad-beee-991e8372168b` |

Hub aus `016ffa2`: 85 Tests, Typprüfung, Lint, Build, Audit und
Produktions-Smoke bestanden.
[GitHub-Freigabe](https://github.com/manuelk2607/Worlds-Hub/actions/runs/44168123138)
Browser-Abnahme bestanden: Der Kontoinhaber war in allen vier Projekten
angemeldet und bestätigte nach dem Neuladen, überall abgemeldet zu sein,
ausdrücklich auch in Slop Urself. Alle vier Produktionsdatenbanken
enthielten genau einen neuen nichtsynthetischen Widerruf mit demselben
Zeitpunkt (17.11.2026, 21:22:32 MEZ) und keine aktive Worlds-Sitzung für
die betreffende Identität.

Music-Worlds verlangt bei neuen Profilen jetzt produktiv die Worlds-Anmeldung.
Der betroffene `picomatch`-Zweig der Lint-Werkzeuge wurde ersetzt; die
Regeln sind unverändert und der vollständige Audit meldete null Befunde.
`76eb5da` läuft als Worker-Version `5af39fb2-c8fb-4465-b22e-ea98a7520892`
mit Rücknahmeversion `33431568-a564-4cb5-8dce-5329bc30693c`. 23 Tests,
87 Datenbankprüfungen, der separate Worlds-Test und der Live-Smoke waren
grün. Die Live-Prüfung bestätigte die Sperre anonymer Neuanlagen und den
weiterhin aktiven Empfänger für projektübergreifende Abmeldung. Zwei
Profile, 16 Beiträge, null Ergebnisse und die bestehende Kontozuordnung
behielten ihre Prüfsummen. Das zweite Altprofil ist weiterhin unverknüpft.
[GitHub-Freigabe](https://github.com/manuelk2607/Music-Worlds/actions/runs/44170781249)

Das bestätigte Testkonto löste am 12.11. um 11:02:39 MEZ den Hub-Widerruf
aus. Slop Urself Test hatte unmittelbar davor eine aktive Worlds-Sitzung.
Der Hub hatte beide Nachrichten gespeichert. Die Cloudflare-Laufzeit
verwarf jedoch `redirect: 'error'` vor dem Versand. Der Testnutzer sah
die Slop-Sitzung deshalb nach der ersten Abmeldung weiter.

Die befristete Testversion verwendet zwei direkte Cloudflare-Verbindungen
zu den festgelegten Testworkern. Umleitungen werden nicht verfolgt. Nur
HTTP 202 bestätigt die Zustellung. 82 Tests, Typprüfung, Lint, Build und
der echte lokale Worker-Test mit beiden Verbindungen bestanden. Release
**43198484206** veröffentlichte `484946f` als Worker-Version
`c35032e4-1e43-48a1-aab5-ea3a3c1c1b67`. Beim geplanten Versuch um
11:17 MEZ quittierten beide Empfänger den ursprünglichen Widerruf. D1
zeigte null offene Nachrichten. Beide Testdatenbanken speicherten exakt
denselben ursprünglichen Zeitpunkt und enthielten keine alte aktive
Sitzung des Kontos. Der erste Versuch hatte somit eine Zustellverzögerung.

Hub auf `e8f88655-6ae0-4b39-b5e3-6eb0595c7b45` zurückgesetzt und 100 %
Traffic bestätigt. Der Live-Test für Anmeldung, DE/EN und SEO bestand.
Die temporäre Abmelderoute liefert wieder HTTP 404. Beide GitHub-Secrets
und der lokale temporäre private Schlüssel wurden entfernt.

## Migrationsnachweise für Sprachwelten und Slop Urself

Der veröffentlichte Paketstand `@worlds-hub/auth` 0.1.6 enthält den
gemeinsamen signierten Sender. Sprachwelten `d3a3410` erfasst bestätigte
Altprofil-Zuordnungen und Rücknahmen. 229 Tests, Typprüfung, Lint, Build
und echte isolierte PostgreSQL-/Auth-Integration **43197868358** bestanden.
Die Browser- und Paketprüfung **43197869483** bestand ebenfalls.
Slop Urself `d4122e7` verwendet denselben Sender. **43197870625**
bestand mit 179 Tests, PostgreSQL, Chromium und WebKit. Der Versand
aus diesen beiden Projekten ist ausschließlich für isolierte Hub-Ziele
vorbereitet. Die Live-Testworker erhielten dafür keine Migration.

## Hub-Schema und Vorbereitung

Für die gemeinsame Live-Abnahme ist eine befristete Abmeldeaktion für
die verifizierte Identität aus beiden Tests vorbereitet. Sie prüft bei
jedem Aufruf die bestätigte Sitzung beim Anmeldedienst. Sie adressiert
Sprachwelten Test und Slop Urself Test anhand ihrer exakten Callbacks.
Geplante Wiederholungen sind auf dasselbe Konto und beide Empfänger
beschränkt. Die Abmeldeaktion erscheint in DE/EN nur beim berechtigten
Konto. Lokal bestanden 81 Tests, Typprüfung, Lint, Build und Wrangler-
Probelauf. Chromium DE (320 px) und WebKit EN (1280 px) bestätigten
die Sichtbarkeit und die Abbruchaktion. Live-Abgleich: eine aktive
Sprachwelten-Testsitzung und eine bestehende Slop-Testprofilzuordnung
für dieselbe Identität. Die geprüfte Version `a48f1b3` ist über
**43194230778** als Worker-Version `e8f88655-6ae0-4b39-b5e3-6eb0595c7b45`
veröffentlicht. Die öffentliche Abmelderoute antwortet mit HTTP 404.
Beide Testempfänger antworteten auf unsignierte Ereignisse mit HTTP 400.

Worlds Hub `29f3caa` lief zuvor als Worker-Version
`ddde7014-06bd-4ba7-ab4b-632218f4011b`. GitHub **43132137632** bestand
einschließlich Live-Prüfung für Anmeldung, DE/EN, SEO und Schutz privater Seiten.
Nach ausdrücklicher Freigabe wurden die Migrationen 0005/0006 über die
D1-Konsole auf `worlds-hub-auth` angewendet. Vorher wurde ein
Cloudflare-Time-Travel-Wiederherstellungspunkt erfasst. Die Schemaabfrage
bestätigte zwei Tabellen, drei Indizes und den Trigger. Beide neuen Tabellen
waren vor dem gemeinsamen Test leer. Der Hub-Live-Test bestand danach
erneut. Die öffentliche Abmelderoute ist deaktiviert (HTTP 404).

Sprachwelten `a6978c2` läuft im Test als Worker-Version
`b5d5df5b-8b10-4885-9453-8745907781c6`. Integration und Veröffentlichung
**43131710625** bestätigten die präzise Widerrufssekunde gegen die befristete
Neon-Datenbank. Die vollständige CI **43131645816** bestand.
Der frühere Test gegen den öffentlichen Worker bestätigte den signierten
Versand aus dem lokal ausgeführten Hub mit simuliertem Anmeldedienst und
den Verlust des Zugriffs auf private Vokabelhefte.
Beim Wiederanlauf am 12.11. lieferte Neon HTTP 402. Das QA-Projekt
`polished-wind-59150518` hatte 14.616 der erlaubten 14.400 monatlichen
Aktivsekunden verbraucht. Nach ausdrücklicher Freigabe wurde das Limit auf
21.600 Sekunden erhöht. Die Live-Prüfung bestand erneut mit
Chromium DE (320 px), WebKit EN (1280 px), exaktem PKCE-Callback und
hostgebundenem Cookie. Der Nutzer bestätigte die tatsächliche Rückkehr
vom Hub nach Sprachwelten. Der QA-Zweig `br-quiet-flower-ba6xcxlr`
enthielt danach eine aktive Worlds-Sitzung für eine Identität. Diese
Sitzung hatte noch keine Projektzuordnung. Der signierte Widerruf
gegen dieselbe veröffentlichte Testversion bestand separat mit
synthetischen Profilen und simuliertem zentralen Anmeldedienst.

Slop Urself `1a89485` bestand Chromium und WebKit in **43190980122**.
Release **43192117425** installierte die Widerrufstabelle im isolierten
Zweig `br-sparkling-firefly-b1pssf1o` und veröffentlichte den Empfänger
als aktive Version `c024fc41-f994-48e3-ad6f-dd367812c6c6`.
Die Live-Prüfung mit zwei künstlichen Profilen bestätigte die Sperre
der bisherigen passwortlosen lokalen und der zentralen Sitzung nach
signierter Hub-Zustellung. Die neuere Sitzung, das Kontrollprofil und
die Zuordnung blieben nutzbar. Die Testdaten wurden entfernt.

## Projektübergreifende Zustellung vorbereitet

Das Auth-Paket 0.1.5 signiert und prüft Sitzungswiderrufe mit getrenntem
Hub-Schlüssel, genauer Empfängeradresse und festem Identitätsaussteller.
Ein Postgres-Empfänger bestätigt erst nach Commit. Die Datenbank bewahrt
spätere Anmeldungen und verhindert, dass ein verspäteter Callback eine
widerrufene Sitzung wiederherstellt. Der Hub speichert die Zustellung
atomar mit dem lokalen Widerruf und wiederholt sie bei Ausfällen mit
dem ursprünglichen Zeitpunkt. Sprachwelten prüft den Widerruf auch
für bisherige Übergangssitzungen. Lokal bestanden 79 Hub-Tests und
228 Sprachwelten-Tests, Typprüfung, Lint und Build. Hub-CI **43127213320**
bestätigte `b8ac298`. Sprachwelten-Integration **43127214009** bestätigte
`178e1ee` mit Migration 030 und einem signierten Testereignis gegen
echtes QA-Postgres. Alte Sitzungen beider Geräte endeten im Projekt,
Anbieterdatensätze und spätere Anmeldung wurden geprüft.

Die übrigen drei Empfänger sind auf ihren SSO-Branches vorbereitet.
Music-Worlds widerruft verknüpfte Gast-Tokens und zentrale Sitzungen.
GitHub **43129764079** für `366f65b` bestand 87 Prüfungen gegen getrenntes
QA-Postgres. IT-Worlds prüft bisherige Native-Sitzungen beim Zugriff auf
Projektfunktionen anhand ihres ursprünglichen Erstellungszeitpunkts.
Die eingeschränkte Datenbankrolle kann die Kontentabelle des Anbieters
weiterhin nicht lesen. Chromium DE (320 px) und WebKit EN (1280 px) zeigen
nach einem signierten Widerruf im simulierten Kontenablauf den Worlds-
Anmeldelink. Der Grenzfall einer Native-Sitzung aus derselben Sekunde ist
in `7111029` abgedeckt. GitHub **43130443435** bestand alle sieben Jobs.
Slop Urself sperrt beide bisherigen Zugangsnachweise
des verknüpften Profils und erhält dessen eigenständige HF-Verbindung.
GitHub **43129737924** für `ce0d313` bestand mit PostgreSQL 17, Chromium
und WebKit. Lokale Tests, Typprüfung und Builds der drei Empfänger sind
bestanden.

Nächster Schritt ist die gemeinsame Abnahme mit einem erreichbaren
isolierten Empfänger. Dafür erhält der Hub einen privaten Schlüssel als
Secret und adressiert zunächst nur den ausgewählten Testclient. Für einen
Rollback nach Aktivierung muss die Rückfallversion den bereits gespeicherten
Widerruf weiterhin beachten.

## Worlds Hub: Abmeldung auf allen Geräten

Ein normaler Nutzer konnte über die offizielle eigene Neon-Auth-Abmeldung
beide Sitzungen seines Testkontos beenden. Die Sitzung des Kontrollkontos
blieb während der Prüfung gültig. Danach bestätigte der lesende Abgleich
null aktive Testsitzungen. Verwendet wurde nur der bereits befristete
Sprachwelten-QA-Zweig `br-twilight-river-ba9t32rl`.

Der Hub prüft die zentrale Sitzung ungecacht und sendet keine frei
wählbare Konto-ID an den Anbieter. Migration 0005 sperrt verspätete
Hub-Callbacks, deren Anmeldezeit vor der Abmeldung liegt, und der
Widerruf löscht die bisherigen Hub-Sitzungen desselben Kontos atomar.
Die Oberfläche unterscheidet bestätigte und teilweise Abmeldungen.

76 Tests, Typprüfung, Lint, Build, Audit und die lokale Wrangler-Migration
bestanden. GitHub **43122373505** bestätigte den Build und die Tests für
`848ee3e`. Chromium DE und WebKit EN bestanden die Abbruch- und
Bestätigungsprüfung bei 320 px mit synthetischer Anbieterantwort. Die neue
Aktion bleibt bis zur gehosteten Abnahme deaktiviert.

## Sprachwelten: öffentliche Testadresse vorbereitet

Sprachwelten `92f3a0e` paketiert einen eigenen Worker mit Testbindungen,
Indexierungsschutz und Sperre bei ungültiger Konfiguration. Build, lokale
Workerprüfung und der Paketprüfschritt in GitHub **43119641505** bestanden.
`0a5fca4` ergänzt den ausdrücklich manuell gestarteten Release mit einer
auf 24 Stunden begrenzten Datenbank aus dem getrennten QA-Projekt. Die
vollständige CI **43120379271** für diesen Commit ist bestanden.

Der zentrale PKCE-Client „Sprachwelten Test“ verlangt Einwilligung und
erlaubt genau den Callback des neuen Testworkers. Die geprüfte Hub-
Konfiguration `cf5566c` ist als Worker-Version
`3811df2a-9e47-43a9-8eaa-ae923c1e5b0e` live. GitHub **43120400722**
bestand mit 74 Tests, Build, Audit und Live-Prüfung. Eine echte anonyme
Anfrage an den zentralen Anbieter erreichte die Hub-Loginseite mit
dem neuen Client und der exakten Rücksprungadresse.

Die Sprachwelten-Testadresse ist per GitHub **43123199731** veröffentlicht.
Nach dem ausdrücklich genehmigten Anheben der QA-Aktivzeitgrenze auf vier
Stunden ist die getrennte Datenbank wieder erreichbar. Cloudflare hat den
Worker bei geschlossener Testadresse von `e5ab43fa` auf `f9aa6fbb` und
zurück geschaltet. Die Live-Prüfung nach der Wiederherstellung bestand.
Die persönliche Einwilligung lief ab, bevor der Rückweg geprüft werden
konnte. Produktive Kontoübernahmen stehen aus.

## Sprachwelten: bisherige Sitzungen nach der Verknüpfung begrenzen

Code `c5dc2d4` auf `feature/worlds-hub-sso` hält alle bei der ersten
Verknüpfung aktiven Geräte mit ursprünglicher Ablaufzeit fest. Der Server prüft
die bisherige Sitzung ungecacht beim Anbieter und lässt nach der Zuordnung
nur die erfassten Sitzungen bis zu ihrer Frist zu. Neue lokale Anmeldungen
und erst nach der Bestandsaufnahme angelegte lokale Konten erhalten keinen
Projektzugriff. Der Anmeldeweg zur einmaligen Übernahme prüft auch das
Zielkonto und beendet eine bei Ablehnung frisch ausgestellte Sitzung.

Das Trennen der Zuordnung entfernt die Übergangssitzungen. Ein verifizierter
zentraler Widerruf beendet auch den bisherigen Anmeldezugriff und erhält die
Projektzuordnung. Abgelaufene Nachweise werden in begrenzten Stapeln bereinigt.
Die bestehende Kontoverwaltung führt zum Hub. Schema 029 und der
Migrationsrunner verarbeiten die Änderungen transaktional.

Lokal bestanden 227 Tests, Typprüfung, Lint, Übersetzungen, Audit, Build und
36 Browserfälle. Isolierte Integration **43116714438** bestand mit echtem
Anmeldedienst, zwei bisherigen Geräten, späterem blockiertem Login,
Sitzungsbereinigung, fester Ablaufzeit, historischer Konto-ID und echtem HTTP.
Die vollständige CI **43116706384** bestand für denselben Commit mit 227
Unit-Tests, 154 bisherigen und 36 Worlds-Browserfällen sowie Typen, Lint,
Übersetzungen, Audit und Build. Der produktive Abgleich vom 12.11.2026
ergab drei Konten mit lokalen Zugangsdaten und keine Google-Zuordnung.
Google ist als Anbieter eingerichtet und gehört zum Ablauf für den
Registrierungsstichtag. Nächster Schritt ist die isolierte öffentliche
Sprachwelten-Testadresse für den echten OIDC-Rückweg und die Deployment-Rücknahme.

## Sprachwelten: einmaliger Nachweis bei abgelaufener Bestandsanmeldung

Code `9b54f19` ergänzt im isolierten Testmodus die private Kontoübernahme mit
dem vorhandenen Auth-Dialog/SDK. Regulärer Login bleibt der Worlds-Link; eine
aktive alte Sitzung kann weiterhin ohne neue Passworteingabe übernommen werden.
Bei abgelaufener Sitzung können Nutzer ihr bisheriges Konto ausdrücklich
bestätigen oder dessen Passwort wiederherstellen. Keine neue Registrierung,
kein Namens-/E-Mail-Merge, keine Zuordnung allein durch Öffnen des Dialogs.
Die vorhandene Bestätigung prüft anschließend beide Identitäten erneut.
Auch alte Adminsitzungen bekommen den Weg zur geforderten frischen Bestätigung.

`3f5a40d` erhält DE/EN bereits in der ersten HTML-Antwort und im Seitentitel.
Sprachwechsel bewahrt Eingaben und übersetzt sichtbare Meldungen; mobile
44-px-Sprachziele, noindex und bestehende Gestaltung. Reset-Tokens werden aus
der Adresse entfernt und nicht für eine Anmeldeweiterleitung gespeichert.
Lokal: 217 Tests, Typen, Lint, DE/EN-Abdeckung, vollständiger Audit, Build und
36 Worlds-Browserfälle bestanden; die betroffenen SSR-/Resetfälle zusätzlich
gezielt in Chromium/WebKit bei 320/1280 px geprüft und visuell gesichtet.

Echte isolierte QA **42683460761** für `9b54f19` erfolgreich: Berechtigung zum
Übernehmen vor/nach der Zuordnung, offizielle native Eigentumsprüfung,
historische IDs und Heft-/Beitragseigentum, keine Rollenvergabe und beide
lokalen Abmeldungen. Zentrale Projektsitzung dort weiterhin synthetisch.
Vollständige CI **42684100840** für `3f5a40d` erfolgreich: 217 Tests, Typen,
Lint, Übersetzungen, Audit, Build sowie 154 bisherige + 36 Worlds-Browserfälle.
Auch die ursprüngliche Übernahme-CI **42683427322** bestand vollständig.
Der geprüfte Übergangsschutz und die noch offene zentrale Browserabnahme
stehen im Abschnitt oben.

## Native Verwaltungs-API: reale Abmeldung und Löschung bestätigt

Die zusätzlich ausdrücklich freigegebene Prüfung in `br-jolly-leaf-ba8vt1pe`
mit drei neuen synthetischen Konten ist erfolgreich. Das offizielle SDK konnte
über einen frisch bestätigten QA-Administrator genau zwei Sitzungen seines
Zielkontos lesen und beenden sowie das neu angemeldete Zielkonto entfernen:
`admin.listUserSessions`, `admin.revokeUserSessions`, `admin.removeUser` jeweils
200. Zielcookies ungültig, Kontrollkonto unverändert aktiv. Kandidatenrolle
zurück auf `user`, alle eigenen Sitzungen beendet, genau die drei neuen Konten
entfernt. Nachkontrolle: 0 Konten/0 Sitzungen für diese IDs; ursprüngliche 13
QA-Konten, Rollen, Zeilenfingerabdrücke und Sitzungszahlen exakt unverändert.
Keine E-Mails, Produktionsänderung oder persistente Verwaltungszugangsdaten.

Das Harness ist hart auf den QA-Aussteller und seine drei eigenen IDs begrenzt;
74 lokale Tests, Typen, Lint, Build und Artefaktprüfung bestanden. Details:
`docs/NATIVE-ADMIN-QA.md`. Der frühere 401 bei OAuth-Clientregistrierung war
keine allgemeine Ablehnung dieser anderen Verwaltungswege. Noch offen sind der
sichere anwendungseigene Self-Service-Gateway, ein separat freizugebender
Runtime-Zugang und die tatsächliche Invalidierung aller Projekt-BFF-Sitzungen.
Es wurde kein Verwaltungszugang für Produktion eingerichtet.

Code `20ea245` ist gepusht. GitHub Actions `42658302512` bestand für genau
diesen Commit: 74 Tests, Typen, Lint, Build, Artefaktprüfung und Produktions-
Dependency-Audit. Dieser Test-/Dokumentationsstand erfordert kein Deployment.

Eine neue reale Slop-Pilot-Anmeldung am 09.11. lief im Browser vom Link
„Mit Worlds anmelden“ direkt zum bereits verknüpften Profil Manuel, ohne neue
Passwort-, Code- oder Consent-Eingabe. Die gespeicherte, validierte OIDC-Sitzung
enthält `authenticatedAt`, aber kein `sid`. Eine read-only Nachkontrolle beider
Zweige bestätigte denselben pseudonymisierten Nutzer; es wurden keine Tokens
oder Cookies ausgelesen. Das ist ein konkreter Befund dieses Anmeldevorgangs,
keine allgemeine Behauptung über sämtliche Anbieterantworten. Native Sitzung
und Projekt-BFF können deshalb nicht über eine vermeintlich vorhandene `sid`
verbunden werden. Kein Slop-Produktionskonto und keine HF-Anbindung geändert.

Weiter offen: sicheren eigenen Kontoverwaltungsweg und verlässlichen Widerruf
der Projekt-BFFs vorbereiten; die native Admin-Funktion allein genügt nicht.
Der zusätzliche Sprachwelten-Übernahmedialog ist oben dokumentiert; der
reguläre Login bleibt der Worlds-Link.

## Sprachwelten: bestätigte Kontoübernahme und lokaler Logout

Code `38afa15` auf `feature/worlds-hub-sso` ergänzt den geschützten HTTP-Ablauf
zum Übernehmen eines bereits angemeldeten verwalteten Kontos. Beide Sitzungen
werden bei Vorbereiten und Bestätigen geprüft; im Browser stehen nur CSRF und
ein einmaliger Proof. Zuordnungen/Audit entstehen atomar, historische IDs,
Beiträge und Lernstände bleiben erhalten. Eine passende vorhandene Verbindung
kann direkt fortgesetzt werden. Fehlende verschachtelte Framework-Routen sind
ergänzt und über den laufenden Webserver geprüft.

Die Kontodokumente verwenden zentrale DE/EN-Texte, mobilen Sprachschalter,
gespeichertes Design und die bestehende Gestaltung. Namen werden escaped und
nicht übersetzt. Nonce-CSP schützt Skripte/Styles; `strict-origin` erhält die
Formular-Herkunft ohne Weitergabe sensibler Callback-Parameter. Projektlogout
beendet native und Worlds-Anmeldung im Projekt; die unabhängige Hub-Sitzung
bleibt erhalten. Bei Ausfällen wird kein irreführender Erfolg ausgegeben.
Anonyme Aufrufe ohne Anmeldedaten benötigen keinen alten Anbieterabruf.

Lokal bestanden: 215 Unit-Tests, Typen, Lint, Übersetzungsabdeckung, vollständiger
Audit, Build und 24 Chromium-/WebKit-Fälle bei 320/1280 px. DE/EN-Wechsel während
der Bestätigung, Design, Rückkehr, gleiche Daten ohne altes Cookie, beide
lokalen Abmeldungen und tatsächliche Routeranbindung geprüft; Screenshots
kontrolliert. Vollständige CI `42649568470` erfolgreich: 215 Unit-Tests,
Typen, Lint, DE/EN-Abdeckung, vollständiger Audit, Build und 154 bisherige + 24
Worlds-Browserfälle. Getrennte echte QA-Integration `42650094132` ebenfalls
erfolgreich: tatsächliche HTTP-Controller mit offiziellem Native-Eigentümernachweis,
eine parallele Bestätigung, unveränderte native Sitzungsmetadaten, historische
Datenzuordnung und Beenden von Native-Sitzung und lokalem Worlds-BFF.
Vollständiger nativer HTTP-Test bestand. Zentrale Sitzungen im Datenbank-/
Browsermodell sind weiterhin synthetisch. Einmalige frische Bestätigung alter
Adminanmeldungen, Begrenzung nativer Übergangssitzungen auf den ursprünglichen
Ablauf und Stilllegung neuer lokaler Logins bei verknüpften Konten bleiben vor
Produktion offen. Reale zentrale Browserabnahme und globaler Logout fehlen ebenso.

## Kontoanzeige folgt der Serveridentität – Sprachwelten

Code `76b97e8` auf `feature/worlds-hub-sso` korrigiert im isolierten Worlds-Modus
die bisher mögliche Abweichung zwischen Browsercache und tatsächlicher
Serveridentität. Private Ansichten, Profilname, Kontolink und Abmeldeauswahl
folgen derselben Auswahl wie die Autorisierung. Gültige bisherige Sitzungen
behalten Vorrang; ein veralteter nativer SDK-Cache verdeckt keine Worlds-
Zuordnung und hält nach bestätigtem Ablauf keine privaten Ansichten offen.
Der Status enthält ausschließlich lokale ID, Namen, Herkunft und gegebenenfalls
den eigenen CSRF-Wert. Keine nativen Rollen, E-Mails oder Sitzungstokens.

Lokal bestanden 206 Unit-Tests, Typprüfung, Lint, DE/EN-Abdeckung, Offline-Build
und 16 Chromium-/WebKit-Browserfälle bei 320/1280 px. Die getrennte echte
QA-Integration `42606461691` bestand Migrationen, PostgreSQL-/Autorisierungs-
prüfungen und den vollständigen nativen HTTP-Test gegen Managed Auth.
Vollständige GitHub-CI `42606394576` ebenfalls erfolgreich: 206 Unit-Tests,
Typen, Lint, Übersetzungsabdeckung, vollständiger Dependency-Audit, Build und
154 bisherige + 16 Worlds-Browserfälle.
Keine produktiven Konten, Konfigurationen oder Migrationen geändert.
Eigentumsnachweise vorhandener Konten, echte zentrale SSO-Abnahme und globaler
Logout bleiben offen. Der neuere Stand zum lokalen Logout beider Anmeldearten
steht im vorstehenden HTTP-Übernahme-Checkpoint.

## Eigentumsnachweis aus bestehenden verwalteten Sitzungen

Das gemeinsame Auth-Paket 0.1.4 ergänzt einen Übernahmevertrag für normale,
bereits angemeldete Managed-Auth-Konten. Die vorhandene Sitzung darf älter sein;
ihr ursprüngliches Datum wird erhalten und nicht zu einer frischen Anmeldung
umgedeutet. Vorbereiten und Bestätigen benötigen jeweils einen aktuellen
offiziellen serverseitigen Sitzungsabruf. Der zentrale signierte Anmeldezeitpunkt
muss frisch sein; lokale Verwaltungsrechte verlangen zusätzlich eine frische
Quellanmeldung oder einen getrennten geprüften Eigentumsnachweis.

Der einmalige Proof bindet beide Aussteller, Konten und Sitzungen sowie den
lokalen Privilegzustand. Wechsel, Ablauf oder Widerruf vor Bestätigung verhindern
die Übernahme. Fristen werden nicht durch spätere Sitzungsverlängerung erweitert.
Keine Übernahme allein durch Namen/E-Mails und keine Eignung für Slop-Sitzungen,
die nur durch öffentliche Namenseingabe entstanden sind. Bestehende atomare
Zuordnungs-/Audit-/Konfliktregeln sowie die bisherigen Nachweisarten bleiben
erhalten. Zwischen Anwendungen werden keine Provider-Cookies, Tokens oder
Sitzungszeilen kopiert.

Lokal bestanden **71 Tests**, Typprüfung, Lint, Build und Artefaktprüfung.
Die neuen Tests prüfen alte gültige Sitzungen, beide Sitzungsbindungen,
Quellprüfung, Privilegien, Fristen und atomaren parallelen Proof-Verbrauch
mit echtem PostgreSQL in PGlite. Vollständige GitHub-Prüfung `42637470398` für
Code `27f1cd6` erfolgreich, ohne Deployment. Tag `auth-v0.1.4` zeigt auf den
geprüften eigenständigen Paket-Commit
`2343fdaf8892fb028495064d0377f5533d67272c`; Paketname, Exporte und Quellinhalt
gegen die geprüfte Unterstruktur verglichen.

Sprachwelten-Code `946abb4` bindet diese Revision im Testzweig ein und prüft den
bisherigen Eigentümer mit dem offiziellen SDK direkt beim konfigurierten
Managed-Auth-Dienst. Browsercache, fremde Cookies, Provider-Rollen und vom
Browser gewählte Identitäten werden nicht als Eigentumsnachweis verwendet.
210 lokale Tests, Typen, Lint, DE/EN-Abdeckung und Build bestanden.
Echte getrennte QA-Integration `42640109664` erfolgreich: bestehende Sitzung
des neu angelegten synthetischen Kontos vor beiden Schritten validiert,
parallele Bestätigung erzeugte eine Zuordnung und ein Audit. Native Sitzungs-ID,
Erstellungs- und Ablaufzeiten sowie historische UUID und Heft-/Beitragseigentum
blieben erhalten; keine zusätzliche Anmeldung. Auch vollständiger nativer
HTTP-Test bestanden. Zentraler Nachweis noch synthetisch; der reale
Alters-/Erneuerungsfall einer bereits länger bestehenden Anbietersitzung bleibt
zu prüfen. Vollständige CI `42640042187` ebenfalls erfolgreich: 210 Unit-Tests,
Typen, Lint, DE/EN-Abdeckung, vollständiger Audit, Build und 154 bisherige + 16
Worlds-Browserfälle. Der neuere HTTP-Übernahme-Checkpoint steht oben; die echte
zentrale Browserabnahme und produktive Projektübernahme bleiben offen.

## Zentrale Kontoverwaltung – Nachprüfung am 08.11.

Die native QA-API bestätigt die maximale Passwortlänge von 128 Zeichen.
Der Hub verwendet dieselbe Grenze für Formulare und Serverprüfung. Neue
Passwörter benötigen zwölf Zeichen; bereits bestehende kürzere Passwörter
werden beim Login unverändert weitergereicht. Zu lange Passwörter werden
ohne Provideraufruf abgewiesen. DE/EN-Fehlertexte und Validierung bleiben
lokalisiert. 65 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.
Chromium und WebKit bestätigten bei 320 px die Grenzen, einen vorhandenen
Acht-Zeichen-Login und übersetzte Formular-/Providerfehler mit Testantworten.
Commit `504ec19` ist veröffentlicht. Die Live-Prüfung bestätigt 400 mit
Fehlercode für die lokalisierte Meldung bei überlangen Eingaben für Login, Registrierung,
Reset und Passwortwechsel. Dabei wurde kein Konto angelegt oder geändert.
Vollständiger CI-/Deploy-/Live-Smoke-Lauf `42467739726` erfolgreich.

Nach ausdrücklicher Nutzerfreigabe bestand die echte native Recovery-Abnahme
im isolierten QA-Zweig: signierter zugestellter Nachweis, exaktes Rücksprungziel,
einmaliger Reset, gleiche Identität, altes Passwort ungültig, zwei bisherige
Sitzungen widerrufen und zweites Konto unbeeinträchtigt. Der erste strenge
Empfänger prüfte eine vom geklonten Anbieter geerbte Kontextkennung; die
Abnahme bindet den QA-Zweig stattdessen an die signierte native Reset-URL
und die exakt neu erzeugte Testidentität. Keine Links oder Passwörter protokolliert.
QA-Zustellung vollständig wiederhergestellt, Testempfänger und Tunnel beendet.
Alle ursprünglichen Einstellungen des zentralen Piloten sind unverändert.
Reine SQL-Zählung bestätigt acht Recovery-Fixtures ohne aktive Sitzungen
ausschließlich im QA-Zweig; zentraler Pilot weiter ein Konto und null Fixtures.
Die vollständige Browser-/BFF-Recovery-Abnahme bestand anschließend in Chromium
(DE) und WebKit (EN), jeweils bei 320 px: echtes Hub-Formular, signierte QA-
Zustellung, nativer Link mit Rücksprung, Reset über den unveränderten Hub-Build,
Sprachwechsel ohne Verlust der Passworteingabe, lokalisierte Erfolgsmeldung,
Widerruf beider alten Sitzungen, unverändertes zweites Konto und Replay-Abweisung.
Der Hub lief für diese Prüfung lokal unter einer Browser-Testumleitung; der
QA-Anbieter war echt. Die Umleitung reicht WebKits eigene Browser-Cookies mit,
die erst nach dem Interception-Schritt an Netzwerkanfragen angefügt werden.
Eine zusätzliche echte Live-Netzwerkprüfung mit einer nicht vorhandenen
synthetischen Adresse bestand das englische WebKit-Formular samt Cookie/CSRF.
Keine weiteren Konten angelegt. Zustellung erneut vollständig wiederhergestellt,
beide Konfigurationen mit dem Ausgangsstand identisch; Empfänger und Tunnel beendet.
Nach abgeschlossener QA-Rückstellung wurde die geprüfte Einzeloption
`revoke_sessions_on_password_reset=true` gezielt im zentralen SSO-Piloten
aktiviert. Der erneute Konfigurationsvergleich bestätigt ausschließlich diese
Änderung: OTP-/Verifikationspflicht, Origins, Mailzustellung und alle weiteren
Einstellungen sind identisch. Dadurch beendet ein künftiger Reset die nativen
Anbietersitzungen des betroffenen Kontos. Es wurde kein persönlicher Reset
ausgelöst. Projektübergreifender Widerruf bleibt separat offen.
Konkrete Anbietergrenzen und Abnahmen stehen in `docs/IDENTITY-LIFECYCLE.md`.

## Neue Abnahmen: Sprachwelten und native Logout-Grenze

Sprachwelten `13fb704` erhält die historische lokale UUID jetzt in der gesamten
Anwendung: Beiträge, Vorschläge, Admin-Gates, Spielnamen, Audio und
Übersetzungsvorschläge. Rollen bleiben in der lokalen Tabelle. Aktive bisherige
Sitzungen behalten Vorrang; abgelaufene Cookies verdecken keine gültige Worlds-
Zuordnung. Allgemeine Profileinstellungen führen DE/EN zum Hub, Projektlogout
nutzt CSRF. Bestätigter Ablauf räumt private Ansichten; vorübergehende
Providerfehler erhalten den sichtbaren Zustand.

Vollständige GitHub-CI `42519675450` erfolgreich: 200 Unit-Tests, Typen, Lint,
Übersetzungsabdeckung, vollständiger Audit, Build und 154 bisherige + 8 neue
Chromium-/WebKit-Browserfälle. Separate echte QA-Integration `42519682396`
bestanden: Route-/PostgreSQL-Prüfung mit derselben historischen UUID,
Beitragserstellung/-lesen/-bearbeiten/-entfernen, Heftzuordnung, fehlende
Adminrechte und Widerruf ohne Gast-Fallback. Zusätzlich vollständiger
`npm run test:integration` gegen laufenden Loopback-Server und Managed Auth.
Die Worlds-Sitzung der Datenbankprüfung ist synthetisch; kein produktiver
OIDC-/Migrationsnachweis. Sprachwelten-Produktion unverändert.

Die inzwischen ausdrücklich freigegebene begrenzte native Logout-Prüfung wurde
im festen QA-Zweig durchgeführt. Trotz frisch bestätigter Anbieterrolle `admin`
lieferte `/oauth2/create-client` 401 ohne JSON-Felder. Kein Client wurde angelegt;
Logout-Metadaten sind daher weiterhin nicht als nutzbar nachgewiesen. Rolle
zurück auf `user`, frische Sitzung beendet. Eine verbleibende Registrierungssitzung
wurde erkannt; nach gesonderter Freigabe wurde ausschließlich das neue synthetische
Konto über die offizielle Verwaltung gelöscht. Nachkontrolle: 0 Konto- und
0 Sitzungszeilen für diese ID. Keine internen Session-Tabellen verändert und
keine Produktions-/Origin-/Clientkonfiguration geändert. Details und Grenzen:
`docs/NATIVE-LOGOUT-QA.md`. Ein unterstützter, real geprüfter Weg zum globalen
Logout bleibt offen; keine eigene Tokenabkürzung einführen.

## Rücknahme im Slop-Testworker: echte Versions- und Dateinachweise

Die offizielle Versionsmetadaten-Bindung ist ausschließlich im Testworker
aktiv. Eingesendete Header können die ausgegebene Laufzeit-ID nicht setzen;
WebSocket-Antworten und Produktion bleiben erhalten. Der zusätzliche Ablauf
bindet den geprüften Commit und die vollständige SHA-256-Dateiliste an beide
Versionen. Kandidaten werden zuerst ohne normalen Verkehr geprüft, anschließend
kurz aktiviert und wieder zurückgestellt. Der alte Vergleich mit einem
Anbieter-Manifesthash bleibt unverändert streng.

Code `2c96971` bestand vollständige CI `42590222784`: 176 Unit-Tests ohne Skips,
beide Typprüfungen, Werkzeugtypen, PostgreSQL 17 und vollständige Chromium- und
WebKit-Spiel-/Auth-Integration. Veröffentlichung `42591477378` erfolgreich.
Aktive Ausgangsversion: `8a83dc9c-c0aa-4511-80e9-b115ae555e35`.

Im externen Lauf `42591696625` bestanden tatsächlich alle 15 Dateien beider
per Laufzeit-ID belegter Versionen bei 0 Prozent Kandidatenverkehr. Danach
wurden Kandidat und Ausgangsversion gewechselt, aber die sofortige Kontrolle
brach ab. Der Workflow ist daher nicht vollständig erfolgreich. Die unabhängige
lesende Diagnose `42592201712` bestätigt die Deploymentfolge: Kandidat
`93829760-9493-4bfb-9c7b-60fa952ba609` bei 0 Prozent, dann 100 Prozent,
anschließend Ausgangsversion wieder 100 Prozent. Live: Ausgangsversion korrekt,
noindex/no-store und erreichbar. Alle sechs QA-Quelltabellen sind nach Anzahl
und Prüfsumme identisch. Produktionskonten/-daten unverändert.

Die begrenzte Bestätigungswartezeit und sichere Diagnose sind jetzt vollständig
extern abgenommen. Code `6bf3740`, vollständige CI **42592633591** erfolgreich:
**178/178 Unit-Tests ohne Skips**, Anwendungs-/Werkzeugtypen, PostgreSQL 17 und
vollständige Chromium-/WebKit-Integration. Veröffentlichung **42593695422**
erfolgreich. Der abschließende Rücknahmelauf **42593917604** bestand vollständig:
15 Dateien beider Versionen bei null Prozent Kandidatenverkehr geprüft,
Kandidat `5f7c87d4-585a-4319-b892-e768815c24e1` bei 100 Prozent und danach
Ausgangsversion `fc844a11-1d66-40d6-b7e1-99b6981922f9` wiederhergestellt.
Beide Zustände per Management-API, Laufzeit-ID und privatem Smoke geprüft.
Die sechs Quelltabellen sind anschließend erneut nach Zahl und Prüfsumme
unverändert. Live liefert wieder die Ausgangsversion mit noindex/no-store.

Damit ist die kontrollierte Deployment-Rücknahme nachgewiesen. Dieser einzelne
Blocker ist erledigt; globale Abmeldung, Kontolöschung, weitere Eigentumsnachweise,
neue Projektprofile aus zentraler Identität und Produktionsmigration bleiben
offen. Keine Produktionsdaten oder persönlichen HF-Verbindungen geändert.

## Sprachwelten: zentrale Neuanmeldung ohne zweites Auth-Konto

Neuer Prüfcommit `3c1da8b` ergänzt Migration 028 mit anwendungseigenen
Datenprofilen. Bestehende native UUIDs, Rollen, Beitragszuordnungen und bereits
vorhandene Verknüpfungen bleiben unverändert. Neue zentral angemeldete Nutzer
benötigen keine zweite Registrierung, keinen lokalen Namen und kein lokales
Passwort. Profilname aus der validierten zentralen Sitzung; keine Zuordnung
nach Namens-/E-Mail-Gleichheit und keine Kopie nativer Auth-Zeilen.

Profil, Zuordnung und Audit entstehen atomar. Gleichzeitige Wiederholungen
hinterlassen ein Profil und einen Audit-Eintrag; Auditfehler rollen alles zurück.
Sperren und entfernte native Quellen bleiben gesperrt. Aktive bisherige
Sitzungen verhindern versehentliche Neuanlagen. POST/CSRF, Origin, Formulargröße,
Methode und enge Rücksprungliste werden serverseitig geprüft. Lokale Rollen
bleiben unverändert; neue Profile erhalten keine Administratorrechte. Die
Administration erkennt zentrale Profile ohne lokale Kopie ihrer E-Mail.

206 lokale Tests, Typen, Lint, DE/EN-Abdeckung, Audit und Build bestanden.
Die acht bestehenden Worlds-Browserfälle und vier neue Einstiegsfälle bestanden;
letztere jeweils DE/EN, Chromium/WebKit, 320/1280 px, tatsächliche Modell-/
Formularlogik in PGlite und echte HTTP-303-Rückkehr. Synthetische Sitzungen,
kein realer neuer OIDC-Nachweis. Neues natives Auth-Konto: null.
Vollständige CI **42600250409** und separate echte QA-Integration **42600259412**
für **3c1da8b** sind erfolgreich: 206 Unit-Tests, 154 bisherige + 12 Worlds-
Browserfälle, Migration 028, tatsächlicher gleichzeitiger Profilstart,
unveränderte native Metadaten, Administration, eigene Beiträge und Widerruf.
Auch das vollständige laufende native HTTP-System ist geprüft. Tests verwendeten
synthetische zentrale BFF-Sitzungen; neuer realer OIDC-Nachweis bleibt offen.
Produktionsschema und produktive Konten unverändert. Vor
Veröffentlichung bleiben tatsächliche SSO-/Migrationsabnahme und Gestaltung
der Kontozwischenseite offen; Datenprofile dürfen bei Rücknahmen nicht
entfernt oder auf den alten nativen Fremdschlüssel zurückgezwungen werden.

## Aktuelle Vorgaben – zentrale Anmeldung und bestehende Sitzungen

Der Nutzer hat ausdrücklich bestätigt: In allen vier Anwendungen führt die
Anmeldung nur noch zum Worlds Hub; zusätzliche lokale Passwörter sind kein
Bestandteil des Zielablaufs. Bestehende Konten und gültige Sitzungen sollen
möglichst ohne erneute Eingaben übernommen werden. Keine bloße Umbenennung
lokaler Formulare und keine automatische Kontenzusammenführung anhand von Namen.

Slop-Profil `Manuel` wurde nach Benennung durch den Projektbetreiber read-only
im isolierten QA-Ziel gefunden: ohne Passwort. Die aktive Slop-Worlds-Identität
wurde beim zentralen Aussteller mit bestätigter E-Mail gegengeprüft. Exakte IDs
bleiben im Prozessspeicher. Die geprüfte QA-Zuordnung ist inzwischen angewendet
(siehe Abnahme unten); die Produktion ist unverändert.
HF-Zugangsdaten liegen in einem separaten verschlüsselten Vault, nicht in der
geklonten Profil-Datenbank; sie werden nicht exportiert oder kopiert.

Implementierung und geprüfte Testbereitstellung: gezielt betreibergeprüfte, einmalige
Migrationsfreigaben für passwortlose Profile; atomare Zuordnung samt Audit und
Aktivierung vorhandener zentraler Sitzungen. Neue Username-Logins nach Migration
werden abgewiesen. Vor der Migration ausgestellte gültige lokale Sitzungen
behalten ihr ursprüngliches Ablaufdatum; Refresh verlängert sie nicht.
PGlite bestätigt Übernahme, Daten-/ID-Erhalt, aktive Sitzung, Ablauf, geänderte
Quelle, Replay, Admin-Ausschluss und Rücknahme. Slop-Build mit Typprüfungen und
162 Tests bestanden. Reale PostgreSQL-Vorschau für das exakt geprüfte Profil
bestand: einmalige Zuordnung und vollständiger Rollback, alle sechs
Quelltabellen nach Zahl und Prüfsumme identisch. Slop `7ec02df` bestand die vollständige CI `42495932891` in Chromium/WebKit
mit PostgreSQL 17 einschließlich zweier konkurrierender Betreiberübernahmen.
Deploy `42496881577` erfolgreich. Die additive Freigabetabelle wurde nur im
wiederhergestellten QA-Ziel eingerichtet; alle 13 Profile sind unverändert.
Danach wurde die vorab geprüfte Freigabe für `Manuel` einmalig angewendet.
Alle sechs Quelltabellen stimmen vor/nach dem Commit nach Zahl und Prüfsumme
überein. Der echte Browser bestätigt: direkter Link, automatische zentrale
Wiederanmeldung ohne neue Eingabe, „Spielprofil verknüpft“, danach das bestehende
Spielprofil `Manuel` im Spiel. Kein lokales Passwort und kein neues Profil
angelegt. Dies ist eine QA-Verknüpfung, keine produktive Migration.

Der Shared-Client ergänzt den direkten Linkstart über `/auth/start`; Hub
66 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Die Anmeldelink-Integration
in die anderen drei Welt-Projekte ist inzwischen geprüft; weitere Autorisierungs-
und Kontenübernahme-Arbeiten bleiben offen. Paket
`auth-v0.1.3` ist als eigenständiger Subtree-Commit
`b0e6eac7bc6fdd46317dc933a83936c16ecde816` geprüft und veröffentlicht.
`auth-v0.1.2` verweist versehentlich auf die Hub-Wurzel und wird von keinem
Projekt als Paketquelle verwendet. Die 0.1.3-Veröffentlichung verwendet wieder
den vorhandenen Subtree-Split mit geprüftem Paketinhalt.
Die ältere Slop-Ansicht `b2e1551` wurde durch die erfolgreich geprüfte und
veröffentlichte Übernahmeversion `7ec02df` ersetzt (Deploy `42496881577`).

Die zentralen Anmeldelinks sind jetzt in Sprachwelten `9d46f15`, IT-Worlds
`321fe36` (Anwendungsstand `e0202c5`) und Music-Worlds `01e95bd` implementiert und gepusht. 197/128/23 Tests
bestanden (IT zusätzlich 10 umgebungsbedingte Skips), Typen und Builds erfolgreich;
Sprachwelten zusätzlich Lint/Übersetzungsabdeckung/Audit. Chromium/WebKit
bestätigen DE/EN, 320/1280 px, direkte Links und den bisherigen Modus bei
deaktivierten Flags; IT zusätzlich Theme/Mobilmenü/beide 404. Native Provider-/
Produktionsübernahme ist damit nicht behauptet. Die Freigabeschalter bleiben aus.
GitHub-Prüfungen vollständig erfolgreich: Sprachwelten `42514779942`, separate
isolierte Datenbank-/Managed-Auth-Integration `42514846060`; Music `42514848840`
inklusive bestehender isolierter Datenbankprüfung; IT `42515340829`. Der erste
IT-Lauf erkannte den fehlenden Eintrag der neuen dynamischen Route im statischen
Linkprüfer. Ausschließlich `/auth/start` ergänzt; 40.228 interne Links und
SEO-Prüfung bestanden, erneute vollständige CI erfolgreich.

Read-only Produktionsinventar: 2 Music-, 3 Sprachwelten-, 2 IT- und 13 Slop-
Profile/Konten, darunter neun Slop-Profile ohne Passwort. Vollständige Snapshot-
Zahlen, Quellziele und Grenzen stehen in `docs/MIGRATION-INVENTORY.md`. Keine
produktiven Zuordnungen wurden geschrieben. Echte lokale Slop-Abmeldung und
automatische Wiederanmeldung ohne Eingabe mit Rückkehr zu Manuel sind zusätzlich
im Browser bestätigt. Dies ist kein globaler Logout.

Slop `35d26ad` formuliert Sitzungsablauf in DE/EN zentral statt nach einem
lokalen Benutzernamen zu fragen; Kontolink mit Tastaturfokus. Build, 162 Tests,
Chromium/WebKit einschließlich simuliertem Refreshablauf und vollständige CI
`42515091102` bestanden; Pilot-Deploy `42515687781` erfolgreich. Reine Diagnose
der modernen Versionsmetadaten ergänzt in `fc4fc60`; neun gezielte Prüfer-Tests
und separate Typprüfung bestanden. Sie gibt nur Feldnamen aus und verändert
keine Version. Die vollständige CI `42515706390` für `fc4fc60` ist ebenfalls
in Chromium und WebKit erfolgreich (163 Unit-Tests plus PostgreSQL-/Browserabläufe).
Inspektion `42515850838` erfolgreich: Auch die neuere API liefert
nur Asset-Konfiguration, keinen Manifesthash. Aktive Version nach Deploy ist
`514bc3d9-e302-49f8-a6e0-b229152d6dc8`, Deployment
`dfd89eff-6a83-4441-9ed7-4240bcad0db9`. Private Live-Smokes bestanden. Nach
dem tatsächlichen Browser-Reload bleibt Manuel angemeldet. Tatsächliche
Rücknahmen bleiben an vollständige CI gebunden und sind noch nicht ausgeführt.

Für die native globale Abmeldeprüfung liegt ein konkret begrenzter Plan in
`docs/NATIVE-LOGOUT-QA.md` vor. Vorübergehende Administratorrechte ausschließlich
für ein synthetisches QA-Konto sind beim Nutzer angefragt, noch nicht erteilt;
keine entsprechende Rollen-/Clientänderung ausgeführt.

Nächster Schritt: Deployment-Rücknahme mit expliziter Versionskennung und
Prüfung tatsächlich ausgelieferter Assets vorbereiten (Cloudflare unterstützt
eine Kandidatenversion mit 0 Prozent Verkehr und gezielten Versions-Overrides;
deren Anwendung muss anhand einer echten Versionsantwort bestätigt werden).
Die native QA-Prüfung erst nach der angefragten Rollenfreigabe ausführen.
Sprachwelten benötigt vor Aktivierung außerdem die zentrale ID-Auflösung für
Beiträge/Administration; der aktuelle Adapter deckt den Lernbereich ab. Weitere
echte Provider-/Migrationsabläufe abschließen; produktiven Cutover erst nach ihrem jeweiligen Migrations-,
Rollen-, Daten- und Rücknahmenachweis durchführen. Für Managed Auth ist weiterhin kein allgemein unterstützter
Import beliebiger Fremd-Sitzungen oder Passwort-Hashes nachgewiesen; alte
Stack-Auth-Anleitungen sind keine Belege für die eingesetzte Better-Auth-Instanz.

## Kontrollierte Deployment-Rücknahme – laufend

Slop `a4a3f7a` ergänzt einen festen Pilot-Versionsprüfer und einen manuellen
Workflow für die kontrollierte Rücknahme mit anschließender Wiederherstellung.
Acht neue Regressionstests bestehen: identische Ressourcen, sichere
Fehlerbehandlung, Wiederherstellung, unklare Schreibantwort und konkurrierende
Deployments. Kein `force`, keine produktiven Worker oder Datenbankänderungen.
Build mit beiden Typprüfungen und alle 156 Unit-Tests bestanden; der neue
Prüfer wurde zusätzlich separat typgeprüft. Die vollständige CI
`42489252839` bestand Chromium, WebKit und PostgreSQL. Die lesende
Erster Prüflauf `42489823444` scheiterte ohne Schreibaufruf; der robots-Inhalt
wird danach korrekt einmal gelesen. CI `42489938907` bestand beide Browser und
PostgreSQL. Lesende Abnahme `42490657075` für Slop `6ff0153` erfolgreich:
aktive Version `82cd43c1-82d0-4515-a83a-bb99f3acee90`, Deployment
`7d6c3681-d2ae-42c1-b6fd-2bf908af741e`. Für ASSETS fehlen Inhaltskennungen;
Name und Typ allein erlauben keine sichere Gleichheitsannahme. Die tatsächliche Versionsübung bleibt
bis zum Nachweis kompatibler Assets und Bindungen ausdrücklich offen.

## Aktueller Meilenstein – isolierter Slop-Pilot

Die persönliche Cloudflare-Anmeldung und die gesonderte Tokenfreigabe sind
erledigt. Der Token `slop-worlds-pilot deploy` hat ausschließlich Workers
Scripts Write, endet am 08.12.2026 und liegt nur in der GitHub-Umgebung
`worlds-pilot` von Slop Urself. Die Umgebung erlaubt ausschließlich
`feature/worlds-hub-sso`. Datenbankverbindung und neuer Cookie-Schlüssel
sind dort ebenfalls als Secrets abgelegt. Der Hub-Token wird nicht verwendet.

Slop-Sicherung `br-empty-mouse-b1uodoxw` bei LSN `0/3A99470` und
Wiederherstellung `br-sparkling-firefly-b1pssf1o` sind geprüft. Alle sechs
Bestandstabellen stimmen nach Zahl und Prüfsumme mit der Quelle überein.
Die 13 Profile blieben auch nach Schemaeinrichtung und zurückgerolltem
Verknüpfungs-/Widerrufstest erhalten. Keine produktiven Konten migriert.

Der öffentliche Pilot-Client ist beim bestehenden zentralen Anbieter mit
genau einem Callback und einer Ressource registriert. Der Hub ergänzt
dieselbe Konfiguration für `slopurself-worlds-pilot.maki26.workers.dev`.
Die HF-Pflichtinformation bleibt auch für diesen Client sichtbar.
64 Hub-Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden.

Slop-Commit `290f36a` konfiguriert ausschließlich den wiederhergestellten
Host und simulierte Videos. Die vollständige CI `42464544452` bestand
Chromium, WebKit und PostgreSQL. Deploy `42465065850` legte den Worker und
seine Secrets an. Der sofortige Smoke traf noch die Verteilung der Secrets
und erhielt 503; nachfolgend antwortete die Seite korrekt mit 200.
`5a1b945` ergänzt dafür eine begrenzte Warteprüfung.

Der echte native Formularstart offenbarte `Origin: null` durch die bisherige
`no-referrer`-Policy. Slop `ae37253` verwendet auf der Pilot-Kontoseite
`same-origin`; die strenge Origin-Prüfung bleibt erhalten. Ein neuer
Browser-Regressionstest reproduzierte den Fehler und besteht nach der
Korrektur in Chromium und WebKit bei 320 px. 149 Tests und Build bestanden.
CI `42465438360` bestand für den endgültigen Commit beide Browser samt
neuem Formular-Regressionstest und die PostgreSQL-/HF-/Logout-Integrationen.
Deploy `42465941358` ist erfolgreich. Der Live-Smoke bestätigt Root 200,
private Header, gesperrte Sitemap, anonyme API 401, strikten Origin-Schutz,
exakten Pilot-Client, PKCE, `max_age=300` und englische Hub-Anmeldung
einschließlich HF-Hinweis. Der echte native Browserweg führt jetzt ebenfalls
bis zum zentralen Formular für Slop Urself Pilot.
Der Nutzer hat Anmeldung und Freigabe inzwischen abgeschlossen. Der echte
Callback kehrte nach `/auth/worlds` zurück; die QA-Datenbank bestätigt eine
aktive Worlds-Sitzung beim zentralen Aussteller, null Profilzuordnungen und
weiterhin 13 Spielprofile. Der Nutzer meldete die rohe HTML-Kontoseite.
Slop `3399961` / `b2e1551` lädt die vorhandene Gestaltung, trennt Login- und
Verknüpfungsstatus und zeigt Voraussetzungen statt eines nicht nutzbaren
Passwortformulars. DE/EN-Kataloge, Sprachschalter ohne Formularverlust und
verständliche Kennzeichnung als getrennte Testversion sind ergänzt.
Build, beide Typprüfungen und 159 Unit-Tests bestanden; Chromium und WebKit
lokal bei 320 px und Desktop erfolgreich. CI `42491050349` läuft vor dem
Deployment. Der lokale Eigentumsnachweis ist weiterhin offen; kein Bestandskonto
wurde verknüpft.

Zusätzlich real geprüft: Aus dem anfangs abgemeldeten Hub führte die normale
Anmeldeschaltfläche mit der aktiven zentralen Sitzung automatisch zu
„Hallo, Manuel.“. Keine erneute Passwort-/Codeeingabe oder neue Freigabe war
nötig. Damit ist SSO für Hub und Slop-Testclient im Browser nachgewiesen;
alle vier produktiven Anwendungen und projektübergreifender Logout bleiben offen.
Migrationsnachweise bleiben bis zur separaten Pilotaktivierung deaktiviert.

Die visuelle Abnahme fand abgeschnittene Schrittbeschriftungen und doppelte
Innenabstände an den Welt-Labels. Die Stilregeln beschränken sich jetzt auf
die Zahlenkreise beziehungsweise die äußeren Labels und formatieren nicht
mehr die eingebetteten Übersetzungsspannen. 64 Tests, Typprüfung, Lint,
Build und Artefaktprüfung bestanden. Chromium und WebKit bestätigten DE/EN
bei 320 px und Desktop mit lesbaren Schritten, korrekten Labelabständen
und ohne horizontalen Überlauf. Die aktive Sprache wurde mitgeprüft.
Die Gestaltung ist seit `0183b63` veröffentlicht; der Live-Smoke ist erfolgreich.

## Ziel und Grenzen
Eigenständiger Hub mit vier direkten Projektlinks und schrittweisem echtem OIDC-SSO. Anwendungen, Repositories, Datenbanken und Berechtigungen bleiben getrennt. Adventskalender ist vollständig ausgeschlossen. Keine E-Mail-basierte Kontozusammenführung, keine Passwortübernahme; Slops persönliche HF-Anbindung, Kontingente, Jobs und Moderation bleiben verpflichtend und unverändert.

## Produktion, Repository und Kosten
- Produktiv unter https://worlds-hub.maki26.workers.dev/. Das Repository https://github.com/manuelk2607/Worlds-Hub ist am 05.11.2026 öffentlich lesbar. Die öffentliche Lesbarkeit wurde ohne Anmeldedaten geprüft.
- Worker worlds-hub, Konto ec3c070d8e4f88d2fc533d7d797f2daa, Namespace maki26.workers.dev. Private alte Sites-Vorschau bleibt Zusatzvorschau.
- Aktueller geprüfter Deploy: Commit `504ec19`, Cloudflare-Version `f6fee3b1-d52c-490d-86cb-55116d314cc2`. 65 Tests, Typprüfung, Lint, Build, Audit und zweisprachiger Live-Smoke bestanden. [GitHub Actions](https://github.com/manuelk2607/Worlds-Hub/actions/runs/42467739726)
- GitHub Actions ausschließlich manuell, gepinnte Actions, contents:read, 10-Minuten-Limit; Deploy standardmäßig aus. Vor erstem Lauf GitHub Free mit 0.01 USD / 12.00 USD inkludiertem Compute und 0 / 0.5 GB Storage geprüft. Kurze Läufe innerhalb vorhandener kostenloser Kontingente; keine bezahlten Pläne, Domains oder Services aktiviert. Neon-Organisation Free. Limits/Kostenfallen: docs/COSTS.md.
- Eigener, ausdrücklich genehmigter Token worlds-hub deploy: ausschließlich Account Workers Scripts:Edit, Ablauf 2027-02-02; kontoweite Restreichweite vor Freigabe erklärt. Nur verschlüsseltes Repository-Secret CLOUDFLARE_API_TOKEN. Kein Token eines anderen Projekts, keine Secrets in Git/Dateien/Logs. Lokaler Wrangler-Login abgelaufen, Actions-Deployment funktioniert.

## Erreichte Meilensteine
- P0: Bestands-Repositories Sprachwelten, IT-Worlds und Slop read-only einschließlich Auth/Neon/IDs/Rollen/HF geprüft. Kein produktives Auth-System verändert.
- P0/P3: Responsive Landingpage, SVG-Illustrationen, Dark Mode, Filter, FAQ, vier öffentliche Detailseiten und direkte Projektlinks. Music-Worlds ist inzwischen als frühe Version unter https://music-worlds.maki26.workers.dev/ bestätigt (200); zugängliches Repository beim letzten Checkout noch leer.
- P1: Wiederverwendbarer Code/PKCE-Client: State/Nonce/Browserbindung, Signatur/Issuer/Audience/EdDSA/Userinfo/Verifikation, einmalige Transaktionen, widerrufbare opaque Host-only-App-Sessions, CSRF/Rotation/Replay, lokaler und signierter Backchannel-Logout.
- P1: Neue zentrale Managed-Better-Auth-Pilotinstanz Worlds Hub Identity: Projekt snowy-frost-91455200, Branch br-lingering-bread-bayuzs7v, Datenbank worlds_identity. Exakte Auth-URL in docs/IDENTITY-PILOT.md. Nach gesonderter ausdrücklicher Nutzerfreigabe OTP-E-Mail-Pflicht, Versand bei Registrierung/Anmeldung, Hub-Origin sowie OAuth-Provider und fünf getrennte öffentliche PKCE-Clients mit Consent/exakten Redirects eingerichtet. Registry: docs/identity-clients.json.
- P1: Offizieller @neon/auth/server 0.8.2 BFF mit Login/Signup/OTP/Recovery/Namensverwaltung/Consent. Endpunkt-/Feld-/Redirect-Allowlist, 12-KiB-Bodylimit, Origin und browsergebundener CSRF, Tokenfilter, atomare IP-gehashte Rate-Buckets. OAuth-Fortsetzung 60/10min je IP, Passwortanmeldung 12/10min, weitere Limits im Code.
- P1: Neue kostenlose EU-D1 worlds-hub-auth (e9da655e-ef44-457b-8b85-d1d6268456e4), nur am Hub. Fünf Tabellen einschließlich der additiven, nach `(issuer, subject)` isolierten `user_preferences` und fünf Indizes angelegt/verifiziert; keine Projektinhalte/Passwörter/HF-Tokens. Stundenweiser Cleanup auf 500 Zeilen pro Auth-Tabelle begrenzt. Cookie-Signaturschlüssel ausschließlich per freigegebenem CI-Schritt direkt in Cloudflare initialisiert, Wert nie ausgegeben oder lokal gespeichert.
- **Echter Hub-Pilot bestanden:** Nutzer bestätigt Registrierung und E-Mail-Code. Aggregierte Neon-Abfrage: ein verifiziertes Konto. Safari-Abnahme: vorhandene zentrale Sitzung -> persönliche OAuth-Freigabe -> echter Code-/Token-/Signatur-/Userinfo-Ablauf -> /konto mit „Hallo, Manuel.“ und eigener gültiger Hub-Sitzung. Keine Benutzer-/Tokenwerte für die Datenbankprüfung abgerufen.
- P2-Vorarbeit: Dual-Proof-Linking-Vertrag, frischer signierter auth_time, historische ID-Mappings und additive Schema-Vorlage. Konkrete Integrations-/Test-/Rollbackanleitungen je Repository in docs/INTEGRATION.md. Noch keine Bestandskonten migriert oder verknüpft.
- P3: Titel, Descriptions, Canonicals, OG/JSON-LD, robots.txt und Sitemap produktiv geprüft. Zehn öffentliche DE/EN-Seiten mit gegenseitigen `hreflang`-Verweisen und `x-default` indexierbar; Konto/Auth/Identity/API noindex/no-store. HTTPS 200, HTTP->HTTPS 308, keine pauschalen Alt-URL-Redirects. Search-Console-HTML-Verifizierung vorbereitet.

## Vorheriges Arbeitspaket — SSO und Kontogestaltung
Der Nutzer-Screenshot zeigte die aktive zentrale Sitzung vor dem bislang manuellen Weiter-Schritt. Der echte Callback wurde anschließend mit persönlicher Freigabe erfolgreich nachgewiesen. Automatische Fortsetzung bestätigter Sitzungen und kompaktere Konto-/Consent-Oberfläche umgesetzt: zweispaltige Desktopansicht, mobile Karte, eindeutige Hauptaktion, keine Login-/Registrierungsbuttons bei aktiver Sitzung. Lokal Desktop/Mobil 390px, Theme und Formularwechsel ohne horizontalen Überlauf geprüft. UI erfolgreich deployt und live mit sichtbaren Formularen sowie fehlerfreier Browserkonsole geprüft; neue Vorschau outputs/worlds-hub-identity-refined.jpg. Automatische Wiederanmeldung mit bestehender Sitzung noch real zu prüfen; Safari wird aktuell für andere Aufgaben genutzt.

## Offen / Abnahmegrenzen
- Kein bestehendes Welt-Projekt produktiv per SSO angebunden. IT-Worlds-Datenwiederherstellung und additive Mapping-/RLS-Transaktionsprüfung im isolierten Development-Zweig bestanden; echter OIDC-Browserpilot, parallele Bestätigung und vollständiger Deployment-Rollback bleiben erforderlich.
- Neon bestätigt die Schleife bei `prompt=login` und `max_age=0`. Der separate reale QA-Zweig hat inzwischen `max_age=300` mit signiertem `auth_time` bestätigt. Für einen älteren Login wurde mit einem kürzeren positiven Zeitfenster die erneute Anmeldung bis zum verifizierten Token geprüft. Der Shared-Client verwendet dafür 300 Sekunden. Die Freigabe für reale Projektverknüpfungen wartet auf den vollständigen Browserpilot.
- Recovery, Projekt-übergreifender Logout, zweite echte Relying Party, Rollen/Mapping und HF-Gates in integrierten Apps noch produktiv zu prüfen. Hub-Logout und zentrale SDK-Abmeldung sind getrennt und werden so erklärt.
- Eigene produktionsgeeignete SMTP-Konfiguration nicht vorhanden. Pilot nutzt den kostenlosen Neon-Maildienst; OTP real bestätigt. Keine bezahlte SMTP-/Domainbestellung.
- Search-Console-Property/Token fehlt; keine Google-Indexierung garantiert. Bestehende Properties/Canonicals unangetastet.

## Nächster konkreter Schritt
Die zentrale Kontoseite bietet Passwortwechsel und einen Export der eigenen
Identitätsdaten auf Deutsch und Englisch. Beide Aktionen prüfen die bestätigte
Provider-Sitzung ohne Sitzungscache. Der Passwortwechsel reicht nur aktuelles
und neues Passwort an Neon Auth weiter und erzwingt den Widerruf anderer
zentraler Sitzungen. Nach Erfolg widerruft der Hub seine Sitzungen derselben
Identität. Der Export enthält das zentrale Profil und die gespeicherte
Hub-Sprache. Fremde Profile, Sitzungstokens und Projektdaten sind ausgeschlossen.
61 Tests und Browserprüfung in Chromium und WebKit bei 320 px bestanden.
Die Browserprüfung verwendete synthetische Provider-Antworten.
Produktiv bestätigt sind die zweisprachige Kontoseite, private Antworten und
die Abweisung anonymer Anfragen mit und ohne gültigen CSRF-Nachweis.
Kontolöschung, produktive Migrationsnachweise und projektübergreifender
Sitzungswiderruf bleiben offen.

## Migrationsnachweise im isolierten Pilot

Der Hub prüft kurzlebige, mit dem fest hinterlegten Projektschlüssel signierte
Nachweise. Er speichert den letzten bestätigten Stand pro Projekt und
zentraler Identität. Wiederholungen sind idempotent. Verspätete Meldungen
können einen neueren Widerruf nicht überschreiben. Eine andere lokale
Referenz erfordert eine manuelle Konfliktprüfung. Kontoseite und Export
zeigen ausschließlich die Zustände der angemeldeten Identität.

Slop verwendet das vorhandene transaktionale Audit als Versandwarteschlange.
Eine Rücknahme protokolliert den Widerruf und entfernt die betroffenen
Worlds-Sitzungen in derselben Transaktion. Bis zu zehn Nachweise werden pro
stündlichem Lauf gesendet. Temporäre Fehler bleiben zur Wiederholung offen,
Zuordnungskonflikte werden zur Prüfung markiert.

63 Hub-Tests sowie 149 Slop-Tests, Typprüfungen und Builds bestanden.
Der lokale Test vom 07.11.2026 verband die echte Slop-Verknüpfungsroute
in PostgreSQL 17 mit dem Hub in workerd und einer lokalen D1.
Geprüft wurden parallele Verknüpfung, verlorene Empfangsbestätigung,
erneute Zustellung, private Hub-Anzeige, Rücknahme, Sitzungswiderruf
und der Erhalt derselben lokalen Profil-ID. Die Authentifizierung
verwendete Testkonten. Die bestehenden Node-/Socket.IO-/HF- und
workerd-Integrationen bestanden ebenfalls.

Das Paket ist standardmäßig deaktiviert. Die additive D1-Migration 0004,
Projektschlüssel und das separate Pilotziel sind vor der Aktivierung
einzurichten. Slop sperrt die produktive Hub-Origin für seine
Pilotnachweise. Am 07.11.2026 ist die Cloudflare-CLI weiterhin abgemeldet.
Der reale zentrale Eigentumsnachweis und die produktive Migration bleiben
offen. Vertrag und Einrichtung stehen in `docs/MIGRATION-RECEIPTS.md`
und im Slop-Dokument `docs/WORLDS-PILOT.md`.

## Reale Prüfung des zentralen Anmeldenachweises am 07.11.2026

Der neue Neon-QA-Zweig `br-jolly-leaf-ba8vt1pe` im bestehenden Free-Projekt
Worlds Hub Identity enthält einen eigenen öffentlichen QA-Client. Zwei neue
synthetische Konten wurden ausschließlich in diesem Zweig erstellt. Nur dort
wurden der E-Mail-Versand und die Verifikationspflicht für die API-Prüfung
abgeschaltet. Die zentrale Pilotkonfiguration behält ihre Verifikationspflicht.
Der Zweig übernimmt die vom Free-Konto vorgegebenen Compute-Einstellungen.

Der echte Anbieter bestätigte PKCE, Consent, Codeaustausch und die
Ed25519-Signatur einschließlich Aussteller, Client, Nonce und frischem
`auth_time` für `max_age=300`. Ein zweiter Durchlauf mit `max_age=10`
und gealterter Sitzung verlangte erneut die Zugangsdaten und lieferte
anschließend den erwarteten frischen Nachweis.

Der gemeinsame Client fordert nun einen maximal fünf Minuten alten Login.
Die Hub-Identitätsseite zeigt bei älteren oder ungültigen Zeitstempeln das
Anmeldeformular. Aktuelle Sitzungen werden automatisch fortgesetzt.
Chromium und WebKit bestätigten beide Fälle, DE/EN, Formularzustand und
den unveränderten signierten Query bei 320 px. Die Browserantworten waren
synthetisch. Der echte Anbieter wurde separat über seine nativen APIs geprüft.

Der native `delete-user`-Endpunkt lieferte mit beiden angemeldeten QA-Konten
HTTP 404. Eine funktionierende Selbstlöschung ist damit weiterhin offen.
Im QA-Zweig ist `revoke_sessions_on_password_reset=true` gesetzt.
Die ursprüngliche zentrale Pilotkonfiguration hatte dafür noch `false`;
nach bestandener QA-Abnahme wurde ausschließlich diese Option auf `true` gesetzt.
Echter Reset und Widerruf sind inzwischen im QA-Zweig einschließlich Browser/BFF
geprüft (Abnahme oben). Die Sicherheitsoption ist im zentralen Pilot übernommen;
projektübergreifender Widerruf ist dadurch noch nicht nachgewiesen.
Der QA-Zweig und die Testkonten bleiben für diese Folgeprüfung erhalten.
Die erneute Prüfung der ursprünglichen Pilotkonfiguration erfolgt vor ihrer
nächsten Änderung. [Anbietergrenzen](https://neon.com/docs/auth/guides/plugins/oauth-provider)

Ergänzende echte QA-Prüfung am 08.11.: Ein weiteres neues synthetisches
Konto bestätigte den nativen Passwortwechsel. Falsches aktuelles Passwort
wird abgewiesen; der erfolgreiche Wechsel erhält dieselbe Identität,
widerruft die zweite Sitzung und lässt nur das neue Passwort zu.
Anschließend wurden alle Sitzungen dieses Testkontos über den nativen
Anbieter-Endpunkt widerrufen und ohne Cookie-Cache als ungültig geprüft.
Keine persönlichen Zugangsdaten oder bestehenden Konten wurden geändert.
Die separate E-Mail-Recovery-Abnahme wurde anschließend wie oben dokumentiert
im isolierten QA-Zweig abgeschlossen.

`auth-v0.1.1` ist unter der Paketrevision
`386bd19de441b8ecf9453ba5d592a3b5b40843dc` veröffentlicht.
Alle vier Featurebranches übernehmen diesen OIDC-Client. IT `3032865`
bestand 127 Tests bei zehn umgebungsbedingten Auslassungen, Typprüfung
und den Build mit 534 Seiten. Music `42e192a` bestand 22 Tests,
Typprüfung, Lint und Worker-Trockenlauf. Slop `56ff0dd` bestand
149 Tests, Build und die workerd-HF-/Logout-Prüfung.
Sprachwelten `7325f44` bestand 195 Tests, Typprüfung, Lint,
Übersetzungsabdeckung, Build und vollständigen Dependency-Audit.
Die Featurebranches sind gepusht. Ihre vollständige reale
Projektabnahme und Aktivierung stehen aus.

Nächster Schritt ist der separate Slop-Worker mit isolierter Datenbank,
exaktem Pilot-Client und vollständigem Browserdurchlauf einschließlich
Migration und Rücknahme. Für dessen Deployment ist eine gesonderte
Cloudflare-Freigabe angefragt. Die vorhandene Deploymentfreigabe und
der gespeicherte Token gelten ausschließlich für den Hub.

Slop Urself `6a1ebc3` auf `feature/worlds-hub-sso` enthält private, standardmäßig
deaktivierte OIDC-Pilotrouten für Cloudflare und Node sowie die transaktionale
Verknüpfung geschützter Profile. Der lokale Passwortnachweis ist an die aktive
UUID und Passwortversion gebunden. Die Datenbank prüft beim Schreiben nochmals
die zentrale Sitzung und das frische signierte `auth_time`. Profile ohne
Passwort und das Admin-Konto bleiben für die Pilotverknüpfung gesperrt. Der
signierte PKCE-Testanbieter, parallele Bestätigung, Revocation, Replay, lokaler
Node-Start, Cloudflare-Trockenlauf und workerd-HF-Test bestanden. 147 Tests
grün. Der bestehende Audit hat dieselben sechs Befunde wie die Basis.
Die produktive Origin und ihr Datenbankendpunkt sind im Pilot gesperrt.
Slop `838d2d4` bindet die bestätigte lokale ID an HTTP und WebSocket. Die
Spielersitzung verfällt bei Logout oder Änderung der lokalen Passwortversion.
Der workerd-Test öffnet mit Worlds einen echten lokalen WebSocket, verlangt
für die Raumerstellung die persönliche HF-Verbindung und sperrt die bereits
offene Verbindung nach Logout auch nach einem versuchten Wechsel zu einem
Legacy-Spieltoken. PostgreSQL-Tests bestätigen getrennte HF-Anbindung,
Fremdkontoschutz, gezielten signierten Backchannel-Logout und den verweigerten
HF-Codeaustausch nach Sitzungswiderruf. 147 Unit-Tests, Build,
HF-/Worlds-Laufzeittests und Worker-Trockenlauf bestanden. Der zugehörige
Slop-CI-Lauf `42043378970` ist für Chromium und WebKit grün.

Slop `f7bad9d` bereitet den separaten Worker `slopurself-worlds-pilot` vor.
Er akzeptiert nur das explizit konfigurierte isolierte Datenbankziel und
simulierte Videos. Pilotseiten und Assets tragen noindex. Die stündliche
Bereinigung entfernt bis zu 250 abgelaufene Zeilen je Anmeldetabelle.
Der echte lokale PostgreSQL-17-Test prüfte Cleanup, Node-Login über
Proxy-Header, den HF-Zugangsschutz in Socket.IO und den Widerruf nach
Logout. 148 Unit-Tests, Build, beide workerd-Integrationen und Trockenlauf
der Pilotkonfiguration bestanden. Nächster Schritt ist das separate
Testziel mit exaktem Pilot-Client und die Browserabnahme am echten Anbieter.
Die erneute Wrangler-Prüfung meldet weiterhin abgelaufenen lokalen Login.

Sprachwelten `9fa19b6` ergänzt Mapping, Proofs, Audit und private OIDC-Sitzungen
auf `feature/worlds-hub-sso`. Migration 027 lief im kurzlebigen, separaten Neon-QA-Zweig.
Ein echtes synthetisches Managed-Auth-Konto behielt UUID und privates Testheft.
Die gemeinsamen Postgres-Adapter bestanden konkurrierenden Proof-/State-Verbrauch,
Replay-Schutz, Ausstellertrennung und atomisches Audit. Das Prüfszenario verwendete
synthetische OIDC-Nachweise. Lern-/Heft-/Spiel-/Redaktions-/Managed-Auth-Integration
und 193 Unit-Tests bestanden. `a5294a4` behebt den beim Branch-CI entdeckten
`minimatch`-Auditbefund. Die erneute CI ist grün, inklusive 154 Browserfällen
auf Desktop und Mobil (Lauf `42007280919`).

Sprachwelten `2ef8b15` lädt das gemeinsame Auth-Modul über das separat
versionierte Paket `auth-v0.1.0`. Die Quellrevision ist
`5274e2524883fd215f248643c41b9f1c18058871`, mit Integritätsprüfung in der
Lockdatei. OIDC-Routen und Lernzugriff sind als Pilot implementiert.
Gültige Zuordnungen verwenden die lokale UUID für private Vokabelhefte und
Lernfortschritt. Eine vorhandene Managed-Anmeldung hat Vorrang.
Profilverwaltung, eigene Beiträge, KI und Administration erfordern im
Pilot weiterhin die Managed-Anmeldung. 195 Tests, sauberer npm-Install,
Typprüfung, Lint, Übersetzungsabdeckung, Build und Audit bestanden.
Die lokale Laufzeit lieferte 404/noindex/no-store für deaktivierte
Auth-Routen und 200 für die englische Lernseite. Lokale Tests prüften die
bestehende Heft-ID, fremden Aussteller, Sperre und Logout. Die aktive
Verknüpfung mit realen Nutzerkonten wartet auf den nachgewiesenen
Eigentumsnachweis beider Konten und die echte Pilotabnahme.
Die CI des Featurebranches ist erfolgreich. [GitHub Actions](https://github.com/manuelk2607/Sprachwelten/actions/runs/42046491620)

QA-Zugriff: Eine CLI-Auswertung gab das vom leeren QA-Template geerbte Passwort
des Testbranches aus. Das Testbranch-Passwort ist rotiert. Die Rotation am
QA-Template steht bis zur Nutzerfreigabe aus. Das QA-Projekt ist separat von
Sprachwelten-Produktion, IT-Worlds und Worlds Hub.

Music-Worlds `3904619` übernimmt bestehende Gastprofile nach Vorschau und ausdrücklicher Bestätigung. Der einmalige Nachweis bindet die aktive Gastsitzung an eine frische zentrale Anmeldung. Die Zuordnung erhält die bestehende UUID samt Punkten und Sprache. Migration 006 lief ausschließlich auf `qa-initial`. Isolierte Neon-Abnahme mit signiertem OIDC-Fixture prüfte CSRF, Ablauf, Gastwechsel, parallele Bestätigung, Rückfall bei deaktiviertem SSO und lokalen Logout. 22 Tests, Typprüfung, Lint, Build und DE/EN-Browserdialog mit Testantworten bestanden. Die Freigabe setzt den echten Managed-Reauth-Test voraus. Die Cloudflare-CLI meldet weiter eine abgelaufene Anmeldung.

Music-Worlds `00018df` auf `feature/worlds-hub-sso` integriert das gemeinsame OIDC-Paket, eigene widerrufbare Postgres-Sitzungen und explizite Erstellung eines Musikprofils mit lokaler UUID. Issuer und Subject bilden die Zuordnung. Bestehende Gastprofile behalten ihre IDs. Migration 005 nur auf `qa-initial`. Signierter Testanbieter mit echtem Postgres bestätigt PKCE, CSRF, einmalige parallele Profilerstellung, getrennte Gastidentität und Logout. 73 bestehende Integrationsprüfungen, 22 Tests, Typprüfung, Lint, Build und DE/EN-Browseransicht mit Testzustand bestanden. Gastprofilübernahme und reale Providerabnahme bleiben offen. Flag standardmäßig aus. Cloudflare-Anmeldung für die IT-Pilotbereitstellung weiterhin abgelaufen.

IT `74ef8a1` enthält die geschützte zweistufige Verknüpfungsroute und die DE/EN-Kontokarte. Beide Sitzungen werden bei Prüfung und Bestätigung gelesen. Die Route ist an Origin, CSRF und das vorgemerkte Kontopaar gebunden und verlangt zwei Freigabeschalter nach realer Managed-Reauth-Abnahme. Der Callback-Pilot hält sie geschlossen. Migration 006 nur isoliert angewendet. Neon-Integration mit simulierten Providerantworten, Kontoaustausch, CSRF, einmaliger Bestätigung, Rate-Limit und Proof-Cleanup erfolgreich. 127 IT-Tests bestanden, 10 übersprungen. Typprüfung und Build erfolgreich. Deutscher Browserdurchlauf mit Testkonten erfolgreich, Englisch im Build geprüft. Mobilprüfung wegen Browserwerkzeug-Timeout offen. Cloudflare-CLI meldet weiterhin abgelaufene Anmeldung.

Kontoverknüpfung `049279b` / IT `582e14e`: Proof-Frist endet fünf Minuten nach dem älteren der beiden Nachweise. IT-Adapter setzt den RLS-Kontext bei jeder Operation anhand aktiver passender zentraler Sitzung, übereinstimmendem `auth_time` und verfügbarem lokalem Konto. Isolierter Neon-Test bestätigt Ablauf, Fremdsitzung, Widerruf, Sperre, einmalige parallele Bestätigung und Konflikt-Rollback. Nach dem Test null synthetische Links, Proofs, Audits und Sitzungen. Hub 59 Tests sowie Typprüfung/Lint/Build bestanden. IT 127 Tests bestanden, 10 übersprungen, Typprüfung und Build erfolgreich. Die Verknüpfungsroute benötigt den noch offenen echten Reauth-Nachweis beider Konten.

IT-Pilot-Routentest `653c114` bestätigt OIDC mit signiertem Testanbieter und echtem isoliertem Neon: S256, exakter Client/Resource/Callback, einmaliger Code-Tausch bei zwei parallelen Callbacks, hostgebundene Sitzung, gesperrter Fortschrittszugriff ohne Zuordnung und CSRF-geschützter Logout mit serverseitigem Widerruf. Testdaten anschließend vollständig entfernt. 127 Tests bestanden, 10 umgebungsbedingt übersprungen, 290 Dateien typgeprüft und 534 Seiten gebaut. Die erneute Prüfung der Cloudflare-CLI meldet weiterhin eine abgelaufene Anmeldung. Der echte Managed-Neon-Browserablauf setzt die Pilotbereitstellung voraus.

IT-Worlds-Adapter als `2532090` im Pilotbranch gepusht: OIDC-Routen, eigener Postgres-Sessionstore aus gemeinsamer Quelle `80db3d7`, gemeinsame Identitätsauflösung für Fortschritt/Schreibtrainer und DE/EN-Kontokarte. Featureflag standardmäßig aus. Migration 004 ausschließlich im isolierten Ziel angewendet (SHA-256 `4691075d8f6aee0e8ec9188f640d9966628b7a9ea748c388095695e52fce77d9`). Reale isolierte Sessionprüfung einschließlich parallelem einmaligem Transaktions-/Replay-Verbrauch, Mapping, lokaler Sperre, Sperrablauf und issuergebundenem Widerruf bestanden. IT: 135 Tests, 125 bestanden/10 umgebungsbedingt übersprungen; Typprüfung 285 Dateien ohne Fehler/Warnungen und Build 534 Seiten erfolgreich. Hub-Check mit 58 Tests erfolgreich. Visuelle lokale DE/EN-/390px-/Theme-/Navigations-/404-Abnahme mit simulierten Zuständen bestanden; Screenshot `outputs/it-worlds-sso-mobile.png`. Dies ist kein echter Provider-/Browser-SSO-Nachweis. Nicht produktiv aktiviert.

IT-Pilot-Härtung als `74cdd24` gepusht: Migration 005 nur im isolierten Neon-Zweig angewendet und als eingeschränkte Rolle real geprüft (parallele atomare IP-/Gesamtbudgets, 429/Retry-After, kein Roh-IP-Speicher, höchstens 2.000 abgelaufene Zeilen pro Tabelle, gültige Daten erhalten). SHA-256 `b31b2f2332531788389528e0fbd04ae3fe109d6f4dd746e185ef3fc58a363686`; Auth-/Rate-Fixtures entfernt; Produktion ohne Rate-Tabelle und mit 14 Fortschrittszeilen. Separater, standardmäßig deaktivierter Worker `it-worlds-sso-pilot` mit DB-/Origin-Sperre, deaktiviertem Legacy-Proxy, noindex und stündlichem Cleanup vorbereitet. IT: 137 Tests (127 bestanden, 10 umgebungsbedingt übersprungen), Typprüfung 289 Dateien, 534 Seiten gebaut, Worker-Trockenlauf mit 1.263 Assets erfolgreich. Kein Deploy und keine produktive Konfigurationsänderung.

Als Nächstes Cloudflare-Anmeldung erneuern: lokal auch beim erneuten Check abgelaufen, im IT-Repository kein Deployment-Secret, Worlds-Hub-Token ausschließlich für Hub. Dann isoliertes Neon-Ziel mit Ablauf prüfen, Pilot-Worker konfigurieren, exakten IT-Pilot-Callback beim IdP und in der Hub-Consent-Registry erlauben und echten OIDC-Callback im Browser abnehmen. Frische Reauth, dualen Eigentumsnachweis, zwei Konten und Rollback vor produktiver Aktivierung nachweisen; bestehender Better-Auth-Auditbefund und Safari-Wiederanmeldung weiter offen.

Mapping-Store: Proof-Verbrauch, eindeutiges historisches Mapping und Audit in einer Postgres-Anweisung; Konflikte überschreiben nichts, Audit-/FK-Fehler rollen alles zurück. Tests behalten IDs/Rollen und prüfen Parameterisierung. PGlite ist ausschließlich Dev-Abhängigkeit; echte Neon-Parallelität und RLS bleiben Pilotpflicht. Music-Worlds hat inzwischen einen Repository-HEAD (52b78fd); aktualisierte Quelltextprüfung läuft.

## IT-Worlds-Pilot: Wiederherstellung und Mapping geprüft (04.11.2026)
- IT-Worlds-Commit `d36f49b` auf `feature/worlds-hub-sso-pilot` gepusht. Neue Migration `003_worlds_identity_links.sql` und echte Neon-Prüfung `tests/live-sso-schema.ts`; ausführlicher Nachweis im IT-Repository unter `docs/WORLDS-SSO-PILOT.md`.
- Sicherung `br-calm-hill-bagafc1b` bei LSN `0/279A488` als Development-Zweig `br-little-base-baqt6cy6` / `development-worlds-hub-sso-20261104` wiederhergestellt. Endpoint `ep-falling-fog-bad7v2ou`, 0.25 CU, Free-Konto erneut bestätigt. Ablauf `2026-11-05T23:00:00Z`, Suspend-Standard erhalten. Keine Zugangsdaten gespeichert/ausgegeben.
- 14 bestehende Fortschritte vorher/nachher mit Produktion identisch (aggregierte Prüfsumme `493a65672dba70fa8a09f4e431604285`); Schreibtrainertabellen leer. Bestehendes ENABLE/FORCE RLS erhalten. Migration nur im isolierten Ziel angewendet, SHA-256 `a99dca606c5b977c81e0ffca822b7897ada0d533f51eea1f21f0065bf7671173`. Produktion weiterhin ohne Mapping-Tabelle.
- Echte eingeschränkte Runtime-Verbindung ohne Superuser/BYPASSRLS: atomare Zuordnung/Audit/Proof-Verbrauch, historische UUID/Rolle, getrennte Aussteller/Konten/Sitzungen, anonymer Zugriff, gesperrtes Überschreiben und Proof-Rollback bei Konflikt bestanden. Mapping-Testtransaktion zurückgerollt; ausschließlich synthetische Testkonten/-fortschritte danach entfernt, bestehende Daten unverändert.
- IT-Prüfung: 123 Tests bestanden, 10 umgebungsbedingt übersprungen, Astro-Check 275 Dateien ohne Fehler/Warnungen, Build 534 Seiten. Keine sichtbare UI geändert. Bestehender Lockfile-Audit: eine kritische und elf niedrige transitive Meldungen. Kritischer Better-Auth-Befund betrifft laut Primärquelle Magic-Link-/Social-OAuth-Konfiguration; IT betreibt einen Managed-Proxy, keinen eigenen Server mit diesen Plugins. Tatsächliche Managed-Konfiguration und kompatibles Update vor Aktivierung prüfen. Noch keine Aussage über erfolgreiche Browser-SSO-/Parallelitäts-/Deployment-Rollbackabnahme.

## Abgeschlossenes Arbeitspaket: vollständiges DE/EN (Nutzerauftrag 04.11.2026)
- Zentrales i18n-System mit getrennten, deckungsgleichen DE-/EN-Katalogen (je 267 Schlüssel). SSR, Browser, Navigation, öffentliche Seiten, Konto, vollständige Identity-/Consent-/Recovery-Oberfläche, Validierung, sichere Provider-Fehler und Statusmeldungen verwenden dieselben Übersetzungsschlüssel.
- Gut erreichbarer DE/EN-Schalter auf Desktop und Mobil. Wechsel erfolgt ohne Neuladen; Filter, Formularmodus und Eingaben bleiben erhalten. `lang`, lokalisierte Titel/Metadaten, Canonicals, OG/JSON-LD, Sitemap und reziproke `hreflang`-Alternativen werden konsistent gesetzt.
- Erste Sprache aus `Accept-Language`, Deutsch als Fallback. Wahl wird lokal und in einem hostgebundenen sicheren Locale-Cookie gespeichert; bei gültiger Hub-Sitzung zusätzlich über `/api/preferences/locale` in D1 nach verifiziertem `(issuer, subject)`. Keine anwendungsübergreifenden Cookies oder unsichere Identitätsübernahme.
- Datums-/Zeit-/Zahlenformatierung basiert auf `Intl` (`de-DE`/`en-GB`). Benutzername, E-Mail und sonstige nutzergenerierte Inhalte werden nur sicher eingesetzt und nie automatisch übersetzt.
- Gemeinsamer Weitergabevertrag für Music-Worlds und weitere Anwendungen in `docs/I18N.md`: Sprachcodes `de`/`en`, lokaler Schlüssel `worlds.locale`, OIDC `ui_locales` und serverseitige Profilpräferenz; Sprache bleibt von Berechtigungen und Inhaltssprache getrennt.
- Verifikation: 58 Tests, Typprüfung, Lint, Build, Artefaktprüfung, Produktions-Audit (0 Schwachstellen), Deploy-Dry-Run und Live-Smoke für alle zehn öffentlichen DE/EN-Seiten, Konto/Identity/SEO/Assets/404/PKCE/CSRF bestanden. Lokale und produktive Browserabnahme bestätigte zustandserhaltenden Wechsel; 320-px-Mobilansicht ohne horizontalen Überlauf. D1-Migration und Schema produktiv verifiziert. Ein echter angemeldeter Profil-POST wurde aus Datenschutzgründen nicht manuell mit dem persönlichen Safari-Konto ausgelöst; API, Identitätsbindung und D1-Persistenz sind automatisiert geprüft.
- Produktiv seit Commit a641f19, Actions-Lauf 41903562084, Cloudflare-Version 642c875a-6810-4a6f-95fc-414a5b0dafe9.

Nachprüfung am 05.11.2026: Nur der Sprachschalter speichert die manuelle Auswahl. Eine verspätete Profilantwort kann sie nicht überschreiben, und schnelle Wechsel werden in der gewählten Reihenfolge gespeichert. Der Schalter hat größere Touch-Ziele. Bereits angezeigte Formularvalidierung wechselt mit der Sprache. Chromium und WebKit haben bei 320 px Navigation, Filterzustand, verzögerte Profilantwort, Schreibreihenfolge, Formulareingaben, OAuth-Query, Validierung und simulierte Anmeldefehler in DE/EN geprüft. Alle 59 Tests, Typprüfung, Lint, Build und Artefaktprüfung bestanden. Keine offenen Hub-Übersetzungsschlüssel.

Nachprüfung produktiv seit `9c7ae3c`, Actions-Lauf `42006170336`, Cloudflare-Version `7f0d48ed-084f-46bc-8f3e-962eabf5abd6`. Live-Smoke und Produktions-Audit bestanden. Die live ausgelieferten JS- und CSS-Dateien stimmen mit dem lokal geprüften Build überein.

Nachprüfung zum DE/EN-Auftrag am 05.11.2026. Beim Wechsel auf einer geöffneten Projektseite werden jetzt auch Seitentitel, Open-Graph-Titel und Verfügbarkeitszeile aktualisiert. An- und Abmeldung behalten die gewählte Sprache. Das Profil übernimmt die lokal gewählte Sprache bei der ersten Anmeldung und lädt bei späteren Besuchen seine gespeicherte Einstellung. Eine manuelle Wahl während des Ladens hat Vorrang. Fehlercodes für Zugangsdaten, E-Mail-Verifizierung und Sitzungsablauf werden auf bestehende Katalogtexte abgebildet.

62 Tests, Typprüfung, Lint, Build, Artefaktprüfung und Produktions-Audit mit 0 Befunden bestanden. Chromium und WebKit bei 320 px prüften Navigation, alle vier Detailseiten, Metadaten, Formularzustand, Anmeldefehler, Registrierung mit Wechsel zur Code-Eingabe, OAuth-Freigabe, Profilübernahme, Datumsformat und Abmeldung. Die lokale Browserprüfung nutzte ein Testkonto und simulierte Antworten des Identitätsanbieters. Live prüfte WebKit bei 320 px die Browsererkennung, beide Projekttitel und die Formularvalidierung der Identitätsseite. Die ausgelieferten JS- und CSS-Dateien stimmen mit dem lokalen Build überein. Keine offenen Übersetzungsschlüssel im Hub. Der Hub hat keine eigenen Spiel- oder Beitragsoberflächen. Der gemeinsame Sprachvertrag ist in `docs/I18N.md` dokumentiert. Music-Worlds hat live geprüfte deutsche und englische Startseiten. Die automatische Übernahme des zentralen Profils durch Music-Worlds ist vorbereitet.

Danach wird der ursprüngliche SSO-Gesamtauftrag fortgesetzt.

SSO-Checkpoint für spätere Fortsetzung: IT-Worlds-Featurebranch feature/worlds-hub-sso-pilot basiert jetzt auf dem tatsächlichen aktuellen Produktionsbranch codex/cloudstand-lokal (2d6d204), nicht auf veraltetem main. Produktions-Auth anonym 200, private APIs 401; RLS auf learning_progress/typing_profiles/typing_runs aktiv und erzwungen. Datenbank IT-Worlds hat aktuell keine öffentlichen Foreign Keys; Fortschrittstabellen können unverändert bleiben. Frühere, bereits autorisierte Auth-Neuprovisionierung hatte alte IDs verwaist gelassen; diese werden weder neu zugeordnet noch gelöscht. Neue Sicherung br-calm-hill-bagafc1b, worlds-hub-sso-backup-20261104, Parent-LSN 0/279A488, ohne Compute, im bestehenden IT-Projekt über Neon-MCP erstellt; keine Produktionseinstellung geändert. Noch kein Testbranch, keine Migration auf IT, keine Credentials geschrieben. Music-Worlds-Source 52b78fd jetzt zugänglich: eigene Gast-UUIDs, Neon-Projekt green-sound-19865298, reserviertes hub_subject, HUB_AUTH_ENABLED=false; tatsächlicher zentraler Issuer ist der separate Neon-Auth-URL, nicht die Hub-Landingpage-Origin. Gemeinsamer Postgres-Link-Store 5021cb9 gepusht; CI 41847735997 erfolgreich (52 Tests).
