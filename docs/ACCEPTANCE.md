# Abnahme für Knowledge und Trivia

Freigegebene Planung vom 27.12.2026. Alle Kriterien stehen zur Prüfung während der späteren Umsetzung aus. Bereits belegte Hub-Funktionen dokumentiert die [Produktionsabnahme](VERIFICATION.md).

## Gemeinsam · Release-Gates

- Ein Einstieg je Bereich funktioniert von der Hub-Navigation zum gemeinsamen Spiele-Worker und zurück. Beide Bereiche lassen sich einzeln deaktivieren. Die Bereitstellung des Spiele-Workers erfordert keinen neuen Hub-Release. Worlds-SSO, DE/EN-Sprache und vorhandene Projekte bleiben funktionsfähig. Private Routen und APIs sind vom öffentlichen Suchindex ausgeschlossen. Abmeldung, Passwortwechsel und Kontolöschung werden für den hinzugekommenen Empfänger mit zwei getrennten Testidentitäten abgenommen.
- Vereinbarte Vertragstests beweisen, dass Lösungsdaten erst nach Freigabe in der Nutzeransicht erscheinen. Der Server wertet Antworten anhand der Frage- und Regelrevision. Duplikate, wiederholte Übermittlung und konkurrierende Aktionen erzeugen kein doppeltes Ergebnis. Berechtigungen verhindern fremde Profile, Versuche, Räume und Templates.
- Beide Sprachen bestehen manuelle Tastatur- und Mobilabläufe bei 320 Pixel Breite sowie Desktop- und Screenreader-Stichproben. Fokus, Fehlermeldungen, Auflösung und Zwischenstände sind zugänglich. Ein Wechsel der UI-Sprache erhält Anmeldung und Zustand. Nutzergenerierte Inhalte behalten ihre Sprache.
- Jede freigegebene Frage hat belastbare Belege, Lizenz und Prüfdaten für beide Sprachfassungen. Testfälle blockieren Duplikate, fehlende Rechte, falsche Antwortschlüssel, unterstützungslose Schemaversionen und abgelaufene Fragen. Rückzug ist im Spiel wirksam. Die betreffende Quelle und Fassung bleiben im redaktionellen Nachweis identifizierbar.
- Tests, Typprüfung und Build bestehen. Eine begrenzte Vorschau und ein Produktions-Smoke-Test je freigegebenem Modus belegen den Nutzerpfad. Freikontingente werden gegen den **bestehenden Account-Verbrauch** gemessen. Erst bei ausreichender Reserve freigeben. Der vorherige Worker-Stand, kompatible Paketstände und der Wiederherstellungspunkt sind dokumentiert. Eine Freigabe kann je Spielmodus zurückgenommen werden.

## Knowledge · MVP

- World Mix mischt mindestens zwei Fachgebiete aus den freigegebenen IT-Worlds- und Sprachwelten-Paketen. Sprachfragen behalten ihre Zielsprache beim Wechsel der Oberfläche. Ein zusätzlicher kompatibler Anbieter lässt sich über Registrierung und Paketfreigabe aufnehmen, ohne Hub-Code zu ändern. Schemafehler, nicht registrierte Quellen, Quellausfälle und Rückzüge blockieren fehlerhafte Fragen und erhalten den nutzbaren Bestand.
- Nach der Auflösung erscheinen Quelle, Erklärung und Lernangebot der richtigen World. Die Map unterscheidet geübte, noch unbelegte und schwächere Themen. Gezielte Wiederholung nutzt registrierte Lernziele, auch nach Ergänzung eines Anbieters.
- Spielstart funktioniert ohne Konto. Kontobasierter Fortschritt erscheint nach Anmeldung auf einem zweiten Gerät. Eine Übernahme von Gastversuchen ist bei diesem MVP kein impliziter Seiteneffekt. Wenn später angeboten, erfordert sie Bestätigung und führt bei Retry zu keinem Duplikat. Ein zweites Konto sieht weder fremden Lernstand noch fremde Empfehlungen. Trivia-Wertungen verändern die Map nicht.

## Trivia · MVP

- Classic Pub Quiz lässt sich mit einem ausschließlich für Trivia freigegebenen DE/EN-Bestand komplett spielen. Kategorien, Zwischenstände, Ergebnis und Auflösungen stimmen für korrekte, falsche und ausgelassene Antworten. Knowledge oder Anbieter-Ausfälle ändern diesen Bestand nicht.
- Anonyme Solospiele benötigen keine Registrierung. Falls Konten für Historie genutzt werden, sind Trivia-Ergebnisse getrennt abrufbar und ändern weder World- noch Knowledge-Lernstände.

## Privates Live Pub Quiz · eigener Release-Gate

- Der Host meldet sich über Worlds an und öffnet einen privaten Raum. Gäste treten im Mobilbrowser ohne Worlds-Konto per befristetem Raumcode bis zur festgelegten Obergrenze bei. Der Code gilt für genau einen Raum. Gäste sehen ihren Punktestand im Raum. Am Ende entsteht für sie weder ein dauerhaftes Profil noch ein Eintrag in einer persönlichen Statistik oder Rangliste. Fremde, gesperrte und abgelaufene Mitglieder können weder teilnehmen noch private Daten sehen.
- Der Host öffnet, schließt und löst Runden auf. Eingaben an zwei Smartphones und einem Desktop erscheinen mit korrektem Zwischen- und Endstand. Eine aktivierte Präsentationsansicht ist lesbar und hat ausschließlich Leserechte. Antworten nach der Frist sowie doppelte Antworten können die Wertung nicht überschreiben.
- Im vereinbarten Lastprofil werden aktive Räume, vier Lastfälle (Normalbetrieb, Antwortspitze, Reconnect und Host-Abbruch), p95-Aktualisierung, Fehlerquote und Cloudflare-/Neon-Verbrauch erfasst. Vorschlag für den ersten Piloten sind zwei gleichzeitige Räume à zwölf Personen und p95 unter 1,5 s für Zustandsupdates im Zielnetz. Ausschlaggebend sind korrekter Reconnect ohne Verlust akzeptierter Antworten, konsistente Fristen und ausreichend Betriebsreserve. Wirksame Raumlimits und Rücknahme werden vor Veröffentlichung geprüft.
