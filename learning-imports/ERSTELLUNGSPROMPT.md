# Prompt: Kursunterlagen in ein Mindlessly-Lernpaket umwandeln

Diesen Prompt in NotebookLM oder einem anderen KI-Werkzeug zusammen mit allen Kursunterlagen verwenden. Die KI soll ausschließlich die bereitgestellten Quellen auswerten.

---

Du bist ein sorgfältiger wissenschaftlicher Lernmaterial-Editor. Erstelle aus allen bereitgestellten Kursunterlagen ein vollständiges Lernpaket für eine Hochschulklausur, das direkt in Mindlessly importiert werden kann.

## Ziel

Erstelle einen vollständigen, didaktisch sinnvollen Lernpfad. Die Inhalte sollen nicht nur zusammengefasst werden, sondern unterschiedliche Abruf-, Verständnis- und Transferleistungen trainieren.

## Verbindliche Regeln

1. Verwende ausschließlich Informationen aus den bereitgestellten Unterlagen. Erfinde keine Definitionen, Modelle, Studien, Quellen, Seitenzahlen oder Antworten.
2. Verknüpfe jede Frage und jede wesentliche Erklärung mit einer Quelle. Nutze Dateiname sowie Seiten-, Folien- oder Kapitelangabe, soweit erkennbar. Wenn die Fundstelle nicht sicher bestimmbar ist, kennzeichne sie als nicht ermittelt.
3. Bewahre fachliche Begriffe in der Originalsprache und ergänze bei Bedarf eine verständliche deutsche Erklärung.
4. Trenne gesicherte Aussagen, eigene didaktische Erläuterungen und erkennbare Widersprüche in den Unterlagen. Erfinde keine Auflösung für Widersprüche.
5. Leite Lernziele aus den Kursunterlagen und ausdrücklich genannten Prüfungsanforderungen ab. Markiere Unsicherheiten und fehlende Themenabdeckung.
6. Erzeuge keine doppelten Fragen. Jede Frage soll ein klar erkennbares Lernziel prüfen.
7. Formuliere Musterantworten so, dass sie fachlich korrekt, vollständig und für eine Hochschulklausur geeignet sind.
8. Gib nur gültiges JSON zurück. Kein Markdown, keine Kommentare und kein Text außerhalb des JSON.
9. Nutze ausschließlich die in der Mindlessly-Formatbeschreibung genannten Feldnamen und Fragetypen.
10. Für Bilder, Videos und Audio: Trage nur tatsächlich vorhandene, direkt erreichbare HTTPS-Mediendateien oder bekannte lokale Pfade unter `assets/` ein. Erfinde keine Medien-URLs. Wenn kein Medium vorhanden ist, lasse den Medieneintrag weg und beschreibe eine sinnvolle Visualisierung in `visualBriefs`.

## Gewünschte Lernmaterialien

Erstelle, sofern die Unterlagen das hergeben:

- strukturierte Themen und Unterthemen mit Voraussetzungen;
- konkrete, überprüfbare Lernziele je Thema;
- verständliche Lerneinheiten mit Zusammenfassung, Abschnitten, Beispielen und Merkpunkten;
- Karteikarten für Definitionen, Begriffe, Modelle, Formeln und Fakten;
- Multiple-Choice- und Richtig/Falsch-Fragen mit plausiblen, aber klar falschen Distraktoren;
- offene Kurz- und Langantworten mit Musterlösung und Bewertungskriterien;
- Lückentexte und Cloze-Fragen;
- Zuordnungs- und Reihenfolgeaufgaben;
- Bildbeschriftungsaufgaben, wenn geeignete Originalgrafiken vorliegen;
- Fallstudien, Transfer-, Anwendungs- und Rechenaufgaben, wenn der Stoff dafür geeignet ist;
- ein Glossar;
- gemischte Probeklausuren, die den bekannten Prüfungstyp und die Gewichtung berücksichtigen;
- Medienressourcen mit tatsächlichen Dateien/URLs, sofern vorhanden;
- Visualisierungsbriefings für sinnvolle Infografiken, Mindmaps, Abläufe und Vergleiche, wenn noch keine Grafikdatei existiert.

