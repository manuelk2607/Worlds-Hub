# Kontenübernahme: tatsächlicher Bestand und Freigabegrenzen

## Produktive Bereinigung der Testprofile am 11.12.2026

| Projekt | Verknüpfte Altprofile | Selbst übernehmbar | Entfernte Testprofile |
| --- | ---: | ---: | ---: |
| Music-Worlds | 1 | 0 | 0 |
| Sprachwelten | 1 | 2 | 0 |
| IT-Worlds | 1 | 0 | 1 |
| Slop Urself | 1 | 0 | 4 |

IT-Worlds behält 16 Lernfortschrittszeilen, darunter die drei des bestätigten
Altprofils und die 13 historischen Zeilen. Nur der Fortschritt des
Testprofils entfiel. Slop Urself behält drei zugeordnete Profile, 15
Spielerzeilen, zwölf Räume, vier Runden, zwei Stimmen und vier Video-
Historienzeilen. Sprachwelten hat zusätzlich ein direkt mit Worlds erstelltes
Profil. Der Auftraggeber übernimmt die Begleitung der beiden offenen
Sprachwelten-Profile. Der produktive Dialog verknüpft jedes Profil nach
Bestätigung beider Anmeldungen durch den jeweiligen Inhaber.

Lokales PostgreSQL prüfte die gezielten Löschungen, die Rücknahme der
Transaktionen und den Abbruch bei zusätzlichen Profildaten oder einer
Zuordnung. Separate Produktionsabfragen bestätigten die Löschung und den
erhaltenen Bestand. Die öffentlichen Seiten der drei betroffenen Projekte
lieferten HTTP 200.

Die befristete Slop-Sicherung `br-quiet-fire-b1d1dlj6` bei WAL `0/4701338`
läuft bis 18.12.2026 um 14:23 UTC und hat keinen Compute. IT-Worlds hatte das
Zweiglimit erreicht. Die gezielte lokale Sicherung der vier Testdatensätze
ist verschlüsselt. Bei WAL `0/30C3478` wurden Entschlüsselung, Zeilenzahlen
und die übereinstimmenden Verweise geprüft. Die vier Datensätze lassen sich
bei Bedarf einzeln wiederherstellen.

## Produktiver Abgleich vor der Bereinigung am 11.12.2026

| Projekt | Verknüpfte Altprofile | Selbst übernehmbar |
| --- | ---: | ---: |
| Music-Worlds | 1 | 0 |
| Sprachwelten | 1 | 2 |
| IT-Worlds | 1 | 1 |
| Slop Urself | 1 | 4 |

