# Umsetzungsplan für Knowledge und Trivia

Stand 27.12.2026 · Planung freigegeben. Grundlage sind die [Architektur](ARCHITECTURE.md) und die [Abnahmekriterien](ACCEPTANCE.md). Geo Worlds bleibt die erste neue World gemäß freigegebenem Plan. Die hier beschriebenen Pakete beginnen nach separatem Umsetzungsauftrag.

## Gemeinsame Infrastruktur

Der Auftrag zur gemeinsamen Infrastruktur beginnt mit dem [Auth-SDK und seinen Integrationsverträgen](INTEGRATION.md). Das betrifft neue eigenständige Worlds und später auch den Spiele-Worker. Die vier produktiven Worlds behalten ihre getesteten Paketstände und Migrationen. P0 für Knowledge und Trivia samt redaktionellen Testbeständen ist zurückgestellt.

## Getrennte MVPs

**Knowledge · World Mix.** Ein DE/EN-Soloquiz mischt Fragen aus mindestens zwei freigegebenen Worlds. Startanbieter sind IT-Worlds und Sprachwelten. Richtwert je World sind 20 freigegebene, in beiden Sprachen verfügbare Textfragen. Jede Auflösung zeigt Fachgebiet, Erklärung und Weiterführung in der Quell-World. Die Knowledge Map zeigt belegte Versuche je Fach sowie einen einfachen Wiedereinstieg in ein schwächeres Thema. Solo ist als Gast spielbar. Konto und serverseitiger Lernstand sind optional. Die World-Mix-Abnahme hängt an redaktionell freigegebenen Textpaketen beider Anbieter. Geo Worlds wird später über denselben Vertrag aufgenommen.

**Trivia · Classic Pub Quiz.** DE/EN-Solo, kuratierte Textfragen, Kategorien und zwei feste Runden, automatisierte Wertung und verständliche Auflösung. Richtwert sind 60 geprüfte Fragen in beiden Sprachen, aus zunächst sechs Kategorien. Als erste Erweiterung dient ein moderierter privater Live Pub Quiz mit authentifiziertem Host, fester Vorlage, Handy-Teilnahme für Gäste per befristetem Raumcode. Richtwert sind zwölf Teilnehmer pro Raum. Host schließt Antworten, löst auf und veröffentlicht Zwischen- und Endstand. Teamverwaltung, Tie-Breaker, freie Editor-Konfiguration, Medien und öffentlicher Raumzugang folgen separat. Classic Pub Quiz erscheint zuerst. Der private Live Pub Quiz folgt als eigene Freigabe.

## Pakete und Abhängigkeiten

| Paket | Voraussetzung und Ergebnis | Verifikation | Technischer Aufwand |
|---|---|---|---:|
| P0. Verträge und Inhalte | Separater Umsetzungsauftrag. Paket- und Frageformat, Testpakete aus IT-Worlds und Sprachwelten, eigener Trivia-Bestand; Auth-Version und Rollen festlegen. | Gültige, ungültige und zurückgezogene Versionen prüfen. Mindestens je ein vollständiger DE/EN-Spieltestbestand aus beiden Quellen und Trivia. | 2–3 Tage |
| P1. Gemeinsame Engine und Trivia Solo | P0. Serververtrag, Auswahl und Wertung für Text-MC, zwei getrennte Routen mit Hub-Einstieg. Eigenständig spielbares Trivia. | Regeltests, Antwortprojektion ohne Lösungen, Tastatur-/Mobilablauf, keine Quell-API im Match. | 3–5 Tage |
| P2. Knowledge World Mix und Map | P0/P1, freigegebene Pakete aus IT-Worlds und Sprachwelten, geprüfter Auth-Lebenszyklus vor Synchronisierung. Anzeigen, Wiederholen und optionaler geräteübergreifender Lernstand. | Zweite World über Registry, Quellausfall, Rollback des Pakets, zwei Konten/Geräte, getrennte Kennzahlen. | 3–5 Tage |
| P3. Privater Live Pub Quiz | P1 und geprüfter Gastzugang per Raumcode. Die Veröffentlichung folgt auf die Freigabe von Classic Pub Quiz. Transportvergleich mit fester Teilnehmergrenze, Host und Handy, Antwort-Freigabe, Zwischen- und Endstand. | Lastvergleich, Konkurrenztests, Abbruch, Reconnect, Ablauf, Hostberechtigungen und Budget. Separat abschaltbare Freigabe. | 6–10 Tage |
| P4. Freigabe und Betriebsnachweis | Entsprechendes Produktpaket. Tests, Vorschau, Spielstände/Löschung, Restore und Rollback prüfen. Neue Hub-Einstiege projektweise freigeben. | Relevante Tests, Typprüfung, Build, Browser- und Quota-Nachweise nach [ACCEPTANCE.md](ACCEPTANCE.md). | 2–4 Tage |