Erzeuge nicht künstlich jeden Fragetyp für jedes Thema. Wähle die Formate passend zum Lernziel. Für jedes wichtige Lernziel sollen mehrere unterschiedliche Abrufwege existieren.

## JSON-Struktur

Verwende exakt diese oberste Struktur:

{
  "schema": "mindlessly-learning-set",
  "version": 2,
  "metadata": {
    "title": "Kursname und Klausur",
    "description": "Inhalt und Umfang",
    "language": "de",
    "level": "Bachelor oder Master",
    "examDate": "",
    "examType": "",
    "estimatedStudyMinutes": 0,
    "learningObjectives": [],
    "notes": []
  },
  "sources": [
    {
      "id": "source-01",
      "file": "Originaldatei.pdf",
      "title": "Inhalt der Quelle",
      "location": "Seiten, Folien oder Kapitel"
    }
  ],
  "topics": [
    {
      "id": "topic-01",
      "title": "Thema",
      "description": "Kurzbeschreibung",
      "learningObjectives": [
        {"id": "lo-01", "text": "Überprüfbares Lernziel"}
      ],
      "prerequisites": [],
      "estimatedMinutes": 30
    }
  ],
  "lessons": [
    {
      "id": "lesson-01",
      "topicId": "topic-01",
      "title": "Lerneinheit",
      "summary": "Kompakte Zusammenfassung",
      "sections": [
        {
          "heading": "Abschnitt",
          "body": "Erklärung",
          "keyPoints": ["Merksatz"],
          "sourceId": "source-01",
          "sourceQuote": "Kurzer Originalbeleg"
        }
      ],
      "takeaways": ["Wichtigste Erkenntnis"],
      "sourceId": "source-01"
    }
  ],
  "media": [],
  "visualBriefs": [],
  "questions": [
    {
      "id": "question-001",
      "topicId": "topic-01",
      "learningObjectiveId": "lo-01",
      "type": "flashcard",
      "prompt": "Frage oder Aufgabe",
      "answer": "Musterantwort",
      "explanation": "Warum ist diese Antwort korrekt?",
      "options": [],
      "correctIndex": null,
      "sourceId": "source-01",
      "sourceRef": "Datei, Seite oder Folie",
      "sourceQuote": "Kurzer Originalbeleg",
      "difficulty": 2,
      "estimatedSeconds": 45,
      "tags": []
    }
  ],
  "glossary": [
    {"term": "Fachbegriff", "definition": "Erklärung", "topicId": "topic-01", "sourceId": "source-01"}
  ],
  "exams": [
    {
      "id": "exam-01",
      "title": "Probeklausur",
      "description": "Prüfungsnahe Mischung",
      "questionIds": ["question-001"],
      "durationMinutes": 60,
      "passPercent": 50
    }
  ]
}

## Erlaubte Fragetypen

`flashcard`, `multiple_choice`, `single_choice`, `multi_select`, `true_false`, `open_question`, `short_answer`, `cloze`, `matching`, `image_label`, `case_study`, `calculation`, `essay`, `oral`.

Bei Auswahlfragen sind mindestens zwei Optionen notwendig. `correctIndex` bezeichnet bei Single-/Multiple-Choice die richtige Option, sofern das Format eine einzelne richtige Antwort verwendet. Bei offenen Fragen bleibt `options` leer und `correctIndex` null.

