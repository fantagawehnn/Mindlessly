/* Mindlessly Czech listening practice with individually verified Tatoeba recordings. */
(function(){
 'use strict';
 if(typeof window==='undefined')return;
 const AUDIO_AUTHOR='slampisko';
 const AUDIO_LICENSE='CC BY-NC 4.0';
 const AUDIO_ATTRIBUTION='https://tatoeba.org/user/profile/slampisko';
 const TEXT_LICENSE='CC BY 2.0 FR';
 const phrases=[
  {id:3505833,audio:837295,cs:'Hodně štěstí!',de:'Viel Glück!',level:'A1'},
  {id:3513173,audio:807150,cs:'Potřebuji známku.',de:'Ich brauche eine Briefmarke.',level:'A1'},
  {id:3513149,audio:807145,cs:'Co potřebuješ?',de:'Was brauchst du?',level:'A1'},
  {id:3513111,audio:807144,cs:'Potřebuju klíče.',de:'Ich brauche die Schlüssel.',level:'A1'},
  {id:3512920,audio:807143,cs:'Potřebuji peníze.',de:'Ich brauche Geld.',level:'A1'},
  {id:3512897,audio:807142,cs:'Potřebuju práci.',de:'Ich brauche einen Job.',level:'A1'},
  {id:3512889,audio:807141,cs:'Potřebuju lékaře!',de:'Ich brauche einen Arzt!',level:'A1'},
  {id:3512783,audio:807137,cs:'Potřebujeme sanitku.',de:'Wir brauchen einen Krankenwagen.',level:'A2'},
  {id:3507646,audio:807136,cs:'Potřebuji auto.',de:'Ich brauche ein Auto.',level:'A1'},
  {id:3504114,audio:807131,cs:'Jsem smutný.',de:'Ich bin traurig.',level:'A1'},
  {id:3503687,audio:807130,cs:'Rád mluvím.',de:'Ich rede gern.',level:'A1'},
  {id:3498377,audio:807127,cs:'Neznám ho.',de:'Ich kenne ihn nicht.',level:'A2'},
  {id:3489806,audio:807124,cs:'Nemohu usnout.',de:'Ich kann nicht einschlafen.',level:'A2'},
  {id:9455911,audio:807363,cs:'Kdy zavoláš?',de:'Wann wirst du anrufen?',level:'A2'},
  {id:9456072,audio:807367,cs:'Tom nemá rád Mary.',de:'Tom mag Maria nicht.',level:'A2'},
  {id:3504174,audio:807134,cs:'Vypadá smutně.',de:'Sie sieht traurig aus.',level:'A2'},
  {id:9456062,audio:807366,cs:'To bylo vůbec poprvé, co jsem byl sám s Tomem.',de:'Das war das erste Mal, dass ich überhaupt je mit Tom allein war.',level:'B1'},
  {id:3513165,audio:807148,cs:'Co potřebujete?',de:'Was brauchen Sie?',level:'A1'},
  {id:3512884,audio:807140,cs:'Kolik potřebuješ?',de:'Wie viel brauchst du?',level:'A1'},
  {id:3490500,audio:807126,cs:'Vyber si.',de:'Triff deine Wahl.',level:'A2'}
 ].map(p=>({...p,audioUrl:'https://api.tatoeba.org/v1/audios/'+p.audio+'/file',sentenceUrl:'https://tatoeba.org/en/sentences/show/'+p.id}));
 const levels={A1:0,A2:1,B1:2,B2:3,C1:4};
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
  const values=[index];
  for(let step=1;step<phrases.length&&values.length<4;step++){
   const candidate=(index+step*5)%phrases.length;
   if(!values.some(i=>phrases[i].de===phrases[candidate].de))values.push(candidate);
  }
  const shift=index%values.length;
  return values.slice(shift).concat(values.slice(0,shift));
 }
 function render(){
  const x=state();if(!x)return '<section class="cza-panel"><p>Das Hörtraining wird geladen …</p></section>';
  const index=x.index,p=phrases[index],answered=x.lastResult!==null;
  const feedback=x.lastResult===null?'Höre genau hin und wähle die passende Bedeutung.':x.lastResult?'Richtig.':'Noch nicht ganz. Die passende Übersetzung ist: '+p.de;
  return '<section class="cza-panel">'+
   '<header class="cza-heading"><small>ECHTE SPRACHAUFNAHMEN · A1–B2</small><h1>Hörverstehen</h1><p>Verstehe gesprochenes Tschechisch mit echten Aufnahmen. Die Übersetzung und der Satztext werden erst nach deiner Antwort eingeblendet.</p></header>'+
   '<div class="cza-progress-row"><span>'+x.correct+' richtig</span><span>'+x.answers+' beantwortet</span><span>'+ (index+1)+' / '+phrases.length+'</span></div>'+
   '<article class="cza-card"><div class="cza-card-meta"><small>HÖRAUFGABE · '+p.level+'</small><span>Aufnahme '+(index+1)+'</span></div><h2>Was hörst du?</h2>'+
    '<audio class="cza-audio" controls preload="none" src="'+p.audioUrl+'" aria-label="Tschechische Originalaufnahme"></audio>'+
    '<div class="cza-choices">'+options(index).map(n=>'<button type="button" data-cza-choice="'+n+'" '+(answered?'disabled':'')+'>'+esc(phrases[n].de)+'</button>').join('')+'</div>'+
    '<p class="cza-status" aria-live="polite">'+esc(feedback)+'</p>'+
    (answered?'<div class="cza-reveal"><small>GEHÖRTER SATZ</small><p lang="cs">'+esc(p.cs)+'</p><small>DEUTSCHE BEDEUTUNG</small><p>'+esc(p.de)+'</p><a href="'+p.sentenceUrl+'" target="_blank" rel="noopener noreferrer">Satzquelle bei Tatoeba</a><h3>Sprich den Satz nach</h3><p class="cza-speech-note">Die Spracherkennung zeigt den erkannten Text, bewertet aber nicht deine Aussprache.</p><button type="button" class="cz2-secondary" data-cza-action="speak" '+((window.SpeechRecognition||window.webkitSpeechRecognition)?'':'disabled')+'>Mikrofon starten</button><p class="cza-speech-status" aria-live="polite">'+esc(x.transcript||'Optional: Wiederhole den Satz laut.')+'</p></div>':'')+
    '<div class="cza-attribution">Audio: <a href="'+AUDIO_ATTRIBUTION+'" target="_blank" rel="noopener noreferrer">'+AUDIO_AUTHOR+'</a> · '+AUDIO_LICENSE+' · <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener noreferrer">Lizenz</a><br>Text: <a href="https://tatoeba.org" target="_blank" rel="noopener noreferrer">Tatoeba / '+AUDIO_AUTHOR+'</a> · '+TEXT_LICENSE+'</div>'+
   '</article>'+
   '<footer class="cza-footer"><span>Die Aufnahmen werden direkt von Tatoeba geladen.</span><button type="button" class="cz2-primary" data-cza-action="next" '+(answered?'':'disabled')+'>Nächster Satz →</button></footer>'+
   '<p class="cza-disclaimer">Die Übungen und dein Fortschritt bleiben lokal verfügbar. Zum Abspielen der Originalaufnahmen ist eine Internetverbindung erforderlich. Die deutschen Bedeutungen stammen aus den Tatoeba-Übersetzungen.</p></section>';
 }
 const css=document.createElement('style');
 css.textContent='.cza-panel{max-width:760px;margin:0 auto;padding:8px 0 30px;display:grid;gap:12px}.cza-heading{margin:4px 0}.cza-heading small,.cza-card-meta small,.cza-reveal small{font-size:.67rem;letter-spacing:.12em;font-weight:800;color:var(--mute)}.cza-heading h1{font:clamp(2rem,7vw,2.7rem)/1.05 "Young Serif",Georgia,serif;margin:7px 0}.cza-heading p,.cza-card>p{font-size:.84rem;color:var(--mute);line-height:1.5}.cza-progress-row{display:flex;justify-content:space-between;gap:8px;font-size:.72rem;color:var(--mute)}.cza-card{padding:17px;border:1px solid var(--line);border-radius:18px;background:var(--card)}.cza-card-meta{display:flex;justify-content:space-between;gap:8px}.cza-card-meta span{font-size:.68rem;color:var(--mute)}.cza-card h2{font:1.35rem "Young Serif",Georgia,serif;margin:10px 0}.cza-audio{width:100%;margin:8px 0 14px}.cza-choices{display:grid;gap:7px;margin-top:8px}.cza-choices button{text-align:left;margin:0;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--fg)}.cza-choices button:disabled{opacity:.65}.cza-status{min-height:20px;margin:12px 0 0;font-size:.78rem;color:var(--mute)}.cza-reveal{padding:12px;margin-top:12px;border-radius:12px;background:var(--bg)}.cza-reveal p{margin:5px 0 12px;font-size:.9rem}.cza-reveal p[lang=cs]{font:1.25rem "Young Serif",Georgia,serif}.cza-reveal h3{font:1rem "Young Serif",Georgia,serif;margin:14px 0 5px}.cza-speech-note{font-size:.72rem!important;color:var(--mute)}.cza-speech-status{font-size:.72rem;color:var(--mute);margin:7px 0 0}.cza-reveal a,.cza-attribution a{color:var(--fg);text-decoration:underline;text-underline-offset:3px}.cza-attribution{margin-top:12px;padding-top:10px;border-top:1px solid var(--line);font-size:.68rem;line-height:1.6;color:var(--mute)}.cza-footer{display:flex;align-items:center;justify-content:space-between;gap:10px}.cza-footer span,.cza-disclaimer{font-size:.72rem;color:var(--mute)}.cza-panel button:disabled{opacity:.45;cursor:not-allowed}@media(max-width:620px){.cza-panel{padding-top:0}.cza-card{padding:14px}.cza-footer{align-items:flex-start;flex-direction:column}.cza-footer button{width:100%}}';
 document.head.appendChild(css);
 function persist(){if(typeof save==='function')save();}
 function redraw(){if(typeof show==='function')show('Čeština');}
 function listenForSpeech(){
  const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition,x=state();
  if(!Ctor){x.transcript='Spracherkennung wird von diesem Browser nicht unterstützt.';redraw();return;}
  const recognition=new Ctor();recognition.lang='cs-CZ';recognition.interimResults=false;recognition.maxAlternatives=1;
  x.transcript='Die Aufnahme läuft …';persist();redraw();
  recognition.onresult=event=>{const result=event.results&&event.results[0]&&event.results[0][0];x.transcript=result&&result.transcript?'Erkannter Text: „'+result.transcript+'“':'Es wurde kein Text erkannt.';persist();redraw();};
  recognition.onerror=event=>{x.transcript=event.error==='not-allowed'?'Mikrofonzugriff wurde nicht erlaubt.':'Spracherkennung nicht verfügbar: '+event.error;persist();redraw();};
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
  const x=state();
  if(action.dataset.czaAction==='speak'){listenForSpeech();return;}
  if(action.dataset.czaAction==='next'){if(x.lastResult===null)return;x.index=(x.index+1)%phrases.length;x.lastResult=null;x.transcript='';persist();redraw();}
 },true);
 window.MindlesslyCzechAudio={render,phrases:phrases.map(({id,audio,cs,de,level})=>({id,audio,cs,de,level,license:AUDIO_LICENSE,author:AUDIO_AUTHOR}))};
})();
