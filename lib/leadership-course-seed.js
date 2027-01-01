/* Adds the curated Leadership Skills course once, without replacing existing study progress. */
(function () {
  'use strict';
  const COURSE_KEY = 'leadership-skills-ws26-27';
  const PACKAGE_PATH = '../learning-imports/leadership-skills-ws26-27-v2.json';
  const scriptUrl = document.currentScript && document.currentScript.src;

  function norm(value) {
    return String(value || '').normalize('NFKD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function buildCards(set, projectId, projectTopics, existingCards) {
    const topicNameById = new Map(projectTopics.map((topic, index) => [String(set.topics[index].id), topic.name]));
    const existingIds = new Set(existingCards.filter(card => String(card.p) === String(projectId)).map(card => String(card.importedQuestionId || '')));
    const added = [];
    set.questions.forEach(question => {
      const questionId = String(question.id);
      if (existingIds.has(questionId)) return;
      const choices = Array.isArray(question.options) ? question.options : [];
      const answerIndex = Number.isInteger(question.correctIndex)
        ? question.correctIndex
        : choices.findIndex(choice => String(choice).trim().toLocaleLowerCase() === String(question.answer).trim().toLocaleLowerCase());
      const correct = Number.isInteger(answerIndex) && choices[answerIndex] != null ? String(choices[answerIndex]) : String(question.answer);
      const opts = choices.length ? [correct, ...choices.filter((_, index) => index !== answerIndex).map(String)] : [correct];
      const correctValues = Array.isArray(question.correctOptions)
        ? question.correctOptions
        : Array.isArray(question.correctAnswers)
          ? question.correctAnswers
          : String(question.type || '') === 'multi_select'
            ? String(question.answer).split(/[;,]\\s*/)
            : [correct];
      const importedCorrectIndices = choices
        .map((choice, index) => ({choice, index}))
        .filter(item => correctValues.some(value => String(value).trim().toLocaleLowerCase() === String(item.choice).trim().toLocaleLowerCase()))
        .map(item => item.index);
      added.push({
        id: uid(), p: projectId, ok: true, flag: false,
        q: String(question.prompt), a: String(question.answer),
        why: String(question.explanation || ''),
        kind: String(question.type || 'flashcard'),
        importedType: String(question.type || 'flashcard'),
        importedOptions: choices.map(String),
        importedCorrectIndices,
        ch: topicNameById.get(String(question.topicId)) || 'Allgemein',
        quote: String(question.sourceQuote || ''),
        src: String(question.sourceRef || set.meta.title),
        opts,
        importedQuestionId: questionId
      });
    });
    return added;
  }

  function mergeLearningPath(previous, next) {
    if (!previous || typeof previous !== 'object') return next;
    const previousSteps = new Map((previous.steps || []).map(step => [String(step.id), step]));
    return {
      ...next,
      ...previous,
      version: next.version,
      generatedAt: next.generatedAt,
      examDate: next.examDate,
      daysUntilExam: next.daysUntilExam,
      topicOrder: next.topicOrder,
      steps: next.steps.map(step => ({...step, ...(previousSteps.get(String(step.id)) || {})})),
      progress: previous.progress || next.progress || {},
      assessments: previous.assessments || next.assessments || [],
      planning: {...(next.planning || {}), ...(previous.planning || {})}
    };
  }

  async function install() {
    try {
      if (!window.MindlesslyLearningPath || typeof S === 'undefined' || !S.study) return;
      const store = S.study;
      store.projects = Array.isArray(store.projects) ? store.projects : [];
      store.cards = Array.isArray(store.cards) ? store.cards : [];
      store.st = store.st && typeof store.st === 'object' ? store.st : {};

      // Re-run the idempotent installer on later package versions as well.
      // Existing cards are retained; only unseen importedQuestionIds are added.
      if (!scriptUrl) return;
      const packageUrl = new URL(PACKAGE_PATH, scriptUrl);
      const response = await fetch(packageUrl.href, {cache: 'no-cache'});
      if (!response.ok) throw new Error('Course package unavailable (' + response.status + ')');
      const raw = await response.json();
      const installedCourse = store.projects.find(project =>
        project.learningSet && project.learningSet.metadata &&
        project.learningSet.metadata.courseKey === COURSE_KEY
      );
      if (installedCourse && Number(installedCourse.learningSet.metadata.courseRevision || 0) >= Number(raw.metadata && raw.metadata.courseRevision || 1)) return;
      const set = window.MindlesslyLearningPath.validatePackage(raw);
      set.meta.courseKey = COURSE_KEY;

      const canonicalTitle = String(set.meta.title).trim();
      const hasLegacyCourse = project => {
        const learningSet = project && project.learningSet;
        if (!learningSet) return false;
        const metadataTitle = norm(learningSet.metadata && learningSet.metadata.title);
        const projectTitle = norm(project.name);
        const hasCourseSource = (learningSet.sources || []).some(source => source.file === 'Study Guide - WS 26-27.pdf');
        const hasCourseQuestions = (learningSet.questions || []).some(question => String(question.id || '').startsWith('q-t01-'));
        return metadataTitle === norm(canonicalTitle) || projectTitle === norm(canonicalTitle) || (hasCourseSource && hasCourseQuestions);
      };
      let project = store.projects.find(hasLegacyCourse);
      const previousLearningPath = project && project.learningSet && project.learningSet.learningPath;
      const previousTopics = project && Array.isArray(project.topics) ? project.topics : [];
      const projectId = project ? project.id : uid();
      const projectTopics = set.topics.map(topic => {
        const previous = previousTopics.find(item => norm(item.name) === norm(topic.title));
        return previous
          ? {...previous, name: String(topic.title), description: String(topic.description || previous.description || '')}
          : {id: uid(), name: String(topic.title), description: String(topic.description || '')};
      });

      const learningPath = mergeLearningPath(previousLearningPath, window.MindlesslyLearningPath.buildPlan(set));
      const learningSet = {
        schema: raw.schema,
        version: raw.version,
        metadata: {...set.meta, title: project && project.name ? project.name : canonicalTitle, courseKey: COURSE_KEY},
        topics: set.topics,
        content: Array.isArray(raw.content) ? raw.content : [],
        lessons: set.lessons,
        media: set.media,
        visualBriefs: set.visualBriefs,
        questions: set.questions,
        exams: set.exams,
        glossary: set.glossary,
        sources: set.sources,
        learningPath,
        importFile: 'learning-imports/leadership-skills-ws26-27-v2.json',
        importedAt: project && project.learningSet && project.learningSet.importedAt
          ? project.learningSet.importedAt
          : new Date().toISOString()
      };

      if (!project) {
        project = {
          id: projectId,
          name: canonicalTitle,
          date: set.meta.examDate || '',
          lang: set.meta.language || 'de',
          topics: projectTopics,
          official: true,
          importedSetVersion: 2,
          learningSet
        };
        store.projects.push(project);
      } else {
        project.name = project.name || canonicalTitle;
        project.date = project.date || set.meta.examDate || '';
        project.lang = set.meta.language || project.lang || 'de';
        project.topics = projectTopics;
        project.official = true;
        project.importedSetVersion = 2;
        project.learningSet = learningSet;
      }

      const addedCards = buildCards(set, projectId, projectTopics, store.cards);
      store.cards.push(...addedCards);
      save();
      console.info('[Mindlessly] Leadership Skills course installed:', project.name, {
        topics: set.topics.length,
        lessons: set.lessons.length,
        questions: set.questions.length,
        addedQuestions: addedCards.length,
        preservedProgress: Boolean(previousLearningPath)
      });
    } catch (error) {
      console.warn('[Mindlessly] Leadership Skills course could not be installed automatically. It remains available as an importable learning set.', error);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', install, {once: true});
  } else {
    install();
  }
})();