Die lesenden Abfragen lieferten ausschließlich Summen. Slop Urself hat
zusätzlich zwei neu angelegte Worlds-Profile. Der Abgleich unterscheidet
diese anhand der bestätigten Übernahmen im Audit von Altprofilen.
Der anschließende Abgleich mit den Betriebsprotokollen ordnet fünf der
sieben offenen Einträge Produktionstests zu. Das IT-Worlds-Testkonto entstand
beim Datenbankumbau am 29.10.2026 und enthält eine Lernfortschrittszeile.
Vier passwortgeschützte Slop-Profile stammen aus zwei dokumentierten
Spieltests. Zwei Sprachwelten-Altprofile warten auf die Bestätigung ihrer
Inhaber. Die Profilnamen stehen ausschließlich in der privaten Auskunft.
[IT-Worlds-Test](https://github.com/manuelk2607/IT-Worlds/commit/4cb1a0f8d5af8563770a1ea11d54d153ef08359e) ·
[Slop-Testprotokoll](https://github.com/manuelk2607/Slop_Urself/blob/3c6c9dd/docs/progress/2026-11-01-before-managed-official.md)

## Produktiver Abgleich am 09.12.2026

Lesende Summenabfragen bestätigten weiter vier übernommene Altprofile und
sieben selbst übernehmbare Altprofile aus dem Bestand unten. Slop Urself
enthält zusätzlich ein seit dem 03.12. angelegtes, verknüpftes Profil.
IT-Worlds enthält 17 Lernfortschrittszeilen. Slop Urself enthält 15
Spielerzeilen, vier Runden, zwei Stimmen und vier Video-Historienzeilen.

Music-Worlds enthält weiterhin 16 Beiträge. Acht wurden ohne Quellautor
importiert. Acht stammen laut Beitragsereignis aus der Redaktion und
verloren ihren lokalen Autorverweis bei der genehmigten Bereinigung.
Die Herkunft bleibt anhand der Import- und Beitragsereignisse belegt.

Die Neon-API bestätigt für beide zum 09.12. befristeten Sicherungszweige
HTTP 404. Sie stehen für eine Wiederherstellung nicht mehr zur Verfügung.

## Freigegebene Bereinigung am 02.12.2026

| Projekt | Verknüpfte Altprofile | Selbst übernehmbar | Entfernt |
| --- | ---: | ---: | ---: |
| Music-Worlds | 1 | 0 | 1 |
| Sprachwelten | 1 | 2 | 0 |
| IT-Worlds | 1 | 1 | 0 |
| Slop Urself | 1 | 4 | 8 |

Das Music-Gastprofil hatte keine aktive Gastsitzung, frühere Zuordnung oder
gespeicherte Quellautor-Referenz. Acht Beiträge bleiben unverändert und
erhielten einen leeren Autorverweis. Insgesamt sind weiterhin 16 Beiträge
vorhanden. Der öffentliche Katalog war nach der Bereinigung erreichbar.
Die acht passwortlosen Slop-Profile hatten weder eine gespeicherte Freigabe
noch eine Worlds-Sitzung oder jüngere Spielaktivität. Alle 15 Spieler- und
vier Video-Historienzeilen bleiben erhalten. Die Prüfungen in den jeweiligen
Transaktionen verglichen die betroffenen Inhaltszeilen vor und nach der
Löschung. Ein unabhängiger lesender Produktionsabruf bestätigte das Ergebnis.

| Projekt | Sicherungszweig ohne Compute | WAL vor der Bereinigung |
| --- | --- | --- |
| Music-Worlds | `br-snowy-flower-b98kx419` | `0/23F8D68` |
| Slop Urself | `br-twilight-brook-b12eodwv` | `0/422B998` |

Beide Sicherungszweige waren bis zum 09.12.2026 um 00:00 UTC befristet. Lokale
PostgreSQL-Tests prüften die Sperre bei aktiver Sitzung oder jüngerer
Spielaktivität und die Wiederherstellung der einzelnen Profilzeilen mit
denselben IDs. Bei Music wird dazu die ursprüngliche Autorenzuordnung aus
dem Sicherungszweig für die bestehenden Beiträge wiederhergestellt. Bei Slop
genügt das Wiederherstellen der entfernten Profilzeilen. Die übrigen
Produktionsdaten werden bei einer solchen Rücknahme nicht zurückgesetzt.

## Produktiver Abgleich vom 27.11.2026

Lesende Summenabfragen auf allen vier Produktionszweigen bestätigen vier
Übernahmen bei 20 Altprofilen und keine aktuell verknüpften neuen Worlds-Profile.
Bei sieben der 16 offenen Profile steht die Selbstübernahme bereit. Bei neun
fehlt ein unabhängiger Eigentumsnachweis. Die Abfragen gaben keine Konto-IDs,
E-Mail-Adressen, Sitzungstokens oder Passwort-Hashes aus.

| Projekt | Altprofile | Übernommen | Offen | Nächster möglicher Schritt |
| --- | ---: | ---: | ---: | --- |
| Music-Worlds | 2 | 1 | 1 | Unabhängigen Eigentumsnachweis prüfen. Dem offenen Profil gehören acht Beiträge. Es gibt keine gespeicherte Gastsitzung, frühere zentrale Zuordnung oder Quellautor-Referenz. |
| Sprachwelten | 3 | 1 | 2 | Beide verbleibenden Konten können die vorhandene Übernahme mit ihrer bisherigen Anmeldung nutzen. |
| IT-Worlds | 2 | 1 | 1 | Der Kontoinhaber kann seit 25.11. beide Anmeldungen bestätigen und sein Altprofil mit Lernfortschritten selbst übernehmen. |
| Slop Urself | 13 | 1 | 12 | Vier passwortgeschützte Profile können die produktive Selbstübernahme nutzen. Acht passwortlose Profile benötigen eine individuelle Eigentumsprüfung. |

Bei Slop haben unter den acht offenen passwortlosen Profilen zwei einen
Eintrag in der Spielerhistorie und zwei einen Eintrag in der Videohistorie.
Diese Summen können dieselben Profile enthalten. Es gibt keine gültige,
unverbrauchte Freigabe für diese acht Profile. Die Historien enthalten die
Projekt-ID, aber keinen bestätigten Hugging-Face-Eigentümer für eine Übernahme.
Die verschlüsselte HF-Verbindung ist zeitlich begrenzt und konnte nach einer
Anmeldung allein per Benutzername neu hergestellt werden. Für die Übernahme
ist daher ein unabhängiger Eigentumsnachweis zum konkreten Profil nötig.
Vorhandene Daten und die persönliche HF-Anforderung bleiben erhalten.

[IT-Worlds-Prüfung](https://github.com/manuelk2607/IT-Worlds/actions/runs/45397308296) ·
[Slop-Urself-Prüfung](https://github.com/manuelk2607/Slop_Urself/actions/runs/45400243124)

## Ursprünglicher Stand vor den Produktionsübernahmen

Stand: 08.11.2026, Europe/Stockholm. Read-only SQL gegen die expliziten
Produktionszweige, keine Schreibzugriffe und keine exportierten Zugangsdaten.
Diese Zahlen beschreiben lokale Konten/Profile, nicht verschiedene Personen.
Gleiche Namen oder E-Mails werden nicht als Zuordnung verwendet.

| Projekt | Lokale Konten/Profile | E-Mail-Verifikation | Bestehende Sitzungen | Inhaltsbeziehungen | Produktive Worlds-Zuordnungen |
| --- | ---: | --- | --- | --- | ---: |
| Music-Worlds | 2 | Gastprofile ohne E-Mail-Identität | Ein Profil mit aktiver serverseitiger Sitzung | 16 Beiträge, 0 Ergebnisse | 0; Mapping-Tabelle fehlt, reserviertes hub_subject überall leer |
| Sprachwelten | 3 | 1 bestätigt; 3 Passwortkonten | Ein Konto mit aktiver nativer Sitzung | 515 Beiträge, 1 Admin-Grant, 0 Lernfortschritte, 0 Hefte | 0; produktiver Cutover nicht aktiviert |
| IT-Worlds | 2 | 0 bestätigt | Ein Konto mit aktiver nativer Sitzung | 17 Fortschrittszeilen | 0; Mapping-Tabelle fehlt |
| Slop Urself | 13 | Keine E-Mail-Identität; 9 ohne Passwort | Signierte Browser-Tokens sind nicht zentral auflistbar; keine Nullbehauptung | 15 Spieler, 4 Runden, 2 Stimmen, 4 Videos | 0; Mapping-Tabelle fehlt |

## Explizite Quellziele

- Music: green-sound-19865298 / br-proud-recipe-b9c8f33h / neondb.
- Sprachwelten: calm-tooth-60944868 / br-delicate-field-b96d9qc4 / sprachspiel.
- IT: lingering-morning-59761503 / br-long-violet-ba34agj1 / IT-Worlds.
- Slop: autumn-leaf-19858358 / br-soft-math-b1efy5s0 / Slop_Urself.

Die Sitzungsauswertung zählt unterschiedliche IDs mit expires_at/expiresAt > now(),
keine Tokens. Verifikation wird als Aggregat aus neon_auth.user gelesen. Slop
zählt ausschließlich NULL/nicht-NULL des Passwortfeldes, ohne Hashwerte zu lesen.
Zeitpunktbezogene Zahlen können sich durch reguläre Nutzung später ändern.

## Erster Slop-Pilot vor der Produktionsübernahme

Zuerst wurde im wiederhergestellten Slop-QA-Zweig br-sparkling-firefly-b1pssf1o
eine betreibergeprüfte Zuordnung angewendet: das ausdrücklich vom
Eigentümer benannte passwortlose Profil Manuel. Die Zielidentität wurde beim
zentralen Aussteller auf bestätigte E-Mail geprüft. Die einmalige Freigabe
bindet exakte Quell-ID, Quellversion und zentralen Aussteller/Subject.
Kein Namens-Automerge und keine allgemeine öffentliche Namensübernahme.

Die Vorschau wurde in echtem PostgreSQL zurückgerollt, anschließend dieselbe
geprüfte Migration dauerhaft nur in QA angewendet. Sechs Quelltabellen sind
vor/nach Anwendung nach Zeilenzahl und Prüfsumme identisch. Zwei konkurrierende
Verbindungen können eine Freigabe nur einmal verbrauchen. Es wird kein Profil
und kein Slop-Passwort neu angelegt. HF-Vault und Generierungsfreigaben bleiben
separat und unverändert. Build 7ec02df und Deploy 42496881577 waren erfolgreich.

Echter Browser: direkter zentraler Anmeldelink, automatische Rückkehr ohne
Passwort/Code/Freigabe, verknüpftes Profil Manuel, Spiel-Lobby. Danach lokale
Abmeldung mit sichtbarem ausgeloggtem Zustand und erneute automatische zentrale
Anmeldung ohne Eingabe; Rückkehr zum gleichen Spielprofil. Dies beweist lokalen
Logout und SSO-Wiederkehr, nicht globale Abmeldung oder produktive Migration.

## Übergang ohne Datenverlust

Die Zuordnung erhält lokale IDs und damit Rollen, Beiträge, Punkte und Lernstände.
Gültige vorhandene lokale Sitzungen bleiben im Übergang nach ihren bestehenden
Regeln verwendbar. Slop akzeptiert nach Zuordnung nur vor der Migration erteilte
signierte Sitzungen bis zum ursprünglichen Ablauf; Refresh verlängert sie nicht.
Neue lokale Username-Logins für zugeordnete Profile werden abgewiesen.

Zentrale Auth-Geheimnisse/Sitzungen müssen in der offiziell unterstützten
Anbieterdatenhaltung bleiben. Die aktuelle Managed-Auth-Verwaltung bietet im
geprüften Vertrag keinen nachgewiesenen allgemeinen Import fremder Sessions
oder Passwort-Hashes. Anleitungen zur früheren Stack-Auth-Instanz belegen das
für Managed Better Auth nicht. Cookies werden weder an andere Hosts kopiert
noch mit einer gemeinsamen workers.dev-Domain geteilt.

Deshalb ist eine vollständige lautlose Übernahme aller bisherigen Anmeldungen
noch nicht nachgewiesen. Vor allem Gast-/Username-Profile ohne verifizierte
Kontaktidentität benötigen eine belastbare Zuordnung zum zentralen Eigentümer.
Eine vorhandene Sitzung kann Eigentumsnachweis sein, ersetzt aber keine
unterstützte zentrale Sitzungsausstellung. Unbestätigte E-Mail-Zustände werden
nicht künstlich auf bestätigt gesetzt. Konten bleiben getrennt, bis der jeweilige
Eigentumsnachweis vorliegt; niemand erhält dadurch fremde Inhalte oder Rechte.

## Weitere Übernahmen und zentrale Kontolöschung

1. **Erledigt: kontrollierte Pilot-Deployment-Rücknahme.** Code 6bf3740,
   vollständige CI 42592633591, Veröffentlichung 42593695422 und abschließender
   externer Ablauf 42593917604 erfolgreich. 15 Dateien beider tatsächlicher
   Laufzeitversionen bei 0 Prozent geprüft, Kandidat bei 100 Prozent und
   Ausgangsversion wiederhergestellt; sechs Quelltabellen identisch. Aktive
   Ausgangsversion fc844a11-1d66-40d6-b7e1-99b6981922f9. Der frühere Abbruch der
   sofortigen Nachkontrolle ist durch begrenzte Zustandsbestätigung behoben.
   Der alte Anbieter-Manifestvergleich bleibt streng; die zusätzliche Prüfung
   verlangt exakten Commit, vollständige Dateiprüfsummen und Laufzeitnachweis.
2. **Erledigt: zentraler Login und projektübergreifende Abmeldung.** Alle vier
   produktiven Projekte wurden im Browser geprüft. In jedem Projekt nutzt ein
   bestätigtes Altprofil weiterhin seine ursprüngliche lokale ID.
3. Die noch offenen Inhaber können die vorhandenen Übernahmedialoge nutzen,
   sobald sie das Altprofil über seine bisherige Anmeldung nachweisen können.
   Fehlt dieser Weg, bleibt die Übernahme bis zum unabhängigen Nachweis gesperrt.
   Vor einer betreibergeführten Einzelübernahme Sicherung und Rücknahme prüfen.
4. **Erledigt: Zentrale Selbstlöschung im Regelbetrieb.** Die QA- und
   Produktionsabnahme löschten je ein synthetisches Konto. Im Produktivtest
   bestätigten alle vier Projekte die Zustellung. Seit dem 10.12.2026 läuft
   die öffentliche Selbstlöschung mit dem projektspezifischen Neon-Schlüssel.
   [Produktionslauf](https://github.com/manuelk2607/Worlds-Hub/actions/runs/48659512714)


## Rücknahmequellen geprüft am 08.11.2026

- [Cloudflare: Versions-Overrides, 0-Prozent-Kandidat und notwendiger Versionsnachweis](https://developers.cloudflare.com/workers/versions-and-deployments/version-overrides/)
- [Cloudflare: Rücknahmen verändern keine gebundenen Datenressourcen](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)
