/* Mindlessly Czech audio practice: browser speech APIs are progressive enhancements. */
(function () {
  'use strict';
  if (typeof views !== 'object' || typeof S !== 'object') return;
  const phrases = [
    {cs:'Dobrý den. Jak se máte?',de:'Guten Tag. Wie geht es Ihnen?',level:'A1'},
    {cs:'Jmenuji se Anna.',de:'Ich heiße Anna.',level:'A1'},
    {cs:'Dám si čaj, prosím.',de:'Ich nehme einen Tee, bitte.',level:'A2'},
    {cs:'Kde je nejbližší zastávka?',de:'Wo ist die nächste Haltestelle?',level:'A2'},
    {cs:'Včera jsem byla v Praze.',de:'Gestern war ich in Prag.',level:'B1'},
    {cs:'Myslím si, že je to důležité.',de:'Ich denke, dass es wichtig ist.',level:'B1'},
    {cs:'Přestože pršelo, pokračovali jsme.',de:'Obwohl es regnete, machten wir weiter.',level:'B2'},
    {cs:'Je třeba vzít v úvahu širší souvislosti.',de:'Es ist notwendig, größere Zusammenhänge zu berücksichtigen.',level:'C1'}
  ];
  const state = () => {
    S.czAudioV1 = S.czAudioV1 || {index:0,answers:0,correct:0};
    return S.czAudioV1;
  };
  const recognitionCtor = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const normalize = value => String(value||'').toLocaleLowerCase('cs-CZ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  const voice = () => {
    if (!('speechSynthesis' in window)) return null;
    return window.speechSynthesis.getVoices().find(v => /^cs(?:-|$)/i.test(v.lang)) || null;
  };
  const speak = () => {
    const v=voice();
    if (!v) { status('Auf diesem Gerät ist aktuell keine tschechische Sprachausgabe verfügbar.'); return; }
    window.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(phrases[state().index].cs);
    utterance.lang='cs-CZ'; utterance.voice=v; utterance.rate=.88;
    utterance.onerror=()=>status('Die Sprachausgabe konnte nicht gestartet werden.');
    window.speechSynthesis.speak(utterance);
    status('Höre aufmerksam zu und wähle anschließend die passende Übersetzung.');
  };
  function status(message) {
    const node=document.querySelector('[data-cza-status]');
    if(node) node.textContent=message;
  }
  function panel() {
    const x=state(),p=phrases[x.index%phrases.length],Ctor=recognitionCtor();
    const choices=[p.de,...phrases.filter(v=>v!==p).slice(0,2).map(v=>v.de)].sort((a,b)=>a.localeCompare(b,'de'));
    return '<section class="cza-panel"><header><small>SPRACHPRAXIS · '+p.level+'</small><h1>Hören & Sprechen</h1><p>Verstehe gesprochene Sätze und übe die eigene Formulierung.</p></header>'+
      '<article class="cza-card"><small>1 · HÖRVERSTÄNDNIS</small><h2>Was hörst du?</h2><p>Spiele den tschechischen Satz ab und wähle die passende Bedeutung.</p><button class="cz2-primary" data-cza-action="listen" '+(voice()?'':'disabled')+'>Tschechischen Satz anhören</button><div class="cza-choices">'+choices.map(v=>'<button data-cza-choice="'+(v===p.de?'correct':'wrong')+'">'+v+'</button>').join('')+'</div><p class="cza-status" data-cza-status aria-live="polite">Noch keine Antwort ausgewählt.</p></article>'+
      '<article class="cza-card"><small>2 · SPRECHPRAXIS</small><h2>Sprich den Satz nach</h2><p lang="cs">'+p.cs+'</p><p>Die Spracherkennung kann deinen erkannten Text anzeigen. Sie bewertet weder Akzent noch Aussprachequalität.</p><button class="cz2-secondary" data-cza-action="speak" '+(Ctor?'':'disabled')+'>Mikrofon starten</button><p class="cza-status" data-cza-transcript aria-live="polite">'+(Ctor?'Die Mikrofonfreigabe wird erst nach deinem Klick angefragt.':'Diese Browserumgebung unterstützt keine Spracherkennung.')+'</p></article>'+
      '<footer><span>'+((x.index%phrases.length)+1)+' / '+phrases.length+' Beispielsätze</span><button class="cz2-primary" data-cza-action="next">Nächster Satz →</button></footer>'+
      '<p class="cza-disclaimer">Die Übungen nutzen die auf deinem Gerät verfügbaren Sprachfunktionen. Verfügbarkeit und Erkennungsqualität können je nach Browser und installierten Stimmen variieren.</p></section>';
  }
  const css=document.createElement('style');
  css.textContent='.cza-panel{max-width:760px;margin:12px auto;padding:10px 0 36px}.cza-panel header{margin:8px 0 18px}.cza-panel header small,.cza-card>small{font-size:.67rem;letter-spacing:.12em;font-weight:800;color:var(--mute)}.cza-panel h1{font:clamp(2rem,7vw,2.8rem)/1.05 "Young Serif",Georgia,serif;margin:7px 0}.cza-panel header p,.cza-card>p{font-size:.83rem;color:var(--mute)}.cza-card{padding:18px;margin:12px 0;border:1px solid var(--line);border-radius:19px;background:var(--surface)}.cza-card h2{font:1.35rem "Young Serif",Georgia,serif;margin:7px 0}.cza-card [lang=cs]{font:1.25rem "Young Serif",Georgia,serif;color:var(--fg)}.cza-card button{margin:5px 5px 5px 0}.cza-choices{display:grid;gap:7px;margin-top:12px}.cza-choices button{text-align:left;margin:0;background:var(--bg)}.cza-status{min-height:22px;margin:10px 0 0;font-size:.78rem;color:var(--mute)}.cza-panel footer{display:flex;align-items:center;justify-content:space-between;gap:10px}.cza-panel footer span,.cza-disclaimer{font-size:.72rem;color:var(--mute)}.cza-panel [disabled]{opacity:.45;cursor:not-allowed}@media(max-width:620px){.cza-panel{padding-top:0}.cza-card{padding:15px}}';
  document.head.appendChild(css);
  const original=views.Čeština;
  views.Čeština=function(){
    const html=original();
    const active=S.czLearningV2&&S.czLearningV2.screen==='audio';
    let out=html.replace('</nav>', '<button data-cza-open="1" class="'+(active?'active':'')+'">Hören</button></nav>');
    if(!active)return out;
    out=out.replace('<div class="cz2-body">','<div class="cz2-body cza-active">');
    const end=out.lastIndexOf('</div></div>');
    if(end>=0)out=out.slice(0,end)+panel()+out.slice(end);
    return out;
  };
  const showAudio=()=>{
    S.czLearningV2=S.czLearningV2||{};
    S.czLearningV2.screen='audio';
    if(typeof save==='function')save();
    if(typeof show==='function')show('Čeština',{replace:true});
  };
  document.addEventListener('click',function(e){
    const open=e.target.closest('[data-cza-open]');
    if(open){e.preventDefault();e.stopImmediatePropagation();showAudio();return;}
    const action=e.target.closest('[data-cza-action]');
    if(!action)return;
    e.preventDefault();e.stopImmediatePropagation();
    const x=state(),p=phrases[x.index%phrases.length],name=action.dataset.czaAction;
    if(name==='listen'){speak();return;}
    if(name==='next'){x.index=(x.index+1)%phrases.length;if(typeof save==='function')save();showAudio();return;}
    if(name==='speak'){
      const Ctor=recognitionCtor();if(!Ctor){const n=document.querySelector('[data-cza-transcript]');if(n)n.textContent='Spracherkennung wird von diesem Browser nicht unterstützt.';return;}
      const recognition=new Ctor();recognition.lang='cs-CZ';recognition.interimResults=false;recognition.maxAlternatives=1;
      const n=document.querySelector('[data-cza-transcript]');if(n)n.textContent='Bitte jetzt sprechen …';
      recognition.onresult=event=>{const text=event.results&&event.results[0]&&event.results[0][0]?event.results[0][0].transcript:'';if(n)n.textContent=text?'Erkannter Text: „'+text+'“':'Es wurde kein Text erkannt.';};
      recognition.onerror=event=>{if(n)n.textContent=event.error==='not-allowed'?'Mikrofonzugriff wurde nicht erlaubt.':'Spracherkennung nicht verfügbar: '+event.error;};
      recognition.onend=()=>{};
      try{recognition.start();}catch(err){if(n)n.textContent='Mikrofon konnte nicht gestartet werden.';}
      return;
    }
  },true);
  document.addEventListener('click',function(e){
    const choice=e.target.closest('[data-cza-choice]');if(!choice)return;
    e.preventDefault();e.stopImmediatePropagation();
    const x=state();x.answers=(x.answers||0)+1;
    if(choice.dataset.czaChoice==='correct'){x.correct=(x.correct||0)+1;status('Richtig. Du hast den gesprochenen Satz verstanden.');}
    else status('Nicht ganz. Höre noch einmal genau hin und versuche es erneut.');
    if(typeof save==='function')save();
  },true);
  const style=document.createElement('style');style.textContent='.cza-active>:not(.cza-panel){display:none!important}';document.head.appendChild(style);
})();
