# Mindlessly — Learning Project Specification

**Version:** 1.0  
**Status:** Verbindliche Produkt-, Didaktik- und Inhaltsgrundlage  
**Geltungsbereich:** Alle Lernprojekte in Lernen → Studium, unabhängig von Fach, Studienniveau oder Prüfungstyp.  
**Zusammenspiel:** Diese Datei definiert, was ein Lernprojekt fachlich und funktional leisten muss. `../DESIGN_GUIDE.md` definiert die visuelle Umsetzung. `docs/LEARNSET_FORMAT_V1.md` beschreibt das Importformat. Bei Widersprüchen gilt für Darstellung der Design Guide, für Lerninhalte und Lernabläufe diese Spezifikation.

## 1. Produktziel

Ein Lernprojekt ist ein vollständiger, quellenbasierter Lern- und Prüfungsarbeitsraum. Es soll Lernende vom ersten Verständnis über aktiven Abruf und Anwendung bis zur realistischen Prüfungsvorbereitung führen.

Ein Lernprojekt ist nicht nur eine Sammlung von Lernkarten oder eine Ablage von Vorlesungsunterlagen. Es muss:
- den relevanten Stoff nachvollziehbar strukturieren;
- Inhalte verständlich erklären und mit Quellen belegen;
- Wissen durch unterschiedliche Aufgabenformate aktiv abrufen lassen;
- Anwendung, Transfer, Analyse und Bewertung trainieren;
- Lernfortschritt ehrlich und differenziert abbilden;
- auf die konkrete Prüfung oder das definierte Lernziel vorbereiten.

Die App importiert und verwaltet vorgefertigte Inhalte. Fachliche Inhalte dürfen beim Import nicht erfunden, stillschweigend ergänzt oder verändert werden.

## 2. Pflichtbestandteile eines vollständigen Lernprojekts

Jedes Lernprojekt muss – soweit für Modul und Prüfung sinnvoll – folgende Bestandteile enthalten. Nicht anwendbare Elemente werden begründet als nicht erforderlich markiert, nicht durch leere Platzhalter simuliert.

| Bestandteil | Mindestanforderung |
|---|---|
| Metadaten | Titel, Beschreibung, Sprache, Niveau, Prüfungstyp und Termin (falls bekannt), Lernaufwand und übergeordnete Lernziele |
| Quellen | Vollständige Quellenliste mit Dateiname/Titel und präzisen Seiten-, Kapitel- oder Folienangaben |
| Themenlandkarte | Alle prüfungsrelevanten Themen, Unterthemen, Lernziele, Voraussetzungen und geschätzter Aufwand |
| Erklärinhalte | Mindestens eine vollständige, verständliche Lerneinheit pro Thema oder klar begründete thematische Bündelung |
| Glossar | Zentrale Fachbegriffe mit eindeutigen Definitionen und Themenzuordnung |
| Fragenpool | Ausreichende, qualitativ unterschiedliche Fragen zu allen Lernzielen |
| Anwendung | Fall-, Transfer-, Vergleichs-, Analyse- oder Bewertungsaufgaben, wenn die Lernziele dies erfordern |
| Prüfungsvorbereitung | Mindestens drei unterschiedliche Prüfungssimulationen, sofern ein Prüfungskontext besteht |
| Abdeckungsmatrix | Nachweis Lernziel → Erklärung → Fragen/Aufgaben → Prüfung |
| Medien | Relevante Originalgrafiken oder fachlich korrekt nachgezeichnete Visualisierungen, sofern sie Verständnis oder Quellenverständnis verbessern |

## 3. Quellenarbeit und fachliche Verlässlichkeit

1. Alle bereitgestellten Materialien werden systematisch ausgewertet: Fließtext, Tabellen, Abbildungen, Diagramme, Modelle, Beispiele, Aufgaben und Randnotizen, soweit lesbar.
2. Quellen werden einzeln erfasst. Fundstellen müssen so genau wie möglich sein: Dokument, Kapitel, Seite oder Folie.
3. Originalaussagen, daraus abgeleitete Erklärungen und ergänzendes Grundlagenwissen werden unterscheidbar gehalten.
4. Externes Grundlagenwissen darf nur ergänzt werden, wenn es fachlich nötig ist und als Ergänzung kenntlich gemacht sowie belegt wird.
5. Widersprüche zwischen Quellen, unleserliche Stellen und fehlende Angaben werden ausdrücklich dokumentiert. Nicht raten.
6. Prüfungsrelevanz wird anhand offizieller Lernziele, Study Guides, Prüfungsinformationen und Lehrmaterialien bestimmt. Nicht belegte Vermutungen werden nicht als Prüfungsstoff dargestellt.
7. Keine Quelle, Seitenzahl, Foliennummer, Musterlösung oder Lehrpersonenaussage erfinden.

