/* Mindlessly Profile redesign — retains the existing local learning/settings data. */
(function () {
  'use strict';
  const style=document.createElement('style');
  style.textContent='.profile-redesign{max-width:980px;margin:0 auto;padding:4px 0 46px}.pr-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin:5px 0 18px}.pr-head h1{font:clamp(2rem,7vw,3rem)/1.04 "Young Serif",Georgia,serif;letter-spacing:-.045em;margin:0}.pr-head p{margin:7px 0 0;color:var(--mute);font-size:.9rem}.pr-level{border:1px solid var(--line);border-radius:999px;background:var(--surface);padding:8px 12px;font-size:.8rem;white-space:nowrap}.pr-summary{display:grid;grid-template-columns:1.15fr .85fr;gap:12px;margin:0 0 18px}.pr-main,.pr-goal{border-radius:24px;padding:19px;background:var(--lavender);color:#24232d;box-shadow:var(--shadow-soft)}.pr-main .pr-kicker,.pr-goal .pr-kicker{font-size:.68rem;letter-spacing:.11em;text-transform:uppercase;font-weight:800;opacity:.68}.pr-main h2{font:1.65rem/1.1 "Young Serif",Georgia,serif;margin:8px 0;color:#24232d}.pr-main p{font-size:.85rem;line-height:1.45;color:#24232d;opacity:.78;margin:0}.pr-xp{font:2.1rem "Young Serif",Georgia,serif;margin-top:12px}.pr-goal{background:var(--surface);border:1px solid var(--line);color:var(--fg);display:flex;flex-direction:column;justify-content:space-between}.pr-goal strong{font:2.3rem "Young Serif",Georgia,serif;display:block;margin:9px 0 2px}.pr-goal small{color:var(--mute)}.pr-bar{height:9px;border-radius:20px;background:var(--line);overflow:hidden;margin:11px 0}.pr-bar i{display:block;height:100%;border-radius:20px;background:var(--coral)}.pr-card{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:17px;margin:12px 0;box-shadow:var(--shadow-soft)}.pr-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}.pr-card-head h2{font-size:1.12rem;margin:0}.pr-card-head small{color:var(--mute);font-size:.76rem}.pr-activity{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:end}.pr-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:7px;align-items:end;height:108px}.pr-day{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;min-width:0}.pr-day i{display:block;width:min(100%,26px);min-height:3px;background:var(--coral);border-radius:8px 8px 3px 3px}.pr-day small{font-size:.66rem;color:var(--mute)}.pr-total{min-width:105px;border-left:1px solid var(--line);padding-left:15px}.pr-total strong{display:block;font:1.7rem "Young Serif",Georgia,serif}.pr-total span{font-size:.76rem;color:var(--mute)}.pr-badges{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.pr-badge{min-width:0;text-align:center;padding:11px 5px;border-radius:16px;background:var(--surface);border:1px solid var(--line)}.pr-badge b{display:grid;place-items:center;width:40px;height:40px;border-radius:14px;margin:0 auto 7px;background:color-mix(in srgb,var(--lavender) 65%,var(--surface));font-size:1.25rem}.pr-badge strong{display:block;font-size:.78rem;line-height:1.2}.pr-badge small{display:block;font-size:.66rem;color:var(--mute);margin-top:3px;line-height:1.25}.pr-settings{display:grid;gap:0}.pr-settings details{border-top:1px solid var(--line)}.pr-settings details:first-child{border-top:0}.pr-settings summary{cursor:pointer;list-style:none;padding:15px 2px;display:flex;align-items:center;gap:12px;font-weight:700}.pr-settings summary::-webkit-details-marker{display:none}.pr-settings summary:after{content:"›";margin-left:auto;font-size:1.4rem;color:var(--mute)}.pr-settings details[open] summary:after{content:"⌄"}.pr-setting-icon{width:36px;height:36px;display:grid;place-items:center;border-radius:12px;background:var(--surface);font-size:1.1rem}.pr-settings-body{padding:0 0 17px 48px}.pr-settings-body .profile-setting-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.pr-settings-body .profile-setting{display:flex;flex-direction:column;gap:6px;min-width:0}.pr-settings-body .profile-setting label{font-size:.82rem;font-weight:600}.pr-settings-body .profile-setting select{margin:0;width:100%}.pr-settings-body .profile-tool-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line)}.pr-settings-body .profile-tool-row>span:first-child{font-size:.84rem;font-weight:600}.pr-settings-body .profile-tool-row button{width:38px;height:38px;min-height:38px;padding:0;margin:0;border-radius:50%;display:grid;place-items:center}.pr-settings-body .profile-status{font-size:.8rem;color:var(--mute);margin:8px 0}.pr-settings-body .profile-file-label{display:flex;flex-direction:column;gap:7px;margin-top:12px;font-size:.84rem;font-weight:600}.pr-note{font-size:.74rem;color:var(--mute);margin:12px 2px 0}@media(max-width:620px){.profile-redesign{padding-top:0}.pr-head{align-items:flex-start;flex-direction:column;margin-bottom:12px}.pr-summary{grid-template-columns:1fr;gap:9px}.pr-main{padding:17px}.pr-goal{padding:15px;min-height:120px}.pr-card{padding:14px;border-radius:19px}.pr-activity{grid-template-columns:1fr;gap:12px}.pr-total{border-left:0;border-top:1px solid var(--line);padding:10px 0 0;display:flex;align-items:baseline;gap:8px}.pr-total strong{font-size:1.35rem}.pr-week{height:92px}.pr-badges{gap:5px}.pr-badge{padding:9px 3px;border-radius:13px}.pr-badge b{width:34px;height:34px;font-size:1.05rem}.pr-badge strong{font-size:.69rem}.pr-badge small{font-size:.6rem}.pr-settings-body{padding-left:0}.pr-settings-body .profile-setting-grid{grid-template-columns:1fr}}';
  document.head.appendChild(style);

  function renderProfileRedesign(){
    const read=Object.keys(S.read||{});
    const accuracy=S.asked?Math.round(S.right/S.asked*100):0;
    const week=Array.from({length:7},function(_,i){
      const d=new Date();d.setDate(d.getDate()-(6-i));
      const key=d.toLocaleDateString('sv');
      return {label:d.toLocaleDateString('de-DE',{weekday:'short'}),minutes:Math.round((S.time?.[key]||0)/60)};
    });
    const total=week.reduce((n,x)=>n+x.minutes,0);
    const max=Math.max(1,...week.map(x=>x.minutes));
    const goal=Math.max(1,Number(S.goal)||10);
    const done=Number(S.n)||0;
    const pct=Math.min(100,Math.round(done/goal*100));
    const words=Object.keys(W||{});
    const practiced=words.filter(w=>S.w?.[w]?.box>0).length;
    const secure=words.filter(w=>(S.w?.[w]?.box||0)>=3).length;
    const installed=matchMedia('(display-mode: standalone)').matches;
    const sel=(key,items)=>'<select data-set="'+key+'">'+items.map(([v,l])=>'<option value="'+v+'" '+(String(S[key])===String(v)?'selected':'')+'>'+l+'</option>').join('')+'</select>';
    const pref=(key,items)=>'<select data-pref="'+key+'">'+items.map(([v,l])=>'<option value="'+v+'" '+(S[key]===v?'selected':'')+'>'+l+'</option>').join('')+'</select>';
    const badges=[
      ['🔥',String(streak()),'Tage Serie'],
      ['🃏',String(read.length),'Karten gelesen'],
      ['✦',Number(S.pts)||0,'XP gesammelt'],
      ['🇨🇿',secure+'/'+words.length,'CZE gefestigt'],
      ['↗',String(level()),'Level']
    ];
    return '<div class="profile-redesign">'+
      '<header class="pr-head"><div><h1>Dein Profil</h1><p>Dein Lernweg auf einen Blick.</p></div><span class="pr-level">✦ Level '+level()+'</span></header>'+
      '<section class="pr-summary"><div class="pr-main"><span class="pr-kicker">Dein Fortschritt</span><h2>Wissen wächst mit jedem Schritt.</h2><p>'+read.length+' Karten gelesen · '+accuracy+' % deiner Quizantworten richtig · '+practiced+' tschechische Wörter geübt.</p><div class="pr-xp">'+(Number(S.pts)||0)+' <small style="font: .8rem Figtree;color:inherit">XP gesammelt</small></div></div>'+
      '<div class="pr-goal"><div><span class="pr-kicker">Tagesziel</span><strong>'+done+' / '+goal+'</strong><small>Lernschritte heute</small><div class="pr-bar"><i style="width:'+pct+'%"></i></div></div><small>'+pct+' % deines Tagesziels erreicht</small></div></section>'+
      '<section class="pr-card"><div class="pr-card-head"><h2>Deine Lernaktivität</h2><small>Letzte 7 Tage</small></div><div class="pr-activity"><div class="pr-week">'+week.map(d=>'<div class="pr-day" title="'+d.minutes+' Minuten"><i style="height:'+Math.max(3,d.minutes/max*76)+'px"></i><small>'+d.label+'</small></div>').join('')+'</div><div class="pr-total"><strong>'+total+' Min.</strong><span>Lernzeit diese Woche</span></div></div></section>'+
      '<section class="pr-card"><div class="pr-card-head"><h2>Deine Meilensteine</h2><small>Aus deinem Lernstand</small></div><div class="pr-badges">'+badges.map(b=>'<div class="pr-badge"><b>'+b[0]+'</b><strong>'+esc(b[1])+'</strong><small>'+b[2]+'</small></div>').join('')+'</div></section>'+
      '<section class="pr-card"><div class="pr-card-head"><h2>Einstellungen</h2><small>Deine App, dein Rhythmus</small></div><div class="pr-settings">'+
      '<details><summary><span class="pr-setting-icon">🎓</span><span>Lernpräferenzen</span></summary><div class="pr-settings-body"><div class="profile-setting-grid">'+
      '<div class="profile-setting"><label>Tagesziel</label>'+sel('goal',[[5,'5 Lernschritte'],[10,'10 Lernschritte'],[15,'15 Lernschritte'],[20,'20 Lernschritte']])+'</div>'+
      '<div class="profile-setting"><label>Tschechisch im Feed</label>'+sel('cz',[[1,'Sanft'],[2,'Mittel'],[3,'Intensiv']])+'</div>'+
      '<div class="profile-setting"><label>Quiz im Feed</label>'+sel('quiz',[[0,'Aus'],[6,'Selten'],[4,'Normal'],[2,'Oft']])+'</div>'+
      '<div class="profile-setting"><label>Studienkarten im Feed</label>'+sel('share',[[0,'Keine'],[6,'Wenige'],[3,'Mittel'],[2,'Viele']])+'</div>'+
      '<div class="profile-setting"><label>Lernsprache</label>'+pref('learn',[['de','Deutsch'],['cs','Čeština']])+'</div></div></div></details>'+
      '<details><summary><span class="pr-setting-icon">🎨</span><span>Darstellung & Sprache</span></summary><div class="pr-settings-body"><div class="profile-setting-grid">'+
      '<div class="profile-setting"><label>Darstellung</label>'+sel('theme',[['','System'],['light','Hell'],['dark','Dunkel']])+'</div>'+
      '<div class="profile-setting"><label>Anzeigesprache</label>'+pref('ui',[['de','Deutsch'],['en','English'],['cs','Čeština']])+'</div></div>'+
      '<label class="profile-original"><input type="checkbox" id="orig" style="width:auto;min-height:0" '+(S.orig?'checked':'')+'> Originalbegriffe zusätzlich zeigen</label></div></details>'+
      '<details><summary><span class="pr-setting-icon">📲</span><span>App & Offline</span></summary><div class="pr-settings-body">'+
      '<div class="profile-tool-row"><span>App</span>'+(installed?'<span class="profile-tool-state" role="status" aria-label="Installiert">✓ Installiert</span>':'<button type="button" data-u="install" aria-label="App installieren" title="App installieren">⇩</button>')+'</div>'+
      '<p id="store-status" role="status" class="profile-status">'+esc(storeMsg)+'</p>'+
      '<div class="profile-tool-row"><span>Texterkennung</span><button type="button" data-u="jsocr" aria-label="Texterkennung laden" title="Texterkennung laden">'+(localStorage.getItem('jsocr')==='1'?'↻':'⇩')+'</button></div>'+
      '<p role="status" class="profile-status">'+esc(ocrState)+'</p></div></details>'+
      '<details><summary><span class="pr-setting-icon">🛡️</span><span>Datensicherung</span></summary><div class="pr-settings-body"><p id="sync" role="status" class="profile-status">'+esc(state)+'</p>'+
      '<div class="profile-tool-row"><span>Sicherung herunterladen</span><button type="button" data-u="exp" aria-label="Sicherung herunterladen" title="Sicherung herunterladen">⇩</button></div>'+
      '<label class="profile-file-label">Sicherung einlesen<input type="file" id="imp" accept=".json"></label></div></details>'+
      '</div></section><p class="pr-note">Deine Lernstände und Einstellungen bleiben in deinem bestehenden lokalen Profil gespeichert.</p></div>';
  }
  views.Ich=renderProfileRedesign;
})();