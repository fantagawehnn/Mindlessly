# Learning projects — research and product decisions

**Status:** Hintergrund- und Begründungsdokument. Die verbindlichen Anforderungen stehen in [LEARNING_PROJECT_SPEC.md](../LEARNING_PROJECT_SPEC.md); die visuelle Umsetzung steht in [DESIGN_GUIDE.md](../DESIGN_GUIDE.md).

## Product goal

Learning projects are complete, source-grounded learning workspaces. They guide learners from orientation and conceptual understanding through retrieval, spaced review, application and exam preparation. They should feel like a personal knowledge workspace, not a school LMS.

## Evidence translated into product decisions

- Retrieval practice and spaced practice support durable retention. Make active recall and scheduled reviews central rather than relying on repeated rereading.
- Feedback improves practice. Show explanations and model answers after an attempt, not before.
- Interleaving and varied practice help learners distinguish concepts and transfer knowledge. Mix question formats and topics when appropriate.
- Elaboration, self-explanation and concrete examples support deeper understanding. Keep open responses and application questions alongside factual recall.
- Autonomy and low-friction next steps support motivation. Recommendations should be useful and optional, not punitive.

## Learning formats

1. **Read and understand** — source-based explanation with orientation, key points, examples, misconceptions, takeaways and relevant diagrams.
2. **Comprehension questions** — free response before revealing a model answer; then compare and self-assess.
3. **Recall cards** — question first, reveal answer on request, then rate recall through the existing scheduler.
4. **Quick quiz** — objective questions with corrective feedback and explanation.
5. **Explain it** — open response in the learner's own words, model answer and explicit assessment criteria.
6. **Apply it** — scenario, case, comparison or transfer task with a model solution and rubric.
7. **Weak spots** — target repeated low-confidence concepts, not isolated mistakes.
8. **Exam simulation** — timed, mixed-format practice with post-submission feedback and topic breakdown.
9. **Visual learning aids** — source diagrams, model maps, timelines and clearly labelled memory aids where they add explanatory value.

## Recommended project journey

- **Capture:** create a project or import an existing learning set and source materials.
- **Orient:** see coverage, assessment date and the next useful action.
- **Understand:** read the complete topic explanation and inspect relevant visual models.
- **Retrieve:** answer comprehension questions without seeing the model answer first.
- **Reflect:** compare, self-assess and use criterion-based feedback where available.
- **Practice:** recall, quiz, explain and apply.
- **Consolidate:** revisit due reviews and repeated errors; mix topics.
- **Assess:** complete realistic exam simulations and diagnose gaps.

## Progress principles

- Do not use XP, levels, streaks or compulsory daily quotas as measures of learning.
- Distinguish content coverage, activity completion, recall, understanding, transfer and exam performance.
- Do not equate time spent, one quiz score or one self-rating with mastery.
- Treat missing evidence as unknown, not as success.
- Keep the existing spaced-repetition state authoritative.

## Local AI assessment

Open-answer AI assessment is an optional local aid. For Mindlessly, assessment runs through Ollama on the learner's computer. Do not introduce cloud AI grading, external grading APIs or upload learner answers to a cloud assessment service. Model answers and explicit criteria remain the reference; AI feedback is not an official grade. If Ollama is unavailable, normal learning must continue.

## Next learning formats

Additional activities such as sorting, fill-in-the-blank, error spotting, oral practice or curated videos may be added when they have a clear learning objective, appropriate feedback, accessible fallback and reliable source attribution. Do not add activity types merely to increase the feature count. Social challenges and friend duels require separate privacy and progress decisions.

## Research references

- Carpenter, Pan & Butler (2022), *The science of effective learning with spacing and retrieval practice*, Nature Reviews Psychology. https://www.nature.com/articles/s44159-022-00089-1
- Donoghue & Hattie (2021), *A Meta-Analysis of Ten Learning Techniques*, Frontiers in Education. https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2021.581216/full
- National Academies (2018), *How People Learn II*, Chapter 5: Knowledge and Reasoning. https://www.nationalacademies.org/read/24783/chapter/7
- Nebel (2020), *Considerations for Applying Six Strategies for Effective Learning to Instruction*. https://pmc.ncbi.nlm.nih.gov/articles/PMC8368916/
- Wang et al. (2024), *A systematic review and meta-analysis of self-determination-theory-based interventions in the education context*, Learning and Motivation. https://www.sciencedirect.com/science/article/pii/S0023969024000572
