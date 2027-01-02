# Mindlessly Lernset-Format v1

**Status:** Importformat v1 mit dokumentierten, bereits verwendeten Erweiterungsfeldern.  
**Verbindliche Inhaltsanforderungen:** [LEARNING_PROJECT_SPEC.md](LEARNING_PROJECT_SPEC.md).  
**Erstellungsvorgaben:** [LEARNSET_CREATION_PROMPT.md](LEARNSET_CREATION_PROMPT.md).

Mindlessly imports pre-authored UTF-8 JSON learning sets. The import layer should preserve supplied content; it must not invent, infer, correct or silently supplement academic content.

## 1. Core structure

The original v1 core consists of:

- `schema`: exactly `mindlessly-learning-set`
- `version`: exactly `1`
- `metadata`: title, description, language, level, exam date, estimated study time and learning objectives
- `sources`: source records with stable IDs and exact references
- `topics`: topic IDs, title, description, objectives, prerequisites and estimated time
- `content`: topic-linked learning units and explanatory sections
- `glossary`: terms, definitions and optional topic references
- `questions`: stable question IDs, topic links, prompt, answer, explanation and type-specific fields
- `exams`: exam definitions and references to question IDs

## 2. Extended fields used by current learning sets

The Leadership Skills set currently uses additional top-level fields and nested properties. These are documented here because they exist in real imported content; this list is not a guarantee that every importer or UI component consumes every field.

### Top-level extensions

| Field | Purpose |
|---|---|
| `coverageMatrix` | Maps learning objectives to content, questions and exam coverage |
| `lessons` | Structured lesson records used by the learning experience |
| `examPrep` | Supplementary exam preparation materials such as cases, comparisons and open-answer practice |
| `media` | Media/diagram registry with IDs, paths, descriptions and source attribution |

### Metadata extensions

- `examType`: assessment format.
- `notes`: important context, caveats or unresolved information.
- `courseKey`: stable course identity.
- `courseRevision`: content revision used to manage updates while preserving learner progress.

### Content extensions

Current content records may include:
- `orientation`: introductory context for the topic.
- `keyPoints`, `examples`, `misconceptions`, `takeaways`: structured explanation elements.
- `learningObjectives` and `objectiveIds`: links to the intended outcomes.
- `sourceRefs`: source IDs supporting the content.
- `memoryAid`: a mnemonic or structured recall aid.
- Section-level `mediaIds`: links to relevant media records.

### Question extensions

Depending on question type, records may include:
- `modelAnswer`, `explanation`, `sourceRefs`, `sourceId`, `sourceRef`, `sourceQuote`;
- `options`, `correctIndices`, `correctOptions`;
- `items`, `correctOrder`, `leftItems`, `rightItems`, `correctPairs`;
- `acceptedAnswers`, `criteria`, `tags`, `sourceNote`, `sourceOptions`.

Open-response prompts should include explicit `criteria` and a complete model answer where they are assessed. Choice questions must have validated options and correct indices. The complete canonical answer should remain available even where structured answer fields exist.

### Exam extensions

Current exam records may include:
- `pointsByQuestion`, `totalPoints`;
- `passingPercent`, `passingPoints`, `passingNote`;
- `instructions`.

Use only fields supported by the actual importer and renderer. Do not assume that a documented field automatically has a complete interactive UI.

## 3. Minimal example

```json
{
  "schema": "mindlessly-learning-set",
  "version": 1,
  "metadata": {
    "title": "Module / Exam",
    "description": "Short description",
    "language": "English",
    "level": "Master",
    "examDate": null,
    "estimatedStudyMinutes": 240,
    "learningObjectives": ["Explain and apply the core model"]
  },
  "sources": [
    {"id": "src-1", "title": "Lecture 1", "reference": "File, chapter, page or slide"}
  ],
  "topics": [
    {
      "id": "topic-1",
      "title": "Topic",
      "description": "Scope of the topic",
      "learningObjectives": ["Explain the model"],
      "prerequisites": [],
      "estimatedMinutes": 35
    }
  ],
  "content": [
    {
      "id": "content-1",
      "topicId": "topic-1",
      "title": "Learning unit",
      "summary": "Core idea",
      "orientation": "Why this topic matters",
      "sections": [
        {
          "heading": "Subtopic",
          "body": "Source-grounded explanation",
          "keyPoints": ["Key point"],
          "examples": [{"title": "Example", "body": "Application"}],
          "misconceptions": ["Common misunderstanding"]
        }
      ],
      "takeaways": ["Main takeaway"],
      "sourceRefs": ["src-1"]
    }
  ],
  "glossary": [
    {"term": "Term", "definition": "Precise definition", "topicId": "topic-1"}
  ],
  "questions": [
    {
      "id": "q-1",
      "topicId": "topic-1",
      "type": "flashcard",
      "difficulty": "medium",
      "prompt": "Question",
      "answer": "Canonical answer",
      "explanation": "Why the answer is correct",
      "options": [],
      "correctIndex": null,
      "sourceRef": "src-1",
      "sourceQuote": "Precise source reference",
      "tags": ["Definition"]
    }
  ],
  "exams": [
    {
      "id": "exam-1",
      "title": "Mixed exam",
      "durationMinutes": 60,
      "passPercent": 50,
      "questionIds": ["q-1"],
      "instructions": "Complete without notes"
    }
  ]
}
```

## 4. Validation rules

- JSON must parse; use double quotes and no comments or trailing commas.
- Top-level schema and version must be exact.
- IDs must be unique within their entity collections and stable across content revisions where the entity is unchanged.
- Every topic must have a non-empty title.
- Every question must have a valid topic reference, non-empty prompt and complete answer.
- Every exam must reference existing question IDs only.
- Every content unit must reference an existing topic.
- Every source reference must resolve to a declared source or be explicitly represented as an external reference supported by the importer.
- Choice options and correct indices must agree. For multiple correct answers use the format supported by the current importer; never infer indices from answer text.
- Media IDs referenced from content sections must exist in `media`; media paths must resolve to repository assets and include source attribution.
- Coverage matrix references must point to existing objective, content, question and exam IDs.
- Open-answer assessment criteria must be specific enough to judge content, not merely writing style.
- Exam point totals and per-question allocations must reconcile.
- A revision must preserve stable IDs and learner history for unchanged content.

## 5. Supported question type names

Authoring types currently documented for v1 include: `flashcard`, `single_choice`, `multiple_choice`, `true_false`, `short_answer`, `cloze`, `case_study`, `ordering`, `matching`, `calculation`, `essay`.

Before introducing a new type, verify support in import, rendering, answer handling, feedback, persistence, offline behavior and tests. A type name in source JSON alone does not establish full app support.

## 6. Important compatibility note

This document records the original v1 core plus extensions observed in current learning sets. It is not a version 2 schema and does not claim that every optional field is universally supported. Before changing the schema:
1. inspect the importer and all consumers;
2. add backward-compatible parsing where possible;
3. preserve existing project progress and stable IDs;
4. add fixture and regression tests;
5. update this document and the creation prompt together.