## 4. Themenlandkarte und Lernziele

- Die Themenstruktur folgt der fachlichen Logik und den offiziellen Prüfungsinhalten, nicht der zufälligen Reihenfolge von Dateien.
- Jedes Thema besitzt eine stabile ID, einen klaren Titel, eine Beschreibung und überprüfbare Lernziele.
- Voraussetzungen werden nur eingetragen, wenn eine echte fachliche Abhängigkeit besteht.
- Lernziele verwenden beobachtbare Verben, z. B. definieren, erklären, unterscheiden, vergleichen, anwenden, analysieren, beurteilen oder begründen.
- Umfangreiche Themen werden in sinnvolle Unterthemen/Lerneinheiten aufgeteilt. Überschriften innerhalb einer Erklärung sind nicht automatisch eigenständige Themen.
- Jedes Lernziel muss mindestens einer Erklärung und mehreren geeigneten Übungsgelegenheiten zugeordnet sein.

## 5. Aufbau jeder Lerneinheit

Eine vollständige Erklärung soll – soweit fachlich passend – diese Elemente enthalten:

1. **Orientierung:** Worum geht es, warum ist es wichtig und wo liegt es im Gesamtmodul?
2. **Begriffe und Grundlagen:** Definitionen, Voraussetzungen und notwendige Fachsprache.
3. **Systematische Erklärung:** Zusammenhänge, Mechanismen, Modelle, Theorien und Prozessschritte.
4. **Beispiele:** Konkrete, fachlich korrekte Beispiele oder Anwendungsfälle.
5. **Vergleiche und Abgrenzungen:** Ähnliche Konzepte klar voneinander unterscheiden.
6. **Kernaussagen:** Die wichtigsten Punkte strukturiert zusammenfassen.
7. **Fehlvorstellungen:** Typische Verwechslungen und Fehler sichtbar machen.
8. **Merksystem:** Sinnvolle Eselsbrücken, Gedächtnishilfen oder einprägsame Strukturen, ohne Inhalte zu verfälschen.
9. **Quellen:** Fundstellen für die dargestellten Inhalte.

Nicht jedes Thema benötigt künstlich alle Elemente. Die Erklärung muss aber so vollständig sein, dass sie ohne erneutes Lesen sämtlicher Quelldokumente verstanden werden kann. Zusammenfassungen dürfen keine wesentlichen Einschränkungen oder Modellbestandteile unterschlagen.

## 6. Visualisierungen und Medien

- Originalgrafiken, Tabellen und Modelle aus den Unterlagen werden bevorzugt, wenn sie lesbar und rechtlich/technisch verwendbar sind.
- Ist eine Originalgrafik nicht nutzbar, darf sie fachlich korrekt als SVG oder andere geeignete Grafik nachgezeichnet werden. Beziehungen, Begriffe, Reihenfolgen und Gewichtungen müssen erhalten bleiben.
- Jede Visualisierung wird dem passenden Abschnitt zugeordnet und erhält Titel, kurze Erklärung und Quellenangabe.
- Diagramme sollen komplexe Beziehungen erklären, nicht bloß Text dekorieren.
- Gedächtnishilfen und vereinfachte Übersichten sind als solche zu kennzeichnen; sie ersetzen nicht das vollständige Modell.
- Medien müssen mobil lesbar, barrierearm und offline verfügbar sein, soweit sie Bestandteil des Lernprojekts sind.
- Keine leeren Bildflächen, generischen Platzhalter oder erfundenen externen Video-/Bildlinks.

## 7. Fragenpool und Aufgabenqualität

Der Fragenpool muss die Lernziele in angemessener Breite und Tiefe abdecken. Als Richtwert gelten 8–12 unterschiedliche Fragen je kleinerem Themengebiet; große Themen benötigen entsprechend mehr. Qualität und Abdeckung sind wichtiger als eine starre Mindestzahl.

Geeignete Formate – abhängig vom Fach:
- Lernkarten und freie Reproduktion;
- Single- und Multiple-Choice mit plausiblen Distraktoren;
- Richtig/Falsch mit Begründung;
- Kurzantwort und offene Verständnisfragen;
- Lückentext, Zuordnung und Reihenfolge;
- Rechen- oder Dateninterpretationsaufgaben;
- Fallstudien und Szenarien;
- Vergleiche, Analyse, Bewertung und begründete Entscheidungen.

