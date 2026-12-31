# Learning projects v2 — research and product decisions

## Product goal
Learning projects should feel like a personal knowledge workspace, not a school LMS. A learner should be able to start with a small action, see what is useful next, and move between learning formats without losing context.

## Evidence translated into product decisions
- Retrieval practice and spaced practice have strong evidence for durable retention. Make recall, flashcards and quizzes primary actions; schedule reviews across days rather than rewarding repeated rereading.
- Feedback improves the value of practice. Show explanations and model answers after the attempt, not before.
- Interleaving and varied practice can help learners distinguish concepts and transfer knowledge. Mix question formats and topics when appropriate rather than relying on one long block of identical cards.
- Elaboration, self-explanation and concrete examples support deeper understanding. Keep open responses and application questions alongside factual recall.
- Motivation and habit support should reduce friction and support autonomy. Offer small optional next steps, visible progress and choice; avoid punitive streaks, compulsory daily quotas and misleading mastery scores.

## Learning formats in a project
1. **Recall cards** — question first, reveal answer only on request, then self-rate. Existing spaced repetition remains authoritative.
2. **Quick quiz** — objective questions with immediate corrective feedback and explanation.
3. **Explain it** — open response in the learner's own words, then compare with a model answer and self-assess.
4. **Apply it** — scenario, case, comparison or transfer question. Use source material and cite the source inside the item where available.
5. **Weak spots** — target concepts with repeated low-confidence answers, not one-off mistakes.
6. **Exam simulation** — timed mixed-format practice, with results and topic breakdown after submission.
7. **Short learning units** — concise content sections, key points and a small retrieval prompt afterwards.

## Recommended project journey
- **Capture:** create a project or import an existing learning set/material.
- **Orient:** see project coverage, upcoming assessment date and the next suggested action.
- **Practice:** choose a short activity (recall, quiz, explain/apply, weak spots).
- **Reflect:** see feedback and rate confidence; use the existing spaced-repetition scheduler.
- **Consolidate:** revisit weak concepts, mix topics and use exam simulation when useful.

## Motivation principles
- No mandatory daily streak or shame language.
- Make the smallest useful action obvious (one short review is still meaningful).
- Let the learner choose the format and topic.
- Use honest progress: distinguish content completed, cards reviewed and concepts currently secure. Do not equate time spent or a single score with mastery.
- Use recommendations as optional guidance, based on due reviews, repeated uncertainty and missing coverage.

## Implementation scope in v2
The first implementation layer preserves the existing learning engine and records: project data, imported content, questions, drafts, source evidence, topic summaries, preparation coverage, review scheduling, answer history, weak-topic detection, and exam simulation. The project workspace now includes derived XP and levels, a daily recall challenge, a weekly active-day goal, and a compact progress view. These values are calculated from existing learning history and completed learning units; no parallel profile or learning database is introduced. Three additional activities reuse the same approved project content: a matching challenge built from existing question/answer cards with independently shuffled, stable question and answer columns; each attempt requires one selection from each column, a free-recall challenge that records self-assessment through the existing spaced-repetition scheduler, and an audio reader using the device's speech synthesis for existing learning units and topic summaries. Activities are enabled only when their required source material is available; audio can be used without approved flashcards when learning text exists. Audio playback is local and does not generate or upload content. The presentation follows the approved Mindlessly mobile-first design: 640px reading width, Young Serif headings, Instrument Sans body, palette accents, calm surfaces, dark-mode support, and visible keyboard focus states.

## Next learning formats
- Curated explainer videos can be attached to a topic once a reliable source URL and attribution are available. The app should not fabricate links or automatically generate videos in this phase.
- Sorting, fill-in-the-blank, error spotting, diagrams, scenarios and oral practice should be added as distinct activities that reuse the same underlying knowledge items. Each activity needs its own feedback and accessible fallback.
- Social challenges and friend duels should wait until the individual progress model and privacy rules are settled.

## Research references
- Carpenter, Pan & Butler (2022), *The science of effective learning with spacing and retrieval practice*, Nature Reviews Psychology. https://www.nature.com/articles/s44159-022-00089-1
- Donoghue & Hattie (2021), *A Meta-Analysis of Ten Learning Techniques*, Frontiers in Education. https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2021.581216/full
- National Academies (2018), *How People Learn II*, Chapter 5: Knowledge and Reasoning. https://www.nationalacademies.org/read/24783/chapter/7
- Nebel (2020), *Considerations for Applying Six Strategies for Effective Learning to Instruction*. https://pmc.ncbi.nlm.nih.gov/articles/PMC8368916/

- Wang et al. (2024), *A systematic review and meta-analysis of self-determination-theory-based interventions in the education context*, Learning and Motivation. https://www.sciencedirect.com/science/article/pii/S0023969024000572
