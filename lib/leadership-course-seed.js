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
    const existingByQuestion = new Map(existingCards.filter(card => String(card.p) === String(projectId) && card.importedQuestionId != null).map(card => [String(card.importedQuestionId), card]));
    const added = [];
    const unitByTopic = new Map((set.content || []).map(unit => [String(unit.topicId), unit]));
    const chapterAssignments = new Map();
    const stop = new Set('the and for with from that this what which when where how why are was were has have into about than then their they them your you can may will would should could its our all any not but also use using used based through between across according course chapter section leadership approach model'.split(' '));
    const tokens = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g,' ').split(' ').filter(word => word.length > 2 && !stop.has(word));
    (set.content || []).forEach(unit => {
      const questions = set.questions.filter(question => String(question.topicId) === String(unit.topicId));
      const chapters = [null,...(unit.sections || [])].map((section,index) => {
        const heading = section ? section.heading : unit.title || '';
        const body = section ? section.body : (unit.orientation || unit.summary || '');
        const points = section ? (section.keyPoints || []).join(' ') : (unit.keyPoints || []).join(' ');
        return {index,headingTokens:new Set(tokens(heading)),contentTokens:new Set([...tokens(heading),...tokens(body),...tokens(points)]),objectiveIds:new Set(section?.objectiveIds || [])};
      });
      const scoreQuestion = (question,chapter) => {
        const promptTokens = new Set(tokens(question.prompt || question.question));
        const answerTokens = new Set(tokens([question.modelAnswer || question.answer,question.explanation].join(' ')));
        let score = 0;
        for (const word of chapter.contentTokens) {
          if (promptTokens.has(word)) score += chapter.headingTokens.has(word) ? 8 : 2;
          if (answerTokens.has(word)) score += chapter.headingTokens.has(word) ? 2 : .5;
        }
        const objectiveIds = Array.isArray(question.objectiveIds) ? question.objectiveIds : [];
        for (const objective of unit.learningObjectives || []) if (objectiveIds.includes(objective.id)) {
          score += Math.max(2,tokens(objective.text).filter(word=>chapter.contentTokens.has(word)).length*2);
        }
        if ([...chapter.objectiveIds].some(id=>objectiveIds.includes(id))) score += 12;
        return score;
      };
      const scoredChapters = chapters.map(chapter => ({chapter,scores:questions.map(question=>scoreQuestion(question,chapter))}));
      scoredChapters.sort((a,b)=>Math.max(...b.scores)-Math.max(...a.scores)||a.chapter.index-b.chapter.index);
      const used = new Set();
      scoredChapters.forEach(entry => {
        let bestIndex = -1,bestScore = -1;
        entry.scores.forEach((score,index) => {if(!used.has(index)&&score>bestScore){bestScore=score;bestIndex=index;}});
        if(bestIndex>=0&&bestScore>=2){used.add(bestIndex);chapterAssignments.set(String(questions[bestIndex].id),entry.chapter.index);}
      });
      questions.forEach(question => {
        if(chapterAssignments.has(String(question.id)))return;
        const scores = chapters.map(chapter=>scoreQuestion(question,chapter));
        chapterAssignments.set(String(question.id),scores.indexOf(Math.max(...scores)));
      });
    });
    set.questions.forEach(question => {
      const questionId = String(question.id);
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
      const criteriaRaw = Array.isArray(question.criteria) ? question.criteria : (Array.isArray(question.rubric) ? question.rubric : (question.criteria || question.rubric ? [question.criteria || question.rubric] : []));
      const importedCriteria = criteriaRaw.map(item => String(typeof item === 'string' ? item : (item.text || item.description || item.criterion || ''))).filter(Boolean);
      const chapterAssignment = {unit:unitByTopic.get(String(question.topicId)) || null,index:chapterAssignments.get(String(question.id)) ?? 0};
      const fields = {
        q: String(question.prompt), a: String(question.answer),
        learningGate: !!chapterAssignment.unit,
        learningContentId: chapterAssignment.unit ? String(chapterAssignment.unit.id) : '',
        learningChapterIndex: chapterAssignment.index,
        why: String(question.explanation || ''),
        kind: String(question.type || 'flashcard'),
        importedType: String(question.type || 'flashcard'),
        importedOptions: choices.map(String), importedCorrectIndices, importedCriteria,
        ch: topicNameById.get(String(question.topicId)) || 'Allgemein',
        quote: String(question.sourceQuote || ''),
        src: String(question.sourceRef || set.meta.title),
        opts, importedQuestionId: questionId
      };
      const existing = existingByQuestion.get(questionId);
      if (existing) {
        // Keep the original card ID and SRS state; refresh only course-authored content.
        Object.assign(existing, fields, {p: projectId});
      } else {
        added.push({id: uid(), p: projectId, ok: true, flag: false, ...fields});
      }
    });
    return added;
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
      const matchingProjects = store.projects.filter(hasLegacyCourse);
      let project = matchingProjects[0] || null;
      const previousTopics = project && Array.isArray(project.topics) ? project.topics : [];
      const projectId = project ? project.id : uid();

      // Preserve existing card IDs and review state when updating the course package.
      // If legacy duplicates exist, move their cards to the canonical project and
      // retain only one card per imported question ID.
      const replacedProjectIds = new Set(matchingProjects.map(item => String(item.id)));
      if (matchingProjects.length > 1) {
        store.projects = store.projects.filter(item => !replacedProjectIds.has(String(item.id)) || item === project);
        const seenQuestionIds = new Set(store.cards.filter(card => String(card.p) === String(projectId)).map(card => String(card.importedQuestionId || '')));
        store.cards = store.cards.filter(card => {
          if (!replacedProjectIds.has(String(card.p)) || String(card.p) === String(projectId)) return true;
          const questionId = String(card.importedQuestionId || '');
          if (questionId && seenQuestionIds.has(questionId)) return false;
          card.p = projectId;
          if (questionId) seenQuestionIds.add(questionId);
          return true;
        });
      }
      const projectTopics = set.topics.map(topic => {
        const previous = previousTopics.find(item => norm(item.name) === norm(topic.title));
        return previous
          ? {...previous, name: String(topic.title), description: String(topic.description || previous.description || '')}
          : {id: uid(), name: String(topic.title), description: String(topic.description || '')};
      });

      const learningPath = window.MindlesslyLearningPath.buildPlan(set);
      const learningSet = {
        schema: raw.schema,
        version: raw.version,
        metadata: {...set.meta, title: canonicalTitle, courseKey: COURSE_KEY},
        topics: set.topics,
        content: Array.isArray(raw.content) ? raw.content : [],
        examPrep: raw.examPrep || null,
        mockExamAttempts: project && project.learningSet && project.learningSet.mockExamAttempts ? project.learningSet.mockExamAttempts : {},
        openAnswerPractice: project && project.learningSet && project.learningSet.openAnswerPractice ? project.learningSet.openAnswerPractice : {},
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
        project.name = canonicalTitle;
        project.date = project.date || set.meta.examDate || '';
        project.lang = set.meta.language || project.lang || 'de';
        project.topics = projectTopics;
        project.official = true;
        project.importedSetVersion = 2;
        project.learningSet = learningSet;
      }

      const addedCards = buildCards(set, projectId, projectTopics, store.cards);
      store.cards.push(...addedCards);
      // New course cards enter the review queue only after their mapped chapter is completed.
      // Preserve every existing SRS record and initialize only cards without one.
      store.cards.filter(card => String(card.p) === String(projectId) && card.learningGate).forEach(card => {
        if (!store.st[card.id]) store.st[card.id] = {box:0,due:0,right:0,wrong:0,days:[]};
      });
      save();
      console.info('[Mindlessly] Leadership Skills course installed:', project.name, {
        topics: set.topics.length,
        lessons: set.lessons.length,
        questions: set.questions.length,
        addedQuestions: addedCards.length,
        projectCards: store.cards.filter(card => String(card.p) === String(projectId)).length,
        existingProjectUpdated: matchingProjects.length > 0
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