Jede Aufgabe benötigt:
- stabile, eindeutige ID und gültige Themen-/Lernzielzuordnung;
- eindeutige Aufgabenstellung und angemessenen Schwierigkeitsgrad;
- vollständige Musterlösung;
- fachliche Erklärung oder Begründung;
- Quellenverweis, soweit vorhanden;
- bei offenen Aufgaben explizite Bewertungskriterien und zulässige inhaltliche Varianten;
- bei Auswahlfragen plausible, aber klar falsche Distraktoren und geprüfte Antwortindizes.

Keine künstliche Fragenmenge durch bloße Umformulierungen. Aufgaben müssen unterschiedliche Abruf-, Verständnis- und Anwendungshandlungen trainieren.

## 8. Lernablauf in Mindlessly

Der vorgesehene Lernweg verbindet Verstehen, aktiven Abruf und verteilte Wiederholung:

1. **Orientieren:** Projektüberblick, Themenabdeckung, Prüfungstermin und sinnvoller nächster Schritt.
2. **Lesen und verstehen:** Eine vollständige, quellenbasierte Erklärung lesen. Wesentliche Modelle und Visualisierungen befinden sich direkt an der passenden Stelle.
3. **Verständnis prüfen:** Lernende formulieren Antworten zunächst selbst. Musterantworten bleiben bis zum aktiven Aufdecken verborgen.
4. **Vergleichen und reflektieren:** Antwort mit Musterlösung/Erklärung vergleichen und Verständnis einschätzen. Bei geeigneten offenen Aufgaben stehen konkrete Bewertungskriterien bereit.
5. **Aktiv abrufen:** Lernkarten, Quiz und freie Reproduktion nutzen.
6. **Wiederholen:** Fällige Inhalte und wiederkehrende Fehler nach dem bestehenden Spaced-Repetition-System bearbeiten.
7. **Anwenden:** Gemischte Themen, Fallaufgaben, Vergleiche und Transferaufgaben bearbeiten.
8. **Prüfen:** Prüfungssimulationen unter realistischen Bedingungen durchführen und anschließend auswerten.

Die App soll nicht voraussetzen, dass Lernende ein Thema bereits beherrschen, nur weil sie dessen Lernkarten einmal gesehen oder eine Erklärung geöffnet haben. Ein Thema gilt erst nach den definierten aktiven Abruf- und Wiederholungsnachweisen als gesichert.

### Adaptive Successive Relearning

- Fällige Wiederholungen und wiederkehrende Fehler haben Priorität.
- Neue Inhalte folgen der fachlich definierten Themenreihenfolge und expliziten Voraussetzungen.
- Fehlerhafte Antworten werden nach weiteren Aufgaben erneut vorgelegt; wiederholte Fehler erhalten eine erneute Wiederholung am Folgetag.
- Richtige, aber schwierige Antworten werden früher wiederholt als sichere Antworten.
- Sichere Themenbeherrschung setzt erfolgreiche aktive Abrufe an unterschiedlichen Tagen und gemischte Abrufe voraus.
- Start-Feed und Lernprojekt verwenden dieselbe autoritative Wiederholungslogik.
- Bestehende Karten-IDs, Lernverläufe und SRS-Daten bleiben bei Aktualisierungen erhalten.

## 9. Lernstand und Bewertung

Fortschritt darf nicht auf eine einzige Prozentzahl reduziert werden. Mindestens folgende Dimensionen sind fachlich auseinanderzuhalten:

- **Inhaltsabdeckung:** Welche Themen und Lernziele sind im Lernset vorhanden?
- **Bearbeitungsstand:** Welche Erklärungen, Verständnisphasen und Aufgaben wurden bearbeitet?
- **Abrufsicherheit:** Wie zuverlässig kann Wissen ohne Vorlage erinnert werden?
- **Verständnis:** Kann die Person Inhalte in eigenen Worten erklären?
- **Anwendung/Transfer:** Kann sie Wissen auf neue Situationen übertragen und Entscheidungen begründen?
- **Prüfungsleistung:** Wie gut gelingt die Bearbeitung einer repräsentativen Prüfungssimulation?

