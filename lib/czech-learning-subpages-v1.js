/* Mindlessly Czech Learning: focused grammar subpages and clean learning views. */
(function(){
'use strict';
if(typeof views!=='object'||typeof S!=='object')return;
const originalView=views.Čeština;
const escHtml=v=>typeof esc==='function'?esc(String(v==null?'':v)):String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state=()=>{S.czLearningV2=S.czLearningV2||{screen:'home'};const x=S.czLearningV2;x.screen=x.screen||'home';x.grammarSearch=x.grammarSearch||'';x.grammarFilter=x.grammarFilter||'all';return x;};
const persist=()=>{if(typeof save==='function')save();};
const qs=()=>typeof czGrammarQuestions!=='undefined'?czGrammarQuestions:[];
const tabs=[['home','Übersicht'],['course','Lernpfad'],['vocabulary','Wörter'],['grammar','Grammatik'],['practice','Üben'],['audio','Hören'],['progress','Stats']];
function parts(){
 const t=document.createElement('template');t.innerHTML=typeof renderCzechLearningHub==='function'?renderCzechLearningHub():'';
 const body=id=>t.content.querySelector('#'+id+' .cz-hub-section-body');
 const theory=body('cz-theory'),practice=body('cz-practice'),words=body('cz-words');
 return {cards:theory?Array.from(theory.children).filter(n=>n.classList.contains('hero')).map(n=>n.outerHTML):[],intro:theory?Array.from(theory.children).filter(n=>!n.classList.contains('hero')).map(n=>n.outerHTML).join(''):'',practice:practice?practice.innerHTML:'',words:words?words.innerHTML:''};
}
function topics(){
 return parts().cards.map((html,index)=>{const t=document.createElement('template');t.innerHTML=html;const n=t.content.firstElementChild,b=n&&(n.firstElementChild&&n.firstElementChild.tagName==='B'?n.firstElementChild:n.querySelector('h3,b'));const title=b?b.textContent.trim():'Grammatikthema '+(index+1),text=n?n.textContent.replace(/\s+/g,' ').trim():'';let category='basics';if(/deklination|kasus|fall|akkusativ|genitiv|dativ|lokativ|instrumental|vokativ|nominativ/i.test(title+' '+text))category='cases';if(/verb|být|sein/i.test(title+' '+text))category='verbs';if(/adjektiv|genus|geschlecht/i.test(title+' '+text))category='adjectives';return {index,html,title,text,category};});
}
function shell(body,active){return '<div class="cz2-shell czx-shell"><nav class="cz2-tabs" aria-label="Tschechisch-Unterbereiche">'+tabs.map(([k,l])=>'<button class="'+(k===active?'active':'')+'" data-czexp-nav="'+k+'" data-cz2-tab="'+k+'">'+l+'</button>').join('')+'</nav><div class="cz2-body">'+body+'</div></div>';}
function head(k,t,d,back){return (back?'<button class="czx-back" data-czexp-back="'+(typeof back==='string'?back:'grammar')+'">← Zurück</button>':'')+'<header class="cz2-head czx-head"><small>'+k+'</small><h1>'+t+'</h1><p>'+d+'</p></header>';}
function link(symbol,title,desc,action,meta){return '<button class="czx-link" data-czexp-open="'+action+'"><span class="czx-symbol">'+symbol+'</span><span><b>'+title+'</b><small>'+desc+'</small>'+(meta?'<em>'+meta+'</em>':'')+'</span><strong>→</strong></button>';}
function grammarHome(){
 const p=parts(),cards=topics(),a=S.czGrammar&&S.czGrammar.answers||{},done=Object.keys(a).filter(k=>a[k]).length,wrong=Object.keys(a).filter(k=>a[k]&&!a[k].ok).length;
 return head('GRAMMATIK · LERNSTUDIO','Grammatik verstehen.','Lerne Regeln Schritt für Schritt, wende sie spielerisch an oder schlage Formen direkt nach.')+
 '<section class="czx-feature"><div><small>DEIN GRAMMATIKBEREICH</small><h2>Von der Regel zum sicheren Satz.</h2><p>'+cards.length+' Themen mit Erklärungen, Beispielen und passenden Aufgaben.</p></div><b>文</b></section>'+
 '<div class="czx-stats"><div><b>'+done+'</b><span>Beantwortet</span></div><div><b>'+wrong+'</b><span>Noch unsicher</span></div><div><b>'+cards.length+'</b><span>Themen</span></div></div>'+
 '<section class="czx-section"><small>DEIN ZUGANG</small><h2>Was möchtest du tun?</h2><div class="czx-links">'+
 link('↗','Grammatik lernen','Regeln verstehen und direkt anwenden.','grammar-learn',cards.length+' Themen')+
 link('✳','Spielerisch üben','Kurze Runden mit direktem Feedback.','grammar-practice',qs().length+' Aufgaben')+
 link('◉','Dialoge trainieren','Gesprächssituationen mit Rückfragen und echten Antworten.','dialog','A1–C1 · 6 Situationen')+ link('▤','Lesen trainieren','Kurze Texte verstehen und neue Wörter im Kontext lernen.','reading','A1–C1 · 6 Texte')+
 link('⌕','Nachschlagen','Fälle, Verben und Tabellen durchsuchen.','grammar-reference','Mit Suche')+
 link('↻','Schwachstellen','Falsch beantwortete Fragen wiederholen.','grammar-weak',wrong+' offen')+
 '</div></section>'+
 '<details class="czx-legacy" id="cz-theory"><summary>Alle bisherigen Grammatikerklärungen</summary><div>'+p.intro+p.cards.join('')+'</div></details>'+
 '<details class="czx-legacy" id="cz-practice"><summary>Bestehender Fragenpool <span>'+done+' / '+qs().length+' Aufgaben</span></summary><div>'+p.practice+'</div></details>';
}
function grammarLearn(){
 const done=state().grammarCompleted||[];
 return head('GRAMMATIK LERNEN','Lerne in deinem Tempo.','Jedes Thema beginnt mit einer verständlichen Erklärung und endet mit einer kurzen Anwendung.',true)+
 '<div class="czx-topics">'+topics().map(t=>'<button data-czexp-lesson="'+t.index+'"><span>'+String(t.index+1).padStart(2,'0')+'</span><b>'+escHtml(t.title)+'</b><small>'+(done.includes(t.index)?'Gelernt ✓':'Lektion öffnen →')+'</small></button>').join('')+'</div>';
}
function matchQuestion(card){
 const list=qs(),txt=(card.title+' '+card.text).toLowerCase(),rules=[
 [/být|verb|sein/,['byt1','byt2']],[/akkusativ/,['acc1','acc2','acc3']],[/genitiv/,['gen1','decl1']],[/lokativ/,['loc1','decl3']],[/instrumental/,['ins1','decl4']],[/adjektiv|genus|geschlecht/,['gender1','gender2','gender3','gender4']],[/deklination/,['decl1','decl2','decl3','decl4']]
 ];
 for(const [re,ids] of rules){if(re.test(txt)){const q=list.find(v=>ids.includes(v.id));if(q)return q;}}
 return list[card.index%Math.max(1,list.length)]||null;
}
function lesson(){
 const x=state(),list=topics(),i=Math.max(0,Math.min(list.length-1,Number(x.selectedGrammarLesson||0))),t=list[i];
 if(!t)return grammarLearn();
 const q=matchQuestion(t),a=q&&S.czGrammar&&S.czGrammar.answers&&S.czGrammar.answers[q.id];
 const check=q?'<article class="czx-check"><small>WISSENSCHECK · '+escHtml(q.topic)+'</small><h3>'+escHtml(q.prompt)+'</h3><div>'+q.options.map((o,n)=>'<button data-czexp-single="'+q.id+'" data-choice="'+n+'" '+(a?'disabled':'')+'>'+escHtml(o)+'</button>').join('')+'</div><p>'+(a?(a.ok?'Richtig.':'Noch nicht. Richtig ist: '+escHtml(q.options[q.answer])):'Wähle die passende Form.')+'</p></article>':'';
 return head('GRAMMATIK LERNEN · THEMA '+(i+1),escHtml(t.title)+'.','Verstehe das Muster und prüfe anschließend, ob du es anwenden kannst.',x.grammarReturnScreen||'grammar')+
 '<article class="czx-reading">'+t.html+'</article><section class="czx-section"><small>AKTIV ANWENDEN</small><h2>Hast du es verstanden?</h2>'+check+'</section>'+
 '<div class="czx-lesson-nav">'+(i>0?'<button class="cz2-secondary" data-czexp-lesson-prev="'+(i-1)+'">← Zurück</button>':'<span></span>')+(i<list.length-1?'<button class="cz2-primary" data-czexp-lesson-next="'+(i+1)+'">Nächstes Thema →</button>':'<button class="cz2-primary" data-czexp-done="'+i+'">Thema abschließen ✓</button>')+'</div><button class="cz2-secondary" data-czexp-done="'+i+'">Als gelernt markieren ✓</button>';
}
function startPractice(kind){
 const x=state();let pool=qs().slice(),a=S.czGrammar&&S.czGrammar.answers||{};
 if(kind==='weak')pool=pool.filter(q=>a[q.id]&&!a[q.id].ok);
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
 if(!pool.length&&kind==='weak')pool=qs().slice();
 x.grammarPractice={ids:pool.slice(0,kind==='weak'?8:6).map(q=>q.id),index:0,answers:{},kind};
 x.screen='grammar-practice';persist();show('Čeština');
}
function grammarPractice(){
 const x=state(),s=x.grammarPractice;
 if(!s)return head('GRAMMATIK ÜBEN','Mach die Regeln anwendbar.','Kurze Aufgaben statt langer Theorie. Du bekommst direkt Rückmeldung.',true)+
 '<div class="czx-modes"><article><b>✳</b><h2>Kurze Runde</h2><p>Sechs gemischte Aufgaben aus deinem Grammatikbereich.</p><button class="cz2-primary" data-czexp-start="all">Runde starten →</button></article><article><b>↻</b><h2>Schwachstellen</h2><p>Wiederhole Fragen, die du zuletzt falsch beantwortet hast.</p><button class="cz2-secondary" data-czexp-start="weak">Gezielt wiederholen</button></article></div>'+
 '<section class="czx-section"><small>AUFGABENPOOL</small><h2>Alle Fragen</h2><div class="czx-q-list">'+qs().map(q=>'<div><span><b>'+escHtml(q.topic)+'</b><small>'+escHtml(q.prompt)+'</small></span><em>→</em></div>').join('')+'</div></section>';
 const list=s.ids.map(id=>qs().find(q=>q.id===id)).filter(Boolean),i=s.index,q=list[i];
 if(!q||i>=list.length){const right=Object.values(s.answers).filter(a=>a.ok).length;return head('RUNDE ABGESCHLOSSEN','Gut geübt.','Du hast '+right+' von '+list.length+' Aufgaben richtig gelöst.',true)+'<section class="czx-result"><b>'+right+' / '+list.length+'</b><span>Richtige Antworten</span></section><button class="cz2-primary" data-czexp-start="'+(s.kind||'all')+'">Noch eine Runde →</button>';}
 const a=s.answers[q.id];
 return head('GRAMMATIK · '+(i+1)+' / '+list.length,'Wende dein Wissen an.','Wähle die passende Form. Die Erklärung erscheint direkt nach deiner Antwort.',true)+
 '<div class="cz2-bar"><i style="width:'+(i/list.length*100)+'%"></i></div><article class="czx-game"><small>'+escHtml(q.topic)+'</small><h2>'+escHtml(q.prompt)+'</h2><div>'+q.options.map((o,n)=>'<button data-czexp-option="'+n+'" '+(a?'disabled':'')+'>'+escHtml(o)+'</button>').join('')+'</div>'+(a?'<p>'+(a.ok?'Richtig – gut erkannt.':'Noch nicht. Richtig ist: '+escHtml(q.options[q.answer]))+'</p><button class="cz2-primary" data-czexp-next>Weiter →</button>':'')+'</article>';
}
function reference(){
 const x=state(),list=topics(),q=String(x.grammarSearch||'').toLowerCase().trim(),filter=x.grammarFilter||'all';
 const found=list.filter(t=>(filter==='all'||filter===t.category)&&(!q||(t.title+' '+t.text).toLowerCase().includes(q)));
 return head('GRAMMATIK-NACHLAGEWERK','Finde die richtige Form.','Suche nach einem Begriff oder öffne ein Thema, um Regeln und Tabellen nachzuschlagen.',true)+
 '<label class="czx-search"><span>⌕</span><input type="search" data-czexp-search placeholder="z. B. Akkusativ, být, žena …" value="'+escHtml(x.grammarSearch)+'"></label>'+
 '<div class="czx-filters">'+[['all','Alle'],['cases','Fälle'],['verbs','Verben'],['adjectives','Adjektive'],['basics','Grundlagen']].map(([k,l])=>'<button class="'+(filter===k?'active':'')+'" data-czexp-filter="'+k+'">'+l+'</button>').join('')+'</div><p class="czx-count">'+found.length+' Themen gefunden</p>'+
 '<div class="czx-reference">'+found.map(t=>'<article><button data-czexp-lesson="'+t.index+'"><span><small>'+t.category.toUpperCase()+'</small><b>'+escHtml(t.title)+'</b></span><strong>→</strong></button></article>').join('')+(found.length?'':'<p class="czx-empty">Keine passenden Themen gefunden.</p>')+'</div>';
}
function weak(){
 const a=S.czGrammar&&S.czGrammar.answers||{},wrong=qs().filter(q=>a[q.id]&&!a[q.id].ok);
 return head('DEINE SCHWACHSTELLEN','Hier wirst du sicherer.','Diese Fragen hast du zuletzt noch nicht richtig beantwortet. Wiederhole sie in einer eigenen Runde.',true)+
 (wrong.length?'<section class="czx-section"><small>GEZIELTE WIEDERHOLUNG</small><h2>'+wrong.length+' Themen zum Festigen</h2><div class="czx-q-list">'+wrong.map(q=>'<div><span><b>'+escHtml(q.topic)+'</b><small>'+escHtml(q.prompt)+'</small></span><em>Offen</em></div>').join('')+'</div><button class="cz2-primary" data-czexp-start="weak">Schwachstellen üben →</button></section>':'<article class="czx-empty"><b>Aktuell keine offenen Schwachstellen.</b><p>Falsch beantwortete Fragen erscheinen hier zur gezielten Wiederholung.</p><button class="cz2-secondary" data-czexp-open="grammar-practice">Weiter üben</button></article>');
}
function vocabulary(){
 const p=parts(),total=Object.keys(W||{}).length,known=Object.keys(S.w||{}).filter(w=>(S.w[w].box||0)>=3).length,due=Object.keys(S.w||{}).filter(w=>W[w]&&(!S.w[w].due||S.w[w].due<=Date.now())).length;
 return head('DEIN WORTSCHATZ','Wörter, die bleiben.','Deine bisherigen Wörter, eigenen Ergänzungen und Wiederholungen an einem Ort.')+
 '<div class="cz2-stats"><div><b>'+total+'</b><span>Wörter gesamt</span></div><div><b>'+known+'</b><span>Gefestigt</span></div><div><b>'+due+'</b><span>Fällig</span></div></div><details class="czx-words" id="cz-words"><summary>Wortschatz verwalten <span>Alle Wörter und eigene Ergänzungen</span></summary><div>'+p.words+'</div></details>';
}
function practiceHome(){
 const due=Object.keys(S.w||{}).filter(w=>W[w]&&(!S.w[w].due||S.w[w].due<=Date.now())).length;
 return head('FREIES TRAINING','Übe, was du brauchst.','Verbinde Wortschatz und Grammatik in kurzen, gezielten Einheiten.')+
 '<div class="czx-modes"><article><b>↻</b><h2>Wortschatz wiederholen</h2><p>'+due+' Wörter sind aktuell fällig.</p><button class="cz2-secondary" data-czexp-nav="vocabulary">Wortschatz öffnen</button></article><article><b>文</b><h2>Grammatik festigen</h2><p>Fälle, Verben und Satzbau in kurzen Runden trainieren.</p><button class="cz2-secondary" data-czexp-nav="grammar">Grammatik öffnen</button></article><article><b>▤</b><h2>Gemischtes Training</h2><p>Aufgaben aus Wortschatz, Grammatik und Leseverständnis passend zu deinem Lernniveau.</p><button class="cz2-primary" data-cz2-action="mixed">Training starten →</button></article></div>';
}
function custom(){
 const x=state(),map={
 grammar:grammarHome,'grammar-learn':grammarLearn,'grammar-lesson':lesson,'grammar-practice':grammarPractice,
 'grammar-reference':reference,'grammar-weak':weak,vocabulary:vocabulary,practice:practiceHome,
 audio:()=>window.MindlesslyCzechAudio?window.MindlesslyCzechAudio.render():'<section class="cza-panel"><h2>Hören & Sprechen</h2><p>Die Sprachpraxis wird geladen …</p></section>'
 };
 return map[x.screen]?shell(map[x.screen](),x.screen==='grammar'||x.screen.startsWith('grammar-')?'grammar':x.screen):null;
}
views.Čeština=function(){return custom()||originalView();};

document.addEventListener('click',function(e){
 let baseTab=e.target.closest('[data-cz2-tab]');
 if(baseTab){e.preventDefault();e.stopImmediatePropagation();state().screen=baseTab.dataset.cz2Tab;persist();show('Čeština');return;}
 let baseGo=e.target.closest('[data-cz2-go]');
 if(baseGo&&['vocabulary','grammar','practice'].includes(baseGo.dataset.cz2Go)){e.preventDefault();e.stopImmediatePropagation();state().screen=baseGo.dataset.cz2Go;persist();show('Čeština');return;}
 let b=e.target.closest('[data-czexp-nav]');if(b){e.preventDefault();e.stopImmediatePropagation();state().screen=b.dataset.czexpNav;state().selectedGrammarLesson=null;persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-open]');if(b){e.preventDefault();e.stopImmediatePropagation();state().screen=b.dataset.czexpOpen;persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-lesson]');if(b){e.preventDefault();e.stopImmediatePropagation();state().grammarReturnScreen=state().screen;state().selectedGrammarLesson=Number(b.dataset.czexpLesson);state().screen='grammar-lesson';persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-back]');if(b){e.preventDefault();e.stopImmediatePropagation();state().screen=b.dataset.czexpBack||'grammar';persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-lesson-next],[data-czexp-lesson-prev]');if(b){e.preventDefault();e.stopImmediatePropagation();state().selectedGrammarLesson=Number(b.dataset.czexpLessonNext||b.dataset.czexpLessonPrev);state().screen='grammar-lesson';persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-done]');if(b){e.preventDefault();e.stopImmediatePropagation();const x=state();x.grammarCompleted=Array.from(new Set([...(x.grammarCompleted||[]),Number(b.dataset.czexpDone)]));x.screen='grammar-learn';persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-start]');if(b){e.preventDefault();e.stopImmediatePropagation();startPractice(b.dataset.czexpStart);return;}
 b=e.target.closest('[data-czexp-option]');if(b){e.preventDefault();e.stopImmediatePropagation();const x=state(),s=x.grammarPractice;if(!s)return;const q=qs().find(v=>v.id===s.ids[s.index]);if(!q||s.answers[q.id])return;const choice=Number(b.dataset.czexpOption),ok=choice===q.answer,at=Date.now();s.answers[q.id]={choice,ok,at};S.czGrammar=S.czGrammar||{right:0,wrong:0,answers:{}};S.czGrammar.answers=S.czGrammar.answers||{};S.czGrammar.answers[q.id]={choice,ok,at};S.czGrammar.history=S.czGrammar.history||{};S.czGrammar.history[q.id]=(S.czGrammar.history[q.id]||[]).concat([{choice,ok,at}]).slice(-20);S.czGrammar[ok?'right':'wrong']=(S.czGrammar[ok?'right':'wrong']||0)+1;persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-next]');if(b){e.preventDefault();e.stopImmediatePropagation();if(state().grammarPractice)state().grammarPractice.index++;persist();show('Čeština');return;}
 b=e.target.closest('[data-czexp-single]');if(b){e.preventDefault();e.stopImmediatePropagation();const q=qs().find(v=>v.id===b.dataset.czexpSingle);if(!q)return;S.czGrammar=S.czGrammar||{right:0,wrong:0,answers:{}};S.czGrammar.answers=S.czGrammar.answers||{};if(S.czGrammar.answers[q.id])return;const choice=Number(b.dataset.choice),ok=choice===q.answer,at=Date.now();S.czGrammar.answers[q.id]={choice,ok,at};S.czGrammar.history=S.czGrammar.history||{};S.czGrammar.history[q.id]=(S.czGrammar.history[q.id]||[]).concat([{choice,ok,at}]).slice(-20);S.czGrammar[ok?'right':'wrong']=(S.czGrammar[ok?'right':'wrong']||0)+1;persist();show('Čeština');return;}
},true);
document.addEventListener('input',function(e){if(!e.target.matches('[data-czexp-search]'))return;const x=state();x.grammarSearch=e.target.value;const q=x.grammarSearch.toLowerCase().trim();document.querySelectorAll('.czx-reference>article').forEach(n=>n.hidden=!!q&&!n.textContent.toLowerCase().includes(q));const c=document.querySelector('.czx-count');if(c)c.textContent=document.querySelectorAll('.czx-reference>article:not([hidden])').length+' Themen gefunden';});
document.addEventListener('click',function(e){const b=e.target.closest('[data-czexp-filter]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();state().grammarFilter=b.dataset.czexpFilter;persist();show('Čeština');},true);

const css=document.createElement('style');
css.textContent='.czx-shell{padding-bottom:48px}.czx-legacy{margin:12px 0;border:1px solid var(--line);border-radius:16px;background:var(--surface);padding:0 14px}.czx-legacy>summary{padding:14px 0;cursor:pointer;font-size:.8rem;font-weight:700;color:var(--mute)}.czx-legacy>div{padding-bottom:14px}.czx-head{margin:12px 0 20px}.czx-back{margin:0 0 14px;padding:7px 0;border:0;background:transparent;color:var(--mute);font-size:.78rem}.czx-feature{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:20px;border-radius:22px;background:var(--lavender);color:#24232d;margin:8px 0 12px}.czx-feature small{font-size:.64rem;letter-spacing:.11em;font-weight:800;opacity:.72}.czx-feature h2{font:1.55rem/1.12 "Young Serif",Georgia,serif;margin:8px 0}.czx-feature p{font-size:.8rem;max-width:520px;margin:0;opacity:.78}.czx-feature>b{display:grid;place-items:center;flex:0 0 58px;height:58px;border-radius:18px;background:rgba(255,255,255,.52);font-size:1.7rem}.czx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 24px}.czx-stats>div{padding:12px;border:1px solid var(--line);border-radius:15px;background:var(--surface)}.czx-stats b{display:block;font:1.45rem "Young Serif",Georgia,serif}.czx-stats span{font-size:.68rem;color:var(--mute)}.czx-section{margin:22px 0}.czx-section>small{font-size:.63rem;letter-spacing:.1em;color:var(--mute);font-weight:800}.czx-section>h2{font:1.25rem "Young Serif",Georgia,serif;margin:4px 0 10px}.czx-links{display:grid;gap:8px;margin-top:12px}.czx-link{display:flex;align-items:center;gap:12px;width:100%;min-height:76px;margin:0;padding:13px;border:1px solid var(--line);border-radius:17px;background:var(--surface);color:var(--fg);text-align:left}.czx-link>span:nth-child(2){display:grid;gap:3px;flex:1}.czx-link b{font-size:.83rem}.czx-link small{font-size:.71rem;color:var(--mute)}.czx-link em{font-size:.65rem;color:var(--mute);font-style:normal}.czx-link>strong{color:var(--mute)}.czx-symbol{display:grid;place-items:center;flex:0 0 40px;height:40px;border-radius:13px;background:color-mix(in srgb,var(--violet) 13%,var(--surface));color:var(--violet);font-size:1.1rem}.czx-link:nth-child(2) .czx-symbol{background:color-mix(in srgb,var(--coral) 14%,var(--surface));color:var(--coral)}.czx-link:nth-child(3) .czx-symbol{background:color-mix(in srgb,var(--blue) 14%,var(--surface));color:var(--blue)}.czx-link:nth-child(4) .czx-symbol{background:color-mix(in srgb,var(--lime) 30%,var(--surface));color:var(--fg)}.czx-topics{display:grid;gap:8px}.czx-topics>button{display:grid;grid-template-columns:38px 1fr auto;align-items:center;gap:10px;width:100%;margin:0;padding:12px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--fg);text-align:left}.czx-topics>button>span{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;background:var(--bg);font-size:.72rem;color:var(--mute);font-weight:800}.czx-topics b{font-size:.8rem}.czx-topics small{grid-column:2/4;color:var(--mute);font-size:.67rem}.czx-reading{padding:17px;border:1px solid var(--line);border-radius:19px;background:var(--surface);overflow:hidden}.czx-reading .hero{margin:0!important;padding:0!important;border:0!important;background:transparent!important;color:var(--fg)!important;box-shadow:none!important}.czx-reading .hero>b{display:block;font:1.25rem "Young Serif",Georgia,serif;margin:0 0 12px}.czx-reading p,.czx-reading li{font-size:.82rem;line-height:1.55}.czx-reading table{font-size:.76rem;min-width:420px}.czx-reading th,.czx-reading td{padding:7px 8px;border-bottom:1px solid var(--line);text-align:left}.czx-reading h3{font-size:.95rem;margin:18px 0 8px}.czx-check,.czx-game{padding:16px;border:1px solid var(--line);border-radius:17px;background:var(--surface);margin:12px 0}.czx-check>small,.czx-game>small{font-size:.63rem;letter-spacing:.08em;color:var(--mute);font-weight:800}.czx-check h3,.czx-game h2{font:1.15rem "Young Serif",Georgia,serif;margin:9px 0 14px}.czx-check>div,.czx-game>div{display:grid;gap:7px}.czx-check button,.czx-game button{margin:0;padding:11px 13px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--fg);text-align:left;font-size:.8rem}.czx-check button:disabled,.czx-game button:disabled{opacity:.55}.czx-check p,.czx-game p{font-size:.75rem;color:var(--mute)}.czx-lesson-nav{display:flex;justify-content:space-between;gap:8px;margin:16px 0}.czx-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:14px 0 22px}.czx-modes article{padding:15px;border:1px solid var(--line);border-radius:17px;background:var(--surface)}.czx-modes article>b{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:var(--bg);color:var(--coral);font-size:1.1rem}.czx-modes h2{font:1.1rem "Young Serif",Georgia,serif;margin:10px 0 5px}.czx-modes p{font-size:.74rem;line-height:1.45;color:var(--mute);min-height:40px}.czx-modes button{font-size:.72rem}.czx-q-list{display:grid;gap:7px}.czx-q-list>div{display:flex;justify-content:space-between;gap:10px;padding:11px 13px;border:1px solid var(--line);border-radius:13px;background:var(--surface)}.czx-q-list span{display:grid;gap:4px}.czx-q-list b{font-size:.74rem}.czx-q-list small{font-size:.7rem;color:var(--mute)}.czx-q-list em{font-size:.7rem;color:var(--mute);font-style:normal}.czx-result{display:grid;place-items:center;padding:25px;border-radius:20px;background:var(--lime);color:#24232d;margin:15px 0}.czx-result>b{font:2.8rem "Young Serif",Georgia,serif}.czx-result span{font-size:.76rem}.czx-search{display:flex;align-items:center;gap:10px;padding:0 14px;margin:12px 0;border:1px solid var(--line);border-radius:14px;background:var(--surface)}.czx-search>span{font-size:1.2rem;color:var(--mute)}.czx-search input{flex:1;min-width:0;margin:0;padding:12px 0;border:0;background:transparent;box-shadow:none}.czx-filters{display:flex;gap:6px;overflow-x:auto;padding:3px 0 8px;scrollbar-width:none}.czx-filters button{flex:0 0 auto;margin:0;padding:7px 11px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--mute);font-size:.7rem}.czx-filters button.active{background:var(--ink);border-color:var(--ink);color:var(--bg)}.czx-count{font-size:.7rem;color:var(--mute)}.czx-reference{display:grid;gap:9px}.czx-reference>article{border:1px solid var(--line);border-radius:16px;background:var(--surface);overflow:hidden}.czx-reference>article[hidden]{display:none}.czx-reference>article>button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:0;padding:13px;background:transparent;color:var(--fg);text-align:left}.czx-reference>article>button small,.czx-reference>article>button b{display:block}.czx-reference>article>button small{font-size:.6rem;letter-spacing:.09em;color:var(--mute)}.czx-reference>article>button b{font-size:.82rem;margin-top:4px}.czx-reference>article>div{padding:0 14px 14px;border-top:1px solid var(--line)}.czx-reference .hero{padding:0!important;margin:10px 0!important;background:transparent!important;color:var(--fg)!important}.czx-reference table{font-size:.72rem;min-width:420px}.czx-reference th,.czx-reference td{padding:6px 7px;border-bottom:1px solid var(--line);text-align:left}.czx-empty{padding:18px;border:1px dashed var(--line);border-radius:16px;color:var(--mute);font-size:.8rem}.czx-words{padding-bottom:22px}.czx-words .cz-hub-section{border:0;background:transparent}.czx-words .cz-hub-section-body{padding:0}.czx-words .hero{border-radius:16px}@media(max-width:520px){.czx-feature{padding:17px}.czx-feature>b{flex-basis:48px;height:48px}.czx-stats{gap:6px}.czx-stats>div{padding:10px}.czx-stats span{font-size:.62rem}.czx-modes{grid-template-columns:1fr}.czx-modes p{min-height:0}.czx-reading{padding:14px}.czx-lesson-nav{align-items:center}}';
document.head.appendChild(css);
})();