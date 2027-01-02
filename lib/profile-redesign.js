/* Mindlessly profile control center. Existing local settings and backup actions remain intact. */
(function(){
'use strict';
const style=document.createElement('style');
style.textContent="\n.profile-redesign{max-width:900px;margin:0 auto;padding:8px 0 48px;color:var(--fg)}\n.pr-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:4px 0 22px}\n.pr-head h1{font:clamp(2rem,7vw,2.8rem)/1.05 \"Young Serif\",Georgia,serif;letter-spacing:-.04em;margin:0}\n.pr-head p{margin:7px 0 0;color:var(--mute);font-size:.9rem}\n.pr-level{padding:8px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);font-size:.8rem;white-space:nowrap}\n.pr-overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px}\n.pr-stat{padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--card)}\n.pr-stat strong{display:block;font:1.75rem/1.1 \"Young Serif\",Georgia,serif}\n.pr-stat span{display:block;margin-top:5px;color:var(--mute);font-size:.75rem}\n.pr-card{padding:18px;border:1px solid var(--line);border-radius:21px;background:var(--card);margin:12px 0;box-shadow:var(--shadow-soft)}\n.pr-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}\n.pr-card-head h2{font-size:1.05rem;margin:0}\n.pr-card-head small{color:var(--mute);font-size:.76rem}\n.pr-activity{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:end}\n.pr-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;align-items:end;height:104px}\n.pr-day{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;min-width:0}\n.pr-day i{display:block;width:min(100%,26px);min-height:3px;background:var(--coral);border-radius:8px 8px 3px 3px}\n.pr-day small{font-size:.68rem;color:var(--mute)}\n.pr-total{min-width:104px;border-left:1px solid var(--line);padding-left:16px}\n.pr-total strong{display:block;font:1.65rem \"Young Serif\",Georgia,serif}\n.pr-total span{font-size:.75rem;color:var(--mute)}\n.pr-goal{display:flex;align-items:center;gap:16px;margin-top:15px;padding-top:14px;border-top:1px solid var(--line)}\n.pr-goal-copy{min-width:104px}\n.pr-goal-copy strong{display:block;font-size:.95rem}\n.pr-goal-copy small{color:var(--mute);font-size:.72rem}\n.pr-goal-track{height:8px;flex:1;background:var(--line);border-radius:20px;overflow:hidden}\n.pr-goal-track i{height:100%;display:block;background:var(--coral);border-radius:20px}\n.pr-settings{display:grid;gap:0}\n.pr-settings details{border-top:1px solid var(--line)}\n.pr-settings details:first-child{border-top:0}\n.pr-settings summary{cursor:pointer;list-style:none;padding:15px 2px;display:flex;align-items:center;gap:12px;font-weight:650}\n.pr-settings summary::-webkit-details-marker{display:none}\n.pr-settings summary:after{content:\"+\";margin-left:auto;color:var(--mute);font-size:1.25rem;font-weight:400}\n.pr-settings details[open] summary:after{content:\"−\"}\n.pr-setting-mark{width:34px;height:34px;display:grid;place-items:center;border-radius:11px;background:var(--surface);border:1px solid var(--line);font-size:.75rem;font-weight:700}\n.pr-settings-body{padding:0 0 17px 46px}\n.pr-settings-body .profile-setting-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.pr-settings-body .profile-setting{display:flex;flex-direction:column;gap:6px;min-width:0}\n.pr-settings-body .profile-setting label{font-size:.8rem;font-weight:600}\n.pr-settings-body .profile-setting select{margin:0;width:100%}\n.pr-settings-body .profile-tool-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)}\n.pr-settings-body .profile-tool-row>span:first-child{font-size:.84rem;font-weight:600}\n.pr-settings-body .profile-tool-row button{width:38px;height:38px;min-height:38px;padding:0;margin:0;border-radius:50%;display:grid;place-items:center}\n.pr-settings-body .profile-status{font-size:.78rem;color:var(--mute);margin:8px 0}\n.pr-settings-body .profile-file-label{display:flex;flex-direction:column;gap:8px;margin-top:13px;font-size:.84rem;font-weight:600}\n.pr-settings-body .profile-original{display:flex;align-items:center;gap:9px;margin-top:14px;font-size:.82rem}\n.pr-settings-body .profile-original input{width:auto;min-height:0}\n.pr-note{font-size:.73rem;color:var(--mute);margin:14px 2px 0}\n@media(max-width:600px){\n.profile-redesign{padding-top:0}.pr-head{align-items:flex-start;flex-direction:column;margin-bottom:15px}\n.pr-overview{gap:7px}.pr-stat{padding:12px 10px;border-radius:15px}.pr-stat strong{font-size:1.45rem}.pr-stat span{font-size:.68rem}\n.pr-card{padding:14px;border-radius:18px}.pr-activity{grid-template-columns:1fr;gap:12px}.pr-week{height:88px}\n.pr-total{border-left:0;border-top:1px solid var(--line);padding:10px 0 0;display:flex;align-items:baseline;gap:8px}\n.pr-total strong{font-size:1.35rem}.pr-goal{gap:10px}.pr-goal-copy{min-width:92px}\n.pr-settings-body{padding-left:0}.pr-settings-body .profile-setting-grid{grid-template-columns:1fr}\n}";
style.textContent += "\n/* Responsive profile layout: neutralize the app's generic full-height section rules. */\n.profile-redesign,\n.profile-redesign * { box-sizing:border-box; }\n.profile-redesign {\n  width:100%;\n  max-width:900px;\n  min-width:0;\n  padding:8px 0 48px;\n  overflow-wrap:anywhere;\n}\n.profile-redesign > section {\n  width:100%;\n  max-width:none;\n  min-width:0;\n  min-height:0;\n  height:auto;\n  margin:0 0 12px;\n  padding:0;\n  overflow:visible;\n}\n.pr-head,.pr-head > div,.pr-card,.pr-card-head,\n.pr-activity,.pr-week,.pr-total,.pr-goal,\n.pr-settings,.pr-settings-body,.profile-setting-grid,\n.profile-setting,.profile-tool-row,.profile-file-label {\n  min-width:0;\n  max-width:100%;\n}\n.pr-overview { width:100%; grid-template-columns:repeat(3,minmax(0,1fr)); }\n.pr-stat { min-width:0; overflow-wrap:anywhere; }\n.pr-stat strong { overflow-wrap:anywhere; }\n.pr-card { width:100%; }\n.pr-week { grid-template-columns:repeat(7,minmax(0,1fr)); }\n.pr-day { min-width:0; }\n.pr-settings-body .profile-setting-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }\n.pr-settings-body .profile-setting select,\n.pr-settings-body .profile-file-label input { width:100%; max-width:100%; min-width:0; }\n.pr-settings-body .profile-tool-row { flex-wrap:wrap; }\n.pr-settings-body .profile-tool-row > span:first-child { flex:1 1 140px; min-width:0; }\n.pr-settings-body .profile-tool-row button { flex:0 0 auto; }\n.pr-level { max-width:100%; white-space:normal; }\n@media (max-width:760px) {\n  .profile-redesign { padding:0 0 36px; }\n  .pr-head { gap:8px; }\n  .pr-overview { gap:7px; }\n  .pr-stat { padding:12px 9px; }\n  .pr-stat strong { font-size:clamp(1.15rem,5vw,1.45rem); }\n  .pr-activity { grid-template-columns:minmax(0,1fr); }\n  .pr-total { width:100%; min-width:0; }\n  .pr-goal { align-items:flex-start; flex-wrap:wrap; }\n  .pr-goal-copy { min-width:0; flex:0 1 auto; }\n  .pr-goal-track { min-width:80px; }\n  .pr-settings-body { padding-left:0; }\n  .pr-settings-body .profile-setting-grid { grid-template-columns:minmax(0,1fr); }\n}\n@media (max-width:360px) {\n  .pr-stat { padding:10px 7px; }\n  .pr-stat span { font-size:.65rem; }\n  .pr-card { padding:12px; }\n  .pr-week { gap:4px; }\n  .pr-day small { font-size:.62rem; }\n}";
style.textContent += `
/* Keep settings controls inside the profile column on narrow Android viewports. */
.profile-redesign .pr-settings-body,
.profile-redesign .profile-setting-grid,
.profile-redesign .profile-setting { width:100%; min-width:0; max-width:100%; }
.profile-redesign .pr-settings-body select,
.profile-redesign .pr-settings-body input,
.profile-redesign .pr-settings-body textarea {
  display:block; width:100%; min-width:0; max-width:100%;
  box-sizing:border-box;
}
.profile-redesign .pr-settings-body input[type="checkbox"] {
  display:inline-block; width:auto; min-width:0;
}
.profile-redesign .pr-settings-body input[type="file"] { min-width:0; max-width:100%; }
.profile-redesign .pr-card { min-width:0; max-width:100%; }
.profile-redesign .pr-goal { min-width:0; flex-wrap:wrap; }
.profile-redesign .pr-goal-track { min-width:90px; }
`;
document.head.appendChild(style);

function renderProfileRedesign(){
 const read=Object.keys(S.read||{});
 const accuracy=S.asked?Math.round((S.right||0)/S.asked*100):0;
 const week=Array.from({length:7},(_,i)=>{
  const d=new Date();d.setDate(d.getDate()-(6-i));
  const key=d.toLocaleDateString('sv');
  return {label:d.toLocaleDateString('de-DE',{weekday:'short'}),minutes:Math.round((S.time?.[key]||0)/60)};
 });
 const total=week.reduce((n,x)=>n+x.minutes,0);
 const max=Math.max(1,...week.map(x=>x.minutes));
 const goal=Math.max(1,Number(S.goal)||10);
 const done=Math.max(0,Number(S.n)||0);
 const pct=Math.min(100,Math.round(done/goal*100));
 const sel=(key,items)=>'<select data-set="'+key+'">'+items.map(([v,l])=>'<option value="'+v+'" '+(String(S[key])===String(v)?'selected':'')+'>'+l+'</option>').join('')+'</select>';
 const pref=(key,items)=>'<select data-pref="'+key+'">'+items.map(([v,l])=>'<option value="'+v+'" '+(String(S[key])===String(v)?'selected':'')+'>'+l+'</option>').join('')+'</select>';
 const installed=matchMedia('(display-mode: standalone)').matches;
 return '<div class="profile-redesign">'+
  '<header class="pr-head"><div><h1>Dein Bereich</h1><p>Dein Lernprofil und deine persönlichen Einstellungen.</p></div><span class="pr-level">Level '+level()+'</span></header>'+
  '<section class="pr-overview" aria-label="Lernstand">'+
   '<div class="pr-stat"><strong>'+level()+'</strong><span>Aktuelles Level</span></div>'+
   '<div class="pr-stat"><strong>'+(Number(S.pts)||0)+'</strong><span>Gesammelte Punkte</span></div>'+
   '<div class="pr-stat"><strong>'+accuracy+' %</strong><span>Quiz-Trefferquote</span></div>'+
  '</section>'+
  '<section class="pr-card"><div class="pr-card-head"><h2>Lernaktivität</h2><small>Letzte 7 Tage</small></div>'+
   '<div class="pr-activity"><div class="pr-week">'+week.map(d=>'<div class="pr-day" title="'+d.minutes+' Minuten"><i style="height:'+Math.max(3,d.minutes/max*74)+'px"></i><small>'+d.label+'</small></div>').join('')+'</div>'+
   '<div class="pr-total"><strong>'+total+' Min.</strong><span>Lernzeit diese Woche</span></div></div>'+
   '<div class="pr-goal"><div class="pr-goal-copy"><strong>'+done+' von '+goal+'</strong><small>Heutiges Lernziel</small></div><div class="pr-goal-track" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></div></div>'+
  '</section>'+
  '<section class="pr-card"><div class="pr-card-head"><h2>Einstellungen</h2><small>Einmal festlegen, überall nutzen</small></div><div class="pr-settings">'+
   '<details open><summary><span class="pr-setting-mark">01</span><span>Lernverhalten</span></summary><div class="pr-settings-body"><div class="profile-setting-grid">'+
    '<div class="profile-setting"><label>Tagesziel</label>'+sel('goal',[[5,'5 Lernschritte'],[10,'10 Lernschritte'],[15,'15 Lernschritte'],[20,'20 Lernschritte']])+'</div>'+
    '<div class="profile-setting"><label>Tschechisch im Feed</label>'+sel('cz',[[1,'Sanft'],[2,'Mittel'],[3,'Intensiv']])+'</div>'+
    '<div class="profile-setting"><label>Quiz im Feed</label>'+sel('quiz',[[0,'Aus'],[6,'Selten'],[4,'Normal'],[2,'Oft']])+'</div>'+
    '<div class="profile-setting"><label>Studienkarten im Feed</label>'+sel('share',[[0,'Keine'],[6,'Wenige'],[3,'Mittel'],[2,'Viele']])+'</div>'+
   '</div></div></details>'+
   '<details open><summary><span class="pr-setting-mark">02</span><span>Darstellung & Sprache</span></summary><div class="pr-settings-body"><div class="profile-setting-grid">'+
    '<div class="profile-setting"><label>Farbschema</label>'+sel('theme',[['','System'],['light','Hell'],['dark','Dunkel']])+'</div>'+
    '<div class="profile-setting"><label>Anzeigesprache</label>'+pref('ui',[['de','Deutsch'],['en','English'],['cs','Čeština']])+'</div>'+
    '<div class="profile-setting"><label>Lernsprache</label>'+pref('learn',[['de','Deutsch'],['cs','Čeština']])+'</div>'+
   '</div><label class="profile-original"><input type="checkbox" id="orig" style="width:auto;min-height:0" '+(S.orig?'checked':'')+'> Originalbegriffe zusätzlich anzeigen</label></div></details>'+
   '<details><summary><span class="pr-setting-mark">03</span><span>App & Offline</span></summary><div class="pr-settings-body">'+
    '<div class="profile-tool-row"><span>App-Installation</span>'+(installed?'<span class="profile-tool-state" role="status">Installiert</span>':'<button type="button" data-u="install" aria-label="App installieren" title="App installieren">Installieren</button>')+'</div>'+
    '<p id="store-status" role="status" class="profile-status">'+esc(storeMsg)+'</p>'+
    '<div class="profile-tool-row"><span>Texterkennung</span><button type="button" data-u="jsocr" aria-label="Texterkennung laden" title="Texterkennung laden">'+(localStorage.getItem('jsocr')==='1'?'Aktualisieren':'Laden')+'</button></div>'+
    '<p role="status" class="profile-status">'+esc(ocrState)+'</p></div></details>'+
   '<details><summary><span class="pr-setting-mark">04</span><span>Datensicherung</span></summary><div class="pr-settings-body">'+
    '<p id="sync" role="status" class="profile-status">'+esc(state)+'</p>'+
    '<div class="profile-tool-row"><span>Backup herunterladen</span><button type="button" data-u="exp" aria-label="Backup herunterladen" title="Backup herunterladen">Exportieren</button></div>'+
    '<label class="profile-file-label">Backup wiederherstellen<input type="file" id="imp" accept=".json"></label></div></details>'+
  '</div></section><p class="pr-note">Deine Lernstände und Einstellungen bleiben in deinem bestehenden lokalen Profil gespeichert.</p></div>';
}
views.Ich=renderProfileRedesign;

document.addEventListener('change',e=>{
 const pref=e.target.dataset?.pref;
 if(pref==='ui'||pref==='learn'){S[pref]=e.target.value;save();if(pref==='ui'&&typeof applyLanguage==='function')applyLanguage();return;}
 if(e.target.id==='orig'){S.orig=e.target.checked?1:0;save();}
});
})();