Offene Übungsfragen sollen – soweit fachlich sinnvoll – einem Kompetenzbereich zugeordnet werden (Wissen, Verständnis, Anwendung oder Analyse/Transfer). Die Lernanalyse zählt je Bereich getrennt:
- beantwortete Aufgaben,
- abgegebene Selbsteinschätzungen,
- vorhandene lokale KI-Bewertungen.

Diese Kennzahlen beschreiben die Übungsabdeckung, nicht automatisch die erreichte Kompetenz. Selbstbewertung, lokale KI-Rückmeldung und offizielle Prüfungsleistung müssen klar unterscheidbar bleiben. Nicht klassifizierte Aufgaben werden nicht stillschweigend einem Bereich zugeschlagen.

Ein einzelner Quizscore, die Lesezeit oder eine Selbsteinschätzung allein beweist keine sichere Beherrschung. Nicht erhobene Fähigkeiten werden als unbekannt behandelt, nicht als bestanden.

### Feedback und KI-Bewertung

- Musterlösungen und Kriterien bleiben die fachliche Referenz.
- Selbsteinschätzung ist transparent als Selbsteinschätzung zu kennzeichnen.
- Wenn lokale KI-Bewertung aktiviert ist, läuft sie über die lokale Ollama-Integration auf dem Rechner. Keine Cloud-KI, keine externe Bewertungs-API und keine Übertragung von Antworten an einen Cloud-Dienst.
- KI-Feedback ist unterstützend und kriteriumsbezogen; es ersetzt keine offizielle Benotung.
- Die Lernantwort bleibt maßgeblich. Bei einer geänderten Antwort muss eine frühere Bewertung als veraltet gelten und neu erstellt werden.
- Ist die lokale KI nicht verfügbar, müssen alle übrigen Lernfunktionen weiter funktionieren.

## 10. Prüfungssimulationen

Wenn das Projekt auf eine Prüfung vorbereitet, sollen mindestens drei unterschiedliche Simulationen angeboten werden:

1. Grundlagen und Verständnis;
2. repräsentative gemischte Prüfung;
3. anspruchsvolle Anwendung und Transfer.

Die tatsächliche Zahl und Dauer richten sich nach Prüfungsformat und Umfang. Simulationen müssen:
- eine plausible Dauer, Aufgabenmischung und Punkteverteilung haben;
- die relevanten Themen und Lernziele angemessen abdecken;
- unterschiedliche Schwierigkeitsgrade enthalten;
- vollständige Musterlösungen und nachvollziehbare Bewertungskriterien besitzen;
- eine offizielle Bestehensgrenze verwenden, falls bekannt, sonst einen klar als Vorschlag gekennzeichneten Wert;
- unterschiedliche Fragenkombinationen nutzen und dürfen nicht dieselbe Prüfung duplizieren.

Die Auswertung soll Stärken und Lücken nach Thema und Aufgabenart sichtbar machen. Bei offenen Antworten werden Punkte anhand expliziter Kriterien nachvollziehbar gemacht.

## 11. Projektübersicht und Navigation

Die Projektseite zeigt zuerst Orientierung und den nächsten sinnvollen Lernschritt:
- Projekttitel und optionaler Prüfungstermin;
- ehrlicher, fachlich ableitbarer Fortschritt;
- Anzahl fälliger Wiederholungen;
- eine primäre Aktion zum Weiterlernen;
- kompakte Schnellzugriffe auf Quiz, Schwächen und Prüfungssimulation;
- Themenübersicht als zentraler Projektinhalt.

Weitere Methoden, Analysen, Prüfungsvorbereitung, Materialien, Lernkartenverwaltung und Entwürfe bleiben erreichbar, aber visuell nachrangig bzw. eingeklappt. Keine doppelten Themenlisten oder mehrfachen Fortschrittsanzeigen. Keine XP-, Level-, Streak- oder Pflicht-Tagesziel-Systeme.

Die konkrete visuelle Gestaltung ist ausschließlich im aktuellen `DESIGN_GUIDE.md` geregelt.

## 12. Technische und datenschutzbezogene Anforderungen

- Lernprojekte und Fortschritt müssen lokal-first funktionieren.
- Import und Aktualisierung dürfen bestehende Antworten, Karten-IDs, Wiederholungsdaten, offene Antworten, Prüfungsversuche und sonstige Lernstände nicht unbeabsichtigt überschreiben.
- Kursrevisionen müssen inhaltliche Änderungen erkennbar machen und Lernfortschritt soweit möglich erhalten.
- Medien, die für Erklärungen benötigt werden, müssen offline verfügbar sein.
- KI-Bewertung bleibt lokal über Ollama; keine Cloud-Bewertung hinzufügen.
- Fehler bei optionalen Diensten dürfen Lesen, Lernen, Speichern und Wiederholen nicht blockieren.
- Neue Datenfelder benötigen stabile IDs/Versionierung und Regressionstests.
- Jede Änderung am Lernset-Format muss Rückwärtskompatibilität und bestehende Imports berücksichtigen.

