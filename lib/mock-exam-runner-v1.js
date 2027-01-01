/* Mindlessly mock exam runner. Answers and attempts are stored with the learning project. */
(function () {
  'use strict';
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const weightsFor = question => {
    const rubric = Array.isArray(question.rubric) ? question.rubric : [];
    const raw = rubric.map(item => {
      const text = String(item);
      const match = text.match(/\((\d+(?:\.\d+)?)\)|^(\d+(?:\.\d+)?)(?:\s+points?)?/i);
      return match ? Number(match[1] || match[2]) : null;
    });
    const target = Math.max(0, Number(question.points) || 0);
    const sum = raw.reduce((total, value) => total + (Number.isFinite(value) ? value : 0), 0);
    if (!rubric.length) return [];
    if (raw.some(value => value == null) || !sum) return rubric.map(() => target / rubric.length);
    return raw.map(value => value * target / sum);
  };
  const evaluate = (exam, ratings) => {
    let earned = 0, assessed = 0, possible = 0;
    (exam.questions || []).forEach((question, qi) => {
      const weights = weightsFor(question);
      weights.forEach((weight, ci) => {
        possible += weight;
        const rating = ratings && ratings[qi] ? ratings[qi][ci] : undefined;
        if (rating === '0' || rating === '0.5' || rating === '1' || rating === 0 || rating === 0.5 || rating === 1) {
          assessed += weight;
          earned += weight * Number(rating);
        }
      });
    });
    return {earned, assessed, possible, complete: possible > 0 && Math.abs(assessed - possible) < 0.001, percent: assessed ? Math.round(earned / assessed * 100) : 0};
  };
  window.MindlesslyMockExam = {weightsFor, evaluate};

  const style = document.createElement('style');
  style.textContent = `
    .me-dialog{width:min(900px,calc(100% - 24px));max-width:none;max-height:92dvh;padding:0;border:1px solid var(--line);border-radius:24px;background:var(--bg);color:var(--fg);box-shadow:0 24px 90px rgba(0,0,0,.32)}
    .me-dialog::backdrop{background:rgba(20,19,25,.62);backdrop-filter:blur(5px)}
    .me-shell{display:flex;flex-direction:column;max-height:92dvh}
    .me-head{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 19px;background:var(--surface);border-bottom:1px solid var(--line)}
    .me-head h2{font-size:1.12rem;margin:0}.me-head p{font-size:.76rem;color:var(--mute);margin:3px 0 0}
    .me-timer{font-variant-numeric:tabular-nums;font-weight:800;font-size:1rem;white-space:nowrap}.me-timer.is-low{color:var(--coral)}
    .me-close{border:1px solid var(--line);background:transparent;color:var(--fg);border-radius:50%;width:36px;height:36px;font-size:1.2rem}
    .me-body{overflow:auto;padding:17px;overscroll-behavior:contain}
    .me-intro{padding:14px 16px;border-radius:16px;background:var(--lavender);color:#24232d;font-size:.84rem;line-height:1.5;margin-bottom:15px}
    .me-question{padding:17px;margin:0 0 12px;border:1px solid var(--line);border-radius:18px;background:var(--surface)}
    .me-qmeta{display:flex;justify-content:space-between;gap:10px;font-size:.7rem;color:var(--mute);font-weight:750;letter-spacing:.04em;text-transform:uppercase}
    .me-question h3{font-size:1rem;line-height:1.45;margin:10px 0 12px}
    .me-question textarea{width:100%;min-height:110px;resize:vertical;margin:0;padding:12px;border:1px solid var(--line);border-radius:13px;background:var(--bg);color:var(--fg);font:inherit;font-size:.9rem;line-height:1.5}
    .me-question textarea:disabled{opacity:.78}
    .me-save-state{font-size:.7rem;color:var(--mute);margin-top:5px}
    .me-footer{position:sticky;bottom:0;padding:13px 17px calc(13px + env(safe-area-inset-bottom));background:var(--surface);border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px}
    .me-footer button{margin:0;border-radius:999px;min-height:42px;padding:9px 16px}
    .me-submit{background:var(--ink);color:var(--bg);border:0}.me-secondary{background:transparent;color:var(--fg);border:1px solid var(--line)}
    .me-result{padding:16px;border-radius:17px;background:var(--surface);border:1px solid var(--line);margin:0 0 14px}
    .me-result strong{font:2rem/1.1 "Young Serif",Georgia,serif;display:block;margin-bottom:4px}
    .me-answer{padding:12px 0;border-top:1px solid var(--line);margin-top:13px}
    .me-answer h4{margin:0 0 7px;font-size:.85rem}.me-answer p{font-size:.84rem;line-height:1.5;margin:0;color:var(--fg)}
    .me-rubric{display:grid;gap:8px;margin-top:12px}
    .me-rubric-row{display:grid;grid-template-columns:1fr minmax(120px,170px);gap:10px;align-items:center;font-size:.78rem}
    .me-rubric-row select{margin:0;min-height:38px;padding:6px 9px;border-radius:10px}
    .me-missing{font-size:.72rem;color:var(--mute);margin-top:6px}
    @media(max-width:620px){.me-dialog{width:calc(100% - 12px);max-height:95dvh;border-radius:19px}.me-shell{max-height:95dvh}.me-head{padding:13px}.me-body{padding:11px}.me-question{padding:14px}.me-footer{padding:11px 12px calc(11px + env(safe-area-inset-bottom))}.me-rubric-row{grid-template-columns:1fr}.me-rubric-row select{width:100%}}
  `;
  document.head.appendChild(style);

  let active = null, timer = null;
  const getProject = id => (Y.projects || []).find(project => String(project.id) === String(id));
  const attemptsFor = (project, examId) => {
    const set = project.learningSet;
    set.mockExamAttempts = set.mockExamAttempts && typeof set.mockExamAttempts === 'object' ? set.mockExamAttempts : {};
    set.mockExamAttempts[examId] = Array.isArray(set.mockExamAttempts[examId]) ? set.mockExamAttempts[examId] : [];
    return set.mockExamAttempts[examId];
  };
  const persist = () => { if (typeof save === 'function') save(); };
  const dialog = () => {
    let node = document.getElementById('mindlessly-mock-exam');
    if (!node) {
      node = document.createElement('dialog');
      node.id = 'mindlessly-mock-exam';
      node.className = 'me-dialog';
      node.addEventListener('close', () => { if (timer) clearInterval(timer); timer = null; active = null; if (typeof show === 'function') show('Studium'); });
      document.body.appendChild(node);
    }
    return node;
  };
  const remaining = attempt => Math.max(0, Number(attempt.expiresAt || 0) - Date.now());
  const formatTime = ms => {
    const seconds = Math.ceil(ms / 1000);
    return String(Math.floor(seconds / 60)).padStart(2,'0') + ':' + String(seconds % 60).padStart(2,'0');
  };
  const render = () => {
    if (!active) return;
    const {project, exam, attempt} = active;
    const node = dialog();
    const submitted = Boolean(attempt.submittedAt);
    const left = remaining(attempt);
    const evaluation = evaluate(exam, attempt.ratings || {});
    const answered = (exam.questions || []).filter((q,index) => String(attempt.answers[index] || '').trim()).length;
    const questions = (exam.questions || []).map((question,index) => {
      const answer = attempt.answers[index] || '';
      const weights = weightsFor(question);
      const rubric = (question.rubric || []).map((criterion,ci) => {
        const rating = attempt.ratings && attempt.ratings[index] ? attempt.ratings[index][ci] : '';
        return '<label class="me-rubric-row"><span>' + esc(criterion) + ' <small>(' + (weights[ci] || 0).toFixed(1).replace('.',',') + ' pts)</small></span><select data-me-rating data-q="' + index + '" data-c="' + ci + '" ' + (!submitted ? 'disabled' : '') + '><option value="">Not assessed</option><option value="0" ' + (rating==='0'?'selected':'') + '>Not met · 0%</option><option value="0.5" ' + (rating==='0.5'?'selected':'') + '>Partly met · 50%</option><option value="1" ' + (rating==='1'?'selected':'') + '>Met · 100%</option></select></label>';
      }).join('');
      return '<article class="me-question"><div class="me-qmeta"><span>Question ' + (index+1) + ' · ' + esc(question.type) + '</span><span>' + esc(question.points) + ' points · ' + esc(question.timeMinutes) + ' min</span></div><h3>' + esc(question.prompt) + '</h3><textarea data-me-answer data-q="' + index + '" placeholder="Write your answer here..." ' + (submitted?'disabled':'') + '>' + esc(answer) + '</textarea>' +
        (!submitted ? '<div class="me-save-state">Your answer is saved automatically on this device.</div>' :
          '<section class="me-answer"><h4>Model answer</h4><p>' + esc(question.answer || 'No model answer supplied.') + '</p><h4 style="margin-top:13px">Assessment criteria</h4><div class="me-rubric">' + rubric + '</div></section>') + '</article>';
    }).join('');
    const scoreText = evaluation.complete
      ? '<div class="me-result"><strong>' + evaluation.earned.toFixed(1).replace('.',',') + ' / ' + evaluation.possible.toFixed(1).replace('.',',') + ' points</strong><span>Self-assessed result · ' + evaluation.percent + '% of available points</span></div>'
      : submitted ? '<div class="me-result"><strong>' + evaluation.earned.toFixed(1).replace('.',',') + ' points assessed</strong><span>Rate each criterion below to complete your self-assessment.</span><p class="me-missing">' + (evaluation.possible-evaluation.assessed).toFixed(1).replace('.',',') + ' points are not assessed yet.</p></div>' : '';
    node.innerHTML = '<div class="me-shell"><header class="me-head"><div><h2>' + esc(exam.title) + '</h2><p>' + (submitted?'Submitted · self-assessment':'90-minute written exam · ' + answered + '/' + exam.questions.length + ' answers saved') + '</p></div><div style="display:flex;align-items:center;gap:10px"><span class="me-timer ' + (left < 300000?'is-low':'') + '" data-me-clock>' + (submitted?'Finished':formatTime(left)) + '</span><button type="button" class="me-close" data-me-close aria-label="Close">×</button></div></header><main class="me-body">' +
      (!submitted ? '<div class="me-intro">' + esc(exam.instructions || 'Answer every question in your own words. Your answers are saved automatically. Model answers remain hidden until submission.') + ' The timer continues while the exam is closed.</div>' : scoreText + '<div class="me-intro">Compare your response with the model answer. Rate each criterion honestly: fully met, partly met or not met. The score is a transparent self-assessment, not an AI or instructor grade.</div>') +
      questions + '</main><footer class="me-footer"><span style="font-size:.72rem;color:var(--mute)">' + (submitted?'Your result is saved.':'Answers saved automatically') + '</span>' +
      (submitted ? '<button type="button" class="me-secondary" data-me-close>Close</button>' : '<button type="button" class="me-submit" data-me-submit>Submit exam</button>') + '</footer></div>';
    node.querySelectorAll('[data-me-answer]').forEach(field => field.addEventListener('input', () => {
      attempt.answers[field.dataset.q] = field.value;
      persist();
      const status = node.querySelector('.me-head p');
      if (status) status.textContent = '90-minute written exam · ' + (exam.questions || []).filter((q,index) => String(attempt.answers[index] || '').trim()).length + '/' + exam.questions.length + ' answers saved';
    }));
    node.querySelectorAll('[data-me-rating]').forEach(field => field.addEventListener('change', () => {
      const qi = Number(field.dataset.q), ci = Number(field.dataset.c);
      attempt.ratings = attempt.ratings && typeof attempt.ratings === 'object' ? attempt.ratings : {};
      attempt.ratings[qi] = attempt.ratings[qi] && typeof attempt.ratings[qi] === 'object' ? attempt.ratings[qi] : {};
      attempt.ratings[qi][ci] = field.value;
      persist();
      const scrollTop = node.querySelector('.me-body')?.scrollTop || 0;
      render();
      node.querySelector('.me-body').scrollTop = scrollTop;
    }));
    node.querySelectorAll('[data-me-close]').forEach(button => button.addEventListener('click', () => node.close()));
    const submit = node.querySelector('[data-me-submit]');
    if (submit) submit.addEventListener('click', () => {
      const blank = (exam.questions || []).length - answered;
      if (!window.confirm('Submit this exam now? ' + blank + ' question(s) are unanswered. You cannot edit answers after submission.')) return;
      attempt.submittedAt = new Date().toISOString();
      attempt.ratings = attempt.ratings || {};
      persist();
      render();
    });
    if (!node.open) node.showModal();
  };
  const openExam = (projectId, examId) => {
    const project = getProject(projectId);
    const prep = project && project.learningSet && project.learningSet.examPrep;
    const exam = prep && (prep.exams || []).find(item => String(item.id) === String(examId));
    if (!project || !exam) return;
    const attempts = attemptsFor(project, examId);
    let attempt = attempts.slice().reverse().find(item => !item.submittedAt);
    if (attempt && remaining(attempt) <= 0) attempt.submittedAt = new Date().toISOString();
    if (!attempt || attempt.submittedAt) {
      attempt = {id:'mock-' + Date.now(), startedAt:new Date().toISOString(), expiresAt:Date.now() + Number(exam.durationMinutes || 90) * 60000, answers:{}, ratings:{}};
      attempts.push(attempt);
    }
    active = {project, exam, attempt};
    persist();
    render();
    if (timer) clearInterval(timer);
    timer = setInterval(() => {
      if (!active || active.attempt.submittedAt) { clearInterval(timer); timer = null; return; }
      const left = remaining(active.attempt);
      const clock = dialog().querySelector('[data-me-clock]');
      if (clock) { clock.textContent = formatTime(left); clock.classList.toggle('is-low', left < 300000); }
      if (left <= 0) {
        active.attempt.submittedAt = new Date().toISOString();
        persist();
        render();
        clearInterval(timer); timer = null;
      }
    },1000);
  };

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-mock-exam]');
    if (button) { event.preventDefault(); openExam(button.dataset.project,button.dataset.mockExam); }
  });
})();