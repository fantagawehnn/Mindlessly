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
    const mastered = cards.filter(card => typeof status === 'function' && status(card) >= 4).length;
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
    const projects = (Array.isArray(Y.projects) ? Y.projects : []).map(projectData).sort((a,b) => {
      const ad = validDate(a.project.date) ? a.project.date : '9999-12-31';
      const bd = validDate(b.project.date) ? b.project.date : '9999-12-31';
      return ad.localeCompare(bd);
    });
    const assignments = Y.assignments
      .filter(item => !item.done && validDate(item.date))
      .slice().sort((a,b) => String(a.date).localeCompare(String(b.date)));
    const allOpenAssignments = (Array.isArray(Y.assignments) ? Y.assignments : []).filter(item => !item.done).length;
    const dueStudy = (Y.cards || []).filter(card => card.ok && typeof isDue === 'function' && isDue(card)).length;
    const czechWords = Object.keys(W || {});
    const dueCzech = czechWords.filter(word => W[word] && (!wordStates[word] || Number(wordStates[word].due || 0) <= Date.now())).length;

    const timeline = [];
    projects.filter(item => validDate(item.project.date) && item.days !== null && item.days >= 0).forEach(item => {
      timeline.push({kind:'Klausur',title:item.project.name,detail:'Lernprojekt',date:item.project.date,projectId:item.project.id});
    });
    assignments.forEach(item => {
      timeline.push({kind:'Abgabe',title:item.name || 'Abgabe',detail:item.subject || 'Studium',date:item.date,assignmentId:item.id});
    });
    timeline.sort((a,b) => a.date.localeCompare(b.date));
    const timelineMarkup = timeline.slice(0,5).map(item =>
      '<div class="lo7-deadline-row">'+
        '<span class="lo7-kind">'+escapeHtml(item.kind)+'</span>'+
        '<div class="lo7-deadline-copy"><strong>'+escapeHtml(item.title)+'</strong><small>'+escapeHtml(item.detail)+'</small></div>'+
        '<time datetime="'+escapeHtml(item.date)+'">'+escapeHtml(dueLabel(item.date))+'</time>'+
      '</div>'
    ).join('');

    const projectMarkup = projects.map(item => {
      const project = item.project;
      const progress = item.progress === null ? '' :
        '<div class="lo7-progress-wrap"><div class="lo7-progress" role="progressbar" aria-label="Vorbereitung '+escapeHtml(project.name)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+item.progress+'"><i style="width:'+item.progress+'%"></i></div><span>'+item.progress+' %</span></div>';
      const date = validDate(project.date) ? (item.days < 0 ? 'Klausurtermin vergangen' : 'Klausur · '+dateLabel(project.date)) : 'Noch kein Klausurtermin';
      const openSteps = item.steps.filter(step => !step.done).slice(0,3);
      const stepsMarkup = openSteps.length
        ? '<div class="lo7-steps"><span class="lo7-step-label">Nächste Lernaufgaben</span>'+openSteps.map(step =>
            '<label class="lo7-step"><input type="checkbox" data-prep-toggle="'+escapeHtml(project.id)+'" data-step="'+escapeHtml(step.id)+'"><span>'+escapeHtml(step.title)+'</span></label>'
          ).join('')+'</div>'
        : (item.steps.length ? '<small class="lo7-all-done">Alle Vorbereitungsschritte erledigt</small>' : '');
      return '<article class="lo7-project">'+
        '<button type="button" class="lo7-project-open" data-learning-action="open-project" data-project="'+escapeHtml(project.id)+'">'+
          '<span class="lo7-project-top"><strong>'+escapeHtml(project.name)+'</strong><span aria-hidden="true">→</span></span>'+
          '<span class="lo7-project-meta">'+item.cards.length+' Lernkarten · '+item.due+' fällig · '+escapeHtml(date)+'</span>'+
          progress+
        '</button>'+stepsMarkup+
      '</article>';
    }).join('');

    const reviewMarkup = dueStudy || dueCzech
      ? '<div class="lo7-review-grid">'+
          (dueStudy ? '<button type="button" class="lo7-review lo7-review-study" data-learning-action="open-studies"><span class="lo7-review-kicker">STUDIUM · AUFDECKEN</span><strong>'+dueStudy+'</strong><span>fällige Lernkarten</span><b>Jetzt wiederholen →</b></button>' : '')+
          (dueCzech ? '<button type="button" class="lo7-review lo7-review-czech" data-learning-action="czech-review"><span class="lo7-review-kicker">TSCHECHISCH · SPRACHQUIZ</span><strong>'+dueCzech+'</strong><span>fällige Wörter</span><b>Jetzt üben →</b></button>' : '')+
        '</div>'
      : '<div class="lo7-empty-review">Keine Wiederholungen fällig. Deine Lernkarten und Wörter sind auf dem aktuellen Stand.</div>';

    return '<div class="learning-studio learning-overview-v6">'+
      '<header class="lo7-header"><h1>Lernen</h1></header>'+

      '<section class="lo7-section" aria-labelledby="lo7-deadlines-title">'+
        '<div class="lo7-section-head"><h2 id="lo7-deadlines-title">Als Nächstes</h2><button type="button" data-learning-action="open-studies">Planung öffnen</button></div>'+
        (timelineMarkup
          ? '<div class="lo7-card lo7-deadlines">'+timelineMarkup+'</div>'
          : '<div class="lo7-card lo7-empty"><p>Noch keine Klausuren oder Abgaben geplant.</p><div class="lo7-actions"><button type="button" data-learning-action="create-project-open">Klausur planen</button><button type="button" data-learning-action="assignment-add">Abgabe eintragen</button></div></div>')+
      '</section>'+

      '<section class="lo7-section" aria-labelledby="lo7-review-title">'+
        '<div class="lo7-section-head"><h2 id="lo7-review-title">Wiederholen</h2></div>'+reviewMarkup+
      '</section>'+

      '<section class="lo7-section" aria-labelledby="lo7-projects-title">'+
        '<div class="lo7-section-head"><div><h2 id="lo7-projects-title">Deine Lernprojekte</h2><small>'+projects.length+' Projekte</small></div><button type="button" data-learning-action="import-set">Lernset importieren</button></div>'+
        (projectMarkup
          ? '<div class="lo7-project-list">'+projectMarkup+'</div>'
          : '<div class="lo7-card lo7-empty"><strong>Dein erstes Lernprojekt</strong><p>Erstelle ein Projekt für eine Klausur. Skripte, Lernkarten, Vorbereitungsschritte und Prüfungssimulationen bleiben darin gebündelt.</p></div>')+
        '<div class="lo7-actions"><button type="button" data-learning-action="create-project-open">＋ Lernprojekt erstellen</button></div>'+
      '</section>'+

      '<section class="lo7-section" aria-labelledby="lo7-study-title">'+
        '<div class="lo7-card lo7-study-planning">'+
          '<div><span class="lo7-kicker">STUDIUM</span><h2 id="lo7-study-title">Studium planen</h2><p>'+allOpenAssignments+' offene Abgaben · '+projects.length+' Lernprojekte</p></div>'+
          '<div class="lo7-actions"><button type="button" class="ls-feed-area-study" data-learning-action="open-studies">Studienplanung öffnen</button><button type="button" data-learning-action="assignment-add">＋ Abgabe eintragen</button></div>'+
        '</div>'+
      '</section>'+

      '<section class="lo7-section lo7-czech-section" aria-labelledby="lo7-czech-title">'+
        '<button type="button" class="lo7-czech-card ls-feed-area-language" data-learning-action="open-czech">'+
          '<span class="lo7-kicker">EIGENER SPRACHKURS</span><strong id="lo7-czech-title">Tschechisch</strong>'+
          '<span>'+czechWords.length+' Wörter im Wortschatz · '+dueCzech+' zur Wiederholung</span>'+
          '<b>Sprachkurs öffnen <span aria-hidden="true">→</span></b>'+
        '</button>'+
      '</section>'+

      '<input id="ls-set-file" type="file" accept=".json,application/json" hidden>'+
      '<div class="lo7-status" id="ls-import-status" role="status" aria-live="polite"></div>'+
      '<dialog class="ls-create-dialog" id="ls-create-dialog" aria-labelledby="ls-create-title"><form id="ls-create-form"><div class="ls-create-head"><span class="ls-study-kicker">NEUES LERNPROJEKT</span><button type="button" class="ls-create-close" data-learning-action="create-project-close" aria-label="Schließen">×</button></div><h2 id="ls-create-title">Projekt anlegen</h2><label for="ls-create-name">Projektname</label><input id="ls-create-name" name="name" type="text" placeholder="z. B. Sportökonomie" maxlength="100" required autocomplete="off"><label for="ls-create-date">Klausurtermin <span>optional</span></label><input id="ls-create-date" name="date" type="date"><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="create-project-close">Abbrechen</button><button type="submit">Projekt erstellen</button></div></form></dialog>'+
      '<dialog class="ls-create-dialog" id="ls-assignment-dialog" aria-labelledby="ls-assignment-title"><form id="ls-assignment-form"><div class="ls-create-head"><span class="ls-study-kicker">STUDIUM</span><button type="button" class="ls-create-close" data-learning-action="assignment-close" aria-label="Schließen">×</button></div><h2 id="ls-assignment-title">Abgabe hinzufügen</h2><label for="ls-assignment-name">Name</label><input id="ls-assignment-name" name="name" type="text" placeholder="z. B. Hausarbeit" maxlength="120" required autocomplete="off"><label for="ls-assignment-subject">Fach</label><input id="ls-assignment-subject" name="subject" type="text" placeholder="z. B. Sportmanagement" maxlength="100" required autocomplete="off"><label for="ls-assignment-date">Abgabedatum</label><input id="ls-assignment-date" name="date" type="date" required><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="assignment-close">Abbrechen</button><button type="submit">Abgabe speichern</button></div></form></dialog>'+
    '</div>';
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
    "@media(prefers-reduced-motion:no-preference){.learning-overview-v6 button{transition:opacity .15s ease}.learning-overview-v6 button:active{opacity:.82}}"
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