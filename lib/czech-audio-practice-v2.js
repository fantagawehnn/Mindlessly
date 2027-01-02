/* Mindlessly Czech listening and speaking practice. Local state; browser speech APIs are optional. */
(function(){
 'use strict';
 if(typeof window==='undefined')return;
 const phrases=[
  {cs:'Dobrý den. Jak se máte?',de:'Guten Tag. Wie geht es Ihnen?',level:'A1'},
  {cs:'Jmenuji se Anna.',de:'Ich heiße Anna.',level:'A1'},
  {cs:'Dám si čaj, prosím.',de:'Ich nehme einen Tee, bitte.',level:'A2'},
  {cs:'Kde je nejbližší zastávka?',de:'Wo ist die nächste Haltestelle?',level:'A2'},
  {cs:'Včera jsem byla v Praze.',de:'Gestern war ich in Prag.',level:'B1'},
  {cs:'Myslím si, že je to důležité.',de:'Ich denke, dass es wichtig ist.',level:'B1'},
  {cs:'Přestože pršelo, pokračovali jsme.',de:'Obwohl es regnete, machten wir weiter.',level:'B2'},
  {cs:'Je třeba vzít v úvahu širší souvislosti.',de:'Es ist notwendig, größere Zusammenhänge zu berücksichtigen.',level:'C1'}
 ];
 const level={A1:0,A2:1,B1:2,B2:3,C1:4};
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function state(){
  if(typeof S!=='object')return null;
  S.czAudioV2=S.czAudioV2&&typeof S.czAudioV2==='object'?S.czAudioV2:{};
  const x=S.czAudioV2;
  if(!Number.isInteger(x.index))x.index=0;
  if(!Number.isFinite(x.answers))x.answers=0;
  if(!Number.isFinite(x.correct))x.correct=0;
  if(x.lastResult!==true&&x.lastResult!==false)x.lastResult=null;
  x.index=((x.index%phrases.length)+phrases.length)%phrases.length;
  return x;
 }
 function options(index){
  const target=phrases[index];
  const others=phrases.map((p,i)=>i).filter(i=>i!==index).sort((a,b)=>{
   const da=Math.abs(level[phrases[a].level]-level[target.level]),db=Math.abs(level[phrases[b].level]-level[target.level]);
   return da-db||((a-index+phrases.length)%phrases.length)-((b-index+phrases.length)%phrases.length);
  }).slice(0,2);
  const values=[index,...others],shift=index%values.length;
  return values.slice(shift).concat(values.slice(0,shift));
 }
 function render(){
  const x=state();if(!x)return '<section class="cza-panel"><p>Die Sprachpraxis wird geladen …</p></section>';
  const index=x.index,p=phrases[index],supported=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
  const feedback=x.lastResult===null?'Wähle die passende Übersetzung.':x.lastResult?'Richtig. Du hast den Satz verstanden.':'Noch nicht ganz. Richtig ist: '+p.de;
  return '<section class="cza-panel">'+
   '<header class="cza-heading"><small>SPRACHPRAXIS · A1–C1</small><h1>Hören & Sprechen</h1><p>Verstehe gesprochene Sätze und übe das eigene Sprechen.</p></header>'+
   '<p class="cza-progress">Richtige Antworten: <b>'+x.correct+'</b> von '+x.answers+'</p>'+
   '<article class="cza-card"><small>1 · HÖRVERSTÄNDNIS · '+p.level+'</small><h2>Was hörst du?</h2><p>Spiele den tschechischen Satz ab und wähle die passende Bedeutung.</p>'+
    '<button type="button" class="cz2-primary" data-cza-action="listen">Tschechischen Satz anhören</button>'+
    '<div class="cza-choices">'+options(index).map(n=>'<button type="button" data-cza-choice="'+n+'" '+(x.lastResult!==null?'disabled':'')+'>'+esc(phrases[n].de)+'</button>').join('')+'</div>'+
    '<p class="cza-status" aria-live="polite">'+esc(feedback)+'</p><p class="cza-listen-status" aria-live="polite"></p></article>'+
   '<article class="cza-card"><small>2 · SPRECHPRAXIS</small><h2>Sprich den Satz nach</h2><p class="cza-phrase" data-cza-phrase lang="cs">'+esc(p.cs)+'</p>'+
    '<p>Die Spracherkennung zeigt nur den erkannten Text. Sie bewertet weder Akzent noch Aussprachequalität.</p>'+
    '<button type="button" class="cz2-secondary" data-cza-action="speak" '+(supported?'':'disabled')+'>Mikrofon starten</button>'+
    '<p class="cza-speech-status" aria-live="polite">'+esc(x.transcript|| (supported?'Die Mikrofonfreigabe wird erst nach deinem Klick angefragt.':'Dieser Browser unterstützt keine Spracherkennung.'))+'</p></article>'+
   '<footer class="cza-footer"><span>'+(index+1)+' / '+phrases.length+' Beispielsätze</span><button type="button" class="cz2-primary" data-cza-action="next">Nächster Satz →</button></footer>'+
   '<p class="cza-disclaimer">Die Übungen nutzen die auf deinem Gerät verfügbaren Sprachfunktionen. Verfügbarkeit und Erkennungsqualität können je nach Browser und installierten Stimmen variieren.</p></section>';
 }
 const css=document.createElement('style');
 css.textContent='.cza-panel{max-width:760px;margin:0 auto;padding:8px 0 30px;display:grid;gap:12px}.cza-heading{margin:4px 0}.cza-heading small,.cza-card>small{font-size:.67rem;letter-spacing:.12em;font-weight:800;color:var(--mute)}.cza-heading h1{font:clamp(2rem,7vw,2.7rem)/1.05 "Young Serif",Georgia,serif;margin:7px 0}.cza-heading p,.cza-card>p{font-size:.84rem;color:var(--mute)}.cza-progress{font-size:.78rem;color:var(--mute);margin:0}.cza-card{padding:17px;border:1px solid var(--line);border-radius:18px;background:var(--card)}.cza-card h2{font:1.35rem "Young Serif",Georgia,serif;margin:7px 0}.cza-card .cza-phrase{font:1.25rem "Young Serif",Georgia,serif;color:var(--fg)}.cza-card button{margin:5px 5px 5px 0}.cza-choices{display:grid;gap:7px;margin-top:12px}.cza-choices button{text-align:left;margin:0;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--fg)}.cza-choices button:disabled{opacity:.7}.cza-status,.cza-listen-status,.cza-speech-status{min-height:20px;margin:10px 0 0;font-size:.78rem;color:var(--mute)}.cza-footer{display:flex;align-items:center;justify-content:space-between;gap:10px}.cza-footer span,.cza-disclaimer{font-size:.72rem;color:var(--mute)}.cza-panel button:disabled{opacity:.45;cursor:not-allowed}@media(max-width:620px){.cza-panel{padding-top:0}.cza-card{padding:14px}.cza-footer{align-items:flex-start}}';
 document.head.appendChild(css);
 function persist(){if(typeof save==='function')save();}
 function redraw(){if(typeof show==='function')show('Čeština');}
 function speak(){
  const node=document.querySelector('.cza-listen-status');
  if(!('speechSynthesis'in window)||typeof window.SpeechSynthesisUtterance!=='function'){if(node)node.textContent='Auf diesem Gerät ist keine Sprachausgabe verfügbar.';return;}
  const p=phrases[state().index],utterance=new window.SpeechSynthesisUtterance(p.cs),voices=window.speechSynthesis.getVoices();
  utterance.lang='cs-CZ';
  const voice=voices.find(v=>/^cs(?:-|$)/i.test(v.lang));
  if(voice)utterance.voice=voice;
  utterance.onerror=()=>{const el=document.querySelector('.cza-listen-status');if(el)el.textContent='Die Sprachausgabe konnte nicht gestartet werden.';};
  window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
  if(node)node.textContent=voice?'Satz wird vorgelesen …':'Keine tschechische Stimme erkannt; die verfügbare Systemstimme kann abweichen.';
 }
 function listenForSpeech(){
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition,x=state();
  if(!Ctor){const node=document.querySelector('.cza-speech-status');if(node)node.textContent='Spracherkennung wird von diesem Browser nicht unterstützt.';return;}
  const recognition=new Ctor();recognition.lang='cs-CZ';recognition.interimResults=false;recognition.maxAlternatives=1;
  x.transcript='Die Aufnahme läuft …';persist();redraw();
  recognition.onresult=event=>{
   const result=event.results&&event.results[0]&&event.results[0][0];
   x.transcript=result&&result.transcript?'Erkannter Text: „'+result.transcript+'“':'Es wurde kein Text erkannt.';
   persist();redraw();
  };
  recognition.onerror=event=>{
   x.transcript=event.error==='not-allowed'?'Mikrofonzugriff wurde nicht erlaubt.':'Spracherkennung nicht verfügbar: '+event.error;
   persist();redraw();
  };
  try{recognition.start();}catch(error){x.transcript='Mikrofon konnte nicht gestartet werden.';persist();redraw();}
 }
 document.addEventListener('click',function(event){
  const choice=event.target.closest('[data-cza-choice]');
  if(choice){
   event.preventDefault();event.stopImmediatePropagation();
   const x=state();if(x.lastResult!==null)return;
   const correct=Number(choice.dataset.czaChoice)===x.index;
   x.answers++;if(correct)x.correct++;x.lastResult=correct;persist();redraw();return;
  }
  const action=event.target.closest('[data-cza-action]');
  if(!action)return;
  event.preventDefault();event.stopImmediatePropagation();
  const x=state(),name=action.dataset.czaAction;
  if(name==='listen'){speak();return;}
  if(name==='speak'){listenForSpeech();return;}
  if(name==='next'){x.index=(x.index+1)%phrases.length;x.lastResult=null;x.transcript='';persist();redraw();}
 },true);
 window.MindlesslyCzechAudio={render};
})();
