/* Mindlessly learning-process redesign: presentation layer only; existing learning logic and records remain unchanged. */
(function () {
  'use strict';
  const css = document.createElement('style');
  css.textContent = `
  .ls-process{max-width:900px;margin:0 auto;padding:4px 0 48px}
  .ls-process-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin:4px 0 18px}
  .ls-process-back{margin:0 0 14px;padding:7px 0;border:0;background:transparent;color:var(--mute);font-size:.82rem}
  .ls-process-title{font:clamp(2rem,7vw,2.8rem)/1.05 "Young Serif",Georgia,serif;letter-spacing:-.04em;margin:3px 0 5px}
  .ls-process-sub{color:var(--mute);font-size:.82rem;margin:0}
  .ls-process-hero{padding:20px;border-radius:23px;background:var(--lavender);color:#292633;margin:0 0 17px}
  .ls-process-hero-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
  .ls-process-hero h2{font:1.55rem/1.1 "Young Serif",Georgia,serif;color:#292633;margin:6px 0}
  .ls-process-hero small{color:#292633;opacity:.7}
  .ls-process-percent{font:2rem/1 "Young Serif",Georgia,serif;white-space:nowrap}
  .ls-process-track{height:8px;background:rgba(41,38,51,.14);border-radius:20px;overflow:hidden;margin:15px 0 7px}
  .ls-process-track i{height:100%;display:block;background:#292633;border-radius:20px}
  .ls-process-stats{display:flex;gap:14px;flex-wrap:wrap;font-size:.73rem;color:#292633;opacity:.72}
  .ls-process-kicker{display:block;font-size:.64rem;letter-spacing:.11em;font-weight:800;color:var(--mute)}
  .ls-process-section{margin:23px 0}
  .ls-process-section-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:0 2px 10px}
  .ls-process-section-head h3{font-size:1.08rem;margin:0}
  .ls-process-section-head small{font-size:.72rem;color:var(--mute)}
  .ls-process-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .ls-process-mode{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-height:112px;padding:14px;border:0;border-radius:18px;text-align:left;color:#292633;margin:0}
  .ls-process-mode strong{font:1.2rem/1.1 "Young Serif",Georgia,serif}
  .ls-process-mode span{font-size:.72rem;opacity:.72;margin-top:8px}
  .ls-process-mode b{align-self:flex-end;font-size:1.1rem}
  .ls-process-mode:nth-child(1){background:#D8D0F3}.ls-process-mode:nth-child(2){background:#CDE5B8}
  .ls-process-mode:nth-child(3){background:#C8E4EE}.ls-process-mode:nth-child(4){background:#F5C9C4}
  .ls-process-topics{display:grid;gap:8px}
  .ls-process-topic{padding:13px 14px;border-radius:15px;background:var(--surface);border:1px solid var(--line)}
  .ls-process-topic-top{display:flex;justify-content:space-between;gap:10px;font-size:.82rem}
  .ls-process-topic-top small{color:var(--mute);font-size:.7rem;white-space:nowrap}
  .ls-process-topic .ls-process-track{height:5px;margin:9px 0 0;background:var(--line)}
  .ls-process-topic .ls-process-track i{background:var(--coral)}
  .ls-process-fold{border:1px solid var(--line);border-radius:17px;background:var(--surface);margin:9px 0;overflow:hidden}
  .ls-process-fold>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;margin:0;font-size:.86rem;font-weight:700}
  .ls-process-fold>summary::-webkit-details-marker{display:none}
  .ls-process-fold>summary:after{content:"＋";color:var(--mute);font-size:1.1rem}
  .ls-process-fold[open]>summary:after{content:"−"}
  .ls-process-fold-body{padding:0 15px 15px}
  .ls-process-content{padding:12px 0;border-top:1px solid var(--line)}
  .ls-process-content:first-child{border-top:0}
  .ls-process-content h4{font-size:.9rem;margin:0 0 5px}
  .ls-process-content p,.ls-process-content li{font-size:.82rem;line-height:1.5;color:var(--mute)}
  .ls-process-content p{margin:0 0 7px}
  .ls-process-question{border-top:1px solid var(--line);padding:11px 0}
  .ls-process-question summary{font-size:.82rem;font-weight:650;line-height:1.4;margin:0}
  .ls-process-question small{font-size:.7rem;margin:5px 0;color:var(--mute)}
  .ls-process-question textarea{min-height:72px;margin:7px 0;font-size:.82rem}
  .ls-process-question button{font-size:.75rem;min-height:36px;padding:6px 11px;margin:3px 5px 0 0}
  .ls-process-upload{display:block;padding:15px;border:1px dashed var(--line);border-radius:16px;background:var(--surface);font-size:.82rem}
  .ls-process-upload input{margin:10px 0 0}
  .ls-process-delete{margin-top:20px}
  .ls-process-delete button{background:transparent;color:var(--mute);border:1px solid var(--line);font-size:.75rem}
  .ls-process-session{max-width:720px;margin:0 auto;padding:8px 0 40px}
  .ls-process-session>button{border-radius:999px;margin:0 5px 10px 0}
  .ls-process-session>small{display:block;margin:10px 0 16px;font-size:.78rem}
  .ls-process-session>h2{font:clamp(1.7rem,6vw,2.4rem)/1.15 "Young Serif",Georgia,serif;margin:18px 0}
  .ls-process-session .lead{font-size:1.15rem;line-height:1.5}
  .ls-process-session textarea{min-height:120px;background:var(--surface)}
  .ls-process-session button[data-u="pick"]{display:block;width:100%;text-align:left;margin:8px 0;padding:14px;border-radius:15px;background:var(--surface);border:1px solid var(--line)}
  .ls-process-session button[data-u="g"]{width:calc(50% - 8px);min-height:52px;margin:5px 3px;padding:9px;border-radius:15px;background:var(--surface)}
  .ls-process-session button[data-u="show"],.ls-process-session button[data-u="next"]{width:100%;margin:12px 0;background:var(--ink);color:var(--bg);border:0}
  .ls-process-session button[data-u="end"]{background:transparent;border:0;color:var(--mute);padding-left:0}
  .ls-process-session .fb{font-weight:700;margin:12px 0}
  @media(max-width:620px){
    .ls-process{padding-top:0}.ls-process-hero{padding:16px;border-radius:19px}
    .ls-process-mode{min-height:105px;padding:12px;border-radius:16px}
    .ls-process-section{margin:20px 0}
    .ls-process-session{padding-top:0}
  }`;
  css.textContent += "\n  .ls-flash-session{max-width:680px;padding:4px 0 42px}\n  .ls-flash-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}\n  .ls-flash-top button{border:0;background:transparent;color:var(--mute);padding:7px 0;font-size:.8rem}\n  .ls-flash-top span{font-size:.64rem;letter-spacing:.13em;font-weight:800;color:var(--mute)}\n  .ls-flash-top strong{font-size:.78rem;font-variant-numeric:tabular-nums}\n  .ls-flash-progress{height:5px;border-radius:20px;background:var(--line);overflow:hidden}\n  .ls-flash-progress i{height:100%;display:block;background:var(--coral);border-radius:20px;transition:width .2s ease}\n  .ls-flash-context{display:flex;justify-content:space-between;gap:8px;margin:20px 2px 10px;color:var(--mute);font-size:.72rem}\n  .ls-flash-card{min-height:clamp(290px,52vh,440px);padding:clamp(22px,6vw,38px);border-radius:25px;background:var(--lavender);color:#292633;display:flex;flex-direction:column;justify-content:center;box-shadow:0 12px 30px rgba(30,20,50,.08)}\n  .ls-flash-card .ls-process-kicker{color:#51476E}\n  .ls-flash-question{font:clamp(1.6rem,6vw,2.25rem)/1.22 \"Young Serif\",Georgia,serif;letter-spacing:-.025em;margin:28px 0}\n  .ls-flash-hint{font-size:.76rem;color:#51476E;opacity:.8;margin-top:auto}\n  .ls-flash-answer{margin:22px 0 0}\n  .ls-flash-answer-text{font-size:clamp(1.15rem,4vw,1.5rem);line-height:1.45;font-weight:600;white-space:pre-wrap}\n  .ls-flash-answer p{font-size:.9rem;line-height:1.5;color:#51476E}\n  .ls-flash-answer small{display:block;font-size:.68rem;color:#51476E;margin-top:18px}\n  .ls-flash-reveal{width:100%;min-height:56px;margin:14px 0 0!important;border:0;border-radius:16px;background:var(--ink);color:var(--bg);font-size:.95rem;font-weight:750}\n  .ls-flash-rate{margin-top:22px}\n  .ls-flash-rate h3{font-size:1rem;margin:0 0 10px}\n  .ls-flash-ratings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n  .ls-flash-ratings button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:13px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--ink);min-height:70px}\n  .ls-flash-ratings button:nth-child(1){border-color:#E4A5A0;background:#F7E3E1}\n  .ls-flash-ratings button:nth-child(2){border-color:#E9C58A;background:#F8EDD8}\n  .ls-flash-ratings button:nth-child(3){border-color:#B9D99E;background:#EAF3E2}\n  .ls-flash-ratings button:nth-child(4){border-color:#A9D4E1;background:#E3F1F5}\n  .ls-flash-ratings strong{font-size:.83rem}\n  .ls-flash-ratings small{font-size:.67rem;opacity:.72}\n  @media(max-width:620px){.ls-flash-card{min-height:48vh;border-radius:22px}.ls-flash-ratings button{padding:11px}}\n";
  css.textContent += "\n  .ls-quiz-session{max-width:680px}\n  .ls-quiz-question{padding:24px 22px;margin:18px 0 12px;border-radius:22px;background:#CDE5B8;color:#292633;min-height:180px;display:flex;flex-direction:column;justify-content:center}\n  .ls-quiz-question .ls-process-kicker{color:#40543A}\n  .ls-quiz-question h2{font:clamp(1.45rem,5.5vw,2rem)/1.25 \"Young Serif\",Georgia,serif;color:#292633;margin:20px 0 0}\n  .ls-quiz-options{display:grid;gap:9px}\n  .ls-quiz-option{display:flex;align-items:center;gap:12px;padding:15px;border:1px solid var(--line);border-radius:15px;background:var(--surface);min-height:62px}\n  .ls-quiz-option>span{display:grid;place-items:center;flex:0 0 25px;height:25px;border:1px solid var(--line);border-radius:50%;font-weight:800}\n  .ls-quiz-option strong{font-size:.87rem;line-height:1.4}\n  .ls-quiz-option.is-correct{background:#EAF3E2;border-color:#A9C995;color:#263B23}\n  .ls-quiz-option.is-correct>span{background:#CDE5B8;border-color:#8CB477}\n  .ls-quiz-option.is-wrong{background:#F7E3E1;border-color:#E4A5A0;color:#633B38}\n  .ls-quiz-option.is-muted{opacity:.52}\n  .ls-quiz-hint{font-size:.8rem;color:var(--mute);text-align:center;margin:20px 0}\n  .ls-quiz-feedback{padding:15px;margin-top:12px;border-radius:15px;background:var(--surface);border:1px solid var(--line)}\n  .ls-quiz-feedback.correct{background:#EAF3E2;border-color:#A9C995}\n  .ls-quiz-feedback strong{font-size:.9rem}\n  .ls-quiz-feedback p{font-size:.85rem;line-height:1.5;margin:8px 0}\n  .ls-quiz-feedback small{font-size:.7rem;color:var(--mute)}\n  .ls-quiz-session .ls-flash-reveal{margin-top:14px!important}\n";
  css.textContent += "\n  .ls-summary-panel{margin:20px 0;padding:17px;border-radius:19px;background:#F5C9C4;color:#352B2A}\n  .ls-summary-panel h3{font:1.35rem/1.1 \"Young Serif\",Georgia,serif;margin:4px 0 5px;color:#352B2A}\n  .ls-summary-panel>p{font-size:.76rem;line-height:1.45;color:#5D4542;margin:0 0 12px}\n  .ls-summary-action{width:100%;padding:12px 14px;border:0;border-radius:13px;background:#352B2A;color:white;font-size:.82rem;font-weight:700}\n  .ls-summary-action:disabled{opacity:.55}\n  .ls-summary-list{display:grid;gap:8px;margin-top:12px}\n  .ls-summary-item{border-radius:14px;background:rgba(255,255,255,.62);overflow:hidden}\n  .ls-summary-item summary{padding:12px 13px;font-size:.82rem;font-weight:750;list-style:none;display:flex;justify-content:space-between;gap:8px}\n  .ls-summary-item summary::-webkit-details-marker{display:none}\n  .ls-summary-item summary:after{content:\"＋\"}\n  .ls-summary-item[open] summary:after{content:\"−\"}\n  .ls-summary-body{padding:0 13px 14px;font-size:.82rem;line-height:1.55;color:#403735;white-space:pre-wrap}\n  .ls-summary-body strong{font-weight:800}\n  .ls-summary-meta{font-size:.67rem;color:#765E5A;margin-top:10px}\n";
  css.textContent += '\n.ls-summary-toc{display:flex;gap:7px;overflow-x:auto;padding:2px 0 12px;scrollbar-width:none}.ls-summary-toc a{flex:0 0 auto;text-decoration:none;padding:7px 10px;border-radius:999px;background:rgba(255,255,255,.62);color:#493936;font-size:.7rem;font-weight:700}\n';
  document.head.appendChild(css);

  const previousStudyView = views.Studium;


  function quizSession() {
    const card = R.list[R.i];
    if (!card) return '<div class="ls-process-session">' + previousStudyView() + '</div>';
    const total=R.list.length, current=R.i+1;
    const percent=Math.round((current-1)/Math.max(1,total)*100);
    const multiple=card.opts?.length>1;
    if(multiple) R.o??=mix(card.opts.map((value,index)=>[value,index===0]));
    const options=multiple?R.o.map(([value,correct],index)=>{
      const selected=R.selected===index;
      const cls=R.show?(correct?'is-correct':selected?'is-wrong':'is-muted'):'';
      return '<div class="ls-quiz-option '+cls+'"><span>'+(R.show?(correct?'✓':selected?'×':''):'')+'</span><strong>'+esc(value)+'</strong></div>';
    }).join(''):'';
    return '<div class="ls-process-session ls-quiz-session">'+
      '<div class="ls-flash-top"><button type="button" data-u="end">← Beenden</button><span>QUIZ</span><strong>'+current+' / '+total+'</strong></div>'+
      '<div class="ls-flash-progress"><i style="width:'+percent+'%"></i></div>'+
      '<div class="ls-flash-context"><span>'+esc(card.ch||'Wissenscheck')+'</span><span>'+R.log.filter(x=>x[1]).length+' richtig</span></div>'+
      '<article class="ls-quiz-question"><span class="ls-process-kicker">FRAGE '+current+'</span><h2>'+esc(card.q)+'</h2></article>'+
      (multiple?'<section class="ls-quiz-options">'+options+'</section>':
        (R.show?'<article class="ls-quiz-feedback"><strong>Musterlösung</strong><p>'+esc(card.a)+'</p></article>':'<p class="ls-quiz-hint">Überlege dir zuerst deine Antwort.</p>'))+
      (R.show?'<article class="ls-quiz-feedback '+(R.fb==='Richtig.'?'correct':'')+'"><strong>'+(R.fb||'Auswertung')+'</strong>'+
        (card.why?'<p>'+esc(card.why)+'</p>':'')+'<small>'+esc(card.src||'')+'</small></article>'+
        '<button type="button" class="ls-flash-reveal" data-u="next">Nächste Frage →</button>':
        (multiple?'':'<button type="button" class="ls-flash-reveal" data-u="show">Antwort aufdecken</button>'))+
      '</div>';
  }

  function flashcardSession() {
    const card = R.list[R.i];
    if (!card) return '<div class="ls-process-session">' + previousStudyView() + '</div>';
    const total = R.list.length;
    const current = R.i + 1;
    const percent = Math.round((current - 1) / Math.max(1, total) * 100);
    const ratings = [
      ['0','Nicht gewusst','Wird bald erneut gezeigt'],
      ['1','Schwer','Noch unsicher'],
      ['2','Gut','Schon gewusst'],
      ['3','Sehr leicht','Sicher beantwortet']
    ];
    return '<div class="ls-process-session ls-flash-session">' +
      '<div class="ls-flash-top"><button type="button" data-u="end">← Beenden</button><span>KARTEIKARTEN</span><strong>' + current + ' / ' + total + '</strong></div>' +
      '<div class="ls-flash-progress"><i style="width:' + percent + '%"></i></div>' +
      '<div class="ls-flash-context"><span>' + esc(card.ch || 'Lernkarte') + '</span><span>' + (R.log.filter(x=>x[1]).length) + ' richtig</span></div>' +
      '<article class="ls-flash-card ' + (R.show ? 'is-revealed' : '') + '">' +
      '<span class="ls-process-kicker">' + (R.show ? 'ANTWORT' : 'FRAGE') + '</span>' +
      (R.show ? '<div class="ls-flash-answer">' + (card.img ? pic(card.img) : '') + '<div class="ls-flash-answer-text">' + esc(card.a) + '</div>' +
        (card.why ? '<p>' + esc(card.why) + '</p>' : '') +
        '<small>' + esc(card.src || '') + (card.quote ? ' · ' + esc(card.quote) : '') + '</small></div>' :
        '<div class="ls-flash-question">' + esc(card.q) + '</div><span class="ls-flash-hint">Überlege kurz, bevor du die Antwort aufdeckst.</span>') +
      '</article>' +
      (R.show ? '<section class="ls-flash-rate"><h3>Wie gut konntest du die Antwort?</h3><div class="ls-flash-ratings">' +
        ratings.map(([value,label,help])=>'<button type="button" data-u="g" data-v="' + value + '"><strong>' + label + '</strong><small>' + help + '</small></button>').join('') +
      '</div></section>' :
        '<button type="button" class="ls-flash-reveal" data-u="show">Antwort aufdecken</button>') +
      '</div>';
  }

  function topicSources(project) {
    const cards = cardsOf(project.id).filter(card => card.ok);
    const content = project.learningSet && Array.isArray(project.learningSet.content) ? project.learningSet.content : [];
    const topics = [];
    const add = value => {
      const name = String(value || '').trim();
      if (name && !topics.some(topic => topic.toLocaleLowerCase() === name.toLocaleLowerCase())) topics.push(name);
    };
    content.forEach(item => {
      add(item.title);
      (item.sections || []).forEach(section => add(section.heading));
    });
    cards.forEach(card => add(card.ch || 'Allgemein'));
    return topics.map(topic => {
      const topicCards = cards.filter(card => (card.ch || 'Allgemein').toLocaleLowerCase() === topic.toLocaleLowerCase());
      const units = content.filter(item =>
        String(item.title || '').toLocaleLowerCase() === topic.toLocaleLowerCase() ||
        (item.sections || []).some(section => String(section.heading || '').toLocaleLowerCase() === topic.toLocaleLowerCase())
      );
      return {topic, cards: topicCards, units};
    });
  }

  function projectView(project) {
    const cards = cardsOf(project.id);
    const approved = cards.filter(card => card.ok);
    const drafts = Y.cards.filter(card => card.p === project.id && !card.ok);
    const due = approved.filter(isDue).length;
    const secure = approved.filter(card => status(card) >= 4).length;
    const progress = approved.length ? Math.round(secure / approved.length * 100) : 0;
    const topicData = topicSources(project);
    const topics = topicData.map(item => item.topic);

    const summaries = project.topicSummaries && typeof project.topicSummaries === 'object' ? project.topicSummaries : {};
    const summaryCount = topics.filter(topic => summaries[topic] && summaries[topic].text).length;
    const readySummaries = topicData.filter(item => summaries[item.topic] && summaries[item.topic].text);
    const summaryMarkup = '<section class="ls-summary-panel" id="ls-exam-script"><span class="ls-process-kicker">KLAUSURVORBEREITUNG</span><h3>Dein Klausurskript</h3><p>Alle Themen als Kapitel mit einer Inhaltsübersicht. Öffne ein Kapitel, um die Zusammenfassung zu lesen.</p><button type="button" class="ls-summary-action" data-summary-generate="' + esc(project.id) + '">' + (summaryCount ? 'Alle Zusammenfassungen aktualisieren' : 'Zusammenfassungen für alle Themen erstellen') + '</button>' +
      (readySummaries.length ? '<nav class="ls-summary-toc" aria-label="Inhaltsübersicht">' + readySummaries.map((item,index) => '<a href="#ls-summary-' + index + '">' + (index + 1) + '. ' + esc(item.topic) + '</a>').join('') + '</nav>' : '') +
      readySummaries.map((item,index) => '<details class="ls-summary-item" id="ls-summary-' + index + '"><summary><span>' + (index + 1) + '. ' + esc(item.topic) + '</span><small>' + (summaries[item.topic].updatedAt ? ' · aktualisiert' : '') + '</small></summary><div class="ls-summary-body">' + esc(summaries[item.topic].text) + '<div class="ls-summary-meta">' + (summaries[item.topic].cardCount || 0) + ' Lernkarten · ' + (summaries[item.topic].contentCount || 0) + ' Lerneinheiten als Grundlage</div></div></details>').join('') +
      '</section>';

    const topicMarkup = topics.map(topic => {
      const group = approved.filter(card => (card.ch || 'Allgemein') === topic);
      const known = group.filter(card => status(card) >= 4).length;
      const pct = group.length ? Math.round(known / group.length * 100) : 0;
      return '<div class="ls-process-topic"><div class="ls-process-topic-top"><strong>' + esc(topic) + '</strong><small>' + known + ' / ' + group.length + ' sicher</small></div><div class="ls-process-track"><i style="width:' + pct + '%"></i></div></div>';
    }).join('');
    const modes = [
      ['cards','Karteikarten','Aktiv erinnern und bewerten'],
      ['quiz','Quiz','Wissen mit Auswahlfragen testen'],
      ['weak','Schwächen','Unsichere Inhalte gezielt üben'],
      ['exam','Prüfung','Eine Prüfungssimulation starten']
    ];
    const modeMarkup = modes.map(([mode,title,desc]) => '<button type="button" class="ls-process-mode" data-u="mode" data-v="' + mode + '"' + (!approved.length ? ' disabled' : '') + '><strong>' + title + '</strong><span>' + desc + '</span><b>→</b></button>').join('');
    const content = project.learningSet && Array.isArray(project.learningSet.content) ? project.learningSet.content : [];
    const contentMarkup = content.map(item => '<article class="ls-process-content"><h4>' + esc(item.title || 'Lerneinheit') + '</h4>' +
      (item.summary ? '<p>' + esc(item.summary) + '</p>' : '') +
      (item.sections || []).map(section => '<h4>' + esc(section.heading || '') + '</h4><p>' + esc(section.body || '') + '</p>' +
        ((section.keyPoints || []).length ? '<ul>' + section.keyPoints.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul>' : '')).join('') +
      ((item.takeaways || []).length ? '<p><strong>Merke:</strong> ' + item.takeaways.map(esc).join(' · ') + '</p>' : '') + '</article>').join('');
    const exams = project.learningSet && Array.isArray(project.learningSet.exams) ? project.learningSet.exams : [];
    const examMarkup = exams.map(exam => '<article class="ls-process-content"><h4>' + esc(exam.title) + '</h4><p>' +
      (exam.questionIds || []).length + ' Fragen · ' + (Number(exam.durationMinutes) || 0) + ' Minuten · Bestehen ab ' + (Number(exam.passPercent) || 50) + ' %</p>' +
      '<button type="button" data-learning-action="study-exam" data-project="' + esc(project.id) + '" data-exam="' + esc(exam.id) + '">Prüfung starten</button></article>').join('');
    const questionMarkup = cards.map(card => '<details class="ls-process-question"><summary>' + esc(card.q) + '</summary><small>' + esc(card.ch || 'Allgemein') + ' · ' + esc(card.src || '') + '</small>' +
      '<textarea data-e="q" data-id="' + esc(card.id) + '" aria-label="Frage">' + esc(card.q) + '</textarea>' +
      '<textarea data-e="a" data-id="' + esc(card.id) + '" rows="3" aria-label="Antwort">' + esc(card.a) + '</textarea>' +
      '<small>' + esc(card.quote || '') + '</small>' + (card.ok ? '' : btn('ok',card.id,'Zum Lernen freigeben')) +
      btn('del',card.id,'Löschen') + '</details>').join('');
    const draftMarkup = drafts.map(card => '<details class="ls-process-question"><summary>' + esc(card.q) + '</summary><small>Entwurf · ' + esc(card.src || '') + '</small>' +
      '<textarea data-e="q" data-id="' + esc(card.id) + '">' + esc(card.q) + '</textarea><textarea data-e="a" data-id="' + esc(card.id) + '" rows="3">' + esc(card.a) + '</textarea>' +
      btn('ok',card.id,'Zum Lernen freigeben') + btn('del',card.id,'Löschen') + '</details>').join('');
    const date = project.date ? new Date(project.date + 'T00:00:00').toLocaleDateString('de-DE',{day:'2-digit',month:'long',year:'numeric'}) : 'Noch kein Klausurtermin';
    return '<div class="ls-process">' +
      '<button type="button" class="ls-process-back" data-u="home">← Alle Lernprojekte</button>' +
      '<header class="ls-process-head"><div><span class="ls-process-kicker">DEIN LERNPROJEKT</span><h1 class="ls-process-title">' + esc(project.name) + '</h1><p class="ls-process-sub">' + date + '</p></div></header>' +
      '<section class="ls-process-hero"><div class="ls-process-hero-top"><div><span class="ls-process-kicker">DEIN FORTSCHRITT</span><h2>' + secure + ' von ' + approved.length + ' Karten sicher</h2><small>' + due + ' Wiederholungen fällig</small></div><strong class="ls-process-percent">' + progress + '%</strong></div><div class="ls-process-track"><i style="width:' + progress + '%"></i></div><div class="ls-process-stats"><span>' + (approved.length - secure) + ' noch offen</span><span>' + drafts.length + ' Entwürfe zu prüfen</span></div></section>' +
      '<section class="ls-process-section"><div class="ls-process-section-head"><h3>Wie möchtest du lernen?</h3><small>' + approved.length + ' Karten</small></div><div class="ls-process-modes">' + modeMarkup + '</div></section>' +
      (topics.length ? summaryMarkup + '<section class="ls-process-section"><div class="ls-process-section-head"><h3>Deine Themen</h3></div><div class="ls-process-topics">' + topicMarkup + '</div></section>' : '') +
      (contentMarkup ? '<details class="ls-process-fold"><summary>Lerninhalte <small>' + content.length + ' Einheiten</small></summary><div class="ls-process-fold-body">' + contentMarkup + '</div></details>' : '') +
      (exams.length ? '<details class="ls-process-fold"><summary>Prüfungssimulationen <small>' + exams.length + ' vorbereitet</small></summary><div class="ls-process-fold-body">' + examMarkup + '</div></details>' : '') +
      '<details class="ls-process-fold"><summary>Lernkarten verwalten <small>' + approved.length + ' Karten</small></summary><div class="ls-process-fold-body">' + (questionMarkup || '<p class="ls-process-sub">Noch keine freigegebenen Karten.</p>') + '</div></details>' +
      (drafts.length ? '<details class="ls-process-fold" open><summary>Entwürfe prüfen <small>' + drafts.length + '</small></summary><div class="ls-process-fold-body">' + draftMarkup + '</div></details>' : '') +
      '<label class="ls-process-upload">Unterlagen hinzufügen (PDF, DOCX, PPTX, TXT, Fotos)<input type="file" id="up" multiple accept=".pdf,.docx,.pptx,.txt,.md,image/*"></label><p role="status" class="ls-process-sub">' + esc(busy || '') + '</p>' +
      '<div class="ls-process-delete">' + btn('drop',project.id,'Projekt löschen') + '</div></div>';
  }


  let summaryBusy = false;
  document.addEventListener('click', async function(event) {
    const button = event.target.closest('[data-summary-generate]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (summaryBusy) return;
    const projectId = button.dataset.summaryGenerate;
    const project = (Y.projects || []).find(item => String(item.id) === String(projectId));
    if (!project) return;
    const groups = topicSources(project).map(item => item.topic);
    if (!groups.length) return;
    if (!AI || typeof AI.text !== 'function') {
      busy = 'Zusammenfassungen sind gerade nicht verfügbar.';
      draw();
      return;
    }
    summaryBusy = true;
    project.topicSummaries ||= {};
    try {
      for (let index = 0; index < groups.length; index++) {
        const topic = groups[index];
        const source = topicSources(project).find(item => item.topic === topic) || {cards: [], units: []};
        busy = 'Erstelle Zusammenfassung ' + (index + 1) + ' von ' + groups.length + ': ' + topic;
        draw();
        const cardMaterial = source.cards.map((card, i) => (i + 1) + '. Frage: ' + card.q + '\nAntwort: ' + card.a + (card.why ? '\nEinordnung: ' + card.why : '') + (card.quote ? '\nBeleg: ' + card.quote : '')).join('\n\n');
        const contentMaterial = source.units.map(unit => {
          const sections = (unit.sections || []).filter(section => String(unit.title || '').toLocaleLowerCase() === topic.toLocaleLowerCase() || String(section.heading || '').toLocaleLowerCase() === topic.toLocaleLowerCase());
          return 'Lerneinheit: ' + (unit.title || '') + (unit.summary ? '\nÜberblick: ' + unit.summary : '') + sections.map(section => '\n' + (section.heading || '') + '\n' + (section.body || '') + ((section.keyPoints || []).length ? '\nKernpunkte: ' + section.keyPoints.join('; ') : '')).join('') + ((unit.takeaways || []).length ? '\nMerksätze: ' + unit.takeaways.join('; ') : '');
        }).join('\n\n');
        const material = [contentMaterial && 'LERNUNTERLAGEN:\n' + contentMaterial, cardMaterial && 'FREIGEGEBENE LERNKARTEN:\n' + cardMaterial].filter(Boolean).join('\n\n');
        const result = await AI.text('Erstelle eine fachlich präzise, gut lernbare Klausurzusammenfassung auf Deutsch für das Thema "' + topic + '". Nutze ausschließlich das bereitgestellte Material aus Lernunterlagen und freigegebenen Lernkarten. Erfinde keine Fakten und ergänze kein Wissen von außen. Strukturiere als gut lesbares Kapitel mit kurzen Zwischenüberschriften, Definitionen, Modellen, Zusammenhängen und wichtigen Unterscheidungen. Erkläre Zusammenhänge in vollständigen Sätzen, nicht nur als Stichwortliste. Hebe klausurrelevante Kernpunkte klar hervor. Wenn das Material eine Information nicht enthält, lasse sie weg.\n\nMATERIAL:\n' + material);
        project.topicSummaries[topic] = {text: result.text || String(result), cardCount: source.cards.length, contentCount: source.units.length, updatedAt: new Date().toISOString()};
        save();
      }
      busy = 'Alle ' + groups.length + ' Themenzusammenfassungen wurden gespeichert.';
    } catch (error) {
      busy = 'Zusammenfassung konnte nicht vollständig erstellt werden: ' + (error.message || 'Fehler');
    } finally {
      summaryBusy = false;
      save();
      draw();
    }
  }, true);

  views.Studium = function () {
    if (R) return R.mode === 'cards' ? flashcardSession() : R.mode === 'quiz' ? quizSession() : '<div class="ls-process-session">' + previousStudyView() + '</div>';
    if (!P) return previousStudyView();
    const project = (Y.projects || []).find(item => String(item.id) === String(P));
    return project ? projectView(project) : previousStudyView();
  };
})();