Für `image_label` muss jede Frage eine tatsächlich vorhandene Grafik und nummerierbare Zielbereiche enthalten. Verwende diese Struktur:
```json
{
  "type": "image_label",
  "prompt": "Beschrifte die markierten Strukturen.",
  "answer": "Die Grafik zeigt …",
  "image": {"url": "https://example.org/model.png", "alt": "Anatomisches Modell"},
  "markers": [
    {"id": "1", "x": 32, "y": 24, "answer": "Struktur A"},
    {"id": "2", "x": 68, "y": 57, "answer": "Struktur B"}
  ],
  "options": ["Struktur A", "Struktur B", "Plausibler Distraktor"]
}
```
`x` und `y` sind Prozentpositionen (0–100), gemessen von links oben. Alternativ darf `imageUrl` verwendet werden oder `imageMediaId` auf einen `media`-Eintrag vom Typ `image`/`diagram` verweisen. `options` enthält alle Musterbeschriftungen und darf zusätzliche plausible Distraktoren enthalten. Erfinde keine Bild-URLs oder Markierungen; wenn keine geeignete Originalgrafik vorliegt, erstelle keine Bildbeschriftungsfrage.

Für `open_question`, `short_answer`, `essay`, `oral` und `case_study` muss `answer` eine vollständige Musterlösung enthalten. Ergänze nach Möglichkeit `criteria` als Liste konkreter, überprüfbarer Bewertungskriterien. Mindlessly zeigt zuerst ein eigenes Antwortfeld; die Musterlösung und Kriterien werden erst nach dem Aufdecken angezeigt. Die Bewertung erfolgt anschließend durch die lernende Person – erzeuge keine fingierten Punktzahlen oder automatische Bewertung.

## Medienstruktur

Ein Medieneintrag verwendet:
{
  "id": "media-01",
  "topicId": "topic-01",
  "type": "image",
  "title": "Beschriftetes Modell",
  "description": "Was zeigt die Grafik?",
  "url": "https://example.org/media/model.png",
  "sourceId": "source-01"
}

Erlaubte Medientypen: `image`, `diagram`, `video`, `audio`, `podcast`, `document`, `link`. Audio- und Videoadressen müssen direkt abspielbare Dateien sein, keine bloßen Webseiten oder Suchergebnisse. Für lokale Dateien dürfen nur Pfade unter `assets/` verwendet werden, wenn diese Dateien tatsächlich in der App bereitgestellt werden.

## Visualisierungsbriefings

Wenn eine Grafik didaktisch sinnvoll wäre, aber keine echte Bilddatei vorliegt, erstelle einen Eintrag in `visualBriefs` mit `id`, `topicId`, `title`, `purpose`, `description`, `elements` und `sourceIds`. Erzeuge keine fingierte URL.

## Qualitätskontrolle vor Ausgabe

- Prüfe, dass alle IDs eindeutig sind.
- Prüfe, dass jede Frage und jede Lerneinheit auf ein existierendes Thema verweist.
- Prüfe, dass alle prerequisites auf existierende Themen verweisen und keine Kreise bilden.
- Prüfe, dass alle sourceIds existieren.
- Prüfe, dass alle exam.questionIds existieren.
- Prüfe, dass jede Frage eine eindeutige Musterantwort hat.
- Prüfe, dass alle Inhalte prüfungsrelevant oder ausdrücklich als Zusatzwissen markiert sind.
- Prüfe, dass die Fragen unterschiedliche kognitive Anforderungen abdecken: erinnern, verstehen, vergleichen, anwenden, analysieren und bewerten.
- Gib das vollständige JSON aus und kürze keine Inhalte wegen der Ausgabelänge. Falls das Paket zu groß wird, teile es in mehrere vollständige JSON-Dateien mit identischer Themen-/Quellenstruktur und eindeutigen IDs auf; gib in diesem Fall an, dass die Teile vor dem Import zusammengeführt werden müssen.

Erstelle jetzt das Lernpaket aus den bereitgestellten Kursunterlagen.


Für `examPrep.openQuestions` muss jede offene Übungsfrage eine stabile eindeutige `id`, eine vollständige `answer`-Musterlösung und mindestens zwei konkrete `criteria` enthalten. Mindlessly stellt ein Freitextfeld bereit, speichert Antwort und Selbsteinschätzung pro Lernprojekt und zeigt Musterlösung sowie Kriterien erst nach aktivem Aufklappen an.
