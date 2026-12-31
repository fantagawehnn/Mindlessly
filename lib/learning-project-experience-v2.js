/* Mindlessly learning projects v2 — coherent, low-friction learning experience.
   Presentation only: existing learning records, scheduling, assessment and import logic remain the source of truth. */
(function () {
  'use strict';
  const style = document.createElement('style');
  style.id = 'mindlessly-learning-project-experience-v2';
  style.textContent = `
  /* Shared mobile-first canvas */
  .ls-study-hub,.ls-process,.ls-process-session{width:100%;max-width:640px;margin:0 auto;padding:20px 16px 42px;font-family:'Instrument Sans',Arial,sans-serif;color:#172b3a}
  .ls-study-header{margin:0 0 18px!important;align-items:flex-start!important}
  .ls-study-header h1,.ls-process-title{font:400 29px/1.12 'Young Serif',Georgia,serif!important;letter-spacing:0!important;color:inherit}
  .ls-study-header p,.ls-process-sub{font-size:13px!important;line-height:1.45;color:#52616a!important}
  .ls-study-kicker,.ls-process-kicker{font-size:10px!important;letter-spacing:.1em!important;font-weight:700!important;color:#52616a!important}
  .ls-study-next,.ls-process-hero{margin:0 0 14px!important;padding:19px!important;border:0!important;border-radius:22px!important;background:#b8a7f5!important;color:#172b3a!important;box-shadow:none!important}
  .ls-study-next h2,.ls-process-hero h2{font:400 22px/1.18 'Young Serif',Georgia,serif!important;color:#172b3a!important}
  .ls-study-next p,.ls-process-hero small,.ls-process-stats{color:#394452!important;opacity:.82}
  .ls-study-next-date{width:82px!important;min-width:82px!important;min-height:82px!important;background:rgba(255,255,255,.42)!important}
  .ls-study-next-date strong{font:400 31px/1 'Young Serif',Georgia,serif!important}
  .ls-section,.ls-process-section{margin:22px 0!important}
  .ls-section-head h2,.ls-process-section-head h3{font:400 21px/1.2 'Young Serif',Georgia,serif!important;color:inherit}
  .ls-study-projects{display:grid;gap:10px!important}
  .ls-study-project,.ls-process-topic,.ls-process-fold,.ls-coverage,.ls-mastery,.ls-reader-library{border:0!important;border-radius:20px!important;background:#fff!important;box-shadow:none!important}
  .ls-study-project{padding:17px!important}
  .ls-study-project h3{font:400 19px/1.2 'Young Serif',Georgia,serif!important;color:#172b3a!important}
  .ls-study-project p,.ls-study-project small,.ls-study-project-foot{font-size:12px!important;color:#52616a!important}
  .ls-study-project .ls-progress,.ls-process-track{height:6px!important;background:#e8e8e3!important;border-radius:99px!important}
  .ls-study-project .ls-progress i,.ls-process-track i{background:#b8a7f5!important}
  .ls-study-project-actions{gap:7px!important}
  .ls-study-project-actions button,.ls-study-create button,.ls-study-import-link,.ls-assignment-add{min-height:40px!important;padding:8px 13px!important;border:0!important;border-radius:999px!important;background:#172b3a!important;color:#fff!important;font:700 12px/1.2 'Instrument Sans',Arial,sans-serif!important}
  .ls-study-project-actions button:first-child{background:#172b3a!important;color:#fff!important}
  .ls-study-project-actions button:not(:first-child){background:#eef2ee!important;color:#172b3a!important}
  .ls-study-create{margin-top:13px!important}
  .ls-study-create button{width:100%}
  .ls-assignment{border:0!important;border-radius:16px!important;background:#8dc9ed!important;color:#172b3a!important}
  .ls-assignment-copy span,.ls-assignment-copy small{color:#334957!important}
  .ls-study-empty{padding:18px!important;border:0!important;border-radius:20px!important;background:#fff!important;color:#52616a!important}
  .ls-study-empty strong{color:#172b3a!important}
  .ls-import-panel{border:0!important;border-radius:18px!important;background:#fff!important}
  .ls-create-dialog{border:0!important;border-radius:22px!important;box-shadow:none!important}
  .ls-create-dialog::backdrop{background:rgba(15,28,39,.48)!important}
  /* A project becomes a clear sequence: orientation, action, then detail. */
  .ls-process{padding-top:18px!important}
  .ls-process-back{min-height:40px!important;margin:0 0 12px!important;padding:7px 0!important;color:#52616a!important}
  .ls-process-head{margin:0 0 16px!important}
  .ls-process-hero{padding:18px!important}
  .ls-process-percent{font:400 30px/1 'Young Serif',Georgia,serif!important}
  .ls-process-stats{font-size:11px!important}
  .ls-process-section-head{margin:0 2px 11px!important}
  .ls-process-modes{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}
  .ls-process-mode{min-height:116px!important;padding:15px!important;border:0!important;border-radius:18px!important;box-shadow:none!important}
  .ls-process-mode strong{font:400 18px/1.12 'Young Serif',Georgia,serif!important}
  .ls-process-mode span{font-size:11px!important;line-height:1.35}
  .ls-process-mode:nth-child(1){background:#b8a7f5!important}
  .ls-process-mode:nth-child(2){background:#c8e879!important}
  .ls-process-mode:nth-child(3){background:#8dc9ed!important}
  .ls-process-mode:nth-child(4){background:#ff735f!important}
  .ls-process-mode:nth-child(5){background:#f4d77c!important}
  .ls-process-mode:nth-child(6){background:#8dc9ed!important}
  .ls-process-mode:nth-child(7){background:#b8a7f5!important}
  .ls-process-mode:disabled{opacity:.42;cursor:not-allowed;filter:saturate(.55)}
  .ls-process-topic{padding:13px 15px!important;margin:7px 0!important}
  .ls-process-topic-top{font-size:13px!important}
  .ls-process-fold{margin:9px 0!important;overflow:hidden}
  .ls-process-fold>summary{min-height:48px;padding:14px 16px!important;font-size:13px!important}
  .ls-process-fold-body{padding:0 15px 15px!important}
  .ls-process-content{padding:12px 0!important}
  .ls-reader-chapter{min-height:58px!important;padding:12px 0!important}
  .ls-reader-chapter-number{background:#eef2ee!important;color:#172b3a!important}
  .ls-reader-head h1{font:400 27px/1.15 'Young Serif',Georgia,serif!important}
  .ls-reader-section{padding:17px 0!important}
  .ls-reader-section p,.ls-reader-section li{font-size:14px!important;line-height:1.65!important;color:#293d49!important}
  .ls-reader-takeaways{background:#f4d77c!important;color:#172b3a!important;border-radius:18px!important}
  .ls-reader-actions button{min-height:44px!important;border:0!important;border-radius:999px!important;background:#eef2ee!important;color:#172b3a!important}
  .ls-reader-actions button.primary{background:#172b3a!important;color:#fff!important}
  .ls-coverage,.ls-mastery{padding:17px!important;margin:16px 0!important}
  .ls-coverage h3,.ls-mastery h3{font:400 20px/1.15 'Young Serif',Georgia,serif!important}
  .ls-coverage>p,.ls-mastery>p{font-size:12px!important;line-height:1.5!important;color:#52616a!important}
  .ls-coverage-row,.ls-mastery-row{padding:11px 0!important}
  .ls-coverage-row strong,.ls-mastery-title strong{font-size:13px!important}
  .ls-coverage-row small,.ls-mastery-title small,.ls-mastery-count{font-size:11px!important}
  .ls-forecast,.ls-next-steps,.ls-learning-gaps,.ls-summary-panel{padding:17px!important;border:0!important;border-radius:20px!important;box-shadow:none!important}
  .ls-forecast{background:#f4d77c!important;color:#172b3a!important}
  .ls-next-steps{background:#8dc9ed!important;color:#172b3a!important}
  .ls-learning-gaps{background:#ffddd7!important;color:#172b3a!important}
  .ls-summary-panel{background:#ff735f!important;color:#172b3a!important}
  .ls-forecast h3,.ls-next-steps h3,.ls-learning-gaps h3,.ls-summary-panel h3{font:400 20px/1.15 'Young Serif',Georgia,serif!important;color:#172b3a!important}
  .ls-forecast p,.ls-next-steps>p,.ls-learning-gaps>p,.ls-summary-panel>p{font-size:12px!important;line-height:1.5!important;color:#394957!important}
  .ls-next-item{border-color:rgba(23,43,58,.15)!important}
  .ls-next-item p,.ls-next-item small{color:#394957!important}
  .ls-next-item button,.ls-summary-action{min-height:40px!important;border:0!important;border-radius:999px!important;background:#172b3a!important;color:#fff!important}
  .ls-summary-item{background:rgba(255,255,255,.72)!important;border-radius:14px!important}
  .ls-process-session{padding:16px 16px 42px!important}
  .ls-flash-card{box-shadow:none!important;border-radius:23px!important;min-height:clamp(270px,48vh,410px)!important}
  .ls-flash-reveal{min-height:52px!important;border-radius:999px!important;background:#172b3a!important;color:#fff!important}
  .ls-quiz-question{border-radius:22px!important;box-shadow:none!important}
  .ls-quiz-option{min-height:54px!important;border-radius:15px!important}
  .ls-process-session button{font-family:'Instrument Sans',Arial,sans-serif}
  .ls-process-session button[data-u="end"]{min-height:40px!important}
  /* Dark theme follows the app's approved base surfaces; coloured learning cards stay recognisable. */
  html[data-theme='dark'] .ls-study-hub,html[data-theme='dark'] .ls-process,html[data-theme='dark'] .ls-process-session{color:#f2f5f4}
  html[data-theme='dark'] .ls-study-project,html[data-theme='dark'] .ls-study-empty,html[data-theme='dark'] .ls-import-panel,html[data-theme='dark'] .ls-process-topic,html[data-theme='dark'] .ls-process-fold,html[data-theme='dark'] .ls-coverage,html[data-theme='dark'] .ls-mastery{background:#1b2d3b!important;color:#f2f5f4!important}
  html[data-theme='dark'] .ls-study-project h3,html[data-theme='dark'] .ls-study-empty strong,html[data-theme='dark'] .ls-coverage h3,html[data-theme='dark'] .ls-mastery h3,html[data-theme='dark'] .ls-reader-head h1{color:#f2f5f4!important}
  html[data-theme='dark'] .ls-study-project p,html[data-theme='dark'] .ls-study-project small,html[data-theme='dark'] .ls-study-project-foot,html[data-theme='dark'] .ls-study-header p,html[data-theme='dark'] .ls-process-sub,html[data-theme='dark'] .ls-coverage>p,html[data-theme='dark'] .ls-mastery>p{color:#b8c5cb!important}
  html[data-theme='dark'] .ls-study-project .ls-progress,html[data-theme='dark'] .ls-process-track{background:#334653!important}
  html[data-theme='dark'] .ls-study-project-actions button:not(:first-child),html[data-theme='dark'] .ls-reader-actions button{background:#334653!important;color:#f2f5f4!important}
  html[data-theme='dark'] .ls-assignment{color:#172b3a!important}
  html[data-theme='dark'] .ls-reader-section p,html[data-theme='dark'] .ls-reader-section li{color:#e2e9e9!important}
  @media(min-width:700px){.ls-study-hub,.ls-process,.ls-process-session{padding-top:22px!important}}
  @media(max-width:480px){.ls-study-hub,.ls-process,.ls-process-session{padding-left:16px!important;padding-right:16px!important}.ls-process-modes{gap:8px!important}.ls-process-mode{min-height:108px!important;padding:13px!important}.ls-study-next{padding:16px!important}.ls-study-next-date{width:72px!important;min-width:72px!important;min-height:72px!important}}
  @media(prefers-reduced-motion:no-preference){.ls-process-mode,.ls-study-project,.ls-study-project-actions button{transition:transform .16s ease}.ls-process-mode:active,.ls-study-project-actions button:active{transform:scale(.985)}}
  `;
  document.head.appendChild(style);

  // Improve terminology in the existing project actions without changing their behaviour.
  const relabel = () => {
    document.querySelectorAll('.ls-process-mode').forEach(button => {
      const mode = button.dataset.v;
      const title = button.querySelector('strong');
      const desc = button.querySelector('span');
      if (!title || !desc) return;
      const labels = {
        cards:['Erinnern','Rufe Wissen aktiv ab – mit kurzen Karten statt erneutem Lesen.'],
        quiz:['Wissen testen','Prüfe, was du verstanden hast, und erhalte direkt Feedback.'],
        weak:['Lücken schließen','Konzentriere dich auf Inhalte, die noch nicht sitzen.'],
        exam:['Prüfung simulieren','Übe unter realistischen Bedingungen und ohne Lösungshinweise.']
      };
      if (labels[mode]) { if (title.textContent !== labels[mode][0]) title.textContent = labels[mode][0]; if (desc.textContent !== labels[mode][1]) desc.textContent = labels[mode][1]; }
    });
  };
  const observer = new MutationObserver(relabel);
  observer.observe(document.body,{childList:true,subtree:true});
  relabel();
})();
