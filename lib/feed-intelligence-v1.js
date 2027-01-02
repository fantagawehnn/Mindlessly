/* Mindlessly — intelligent mixed-feed taxonomy and adaptive scheduling.
   Existing content is classified at render time. Test posts remain ephemeral. */
(() => {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined' || window.__mindlesslyFeedIntelligenceV1) return;
  window.__mindlesslyFeedIntelligenceV1 = true;

  const categories = [
    'Wissen & Bildung',
    'Bücher & Literatur',
    'Audio & Podcasts',
    'Video & visuelle Medien',
    'Lernen & Wiederholung',
    'Denken, Alltag & Inspiration',
    'Eigene Inhalte & Bibliothek'
  ];
  const slug = value => String(value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const safeText = value => String(value == null ? '' : value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const state = {cursor:0, observer:null, lastCategory:'', lastType:'', recentCategories:[], recentTypes:[], sinceReview:99, shown:new Set()};
  // Editorial fixtures are opt-in and never appear in a normal user feed.
  const feedTestMode = new URLSearchParams(window.location.search).get('feedTest') === '1';
  const testContent = [
    {category:0,type:'Erklärbeitrag',title:'Warum Erholung Leistung möglich macht',copy:'Training setzt einen Reiz. Anpassung entsteht erst, wenn Belastung und Erholung zusammenwirken.',interaction:'Lesen',duration:3},
    {category:0,type:'Fakt',title:'Dein Gehirn sortiert Reize vor',copy:'Aufmerksamkeit filtert Informationen, bevor du sie bewusst verarbeitest. Was auffällt, hängt auch von Erwartung und Kontext ab.',interaction:'Entdecken',duration:1},
    {category:0,type:'Vergleich',title:'Korrelation ist nicht Ursache',copy:'Zwei Werte können gemeinsam steigen, ohne dass der eine den anderen verursacht. Eine dritte Variable kann beide beeinflussen.',interaction:'Vergleichen',duration:2},
    {category:0,type:'Infografik',title:'Eine Idee, drei Ebenen',copy:'Beobachtung beschreibt, was passiert. Erklärung fragt warum. Anwendung prüft, was daraus folgt.',interaction:'Grafik ansehen',duration:1},
    {category:0,type:'Wissensfrage',title:'Was macht eine gute Erklärung aus?',copy:'Sie beschreibt einen Zusammenhang, nennt Bedingungen und macht überprüfbare Vorhersagen möglich.',interaction:'Antworten',duration:1},
    {category:1,type:'Buchempfehlung',title:'Thinking in Systems',copy:'Donella Meadows erklärt Rückkopplungen, Verzögerungen und Hebelpunkte — ein Einstieg in komplexes Denken.',meta:'Donella H. Meadows · Sachbuch',interaction:'Buch entdecken',duration:2},
    {category:1,type:'Buchgedanke',title:'Systeme statt Vorsätze',copy:'Eine hilfreiche Frage aus der Gewohnheitsliteratur: Wie lässt sich die Umgebung so gestalten, dass gutes Handeln leichter wird?',interaction:'Gedanke öffnen',duration:1},
    {category:1,type:'Zitatkarte',title:'Kleine Schritte, klare Richtung',copy:'Ein kurzer Leseimpuls über Kontinuität: Fortschritt entsteht häufig aus wiederholbaren Handlungen statt aus einzelnen Kraftakten.',meta:'Lesenotiz · Testinhalt',interaction:'Zitat ansehen',duration:1},
    {category:1,type:'Zusammenfassung',title:'Schnelles und langsames Denken',copy:'Intuition ist effizient. Reflektiertes Prüfen hilft, wenn Entscheidungen komplex oder folgenreich sind.',meta:'Daniel Kahneman · Zusammenfassung',interaction:'Zusammenfassung',duration:3},
    {category:1,type:'Leseliste',title:'Drei Bücher über Entscheidungen',copy:'Eine kuratierte Testliste zu Urteilen, Gewohnheiten und systemischem Denken — ohne externe Kauf- oder Downloadlinks.',interaction:'Liste ansehen',duration:2},
    {category:2,type:'Podcast-Episode',title:'Wie Gewohnheiten entstehen',copy:'Ein redaktioneller Episoden-Teaser über Auslöser, Wiederholung und die Rolle der Umgebung. Kein Player ohne echte Audiodatei.',meta:'Podcast · 24 Min · Testvorschau',interaction:'Episodeninfo',duration:1},
    {category:2,type:'Interview',title:'Was gute Fragen bewirken',copy:'Ein Gesprächsformat über aktives Zuhören, Nachfragen und den Unterschied zwischen Meinung und Erfahrung.',meta:'Interview · 18 Min · Testvorschau',interaction:'Gespräch entdecken',duration:1},
    {category:2,type:'Audio-Erklärung',title:'Laktat kurz erklärt',copy:'Ein kompakter Hörbeitrag würde hier den Laktatstoffwechsel erklären. Die Karte testet das Audio-Layout ohne erfundene Audiodatei.',meta:'Audio-Wissen · Testvorschau',interaction:'Audio-Info',duration:2},
    {category:2,type:'Hörimpuls',title:'Eine Minute Perspektivwechsel',copy:'Ein kurzer Impuls zum bewussten Wechsel der Perspektive — als redaktionelle Vorschau, nicht als abspielbare Aufnahme.',meta:'Hörimpuls · Testvorschau',interaction:'Impuls öffnen',duration:1},
    {category:2,type:'Podcast-Reihe',title:'Wissenschaft im Alltag',copy:'Eine Serienvorschau mit kurzen Gesprächen zu Psychologie, Sport und Gesellschaft. Player erscheinen erst mit echten Episoden-Dateien.',meta:'Podcast-Serie · Testvorschau',interaction:'Reihe ansehen',duration:2},
    {category:3,type:'Video',title:'Warum Wasser Widerstand erzeugt',copy:'Eine Videovorschau für eine anschauliche Erklärung von Strömung und Geschwindigkeit. Es wird kein Video-Player simuliert.',meta:'Erklärvideo · 6 Min · Testvorschau',interaction:'Videoinfo',duration:1},
    {category:3,type:'Dokumentation',title:'Leben am Fluss',copy:'Eine redaktionelle Vorschau auf eine kurze Dokumentation über Flusslandschaften und die Menschen, die dort leben.',meta:'Dokumentation · 22 Min · Testvorschau',interaction:'Film entdecken',duration:2},
    {category:3,type:'Video-Erklärung',title:'So funktioniert Spaced Repetition',copy:'Ein visueller Ablauf zeigt, warum Wiederholungsabstände mit dem Erinnerungsstand wachsen sollten.',meta:'Animation · Testvorschau',interaction:'Ablauf ansehen',duration:1},
    {category:3,type:'Fotostory',title:'Ein Tag am Trainingsfluss',copy:'Eine Bildstrecke könnte Training, Natur und Alltag verbinden. Bilder werden nur gezeigt, wenn echte Fotos hinterlegt sind.',meta:'Fotostory · Testvorschau',interaction:'Story ansehen',duration:2},
    {category:3,type:'Visueller Vergleich',title:'Zwei Wege, ein Ziel',copy:'Ein visueller Vergleich stellt zwei Lösungswege gegenüber und zeigt, wann welcher Ansatz sinnvoll sein kann.',interaction:'Vergleich ansehen',duration:1},
    {category:4,type:'Studien-Lernkarte',title:'Was ist aktives Abrufen?',copy:'Die Antwort wird erst beim Aufdecken sichtbar. Im echten Lernbereich wird anschließend die bestehende Wiederholungslogik verwendet.',interaction:'Aufdecken',duration:1,active:true},
    {category:4,type:'Tschechisch-Wortschatz',title:'řeka',copy:'Was bedeutet „řeka“ auf Deutsch? Diese Testkarte prüft die kompakte Sprachquiz-Darstellung.',meta:'Tschechisch · Wortschatz',interaction:'Antworten',duration:1,active:true},
    {category:4,type:'Wissensquiz',title:'Welche Aussage beschreibt Rückkopplung?',copy:'A: Eine Wirkung verändert später ihre eigene Ursache. B: Zwei Ereignisse passieren zufällig gleichzeitig.',interaction:'Quiz beantworten',duration:1,active:true},
    {category:4,type:'Lückentext',title:'Eine Hypothese ist überprüfbar',copy:'Ergänze gedanklich: Eine gute Hypothese macht eine konkrete, ______ Vorhersage.',interaction:'Lücke lösen',duration:1,active:true},
    {category:4,type:'Zuordnung',title:'Begriff und Bedeutung',copy:'Ordne „Korrelation“, „Kausalität“ und „Hypothese“ ihrer passenden kurzen Definition zu.',interaction:'Zuordnen',duration:2,active:true},
    {category:5,type:'Denkfrage',title:'Wann ist weniger mehr?',copy:'Welche Aufgabe würdest du streichen, wenn du heute nur eine Sache wirklich gut erledigen könntest?',interaction:'Nachdenken',duration:1,active:true},
    {category:5,type:'Perspektivwechsel',title:'Betrachte das Problem von außen',copy:'Was würde eine Person bemerken, die nicht in deiner Situation steckt und keine deiner bisherigen Annahmen teilt?',interaction:'Perspektive wechseln',duration:1,active:true},
    {category:5,type:'Dilemma',title:'Sicherheit oder Möglichkeit?',copy:'Du kannst einen verlässlichen kleinen Fortschritt wählen oder eine riskantere Chance mit größerem Potenzial. Welche Information fehlt dir?',interaction:'Abwägen',duration:2,active:true},
    {category:5,type:'Mythoscheck',title:'Multitasking spart Zeit',copy:'Häufiger Aufgabenwechsel kostet Aufmerksamkeit. Prüfe, ob paralleles Arbeiten hier wirklich parallel oder nur schnelleres Umschalten bedeutet.',interaction:'Mythos prüfen',duration:1,active:true},
    {category:5,type:'Praxiswissen',title:'Die Zwei-Minuten-Schwelle',copy:'Reduziere den Einstieg in eine Aufgabe so weit, dass du ohne große Vorbereitung beginnen kannst. Danach entscheidest du neu.',interaction:'Ausprobieren',duration:1},
    {category:6,type:'Gespeicherter Artikel',title:'Ein Artikel für später',copy:'Eine Vorschau auf einen gespeicherten Artikel mit eigener Zusammenfassung und Originalquelle. In dieser Testkarte wird nichts in der Bibliothek gespeichert.',meta:'Bibliothek · Testinhalt',interaction:'Eintrag ansehen',duration:2},
    {category:6,type:'Gespeichertes Buch',title:'Ein Buch in deiner Sammlung',copy:'Buchvorschau mit Autor und Notiz. Ein echter Eintrag wird aus der bestehenden Bibliothek übernommen, nicht kopiert.',meta:'Bibliothek · Testinhalt',interaction:'Eintrag ansehen',duration:2},
    {category:6,type:'Gespeicherter Podcast',title:'Eine Episode zum Wiederfinden',copy:'Gespeicherte Audioinhalte erscheinen hier mit Zusammenfassung und Player, sobald eine echte Audiodatei vorhanden ist.',meta:'Bibliothek · Testvorschau',interaction:'Eintrag ansehen',duration:1},
    {category:6,type:'Gespeichertes Video',title:'Ein Video in deiner Sammlung',copy:'Eine gespeicherte Videovorschau mit echtem Player, sobald eine Videodatei oder gültige Videoquelle vorhanden ist.',meta:'Bibliothek · Testvorschau',interaction:'Eintrag ansehen',duration:1},
    {category:6,type:'Eigene Notiz',title:'Eine Erkenntnis festhalten',copy:'Eine persönliche Notiz kann einen Gedanken, eine Frage oder eine Verbindung zu einem Lernprojekt enthalten.',meta:'Eigene Inhalte · Testinhalt',interaction:'Notiz ansehen',duration:1}
  ];

  const categoryForKnowledge = item => {
    const topic = String(item?.t || '').toLowerCase();
    const title = String(item?.h || '').toLowerCase();
    if (/buch|literatur|lesen/.test(topic)) return 1;
    if (item?.videoUrl || item?.video) return 3;
    if (item?.audioUrl || item?.audio) return 2;
    if (item?.cover || item?.imageUrl) return 3;
    if (/aha|psychologie|business|management|alltag|motivation/.test(topic) || /denk|entscheidung|gewohnheit|motivation|perspektive/.test(title)) return 5;
    return 0;
  };
  const categoryForLibrary = item => {
    const type = String(item?.type || '').toLowerCase();
    if (type === 'book') return 1;
    if (type === 'podcast' || type === 'audio') return 2;
    if (type === 'video') return 3;
    if (type === 'impulse') return 5;
    return 6;
  };
  const primaryCategoryFor = (family, type, topic, title='', body='', sourceGroup='') => {
    const group = slug(sourceGroup);
    const format = slug(type);
    const text = slug([topic, title, body].join(' '));
    if (group === 'sport' || group === 'management') return 'sportwissen';
    if (group === 'bucher' || group === 'buch' || format === 'buch' || format === 'book') return 'buecher';
    if (/tschech|czech|wortschatz|grammatik/.test(text)) return 'tschechisch';
    if (/quiz|wissensfrage|multiple-choice|lueckentext|zuordnung/.test(format)) return 'quizfragen';
    if (/sport|training|kanu|padd|leistung|bewegung|laktat|regeneration|biomechanik|athlet|wettkampf|verein|verband|sponsor|liga|zuschauer/.test(text)) return 'sportwissen';
    if (/artikel|magazin|reportage|journal|zeitung/.test(text) || format === 'article') return 'magazine-artikel';
    if (format === 'impuls' || format === 'denkfrage') return 'lernimpulse';
    if (family === 1) return 'buecher';
    return 'wissensfakten';
  };
  const topicTagsFor = (explicitTags, title='', body='') => {
    const raw = Array.isArray(explicitTags) ? explicitTags : String(explicitTags || '').split(/[,;|#]/);
    const tags = raw.map(value=>String(value||'').trim().toLocaleLowerCase('de')).filter(value=>value && value.length<=64);
    const text = slug([title, body].join(' '));
    const rules = [
      [/sport|training|kanu|padd|leistung|laktat|biomechanik/, 'sport'],
      [/psycholog|gewohnheit|aufmerksamkeit|entscheidung/, 'psychologie'],
      [/statistik|daten|korrelation|kausalitaet/, 'daten-und-statistik'],
      [/natur|umwelt|fluss|wasser/, 'natur-und-umwelt'],
      [/technik|digital|kuenstliche-intelligenz/, 'technik-und-digitalisierung'],
      [/geschichte|histor/, 'geschichte']
    ];
    for (const [pattern, tag] of rules) if (pattern.test(text) && !tags.includes(tag)) tags.push(tag);
    return [...new Set(tags)].slice(0, 5);
  };
  const explicitTopics = item => item?.topicTags || item?.tags || item?.topic || '';
  const classifyNode = node => {
    if (node.matches('[data-start-study-reveal],[data-wq],[data-czgcard]')) { const type=node.matches('[data-wq]')?'Tschechisch-Wortschatz':node.matches('[data-czgcard]')?'Grammatik':'Studien-Lernkarte'; return {category:4,type,primaryCategoryId:primaryCategoryFor(4,type),topicTags:[],active:true,due:node.hasAttribute('data-start-study-reveal')}; }
    if (node.matches('[data-q]')) return {category:0,type:'Wissensquiz',primaryCategoryId:'quizfragen',topicTags:[],active:true};
    const libraryId = node.getAttribute('data-start-open-library');
    if (libraryId && typeof kItems === 'function') {
      const item = kItems().find(entry=>String(entry.id)===String(libraryId));
      const family=item?categoryForLibrary(item):6; const type=item?.type||'Bibliothekseintrag'; const topic=explicitTopics(item); const title=item?.title||''; const body=[item?.summary,item?.central,item?.results,item?.notes].filter(Boolean).join(' '); const structured=window.MindlesslyKnowledgeBase?.classify(item)||{}; return {category:family,type,primaryCategoryId:item?.primaryCategoryId||structured.primaryCategoryId||primaryCategoryFor(family,type,topic,title,body),topicAreaId:item?.topicAreaId||structured.topicAreaId||'',topicTags:structured.topicTags||topicTagsFor(topic,title,body),active:false};
    }
    const id = node.getAttribute('data-c');
    if (id && Array.isArray(C)) {
      const item = C.find(entry=>String(entry.i)===String(id));
      const family=item?categoryForKnowledge(item):0; const type=item?.k||item?.t||'Wissensbeitrag'; const topic=item?.topicTags||item?.tags||item?.topic||S.tags?.[id]||''; const title=item?.h||''; const body=[item?.q,item?.x,item?.e,item?.m].filter(Boolean).join(' '); return {category:family,type,primaryCategoryId:item?.primaryCategoryId||primaryCategoryFor(family,type,topic,title,body,item?.t||''),topicAreaId:item?.topicAreaId||'',topicTags:topicTagsFor(topic,title,body),active:false};
    }
    return {category:5,type:'Inspiration',primaryCategoryId:'lernimpulse',topicTags:[],active:true};
  };
  const createTestNode = item => {
    const article = document.createElement('section');
    article.className = 'start-card feed-intelligence-card feed-intelligence-'+slug(item.type);
    article.setAttribute('data-feed-category',String(item.category));
    article.setAttribute('data-feed-type',slug(item.type));
    article.setAttribute('data-feed-test-id',slug(item.title));
    article.setAttribute('data-feed-test','true');
    article.setAttribute('role','group');
    article.setAttribute('aria-label',item.type+': '+item.title+' · Testinhalt');
    article.innerHTML = '<small class="feed-intelligence-kicker">TESTINHALT · '+safeText(categories[item.category])+' · '+safeText(item.type)+'</small>'+
      '<h2>'+safeText(item.title)+'</h2><p>'+safeText(item.copy)+'</p>'+
      (item.meta?'<small class="feed-intelligence-meta">'+safeText(item.meta)+'</small>':'')+
      '<span class="feed-intelligence-action">'+safeText(item.interaction)+' · '+item.duration+' Min.</span>';
    return article;
  };
  const candidateMeta = node => {
    if (node.hasAttribute('data-feed-test')) {
      const item = testContent.find(entry=>slug(entry.title)===node.dataset.feedTestId);
      return {category:item.category,type:item.type,active:!!item.active,due:false,overdue:0};
    }
    const info = classifyNode(node);
    const cardId = node.querySelector('[data-home-study-card]')?.getAttribute('data-home-study-card') || node.getAttribute('data-home-study-card');
    const card = cardId && Array.isArray(Y?.cards) ? Y.cards.find(entry=>String(entry.id)===String(cardId)) : null;
    const due = !!(card && typeof isDue==='function' && isDue(card));
    const overdue = due ? Math.max(0,Date.now()-Number(Y.st?.[card.id]?.due||Date.now()))/86400000 : 0;
    return {...info,due,overdue};
  };
  const score = (candidate, history) => {
    let value = candidate.due ? 82 + Math.min(candidate.overdue,30)*2 : candidate.active ? 46 : 54;
    if (candidate.category===history.lastCategory) value -= 64;
    else if (history.recentCategories.includes(candidate.category)) value -= 25;
    if (candidate.type===history.lastType) value -= 72;
    else if (history.recentTypes.includes(candidate.type)) value -= 26;
    if (candidate.due && history.sinceReview<2) value -= 118;
    if (candidate.active === history.lastActive) value -= 8;
    value += candidate.due ? Math.min(candidate.overdue,14) : 0;
    return value;
  };
  const schedule = nodes => {
    const pool = nodes.filter(node=>node && node.nodeType===1 && !node.classList.contains('start-feed-end')).map(node=>({node,meta:candidateMeta(node)}));
    const ordered = [];
    const history = {lastCategory:state.lastCategory,lastType:state.lastType,recentCategories:[...state.recentCategories],recentTypes:[...state.recentTypes],sinceReview:state.sinceReview,lastActive:null};
    while(pool.length){
      let best=0,bestScore=-Infinity;
      pool.forEach((candidate,index)=>{
        const value=score(candidate.meta,history);
        if(value>bestScore){bestScore=value;best=index;}
      });
      const chosen=pool.splice(best,1)[0];
      ordered.push(chosen.node);
      history.lastCategory=chosen.meta.category;
      history.lastType=chosen.meta.type;
      history.recentCategories=[chosen.meta.category,...history.recentCategories].slice(0,3);
      history.recentTypes=[chosen.meta.type,...history.recentTypes].slice(0,3);
      history.sinceReview=chosen.meta.due?0:history.sinceReview+1;
      history.lastActive=!!chosen.meta.active;
      chosen.node.dataset.feedCategory=String(chosen.meta.category);
      chosen.node.dataset.feedType=slug(chosen.meta.type);
      chosen.node.dataset.feedPrimaryCategory=chosen.meta.primaryCategoryId || 'wissensfakten';
      chosen.node.dataset.feedTopicTags=(chosen.meta.topicTags || []).join('|');
      chosen.node.dataset.feedTopicArea=chosen.meta.topicAreaId || '';
    }
    ordered.forEach(node=>{const parent=node.parentElement;if(!parent)return;const sentinel=parent.querySelector('.start-feed-end');if(sentinel)parent.insertBefore(node,sentinel);else parent.appendChild(node);});
    state.lastCategory=history.lastCategory;state.lastType=history.lastType;
    state.recentCategories=history.recentCategories;state.recentTypes=history.recentTypes;state.sinceReview=history.sinceReview;
  };
  const addTestBatch = (stream, count=5) => {
    const nodes=[];
    for(let i=0;i<count && state.cursor<testContent.length;i++) {
      const node=createTestNode(testContent[state.cursor++]);
      nodes.push(node);state.shown.add(node.dataset.feedTestId);
    }
    nodes.forEach(node=>stream.appendChild(node));
    return nodes;
  };
  const baseRender = window.renderUnifiedHomeFeed;
  if (typeof baseRender === 'function') {
    window.renderUnifiedHomeFeed = function() {
      state.cursor=0;state.lastCategory='';state.lastType='';state.recentCategories=[];state.recentTypes=[];state.sinceReview=99;state.shown.clear();
      const html=baseRender();
      const template=document.createElement('template');template.innerHTML=html;
      const stream=template.content.querySelector('.start-feed-stream');
      if(stream){if(feedTestMode)addTestBatch(stream,5);schedule([...stream.children]);}
      return template.innerHTML;
    };
  }
  const baseAppend = window.appendHomeFeedBatch;
  if (typeof baseAppend === 'function') {
    window.appendHomeFeedBatch = function() {
      const stream=document.querySelector('.start-feed-stream');
      if(!stream)return;
      const before=new Set([...stream.children]);
      baseAppend();
      const current=document.querySelector('.start-feed-stream');
      if(!current)return;
      const added=[...current.children].filter(node=>!before.has(node)&&!node.classList.contains('start-feed-end'));
      const samples=feedTestMode?addTestBatch(current,5):[];
      schedule([...added,...samples]);
      let sentinel=current.querySelector('.start-feed-end');
      if(feedTestMode&&state.cursor<testContent.length&&!sentinel){sentinel=document.createElement('div');sentinel.className='start-feed-end';sentinel.setAttribute('aria-hidden','true');current.appendChild(sentinel);}
      if(feedTestMode&&state.cursor>=testContent.length && !current.querySelector('.start-feed-end') && added.length) {
        const end=document.createElement('div');end.className='start-feed-end';end.setAttribute('aria-hidden','true');current.appendChild(end);
      }
    };
  }
  const baseWatch = window.watchHomeFeedEnd;
  if (typeof baseWatch === 'function') {
    window.watchHomeFeedEnd = function() {
      state.observer?.disconnect();
      const sentinel=document.querySelector('.start-feed-end');
      const root=document.querySelector('main');
      if(!sentinel || !root || !('IntersectionObserver' in window))return;
      state.observer=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){
          state.observer.unobserve(sentinel);
          window.appendHomeFeedBatch();
          const next=document.querySelector('.start-feed-end');
          if(next)state.observer.observe(next);
        }
      },{root,rootMargin:'700px 0px'});
      state.observer.observe(sentinel);
    };
  }
  const style=document.createElement('style');
  style.id='mindlessly-feed-intelligence-v1-style';
  style.textContent = `
    body.immersive-feed .feed-intelligence-card{background:#ffffff!important;color:#172b3a!important;cursor:default}
    body.immersive-feed .feed-intelligence-card h2{font-size:19px!important}
    body.immersive-feed .feed-intelligence-card .feed-intelligence-kicker{display:block;color:#526675;font:700 10px/1.35 "Instrument Sans",sans-serif;letter-spacing:.055em;text-transform:uppercase}
    body.immersive-feed .feed-intelligence-card .feed-intelligence-meta{display:block;color:#526675;font:12px/1.35 "Instrument Sans",sans-serif}
    body.immersive-feed .feed-intelligence-card .feed-intelligence-action{display:block;margin-top:3px;color:#526675;font:600 12px/1.35 "Instrument Sans",sans-serif}
    body.immersive-feed .feed-intelligence-card.feed-intelligence-podcast-episode,body.immersive-feed .feed-intelligence-card.feed-intelligence-audio-erklarung{background:#f4d77c!important}
    body.immersive-feed .feed-intelligence-card.feed-intelligence-studien-lernkarte,body.immersive-feed .feed-intelligence-card.feed-intelligence-tschechisch-wortschatz{background:#c8e879!important}
    body.immersive-feed .feed-intelligence-card.feed-intelligence-denkfrage,body.immersive-feed .feed-intelligence-card.feed-intelligence-perspektivwechsel{background:#b8a7f5!important}
    :root[data-theme="dark"] body.immersive-feed .feed-intelligence-card{background:#1b2d3b!important;color:#eef2ee!important}
    :root[data-theme="dark"] body.immersive-feed .feed-intelligence-card .feed-intelligence-kicker,:root[data-theme="dark"] body.immersive-feed .feed-intelligence-card .feed-intelligence-meta,:root[data-theme="dark"] body.immersive-feed .feed-intelligence-card .feed-intelligence-action{color:#c3d0d7}
  `;
  document.head.appendChild(style);
  window.MindlesslyFeedSystem = Object.freeze({categories, testContent, classifyExisting:classifyNode, primaryCategoryFor, topicTagsFor, version:2});
})();