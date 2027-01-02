/* Mindlessly Knowledge Base v1
 * Structured, offline-first index for editorial knowledge cards.
 * Keeps the legacy card shape intact while adding stable IDs, taxonomy,
 * searchable metadata and transparent source status.
 */
(() => {
  'use strict';
  if (typeof window === 'undefined' || window.MindlesslyKnowledgeBase) return;

  const PRIMARY_CATEGORIES = [
    {id:'wissensfakten',label:'Wissensfakten'},
    {id:'buecher',label:'Bücher'},
    {id:'magazine-artikel',label:'Magazine und Artikel'},
    {id:'sportwissen',label:'Sportwissen'},
    {id:'tschechisch',label:'Tschechisch'},
    {id:'quizfragen',label:'Quizfragen'},
    {id:'lernimpulse',label:'Lernimpulse'}
  ];
  const TOPIC_AREAS = [
    {id:'mensch-denken-verhalten',label:'Mensch, Denken & Verhalten'},
    {id:'gesundheit-koerper-wohlbefinden',label:'Gesundheit, Körper & Wohlbefinden'},
    {id:'sport-bewegung-leistung',label:'Sport, Bewegung & Leistung'},
    {id:'naturwissenschaften',label:'Naturwissenschaften'},
    {id:'natur-umwelt-nachhaltigkeit',label:'Natur, Umwelt & Nachhaltigkeit'},
    {id:'technik-digitalisierung-zukunft',label:'Technik, Digitalisierung & Zukunft'},
    {id:'wirtschaft-unternehmen-finanzen',label:'Wirtschaft, Unternehmen & Finanzen'},
    {id:'gesellschaft-politik-recht',label:'Gesellschaft, Politik & Recht'},
    {id:'geschichte-zeitgeschehen',label:'Geschichte & Zeitgeschehen'},
    {id:'geografie-laender-kulturen',label:'Geografie, Länder & Kulturen'},
    {id:'sprache-kommunikation-literatur',label:'Sprache, Kommunikation & Literatur'},
    {id:'kunst-kultur-kreativitaet',label:'Kunst, Kultur & Kreativität'},
    {id:'medien-journalismus-information',label:'Medien, Journalismus & Information'},
    {id:'bildung-studium-beruf',label:'Bildung, Studium & Beruf'},
    {id:'alltag-wohnen-praktische-faehigkeiten',label:'Alltag, Wohnen & praktische Fähigkeiten'},
    {id:'philosophie-ethik-weltanschauung',label:'Philosophie, Ethik & Weltanschauung'},
    {id:'freizeit-hobbys-interessen',label:'Freizeit, Hobbys & Interessen'},
    {id:'ernaehrung-lebensmittel-kulinarik',label:'Ernährung, Lebensmittel & Kulinarik'},
    {id:'daten-logik-analytisches-denken',label:'Daten, Logik & analytisches Denken'},
    {id:'persoenliche-entwicklung-lebensgestaltung',label:'Persönliche Entwicklung & Lebensgestaltung'},
    {id:'querschnittsthemen-besondere-perspektiven',label:'Querschnittsthemen und besondere Perspektiven'}
  ];
  const topicById = new Map(TOPIC_AREAS.map(item=>[item.id,item]));
  const primaryById = new Map(PRIMARY_CATEGORIES.map(item=>[item.id,item]));
  const slug = value => String(value||'').toLocaleLowerCase('de').normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const textOf = item => [item?.t,item?.topic,item?.subject,item?.k,item?.type,item?.h,item?.title,item?.q,item?.x,item?.e,item?.m,item?.s,item?.summary,item?.central,item?.notes,item?.author].filter(Boolean).join(' ');
  const topicRules = [
    [/ernaehr|naehrstoff|kohlenhydrat|protein|eiweiss|fett|glykogen|hydration|fluessigkeit|koffein|kreatin|mahlzeit|essen|lebensmittel|vitamin/, 'ernaehrung-lebensmittel-kulinarik'],
    [/training|kanu|padd|sport|athlet|wettkampf|leistung|laktat|regeneration|periodisierung|krafttraining|ausdauer|biomechanik|bewegung|taper|intervall|vo2|critical-power|schwimm|lauf|muskel/, 'sport-bewegung-leistung'],
    [/schlaf|gesundheit|koerper|herz|blut|ermued|fatigue|stress|zyklus|menstru|wohlbefind|erholung|verletz|immunsystem/, 'gesundheit-koerper-wohlbefinden'],
    [/psycholog|gewohnheit|aufmerksamkeit|entscheidung|motivation|verhalten|gedaechtnis|lernen|fokus|bias|kognition|emotion/, 'mensch-denken-verhalten'],
    [/datenschutz|datenminimierung|personenbezogen|grundverordnung|dsgvo|privacy|recht|gesetz/, 'gesellschaft-politik-recht'],
    [/statistik|daten|korrelation|kausalitaet|median|mittelwert|stichprobe|kennzahl|messung|reliabil|validitaet|wahrscheinlich|prozent|quote/, 'daten-logik-analytisches-denken'],
    [/business|management|wirtschaft|unternehmen|finanz|markt|kosten|preis|stakeholder|sponsor|strategie|organisation|fuehrung|verein|verband|liga/, 'wirtschaft-unternehmen-finanzen'],
    [/geschichte|histor|revolution|zeitgeschehen|vergangenheit|jahrhundert|antike|mittelalter/, 'geschichte-zeitgeschehen'],
    [/natur|umwelt|nachhalt|biodivers|oekolog|fluss|wald|klima|wasser|tier|pflanze/, 'natur-umwelt-nachhaltigkeit'],
    [/physik|chemie|biolog|wissenschaft|energie|widerstand|kraft|zelle|stoffwechsel|temperatur/, 'naturwissenschaften'],
    [/digital|technik|ki|kuenstlich|algorithm|software|computer|internet|technolog/, 'technik-digitalisierung-zukunft'],
    [/tschech|czech|sprache|wortschatz|grammatik|kommunikation|literatur|buch|lesen|autor|text|schreiben/, 'sprache-kommunikation-literatur'],
    [/bildung|studium|beruf|schule|universitaet|karriere|kompetenz|didaktik|pruefung/, 'bildung-studium-beruf'],
    [/gesellschaft|politik|recht|gesetz|demokratie|soziale|gleichberecht|gender|frauen|menschenrecht/, 'gesellschaft-politik-recht'],
    [/geografie|land|region|stadt|laender|reise|bevoelker/, 'geografie-laender-kulturen'],
    [/kunst|kultur|kreativ|musik|design|film|fotografie/, 'kunst-kultur-kreativitaet'],
    [/medien|journal|information|nachricht|quelle|fake|journalismus|kommunikation/, 'medien-journalismus-information'],
    [/alltag|wohnen|haushalt|praktisch|organisation|routine|zeitmanagement/, 'alltag-wohnen-praktische-faehigkeiten'],
    [/philosoph|ethik|moral|wert|sinn|gerechtigkeit/, 'philosophie-ethik-weltanschauung'],
    [/freizeit|hobby|interesse|spiel|reisen|naturerlebnis/, 'freizeit-hobbys-interessen'],
    [/ziel|selbstoptim|selbstentwicklung|persoenlich|reflexion|habit|produktiv|selbstregulation/, 'persoenliche-entwicklung-lebensgestaltung']
  ];
  const primaryFor = item => {
    if (item.primaryCategoryId && primaryById.has(item.primaryCategoryId)) return item.primaryCategoryId;
    const group = slug(item.t || item.topic || item.subject);
    const format = slug(item.k || item.type);
    if (group === 'sport' || group === 'management') return 'sportwissen';
    if (group === 'bucher' || group === 'buch' || format === 'buch' || format === 'book') return 'buecher';
    if (format === 'article' || format === 'magazine') return 'magazine-artikel';
    if (format === 'impulse') return 'lernimpulse';
    if (/tschech|czech|wortschatz|grammatik/.test(slug(textOf(item)))) return 'tschechisch';
    if (/quiz|wissensfrage|multiple-choice|lueckentext|zuordnung/.test(format)) return 'quizfragen';
    if (/sport|training|kanu|padd|leistung|bewegung|laktat|regeneration|biomechanik|athlet|wettkampf|verein|verband|sponsor|liga|zuschauer/.test(slug(textOf(item)))) return 'sportwissen';
    if (/artikel|magazin|reportage|journal|zeitung/.test(format)) return 'magazine-artikel';
    if (format === 'impuls' || format === 'denkfrage') return 'lernimpulse';
    return 'wissensfakten';
  };
  const topicFor = item => {
    if (item.topicAreaId && topicById.has(item.topicAreaId)) return item.topicAreaId;
    const haystack = slug(textOf(item));
    for (const [pattern,id] of topicRules) if (pattern.test(haystack)) return id;
    return 'querschnittsthemen-besondere-perspektiven';
  };
  const tagsFor = (item, topicId) => {
    const tags = Array.isArray(item.tags) ? item.tags.map(value=>String(value).trim().toLocaleLowerCase('de')).filter(Boolean) : [];
    const haystack = slug(textOf(item));
    const rules = [
      [/trainingssteuer|periodisierung|taper|belastungssteuer|trainingslast/, 'trainingssteuerung'],
      [/sportwissenschaft|biomechanik|laktat|vo2|critical-power|bewegungs|motorisch/, 'sportwissenschaft'],
      [/ernaehr|naehrstoff|kohlenhydrat|protein|eiweiss|glykogen|hydration|koffein|kreatin/, 'sporternährung'],
      [/gewohnheit|habit|routine|wenn-dann|implementation-intention/, 'gewohnheiten'],
      [/selbstoptim|produktiv|ziel|fokus|reflexion|selbstregulation/, 'selbstentwicklung'],
      [/psycholog|motivation|aufmerksamkeit|entscheidung|verhalten/, 'psychologie'],
      [/daten|statistik|korrelation|median|kennzahl|messung/, 'datenkompetenz'],
      [/business|management|wirtschaft|unternehmen|sponsor|stakeholder/, 'management']
    ];
    for (const [pattern,tag] of rules) if (pattern.test(haystack)) tags.push(tag);
    const topic = topicById.get(topicId);
    if (topic) tags.push(topic.label.toLocaleLowerCase('de'));
    return [...new Set(tags)].slice(0,8);
  };
  const sourceFor = item => {
    const label = String(item.s || item.sourceLabel || item.source?.label || '').trim();
    const url = String(item.sourceUrl || item.url || item.source?.url || '').trim();
    const verified = !!(url && item.sourceVerified === true);
    return {
      label,
      url: /^https:\/\//i.test(url) ? url : '',
      status: verified ? 'verified-link' : url ? 'unverified-link' : label ? 'citation-only' : 'missing',
      verified
    };
  };
  const legacyRows = Array.isArray(window.MindlesslyKnowledgeRows) ? window.MindlesslyKnowledgeRows : [];
  const classify = item => {
    const primaryCategoryId = primaryFor(item || {});
    const topicAreaId = topicFor(item || {});
    const source = sourceFor(item || {});
    return {
      primaryCategoryId,
      topicAreaId,
      topicTags: tagsFor(item || {},topicAreaId),
      difficulty: Math.max(1,Math.min(3,Number(item?.n ?? item?.difficulty)||1)),
      source,
      sourceStatus: source.status
    };
  };
  const records = legacyRows.map(item => Object.assign(item, {
    recordId: 'knowledge-' + String(item.i).padStart(3,'0'),
    schemaVersion: 1,
    ...classify(item),
    searchableText: textOf(item).toLocaleLowerCase('de')
  }));
  const byRecordId = new Map(records.map(item=>[item.recordId,item]));
  const byLegacyId = new Map(records.map(item=>[String(item.i),item]));
  const matches = (item, filters={}) => {
    if (filters.primaryCategoryId && item.primaryCategoryId !== filters.primaryCategoryId) return false;
    if (filters.topicAreaId && item.topicAreaId !== filters.topicAreaId) return false;
    if (filters.difficulty && Number(item.difficulty) !== Number(filters.difficulty)) return false;
    if (filters.format && slug(item.k) !== slug(filters.format)) return false;
    if (filters.sourceStatus && item.sourceStatus !== filters.sourceStatus) return false;
    if (filters.tag && !item.topicTags.includes(String(filters.tag).toLocaleLowerCase('de'))) return false;
    return true;
  };
  const search = (query='',filters={}) => {
    const terms = slug(query).split('-').filter(Boolean);
    return records.filter(item=>matches(item,filters)).map(item=>{
      const haystack = slug(item.searchableText);
      const score = terms.reduce((sum,term)=>sum+(haystack.includes(term)?(slug(item.h).startsWith(term)?4:1):0),0);
      return {item,score};
    }).filter(result=>!terms.length||result.score>0)
      .sort((a,b)=>b.score-a.score||String(a.item.h).localeCompare(String(b.item.h),'de'))
      .map(result=>result.item);
  };
  const getAll = (filters={}) => records.filter(item=>matches(item,filters));
  const getById = id => byRecordId.get(String(id)) || null;
  const getByLegacyId = id => byLegacyId.get(String(id)) || null;
  const stats = () => {
    const countBy = (field,items) => items.reduce((result,item)=>{const key=item[field]||'unknown';result[key]=(result[key]||0)+1;return result;},{});
    return {
      total:records.length,
      byPrimaryCategory:countBy('primaryCategoryId',records),
      byTopicArea:countBy('topicAreaId',records),
      bySourceStatus:countBy('sourceStatus',records),
      byDifficulty:countBy('difficulty',records)
    };
  };
  const validate = () => {
    const issues=[];
    const seen=new Set();
    const add=(item,code)=>issues.push({id:item.recordId,code});
    const contextDependentQuestion=/^(?:was passiert (?:danach|dann|dabei)|was bleibt|wie heißt (?:der|dieser) effekt|was bedeutet das|welcher effekt tritt ein|was folgt danach)\s*\?$/i;
    records.forEach(item=>{
      if(seen.has(item.recordId))add(item,'duplicate-id');
      seen.add(item.recordId);
      if(!String(item.h||'').trim())add(item,'missing-title');
      if(!String(item.x||'').trim())add(item,'missing-explanation');
      if(!String(item.s||'').trim())add(item,'missing-source');
      if(!String(item.m||'').trim())add(item,'missing-context-note');
      if(String(item.e||'').trim().length<20)add(item,'practice-note-too-short');
      const question=String(item.f||'').trim();
      if(!question)add(item,'missing-question');
      else {
        if(question.length<25)add(item,'question-too-short');
        if(!/\?\s*$/.test(question))add(item,'question-missing-question-mark');
        if(contextDependentQuestion.test(question))add(item,'question-context-dependent');
      }
      const answers=Array.isArray(item.a)?item.a.map(value=>String(value).trim()).filter(Boolean):[];
      const normalized=answers.map(value=>value.toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g,''));
      if(new Set(normalized).size<3)add(item,'insufficient-answer-options');
      if(new Set(normalized).size!==normalized.length)add(item,'duplicate-answer-option');
      if(!primaryById.has(item.primaryCategoryId))add(item,'invalid-primary-category');
      if(!topicById.has(item.topicAreaId))add(item,'invalid-topic-area');
    });
    return {valid:issues.length===0,issues};
  };

  window.MindlesslyKnowledgeBase = Object.freeze({
    version:1,
    schema:{id:'mindlessly-knowledge-record',version:1,legacyFields:['i','t','k','n','h','q','x','e','m','s','f','a']},
    primaryCategories:PRIMARY_CATEGORIES,
    topicAreas:TOPIC_AREAS,
    records,
    getAll,
    getById,
    getByLegacyId,
    classify,
    search,
    stats,
    validate
  });
})();
