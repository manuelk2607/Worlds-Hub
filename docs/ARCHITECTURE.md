# Architekturentscheidung und Sicherheitsgrenzen

Aktueller Migrationsbestand und nachgewiesene Übernahmen: [MIGRATION-INVENTORY.md](MIGRATION-INVENTORY.md).

## Knowledge und Trivia · Freigegebene Architekturplanung vom 27.12.2026

Worlds Hub erhält zwei eigenständige Spieleinstiege mit gemeinsamem Worlds-Konto. Knowledge verbindet freigegebene Fachinhalte und fördert Lernen. Trivia pflegt eigenes Allgemeinwissen und unterstützt Quizabende. Der freigegebene Geo-Worlds-Plan bleibt Grundlage für die erste neue World: DE/EN-Soloquiz, optional synchronisierter Lernstand und ausdrücklich angebotene Übernahme des Gastfortschritts.

Freigegeben ist die Planung für einen gemeinsamen Spiele-Worker, getrennt vom Hub. Meilensteine, Aufwand und Aufgaben vor Veröffentlichung stehen im [Umsetzungsplan](IMPLEMENTATION_PLAN.md), prüfbare Anforderungen in der [Abnahme](ACCEPTANCE.md).

### Wiederverwendung und Grenzen

| GitHub-`main` | Vorhanden und für die Planung verwertbar | Grenze der Übernahme |
|---|---|---|
| [Worlds Hub · `e09b0b0`](https://github.com/manuelk2607/Worlds-Hub/tree/e09b0b0) | Cloudflare Worker, D1 für Auth-Zustand, zentrale Neon Managed Better Auth, `packages/auth` 0.1.8, DE/EN und Adapter für Sitzung, Sprache und Lebenszyklus. | Keine Spielengine oder Lobby im Hub. D1 bleibt bei Hub- und Auth-Daten. |
| [IT-Worlds · `8ef5312`](https://github.com/manuelk2607/IT-Worlds/tree/8ef5312) | `src/lib/quiz-round.ts` für reproduzierbare Auswahl, `src/components/KnowledgeMap.astro` und Lernreview als fachliche UX-Vorlagen. Ein kuratierter Teil der Lernfragen eignet sich als erster Export. | Lokale Lernskalen, Fachschema und Astro-Komponenten bleiben projektspezifisch. Der bestehende Solo-Ablauf liefert keinen Raumvertrag. |
| [Sprachwelten · `3ee9f1b`](https://github.com/manuelk2607/Sprachwelten/tree/3ee9f1b) | `lib/meaning-quiz.ts` für sprachgebundene Distraktoren, `lib/room-polling.ts`, `lib/room-etag.ts` und `db/room-presence.ts` für Pause, bedingte Abfrage und Anwesenheit. Die Community-Review liefert ein Vorbild. | Wortbedeutungen brauchen explizite Frage- und Zielsprache. Export auf moderierte öffentliche Inhalte mit passender Freigabe begrenzen. Private Beiträge und Audio bleiben in Sprachwelten. |
| [Music-Worlds · `0d838a3`](https://github.com/manuelk2607/Music-Worlds/tree/0d838a3) | `src/core/playlist-challenge.ts` und bestehende Räume liefern Beispiele für Spielphasen und Ergebnisfestschreibung. `src/core/ported-quiz.ts` bedient Alträume. | Kein Port des Kompatibilitätsquiz. Nur eigenständig freigegebene Musikfragen exportieren. Katalog-, Playlist- und Audiorechte separat behandeln. |
| [Slop Urself · `e853b55`](https://github.com/manuelk2607/Slop_Urself/tree/e853b55) | `src/server/cloudflare/room.ts` liefert ein Praxisbeispiel für SQLite Durable Objects, WebSockets und Raum-Wiederaufnahme. | Spielphasen, Archive, HF-Verbindungen und Moderation bleiben in Slop. Fachfragen wären ein eigener kuratierter Bestand, etwa zu Medienkompetenz. |

Die Welt-Adapter bleiben optional und ändern weder die bestehenden Spielflüsse noch deren Win-, Ranking- oder Lernregeln. Ticketprüfung, Raumphasen und Wiederverbindung erhalten gemeinsame Vertragstests. Ein Paket wird aus belegter Wiederverwendung abgeleitet. Unterschiedliche Frameworks teilen UI-Vorgaben und Gestaltungstokens auf Vertragsniveau.

### K1 · Getrennte Fachmodule und gemeinsamer Betrieb

- **Hub** besitzt Navigation, Profil, zentrale Sprache und Identitätslebenszyklus. Die Startseiten für Knowledge und Trivia verweisen auf eine separate Spielanwendung mit eigenem Worker-Release. Vor Veröffentlichung wird die Rückkehr zum Hub geprüft.
- **Spielanwendung** besitzt die Pfade `/knowledge` und `/trivia`. Beide sind getrennte Module mit eigenen Autorisierungsregeln, Inhalten und Statistiken. Sie teilen einen separat vom Hub deploybaren Worker und eine Anwendungsdatenbank mit getrennten Rollen. Module kommunizieren über typisierte Schnittstellen.
- **Shared Quiz** besitzt das versionierte Typmodell sowie serverseitige Auswahl, Projektion, Antwortvalidierung und deterministische Bewertung. Spielmodi konfigurieren Regeln. Räume und Sitzungen sind Adapter darüber. Das bestehende `@worlds-hub/auth` übernimmt SSO mitsamt hostgebundenen Cookies, Sprache, Widerruf und Löschung. Eine unveränderliche Paketversion wird festgelegt.
- **Daten** bleiben in ihrer Zuständigkeit. Worlds besitzen ihre Inhalte und individuellen Lernstände. Die Spielanwendung verwendet eine logisch isolierte Neon-PostgreSQL-Anwendungsdatenbank mit getrennten Schemas und Rollen für gemeinsame Daten, Knowledge und Trivia. Die zentrale Identitätsdatenbank erhält keine Spieltabellen. Eine gemeinsam genutzte Neon-Compute-Instanz kommt nur bei nachweislich getrennter Berechtigung und tragfähigem Ausfallradius infrage.

### K2 · Frage- und Inhaltsvertrag

Ein per CI validiertes, versioniertes Manifest enthält `worldId`, `schemaVersion`, `packVersion`, Sprachen, Fachgebiete und Lernziele, stabile Paket-URLs und Integritätswerte. Freigabe erfolgt je World und Paket. IT-Worlds liefert zum Start kuratierte IT-Lernfragen. Sprachwelten liefert moderierte Textfragen mit expliziter Frage- und Zielsprache. Ein neuer Anbieter wird per Eintrag im vertrauenswürdigen Verzeichnis der Spielanwendung aufgenommen. Import und Anzeige folgen dem Vertrag, einschließlich künftiger Geo, History, Science, Math und Film Worlds. Kein Hub-Code-Release pro Anbieter. Ein begrenzter CI- oder bedarfsgesteuerter Abruf prüft neue Revisionen und aktiviert sie nach erfolgreicher Validierung. Der Import akzeptiert nur registrierte HTTPS-Ursprünge und feste Pfade, mit Größen-, Redirect- und Zeitgrenzen.

Eine Frage hat eine namespaced ID und Revision, Typ, Text und Optionen je Sprache, Schwierigkeit, Themen- und Lernziel-IDs, Erklärung, Quellenbelege, Lizenz, Autorennachweis, Prüfdatum, optionalen Gültigkeitszeitraum und Medienreferenzen. Ein serverseitiges Lösungsobjekt definiert Varianten und Bewertung. Im MVP genügen Text und Multiple Choice. Freitext, Schätzung, Reihenfolge und Zuordnung ergänzen später definierte Rubriken und Toleranzen. Bild und Audio sind Medien am Fragetyp mit eigenen Rechten und zugänglicher Alternative. Pro unterstützter Hauptversion gibt es ein Schema und Test-Pakete.

Knowledge hält Referenzen und schlanke, maschinell erzeugte Paketstände für Validierung, schnelle Auswahl und Wiederholbarkeit. Eine Runde bindet sich an ID und Revision. Der letzte gültige Stand überbrückt Quellausfälle. Zurückgezogene Fragen sind sofort für neue Runden gesperrt. Bei Rechte- oder Sicherheitswiderruf wird die betroffene aktive Frage übersprungen und aus dem Zwischenspeicher entfernt. Bei normalen Korrekturen können laufende Runden ihren freigegebenen Stand abschließen. Bearbeitung und Freigabe bleiben bei der Quell-World. Knowledge-eigene Querverbindungsaufgaben referenzieren mindestens zwei Lernziele und deren Quellen. Trivia verwaltet eigene Fragepakete mit demselben Format.

### K3 · Datenmodell und Spielautorität

| Zuständigkeit | Geplante Daten und Regeln |
|---|---|
| Gemeinsam | Lokale Profilreferenz zu `(issuer, sub)`, Spielsitzung, Modus und Regelrevision, Frage- und Paketreferenz, gewerteter Versuch, einmaliges Ergebnisereignis. Protokolle enthalten keine Antworten mit Personenbezug. Personenbezogene Spielversuche folgen der zentralen Löschung. |
| Knowledge | `provider`, `pack_revision`, `topic`, `attempt`, `mastery_summary`. Read Model pro Fach und DE/EN-Oberfläche, mit Mindestbeleg, Stand und separatem Status für ungeübte Themen. Die Map und Wiederholung verwenden zunächst nur die in Knowledge erspielten Ergebnisse. Weitere Worlds können später ausdrücklich freigegebene aggregierte Lernsignale liefern. |
| Trivia | `question_revision`, `quiz_template`, `event`, `event_round`, `team`, `match_result` und separat aufbewahrte Moderationsdaten. Ein gespeichertes Event-Template referenziert Frage-Revisionen, Regeln und Kategorien. Teilen gibt nur den ausdrücklich freigegebenen Zustand frei. |
| Live-Raum | Eine autoritative Zustandsmaschine je Raum mit Ablauf, Phasen- und Zustandsversion, Mitgliedschaft, Host-Rolle, Teamzuordnung, Frist, festgeschriebenen Antworten und Ergebnis. Ein finalisiertes Resultat wird mit eindeutiger ID höchstens einmal langfristig verbucht. Störungen beim Export dürfen keine erneute Wertung auslösen. |

Der Server prüft jede Aktion gegen Sitzung, Rolle, Raum, Phase und Frist. Er gibt Lösungen und Auflösung erst für die erlaubte Ansicht und Phase frei. Wiederholte Befehle mit derselben ID liefern dasselbe Ergebnis. Clients zeigen einen abgeleiteten Countdown und synchronisieren über letzte Versionsnummer und autorisierten Snapshot. Verbindungsabbruch und Hibernation ändern eine bereits akzeptierte Antwort nicht. Bei überfälliger Runde entscheidet die persistierte Frist. Host, Handy und Präsentationsansicht erhalten unterschiedliche Zustandsprojektionen. Zuschauer erhalten lediglich Lesezugriff. Gastgeberwechsel oder Ablauf müssen einen unterbrechbaren Ablauf und eine verständliche Anzeige bieten.

Im ersten privaten Live Pub Quiz meldet sich der Host mit seinem Worlds-Konto an. Gäste treten per befristetem Raumcode bei und erhalten eine serverseitig widerrufbare Mitgliedschaft für diesen Raum. Gastname, Teilnahme und Antworten sind raumgebunden und laufen ab. Gastpunkte erscheinen im Raum und erzeugen keine dauerhafte Profilstatistik oder Ranglistenplatzierung. Reconnect nutzt dieselbe Mitgliedschaft. Rate-Limits, Größenlimits, Berechtigungsprüfung am Upgrade **und** bei Aktionen sowie Sitzungswiderruf gelten auch im laufenden Spiel. Medien- und Quellenlinks erhalten keine Nutzer- oder Sitzungsdaten. Vorgeschlagene Fristen für Rohversuche und Raumdaten werden vor Live-Freigabe im Löschkonzept festgelegt.

### K4 · UI und Betrieb

- **Knowledge** führt von World Mix über Erklärung und Quellenlink zur Knowledge Map. Die Map hat zusätzlich eine zugängliche Liste. Die Wiederholung priorisiert belegbar unsichere Themen. Empfehlungen erläutern den Grund und lassen sich ausblenden. Eine neue World erscheint nach erfolgreicher Paketfreigabe.
- **Trivia** führt von Classic Pub Quiz oder privatem Beitritt in die Runde. Die Live-Ansicht unterscheidet Host-Aktionen (öffnen, schließen, auflösen, fortsetzen), Handy-Eingaben und optionale Präsentation (Frage, verfügbare Zeit, freigegebener Zwischenstand). UI-Sprache bleibt pro Gerät wählbar. Live-Fragensprache, Regelversion und Zeitbasis werden für die Runde fixiert.
- **Zugänglichkeit** umfasst Tastatur, sichtbaren Fokus, Textstatus, Screenreader-taugliche Rückmeldungen, Telefon- und Beameransicht, reduzierte Bewegung und faire Zeitoptionen. Medienfragen brauchen eine gleichwertige Aufgabe oder zugängliche Alternative, die die Lösung nicht vorwegnimmt. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- **Transport** bleibt im Solo- und asynchronen Spiel bei HTTP. Für moderierte Räume wird sparsames ETag-Polling gegen SQLite Durable Objects mit hibernierenden WebSockets anhand derselben Last verglichen. Ein Objekt pro Raum kommt infrage, wenn die Messung einen Vorteil belegt. Zwölf Clients mit einem Abruf alle zwei Sekunden kommen in einer Stunde bereits auf 21.600 Abrufe, vor Host und Spielaktionen. Ereignisgetriebene Snapshots, begrenzte Raumgrößen und keine PostgreSQL-Abfrage pro Tick schützen das Tagesbudget. Der Tagesmodus kann mit Datum und versioniertem Paket ohne Cron gebildet werden. R2 erst für freigegebene Medien, wenn statische Assets nicht ausreichen. Tarif- und Accountgrenzen vor Release messen. [Workers-Limits](https://developers.cloudflare.com/workers/platform/limits/), [Durable-Objects-Preise](https://developers.cloudflare.com/durable-objects/platform/pricing/), [WebSocket-Hibernation](https://developers.cloudflare.com/durable-objects/best-practices/websockets/), [R2-Preise](https://developers.cloudflare.com/r2/pricing/), [Neon-Tarife](https://neon.com/pricing).
- **Ausfälle** werden je Modul begrenzt. Kuratierte statische Spielpakete können anonymes Solo bei Ausfall der Langzeitspeicherung ermöglichen. Laufende Runden bleiben konsistent, neue Live-Räume lassen sich bei Kontingentknappheit abschalten. Der Hub kann Spieleinstiege separat deaktivieren. Preisplanwechsel und zusätzliche Dienste bedürfen einer eigenen Freigabe.

### K5 · Quellen, Redaktion und Community

| Quelle | Lizenz laut Anbieter | Geplante Verwendung |
|---|---|---|
| [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) | Strukturierte Daten CC0. Verlinkte Werke und Medien haben eigene Rechte. | Bevorzugte Faktenquelle neben offiziellen Fachquellen. Fragen selbst DE/EN formulieren und strittige oder zeitabhängige Fakten gegen Primärquellen prüfen. Die [Datenschnittstellen](https://www.wikidata.org/wiki/Wikidata:Data_access) dienen der Redaktion. |
| [Qulture](https://www.qulture-app.com/en/open-data/) | CC BY 4.0 für den veröffentlichten Datensatz, Drittmaterial getrennt. | Kleine Stichprobe mit versioniertem JSON, Quellen und Prüfdaten. Attribution und Übersetzungsänderung sichtbar halten. |
| [Open Trivia DB](https://opentdb.com/api_config.php) und [OpenTriviaQA](https://github.com/uberspot/OpenTriviaQA) | CC BY-SA 4.0. Open Trivia DB dokumentiert maximal 50 Fragen je Abruf und pro IP einen Aufruf je fünf Sekunden. | Nur als separat attribuiertes, geprüftes Importpaket mit passender Weitergabelizenz. Bei Übersetzungen die [ShareAlike-Bedingungen](https://creativecommons.org/licenses/by-sa/4.0/) einhalten. Kein Abruf im Spielbetrieb. |
| [The Trivia API](https://the-trivia-api.com/docs/reference/) | CC BY-NC 4.0, kommerzielle Nutzung laut Anbieter gegen Lizenz. | Technischer Vergleich. Kein Startbestand, solange die Nutzungsgrenze nicht zur Produktstrategie passt. |
| [TriviaQA](https://github.com/mandarjoshi90/triviaqa) | Apache 2.0 laut Projekt für Code und Daten. Belegtexte und Herkunft der Originalfragen separat prüfen. | Forschungsdatensatz für Stichproben zu Antwortvarianten. Wegen Formulierungsrechten und fehlender redaktioneller Produktaufbereitung kein Startimport. |
| [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) | Lizenz pro Datei. Rechte an Abgebildeten, Marken und Musik separat prüfen. | Spätere Bild- und Audioquelle mit Dateilink, Urheber, Lizenz, Änderungen und gegebenenfalls Namensnennung in der Auflösung. |

**Veröffentlichung:** Entwurf → automatisierte Validierung → redaktionelle Prüfung → freigegebene Paketrevision. Prüfpunkte sind belegte Antwort, eindeutige Alternativen, inhaltlich gleichwertige Übersetzungen, Schwierigkeitsgrad, Alter und Rechte. Exakte normalisierte Duplikate werden abgewiesen. Ähnliche Fragen und sprachliche Varianten werden für Menschen markiert. Zeitkritische Fragen erhalten Stichtag, Ablauf und Wiedervorlage vor Freigabe. Fehler lassen sich melden und zurückziehen. Community-Vorschläge laufen als private Entwürfe mit Rechtebestätigung, Review und geregelter Löschmöglichkeit. KI darf Entwürfe liefern. Jede Aussage, Lösung und Alternative wird anhand belegbarer Quellen geprüft und vor Veröffentlichung durch Menschen freigegeben. Quizabende nutzen nur bereits freigegebene Pakete oder eindeutig privat gespeicherte Host-Entwürfe gemäß späterem Freigabekonzept.

Globale Achievements, Leaderboards, Freundeslisten und Community-Funktionen sind spätere gemeinsame Projektionen mit getrennten Lern- und Unterhaltungskennzahlen. Nur finalisierte, zulässige Ereignisse fließen ein. Sichtbarkeit, Einladungen, Blockieren, Melden und Löschung werden vor öffentlichem Matchmaking geprüft.

## Historische SSO-Entscheidung vom 04.11.2026

Der folgende Abschnitt dokumentiert die ursprünglichen Annahmen und Pilotgrenzen.
Den heutigen Stand für die fünf aktiven Anwendungen belegen die
[Produktionsabnahme](VERIFICATION.md) und der
[Kontolebenszyklus](IDENTITY-LIFECYCLE.md).

## Bestand — read-only verifiziert

| Projekt | Repository / geprüfter Commit | Identität / Daten |
|---|---|---|
| Sprachwelten | manuelk2607/Sprachwelten · 933c841 | Next.js/Cloudflare; `@neondatabase/auth/next`; eigenes Neon-Projekt `calm-tooth-60944868`, Branch `br-delicate-field-b96d9qc4`; Managed Better Auth. Beiträge, Audio, Notebooks, Adminrechte an bestehenden IDs. |
| IT-Worlds | manuelk2607/IT-Worlds · 64f71e5 | Astro/Worker, Neon Auth Proxy; eigenes Neon-Projekt `lingering-morning-59761503`, Branch `br-long-violet-ba34agj1`; Progress-UUID referenziert `neon_auth.user`, RLS nutzt `app.user_id`. |
| Slop Urself | manuelk2607/Slop_Urself · 97c07c8 | Worker/Durable Objects und Node-Server, eigenes Neon-Projekt `autumn-leaf-19858358`; kein Neon Auth. `user_profiles`, Passwortschutz soweit vorhanden, signierte Sessions mit `authVersion`. HF-Verbindung an historische Account-ID gebunden. |
| Music-Worlds | Produktive workers.dev-Adresse bestätigt; zugängliches Repository aktuell leer | Frühe Version direkt verlinkt; Auth-Quelltextprüfung noch ausstehend. |

Sprachwelten und IT-Worlds: OAuth Provider laut Neon-API deaktiviert. Slop Urself: Auth-Integration nicht vorhanden (404). Alle drei öffentlichen Homepages antworteten 200. Bestehende Systeme wurden nicht verändert, keine Userdaten ausgelesen. Adventskalender wird nicht eingebunden.

## Gewählte Richtung

Dedizierte zentrale **Neon Managed Better Auth**-Pilotinstanz (bereits separat angelegt, Details in `IDENTITY-PILOT.md`) mit OAuth-Provider/OIDC; ein eigener registrierter Client pro Anwendung einschließlich Hub. Nicht die beiden vorhandenen produktiven Auth-Instanzen ohne Pilot umkonfigurieren. Zentral gespeichert werden nur Identität und Auth-Konfiguration. Vier Projektdatenbanken bleiben getrennt.

Begründung: vorhandene Neon-Infrastruktur, verwalteter Betrieb und dokumentierter OAuth-Provider. Ein auf dem neuesten Stand geprüftes Plugin ist erforderlich: ältere Skill-Unterlagen bezeichnen es noch als nicht verfügbar. Die live gelesene Neon-API zeigt den Konfigurationsendpunkt bereits, deaktiviert. Der Hersteller beschreibt eigene Login-/Consent-Seiten als zusätzlich zu implementierende Voraussetzung. Es handelt sich NICHT um eine fertige Hosted-Login-URL.

Quelle: https://neon.com/blog/managed-better-auth-oauth-provider-mcp (2026-11-02). Vor Provisionierung aktuellen Tarif und Limits kontrollieren. Keine kostenpflichtigen Dienste oder zusätzlichen abrechenbaren Kapazitäten wurden beauftragt. Die Wahl ist wegen der dokumentierten Reauth-Schleife (`prompt=login`/`max_age=0`) vor Produktionsfreigabe anhand des echten Piloten zu bestätigen; ein anderer standardkonformer OIDC-Provider kann ohne Änderung am Projektdatenmodell verwendet werden.

## Request-Ablauf

1. Browser sendet Login-POST an die aktuelle Anwendung. Origin und Fetch Metadata werden geprüft.
2. App erstellt kryptografisch zufällige State-, Nonce-, PKCE- und Browser-Bindungswerte. Nur ein Hash des Browser-Bindungswerts ist der Datenbankschlüssel. Transaktion läuft nach 10 Minuten ab.
3. Top-Level-Redirect zum **einen** IdP. Dessen eigene Sitzung ermöglicht Login ohne erneutes Passwort beim nächsten App-Besuch.
4. App-Callback mit exakter registrierter HTTPS-URL; atomarer Verbrauch der Transaktion. Code wird ausschließlich serverseitig mit PKCE eingelöst.
5. `oauth4webapi` prüft Issuer, Audience, azp, Nonce und Ablauf; JWS-Signatur wird zusätzlich explizit gegen JWKS geprüft. Fehlende Profilclaims werden über Userinfo mit identischem `sub` ergänzt; nicht bestätigte E-Mail-Adressen werden abgelehnt.
6. App erstellt frische opaque Session, widerruft eine alte Session und speichert nur den Cookie-Hash als Schlüssel. Cookie: `__Host-worlds-session`, Secure, HttpOnly, Path=/, SameSite=Lax, kein Domain-Attribut. Maximal 30 Minuten, zusätzlich durch ID-Token-Ablauf begrenzt.
7. `(issuer, sub)` wird in der aktuellen Anwendung auf deren historische lokale Benutzer-ID abgebildet. Ohne Mapping kein Zugriff auf bestehende private Daten. Eigene Rollen-/Objekt-/Adminprüfungen bleiben zwingend.

Kein Session-Token im Querystring, Local Storage oder Cross-App-POST. Lediglich die standardmäßigen kurzlebigen OAuth-Codes/State erscheinen am Callback; Referrer-Policy=no-referrer und no-store gelten dort. Zugriffstokens/Refresh-Tokens/ID-Tokens werden nach der Validierung verworfen, nicht an den Browser ausgegeben und nicht persistent gespeichert. Es gibt keine Refresh-Token-Rotation, weil kein Refresh-Token gehalten wird. Nach Ablauf wird erneut über den IdP angemeldet; dessen aktive Sitzung vermeidet normalerweise eine neue Passworteingabe.

SSO ersetzt KEINE Autorisierung: kein globales Admin-Flag, keine Interpretation von Hub-Claims als projektweite Rollen, kein Lesen fremder Fortschritte.

## Domains

Eine eigene Domain ist für OIDC-Redirect-SSO **nicht zwingend**. Bestehende `workers.dev`-Origins werden einzeln und exakt als Callback-/Logout-/Login-Origins registriert. Wildcards und frei wählbare Redirects sind verboten. Kein Vertrauen auf gemeinsame Parent-Domain-Cookies, Third-Party-Cookies oder unsichtbare iframe-Logins. Die Host-only-Cookies der App funktionieren auch bei getrennten Hosts.

Optional später: `hub.<domain>`, `login.<domain>`, `music.<domain>`, `sprachen.<domain>`, `it.<domain>`, `slop.<domain>`. Das vereinfacht Namen und Betriebszuständigkeit, rechtfertigt aber kein geteilt lesbares Sessioncookie. DNS-/Domainzugang und exakt registrierte Clients bleiben erforderlich. Noch keine Domain angenommen, keine bestehenden URLs umgeleitet.

Cloudflare-Routing: https://developers.cloudflare.com/workers/configuration/routing/workers-dev/

## Logout — tatsächlicher Umfang

- Implementiert: POST + Session-CSRF + Origin; sofortige serverseitige Hub-Session-Löschung, Cookie entfernen, informative Abmeldeseite.
- Implementiert: signierter OIDC-Backchannel-Logout mit Issuer-/Audience-/Algorithmus-/iat-/jti-/Event-Prüfung, Nonce-Ablehnung und Replay-Schutz. Widerruf wird nach Issuer, Subject und optional sid begrenzt.
- Noch NICHT integriert: Provider-Logout, dessen session-spezifisches Verhalten und Zustellung an alle App-Clients. Der aktuelle Hub-Logout beendet nicht automatisch die zentrale IdP- oder andere App-Sitzungen. Die Oberfläche sagt das ausdrücklich.
- Vor einem Versprechen „überall abmelden“ muss der reale Provider RP-Initiated-/Backchannel-Logout unterstützen, jeder App-Client registriert sein und Zustellfehler/Browser-Abbruch getestet werden. Ansonsten App-Sitzungen explizit separat beenden und kurze Ablaufzeiten beibehalten. Kein unsichtbares iframe-Logout als Sicherheitsgarantie.

## Kontoverknüpfung und HF

`packages/auth/linking.ts` definiert den wiederverwendbaren Vertrag; produktive Store-/Reauth-Adapter fehlen noch. Eine zentrale und eine lokale, jeweils höchstens fünf Minuten alte serverseitige Reauthentifizierung sind erforderlich. Proof ist kurzlebig, zufällig, an eine validierte Session gebunden und genau einmal atomar zu verbrauchen. Unique Constraints verhindern Übernahme und mehrfaches Mapping. E-Mail-Adressen sind kein Eingabefeld der Verknüpfungsfunktion.

Slop-Profile ohne Passwort liefern durch bloße Namenseingabe KEINEN ausreichenden Eigentumsnachweis. Solche Profile brauchen eine bestehende gültige Eigentümersitzung plus zusätzlich belastbaren Nachweis (z.B. passende bereits verknüpfte HF-Identität) oder einen geprüften manuellen Wiederherstellungsweg. Im Zweifel keine Verknüpfung.

HF-Tokens bleiben ausschließlich in Slops bestehender HF-Verwaltung, unter derselben historischen Account-ID. Persönliche HF-Identität, Ablauf, Kontingente, gepinnte Jobs, Moderation und Freigaben werden weiterhin dort geprüft. Der neue Guard ist nur eine zusätzliche Vorbedingung, kein Ersatz der bestehenden `requirePlayerHf`-/Quota-/Jobprüfungen.

## Restliche Produktionsanforderungen

- Die separate zentrale Pilotinstanz mit OAuth-Provider, fünf Clients und Hub-RP ist aktiv; Login-/Consent-/Verifizierungs-/Recovery-/Kontoverwaltungs-UI ist mit offiziellem SDK vorbereitet und lokal geprüft; E-Mail-Zustellung/OTP und Hub-OAuth-Fortsetzung inzwischen im echten Safari-Ablauf bestätigt. Cross-App-Abnahme bleibt offen.
- Pro App eigene Session-Datenbank/-Secrets; `AUTH_DB` produktiv binden, Schema anwenden, regelmäßige Ablaufbereinigung und Rate Limits konfigurieren.
- TLS, exakte Origins, gesperrte Dynamic Client Registration, minimale Scopes, festgelegter Signaturalgorithmus und vertrauenswürdiger Issuer.
- Reale Wiederherstellung/Backups, Geheimnisrotation, Audit-Aufbewahrung, Überwachung, Schlüsselwechsel und IdP-Ausfall testen.
- Datenauskunft/Löschung und Kontakt-/Datenschutzangaben vervollständigen; kein Kontolöschen ohne projektübergreifenden Datenplan.

Aktuelle vollständige Provider-Dokumentation: https://neon.com/docs/auth/guides/plugins/oauth-provider . Userinfo, `client_secret_basic` und optionales `resource` sind im Client berücksichtigt. Erzwungene Reauthentifizierung bleibt standardmäßig gesperrt; nur nach erfolgreichem echtem Anbieternachweis darf `OIDC_REAUTH_ENABLED=true` gesetzt werden. Der allgemeine Code und die Tests validieren dann den signierten `auth_time`-Claim. Die Pilotinstanz enthält noch keine OAuth-Clients oder Benutzer.
