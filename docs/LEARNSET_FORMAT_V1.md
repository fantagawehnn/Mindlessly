# Mindlessly Lernset-Format v1

Mindlessly imports complete, pre-authored study sets as UTF-8 JSON. The app does not generate, infer, correct, or supplement learning content during import.

## Required top-level structure

\`\`\`json
{
  "schema": "mindlessly-learning-set",
  "version": 1,
  "metadata": {
    "title": "Modulname / Prüfung",
    "description": "Kurzbeschreibung",
    "language": "Deutsch",
    "level": "Bachelor / Master / ...",
    "examDate": null,
    "estimatedStudyMinutes": 240,
    "learningObjectives": ["..."]
  },
  "sources": [
    {"id":"src-1","title":"Vorlesung 1","reference":"Dateiname, Kapitel oder Seiten"}
  ],
  "topics": [
    {
      "id": "topic-1",
      "title": "Themengebiet",
      "description": "Was gehört dazu?",
      "learningObjectives": ["Lernziel 1"],
      "prerequisites": [],
      "estimatedMinutes": 35
    }
  ],
  "content": [
    {
      "id": "content-1",
      "topicId": "topic-1",
      "title": "Lerneinheit",
      "summary": "Knappe Kernaussage",
      "sections": [
        {
          "heading": "Unterthema",
          "body": "Erklärung mit klarer Struktur.",
          "keyPoints": ["Punkt 1"],
          "examples": [{"title":"Beispiel","body":"..."}],
          "misconceptions": ["Häufiger Fehler"]
        }
      ],
      "takeaways": ["Merksatz"],
      "sourceRefs": ["src-1"]
    }
  ],
  "glossary": [
    {"term":"Begriff","definition":"Präzise Definition","topicId":"topic-1"}
  ],
  "questions": [
    {
      "id": "q-1",
      "topicId": "topic-1",
      "type": "flashcard",
      "difficulty": "medium",
      "prompt": "Frage / Aufgabe",
      "answer": "Musterantwort",
      "explanation": "Warum ist diese Antwort korrekt?",
      "options": [],
      "correctIndex": null,
      "sourceRef": "src-1",
      "sourceQuote": "Kurzer Beleg oder genaue Fundstelle",
      "tags": ["Definition"]
    }
  ],
  "exams": [
    {
      "id": "exam-1",
      "title": "Prüfungssimulation 1",
      "description": "Gemischte Prüfung über alle Themen",
      "durationMinutes": 60,
      "passPercent": 50,
      "questionIds": ["q-1"],
      "instructions": "Bearbeite die Aufgaben ohne Unterlagen."
    }
  ]
}
\`\`\`

## Rules

- \`metadata.title\`, at least one topic and at least one question are mandatory.
- Every topic has a unique \`id\` and non-empty \`title\`.
- Every question has a unique \`id\`, a valid \`topicId\`, a non-empty \`prompt\` and a non-empty \`answer\`.
- Every exam has a \`title\` and a non-empty \`questionIds\` array. Every referenced ID must exist in \`questions\`.
- Supported question types for authoring: \`flashcard\`, \`single_choice\`, \`multiple_choice\`, \`true_false\`, \`short_answer\`, \`cloze\`, \`case_study\`, \`ordering\`, \`matching\`, \`calculation\`, \`essay\`.
- For \`single_choice\` and \`multiple_choice\`, provide \`options\` and a zero-based \`correctIndex\` for the first correct option. For multiple correct answers use \`correctIndices\` as an array as well; keep \`answer\` as the complete canonical solution.
- For other question types, \`options\` may be empty and \`correctIndex\` null.
- \`content\`, \`glossary\`, \`sources\`, and \`exams\` may contain multiple entries. The import preserves them as part of the project data.
- Keep source references precise (file, lecture, chapter, page/slide). Never invent sources or page numbers.
- Write in the language specified by \`metadata.language\`.
- Use valid JSON: double quotes, no comments, no trailing commas.