## 13. Qualitätsprüfung vor Freigabe

Ein Lernprojekt darf erst als vollständig geprüft gelten, wenn folgende Kontrollen bestanden sind:

- [ ] Alle bereitgestellten Quellen wurden erfasst und ausgewertet.
- [ ] Quellenkonflikte, Lücken und unleserliche Stellen sind dokumentiert.
- [ ] Alle offiziellen Lernziele sind in der Themenlandkarte enthalten.
- [ ] Jedes Lernziel ist einer Erklärung und geeigneten Aufgaben zugeordnet.
- [ ] Alle Erklärungen sind fachlich korrekt, verständlich und ausreichend vollständig.
- [ ] Modelle, Tabellen und relevante Originalgrafiken sind eingebunden oder begründet ausgelassen.
- [ ] Jede Visualisierung ist korrekt zugeordnet, beschriftet und belegt.
- [ ] Fragenpool deckt Wissen, Verständnis und – soweit relevant – Anwendung/Transfer ab.
- [ ] Musterlösungen, Antwortoptionen, Indizes und Bewertungskriterien wurden geprüft.
- [ ] Prüfungssimulationen sind verschieden, repräsentativ und vollständig lösbar.
- [ ] Abdeckungsmatrix ist vollständig und verweist nur auf existierende IDs.
- [ ] Import- und Aktualisierungstests bestätigen den Erhalt vorhandener Lernstände.
- [ ] Offline-Verfügbarkeit der relevanten Inhalte und Medien wurde geprüft.
- [ ] Keine Cloud-KI-Bewertung oder unbelegte externe Abhängigkeit wurde eingeführt.

Ein nicht geprüfter Punkt wird als offen ausgewiesen. Die Dokumentation darf keine bestandene Prüfung behaupten, wenn sie nicht durchgeführt wurde.

## 14. Bereits implementierte Funktionen und Grenzen

Die folgenden Funktionen sind im Projektstand von Januar 2027 dokumentiert bzw. umgesetzt; konkrete Verfügbarkeit muss bei Änderungen am Code erneut geprüft werden:

- Kompakte Lernprojektübersicht und Themen-Akkordeon.
- Leseorientierter Themenstart mit vollständiger Erklärung und Verständnisfragen.
- Antwortvergleich mit verborgener Musterlösung und anschließender Selbsteinschätzung.
- Adaptive Successive Relearning mit fälligen Wiederholungen, Fehlerwiederholung und Themenstufen.
- Interaktive offene Übungsfragen mit lokal gespeicherten Antworten und Kriterien.
- Lokale Ollama-Bewertung für unterstützte offene Übungsantworten.
- Zeitgesteuerte Prüfungssimulationen mit Freitextantworten, Autosave/Resume und kriteriumsbasierter Selbsteinschätzung.
- Medien-/SVG-Einbindung in Themeninhalte und Offline-Caching.

Nicht automatisch daraus ableiten: KI-Bewertung in jedem Fragetyp oder jeder Prüfungssimulation, automatische fachliche Korrektur des Lernsets, Dozentenbewertung oder eine vollständig getrennte Messung aller Kompetenzdimensionen. Solche Fähigkeiten gelten erst nach expliziter Implementierung und Test als vorhanden.

## 15. Zuständige Dokumente

- `LEARNING_PROJECT_SPEC.md` — verbindliche Produkt-, Didaktik- und Qualitätsanforderungen.
- `DESIGN_GUIDE.md` — verbindliche visuelle Gestaltung.
- `../DESIGN_SYSTEM.md` — gemeinsame Design-Tokens und übergreifende UI-Grundlagen; bei Konflikten gilt der Design Guide.
- `docs/LEARNSET_FORMAT_V1.md` — technisches Importformat und tatsächlich verwendete Erweiterungsfelder.
- `docs/LEARNSET_CREATION_PROMPT.md` — Prompt zur Erstellung vollständiger Lernsets.
- `../AGENTS.md` — Arbeitsregeln für künftige Entwicklungsarbeiten.
