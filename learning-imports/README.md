# Learning-Set-Importe

Lege hier JSON-Dateien ab, die in Mindlessly als Lernsets importiert werden sollen.

## Vorgehen

1. Lade die vollständige JSON-Datei in diesen Ordner hoch.
2. Behalte das Format `.json` bei.
3. Schreibe anschließend in ChatGPT den Dateipfad, zum Beispiel `learning-imports/leadership-skills.json`.
4. Ich kann die Datei dann aus dem Repository auslesen und auf Syntax sowie Mindlessly-Importkompatibilität prüfen.

## Hinweise

- Bitte jeweils ein vollständiges JSON-Dokument pro Datei hochladen.
- Nicht mehrere vollständige JSON-Objekte hintereinander in dieselbe Datei kopieren.
- Lerninhalte und Quellenangaben möglichst unverändert lassen; Fehler werden zunächst nur in der Struktur korrigiert.

## Inhalte extern erstellen

Für NotebookLM oder ein anderes KI-Werkzeug liegt unter [ERSTELLUNGSPROMPT.md](./ERSTELLUNGSPROMPT.md) ein vollständiger Prompt. Er beschreibt die Quellenregeln, Lernformate, Qualitätsprüfung und das Mindlessly-JSON-Format Version 2. Anschließend die erzeugte JSON-Datei als Lernset importieren.

## Adaptives Lernpaket (Version 2)

Mindlessly akzeptiert weiterhin Lernsets der Version 1 und zusätzlich Version 2. Version 2 erweitert das bestehende Format additiv um:

- `lessons`: strukturierte Erklärungen mit `topicId`, Abschnitten und Merkpunkten.
- `media`: echte Medienressourcen mit eindeutiger `id`, `type` (image, diagram, video, audio, podcast, document, link) und `url` oder `path`.
- `topics[].learningObjectives` und `topics[].prerequisites`: überprüfbare Lernziele und fachliche Voraussetzungen.
- `questions[].type`: flashcard, multiple_choice, single_choice, multi_select, true_false, open_question, short_answer, cloze, matching, image_label, case_study, calculation, essay oder oral.
- `questions[].sourceId`, `sourceRef` und `sourceQuote`: Quellenverknüpfung bis zur Originalunterlage.
- `exams`: Prüfungssimulationen mit referenzierten Fragen.

Jede Frage braucht weiterhin eine eindeutige ID, ein Thema, eine Aufgabenstellung und eine Musterantwort. Auswahlfragen benötigen mindestens zwei Optionen. Medien müssen auf echte Dateien oder URLs zeigen. Quellen-IDs und Themenvoraussetzungen werden beim Import geprüft; zyklische Themenvoraussetzungen werden abgelehnt.

Der Import erstellt eine nachvollziehbare Themenreihenfolge und einen initialen Lernpfad. Die Lernfortschrittsdaten liegen getrennt vom importierten Lernmaterial unter `learningSet.learningPath`. Dadurch bleiben importierte Quellen und Inhalte unverändert, wenn der Lernstand fortgeschrieben wird.

### Mindeststruktur

```json
{
  "schema": "mindlessly-learning-set",
  "version": 2,
  "metadata": {"title": "Modulname", "examDate": "2027-02-15"},
  "sources": [{"id": "skript", "file": "Vorlesung.pdf"}],
  "topics": [
    {"id": "grundlagen", "title": "Grundlagen", "prerequisites": [], "learningObjectives": [{"id":"lo1","text":"Grundlagen erklären"}]}
  ],
  "lessons": [{"id":"lesson1","topicId":"grundlagen","title":"Einführung","summary":"...","sections":[]}],
  "media": [{"id":"grafik1","topicId":"grundlagen","type":"diagram","url":"media/grafik.svg"}],
  "questions": [{"id":"q1","topicId":"grundlagen","type":"open_question","prompt":"Erkläre ...","answer":"...","sourceId":"skript"}],
  "exams": [{"id":"exam1","title":"Probeklausur","questionIds":["q1"],"durationMinutes":60}]
}
```

Die Medien-URLs müssen im Paket relativ auf mitgelieferte Dateien zeigen oder öffentlich erreichbar sein. Mindlessly erzeugt aus fehlenden Dateien keine Platzhalter.
