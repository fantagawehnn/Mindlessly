/* Mindlessly — Learning overview v6
 * A compact, content-first learning overview. Existing study and Czech records remain
 * the source of truth; this file only composes their current state into the overview.
 */
(function () {
  'use strict';

  const escHtml = value => typeof esc === 'function'
    ? esc(String(value == null ? '' : value))
    : String(value == null ? '' : value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  const isoToday = () => {
    const now = new Date();
    return [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  };
  const dateLabel = value => {
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(value || ''))) return '';
    return new Date(value + 'T00:00:00').toLocaleDateString('de-DE', {weekday:'short', day:'2-digit', month:'short'});
  };
  const dayDistance = value => {
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(value || ''))) return null;
    const target = new Date(value + 'T00:00:00');
    const today = new Date(isoToday() + 'T00:00:00');
    return Math.round((target - today) / 86400000);
  };
  const whenLabel = value => {
    const days = dayDistance(value);
    if (days === null) return dateLabel(value);
    if (days < 0) return 'Überfällig · ' + dateLabel(value);
    if (days === 0) return 'Heute';
    if (days === 1) return 'Morgen';
    return 'In ' + days + ' Tagen · ' + dateLabel(value);
  };

  function projectProgress(project) {
    const cards = typeof cardsOf === 'function' ? cardsOf(project.id) : (Y.cards || []).filter(card => String(card.p) === String(project.id));
    const mastered = cards.filter(card => typeof status === 'function' && status(card) >= 4).length;
    const reviewed = cards.filter(card => {
      const state = Y.st && Y.st[card.id];
      return !!(state && (Number(state.right || 0) + Number(state.wrong || 0) > 0));
    }).length;
    const steps = Array.isArray(project.prepSteps) ? project.prepSteps : [];
    const completed = steps.filter(step => step.done).length;
    const parts = [
      {value: cards.length ? mastered / cards.length : null, weight: .4},
      {value: cards.length ? reviewed / cards.length : null, weight: .3},
      {value: steps.length ? completed / steps.length : null, weight: .3}
    ].filter(part => part.value !== null);
    const totalWeight = parts.reduce((sum, part) => sum + part.weight, 0);
    const progress = parts.length ? Math.round(parts.reduce((sum, part) => sum + part.value * part.weight, 0) / totalWeight * 100) : 0;
    const due = cards.filter(card => card.ok && typeof isDue === 'function' && isDue(card)).length;
    return {cards, mastered, reviewed, steps, completed, progress, due};
  }

  function renderLearningOverviewV6() {
    Y.assignments = Array.isArray(Y.assignments) ? Y.assignments : [];
    Y.projects = Array.isArray(Y.projects) ? Y.projects : [];
    Y.cards = Array.isArray(Y.cards) ? Y.cards : [];

    const projects = Y.projects.map(project => ({project, ...projectProgress(project), days: dayDistance(project.date)}));
    const exams = projects.filter(item => item.days !== null).sort((a, b) => String(a.project.date).localeCompare(String(b.project.date)));
    const assignments = Y.assignments
      .filter(item => !item.done && /^\\d{4}-\\d{2}-\\d{2}$/.test(String(item.date || '')))
      .slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const today = isoToday();
    const dueStudy = Y.cards.filter(card => card.ok && typeof isDue === 'function' && isDue(card)).length;
    const words = Object.keys(W || {});
    const dueCzech = words.filter(word => W[word] && (!S.w[word] || Number(S.w[word].due || 0) <= Date.now())).length;
    const dueTotal = dueStudy + dueCzech;
    const openAssignments = assignments.length;
    const nextExam = exams.find(item => item.days >= 0) || null;
    const nextAssignment = assignments[0] || null;

    const planning = [];
    exams.filter(item => item.days >= 0).slice(0, 3).forEach(item => planning.push({
      type: 'Klausur', title: item.project.name, date: item.project.date,
      detail: item.due + ' fällige Wiederholungen', days: item.days
    }));
    assignments.slice(0, 4).forEach(item => planning.push({
      type: 'Abgabe', title: item.name, date: item.date,
      detail: item.subject || 'Studium', days: dayDistance(item.date)
    }));
    planning.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const planningMarkup = planning.slice(0, 5).map(item =>
      '<article class="lo-plan-item">' +
        '<span class="lo-plan-kind">' + escHtml(item.type) + '</span>' +
        '<div class="lo-plan-copy"><strong>' + escHtml(item.title) + '</strong><small>' + escHtml(item.detail) + '</small></div>' +
        '<time datetime="' + escHtml(item.date) + '">' + escHtml(whenLabel(item.date)) + '</time>' +
      '</article>'
    ).join('');

    const projectMarkup = projects.slice().sort((a, b) => {
      const aDate = a.days === null ? '9999-12-31' : String(a.project.date);
      const bDate = b.days === null ? '9999-12-31' : String(b.project.date);
      return aDate.localeCompare(bDate);
    }).slice(0, 4).map(item =>
      '<button type="button" class="lo-project" data-lo-open-study>' +
        '<span class="lo-project-top"><strong>' + escHtml(item.project.name) + '</strong><span>' + item.progress + '%</span></span>' +
        '<span class="lo-progress" role="progressbar" aria-label="Vorbereitung ' + escHtml(item.project.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + item.progress + '"><i style="width:' + item.progress + '%"></i></span>' +
        '<span class="lo-project-meta">' + item.cards.length + ' Lernkarten' + (item.project.date ? ' · Klausur ' + escHtml(dateLabel(item.project.date)) : ' · Noch kein Klausurtermin') + '</span>' +
      '</button>'
    ).join('');

    const nextLine = nextExam
      ? '<div class="lo-next-line"><span>Klausur</span><strong>' + escHtml(nextExam.project.name) + '</strong><time>' + escHtml(whenLabel(nextExam.project.date)) + '</time></div>'
      : '';
    const assignmentLine = nextAssignment
      ? '<div class="lo-next-line"><span>Abgabe</span><strong>' + escHtml(nextAssignment.name) + '</strong><time>' + escHtml(whenLabel(nextAssignment.date)) + '</time></div>'
      : '';

    return '<div class="learning-overview-v6">' +
      '<header class="lo-header"><h1>Lernen</h1><p>Deine Lernprojekte, Wiederholungen und nächsten Termine.</p></header>' +

      '<section class="lo-section lo-summary" aria-label="Lernstatus">' +
        '<div><strong>' + dueTotal + '</strong><span>Wiederholungen</span></div>' +
        '<div><strong>' + exams.filter(item => item.days >= 0).length + '</strong><span>Klausuren</span></div>' +
        '<div><strong>' + openAssignments + '</strong><span>Abgaben offen</span></div>' +
      '</section>' +

      '<section class="lo-section">' +
        '<div class="lo-section-head"><h2>Als Nächstes</h2><button type="button" data-lo-open-study>Planung öffnen</button></div>' +
        (planningMarkup || '<div class="lo-empty">Noch keine Klausuren oder Abgaben geplant. Trage deine nächsten Termine im Studium ein.</div>') +
        '<div class="lo-quick-actions"><button type="button" data-learning-action="create-project-open">＋ Klausur planen</button><button type="button" data-learning-action="assignment-add">＋ Abgabe eintragen</button></div>' +
      '</section>' +

      '<section class="lo-section">' +
        '<div class="lo-section-head"><h2>Wiederholen</h2><span>' + dueTotal + ' fällig</span></div>' +
        '<div class="lo-review-row"><div><strong>Studium</strong><small>' + dueStudy + ' fällige Lernkarten</small></div><button type="button" data-learning-action="open-studies">Lernen</button></div>' +
        '<div class="lo-review-row lo-review-czech"><div><strong>Tschechisch</strong><small>' + dueCzech + ' fällige Wörter</small></div><button type="button" data-learning-action="czech-review">Üben</button></div>' +
      '</section>' +

      '<section class="lo-section">' +
        '<div class="lo-section-head"><div><h2>Deine Lernprojekte</h2><span>' + projects.length + ' Projekte</span></div><button type="button" data-lo-open-study>Alle anzeigen</button></div>' +
        (projectMarkup || '<div class="lo-empty"><strong>Dein erstes Lernprojekt</strong><p>Lege ein Projekt für eine Klausur an. Lernkarten, Vorbereitungsschritte und Prüfungssimulationen bleiben darin gebündelt.</p></div>') +
        '<div class="lo-quick-actions"><button type="button" data-learning-action="create-project-open">＋ Lernprojekt erstellen</button><button type="button" data-learning-action="import-set">Lernset importieren</button></div>' +
      '</section>' +

      '<section class="lo-section lo-language-section">' +
        '<div class="lo-language-copy"><span class="lo-eyebrow">SPRACHKURS</span><h2>Tschechisch</h2><p>' + words.length + ' Wörter im Wortschatz · ' + dueCzech + ' zur Wiederholung</p></div>' +
        '<button type="button" data-learning-action="open-czech">Sprachkurs öffnen <span aria-hidden="true">→</span></button>' +
      '</section>' +

      '<input id="ls-set-file" type="file" accept=".json,application/json" hidden>' +
      '<dialog class="ls-create-dialog" id="ls-create-dialog" aria-labelledby="ls-create-title"><form id="ls-create-form"><div class="ls-create-head"><span class="ls-study-kicker">NEUES LERNPROJEKT</span><button type="button" class="ls-create-close" data-learning-action="create-project-close" aria-label="Schließen">×</button></div><h2 id="ls-create-title">Projekt anlegen</h2><label for="ls-create-name">Projektname</label><input id="ls-create-name" name="name" type="text" placeholder="z. B. Sportökonomie" maxlength="100" required autocomplete="off"><label for="ls-create-date">Klausurtermin <span>optional</span></label><input id="ls-create-date" name="date" type="date" min="' + today + '"><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="create-project-close">Abbrechen</button><button type="submit">Projekt erstellen</button></div></form></dialog>' +
      '<dialog class="ls-create-dialog" id="ls-assignment-dialog" aria-labelledby="ls-assignment-title"><form id="ls-assignment-form"><div class="ls-create-head"><span class="ls-study-kicker">STUDIUM</span><button type="button" class="ls-create-close" data-learning-action="assignment-close" aria-label="Schließen">×</button></div><h2 id="ls-assignment-title">Abgabe hinzufügen</h2><label for="ls-assignment-name">Name</label><input id="ls-assignment-name" name="name" type="text" placeholder="z. B. Hausarbeit" maxlength="120" required autocomplete="off"><label for="ls-assignment-subject">Fach</label><input id="ls-assignment-subject" name="subject" type="text" placeholder="z. B. Sportmanagement" maxlength="100" required autocomplete="off"><label for="ls-assignment-date">Abgabedatum</label><input id="ls-assignment-date" name="date" type="date" min="' + today + '" required><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="assignment-close">Abbrechen</button><button type="submit">Abgabe speichern</button></div></form></dialog>' +
      '<div class="lo-status" id="ls-import-status" role="status" aria-live="polite"></div>' +
    '</div>';
  }

  const style = document.createElement('style');
  style.textContent = `
    .learning-overview-v6{max-width:640px;margin:0 auto;padding:2px 0 42px;font-family:"DM Sans",system-ui,sans-serif}
    .learning-overview-v6 h1,.learning-overview-v6 h2,.learning-overview-v6 h3,.learning-overview-v6 strong{font-family:Manrope,system-ui,sans-serif}
    .lo-header{margin:0 0 20px}
    .lo-header h1{font-size:clamp(2rem,7vw,2.55rem);line-height:1.08;letter-spacing:-.045em;margin:0 0 5px}
    .lo-header p{margin:0;color:var(--mute);font-size:.9rem;line-height:1.45}
    .lo-section{margin:24px 0}
    .lo-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px}
    .lo-section-head h2{font-size:1.16rem;letter-spacing:-.025em;margin:0}
    .lo-section-head>span,.lo-section-head>div>span{font-size:.75rem;color:var(--mute)}
    .lo-section-head button{margin:0;padding:7px 0;border:0;background:transparent;color:var(--accent-violet,var(--buoy));font-size:.77rem;font-weight:700;min-height:38px}
    .lo-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 26px}
    .lo-summary>div{padding:12px 14px;border-radius:16px;background:var(--surface);border:1px solid var(--line)}
    .lo-summary strong{display:block;font-size:1.55rem;line-height:1.1;letter-spacing:-.04em}
    .lo-summary span{font-size:.7rem;color:var(--mute)}
    .lo-plan-item{display:grid;grid-template-columns:62px minmax(0,1fr) auto;align-items:center;gap:10px;padding:13px 14px;border-radius:15px;background:var(--surface);margin:0 0 7px}
    .lo-plan-kind{font-size:.68rem;font-weight:750;color:var(--accent-violet,var(--buoy))}
    .lo-plan-copy{display:grid;gap:2px;min-width:0}
    .lo-plan-copy strong{font-size:.87rem;overflow-wrap:anywhere}
    .lo-plan-copy small{font-size:.72rem;color:var(--mute)}
    .lo-plan-item time{font-size:.7rem;color:var(--mute);text-align:right}
    .lo-empty{padding:15px 16px;border:1px dashed var(--line);border-radius:16px;color:var(--mute);font-size:.82rem;line-height:1.45}
    .lo-empty strong{display:block;color:var(--fg);margin-bottom:4px}
    .lo-empty p{margin:0}
    .lo-quick-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
    .lo-quick-actions button{margin:0;min-height:40px;padding:8px 13px;border-radius:999px;background:var(--surface);border:1px solid var(--line);font-size:.76rem;font-weight:650}
    .lo-review-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;border-radius:15px;background:color-mix(in srgb,var(--accent-violet,#8264AD) 10%,var(--surface));margin-bottom:7px}
    .lo-review-row>div{display:grid;gap:2px}
    .lo-review-row strong{font-size:.88rem}
    .lo-review-row small{font-size:.72rem;color:var(--mute)}
    .lo-review-row button{margin:0;padding:8px 13px;min-height:38px;border:0;border-radius:999px;background:var(--fg);color:var(--bg);font-size:.75rem}
    .lo-review-czech{background:color-mix(in srgb,var(--accent-blue,#5888B0) 10%,var(--surface))}
    .lo-project{display:block;width:100%;text-align:left;margin:0 0 7px;padding:13px 15px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--fg)}
    .lo-project-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
    .lo-project-top strong{font-size:.88rem;overflow-wrap:anywhere}
    .lo-project-top>span{font-size:.8rem;font-weight:750;color:var(--accent-violet,var(--buoy))}
    .lo-progress{display:block;height:5px;border-radius:9px;background:var(--line);overflow:hidden;margin:9px 0 6px}
    .lo-progress i{display:block;height:100%;background:var(--accent-violet,var(--buoy));border-radius:9px}
    .lo-project-meta{font-size:.7rem;color:var(--mute)}
    .lo-language-section{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:17px 18px;border-radius:18px;background:color-mix(in srgb,var(--accent-blue,#5888B0) 13%,var(--surface))}
    .lo-language-copy{min-width:0}
    .lo-eyebrow{font-size:.63rem;letter-spacing:.11em;font-weight:800;color:var(--accent-blue,#5888B0)}
    .lo-language-section h2{font-size:1.3rem;margin:4px 0}
    .lo-language-section p{font-size:.74rem;color:var(--mute);margin:0}
    .lo-language-section>button{flex:0 0 auto;margin:0;padding:9px 12px;border:0;border-radius:999px;background:var(--fg);color:var(--bg);font-size:.73rem;font-weight:700}
    .lo-status{font-size:.76rem;color:var(--mute);margin-top:8px}
    .learning-overview-v6 .ls-create-dialog{font-family:"DM Sans",system-ui,sans-serif}
    @media(max-width:480px){
      .learning-overview-v6{padding-top:0}
      .lo-header{margin-bottom:16px}
      .lo-summary{gap:6px}
      .lo-summary>div{padding:10px 9px}
      .lo-summary strong{font-size:1.4rem}
      .lo-summary span{font-size:.65rem}
      .lo-plan-item{grid-template-columns:52px minmax(0,1fr);gap:7px 9px;padding:12px}
      .lo-plan-item time{grid-column:2;text-align:left}
      .lo-language-section{align-items:flex-start;flex-direction:column}
      .lo-language-section>button{width:100%}
    }
    @media(prefers-reduced-motion:no-preference){.lo-project,.lo-quick-actions button{transition:transform .16s ease}.lo-project:active,.lo-quick-actions button:active{transform:scale(.99)}}
  `;
  document.head.appendChild(style);

  document.addEventListener('click', event => {
    const project = event.target.closest('[data-lo-open-study]');
    if (project) {
      event.preventDefault();
      if (typeof show === 'function') show('Studium');
    }
  });

  if (typeof views !== 'undefined') {
    views.Lernstudio = renderLearningOverviewV6;
    if (typeof activeView !== 'undefined' && activeView === 'Lernstudio' && typeof show === 'function') show('Lernstudio', {replace:true});
  }
})();
