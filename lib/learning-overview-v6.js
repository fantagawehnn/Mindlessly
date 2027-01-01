/* Mindlessly — Learning overview aligned with the approved Start feed spec. */
(function () {
  'use strict';

  const escapeHtml = value => typeof esc === 'function'
    ? esc(String(value == null ? '' : value))
    : String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(String(value || ''));
  const todayISO = () => {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  };
  const dayDistance = value => {
    if (!validDate(value)) return null;
    return Math.round((new Date(value+'T00:00:00') - new Date(todayISO()+'T00:00:00')) / 86400000);
  };
  const dateLabel = value => validDate(value)
    ? new Date(value+'T00:00:00').toLocaleDateString('de-DE',{day:'2-digit',month:'short'})
    : '';
  const dueLabel = value => {
    const days = dayDistance(value);
    if (days === null) return dateLabel(value);
    if (days < 0) return 'Überfällig · '+dateLabel(value);
    if (days === 0) return 'Heute';
    if (days === 1) return 'Morgen';
    return 'In '+days+' Tagen · '+dateLabel(value);
  };

  function projectData(project) {
    const cards = typeof cardsOf === 'function' ? cardsOf(project.id) : (Y.cards || []).filter(card => String(card.p) === String(project.id));
    const steps = Array.isArray(project.prepSteps) ? project.prepSteps : [];
    const mastered = cards.filter(card => Number(Y.st[card.id]?.box || 0) >= 3).length;
    const reviewed = cards.filter(card => {
      const state = Y.st && Y.st[card.id];
      return !!(state && Number(state.right || 0) + Number(state.wrong || 0) > 0);
    }).length;
    const doneSteps = steps.filter(step => step.done).length;
    const parts = [
      {value:cards.length ? mastered/cards.length : null,weight:.4},
      {value:cards.length ? reviewed/cards.length : null,weight:.3},
      {value:steps.length ? doneSteps/steps.length : null,weight:.3}
    ].filter(part => part.value !== null);
    const weight = parts.reduce((sum,part) => sum + part.weight,0);
    const progress = parts.length ? Math.round(parts.reduce((sum,part) => sum + part.value*part.weight,0)/weight*100) : null;
    const due = cards.filter(card => card.ok && typeof isDue === 'function' && isDue(card)).length;
    return {project,cards,steps,doneSteps,progress,due,days:dayDistance(project.date)};
  }

  function renderLearningOverviewV7() {
    Y.projects = Array.isArray(Y.projects) ? Y.projects : [];
    Y.cards = Array.isArray(Y.cards) ? Y.cards : [];
    Y.st = Y.st && typeof Y.st === 'object' ? Y.st : {};
    Y.assignments = Array.isArray(Y.assignments) ? Y.assignments : [];
    const wordStates = S.w && typeof S.w === 'object' ? S.w : {};
    const projects = Y.projects.map(projectData).sort((a,b) => {
      const ad = validDate(a.project.date) ? a.project.date : '9999-12-31';
      const bd = validDate(b.project.date) ? b.project.date : '9999-12-31';
      return ad.localeCompare(bd);
    });
    const assignments = Y.assignments.filter(item => !item.done && validDate(item.date))
      .slice().sort((a,b) => String(a.date).localeCompare(String(b.date)));
    const dueStudy = Y.cards.filter(card => card.ok && typeof isDue === 'function' && isDue(card)).length;
    const czechWords = Object.keys(W || {});
    const dueCzech = czechWords.filter(word => W[word] && (!wordStates[word] || Number(wordStates[word].due || 0) <= Date.now())).length;
    const upcoming = [];
    projects.filter(item => validDate(item.project.date) && item.days !== null && item.days >= 0)
      .forEach(item => upcoming.push({kind:'Klausur',title:item.project.name,detail:'Lernprojekt',date:item.project.date}));
    assignments.forEach(item => upcoming.push({kind:'Abgabe',title:item.name || 'Abgabe',detail:item.subject || 'Studium',date:item.date}));
    upcoming.sort((a,b) => a.date.localeCompare(b.date));
    const next = upcoming[0];
    const nextMarkup = next
      ? '<div class="lo7-next-card"><div class="lo7-next-copy"><span class="lo7-kicker">'+escapeHtml(next.kind.toUpperCase())+' · ALS NÄCHSTES</span><h2>'+escapeHtml(next.title)+'</h2><p>'+escapeHtml(next.detail)+' · '+escapeHtml(dueLabel(next.date))+'</p><button type="button" data-learning-action="open-studies">Prüfungsvorbereitung öffnen <span aria-hidden="true">→</span></button></div><div class="lo7-next-date"><strong>'+escapeHtml(new Date(next.date+'T00:00:00').getDate())+'</strong><span>'+escapeHtml(new Date(next.date+'T00:00:00').toLocaleDateString('de-DE',{month:'short'}))+'</span></div></div>'
      : '<div class="lo7-next-card lo7-next-empty"><div class="lo7-next-copy"><span class="lo7-kicker">DEIN STUDIUM</span><h2>Dein nächster Meilenstein</h2><p>Lege einen Klausurtermin oder eine Abgabe fest, um deine Vorbereitung zu strukturieren.</p><div class="lo7-actions"><button type="button" data-learning-action="create-project-open">Klausur planen</button><button type="button" data-learning-action="assignment-add">Abgabe eintragen</button></div></div><div class="lo7-next-illustration" aria-hidden="true">✳</div></div>';
    const projectMarkup = projects.map((item,index) => {
      const project=item.project;
      const progress=item.progress===null?'':'<div class="lo7-progress-wrap"><div class="lo7-progress" role="progressbar" aria-label="Vorbereitung '+escapeHtml(project.name)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+item.progress+'"><i style="width:'+item.progress+'%"></i></div><span>'+item.progress+'%</span></div>';
      const date=validDate(project.date)?(item.days<0?'Klausurtermin vergangen':'Klausur · '+dateLabel(project.date)):'Noch kein Klausurtermin';
      const accents=['#8dc9ed','#c8e879','#b8a7f5','#f4d77c'];
      return '<button type="button" class="lo7-project-tile" data-learning-action="open-project" data-project="'+escapeHtml(project.id)+'" style="--lo7-accent:'+accents[index%accents.length]+'"><span class="lo7-project-icon" aria-hidden="true">'+(index%4===0?'▤':index%4===1?'✳':index%4===2?'◈':'⌁')+'</span><span class="lo7-project-content"><strong>'+escapeHtml(project.name)+'</strong><small>'+item.cards.length+' Lernkarten · '+item.due+' fällig</small>'+progress+'<small>'+escapeHtml(date)+'</small></span><span class="lo7-project-arrow" aria-hidden="true">↗</span></button>';
    }).join('');
    const assignmentMarkup=upcoming.filter(item=>item.kind==='Abgabe').slice(0,3).map(item=>
      '<div class="lo7-assignment-row"><span class="lo7-assignment-dot"></span><span><strong>'+escapeHtml(item.title)+'</strong><small>'+escapeHtml(item.detail)+'</small></span><time>'+escapeHtml(dueLabel(item.date))+'</time></div>'
    ).join('');
    const studyReview=dueStudy
      ? '<button type="button" class="lo7-review-card" data-learning-action="open-studies"><span class="lo7-review-art" aria-hidden="true">✳</span><span class="lo7-review-copy"><small>WISSEN AKTIV ABRUFEN</small><strong>'+dueStudy+' fällige Wiederholungen</strong><span>Festige dein Wissen mit aktivem Erinnern.</span></span><span class="lo7-review-arrow">→</span></button>'
      : '<div class="lo7-review-empty"><span aria-hidden="true">✓</span><span><strong>Keine Wiederholungen fällig</strong><small>Deine Lernkarten sind aktuell. Nutze die Zeit für neue Themen.</small></span></div>';
    return '<div class="learning-studio learning-overview-v6">'+
      '<header class="lo7-header"><div><span class="lo7-header-kicker">DEIN WISSENSRAUM</span><h1>Lernen</h1><p>Dein Studium im Blick. Dein Wissen im Aufbau.</p></div><span class="lo7-header-mark" aria-hidden="true">✳</span></header>'+
      '<section class="lo7-section lo7-study-hero" aria-labelledby="lo7-study-title"><div class="lo7-study-heading"><div><span class="lo7-kicker">DEIN SCHWERPUNKT</span><h2 id="lo7-study-title">Studium</h2><p>Klausuren verstehen, Wissen festigen und sicher vorbereitet sein.</p></div><button type="button" data-learning-action="open-studies" aria-label="Studienübersicht öffnen">↗</button></div>'+
      '<div class="lo7-study-stats"><div><strong>'+projects.length+'</strong><span>Lernprojekte</span></div><div><strong>'+dueStudy+'</strong><span>Wiederholungen</span></div><div><strong>'+assignments.length+'</strong><span>Offene Termine</span></div></div>'+
      nextMarkup+'</section>'+
      '<section class="lo7-section" aria-labelledby="lo7-today-title"><div class="lo7-section-head"><div><span class="lo7-kicker">DEIN NÄCHSTER LERNSCHRITT</span><h2 id="lo7-today-title">Heute Wissen festigen</h2></div></div>'+studyReview+'</section>'+
      '<section class="lo7-section" aria-labelledby="lo7-projects-title"><div class="lo7-section-head"><div><span class="lo7-kicker">DEINE THEMEN</span><h2 id="lo7-projects-title">Lernprojekte</h2><small>'+projects.length+' Projekte in deinem Studium</small></div><button type="button" data-learning-action="import-set">Importieren</button></div>'+
      (projectMarkup?'<div class="lo7-project-grid">'+projectMarkup+'</div>':'<div class="lo7-empty-project"><span aria-hidden="true">▤</span><strong>Dein erstes Lernprojekt</strong><p>Bündele Skripte, Lernkarten, Vorbereitungsschritte und Prüfungssimulationen in einem Thema.</p><button type="button" data-learning-action="create-project-open">＋ Lernprojekt erstellen</button></div>')+
      '<div class="lo7-create-row"><button type="button" data-learning-action="create-project-open">＋ Neues Lernprojekt</button><button type="button" data-learning-action="open-studies">Studienübersicht öffnen →</button></div></section>'+
      (assignmentMarkup?'<section class="lo7-section lo7-assignments"><div class="lo7-section-head"><div><span class="lo7-kicker">ORGANISATION</span><h2>Abgaben im Blick</h2></div><button type="button" data-learning-action="assignment-add">＋ Hinzufügen</button></div><div class="lo7-assignment-list">'+assignmentMarkup+'</div></section>':'')+
      '<section class="lo7-section lo7-czech-section" aria-labelledby="lo7-czech-title"><button type="button" class="lo7-czech-card ls-feed-area-language" data-learning-action="open-czech"><span class="lo7-czech-symbol" aria-hidden="true">文</span><span class="lo7-czech-copy"><small>NEBENBEI · SPRACHKURS</small><strong id="lo7-czech-title">Tschechisch</strong><span>'+czechWords.length+' Wörter · '+dueCzech+' zur Wiederholung</span></span><span class="lo7-czech-arrow" aria-hidden="true">↗</span></button></section>'+
      '<input id="ls-set-file" type="file" accept=".json,application/json" hidden><div class="lo7-status" id="ls-import-status" role="status" aria-live="polite"></div>'+
      '<dialog class="ls-create-dialog" id="ls-create-dialog" aria-labelledby="ls-create-title"><form id="ls-create-form"><div class="ls-create-head"><span class="ls-study-kicker">NEUES LERNPROJEKT</span><button type="button" class="ls-create-close" data-learning-action="create-project-close" aria-label="Schließen">×</button></div><h2 id="ls-create-title">Projekt anlegen</h2><label for="ls-create-name">Projektname</label><input id="ls-create-name" name="name" type="text" placeholder="z. B. Sportökonomie" maxlength="100" required autocomplete="off"><label for="ls-create-date">Klausurtermin <span>optional</span></label><input id="ls-create-date" name="date" type="date"><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="create-project-close">Abbrechen</button><button type="submit">Projekt erstellen</button></div></form></dialog>'+
      '<dialog class="ls-create-dialog" id="ls-assignment-dialog" aria-labelledby="ls-assignment-title"><form id="ls-assignment-form"><div class="ls-create-head"><span class="ls-study-kicker">STUDIUM</span><button type="button" class="ls-create-close" data-learning-action="assignment-close" aria-label="Schließen">×</button></div><h2 id="ls-assignment-title">Abgabe hinzufügen</h2><label for="ls-assignment-name">Name</label><input id="ls-assignment-name" data-field="assignment-name" type="text" placeholder="z. B. Hausarbeit" maxlength="120" required autocomplete="off"><label for="ls-assignment-subject">Fach</label><input id="ls-assignment-subject" data-field="assignment-subject" type="text" placeholder="z. B. Sportmanagement" maxlength="100" required autocomplete="off"><label for="ls-assignment-date">Abgabedatum</label><input id="ls-assignment-date" data-field="assignment-date" type="date" required><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="assignment-close">Abbrechen</button><button type="submit">Abgabe speichern</button></div></form></dialog></div>';
  }
  const style = document.createElement('style');
  style.id = 'mindlessly-learning-overview-v7';
  style.textContent = [
    "@font-face{font-family:'Instrument Sans';src:url('lib/InstrumentSans-Regular.ttf') format('truetype');font-weight:400;font-display:swap}",
    "@font-face{font-family:'Instrument Sans';src:url('lib/InstrumentSans-Bold.ttf') format('truetype');font-weight:700;font-display:swap}",
    ".pad:has(.learning-overview-v6){max-width:640px!important;padding:0!important}",
    "main:has(.learning-overview-v6){background:#eef2ee!important;color:#172b3a!important}",
    ".learning-overview-v6{box-sizing:border-box;width:100%;max-width:640px;margin:0 auto;padding:20px 16px 42px;color:#172b3a;font-family:'Instrument Sans',Arial,sans-serif;font-size:15px;line-height:1.4}",
    ".learning-overview-v6 *{box-sizing:border-box}",
    ".lo7-header{margin:0 0 12px}.lo7-header h1{font:400 26px/1.15 'Young Serif',Georgia,serif;letter-spacing:0;margin:0;color:inherit}",
    ".lo7-section{margin:0 0 12px}.lo7-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 10px}.lo7-section-head h2{font:400 21px/1.2 'Young Serif',Georgia,serif;margin:0;color:inherit}.lo7-section-head small{font-size:12px;color:#52616a}",
    ".lo7-section-head button{margin:0;padding:5px 0;min-height:44px;border:0;background:transparent;color:#52616a;font:700 13px/1.3 'Instrument Sans',Arial,sans-serif}",
    ".lo7-card{background:#fff;border:0;border-radius:22px;padding:18px;color:#172b3a}.lo7-deadlines{display:grid;gap:0}",
    ".lo7-deadline-row{display:grid;grid-template-columns:58px minmax(0,1fr) auto;align-items:center;gap:9px;padding:11px 0}",
    ".lo7-kind{font-size:11px;font-weight:700;letter-spacing:.02em;color:#52616a}.lo7-deadline-copy{display:grid;gap:2px;min-width:0}.lo7-deadline-copy strong{font-size:15px;line-height:1.3;overflow-wrap:anywhere}.lo7-deadline-copy small{font-size:12px;color:#52616a}.lo7-deadline-row time{font-size:12px;text-align:right;color:#52616a;white-space:nowrap}",
    ".lo7-empty p{margin:0 0 12px}.lo7-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.lo7-actions button{margin:0;min-height:44px;padding:9px 14px;border:0;border-radius:999px;background:#172b3a;color:#fff;font:700 13px/1.2 'Instrument Sans',Arial,sans-serif}",
    ".lo7-review-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.lo7-review{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0;margin:0;padding:18px;border:0;border-radius:22px;text-align:left;color:#172b3a;min-height:0}.lo7-review-study{background:#c8e879}.lo7-review-czech{background:#ff735f}.lo7-review-kicker{font-size:10px;letter-spacing:.08em;font-weight:700}.lo7-review strong{font:400 36px/1 'Young Serif',Georgia,serif}.lo7-review>span:not(.lo7-review-kicker){font-size:13px}.lo7-review b{font-size:12px;margin-top:3px}",
    ".lo7-empty-review{background:#fff;border-radius:22px;padding:18px;font-size:14px}",
    ".lo7-project-list{display:grid;gap:12px}.lo7-project{margin:0;padding:18px;background:#fff;border:0;border-radius:22px;color:#172b3a}.lo7-project-open{display:block;width:100%;min-height:44px;margin:0;padding:0;border:0;background:transparent;color:inherit;text-align:left}.lo7-project-top{display:flex;align-items:center;justify-content:space-between;gap:10px}.lo7-project-top strong{font:400 21px/1.25 'Young Serif',Georgia,serif;overflow-wrap:anywhere}.lo7-project-top>span{font-size:19px;color:#52616a}.lo7-project-meta{display:block;margin-top:5px;font-size:12px;color:#52616a}",
    ".lo7-progress-wrap{display:flex;align-items:center;gap:9px;margin-top:11px}.lo7-progress{height:7px;flex:1;overflow:hidden;border-radius:20px;background:#e9e5f4}.lo7-progress i{display:block;height:100%;border-radius:20px;background:#b8a7f5}.lo7-progress-wrap>span{font-size:12px;color:#52616a}",
    ".lo7-steps{display:grid;gap:7px;margin-top:13px}.lo7-step-label{font-size:11px;letter-spacing:.04em;font-weight:700;color:#52616a}.lo7-step{display:flex;align-items:center;gap:9px;min-height:44px;font-size:13px}.lo7-step input{width:18px;height:18px;min-height:0;margin:0;accent-color:#172b3a;flex:none}.lo7-step input:checked+span{text-decoration:line-through;color:#687780}.lo7-all-done{display:block;margin-top:10px;font-size:12px;color:#52616a}",
    ".lo7-study-planning{display:flex;flex-direction:column;gap:8px}.lo7-kicker{font-size:10px;letter-spacing:.1em;font-weight:700;color:#52616a}.lo7-study-planning h2{font:400 21px/1.2 'Young Serif',Georgia,serif;margin:5px 0;color:#172b3a}.lo7-study-planning p{margin:0;color:#52616a;font-size:13px}.lo7-study-planning .lo7-actions{margin-top:5px}",
    ".lo7-czech-card{display:flex;width:100%;flex-direction:column;align-items:flex-start;gap:8px;margin:0;padding:18px;border:0;border-radius:22px;background:#ff735f;color:#172b3a;text-align:left}.lo7-czech-card strong{font:400 21px/1.2 'Young Serif',Georgia,serif}.lo7-czech-card>span:not(.lo7-kicker){font-size:13px}.lo7-czech-card>b{display:flex;justify-content:space-between;align-items:center;width:100%;margin-top:5px;padding-top:4px;font-size:13px}",
    ".lo7-status{margin-top:8px;font-size:12px;color:#52616a}",
    ".learning-overview-v6 .ls-create-dialog{width:min(440px,calc(100% - 32px));max-width:none;padding:22px;border:0;border-radius:22px;background:#fff;color:#172b3a;box-shadow:none;font-family:'Instrument Sans',Arial,sans-serif}.learning-overview-v6 .ls-create-dialog::backdrop{background:rgba(15,28,39,.48)}.learning-overview-v6 .ls-create-dialog form{display:grid;gap:10px}.learning-overview-v6 .ls-create-head{display:flex;align-items:center;justify-content:space-between}.learning-overview-v6 .ls-create-dialog h2{font:400 21px/1.2 'Young Serif',Georgia,serif;margin:4px 0 12px}.learning-overview-v6 .ls-create-dialog label{font-size:13px;font-weight:700;margin-top:5px}.learning-overview-v6 .ls-create-dialog label span{font-weight:400;color:#52616a}.learning-overview-v6 .ls-create-dialog input{width:100%;min-height:44px;margin:0;padding:10px;border:1px solid #d5ddd7;border-radius:12px;background:#fff;color:#172b3a;font:15px 'Instrument Sans',Arial,sans-serif}.learning-overview-v6 .ls-create-dialog button{margin:0;min-height:44px;border-radius:999px;padding:9px 15px}.learning-overview-v6 .ls-create-close{width:40px;padding:0!important;background:#eef2ee;color:#172b3a;border:0}.learning-overview-v6 .ls-create-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:15px}.learning-overview-v6 .ls-create-actions .ls-create-cancel{background:transparent;color:#172b3a;border:1px solid #d5ddd7}",
    ".learning-overview-v6 button:focus-visible,.learning-overview-v6 input:focus-visible{outline:3px solid #172b3a;outline-offset:3px}",
    "@media(max-width:480px){.lo7-deadline-row{grid-template-columns:50px minmax(0,1fr);gap:7px 8px}.lo7-deadline-row time{grid-column:2;text-align:left}.lo7-review-grid{gap:8px}.lo7-review{padding:13px}.lo7-review-kicker{font-size:9px}.lo7-project{padding:15px}.lo7-actions button{flex:1 1 auto}}",
    "@media(min-width:700px){.learning-overview-v6{padding-top:20px}}",
    "html[data-theme='dark'] main:has(.learning-overview-v6){background:#0f1c27!important;color:#f2f5f4!important}html[data-theme='dark'] .pad:has(.learning-overview-v6){background:#0f1c27!important}html[data-theme='dark'] .learning-overview-v6{color:#f2f5f4}html[data-theme='dark'] .lo7-card,html[data-theme='dark'] .lo7-project,html[data-theme='dark'] .lo7-empty-review{background:#1b2d3b;color:#f2f5f4}html[data-theme='dark'] .lo7-deadline-copy small,html[data-theme='dark'] .lo7-deadline-row time,html[data-theme='dark'] .lo7-kind,html[data-theme='dark'] .lo7-project-meta,html[data-theme='dark'] .lo7-section-head small{color:#b9c6c8}html[data-theme='dark'] .lo7-study-planning h2{color:#f2f5f4}html[data-theme='dark'] .lo7-study-planning p,html[data-theme='dark'] .lo7-kicker{color:#b9c6c8}html[data-theme='dark'] .lo7-steps{border-color:transparent}html[data-theme='dark'] .lo7-progress{background:#344956}html[data-theme='dark'] .lo7-project-top>span,html[data-theme='dark'] .lo7-progress-wrap>span,html[data-theme='dark'] .lo7-all-done{color:#b9c6c8}html[data-theme='dark'] .lo7-step input{accent-color:#f2f5f4}html[data-theme='dark'] .lo7-step input:checked+span{color:#b9c6c8}html[data-theme='dark'] .learning-overview-v6 .ls-create-dialog{background:#1b2d3b;color:#f2f5f4}html[data-theme='dark'] .learning-overview-v6 .ls-create-dialog input{background:#0f1c27;border-color:#344956;color:#f2f5f4}html[data-theme='dark'] .learning-overview-v6 .ls-create-close{background:#344956;color:#f2f5f4}",
    "@media(prefers-reduced-motion:no-preference){.learning-overview-v6 button{transition:opacity .15s ease}.learning-overview-v6 button:active{opacity:.82}}",
    ".lo7-header{display:flex;justify-content:space-between;align-items:center;margin:0 0 20px}.lo7-header-kicker,.lo7-kicker{display:block;font-size:10px;letter-spacing:.13em;font-weight:700;color:#52616a}.lo7-header h1{font:400 32px/1.1 'Young Serif',Georgia,serif;margin:5px 0}.lo7-header p{margin:0;color:#52616a;font-size:13px}.lo7-header-mark{display:grid;place-items:center;width:52px;height:52px;border-radius:18px;background:#b8a7f5;font-size:27px;color:#172b3a}",
    ".lo7-study-hero{padding:22px;border-radius:26px;background:#172b3a;color:#fff}.lo7-study-heading{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}.lo7-study-heading .lo7-kicker{color:#cbd5dc}.lo7-study-heading h2{font:400 30px/1.1 'Young Serif',Georgia,serif;margin:6px 0}.lo7-study-heading p{margin:0;color:#cbd5dc;font-size:13px;max-width:440px}.lo7-study-heading>button{width:42px;height:42px;min-height:42px;margin:0;border:0;border-radius:50%;background:#c8e879;color:#172b3a;font-size:21px}",
    ".lo7-study-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:20px 0 14px}.lo7-study-stats>div{padding:12px;border-radius:15px;background:#263d4c}.lo7-study-stats strong{display:block;font:400 25px/1 'Young Serif',Georgia,serif}.lo7-study-stats span{display:block;margin-top:5px;font-size:11px;color:#cbd5dc}",
    ".lo7-next-card{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px;border-radius:20px;background:#b8a7f5;color:#172b3a}.lo7-next-copy{min-width:0}.lo7-next-copy .lo7-kicker{color:#172b3a;opacity:.7}.lo7-next-copy h2{font:400 22px/1.15 'Young Serif',Georgia,serif;margin:7px 0}.lo7-next-copy p{font-size:12px;margin:0 0 12px;color:#263345}.lo7-next-copy button,.lo7-actions button{margin:0;min-height:40px;padding:9px 13px;border:0;border-radius:999px;background:#fff;color:#172b3a;font-size:12px;font-weight:700}.lo7-next-date{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;width:78px;height:78px;border-radius:50%;background:rgba(255,255,255,.45)}.lo7-next-date strong{font:400 30px/1 'Young Serif',Georgia,serif}.lo7-next-date span{font-size:11px;text-transform:uppercase}.lo7-next-empty{background:#c8e879}.lo7-next-illustration{font-size:60px;color:#172b3a;opacity:.5;padding:0 8px}",
    ".lo7-section{margin:0 0 22px}.lo7-section-head{align-items:flex-end;margin-bottom:11px}.lo7-section-head h2{font-size:23px;margin:4px 0}.lo7-section-head small{display:block;font-size:11px;color:#52616a}.lo7-section-head button{font-size:12px}",
    ".lo7-review-card{display:flex;align-items:center;gap:13px;width:100%;margin:0;padding:16px;border:0;border-radius:21px;background:#c8e879;color:#172b3a;text-align:left}.lo7-review-art{display:grid;place-items:center;flex:none;width:54px;height:54px;border-radius:17px;background:rgba(255,255,255,.55);font-size:29px}.lo7-review-copy{display:grid;gap:4px;flex:1;min-width:0}.lo7-review-copy small{font-size:9px;letter-spacing:.1em;font-weight:700}.lo7-review-copy strong{font:400 18px/1.2 'Young Serif',Georgia,serif}.lo7-review-copy>span{font-size:11px}.lo7-review-arrow{font-size:22px}.lo7-review-empty{display:flex;gap:12px;align-items:center;padding:17px;border-radius:20px;background:#fff;color:#172b3a}.lo7-review-empty>span:first-child{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#c8e879;font-size:22px}.lo7-review-empty strong,.lo7-review-empty small{display:block}.lo7-review-empty small{font-size:12px;color:#52616a;margin-top:3px}",
    ".lo7-project-grid{display:grid;grid-template-columns:1fr;gap:10px}.lo7-project-tile{display:flex;align-items:flex-start;gap:11px;position:relative;min-width:0;margin:0;padding:14px;border:0;border-radius:20px;background:#fff;color:#172b3a;text-align:left}.lo7-project-icon{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:14px;background:var(--lo7-accent);font-size:22px}.lo7-project-content{display:grid;gap:5px;flex:1;min-width:0}.lo7-project-content strong{font:400 17px/1.15 'Young Serif',Georgia,serif;overflow-wrap:anywhere}.lo7-project-content small{font-size:10px;color:#52616a}.lo7-project-arrow{font-size:16px;color:#52616a}.lo7-progress-wrap{display:flex;align-items:center;gap:6px}.lo7-progress{height:6px;flex:1;overflow:hidden;border-radius:20px;background:#e8e8e8}.lo7-progress i{display:block;height:100%;border-radius:20px;background:#b8a7f5}.lo7-progress-wrap>span{font-size:10px;color:#52616a}.lo7-empty-project{display:grid;gap:8px;padding:20px;border-radius:20px;background:#fff;color:#172b3a}.lo7-empty-project>span{font-size:28px}.lo7-empty-project strong{font:400 20px 'Young Serif',Georgia,serif}.lo7-empty-project p{font-size:13px;color:#52616a;margin:0}.lo7-empty-project button,.lo7-create-row button{margin:0;min-height:42px;padding:9px 13px;border:0;border-radius:999px;background:#172b3a;color:#fff;font-size:12px;font-weight:700}.lo7-create-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.lo7-create-row button+button{background:transparent;color:#172b3a;border:1px solid #cbd4ce}",
    ".lo7-assignments{padding:17px;border-radius:21px;background:#fff;color:#172b3a}.lo7-assignment-list{display:grid}.lo7-assignment-row{display:grid;grid-template-columns:10px minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #e8ece8}.lo7-assignment-dot{width:8px;height:8px;border-radius:50%;background:#ff735f}.lo7-assignment-row strong,.lo7-assignment-row small{display:block}.lo7-assignment-row strong{font-size:13px}.lo7-assignment-row small{font-size:11px;color:#52616a}.lo7-assignment-row time{font-size:11px;color:#52616a;text-align:right}",
    ".lo7-czech-section{margin-top:24px}.lo7-czech-card{display:flex;align-items:center;gap:13px;width:100%;margin:0;padding:14px 16px;border:0;border-radius:19px;background:#f4d77c;color:#172b3a;text-align:left}.lo7-czech-symbol{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.55);font-size:22px}.lo7-czech-copy{display:grid;gap:3px;flex:1}.lo7-czech-copy small{font-size:9px;letter-spacing:.1em;font-weight:700}.lo7-czech-copy strong{font:400 18px 'Young Serif',Georgia,serif}.lo7-czech-copy>span{font-size:11px;color:#52616a}.lo7-czech-arrow{font-size:20px}",
    "@media(max-width:480px){.lo7-study-hero{padding:17px}.lo7-study-stats>div{padding:10px 8px}.lo7-study-stats strong{font-size:22px}.lo7-next-card{padding:14px;gap:9px}.lo7-next-date{width:65px;height:65px}.lo7-next-date strong{font-size:25px}.lo7-project-grid{grid-template-columns:1fr}.lo7-project-tile{padding:13px}.lo7-assignment-row{grid-template-columns:8px minmax(0,1fr)}.lo7-assignment-row time{grid-column:2;text-align:left}.lo7-create-row button{flex:1}}",
    "html[data-theme='dark'] main:has(.learning-overview-v6){background:#0f1c27!important;color:#f2f5f4!important}html[data-theme='dark'] .pad:has(.learning-overview-v6){background:#0f1c27!important}html[data-theme='dark'] .learning-overview-v6{color:#f2f5f4}html[data-theme='dark'] .lo7-header p,html[data-theme='dark'] .lo7-header-kicker,html[data-theme='dark'] .lo7-section-head small{color:#b9c6c8}html[data-theme='dark'] .lo7-project-tile,html[data-theme='dark'] .lo7-review-empty,html[data-theme='dark'] .lo7-assignments{background:#1b2d3b;color:#f2f5f4}html[data-theme='dark'] .lo7-project-content small,html[data-theme='dark'] .lo7-assignment-row small,html[data-theme='dark'] .lo7-assignment-row time{color:#b9c6c8}html[data-theme='dark'] .lo7-assignment-row{border-color:#344956}html[data-theme='dark'] .lo7-create-row button+button{color:#f2f5f4;border-color:#52616a}html[data-theme='dark'] .lo7-progress{background:#344956}html[data-theme='dark'] .lo7-czech-copy>span{color:#263345}",
  ].join('');
  if (!document.getElementById(style.id)) document.head.appendChild(style);

  views.Lernstudio = renderLearningOverviewV7;
  let requestedRoute = '';
  try { requestedRoute = decodeURIComponent(location.hash.slice(1)); } catch (error) {}
  if (typeof show === 'function' && (
    (typeof activeView !== 'undefined' && activeView === 'Lernstudio') ||
    requestedRoute === 'Lernstudio' || requestedRoute === 'Lernen'
  )) show('Lernstudio',{replace:true});
})();