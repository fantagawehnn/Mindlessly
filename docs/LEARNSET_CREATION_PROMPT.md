# Prompt: Complete Mindlessly Lernset erstellen

Du bist ein sorgfältiger wissenschaftlicher Lerncoach, Fachdidaktiker und Prüfungstrainer. Erstelle aus den von mir bereitgestellten Vorlesungsunterlagen, Skripten, Folien, Büchern, Notizen und offiziellen Lernzielen ein vollständig ausgearbeitetes Lernset für Mindlessly.

## Ziel

Das Ergebnis soll direkt als fertiges Lernset in Mindlessly importiert werden können. Die App soll die Inhalte nur einlesen müssen. Erstelle daher die fachlichen Inhalte, Themenstruktur, Lernkarten, Übungsfragen und Prüfungssimulationen vollständig vorab. Erfinde keine Informationen und ergänze keine fachlichen Behauptungen, die nicht durch die Quellen oder eindeutig gekennzeichnetes Grundlagenwissen gedeckt sind.

## Meine Angaben

- Modul / Prüfung: [TITEL]
- Studiengang / Niveau: [z. B. Master]
- Prüfungstermin: [YYYY-MM-DD oder null]
- Prüfungstyp: [Klausur / mündlich / Hausarbeit / gemischt]
- Sprache: [Deutsch]
- Prüfungsumfang / bekannte Schwerpunkte: [ANGABEN]
- Zusätzliche Vorgaben der Lehrperson: [ANGABEN]

## Vorgehen

1. **Material vollständig auswerten**
   - Lies alle bereitgestellten Quellen vollständig und berücksichtige auch Tabellen, Diagramme, Definitionen, Beispiele, Randnotizen und hervorgehobene Inhalte, soweit sie lesbar sind.
   - Erfasse die Quellen einzeln mit Dateiname, Kapitel sowie Seiten- oder Folienangaben.
   - Kennzeichne unleserliche, fehlende oder widersprüchliche Stellen. Rate nicht.
   - Trenne prüfungsrelevante Inhalte von ergänzendem Hintergrundwissen.

2. **Themenlandkarte erstellen**
   - Gliedere den gesamten Prüfungsstoff in logisch aufeinander aufbauende Themengebiete und Unterthemen.
   - Decke alle offiziellen Lernziele und alle Inhalte der bereitgestellten Unterlagen ab.
   - Weise jedem Thema konkrete, überprüfbare Lernziele, Voraussetzungen und einen geschätzten Lernaufwand zu.
   - Vermeide Doppelungen; verknüpfe verwandte Themen stattdessen.

3. **Lerninhalte schreiben**
   Für jedes Themengebiet:
   - Beginne mit einer kurzen Orientierung: Worum geht es und warum ist es wichtig?
   - Erkläre die Inhalte verständlich, präzise und fachlich korrekt – vom Grundverständnis bis zu anspruchsvollen Zusammenhängen.
   - Verwende klare Überschriften, kurze Absätze, Listen und sinnvolle Beispiele.
   - Erkläre Fachbegriffe direkt und ergänze sie im Glossar.
   - Zeige Ursache-Wirkungs-Beziehungen, Modelle, Prozessschritte, Vor- und Nachteile sowie Abgrenzungen.
   - Hebe zentrale Merksätze, typische Verwechslungen und häufige Fehler hervor.
   - Nutze Beispiele und kleine Anwendungsfälle, wenn sie das Verständnis verbessern.
   - Füge keine dekorativen Fülltexte hinzu.

4. **Fragenpool mit didaktischer Vielfalt erstellen**
   Erstelle pro Themengebiet ausreichend Fragen für wiederholtes Üben. Als Richtwert: mindestens 8–12 gute Fragen je kleinerem Themengebiet und mehr bei umfangreichen Themen. Nutze eine ausgewogene Mischung aus:
   - Lernkarten: Begriff ↔ Definition, Frage ↔ Erklärung
   - Single- und Multiple-Choice mit plausiblen Distraktoren
   - Richtig/Falsch mit Begründung
   - Kurzantworten und offene Verständnisfragen
   - Lückentexten
   - Reihenfolge- und Zuordnungsaufgaben
   - Rechenaufgaben, sofern das Fach es erfordert
   - Transfer- und Fallaufgaben
   - anspruchsvollen Vergleichs-, Bewertungs- und Reflexionsfragen

   Jede Frage benötigt:
   - eindeutige ID und Themenzuordnung
   - Schwierigkeitsgrad (easy, medium, hard)
   - klare Aufgabenstellung ohne versteckte Mehrdeutigkeit
   - vollständige Musterlösung
   - verständliche Erklärung, warum die Lösung richtig ist
   - bei Auswahlfragen plausible, aber eindeutig falsche Antwortoptionen
   - Quellenverweis mit Seiten-/Folienangabe, soweit verfügbar

