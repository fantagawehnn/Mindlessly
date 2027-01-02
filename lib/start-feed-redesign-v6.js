/* Mindlessly Start Feed v6 — Heute entdeckt.
   Uses existing app content, review state and local persistence only. */
(()=>{'use strict';
if(window.__mindlesslyStartFeedV6)return;
window.__mindlesslyStartFeedV6=true;

const startState={
  content:[],cursor:0,lastType:'',contentSinceQuestion:0,nextQuestionAfter:2,questionTurn:0,dueStudies:[],studyCursor:0,
  words:[],wordCursor:0,knowledgeQuestions:[],knowledgeCursor:0,
  usedWords:new Set(),usedKnowledge:new Set(),studyRendered:new Map(),
  readObserver:null,moreObserver:null,currentDetail:null,utterance:null,activeAudioButton:null
};
const startSafeUrl=value=>{
  try{if(typeof value!=='string'||!value.trim())return'';const u=new URL(value,location.href);return ['http:','https:'].includes(u.protocol)?u.href:''}catch(_){return''}
};
const startVisualType=item=>{
  const raw=String(V[item.i]||'').split('~')[0];
  return ['num','bar','vs','myth'].includes(raw)?'graphic':'fact';
};
const startContentType=entry=>{
  if(entry.kind==='library'){
    const item=entry.item;
    if(startSafeUrl(item.videoUrl||item.video))return 'video';
    if(startSafeUrl(item.audioUrl||item.audio))return 'audio';
    if(startSafeUrl(item.cover))return 'media';
    return 'fact';
  }
  if(startSafeUrl(entry.item.videoUrl||entry.item.video))return 'video';
  if(startSafeUrl(entry.item.audioUrl||entry.item.audio))return 'audio';
  if(startSafeUrl(entry.item.cover||entry.item.imageUrl))return 'media';
  return startVisualType(entry.item);
};
const startPlain=value=>String(value||'').replace(/\{([^}]+)\}/g,(_,word)=>W[word]?.d||word).replace(/\s+/g,' ').trim();
const startCzech=(value,used)=>typeof cz==='function'?cz(value,used):esc(startPlain(value));
const startText=item=>[item.q,item.x,item.e,item.m].filter(Boolean).join(' ');
const startMediaContent=item=>item.summary||item.central||item.results||item.notes||'';
const startStudyMarkup=card=>{
  const free=card.format==='freitext';
  startState.studyRendered.set(card.id,Number(Y.st[card.id]?.lastReviewedAt||0));
  return '<section class="start-card start-card--reveal" data-home-study-card="'+esc(card.id)+'" data-start-study-reveal role="button" tabindex="0" aria-expanded="false" aria-label="Lernkarte aufdecken">'+
    '<h2>'+esc(card.q)+'</h2>'+
    (free?'<textarea class="start-study-input" data-home-study-free-answer placeholder="Deine Antwort …" aria-label="Eigene Antwort"></textarea>':'')+
    '<div class="home-study-answer start-study-answer" hidden>'+
      (free?'<p><strong>Deine Antwort</strong></p><p data-home-study-user-answer></p>':'')+
      '<p>'+esc(card.a)+'</p>'+
      (card.why?'<p>'+esc(card.why)+'</p>':'')+
      '<div class="start-study-ratings"><button type="button" data-home-study-rate="0" data-card="'+esc(card.id)+'">Nochmal</button><button type="button" data-home-study-rate="2" data-card="'+esc(card.id)+'">Gewusst</button></div>'+
    '</div><p class="fb" role="status"></p></section>';
};
const startKnowledgeCard=item=>{
  const type=startContentType({kind:'knowledge',item}),used={used:0};
  const cover=startSafeUrl(item.cover||item.imageUrl),video=startSafeUrl(item.videoUrl||item.video),poster=startSafeUrl(item.poster||item.thumbnail),audio=startSafeUrl(item.audioUrl||item.audio);
  const visualMarkup=type==='graphic'?'<div class="start-visual" aria-hidden="true">'+visual(item.i)+'</div>':type==='media'?'<img class="start-media" src="'+esc(cover)+'" alt="'+esc(item.h||'')+'" loading="lazy">':type==='video'?'<video class="start-media" src="'+esc(video)+'"'+(poster?' poster="'+esc(poster)+'"':'')+' muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>':type==='audio'?'<div class="start-audio-mark" aria-hidden="true">♫</div>':'';
  const copy=[item.q,item.x,item.e].filter(Boolean).map((part,index)=>'<p'+(index===0?' class="start-lead"':'')+'>'+startCzech(part,used)+'</p>').join('');
  const title=item.h?'<h2>'+esc(item.h)+'</h2>':'';
  const id=String(item.i);
  const actions='<div class="start-card-actions" aria-label="Kartenaktionen">'+
    '<button type="button" data-start-action="read" data-card="'+esc(id)+'" aria-label="Als gelesen markieren">✓ Gelesen</button>'+
    '<button type="button" data-start-action="save" data-card="'+esc(id)+'" aria-pressed="'+(S.save[id]?'true':'false')+'">'+(S.save[id]?'♥ Gespeichert':'♡ Speichern')+'</button>'+
    '<button type="button" data-start-action="like" data-card="'+esc(id)+'" aria-pressed="'+(S.like[id]?'true':'false')+'">'+(S.like[id]?'♥ Gefällt dir':'♡ Gefällt mir')+'</button></div>';
  return '<section class="start-card start-card--'+type+'" data-c="'+esc(item.i)+'" data-topic="'+esc(item.t||'')+'" data-start-open-c="'+esc(item.i)+'" role="button" tabindex="0" aria-label="Wissenskarte öffnen: '+esc(item.h||'Wissenskarte')+'">'+visualMarkup+title+copy+actions+'</section>';
};
const startLibraryCard=item=>{
  const cover=startSafeUrl(item.cover),video=startSafeUrl(item.videoUrl||item.video),poster=startSafeUrl(item.poster||item.thumbnail),audio=startSafeUrl(item.audioUrl||item.audio);
  const type=video?'video':audio?'audio':cover?'media':'fact';
  const description=startMediaContent(item);
  const media=type==='video'
    ?'<video class="start-media" src="'+esc(video)+'" poster="'+esc(poster)+'" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>'
    :type==='audio'
      ?'<div class="start-audio-mark" aria-hidden="true">♫</div>'
      :cover?'<img class="start-media" src="'+esc(cover)+'" alt="'+esc(item.title||'')+'" loading="lazy">':'';
  const typeLabel=({book:'BUCH',article:'ARTIKEL',podcast:'PODCAST',audio:'AUDIO',video:'VIDEO',note:'NOTIZ',impulse:'IMPULS'})[item.type]||'BIBLIOTHEK';
  const meta=[typeLabel,item.author,item.year].filter(Boolean).join(' · ');
  return '<section class="start-card start-card--'+type+'" data-start-open-library="'+esc(item.id)+'" role="button" tabindex="0" aria-label="Eintrag öffnen: '+esc(item.title||'')+'">'+
    media+(meta?'<small class="start-media-meta">'+esc(meta)+'</small>':'')+
    '<h2>'+esc(item.title||'')+'</h2>'+
    (description?'<p>'+esc(description)+'</p>':'')+
    '</section>';
};
const startContentMarkup=entry=>entry.kind==='library'?startLibraryCard(entry.item):startKnowledgeCard(entry.item);
const startPickContent=()=>{
  if(!startState.content.length)return null;
  let index=startState.content.findIndex(entry=>startContentType(entry)!==startState.lastType);
  if(index<0)index=startState.content.findIndex(entry=>startContentType(entry)!==startState.lastType);
  if(index<0)index=startState.cursor%startState.content.length;
  const entry=startState.content.splice(index,1)[0];
  startState.cursor++;
  return entry;
};
const startNextWordQuestion=()=>{
  while(startState.wordCursor<startState.words.length){
    const word=startState.words[startState.wordCursor++];
    if(!startState.usedWords.has(word)&&W[word]&&S.w[word]){
      startState.usedWords.add(word);
      return discoverFeedWordQuestion(word).replace('<section data-wq=','<section class="start-card start-card--language" data-wq=');
    }
  }
  return '';
};
const startNextKnowledgeQuestion=()=>{
  while(startState.knowledgeCursor<startState.knowledgeQuestions.length){
    const item=startState.knowledgeQuestions[startState.knowledgeCursor++];
    if(!startState.usedKnowledge.has(String(item.i))){
      startState.usedKnowledge.add(String(item.i));
      return quiz(item).replace('<small>Kurz nachgefragt</small>','').replace('<section data-q=','<section class="start-card start-card--knowledge-quiz" data-q=');
    }
  }
  return '';
};
const startNextQuestion=()=>{
  const preferWord=(startState.questionTurn%2===0);
  let result=preferWord?startNextWordQuestion():startNextKnowledgeQuestion();
  if(!result)result=preferWord?startNextKnowledgeQuestion():startNextWordQuestion();
  if(result)startState.questionTurn++;
  return result;
};
const startRenderBatch=(limit=8)=>{
  const output=[];
  let added=0;
  while(added<limit){
    if(startState.studyCursor<startState.dueStudies.length&&startState.contentSinceQuestion>=2){
      const study=startNextStudyMarkup();
      if(study)output.push(study);
      startState.lastType='study';
      startState.contentSinceQuestion=0;
      added++;
      continue;
    }
    const entry=startPickContent();
    if(!entry){
      if(startState.studyCursor<startState.dueStudies.length){
        const study=startNextStudyMarkup();
        if(study)output.push(study);
        startState.lastType='study';added++;continue;
      }
      break;
    }
    const type=startContentType(entry);
    output.push(startContentMarkup(entry));
    startState.lastType=type;
    startState.contentSinceQuestion++;
    added++;
    if(startState.contentSinceQuestion>=startState.nextQuestionAfter){
      const question=startNextQuestion();
      if(question&&startState.lastType!=='quiz'&&startState.lastType!=='language'){
        output.push(question);
        startState.lastType=question.includes('data-wq=')?'language':'quiz';
        startState.contentSinceQuestion=0;
        startState.nextQuestionAfter=startState.nextQuestionAfter===2?3:2;
      }
    }
  }
  return output.join('');
};
const startNextStudyMarkup=()=>{
  if(startState.studyCursor>=startState.dueStudies.length)return '';
  startState.studyCursor++;
  if(typeof nextHomeStudyReview==='function'){
    const markup=nextHomeStudyReview();
    if(markup&&typeof homeStudyInserted!=='undefined')homeStudyInserted++;
    return markup;
  }
  return startStudyMarkup(startState.dueStudies[startState.studyCursor-1]);
};
const startAddDueStudy=()=>{
  startState.dueStudies=typeof homeStudyQueue!=='undefined'&&Array.isArray(homeStudyQueue)
    ? homeStudyQueue
    : (Y.cards||[]).filter(card=>card.ok&&isDue(card)).sort((a,b)=>(Y.st[a.id]?.due||0)-(Y.st[b.id]?.due||0));
  startState.studyCursor=0;
  return startNextStudyMarkup();
};
const startPrepare=()=>{
  startState.content=[];startState.cursor=0;startState.lastType='';startState.contentSinceQuestion=0;startState.nextQuestionAfter=2;startState.dueStudies=[];startState.studyCursor=0;
  startState.wordCursor=0;startState.knowledgeCursor=0;startState.questionTurn=0;startState.usedWords=new Set();startState.usedKnowledge=new Set();startState.studyRendered=new Map();
  if(typeof renderUnifiedHomeFeedLegacy==='function')renderUnifiedHomeFeedLegacy();
  // Reuse the legacy renderer to build the queue, then reset its render cursors for v6.
  if(typeof homeStudyIndex!=='undefined')homeStudyIndex=0;
  if(typeof homeStudyInserted!=='undefined')homeStudyInserted=0;
  const native=typeof order==='function'?order():C.slice();
  S.dismissed??={};
  native.forEach(item=>{if(item&&!S.no[item.i]&&!S.dismissed[item.i]&&(S.weight[item.t]??1)!==0)startState.content.push({kind:'knowledge',item});});
  kItems().filter(item=>item&&item.id).forEach(item=>startState.content.push({kind:'library',item}));
  startState.words=Object.keys(S.w||{}).filter(word=>W[word]).sort((a,b)=>(S.w[a]?.due||0)-(S.w[b]?.due||0));
  startState.knowledgeQuestions=C.filter(item=>S.read[item.i]&&Array.isArray(item.a)&&item.a.length>1).sort((a,b)=>(S.q[a.i]?.due||0)-(S.q[b.i]?.due||0));
  startState.content=startState.content.filter(entry=>{
    const item=entry.item;
    if(entry.kind==='knowledge')return Boolean(item.h||startText(item).trim());
    return Boolean(item.title||startMediaContent(item)||startSafeUrl(item.cover)||startSafeUrl(item.videoUrl||item.video)||startSafeUrl(item.audioUrl||item.audio));
  });
};
const startObserveRead=()=>{
  startState.readObserver?.disconnect();
  if(!('IntersectionObserver'in window)||typeof seen!=='function')return;
  const timers=new WeakMap();
  startState.readObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    const id=entry.target.dataset.c;
    if(!id)return;
    if(entry.isIntersecting&&entry.intersectionRatio>=.6){
      const timer=setTimeout(()=>{if(entry.isIntersecting)seen(id);},5000);
      timers.set(entry.target,timer);
    }else{
      const timer=timers.get(entry.target);if(timer)clearTimeout(timer);
    }
  }),{root:m,threshold:[.6]});
  m.querySelectorAll('.start-feed-v6 [data-c]').forEach(node=>startState.readObserver.observe(node));
};
const startRevealStudy=studyCard=>{const answer=studyCard?.querySelector('.home-study-answer');if(!answer)return;const response=studyCard.querySelector('[data-home-study-free-answer]'),userAnswer=studyCard.querySelector('[data-home-study-user-answer]');if(userAnswer)userAnswer.textContent=response?.value.trim()||'Keine Antwort eingetragen.';answer.hidden=false;studyCard.setAttribute('aria-expanded','true');};
const startOpenDetail=(kind,id,push=true)=>{
  const item=kind==='library'?kItems().find(entry=>String(entry.id)===String(id)):C.find(entry=>String(entry.i)===String(id));
  if(!item)return;
  startState.readObserver?.disconnect();startState.moreObserver?.disconnect();
  if(push){
    viewScroll.Feed=m.scrollTop;
    startState.currentDetail={kind,id:String(id)};
    history.pushState({mindlesslyView:'Feed',mindlesslyHomeDetail:true,kind,id:String(id)},'','#Feed-detail');
  }else startState.currentDetail={kind,id:String(id)};
  let content='';
  if(kind==='library'){
    content=kCard(item).replace('<details class="library-entry-details">','<details class="library-entry-details" open>');
    if(!startSafeUrl(item.cover))content=content.replace(/<div class="library-cover [^"]*"><span>[^<]*<\/span><\/div>/,'');
    const spoken=String(item.summary||item.central||item.results||item.notes||item.title||'').slice(0,3000);
    const audio=startSafeUrl(item.audioUrl||item.audio);
    const media=audio?'<audio class="start-detail-player" controls src="'+esc(audio)+'"></audio>':'';
    const video=startSafeUrl(item.videoUrl||item.video);
    const player=video?'<video class="start-detail-player" controls playsinline preload="metadata" src="'+esc(video)+'"'+(startSafeUrl(item.poster||item.thumbnail)?' poster="'+esc(startSafeUrl(item.poster||item.thumbnail))+'"':'')+'></video>':'';
    content=media+player+content;
    if(spoken)content=content.replace('<div class="library-media-actions">','<div class="library-media-actions"><button type="button" data-start-speak="'+esc(spoken)+'">Anhören</button>');
  }else{
    content=card(item);
    const imageStart=content.indexOf('<img class="feed-photo"');
    if(imageStart>=0){const imageEnd=content.indexOf('>',imageStart);if(imageEnd>=0)content=content.slice(0,imageStart)+content.slice(imageEnd+1);}
    content=content.replace('<small class="feed-image-credit" hidden></small>','');
    if(startVisualType(item)!=='graphic'){const svgStart=content.indexOf('<svg class="ill"');if(svgStart>=0){const svgEnd=content.indexOf('</svg>',svgStart);if(svgEnd>=0)content=content.slice(0,svgStart)+content.slice(svgEnd+6);}}
    const audio=startSafeUrl(item.audioUrl||item.audio),video=startSafeUrl(item.videoUrl||item.video);
    const cover=startSafeUrl(item.cover||item.imageUrl);
    const media=audio?'<audio class="start-detail-player" controls src="'+esc(audio)+'"></audio>':video?'<video class="start-detail-player" controls playsinline preload="metadata" src="'+esc(video)+'"></video>':cover?'<img class="start-detail-player" src="'+esc(cover)+'" alt="'+esc(item.h||'')+'">':'';
    content=media+content;
    const spoken=startPlain([item.q,item.x,item.e,item.m].filter(Boolean).join('. ')).slice(0,3000);
    if(spoken)content=content.replace('<div class="actions">','<div class="actions"><button type="button" data-start-speak="'+esc(spoken)+'">Anhören</button>');
  }
  m.innerHTML='<div class="start-detail"><button type="button" class="start-detail-back" data-start-back>← Zurück</button>'+content+'</div>';
  m.scrollTop=0;
  document.body.classList.add('start-detail-open');
  if(kind!=='library'&&typeof loadFeedImages==='function')loadFeedImages();
};
function renderUnifiedHomeFeed(){
  document.body.classList.remove('start-detail-open');
  startPrepare();
  const due=startAddDueStudy();
  const dueWord=startNextWordQuestion();
  if(dueWord){startState.lastType='language';startState.questionTurn=1;}
  const first=startRenderBatch(8);
  return '<div class="start-feed-v6"><header class="start-feed-heading"><h1>Heute entdeckt</h1></header><div class="start-feed-stream">'+due+dueWord+first+'</div><div class="start-feed-end" aria-hidden="true"></div></div>';
}
function appendHomeFeedBatch(){
  const stream=m.querySelector('.start-feed-stream'),sentinel=m.querySelector('.start-feed-end');
  if(!stream||!sentinel)return;
  let extra='';
  const repeated=(Y.cards||[]).filter(card=>card.ok&&isDue(card)&&startState.studyRendered.has(card.id)&&Number(Y.st[card.id]?.lastReviewedAt||0)>startState.studyRendered.get(card.id)).sort((a,b)=>(Y.st[a.id]?.due||0)-(Y.st[b.id]?.due||0))[0];
  if(repeated&&startState.lastType!=='study'){
    extra+=startStudyMarkup(repeated);startState.lastType='study';
  }
  extra+=startRenderBatch(8);
  if(extra)sentinel.insertAdjacentHTML('beforebegin',extra);
  else{startState.moreObserver?.disconnect();sentinel.remove();}
  startObserveRead();
}
function watchHomeFeedEnd(){
  startState.moreObserver?.disconnect();
  const sentinel=m.querySelector('.start-feed-end');
  if(!sentinel||!('IntersectionObserver'in window))return;
  startState.moreObserver=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){
      startState.moreObserver.unobserve(sentinel);
      appendHomeFeedBatch();
      startState.moreObserver.observe(sentinel);
    }
  },{root:m,rootMargin:'700px 0px'});
}
window.renderUnifiedHomeFeed=renderUnifiedHomeFeed;
window.appendHomeFeedBatch=appendHomeFeedBatch;
window.watchHomeFeedEnd=watchHomeFeedEnd;
const startBaseShow=show;
show=function(v,options={}){
  const route=({Start:'Feed'}[v]||v);
  if(route==='Feed'){
    document.body.classList.add('immersive-feed');
    startState.readObserver?.disconnect();
    startState.moreObserver?.disconnect();
    homeFeedMoreObserver?.disconnect();
  }else{
    document.body.classList.remove('start-detail-open');startState.currentDetail=null;
    startState.readObserver?.disconnect();startState.moreObserver?.disconnect();homeFeedMoreObserver?.disconnect();
    window.speechSynthesis?.cancel();startState.activeAudioButton=null;
  }
  const result=startBaseShow(v,options);
  if(route==='Feed'){startObserveRead();watchHomeFeedEnd();}
  return result;
};
document.addEventListener('click',e=>{
  const action=e.target.closest('[data-start-action]');
  if(action){
    e.preventDefault();e.stopPropagation();
    const id=String(action.dataset.card),kind=action.dataset.startAction;
    S.dismissed??={};S.save??={};S.like??={};
    if(kind==='read'){
      S.dismissed[id]=true;
      if(typeof save==='function')save();
      action.closest('.start-card')?.remove();
      startState.readObserver?.disconnect();
      return;
    }
    const target=kind==='save'?S.save:kind==='like'?S.like:null;
    if(target){
      target[id]=!target[id];
      if(!target[id])delete target[id];
      if(typeof save==='function')save();
      action.setAttribute('aria-pressed',target[id]?'true':'false');
      action.textContent=kind==='save'?(target[id]?'♥ Gespeichert':'♡ Speichern'):(target[id]?'♥ Gefällt dir':'♡ Gefällt mir');
      action.closest('.start-card')?.classList.toggle('is-'+kind,target[id]);
    }
    return;
  }
  const back=e.target.closest('[data-start-back]');
  if(back){e.preventDefault();window.speechSynthesis?.cancel();startState.activeAudioButton=null;history.back();return;}
  const studyCard=e.target.closest('[data-start-study-reveal]');
  if(studyCard&&!e.target.closest('button,input,textarea,select')){const answer=studyCard.querySelector('.home-study-answer');if(answer){startRevealStudy(studyCard);}return;}
  const audio=e.target.closest('[data-start-speak]');
  if(audio){
    e.preventDefault();e.stopPropagation();
    if(startState.activeAudioButton===audio&&window.speechSynthesis?.speaking){
      window.speechSynthesis.cancel();audio.textContent='Anhören';startState.activeAudioButton=null;return;
    }
    try{
      window.speechSynthesis.cancel();
      const utterance=new SpeechSynthesisUtterance(audio.dataset.startSpeak);
      utterance.lang='de-DE';utterance.rate=.96;
      startState.utterance=utterance;startState.activeAudioButton=audio;audio.textContent='Stopp';
      utterance.onend=()=>{if(startState.activeAudioButton===audio){audio.textContent='Anhören';startState.activeAudioButton=null;}};
      utterance.onerror=utterance.onend;
      window.speechSynthesis.speak(utterance);
    }catch(_){audio.textContent='Anhören';startState.activeAudioButton=null;}
    return;
  }
  if(e.target.closest('.cz'))return;
  const cardNode=e.target.closest('[data-start-open-c],[data-start-open-library]');
  if(!cardNode||e.target.closest('button,a,input,textarea,select,video,audio'))return;
  e.preventDefault();
  if(cardNode.hasAttribute('data-start-open-c'))startOpenDetail('knowledge',cardNode.dataset.startOpenC,true);
  else startOpenDetail('library',cardNode.dataset.startOpenLibrary,true);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const studyCard=e.target.closest('[data-start-study-reveal]');
  if(studyCard&&e.target===studyCard){e.preventDefault();const answer=studyCard.querySelector('.home-study-answer');if(answer){startRevealStudy(studyCard);}return;}
  const cardNode=e.target.closest('[data-start-open-c],[data-start-open-library]');
  if(!cardNode||e.target!==cardNode)return;
  e.preventDefault();
  if(cardNode.hasAttribute('data-start-open-c'))startOpenDetail('knowledge',cardNode.dataset.startOpenC,true);
  else startOpenDetail('library',cardNode.dataset.startOpenLibrary,true);
});
window.addEventListener('popstate',e=>{
  if(e.state?.mindlesslyHomeDetail){
    startOpenDetail(e.state.kind,e.state.id,false);
    return;
  }
  if(startState.currentDetail){
    window.speechSynthesis?.cancel();startState.activeAudioButton=null;
    startState.currentDetail=null;
    document.body.classList.remove('start-detail-open');
    requestAnimationFrame(()=>{m.scrollTop=Number(viewScroll.Feed)||0;});
  }
});
// Quizfragen im Start-Feed nach der Antwort mit kurzer Lesepause entfernen.
const startAnsweredQuizCards=new WeakSet();
document.addEventListener('click',e=>{
  const answer=e.target.closest('.start-feed-v6 [data-q] [data-ans],.start-feed-v6 [data-wq] [data-ans]');
  if(!answer)return;
  const quizCard=answer.closest('[data-q],[data-wq]');
  if(!quizCard||startAnsweredQuizCards.has(quizCard))return;
  startAnsweredQuizCards.add(quizCard);
  quizCard.dataset.startAnswered='true';
  window.setTimeout(()=>{
    if(!quizCard.isConnected)return;
    const height=quizCard.getBoundingClientRect().height;
    quizCard.style.boxSizing='border-box';
    quizCard.style.height=height+'px';
    quizCard.style.overflow='hidden';
    quizCard.style.transition='height 220ms ease, opacity 220ms ease, margin 220ms ease, padding 220ms ease';
    requestAnimationFrame(()=>{
      quizCard.style.height='0px';
      quizCard.style.opacity='0';
      quizCard.style.marginTop='0';
      quizCard.style.marginBottom='0';
      quizCard.style.paddingTop='0';
      quizCard.style.paddingBottom='0';
    });
    window.setTimeout(()=>quizCard.remove(),240);
  },5000);
},true);
const style=document.createElement('style');
style.id='mindlessly-start-feed-v6-style';
style.textContent=`
@font-face{font-family:"Instrument Sans";src:url("lib/InstrumentSans-Regular.ttf") format("truetype");font-weight:400;font-display:swap}
@font-face{font-family:"Instrument Sans";src:url("lib/InstrumentSans-Bold.ttf") format("truetype");font-weight:700;font-display:swap}
body.immersive-feed{--start-bg:#eef2ee;--start-ink:#172b3a;--start-white:#ffffff;--start-lavender:#b8a7f5;--start-brown:#b99a82;--start-sky:#8dc9ed;--start-coral:#ff735f;--start-butter:#f4d77c;--bg:var(--start-bg);--fg:var(--start-ink);--mute:#435766;--card:var(--start-white);--line:transparent;background:var(--start-bg);color:var(--start-ink);font-family:"Instrument Sans",system-ui,sans-serif}
:root[data-theme="dark"] body.immersive-feed{--start-bg:#0f1c27;--start-ink:#172b3a;--start-white:#1b2d3b;--bg:var(--start-bg);--fg:#edf3f5;--mute:#b8c6ce;--card:var(--start-white);background:var(--start-bg);color:#edf3f5}
body.immersive-feed #hd{display:none!important}
body.immersive-feed main.discover-mode{background:var(--start-bg)!important;color:var(--fg)!important;margin:0 auto!important;width:100%!important;max-width:none!important}
body.immersive-feed main.discover-mode .start-feed-v6{box-sizing:border-box;width:100%;max-width:640px;margin:0 auto;padding:20px 16px 34px;font-family:"Instrument Sans",system-ui,sans-serif}
body.immersive-feed main.discover-mode .start-feed-heading{margin:0 0 16px;padding:0}
body.immersive-feed main.discover-mode .start-feed-heading h1{margin:0;color:var(--fg);font:400 26px/1.15 "Young Serif",Georgia,serif}
body.immersive-feed main.discover-mode .start-feed-stream{display:flex;flex-direction:column;align-items:stretch;gap:18px;padding:2px 0}
body.immersive-feed main.discover-mode .start-feed-v6 section.start-card{position:relative;inset:auto;transform:none;flex-shrink:0;isolation:isolate;margin:0!important}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card-actions{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;padding-top:10px;border-top:1px solid rgba(23,43,58,.12)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card-actions button{flex:0 1 auto;min-width:0;min-height:36px;margin:0;padding:7px 10px;border:1px solid rgba(23,43,58,.15);border-radius:999px;background:rgba(255,255,255,.52);color:inherit;font:600 12px/1.2 "Instrument Sans",system-ui,sans-serif;white-space:nowrap}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card-actions button[aria-pressed="true"]{background:var(--start-ink);color:#fff;border-color:var(--start-ink)}
@media(max-width:390px){body.immersive-feed main.discover-mode .start-feed-v6 .start-card-actions{gap:6px}body.immersive-feed main.discover-mode .start-feed-v6 .start-card-actions button{font-size:11px;padding:7px 8px}}
body.immersive-feed main.discover-mode .start-feed-v6 section.start-card{box-sizing:border-box;display:flex;flex-direction:column;gap:8px;width:100%;height:auto;min-height:0;max-height:none;flex:none;margin:0;padding:18px;overflow:hidden;border:0;border-radius:22px;outline:0;box-shadow:none;background-image:none;color:var(--start-ink);font:400 15px/1.4 "Instrument Sans",system-ui,sans-serif;scroll-snap-align:none}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card h2{margin:0;font:400 21px/1.18 "Young Serif",Georgia,serif;color:inherit}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card p{margin:0;font:400 15px/1.4 "Instrument Sans",system-ui,sans-serif;color:inherit}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card .start-lead{font-weight:700}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--graphic{background:var(--start-lavender);color:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--fact{background:var(--start-sky);color:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--media,
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--video{background:var(--start-white);color:var(--fg)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal{background:var(--start-brown);color:#382f2c}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--language{background:var(--start-coral);color:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz{background:var(--start-ink);color:#ffffff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--audio{background:var(--start-butter);color:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz h2,
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz p,
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz small{color:#ffffff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual{display:flex;flex-direction:column;gap:8px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .big{margin:0;font:400 36px/1.05 "Young Serif",Georgia,serif}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .vs{margin:0}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .vs b{min-height:0;border:0;border-radius:14px;padding:12px;background:rgba(23,43,58,.12);color:var(--start-ink);font:400 18px/1.2 "Young Serif",Georgia,serif}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .vs b+b{background:var(--start-ink);color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .bar{margin:0;font-size:13px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .bar em{height:12px;border-radius:99px;background:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-visual .ill{width:100%;height:auto;min-height:0;max-height:180px;margin:0;stroke:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-media{display:block;width:100%;height:auto;max-height:260px;object-fit:cover;border-radius:12px;pointer-events:none}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--media h2,
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--video h2{font-size:19px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-media-meta{display:block;margin:0;color:inherit;font:400 12px/1.3 "Instrument Sans",system-ui,sans-serif}
body.immersive-feed main.discover-mode .start-feed-v6 .start-audio-mark{font:400 36px/1 "Young Serif",Georgia,serif}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal button,
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--language button,
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz button{min-height:44px;margin:0;padding:10px 14px;border:0;border-radius:13px;background:rgba(255,255,255,.55);color:var(--start-ink);font:700 15px/1.25 "Instrument Sans",system-ui,sans-serif;text-align:left}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz button{background:rgba(255,255,255,.14);color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-study-answer{display:flex;flex-direction:column;gap:8px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-study-ratings{display:flex;gap:8px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-study-ratings button{flex:1;text-align:center;background:var(--start-ink);color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-study-input{width:100%;min-height:72px;margin:0;padding:10px;border:0;border-radius:12px;background:rgba(255,255,255,.55);color:var(--start-ink);font:400 15px/1.4 "Instrument Sans",system-ui,sans-serif}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card .fb{margin:0;font-size:13px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal{cursor:pointer}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal:focus-visible{outline:3px solid var(--start-ink);outline-offset:3px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-feed-end{height:1px}
body.immersive-feed main.discover-mode .start-feed-v6 [data-start-open-c],
body.immersive-feed main.discover-mode .start-feed-v6 [data-start-open-library]{cursor:pointer}
body.immersive-feed main.discover-mode .start-feed-v6 [data-start-open-c]:focus-visible,
body.immersive-feed main.discover-mode .start-feed-v6 [data-start-open-library]:focus-visible{outline:3px solid var(--start-ink);outline-offset:3px}
body.immersive-feed main.discover-mode .start-feed-v6 .cz{display:inline-flex;align-items:center;min-height:44px;padding:0 2px;color:inherit;border-bottom:1px dotted currentColor;vertical-align:middle}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz .fb{color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--language .fb{color:var(--start-ink)}
body.immersive-feed main.discover-mode .start-detail{width:100%;max-width:760px;margin:0 auto;padding:18px 16px 34px;font-family:"Instrument Sans",system-ui,sans-serif}
body.immersive-feed main.discover-mode .start-detail-back{min-height:44px;margin:0 0 14px;padding:8px 14px;border:0;border-radius:99px;background:var(--start-ink);color:#fff;font:700 15px "Instrument Sans",system-ui,sans-serif}
body.immersive-feed main.discover-mode .start-detail-player{display:block;width:100%;max-height:65vh;margin:0 0 16px;object-fit:contain}
body.immersive-feed main.discover-mode .start-detail section[data-c]{height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;padding:0!important;overflow:visible!important}
body.immersive-feed main.discover-mode .start-detail section[data-c] .cover{position:relative!important;inset:auto!important;min-height:0!important;height:auto!important;padding:24px!important}
body.immersive-feed main.discover-mode .start-detail section[data-c] .cover .ill{min-height:0!important;max-height:220px!important}
body.immersive-feed main.discover-mode .start-detail section[data-c] .body{position:relative!important;inset:auto!important;height:auto!important;min-height:0!important;padding:24px!important;overflow:visible!important}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-feed-v6 .start-card--media{background:#1b2d3b;color:#edf3f5}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-feed-v6 .start-card--video{background:#1b2d3b;color:#edf3f5}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-detail .library-media-card{background:#1b2d3b;color:#edf3f5}
@media(min-width:900px){body.immersive-feed main.discover-mode{height:100dvh!important;margin-left:196px!important;width:calc(100% - 196px)!important}body.immersive-feed main.discover-mode .start-feed-v6{padding-top:20px}}
@media(prefers-reduced-motion:reduce){body.immersive-feed main.discover-mode .start-feed-v6 *{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
`;
document.head.appendChild(style);
if(activeView==='Feed')show('Feed',{replace:true});
})();
