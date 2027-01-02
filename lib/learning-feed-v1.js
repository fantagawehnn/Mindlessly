/* Complete learning feed: all approved study cards, with the existing spaced-repetition ratings. */
(function(){
'use strict';
function escape(value){return typeof esc==='function'?esc(String(value==null?'':value)):String(value==null?'':value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function due(card){return typeof isDue==='function'&&isDue(card);}
function renderLearningFeed(){
 document.querySelectorAll('#nav [data-route]').forEach(button=>{const active=button.dataset.route==='Lernen';button.classList.toggle('on',active);if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
 const cards=(Y.cards||[]).filter(card=>card.ok).slice().sort((a,b)=>{
  const ad=due(a),bd=due(b);if(ad!==bd)return ad?-1:1;
  const ap=Y.projects.find(p=>String(p.id)===String(a.p)),bp=Y.projects.find(p=>String(p.id)===String(b.p));
  const ae=!!(ap&&ap.date),be=!!(bp&&bp.date);if(ae!==be)return ae?-1:1;
  const at=Number(Y.st&&Y.st[a.id]&&Y.st[a.id].due||0),bt=Number(Y.st&&Y.st[b.id]&&Y.st[b.id].due||0);
  return at-bt;
 });
 const dueCount=cards.filter(due).length;
 const markup=cards.map((card,index)=>{
  const project=Y.projects.find(p=>String(p.id)===String(card.p));
  const topic=project&&project.learningSet&&project.learningSet.metadata&&project.learningSet.metadata.projectType==='topic';
  const state=Y.st&&Y.st[card.id]||{};
  return '<article class="lf1-card" data-lf-card="'+escape(card.id)+'"><div class="lf1-meta"><span>'+(topic?'THEMENWISSEN':project&&project.date?'KLAUSUR':'LERNKARTE')+'</span><span>'+(due(card)?'FÄLLIG':Number(state.box||0)>=4?'GEFESTIGT':'IN DEINEM LERNPFAD')+'</span></div><p class="lf1-project">'+escape(project&&project.name||'Lernkarte')+(card.ch?' · '+escape(card.ch):'')+'</p><h2>'+escape(card.q)+'</h2><button class="lf1-reveal" type="button" data-lf-reveal>Antwort aufdecken</button><div class="lf1-answer" hidden><p>'+escape(card.a)+'</p>'+(card.why?'<small>'+escape(card.why)+'</small>':'')+'<p class="lf1-rating-label">Wie sicher konntest du die Antwort abrufen?</p><div class="lf1-ratings"><button type="button" data-lf-rate="0" data-card="'+escape(card.id)+'">Nicht gewusst</button><button type="button" data-lf-rate="1" data-card="'+escape(card.id)+'">Schwer</button><button type="button" data-lf-rate="2" data-card="'+escape(card.id)+'">Gut</button><button type="button" data-lf-rate="3" data-card="'+escape(card.id)+'">Leicht</button></div></div><p class="lf1-feedback" role="status"></p></article>';
 }).join('');
 return '<div class="lf1-feed"><header class="lf1-header"><button type="button" data-learning-action="open-learning-overview">← Lernen</button><span>DEIN WISSENSRAUM</span><h1>Lernfeed</h1><p>Alle Lernkarten aus deinen Projekten. Fällige Wiederholungen stehen zuerst.</p><div class="lf1-stats"><strong>'+cards.length+'</strong><span>Lernkarten insgesamt</span><strong>'+dueCount+'</strong><span>fällig</span></div></header>'+(markup||'<p class="lf1-empty">Noch keine Lernkarten vorhanden.</p>')+'</div>';
}
const style=document.createElement('style');
style.textContent='.lf1-feed{max-width:760px;margin:0 auto;padding:10px 0 42px}.lf1-header{padding:10px 0 20px}.lf1-header>button{margin:0 0 22px;padding:8px 0;border:0;background:transparent;color:var(--mute)}.lf1-header>span{display:block;font-size:.68rem;letter-spacing:.13em;font-weight:800;color:var(--mute)}.lf1-header h1{font:clamp(2rem,7vw,3rem)/1.05 "Young Serif",Georgia,serif;margin:7px 0}.lf1-header p{margin:0;color:var(--mute);font-size:.9rem}.lf1-stats{display:flex;align-items:baseline;gap:8px 12px;flex-wrap:wrap;margin-top:16px;padding:12px 0;border-bottom:1px solid var(--line)}.lf1-stats strong{font:1.55rem "Young Serif",Georgia,serif}.lf1-stats span{font-size:.75rem;color:var(--mute)}.lf1-card{padding:18px;margin:10px 0;border:1px solid var(--line);border-radius:20px;background:var(--card);box-shadow:var(--shadow-soft)}.lf1-meta{display:flex;justify-content:space-between;gap:8px;font-size:.62rem;letter-spacing:.08em;font-weight:800;color:var(--mute)}.lf1-project{margin:10px 0 5px;color:var(--mute);font-size:.75rem}.lf1-card h2{font-size:1.15rem;line-height:1.3;margin:0 0 15px}.lf1-reveal{margin:0;width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:13px;background:var(--surface);color:var(--fg);text-align:left}.lf1-answer{margin-top:13px;padding:14px;border-radius:14px;background:var(--surface)}.lf1-answer p{line-height:1.5;margin:0 0 8px}.lf1-answer small{display:block;color:var(--mute);margin:7px 0}.lf1-rating-label{font-size:.76rem;color:var(--mute);margin-top:15px!important}.lf1-ratings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.lf1-ratings button{margin:0;min-height:40px;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--card);color:var(--fg);font-size:.78rem}.lf1-feedback{min-height:18px;margin:8px 0 0;font-size:.76rem;color:var(--mute)}.lf1-empty{padding:20px;border:1px dashed var(--line);border-radius:16px;color:var(--mute)}.lf1-card [hidden]{display:none!important}@media(max-width:620px){.lf1-feed{padding-left:0;padding-right:0}.lf1-card{padding:15px;margin:9px 0}}';
document.head.appendChild(style);
views.Lernfeed=renderLearningFeed;
if(typeof routeNames==='object')routeNames.Lernfeed='Lernfeed';
document.addEventListener('click',function(event){
 const open=event.target.closest('[data-learning-action="open-learning-feed"]');
 if(open){event.preventDefault();show('Lernfeed');return;}
 const back=event.target.closest('[data-learning-action="open-learning-overview"]');
 if(back){event.preventDefault();show('Lernstudio');return;}
 const reveal=event.target.closest('[data-lf-reveal]');
 if(reveal){const card=reveal.closest('[data-lf-card]');const answer=card&&card.querySelector('.lf1-answer');if(answer){answer.hidden=false;reveal.hidden=true;}return;}
 const rating=event.target.closest('[data-lf-rate]');
 if(rating){const cardId=rating.dataset.card,card=(Y.cards||[]).find(item=>String(item.id)===String(cardId));if(!card||typeof rate!=='function')return;const grade=Number(rating.dataset.lfRate);rate(card,grade,true);rating.closest('.lf1-ratings').querySelectorAll('button').forEach(button=>button.disabled=true);const feedback=rating.closest('.lf1-card').querySelector('.lf1-feedback');if(feedback)feedback.textContent=grade===0?'Für die nächste Runde vorgemerkt.':grade===1?'Kommt bald wieder.':grade===2?'Gut abgerufen. Wiederholung eingeplant.':'Sicher abgerufen. Das Intervall wird verlängert.';}
});
})();