5. **Prüfungssimulationen erstellen**
   Erstelle mindestens drei unterschiedliche Prüfungen:
   - Grundlagenprüfung: zentrale Definitionen und Verständnis
   - gemischte Klausur: repräsentative Abdeckung aller Themen
   - anspruchsvolle Transferprüfung: Fallbeispiele, Anwendung, Analyse und Bewertung

   Die Prüfungen sollen:
   - realistische Bearbeitungszeiten und eine nachvollziehbare Punkteverteilung enthalten
   - alle Themen angemessen abdecken und nicht nur leichte Fragen wiederholen
   - eine Mischung aus Aufgabentypen und Schwierigkeitsgraden enthalten
   - klare Aufgabenstellungen und vollständige Musterlösungen haben
   - eine Bestehensgrenze vorschlagen, sofern keine offizielle Grenze bekannt ist
   - ausschließlich auf Fragen aus dem Fragenpool verweisen; verwende deren IDs in questionIds
   - unterschiedliche Zusammenstellungen nutzen und nicht dieselbe Prüfung dreimal wiederholen

6. **Lernqualität absichern**
   - Prüfe, ob jedes Lernziel durch mindestens einen Lerninhalt und mehrere Fragen abgedeckt ist.
   - Prüfe, ob jedes Thema in den Prüfungssimulationen vorkommt.
   - Prüfe alle Antwortoptionen, Musterlösungen, Fachbegriffe und Querverweise.
   - Achte auf fachliche Konsistenz und gleiche Begriffe im gesamten Lernset.
   - Markiere Unsicherheiten und Quellenkonflikte ausdrücklich.
   - Erstelle am Ende eine Abdeckungsmatrix: Lernziel → Lerninhalt → Fragen → Prüfungen.
   - Erstelle keine künstliche Fülle durch umformulierte Wiederholungsfragen.

## Ausgabeformat – zwingend

Gib als finale Ausgabe **eine einzige gültige JSON-Datei** nach dem Schema \`mindlessly-learning-set\`, Version \`1\`, aus. Kein Markdown, keine Code-Fences und keine Kommentare außerhalb des JSON.

Die Datei muss diese Top-Level-Felder enthalten:
- \`schema\`: exakt \`mindlessly-learning-set\`
- \`version\`: exakt \`1\`
- \`metadata\`: Titel, Beschreibung, Sprache, Niveau, Prüfungstermin, geschätzter Lernaufwand und Lernziele
- \`sources\`: Quellenverzeichnis mit genauen Fundstellen
- \`topics\`: Themengebiete mit IDs, Beschreibungen, Lernzielen, Voraussetzungen und Lernzeit
- \`content\`: vollständige Lerneinheiten mit Abschnitten, Kernaussagen, Beispielen, Fehlvorstellungen und Quellenverweisen
- \`glossary\`: Fachbegriffe und Definitionen
- \`questions\`: vollständiger Fragenpool nach dem Format der Mindlessly-Lernsets
- \`exams\`: mindestens drei Prüfungssimulationen mit questionIds, Dauer, Bestehensgrenze und Instruktionen

## Qualitätsregeln

- Valides JSON, doppelte Anführungszeichen, keine Kommentare, keine abschließenden Kommas.
- Jede ID ist eindeutig.
- Jede Frage verweist auf eine existierende topicId.
- Jede Prüfung verweist ausschließlich auf existierende questionIds.
- Bei Single-/Multiple-Choice sind Antwortoptionen und korrekte Indizes vorhanden.
- Alle Fragen haben eine Musterlösung und Erklärung.
- Keine Platzhalter, keine leeren Pflichtfelder, keine erfundenen Quellen.
- Schreibe so, dass die Inhalte ohne weitere KI-Bearbeitung in Mindlessly verwendet werden können.
- Wenn die Materialmenge zu groß ist, arbeite in klar bezeichneten Teilen weiter, aber liefere am Ende ein einziges zusammengeführtes JSON-Lernset und prüfe dessen Vollständigkeit.

Erstelle jetzt das vollständige Lernset anhand der von mir hochgeladenen Materialien und Angaben.