Richtwert **10–17 technische Tage für beide Solo-MVPs**, zusätzlich **6–10 Tage für privates Live-Spiel**. Redaktion, Freigaben, Geo-Entwicklung und fachliche Übersetzung sind separat. Pro Paket Scope und Abnahme festhalten, relevante Prüfungen einmal ausführen und PROGRESS.md aktualisieren. Keine Migration in Bestands-Worlds für den Start. Für neue produktive Persistenz additive Migration, Wiederherstellungspunkt, Vorschau mit synthetischen Konten und Wiederherstellungsprobe. Betriebliche Freigabe erst bei nachgewiesenen Account-Quoten und deaktivierbaren Einzelfunktionen.

## Gemeinsame Roadmap nach den MVPs

| Stufe | Knowledge | Trivia | Gemeinsam |
|---|---|---|---|
| 1. Wiederkehrendes Solo | Daily Challenge, Knowledge Marathon und Survival Quiz. Adaptive Wiederholung mit transparenten Regeln, Empfehlungen und kleine redaktionelle Querverbindungs-Pakete. | Daily Trivia, Speed Trivia und Survival. Schätzfragen und Freitext mit Alias- oder Host-Wertung. Weitere Kategorien für Sport, Popkultur, Unterhaltung, Essen und Getränke, Gesellschaft, Mythologie, Alltag, Marken, Kuriositäten, Rekorde und aktuelle Ereignisse nach redaktioneller Kapazität. | Tagesseed mit expliziter Zeitzone, feste Regelversion, Abgleich freigegebener DE/EN-Inhalte. |
| 2. Private Gruppen | Knowledge Duel asynchron, danach synchrone Duelle und Team Battle auf validiertem Raumvertrag. | Live Pub Quiz ausbauen, Team Trivia, Party Trivia und Trivia Duel. Präsentation für TV/Beamer, Teamverwaltung, Finale und Tie-Breaker. | Reconnect, Raum-Ablauf, private Einladungen und serverautoritatives Scoring. Freundeslisten erst bei belegtem Bedarf. |
| 3. Redaktion und Wettbewerb | Mehrfach referenzierte interdisziplinäre Aufgaben, zusätzliche Herstellerpakete, World Championship mit Regeln und fair vergleichbaren Paketen. | Custom Quiz mit konfigurierbaren Runden, Kategorien, Schwierigkeit, Zeitlimits und Punkten. Veranstaltungen speichern, privat teilen und wiederverwenden. Bild, Audio, Reihenfolge und Zuordnung als getrennt abnehmbare Erweiterungen. | Versionierte Ereignisse für globale Achievements und getrennte Bestenlisten. Öffentliche Community und Matchmaking erst bei Moderation, Missbrauchsschutz, ausreichender Nachfrage und nachgewiesenem Budget. |

## Entschieden

- **Trivia-Freigaben.** Classic Pub Quiz zuerst, privater Live Pub Quiz direkt danach als eigene Freigabe. Knowledge hat einen eigenen Freigabetermin, sobald beide Startpakete bereit sind.

- **Private Gäste.** Für den Host ist ein Worlds-Konto erforderlich. Gäste spielen per Raumcode und befristeter Sitzung mit. Persönliche Statistiken und Ranglisten setzen ein Worlds-Konto voraus.

- **Knowledge-Startanbieter.** IT-Worlds und Sprachwelten liefern die ersten redaktionell freigegebenen Textpakete. Geo Worlds folgt später über dieselbe Schnittstelle.

- **Betrieb.** Ein gemeinsamer Spiele-Worker mit eigenem Release, getrennt vom Hub- und Identitätsbetrieb. Knowledge und Trivia bleiben separate Module mit eigenen Daten und Regeln. Die nachgewiesene Reserve im Free-Tier ist Freigabekriterium.

## Vor der späteren Veröffentlichung

- Verantwortliche für die beiden Wissenspakete und die Trivia-Redaktion benennen. Den Live-Transport anhand des vereinbarten Lastprofils entscheiden. Produktionsinfrastruktur, Inhaltsimport und Live-Veröffentlichung separat freigeben.
