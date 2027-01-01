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

  style.textContent += `
  /* Clean individual project view: one progress summary, three primary actions, expandable detail. */
  .ls-project-clean{padding-top:12px!important}
  .ls-project-head{align-items:center!important;margin-bottom:16px!important}
  .ls-project-head .ls-process-title{margin:4px 0!important;overflow-wrap:anywhere}
  .ls-project-head .ls-process-sub{margin-top:5px!important}
  .ls-project-options{position:relative;flex:0 0 auto}
  .ls-project-options>summary{display:grid;place-items:center;list-style:none;width:40px;height:40px;border-radius:50%;background:#fff;color:#172b3a;font-size:23px;letter-spacing:2px;cursor:pointer}
  .ls-project-options>summary::-webkit-details-marker{display:none}
  .ls-project-options>div{position:absolute;z-index:5;right:0;top:45px;min-width:170px;padding:6px;border-radius:13px;background:#fff;box-shadow:0 8px 28px rgba(23,43,58,.14)}
  .ls-project-options button{width:100%;margin:0;padding:10px 12px;border:0;border-radius:9px;background:transparent;color:#9a4141;text-align:left;font:600 13px 'Instrument Sans',Arial,sans-serif}
  .ls-project-overview{padding:16px 17px;margin:0 0 11px;border-radius:19px;background:#fff;color:#172b3a}
  .ls-project-overview-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
  .ls-project-overview-top>div{display:grid;gap:4px}
  .ls-project-overview-top strong{font:400 29px/1 'Young Serif',Georgia,serif}
  .ls-project-overview-top>small{font-size:11px;color:#52616a;text-align:right}
  .ls-project-overview .ls-process-track{height:6px;margin:12px 0 9px;background:#ece9f0}
  .ls-project-overview .ls-process-track i{background:#8264ad}
  .ls-project-stats{display:flex;flex-wrap:wrap;gap:7px 15px;color:#52616a;font-size:11px}
  .ls-project-continue{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:68px;margin:0 0 19px;padding:13px 16px;border:0;border-radius:17px;background:#b8a7f5;color:#172b3a;text-align:left}
  .ls-project-continue span{display:grid;gap:4px}
  .ls-project-continue small{font-size:9px;font-weight:800;letter-spacing:.1em;opacity:.72}
  .ls-project-continue strong{font-size:15px}
  .ls-project-continue>b{font-size:12px;white-space:nowrap}
  .ls-project-actions-section{margin:0 0 24px}
  .ls-project-actions-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .ls-project-action{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:8px;min-width:0;min-height:92px;margin:0;padding:12px;border:0;border-radius:15px;background:#fff;color:#172b3a;text-align:left}
  .ls-project-action strong{font-size:13px;line-height:1.2}
  .ls-project-action small{font-size:10px;line-height:1.35;color:#52616a}
  .ls-project-action>b{align-self:flex-end;font-size:13px}
  .ls-project-action:disabled,.ls-project-extra-action:disabled{opacity:.42}
  .ls-project-section-heading{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 1px 8px}
  .ls-project-section-heading h2{margin:0;font:400 21px/1.2 'Young Serif',Georgia,serif;color:inherit}
  .ls-project-section-heading small{font-size:10px;color:#52616a;text-align:right}
  .ls-project-muted{margin:0 1px 10px;font-size:11px;line-height:1.45;color:#52616a}
  .ls-project-topic-list{display:grid;gap:7px}
  .ls-project-topic{overflow:hidden;margin:0;border:0!important;border-radius:15px;background:#fff!important;color:#172b3a}
  .ls-project-topic>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:62px;padding:12px 14px;list-style:none;cursor:pointer}
  .ls-project-topic>summary::-webkit-details-marker{display:none}
  .ls-project-topic>summary:after{content:'＋';color:#8264ad;font-size:17px}
  .ls-project-topic[open]>summary:after{content:'−'}
  .ls-project-topic-copy{display:grid;gap:4px;min-width:0}
  .ls-project-topic-copy strong{font-size:13px;line-height:1.3;overflow-wrap:anywhere}
  .ls-project-topic-copy small,.ls-project-topic-state{font-size:10px;color:#52616a}
  .ls-project-topic-state{white-space:nowrap}
  .ls-project-topic-body{padding:0 13px 12px;border-top:1px solid #eeecef}
  .ls-project-unit{display:flex;align-items:center;gap:10px;width:100%;min-height:55px;margin:0;padding:9px 0;border:0;border-bottom:1px solid #eeecef;border-radius:0;background:transparent;color:#172b3a;text-align:left}
  .ls-project-unit-index{display:grid;place-items:center;flex:0 0 29px;height:29px;border-radius:9px;background:#f0edf5;color:#66528c;font-size:10px;font-weight:800}
  .ls-project-unit>span:nth-child(2){display:grid;gap:3px;min-width:0;flex:1}
  .ls-project-unit strong{font-size:12px;line-height:1.3}
  .ls-project-unit small{font-size:10px;color:#52616a}
  .ls-project-unit>b{font-size:13px;color:#8264ad}
  .ls-project-topic-progress{padding-top:10px;font-size:10px;color:#52616a}
  .ls-project-topic-progress .ls-process-track{height:4px;margin:7px 0 0;background:#ece9f0}
  .ls-project-topic-progress .ls-process-track i{background:#8264ad}
  .ls-project-more{margin:9px 0;border:0!important;border-radius:15px;background:#fff!important;color:#172b3a;overflow:hidden}
  .ls-project-more>summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:51px;padding:13px 15px;list-style:none;font-size:12px;font-weight:700;cursor:pointer}
  .ls-project-more>summary::-webkit-details-marker{display:none}
  .ls-project-more>summary:after{content:'＋';color:#8264ad;font-size:16px}
  .ls-project-more[open]>summary:after{content:'−'}
  .ls-project-more>summary small{font-size:10px;color:#52616a;font-weight:400}
  .ls-project-more .ls-process-fold-body,.ls-project-analysis{padding:0 14px 14px}
  .ls-project-extra-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;padding:0 13px 13px}
  .ls-project-extra-action{display:grid;gap:5px;min-height:57px;margin:0;padding:10px;border:0;border-radius:11px;background:#f2eff6;color:#172b3a;text-align:left}
  .ls-project-extra-action strong{font-size:11px}
  .ls-project-extra-action small{font-size:9px;line-height:1.35;color:#52616a}
  .ls-project-admin-fold{margin-top:12px;border-top:1px solid #eeecef}
  .ls-project-admin-fold>summary{padding:12px 0;font-size:12px;font-weight:700}
  .ls-project-clean .ls-process-upload{margin-top:2px;background:#f7f5f9;border:1px dashed #c9c1d5}
  .ls-project-clean button:focus-visible,.ls-project-clean summary:focus-visible{outline:3px solid #8264ad;outline-offset:3px}
  html[data-theme='dark'] .ls-project-options>summary,html[data-theme='dark'] .ls-project-options>div{background:#1b2d3b;color:#f2f5f4}
  html[data-theme='dark'] .ls-project-options button{color:#f0a2a2}
  html[data-theme='dark'] .ls-project-overview,html[data-theme='dark'] .ls-project-action,html[data-theme='dark'] .ls-project-topic,html[data-theme='dark'] .ls-project-more{background:#1b2d3b!important;color:#f2f5f4}
  html[data-theme='dark'] .ls-project-overview-top>small,html[data-theme='dark'] .ls-project-stats,html[data-theme='dark'] .ls-project-section-heading small,html[data-theme='dark'] .ls-project-muted,html[data-theme='dark'] .ls-project-topic-copy small,html[data-theme='dark'] .ls-project-topic-state,html[data-theme='dark'] .ls-project-unit small,html[data-theme='dark'] .ls-project-topic-progress,html[data-theme='dark'] .ls-project-more>summary small,html[data-theme='dark'] .ls-project-action small,html[data-theme='dark'] .ls-project-extra-action small{color:#b8c5cb}
  html[data-theme='dark'] .ls-project-topic-body,html[data-theme='dark'] .ls-project-unit,html[data-theme='dark'] .ls-project-admin-fold{border-color:#334653}
  html[data-theme='dark'] .ls-project-unit{color:#f2f5f4}
  html[data-theme='dark'] .ls-project-unit-index,html[data-theme='dark'] .ls-project-extra-action{background:#334653;color:#f2f5f4}
  html[data-theme='dark'] .ls-project-clean .ls-process-upload{background:#1b2d3b;border-color:#536575}
  @media(max-width:480px){.ls-project-actions-grid{gap:6px}.ls-project-action{min-height:90px;padding:10px}.ls-project-action strong{font-size:11px}.ls-project-action small{font-size:9px}.ls-project-section-heading{align-items:flex-start;flex-direction:column;gap:3px}.ls-project-section-heading small{text-align:left}}
  @media(prefers-reduced-motion:no-preference){.ls-project-action,.ls-project-continue,.ls-project-topic>summary{transition:background .16s ease,transform .16s ease}.ls-project-action:active,.ls-project-continue:active{transform:scale(.985)}}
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
