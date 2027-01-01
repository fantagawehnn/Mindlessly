/* Mindlessly adaptive exam-learning path engine.
 * Deterministic planning only: it never invents learning metrics or content.
 * Generated content remains source-linked; user performance is stored separately.
 */
(function (root) {
  'use strict';
  const DAY = 86400000;
  const TYPES = new Set(['flashcard','multiple_choice','single_choice','multi_select','true_false','open_question','short_answer','cloze','matching','image_label','case_study','calculation','essay','oral','open','ordering','case']);
  const MEDIA = new Set(['image','diagram','video','audio','podcast','document','link']);
  const clean = value => String(value == null ? '' : value).trim();
  const unique = values => [...new Set((Array.isArray(values) ? values : []).map(String))];

  function validatePackage(raw) {
    if (!raw || typeof raw !== 'object' || raw.schema !== 'mindlessly-learning-set' || ![1,2].includes(Number(raw.version))) {
      throw new Error('Unbekanntes Lernset-Format. Erwartet wird mindlessly-learning-set, Version 1 oder 2.');
    }
    const meta = raw.metadata || {};
    const sources = Array.isArray(raw.sources) ? raw.sources : [];
    const media = Array.isArray(raw.media) ? raw.media : [];
    if (!clean(meta.title)) throw new Error('Dem Lernset fehlt ein Titel.');
    const topics = Array.isArray(raw.topics) ? raw.topics : [];
    const questions = Array.isArray(raw.questions) ? raw.questions : [];
    if (!topics.length) throw new Error('Das Lernset enthält keine Themengebiete.');
    if (!questions.length) throw new Error('Das Lernset enthält keine Fragen.');
    const topicIds = new Set();
    topics.forEach(topic => {
      if (!clean(topic.id) || !clean(topic.title)) throw new Error('Jedes Themengebiet benötigt id und title.');
      if (topicIds.has(String(topic.id))) throw new Error('Themen-IDs müssen eindeutig sein: ' + topic.id);
      topicIds.add(String(topic.id));
    });
    topics.forEach(topic => {
      const missing = (topic.prerequisites || []).filter(id => !topicIds.has(String(id)));
      if (missing.length) throw new Error('Thema "' + topic.id + '" verweist auf unbekannte Voraussetzungen: ' + missing.join(', '));
    });
    const questionIds = new Set();
    questions.forEach(question => {
      if (!clean(question.id) || questionIds.has(String(question.id))) throw new Error('Jede Frage benötigt eine eindeutige id.');
      questionIds.add(String(question.id));
      if (!topicIds.has(String(question.topicId))) throw new Error('Frage "' + question.id + '" verweist auf ein unbekanntes Thema.');
      if (!clean(question.prompt) || !clean(question.answer)) throw new Error('Frage "' + question.id + '" benötigt prompt und answer.');
      const type = clean(question.type || 'flashcard');
      if (!TYPES.has(type)) throw new Error('Nicht unterstützter Fragetyp "' + type + '" bei Frage "' + question.id + '".');
      if (['multiple_choice','single_choice','multi_select','true_false'].includes(type) && (!Array.isArray(question.options) || question.options.length < 2)) {
        throw new Error('Auswahlfrage "' + question.id + '" benötigt mindestens zwei options.');
      }
      if (type === 'image_label') {
        const imageObject = question.image && typeof question.image === 'object' ? question.image : {};
        const imageMediaId = question.imageMediaId || question.mediaId || question.imageRef;
        const imageMedia = imageMediaId ? media.find(item => String(item.id) === String(imageMediaId)) : null;
        const imageUrl = clean(imageObject.url || imageObject.src || question.imageUrl || (typeof question.image === 'string' ? question.image : '') || imageMedia?.url || imageMedia?.path);
        const markers = Array.isArray(question.markers) ? question.markers : (Array.isArray(question.labels) ? question.labels : []);
        const safeRemote = /^https:\/\/[^\\s]+$/i.test(imageUrl);
        const safeLocal = /^(?:\\.\\/|assets\\/)[a-z0-9._/-]+$/i.test(imageUrl) && !imageUrl.includes('..');
        if ((!safeRemote && !safeLocal) || !markers.length) throw new Error('Bildbeschriftung "' + question.id + '" benötigt eine sichere Bild-URL und mindestens eine Markierung.');
        const markerIds = new Set();
        markers.forEach((marker,index) => {
          const markerId = clean(marker.id || String(index + 1));
          const x = Number(marker.x), y = Number(marker.y);
          const answer = clean(marker.answer || marker.label || marker.text);
          if (!markerId || markerIds.has(markerId) || !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 100 || y < 0 || y > 100 || !answer) {
            throw new Error('Bildmarkierungen in Frage "' + question.id + '" benötigen eindeutige IDs, Positionen von 0 bis 100 und eine Musterbeschriftung.');
          }
          markerIds.add(markerId);
        });
        const labels = markers.map(marker => clean(marker.answer || marker.label || marker.text));
        if (Array.isArray(question.options) && labels.some(label => !question.options.some(option => clean(option).toLocaleLowerCase() === label.toLocaleLowerCase()))) {
          throw new Error('Die Antwortoptionen der Bildbeschriftung "' + question.id + '" müssen alle Musterbeschriftungen enthalten.');
        }
      }
      if (question.sourceId && Array.isArray(raw.sources) && raw.sources.length && !raw.sources.some(source => String(source.id) === String(question.sourceId))) {
        throw new Error('Frage "' + question.id + '" verweist auf eine unbekannte Quelle.');
      }
    });
    const exams = Array.isArray(raw.exams) ? raw.exams : [];
    exams.forEach(exam => {
      if (!clean(exam.title) || !Array.isArray(exam.questionIds) || !exam.questionIds.length) throw new Error('Jede Prüfung benötigt title und questionIds.');
      if (exam.questionIds.some(id => !questionIds.has(String(id)))) throw new Error('Eine Prüfung verweist auf eine nicht vorhandene Frage.');
    });
    const visualBriefs = Array.isArray(raw.visualBriefs) ? raw.visualBriefs : [];
    media.forEach(item => {
      const mediaUrl=clean(item.url || item.path);
      const safeRemote=/^https:\/\/[^\s]+$/i.test(mediaUrl);
      const safeLocal=/^(?:\.\/|assets\/)[a-z0-9._/-]+$/i.test(mediaUrl) && !mediaUrl.includes('..');
      if (!clean(item.id) || !MEDIA.has(clean(item.type)) || (!safeRemote && !safeLocal)) throw new Error('Medien benötigen id, unterstützten type und eine sichere HTTPS-URL oder einen lokalen assets-Pfad.');
      if (item.topicId && !topicIds.has(String(item.topicId))) throw new Error('Medium "' + item.id + '" verweist auf ein unbekanntes Thema.');
    });
    const lessons = Array.isArray(raw.lessons) ? raw.lessons : (Array.isArray(raw.content) ? raw.content : []);
    lessons.forEach(item => {
      if (item.topicId && !topicIds.has(String(item.topicId))) throw new Error('Lerneinheit "' + (item.id || item.title || '') + '" verweist auf ein unbekanntes Thema.');
    });
    visualBriefs.forEach(item => {
      if (!clean(item.id) || !clean(item.topicId) || !topicIds.has(String(item.topicId)) || !clean(item.title) || !clean(item.description)) {
        throw new Error('Visualisierungsbriefings benötigen id, topicId, title und description.');
      }
      const missing=(item.sourceIds||[]).filter(id=>sources.length&&!sources.some(source=>String(source.id)===String(id)));
      if(missing.length)throw new Error('Visualisierungsbriefing "'+item.id+'" verweist auf unbekannte Quellen.');
    });
    // Detect dependency cycles with a topological traversal.
    const pending = new Set(topics.map(topic => String(topic.id)));
    const done = new Set();
    while (pending.size) {
      const ready = [...pending].filter(id => (topics.find(topic => String(topic.id) === id).prerequisites || []).every(dep => done.has(String(dep))));
      if (!ready.length) throw new Error('Die Themenvoraussetzungen enthalten einen Kreis. Bitte prerequisites korrigieren.');
      ready.forEach(id => { pending.delete(id); done.add(id); });
    }
    return {raw,meta,topics,questions,exams,media,visualBriefs,lessons,sources,glossary:Array.isArray(raw.glossary)?raw.glossary:[]};
  }

  function buildPlan(set, now) {
    const current = Number.isFinite(now) ? now : Date.now();
    const validated = set && set.raw && set.topics && set.questions ? set : validatePackage(set);
    const topics = validated.topics;
    const pending = new Set(topics.map(topic => String(topic.id)));
    const ordered = [];
    while (pending.size) {
      const ready = topics.filter(topic => pending.has(String(topic.id)) && (topic.prerequisites || []).every(id => ordered.some(done => String(done.id) === String(id))));
      ready.forEach(topic => { ordered.push(topic); pending.delete(String(topic.id)); });
      if (!ready.length) throw new Error('Lernpfad kann wegen zyklischer Themenvoraussetzungen nicht erstellt werden.');
    }
    const steps = [];
    ordered.forEach((topic, index) => {
      const id = String(topic.id);
      const lesson = validated.lessons.find(item => String(item.topicId || '') === id);
      const questionCount = validated.questions.filter(item => String(item.topicId) === id).length;
      const mediaCount = validated.media.filter(item => String(item.topicId || '') === id).length;
      if (lesson) steps.push({id:'lesson:'+id,topicId:id,type:'learn',title:'Thema verstehen: '+clean(topic.title),resourceId:lesson.id || null,status:'ready'});
      if (mediaCount) steps.push({id:'media:'+id,topicId:id,type:'media',title:'Visualisierung oder Audio ansehen',resourceIds:validated.media.filter(item=>String(item.topicId||'')===id).map(item=>String(item.id)),status:'ready'});
      if (questionCount) steps.push({id:'practice:'+id,topicId:id,type:'practice',title:'Wissen aktiv abrufen',questionCount,status:'ready'});
      if (questionCount) steps.push({id:'review:'+id,topicId:id,type:'review',title:'Wiederholung einplanen',questionCount,status:'scheduled'});
    });
    const examDate = clean(validated.meta.examDate);
    const daysUntilExam = /^\d{4}-\d{2}-\d{2}$/.test(examDate) ? Math.ceil((Date.parse(examDate+'T23:59:59')-current)/DAY) : null;
    return {
      version:1, generatedAt:new Date(current).toISOString(), examDate:examDate || null, daysUntilExam,
      topicOrder:ordered.map(topic=>String(topic.id)), steps,
      progress:{}, assessments:[],
      planning:{estimatedStudyMinutes:Number(validated.meta.estimatedStudyMinutes)||null, daysUntilExam, source:'imported-course-materials'}
    };
  }

  function topicStats(project, state, now) {
    const set = project && project.learningSet || {};
    const topics = Array.isArray(set.topics) ? set.topics : [];
    const cards = (Array.isArray(state && state.cards) ? state.cards : []).filter(card=>String(card.p)===String(project.id));
    const current = Number.isFinite(now) ? now : Date.now();
    const stats = {};
    topics.forEach(topic=>{
      const questions = cards.filter(card=>String(card.ch||'')===String(topic.title));
      let attempts=[];
      let due=0;
      questions.forEach(card=>{
        const entry=(state && state.stats && state.stats[card.id]) || {};
        if(Array.isArray(entry.attempts)) attempts.push(...entry.attempts);
        if(Number(entry.due)>0 && Number(entry.due)<=current) due++;
      });
      attempts.sort((x,y)=>(Number(x.at)||0)-(Number(y.at)||0));
      const recent=attempts.slice(-8);
      const accuracy=recent.length?Math.round(recent.reduce((sum,item)=>sum+Math.max(0,Math.min(1,Number(item.score)||0)),0)/recent.length*100):null;
      const savedProgress=set.learningPath && set.learningPath.progress && set.learningPath.progress[String(topic.id)];
      stats[String(topic.id)]={
        attempts:Math.max(recent.length,Number(savedProgress && savedProgress.attempts)||0),
        right:recent.filter(item=>Number(item.score)>=.6).length,
        wrong:recent.filter(item=>Number(item.score)<.6).length,
        due,accuracy:accuracy===null&&savedProgress?Number(savedProgress.mastery):accuracy,
        questionCount:questions.length
      };
    });
    return stats;
  }

  function buildExamSchedule(set, now) {
    const meta=set && set.metadata || {};
    const examDate=clean(meta.examDate);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(examDate)) return null;
    const current=Number.isFinite(now)?now:Date.now();
    const examEnd=Date.parse(examDate+'T23:59:59');
    if(!Number.isFinite(examEnd)) return null;
    const daysUntilExam=Math.max(0,Math.ceil((examEnd-current)/DAY));
    const estimatedStudyMinutes=Number(meta.estimatedStudyMinutes);
    return {
      examDate, daysUntilExam,
      estimatedStudyMinutes:Number.isFinite(estimatedStudyMinutes)&&estimatedStudyMinutes>0?estimatedStudyMinutes:null,
      dailyMinutes:Number.isFinite(estimatedStudyMinutes)&&estimatedStudyMinutes>0
        ?Math.ceil(estimatedStudyMinutes/Math.max(1,daysUntilExam)):null,
      isExamDay:daysUntilExam===0
    };
  }

  function getNextActions(project, state, now) {
    const set=project && project.learningSet || {};
    const plan=set.learningPath || buildPlan(set,now);
    const stats=topicStats(project,state||{},now);
    const schedule=buildExamSchedule(set,now);
    const topics=set.topics||[];
    const ordered=plan.topicOrder||topics.map(topic=>String(topic.id));
    const actions=[];
    ordered.forEach(id=>{
      const topic=topics.find(item=>String(item.id)===String(id));
      if(!topic)return;
      const stat=stats[id]||{attempts:0,accuracy:null,due:0,questionCount:0};
      const hasLesson=(set.lessons||set.content||[]).some(item=>String(item.topicId||'')===String(id));
      if(stat.due>0) actions.push({topicId:id,title:'Fällige Wiederholung: '+topic.title,reason:stat.due+' Fragen fällig',kind:'review',priority:100+stat.due});
      else if(stat.attempts===0 && hasLesson) actions.push({topicId:id,title:'Grundlagen lernen: '+topic.title,reason:'Noch keine Lernaktivität erfasst',kind:'learn',priority:80});
      else if(stat.attempts===0 && stat.questionCount>0) actions.push({topicId:id,title:'Erste Wissensabfrage: '+topic.title,reason:'Lernstand noch nicht erfasst',kind:'practice',priority:75});
      else if(stat.accuracy!==null && stat.accuracy<70) actions.push({topicId:id,title:'Wissenslücke schließen: '+topic.title,reason:'Bisher '+stat.accuracy+' % richtige Antworten',kind:'weakness',priority:90-stat.accuracy});
      else if(stat.accuracy!==null && stat.accuracy>=70) actions.push({topicId:id,title:'Wissen festigen: '+topic.title,reason:'Transfer und gemischte Abfragen',kind:'transfer',priority:55});
    });
    if(schedule && schedule.daysUntilExam<=7) actions.forEach(action=>{ action.priority+=25; action.examUrgency='high'; });
    else if(schedule && schedule.daysUntilExam<=21) actions.forEach(action=>{ action.priority+=10; action.examUrgency='medium'; });
    return actions.sort((a,b)=>b.priority-a.priority).slice(0,5);
  }

  function recordAssessment(project, topicId, assessment, now) {
    if(!project || !project.learningSet) throw new Error('Lernprojekt nicht gefunden.');
    const topic=(project.learningSet.topics||[]).find(item=>String(item.id)===String(topicId));
    if(!topic) throw new Error('Thema nicht gefunden.');
    const score=Math.max(0,Math.min(1,Number(assessment && assessment.score)||0));
    const confidence=Math.max(0,Math.min(1,Number(assessment && assessment.confidence)||0));
    const current=Number.isFinite(now)?now:Date.now();
    const path=project.learningSet.learningPath || (project.learningSet.learningPath=buildPlan(project.learningSet,current));
    const previous=path.progress[String(topicId)]||{mastery:0,attempts:0};
    const attempts=previous.attempts+1;
    const mastery=Math.round((previous.mastery*previous.attempts + score*100)/attempts);
    const intervalDays=mastery>=90 && confidence>=.8?7:mastery>=75?3:mastery>=50?1:0;
    const nextReviewAt=new Date(current+intervalDays*DAY).toISOString();
    path.progress[String(topicId)]={mastery,attempts,lastScore:score,lastConfidence:confidence,lastAssessedAt:new Date(current).toISOString(),nextReviewAt};
    path.assessments.push({topicId:String(topicId),score,confidence,at:new Date(current).toISOString(),source:clean(assessment && assessment.source)||'self-assessment'});
    return path.progress[String(topicId)];
  }

  root.MindlesslyLearningPath={validatePackage,buildPlan,buildExamSchedule,topicStats,getNextActions,recordAssessment,questionTypes:[...TYPES],mediaTypes:[...MEDIA]};
})(typeof window!=='undefined'?window:globalThis);
