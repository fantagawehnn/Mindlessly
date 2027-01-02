/* Mindlessly Learning Studio. Existing learning records remain the source of truth. */
(function () {
  'use strict';
  const style = document.createElement('style');
  style.textContent = '.learning-studio{max-width:980px;margin:0 auto;padding:4px 0 42px}.ls-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin:4px 0 18px}.ls-heading h1{font:clamp(2rem,7vw,3rem)/1.05 "Young Serif",Georgia,serif;letter-spacing:-.045em;margin:0}.ls-heading p{color:var(--mute);margin:7px 0 0;font-size:.9rem}.ls-level{display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end}.ls-pill{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:999px;background:var(--surface);padding:7px 11px;font-size:.78rem;white-space:nowrap}.ls-hero{display:grid;grid-template-columns:1.15fr .85fr;gap:14px;margin:0 0 20px}.ls-hero-main,.ls-hero-side{border-radius:var(--radius-xl,24px);padding:20px;background:var(--lavender);color:#24232D;box-shadow:var(--shadow-soft)}.ls-hero-main{display:flex;flex-direction:column;justify-content:space-between;min-height:188px}.ls-eyebrow{font-size:.68rem;letter-spacing:.11em;font-weight:800;text-transform:uppercase;opacity:.68}.ls-hero-main h2{font-size:clamp(1.55rem,4vw,2.1rem);margin:9px 0 7px;color:#24232D}.ls-hero-main p{max-width:520px;color:#24232D;opacity:.78;margin:0 0 14px;font-size:.9rem}.ls-hero-main button,.ls-hero-side button{background:rgba(255,255,255,.78);color:#24232D;border:0;margin:0;align-self:flex-start}.ls-hero-side{background:var(--surface);color:var(--fg);border:1px solid var(--line);display:flex;flex-direction:column;justify-content:space-between}.ls-xp{font:2.6rem/1.05 "Young Serif",Georgia,serif;display:block;margin:8px 0 3px}.ls-progress{height:9px;background:var(--line);border-radius:20px;overflow:hidden;margin:10px 0}.ls-progress i{height:100%;display:block;background:var(--coral);border-radius:20px}.ls-section{margin:24px 0}.ls-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 11px}.ls-section-head h2{font-size:1.35rem;margin:0}.ls-section-head small{color:var(--mute)}.ls-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ls-tile{min-width:0;border:1px solid var(--line);border-radius:var(--radius-lg,20px);padding:16px;background:var(--surface);box-shadow:var(--shadow-soft)}.ls-tile h3{font-size:1.08rem;margin:7px 0 5px}.ls-tile p{font-size:.82rem;color:var(--mute);line-height:1.42;margin:0 0 12px}.ls-tile .ls-icon{font-size:1.45rem;line-height:1}.ls-tile button,.ls-project-actions button{margin:0;min-height:38px;padding:7px 11px;font-size:.78rem;border-radius:12px}.ls-tile:nth-child(4n+2){background:color-mix(in srgb,var(--lavender) 35%,var(--surface))}.ls-tile:nth-child(4n+3){background:color-mix(in srgb,var(--lime) 28%,var(--surface))}.ls-tile:nth-child(4n){background:color-mix(in srgb,var(--sky) 30%,var(--surface))}.ls-czech{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;padding:18px;border-radius:var(--radius-xl,24px);background:var(--lime);color:#24232D;box-shadow:var(--shadow-soft)}.ls-czech h3{font-size:1.25rem;color:#24232D;margin:5px 0}.ls-czech p{font-size:.84rem;color:#24232D;opacity:.75;margin:0}.ls-czech-actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}.ls-czech button{background:rgba(255,255,255,.78);color:#24232D;border:0;margin:0;min-height:38px;padding:7px 11px;font-size:.78rem}.ls-project-list{display:grid;gap:10px}.ls-project{padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--card)}.ls-project-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}.ls-project h3{font-size:1.08rem;margin:0 0 4px}.ls-project small{font-size:.75rem;color:var(--mute)}.ls-project-progress{font-size:.8rem;color:var(--mute);white-space:nowrap}.ls-project-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}.ls-empty{padding:18px;border:1px dashed var(--line);border-radius:18px;color:var(--mute)}.ls-bottom-note{font-size:.75rem;color:var(--mute);margin:14px 2px 0}@media(max-width:620px){.learning-studio{padding-top:0}.ls-heading{align-items:flex-start;flex-direction:column;margin-bottom:12px}.ls-level{justify-content:flex-start}.ls-hero{grid-template-columns:1fr;gap:9px}.ls-hero-main{min-height:155px;padding:17px}.ls-hero-side{padding:15px;min-height:112px}.ls-grid{gap:8px}.ls-tile{padding:13px;border-radius:16px}.ls-tile h3{font-size:.96rem}.ls-tile p{font-size:.76rem}.ls-czech{grid-template-columns:1fr;padding:15px}.ls-czech-actions button{flex:1}.ls-project{padding:13px}.ls-project-actions button{flex:1}}@media(prefers-reduced-motion:no-preference){.ls-tile{transition:transform .18s ease,box-shadow .18s ease}.ls-tile:active{transform:scale(.985)}}';
  style.textContent += `\n  .ls-study-hub{max-width:980px;margin:0 auto;padding:4px 0 44px}\n  .ls-study-projects{display:grid;gap:11px}\n  .ls-study-project{padding:17px;border:1px solid var(--line);border-radius:19px;background:var(--card)}\n  .ls-study-project-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}\n  .ls-study-project h3{font-size:1.15rem;margin:0 0 5px}\n  .ls-study-project p{font-size:.82rem;color:var(--mute);margin:0}\n  .ls-study-project .ls-progress{margin:12px 0 8px}\n  .ls-study-project button{margin:7px 0 0;min-height:40px}\n  .ls-study-create{display:flex;gap:8px;align-items:center;margin:14px 0 4px}\n  .ls-study-create input{flex:1;min-width:0;margin:0}\n  .ls-study-create button{margin:0;white-space:nowrap}\n  .ls-study-empty{padding:20px;border:1px dashed var(--line);border-radius:18px;color:var(--mute)}\n\n  .ls-import-panel{margin:18px 0;padding:17px;border:1px solid var(--line);border-radius:19px;background:var(--surface)}.ls-import-content{padding:12px 0;border-top:1px solid var(--line)}.ls-import-content summary{font-weight:700;cursor:pointer}.ls-import-content p{font-size:.88rem;line-height:1.55;color:var(--fg)}.ls-import-content h4{margin:12px 0 4px}\n  .ls-import-panel h3{margin:0 0 5px;font-size:1.05rem}.ls-import-panel p{margin:0 0 12px;color:var(--mute);font-size:.82rem;line-height:1.45}.ls-import-panel button{margin:0}.ls-import-status{font-size:.8rem;color:var(--mute);margin-top:9px}\n  @media(max-width:620px){.ls-study-stats{gap:7px}.ls-study-stat{padding:11px}.ls-study-stat b{font-size:1.6rem}.ls-study-create{align-items:stretch;flex-direction:column}.ls-study-create button{width:100%}} 
  .ls-create-dialog{width:min(440px,calc(100% - 32px));max-width:none;padding:22px;border:1px solid var(--line);border-radius:24px;background:var(--card);color:var(--fg);box-shadow:0 24px 80px rgba(0,0,0,.24)}
  .ls-create-dialog::backdrop{background:rgba(25,24,31,.48);backdrop-filter:blur(4px)}
  .ls-create-dialog form{display:grid;gap:10px}.ls-create-head{display:flex;align-items:center;justify-content:space-between}
  .ls-create-dialog h2{font:1.8rem/1.1 "Young Serif",Georgia,serif;margin:4px 0 12px}
  .ls-create-dialog label{font-size:.78rem;font-weight:700;margin-top:5px}.ls-create-dialog label span{font-weight:400;color:var(--mute)}
  .ls-create-dialog input{width:100%;margin:0;min-height:46px;border-radius:13px}
  .ls-create-dialog button{margin:0;min-height:42px;border-radius:999px;padding:9px 15px}
  .ls-create-close{width:36px;min-height:36px!important;padding:0!important;font-size:1.5rem;background:var(--surface);color:var(--fg);border:0}
  .ls-create-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:15px}.ls-create-actions .ls-create-cancel{background:transparent;color:var(--fg);border:1px solid var(--line)}
  @media(max-width:620px){.ls-create-dialog{padding:19px}.ls-create-actions{display:grid;grid-template-columns:1fr 1.3fr}}
\n`;
  const feedStudyStyle = document.createElement('style');
  feedStudyStyle.textContent = '.home-learning-feed section.home-study-review{display:flex;flex:0 0 100dvh;width:100%;max-width:none;height:100dvh;min-height:100dvh;align-items:stretch;flex-direction:column;justify-content:center;gap:13px;margin:0;border:0;border-radius:0;overflow:hidden;scroll-snap-align:start;scroll-snap-stop:always;padding:clamp(24px,7vw,56px);background:var(--sky);color:#24232D}.home-study-review .home-study-kicker{font-size:.7rem;letter-spacing:.12em;font-weight:800;opacity:.65}.home-study-review .home-study-meta{font-size:.8rem;opacity:.7;margin:0}.home-study-review h2{font-size:clamp(1.8rem,7vw,2.7rem);line-height:1.12;margin:6px 0 12px;color:#24232D}.home-study-review .home-study-reveal,.home-study-review .home-study-ratings button{width:100%;margin:0;padding:13px 15px;border:1px solid rgba(36,35,45,.14);border-radius:14px;background:rgba(255,255,255,.78);color:#24232D;text-align:left}.home-study-review .home-study-answer p{font-size:1.05rem;line-height:1.5;color:#24232D}.home-study-review .home-study-answer small{display:block;margin:12px 0 8px;color:#24232D;opacity:.7}.home-study-review .home-study-ratings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.home-study-review .home-study-ratings button:disabled{opacity:.55}.home-study-review .fb{min-height:22px;color:#24232D;font-weight:600}.home-study-review [hidden]{display:none!important}';
  feedStudyStyle.textContent += "@media(min-width:760px){.home-learning-feed section.home-study-review{max-width:760px;width:calc(100% - 40px);height:calc(100% - 20px);min-height:calc(100% - 20px);flex-basis:calc(100% - 20px);margin:0 auto;border-radius:28px}}";
  feedStudyStyle.textContent += ".ls-study-project-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.ls-study-project-actions button{margin:0;min-height:38px;padding:7px 10px;font-size:.76rem;border-radius:12px}.ls-study-project-actions button:first-child{background:var(--surface);color:var(--fg)}@media(max-width:620px){.ls-study-project-actions button{flex:1 1 42%}}";
  document.head.appendChild(feedStudyStyle);
  document.head.appendChild(style);

  function learningSubnav(active) {
    if (active === 'Lernstudio') return '';
    const label = active === 'Studium' ? 'Studium' : 'Tschechisch';
    return '<nav class="subnav ls-workspace-nav" aria-label="' + label + '"><button type="button" data-subview="Lernstudio">← Lernen</button><span>' + label + '</span></nav>';
  }

  style.textContent += `\n  .ls-study-header{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin:6px 0 20px}.ls-study-header h1{font:clamp(2.2rem,7vw,3.2rem)/1.02 \"Young Serif\",Georgia,serif;letter-spacing:-.045em;margin:7px 0}.ls-study-header p{margin:0;color:var(--mute);font-size:.9rem}.ls-study-kicker{display:block;font-size:.68rem;letter-spacing:.12em;font-weight:800;color:var(--mute)}.ls-study-count{padding:8px 13px;border-radius:999px;background:var(--surface);border:1px solid var(--line);font-size:.78rem;white-space:nowrap}.ls-study-next{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:22px;border-radius:25px;background:var(--lavender);color:#24232D;box-shadow:var(--shadow-soft);margin:0 0 13px}.ls-study-next .ls-study-kicker{color:#24232D;opacity:.62}.ls-study-next h2{font:clamp(1.45rem,4vw,2rem)/1.1 \"Young Serif\",Georgia,serif;margin:8px 0 7px;color:#24232D}.ls-study-next p{margin:0 0 14px;max-width:530px;color:#24232D;opacity:.76;font-size:.86rem}.ls-study-next button{margin:0;border:0;border-radius:999px;background:rgba(255,255,255,.82);color:#24232D;padding:10px 15px;min-height:40px}.ls-study-next-date{width:112px;min-width:112px;min-height:112px;border-radius:50%;background:rgba(255,255,255,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.ls-study-next-date strong{font:2.6rem/1 \"Young Serif\",Georgia,serif}.ls-study-next-date span{font-size:.55rem;letter-spacing:.08em;font-weight:800;margin-top:6px;max-width:80px}.ls-study-next-empty{background:color-mix(in srgb,var(--lavender) 65%,var(--surface));min-height:150px}.ls-study-next-mark{font:4rem/1 \"Young Serif\",Georgia,serif;opacity:.45;padding:0 14px}.ls-study-overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;padding:13px 0;margin:0 0 27px;border-bottom:1px solid var(--line)}.ls-study-overview>div{display:flex;align-items:baseline;gap:8px;padding:0 14px;border-right:1px solid var(--line)}.ls-study-overview>div:first-child{padding-left:0}.ls-study-overview>div:last-child{border:0}.ls-study-overview strong{font:1.55rem/1 \"Young Serif\",Georgia,serif}.ls-study-overview span{font-size:.76rem;color:var(--mute)}.ls-study-project-section .ls-section-head{align-items:flex-end}.ls-study-import-link{margin:0;padding:7px 12px;border:1px solid var(--line);border-radius:999px;background:transparent;color:var(--fg);font-size:.76rem;white-space:nowrap}.ls-study-project{padding:17px 18px;border-radius:20px}.ls-study-project-label{display:block;font-size:.6rem;letter-spacing:.1em;font-weight:800;color:var(--mute);margin-bottom:5px}.ls-study-project-percent{font:1.5rem/1 \"Young Serif\",Georgia,serif;white-space:nowrap}.ls-study-project-foot{display:flex;justify-content:space-between;gap:12px;font-size:.73rem;color:var(--mute);margin-top:-2px}.ls-study-project-actions{margin-top:13px}.ls-study-project-actions button{border-radius:999px}.ls-study-project-actions button:first-child{background:var(--ink);color:var(--bg)}.ls-study-empty strong{display:block;color:var(--fg);margin-bottom:5px}.ls-study-empty p{margin:0;font-size:.84rem;line-height:1.45}.ls-study-create{margin-top:13px}.ls-study-create input{border-radius:14px}.ls-study-create button{border-radius:999px}.ls-study-import-panel{margin-top:25px;padding:14px 17px}.ls-study-import-panel summary{display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;list-style:none}.ls-study-import-panel summary::-webkit-details-marker{display:none}.ls-study-import-panel summary span:first-child{display:grid;gap:3px}.ls-study-import-panel summary strong{font-size:.88rem}.ls-study-import-panel summary small{font-size:.73rem;color:var(--mute)}.ls-study-import-panel[open] summary{margin-bottom:12px}.ls-study-import-panel>p{margin:0 0 12px}.ls-study-import-panel button{border-radius:999px;padding:9px 14px}.ls-study-import-panel .ls-import-status{margin-top:9px}.ls-study-hub .ls-bottom-note{margin-top:15px}@media(max-width:620px){.ls-study-header{align-items:flex-start;margin:2px 0 15px}.ls-study-count{padding:7px 10px}.ls-study-next{padding:17px;border-radius:21px;gap:10px}.ls-study-next-date{width:86px;min-width:86px;min-height:86px}.ls-study-next-date strong{font-size:2rem}.ls-study-next-date span{font-size:.48rem}.ls-study-overview{margin-bottom:22px}.ls-study-overview>div{display:flex;flex-direction:column;gap:4px;padding:0 9px}.ls-study-overview strong{font-size:1.4rem}.ls-study-overview span{font-size:.68rem}.ls-study-project-section .ls-section-head{align-items:flex-start}.ls-study-import-link{font-size:.69rem;padding:7px 9px}.ls-study-project{padding:14px}.ls-study-project-foot{flex-direction:column;gap:3px}.ls-study-project-actions button{flex:1 1 40%}.ls-study-create{flex-direction:column}.ls-study-create button{width:100%}}@media(prefers-reduced-motion:no-preference){.ls-study-next button,.ls-study-import-link,.ls-study-project-actions button{transition:transform .16s ease,opacity .16s ease}.ls-study-next button:active,.ls-study-import-link:active,.ls-study-project-actions button:active{transform:scale(.98)}}\n`;
  style.textContent += `
  .ls-assignment-section{margin-top:22px}
  .ls-assignment-add{margin:0;padding:8px 12px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--fg);font-size:.76rem;white-space:nowrap}
  .ls-assignment{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 15px;margin:0 0 7px;border-radius:16px;background:color-mix(in srgb,var(--sky) 42%,var(--surface));border:1px solid transparent}
  .ls-assignment-copy{display:grid;gap:3px;min-width:0}
  .ls-assignment-copy strong{font-size:.91rem;overflow-wrap:anywhere}
  .ls-assignment-copy span{font-size:.76rem;color:var(--fg);opacity:.75}
  .ls-assignment-copy small{font-size:.7rem;color:var(--mute)}
  .ls-assignment-done{width:30px;height:30px;flex:0 0 30px;display:grid;place-items:center;cursor:pointer}
  .ls-assignment-done input{position:absolute;opacity:0;width:1px;height:1px}
  .ls-assignment-done span{width:21px;height:21px;border:1.5px solid var(--mute);border-radius:50%;display:block}
  .ls-assignment-done input:checked+span{background:var(--lime);border-color:var(--fg);box-shadow:inset 0 0 0 5px var(--surface)}
  .ls-assignment-done input:focus-visible+span{outline:3px solid var(--coral);outline-offset:3px}
  .ls-assignment-empty{padding:14px 15px}
  @media(max-width:620px){.ls-assignment{padding:12px 13px}.ls-assignment-add{padding:7px 10px;font-size:.7rem}}
  `;
  style.textContent += `\n  .ls-card-action{cursor:pointer;transition:transform .16s ease,box-shadow .16s ease}.ls-card-action:focus-visible{outline:3px solid var(--coral);outline-offset:3px}.ls-card-action:active{transform:scale(.99)}@media(hover:hover){.ls-card-action:hover{transform:translateY(-2px);box-shadow:var(--shadow-soft)}}.ls-study-project-actions{position:relative;z-index:1}\n  .ls-study-project-actions .ls-project-delete{background:transparent!important;color:var(--mute)!important;border:1px solid var(--line)!important}
  .ls-workspace-nav{display:flex;align-items:center;justify-content:flex-start;gap:14px;margin:0 0 18px}\n  .ls-workspace-nav button{background:transparent!important;color:var(--mute)!important;padding-left:0!important}\n  .ls-workspace-nav span{font-size:.78rem;color:var(--mute);padding-left:13px;border-left:1px solid var(--line)}\n  .ls-learning-hub{max-width:980px}\n  .ls-learning-hub .ls-heading{align-items:flex-end}\n  .ls-hub-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:18px 0 28px}\n  .ls-hub-summary>div{padding:14px 15px;border:1px solid var(--line);border-radius:17px;background:var(--surface)}\n  .ls-hub-summary strong{display:block;font:1.8rem/1.1 \"Young Serif\",Georgia,serif}\n  .ls-hub-summary span{font-size:.73rem;color:var(--mute)}\n  .ls-hub-section{margin:0 0 24px}\n  .ls-workspace-card{display:flex;width:100%;flex-direction:column;align-items:stretch;text-align:left;margin:0 0 12px;padding:20px;border:1px solid var(--line);border-radius:23px;color:#24232d;box-shadow:var(--shadow-soft);min-height:190px}\n  .ls-study-card{background:var(--lavender)}\n  .ls-language-card{background:var(--lime)}\n  .ls-workspace-top{display:flex;justify-content:space-between;align-items:center}\n  .ls-workspace-kicker{font-size:.67rem;letter-spacing:.12em;font-weight:800;opacity:.65}\n  .ls-workspace-arrow{font-size:1.3rem;opacity:.7}\n  .ls-workspace-title{font:clamp(1.7rem,5vw,2.25rem)/1.1 \"Young Serif\",Georgia,serif;margin:13px 0 4px}\n  .ls-workspace-description{font-size:.82rem;opacity:.72}\n  .ls-workspace-progress{height:6px;border-radius:20px;background:rgba(36,35,45,.13);overflow:hidden;margin:16px 0 7px}\n  .ls-workspace-progress i{height:100%;display:block;border-radius:20px;background:#24232d}\n  .ls-workspace-stats{display:flex;justify-content:space-between;font-size:.73rem;opacity:.7}\n  .ls-workspace-link{display:flex;justify-content:space-between;align-items:center;margin-top:13px;padding-top:11px;border-top:1px solid rgba(36,35,45,.14);font-size:.82rem;font-weight:750}\n  .ls-workspace-link b{font-size:1.1rem}\n  .ls-learning-hub .ls-bottom-note{margin-top:18px}\n  @media(max-width:620px){.ls-learning-hub .ls-heading{gap:12px}.ls-learning-hub .ls-level{justify-content:flex-start}.ls-hub-summary{gap:6px;margin:14px 0 23px}.ls-hub-summary>div{padding:11px 9px}.ls-hub-summary strong{font-size:1.5rem}.ls-hub-summary span{font-size:.66rem}.ls-workspace-card{padding:17px;min-height:178px;border-radius:20px}}\n`;
  const originalSubnav = subnav;
  subnav = function (view) {
    if (view === 'Lernstudio' || view === 'Čeština' || view === 'Studium') return learningSubnav(view);
    return originalSubnav(view);
  };
  const originalShow = show;
  show = function (view, options) {
    if (view === 'Lernen') view = 'Lernstudio';
    let result;
    try {
      if (view === 'Lernstudio') {
        S.study = S.study && typeof S.study === 'object' ? S.study : {};
        S.study.projects = Array.isArray(S.study.projects) ? S.study.projects : [];
        S.study.cards = Array.isArray(S.study.cards) ? S.study.cards : [];
        S.study.st = S.study.st && typeof S.study.st === 'object' ? S.study.st : {};
        S.w = S.w && typeof S.w === 'object' ? S.w : {};
      }
      result = originalShow(view, options || {});
    } catch (error) {
      console.error('[Mindlessly] Lernen konnte nicht gerendert werden:', error);
      if (view === 'Lernstudio' && typeof m !== 'undefined' && m) {
        m.className = '';
        m.innerHTML = '<div class="pad"><section class="learning-studio ls-learning-feed"><h1>Lernen</h1><p>Die Übersicht konnte nicht geladen werden.</p><p style="color:var(--mute);font-size:.85rem">Bitte lade die App neu. Deine gespeicherten Lerninhalte wurden nicht verändert.</p><button type="button" data-learning-action="open-studies">Studium öffnen</button></section></div>';
      }
    }
    if (view === 'Lernstudio') {
      document.querySelectorAll('#nav [data-route]').forEach(function (button) {
        const active = button.dataset.route === 'Lernen';
        button.classList.toggle('on', active);
        if (active) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      });
    }
    return result;
  };
  if (typeof routeDefault === 'object') routeDefault.Lernen = 'Lernstudio';
  if (typeof routeNames === 'object') routeNames.Lernstudio = 'Übersicht';

  function renderLearningStudio() {
    const projects = (Y.projects || []).slice().filter(project => project.date)
      .sort((a,b) => String(a.date).localeCompare(String(b.date)));
    const todayStart = new Date(); todayStart.setHours(0,0,0,0);
    const exams = projects.map(project => {
      const cards = cardsOf(project.id);
      const mastered = cards.filter(card => status(card) >= 4).length;
      const reviewed = cards.filter(card => { const state=Y.st[card.id]; return state && (state.right||0)+(state.wrong||0)>0; }).length;
      const quizRight = cards.reduce((sum,card) => sum + (Y.st[card.id]?.right||0),0);
      const quizWrong = cards.reduce((sum,card) => sum + (Y.st[card.id]?.wrong||0),0);
      const quizAttempts = quizRight + quizWrong;
      const steps = Array.isArray(project.prepSteps) ? project.prepSteps : [];
      const doneSteps = steps.filter(step => step.done).length;
      const parts = [{value:cards.length ? mastered/cards.length : null,weight:.4},
        {value:cards.length ? reviewed/cards.length : null,weight:.3},
        {value:steps.length ? doneSteps/steps.length : null,weight:.3}].filter(part => part.value !== null);
      const weight = parts.reduce((sum,part)=>sum+part.weight,0);
      const progress = parts.length ? Math.round(parts.reduce((sum,part)=>sum+part.value*part.weight,0)/weight*100) : 0;
      const days = daysTo(project);
      return {project,cards,mastered,reviewed,quizRight,quizWrong,quizAttempts,steps,doneSteps,progress,days};
    }).filter(item => item.days !== null && item.days >= 0);
    const dueStudy = (Y.cards || []).filter(card => card.ok && isDue(card)).length;
    const czechWords = Object.keys(W || {});
    const dueCzech = czechWords.filter(word => W[word] && (!S.w[word] || (S.w[word].due||0) <= Date.now())).length;
    const dueTotal = dueStudy + dueCzech;
    const assignments = (S.study && Array.isArray(S.study.assignments) ? S.study.assignments : [])
      .filter(item => !item.done && item.due).sort((a,b)=>String(a.due).localeCompare(String(b.due)));
    const dateLabel = value => { const d=new Date(value+'T00:00:00'); return d.toLocaleDateString('de-DE',{day:'2-digit',month:'short'}); };
    const examMarkup = exams.slice(0,4).map(item => {
      const p=item.project, stepsMarkup=item.steps.map(step => '<label class="ls-prep-step"><input type="checkbox" data-prep-toggle="'+esc(p.id)+'" data-step="'+esc(step.id)+'" '+(step.done?'checked':'')+'><span>'+esc(step.title)+'</span></label>').join('');
      return '<article class="ls-exam-card"><div class="ls-exam-top"><div><span class="ls-feed-label">'+(item.days===0?'HEUTE':'KLAUSUR')+'</span><h3>'+esc(p.name)+'</h3></div><span class="ls-exam-date">'+(item.days===0?'Heute':'in '+item.days+' Tg.')+'<small>'+dateLabel(p.date)+'</small></span></div><div class="ls-exam-progress-label"><span>Vorbereitung</span><strong>'+item.progress+' %</strong></div><div class="ls-exam-track" role="progressbar" aria-label="Vorbereitung '+esc(p.name)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+item.progress+'"><i style="width:'+item.progress+'%"></i></div></article>';
    }).join('');
    const assignmentMarkup = assignments.slice(0,4).map(item => '<div class="ls-upcoming-item"><div><strong>'+esc(item.title||item.name||'Abgabe')+'</strong><small>'+(item.course?esc(item.course)+' · ':'')+dateLabel(item.due)+'</small></div><span>'+ (item.due < todayStart.toISOString().slice(0,10) ? 'Überfällig' : 'Fällig')+'</span></div>').join('');
    const dueMarkup = '<div class="ls-review-card ls-review-study"><div><strong>Studium</strong><small>'+dueStudy+' fällige Wiederholungen</small></div><button type="button" data-learning-action="open-studies">Öffnen</button></div><div class="ls-review-card ls-review-czech"><div><strong>Čeština · Tschechisch</strong><small>'+dueCzech+' fällige Vokabeln</small></div><button type="button" data-learning-action="czech-review">Üben</button></div>';
    return '<div class="learning-studio ls-learning-feed ls-dashboard ls-colorful"><header class="ls-feed-header"><div><h1>Lernen</h1><span class="ls-today-date">'+new Date().toLocaleDateString('de-DE',{weekday:'long',day:'2-digit',month:'long'})+'</span></div></header><div class="ls-dashboard-stats"><div><strong>'+exams.length+'</strong><span>Klausuren</span></div><div><strong>'+dueTotal+'</strong><span>Wiederholungen</span></div><div><strong>'+assignments.length+'</strong><span>Abgaben</span></div></div><section class="ls-feed-section"><div class="ls-feed-section-head"><h2>Klausuren</h2><span class="ls-feed-count">'+exams.length+'</span></div>'+(examMarkup||'<div class="ls-feed-empty ls-empty-color"><strong>0 Klausuren</strong><button type="button" data-learning-action="open-studies">＋</button></div>')+'</section><section class="ls-feed-section"><div class="ls-feed-section-head"><h2>Wiederholungen</h2><span class="ls-feed-count">'+dueTotal+'</span></div><div class="ls-review-list">'+dueMarkup+'</div></section><section class="ls-feed-section"><div class="ls-feed-section-head"><h2>Abgaben</h2><button type="button" class="ls-feed-text-action" data-learning-action="open-studies">＋</button></div>'+(assignmentMarkup||'<div class="ls-feed-empty ls-empty-color"><strong>0 Abgaben</strong></div>')+'</section><section class="ls-feed-section"><div class="ls-feed-section-head"><h2>Deine Lernbereiche</h2></div><div class="ls-feed-areas"><button type="button" class="ls-feed-area ls-feed-area-study" data-learning-action="open-studies"><strong>Studium &amp; Organisation</strong><span class="ls-area-number">'+(Y.projects||[]).length+'</span><span class="ls-feed-area-bottom">Öffnen <b>→</b></span></button><button type="button" class="ls-feed-area ls-feed-area-language" data-learning-action="open-czech"><strong>Tschechisch</strong><span class="ls-area-number">'+czechWords.length+'</span><span class="ls-feed-area-bottom">Öffnen <b>→</b></span><span class="ls-feed-area-bottom"><span role="button" tabindex="0" data-learning-action="czech-grammar">Grammatik <b>→</b></span></span></button></div></section></div>';
  }

  const feedLayoutStyle = document.createElement('style');
  feedLayoutStyle.textContent = `\n  .ls-learning-feed{max-width:900px;padding:4px 0 48px}\n  .ls-feed-header{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin:5px 0 20px}\n  .ls-feed-header h1{font:clamp(2.2rem,7vw,3.15rem)/1.02 \"Young Serif\",Georgia,serif;letter-spacing:-.05em;margin:5px 0}\n  .ls-feed-header p{margin:0;color:var(--mute);font-size:.9rem}\n  .ls-feed-progress{padding:18px 20px;border:1px solid var(--line);border-radius:22px;background:var(--surface);margin:0 0 30px}\n  .ls-feed-progress-top,.ls-feed-progress-stats,.ls-feed-section-head,.ls-feed-project-top,.ls-feed-project-foot,.ls-feed-goal>div:first-child{display:flex;align-items:center;justify-content:space-between;gap:12px}\n  .ls-feed-progress-top strong{display:block;font:1.35rem/1.2 \"Young Serif\",Georgia,serif;margin-top:3px}\n  .ls-feed-xp{font-size:.8rem;color:var(--mute)}\n  .ls-feed-progress-stats{justify-content:flex-start;gap:0;margin:17px 0 14px}\n  .ls-feed-progress-stats>div{display:grid;gap:4px;flex:1;padding:0 12px;border-right:1px solid var(--line)}\n  .ls-feed-progress-stats>div:first-child{padding-left:0}\n  .ls-feed-progress-stats>div:last-child{border:0}\n  .ls-feed-progress-stats strong{font:1.55rem/1 \"Young Serif\",Georgia,serif}\n  .ls-feed-progress-stats span,.ls-feed-goal span{font-size:.72rem;color:var(--mute)}\n  .ls-feed-goal{border-top:1px solid var(--line);padding-top:12px}\n  .ls-feed-goal strong{font-size:.75rem}\n  .ls-feed-goal-track,.ls-feed-project-progress,.ls-feed-area-progress{height:6px;border-radius:20px;background:var(--line);overflow:hidden}\n  .ls-feed-goal-track{margin-top:8px}\n  .ls-feed-goal-track i,.ls-feed-project-progress i,.ls-feed-area-progress i{height:100%;display:block;border-radius:20px;background:var(--coral)}\n  .ls-feed-section{margin:28px 0}\n  .ls-feed-section-head{align-items:flex-end;margin-bottom:12px}\n  .ls-feed-section-head h2{font:1.55rem/1.12 \"Young Serif\",Georgia,serif;margin:4px 0 0}\n  .ls-feed-label,.ls-feed-area-kicker{display:block;font-size:.64rem;letter-spacing:.11em;font-weight:800;color:var(--mute)}\n  .ls-feed-count{font-size:.72rem;color:var(--mute);padding:6px 10px;border:1px solid var(--line);border-radius:999px}\n  .ls-feed-task-list{display:grid;gap:9px}\n  .ls-feed-task{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 17px;border:1px solid var(--line);border-radius:18px;background:var(--surface)}\n  .ls-feed-task-study{background:color-mix(in srgb,var(--lavender) 35%,var(--surface))}\n  .ls-feed-task-language{background:color-mix(in srgb,var(--lime) 32%,var(--surface))}\n  .ls-feed-task h3{font-size:1rem;margin:5px 0 3px}\n  .ls-feed-task p{font-size:.78rem;color:var(--mute);margin:0}\n  .ls-feed-task button,.ls-feed-empty button{flex:0 0 auto;margin:0;padding:9px 13px;border:0;border-radius:999px;background:var(--ink);color:var(--bg);font-size:.76rem}\n  .ls-feed-empty{padding:18px;border:1px dashed var(--line);border-radius:18px;background:var(--surface)}\n  .ls-feed-empty strong{display:block;margin-bottom:5px}\n  .ls-feed-empty p{margin:0;color:var(--mute);font-size:.82rem;line-height:1.45}\n  .ls-feed-empty-actions{display:flex;gap:8px;margin-top:13px}\n  .ls-feed-empty-actions button{margin:0}\n  .ls-feed-areas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}\n  .ls-feed-area{display:flex;flex-direction:column;align-items:stretch;text-align:left;gap:8px;min-width:0;min-height:180px;padding:18px;border:1px solid var(--line);border-radius:21px;color:#24232D;box-shadow:var(--shadow-soft)}\n  .ls-feed-area-study{background:var(--lavender)}\n  .ls-feed-area-language{background:var(--lime)}\n  .ls-feed-area strong{font:1.45rem/1.12 \"Young Serif\",Georgia,serif}\n  .ls-feed-area>span:not(.ls-feed-area-kicker):not(.ls-feed-area-progress){font-size:.76rem;opacity:.72}\n  .ls-feed-area-bottom{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px;border-top:1px solid rgba(36,35,45,.15);font-size:.77rem;font-weight:700}\n  .ls-feed-area-bottom b{font-size:1.05rem}\n  .ls-feed-area-progress{background:rgba(36,35,45,.13)}\n  .ls-feed-area-progress i{background:#24232D}\n  .ls-feed-text-action{margin:0;padding:0;border:0;background:transparent;color:var(--mute);font-size:.76rem;white-space:nowrap}\n  .ls-feed-projects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n  .ls-feed-project{display:flex;flex-direction:column;align-items:stretch;text-align:left;gap:8px;min-width:0;padding:15px 16px;border:1px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg)}\n  .ls-feed-project strong{font-size:1rem;line-height:1.25}\n  .ls-feed-project-meta,.ls-feed-project-foot{font-size:.71rem;color:var(--mute)}\n  .ls-feed-project-arrow{font-size:1rem;color:var(--mute)}\n  .ls-feed-project-progress{height:5px}\n  .ls-feed-project-progress i{background:var(--ink)}\n  .ls-feed-project-foot{align-items:flex-start}\n  @media(max-width:620px){\n    .ls-learning-feed{padding-top:0}\n    .ls-feed-header{align-items:flex-start;flex-direction:column;margin-bottom:15px}\n    .ls-feed-progress{padding:15px;border-radius:19px;margin-bottom:24px}\n    .ls-feed-progress-stats>div{padding:0 8px}\n    .ls-feed-progress-stats strong{font-size:1.35rem}\n    .ls-feed-progress-stats span{font-size:.65rem;line-height:1.25}\n    .ls-feed-section{margin:24px 0}\n    .ls-feed-section-head h2{font-size:1.4rem}\n    .ls-feed-task{align-items:flex-start;flex-direction:column;padding:14px}\n    .ls-feed-task button{width:100%}\n    .ls-feed-areas{gap:8px}\n    .ls-feed-area{padding:14px;min-height:165px;border-radius:18px}\n    .ls-feed-area strong{font-size:1.25rem}\n    .ls-feed-projects{grid-template-columns:1fr}\n  }\n`;
  feedLayoutStyle.textContent += "\n  .ls-dashboard{max-width:880px;padding:4px 0 48px}\n  .ls-dashboard-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:17px 0 26px}\n  .ls-dashboard-stats>div{padding:14px 15px;border:1px solid var(--line);border-radius:17px;background:var(--surface)}\n  .ls-dashboard-stats strong{display:block;font:1.8rem/1.1 \"Young Serif\",Georgia,serif}\n  .ls-dashboard-stats span{font-size:.73rem;color:var(--mute)}\n  .ls-exam-card{padding:17px;border:1px solid var(--line);border-radius:20px;background:var(--surface);margin-bottom:10px}\n  .ls-exam-top,.ls-exam-progress-label,.ls-exam-breakdown,.ls-exam-actions{display:flex;justify-content:space-between;align-items:center;gap:10px}\n  .ls-exam-top h3{font-size:1.08rem;margin:5px 0}\n  .ls-exam-date{text-align:right;font-size:.8rem;font-weight:700;white-space:nowrap}\n  .ls-exam-date small{font-size:.68rem;color:var(--mute);font-weight:400}\n  .ls-exam-progress-label{font-size:.78rem;margin:13px 0 6px}\n  .ls-exam-progress-label strong{font:1.35rem \"Young Serif\",Georgia,serif}\n  .ls-exam-track{height:9px;border-radius:20px;background:var(--line);overflow:hidden}\n  .ls-exam-track i{height:100%;display:block;background:var(--coral);border-radius:20px}\n  .ls-exam-breakdown{justify-content:flex-start;flex-wrap:wrap;margin:9px 0 12px;font-size:.68rem;color:var(--mute)}\n  .ls-exam-actions button,.ls-prep-add button{margin:0;border:0;border-radius:999px;background:var(--ink);color:var(--bg);font-size:.76rem;padding:8px 13px}\n  .ls-exam-actions .ls-outline-action{background:transparent;color:var(--fg);border:1px solid var(--line)}\n  .ls-prep-details{border-top:1px solid var(--line);margin-top:13px;padding-top:10px}\n  .ls-prep-details summary{font-size:.77rem;font-weight:700;color:var(--mute)}\n  .ls-prep-list{display:grid;gap:7px;margin:10px 0}\n  .ls-prep-step{display:flex;align-items:center;gap:9px;margin:0;font-size:.8rem}\n  .ls-prep-step input{width:17px;height:17px;min-height:0;margin:0;accent-color:var(--coral)}\n  .ls-prep-step input:checked+span{text-decoration:line-through;color:var(--mute)}\n  .ls-prep-add{display:flex;gap:7px;margin-top:9px}\n  .ls-prep-add input{flex:1;min-width:0;margin:0;min-height:39px;font-size:.78rem}\n  .ls-prep-add button{min-width:40px;padding:5px}\n  .ls-review-list{display:grid;gap:9px}\n  .ls-review-card{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;border:1px solid var(--line);border-radius:17px;background:var(--surface)}\n  .ls-review-card strong,.ls-review-card small{display:block}\n  .ls-review-card strong{font-size:.9rem}\n  .ls-review-card small{font-size:.75rem;color:var(--mute)}\n  .ls-review-card button{margin:0;border:0;border-radius:999px;padding:8px 13px;background:var(--ink);color:var(--bg);font-size:.75rem}\n  .ls-review-czech{background:color-mix(in srgb,var(--lime) 22%,var(--surface))}\n  .ls-upcoming-item{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 16px;border:1px solid var(--line);border-radius:16px;background:var(--surface);margin-bottom:8px}\n  .ls-upcoming-item strong,.ls-upcoming-item small{display:block}\n  .ls-upcoming-item strong{font-size:.86rem}\n  .ls-upcoming-item small,.ls-upcoming-item>span{font-size:.72rem;color:var(--mute)}\n  @media(max-width:620px){.ls-dashboard{padding-top:0}.ls-dashboard-stats{gap:6px;margin:13px 0 22px}.ls-dashboard-stats>div{padding:11px 9px}.ls-dashboard-stats strong{font-size:1.5rem}.ls-dashboard-stats span{font-size:.66rem}.ls-exam-card{padding:14px}.ls-exam-breakdown{gap:5px 10px}.ls-exam-actions button{flex:1}.ls-review-card{padding:13px}.ls-upcoming-item{align-items:flex-start}}\n";
  feedLayoutStyle.textContent += `
  .ls-colorful .ls-feed-header{margin-bottom:14px}
  .ls-colorful .ls-feed-header h1{margin:0}
  .ls-today-date{display:block;margin-top:5px;color:var(--mute);font-size:.78rem;text-transform:capitalize}
  .ls-colorful .ls-dashboard-stats{gap:9px;margin:14px 0 24px}
  .ls-colorful .ls-dashboard-stats>div{border:0;border-radius:20px;padding:15px;color:#292633}
  .ls-colorful .ls-dashboard-stats>div:nth-child(1){background:#F5C9C4}
  .ls-colorful .ls-dashboard-stats>div:nth-child(2){background:#D8D0F3}
  .ls-colorful .ls-dashboard-stats>div:nth-child(3){background:#CDE5B8}
  .ls-colorful .ls-dashboard-stats strong{font-size:2rem;color:#292633}
  .ls-colorful .ls-dashboard-stats span{color:#292633;opacity:.72}
  .ls-colorful .ls-feed-section{margin:25px 0}
  .ls-colorful .ls-feed-section-head{align-items:center}
  .ls-colorful .ls-feed-section-head h2{margin:0}
  .ls-colorful .ls-exam-card{border:0;border-radius:21px;color:#292633}
  .ls-colorful .ls-exam-card:nth-child(4n+1){background:#F5C9C4}
  .ls-colorful .ls-exam-card:nth-child(4n+2){background:#D8D0F3}
  .ls-colorful .ls-exam-card:nth-child(4n+3){background:#CDE5B8}
  .ls-colorful .ls-exam-card:nth-child(4n){background:#C8E4EE}
  .ls-colorful .ls-exam-card .ls-feed-label,.ls-colorful .ls-exam-card .ls-exam-breakdown,.ls-colorful .ls-exam-date small{color:#292633;opacity:.68}
  .ls-colorful .ls-exam-track{background:rgba(41,38,51,.14)}
  .ls-colorful .ls-exam-track i{background:#292633}
  .ls-colorful .ls-exam-actions button{background:rgba(255,255,255,.76);color:#292633}
  .ls-colorful .ls-exam-actions .ls-outline-action{border-color:rgba(41,38,51,.2)}
  .ls-colorful .ls-review-card{border:0;border-radius:18px;color:#292633}
  .ls-colorful .ls-review-study{background:#D8D0F3}
  .ls-colorful .ls-review-czech{background:#CDE5B8}
  .ls-colorful .ls-review-card small{color:#292633;opacity:.68}
  .ls-colorful .ls-review-card button{background:rgba(255,255,255,.78);color:#292633}
  .ls-colorful .ls-upcoming-item{border:0;border-radius:17px;background:#F7DDB8}
  .ls-colorful .ls-upcoming-item small,.ls-colorful .ls-upcoming-item>span{color:#292633;opacity:.68}
  .ls-colorful .ls-feed-area{border:0;min-height:165px}
  .ls-colorful .ls-feed-area-study{background:#D8D0F3}
  .ls-colorful .ls-feed-area-language{background:#CDE5B8}
  .ls-colorful .ls-area-number{font:2.8rem/1 "Young Serif",Georgia,serif;opacity:.8}
  .ls-colorful .ls-feed-area-bottom{margin-top:auto}
  .ls-colorful .ls-empty-color{border:0;background:#F5C9C4;color:#292633}
  .ls-colorful .ls-empty-color button{background:rgba(255,255,255,.8);color:#292633}
  @media(max-width:620px){.ls-colorful .ls-dashboard-stats>div{padding:12px 10px}.ls-colorful .ls-dashboard-stats strong{font-size:1.7rem}.ls-colorful .ls-area-number{font-size:2.4rem}}
`;

  feedLayoutStyle.textContent += `
  /* Unified learning feed: compact section labels and continuous rhythm */
  .ls-learning-feed{max-width:900px;padding:4px 0 52px}
  .ls-colorful .ls-feed-header{margin:5px 0 12px}
  .ls-colorful .ls-dashboard-stats{margin:12px 0 22px;gap:8px}
  .ls-colorful .ls-dashboard-stats>div{padding:13px 14px;border-radius:17px}
  .ls-colorful .ls-feed-section{margin:21px 0 25px}
  .ls-colorful .ls-feed-section-head{margin:0 2px 9px;align-items:center}
  .ls-colorful .ls-feed-section-head h2{font:800 .69rem/1.2 inherit;letter-spacing:.1em;text-transform:uppercase;color:var(--mute);margin:0}
  .ls-colorful .ls-feed-count{padding:3px 8px;border:0;background:var(--surface);font-size:.68rem}
  .ls-colorful .ls-review-list{gap:7px}
  .ls-colorful .ls-review-card{padding:14px 15px;border-radius:16px}
  .ls-colorful .ls-exam-card{margin:0 0 7px;padding:15px 16px;border-radius:17px}
  .ls-colorful .ls-exam-top h3{font-size:1rem}
  .ls-colorful .ls-exam-progress-label{margin:9px 0 5px}
  .ls-colorful .ls-exam-track{height:6px}
  .ls-colorful .ls-upcoming-item{padding:13px 15px;margin:0 0 7px;border-radius:15px}
  .ls-colorful .ls-feed-areas{gap:8px}
  .ls-colorful .ls-feed-area{min-height:155px;padding:15px 16px;border-radius:18px}
  .ls-colorful .ls-feed-area strong{font-size:1.3rem}
  .ls-colorful .ls-feed-section:first-of-type{margin-top:20px}
  @media(max-width:620px){
    .ls-colorful .ls-dashboard-stats{margin:11px 0 18px}
    .ls-colorful .ls-dashboard-stats>div{padding:11px 9px}
    .ls-colorful .ls-feed-section{margin:19px 0 22px}
    .ls-colorful .ls-feed-area{min-height:145px;padding:13px;border-radius:16px}
  }`;
  document.head.appendChild(feedLayoutStyle);

  const originalStudyView = views.Studium;
  function renderStudyLanding() {
    const projects = (Y.projects || []).slice();
    Y.assignments = Array.isArray(Y.assignments) ? Y.assignments : [];
    const assignments = Y.assignments.filter(item => !item.done && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date || '')))
      .slice().sort((a,b) => a.date.localeCompare(b.date)).slice(0,3);
    const assignmentMarkup = assignments.map(item => {
      const date = new Date(item.date + 'T00:00:00');
      const dateLabel = date.toLocaleDateString('de-DE',{day:'2-digit',month:'long',year:'numeric'});
      const overdue = item.date < new Date().toISOString().slice(0,10);
      return '<article class="ls-assignment"><div class="ls-assignment-copy"><strong>' + esc(item.name) + '</strong><span>' + esc(item.subject) + '</span><small>' + (overdue ? 'Überfällig · ' : '') + esc(dateLabel) + '</small></div><label class="ls-assignment-done" title="Als erledigt markieren"><input type="checkbox" data-assignment-complete="' + esc(item.id) + '" aria-label="' + esc(item.name) + ' als erledigt markieren"><span></span></label></article>';
    }).join('');
    const projectData = projects.map(function (project) {
      const cards = cardsOf(project.id);
      const projectDue = cards.filter(isDue).length;
      const projectSecure = cards.filter(function (card) { return status(card) >= 4; }).length;
      const progress = cards.length ? Math.round(projectSecure / cards.length * 100) : 0;
      const days = daysTo(project);
      return {project:project,cards:cards,due:projectDue,secure:projectSecure,progress:progress,days:days};
    });
    const next = projectData.filter(function (item) { return item.days !== null && item.days >= 0; })
      .sort(function (a,b) { return a.days-b.days; })[0];
    const projectMarkup = projectData.map(function (item) {
      const project = item.project;
      const exam = project.date ? (item.days < 0 ? 'Klausurtermin liegt zurück' : item.days === 0 ? 'Klausur heute' : 'Klausur in ' + item.days + ' Tagen') : 'Noch kein Klausurtermin';
      return '<article class="ls-study-project ls-card-action" role="button" tabindex="0" aria-label="Lernprojekt ' + esc(project.name) + ' öffnen" data-learning-action="open-project" data-project="' + esc(project.id) + '"><div class="ls-study-project-top"><div><span class="ls-study-project-label">' + (project.learningSet ? 'IMPORTIERTES LERNSET' : 'LERNPROJEKT') + '</span><h3>' + esc(project.name) + '</h3><p>' + item.cards.length + ' Lernkarten · ' + item.due + ' Wiederholungen fällig</p></div><span class="ls-study-project-percent">' + item.progress + '%</span></div><div class="ls-progress" role="progressbar" aria-label="Lernfortschritt ' + esc(project.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + item.progress + '"><i style="width:' + item.progress + '%"></i></div><div class="ls-study-project-foot"><span>' + item.secure + ' von ' + item.cards.length + ' Karten sicher</span><span>' + exam + '</span></div><div class="ls-study-project-actions">' +
        (item.cards.length ? '<button type="button" data-learning-action="study-mode" data-project="' + esc(project.id) + '" data-mode="quiz">Quiz</button><button type="button" data-learning-action="study-mode" data-project="' + esc(project.id) + '" data-mode="weak">Schwächen</button><button type="button" data-learning-action="study-mode" data-project="' + esc(project.id) + '" data-mode="exam">Prüfung simulieren</button>' : '') +
        (project.learningSet ? '<button type="button" data-learning-action="rename-imported-project" data-project="' + esc(project.id) + '">Umbenennen</button>' : '') +
        '<button type="button" class="ls-project-delete" data-learning-action="delete-project" data-project="' + esc(project.id) + '">Löschen</button></div></article>';
    }).join('');
    return '<div class="ls-study-hub">' +
      '<header class="ls-study-header"><div><span class="ls-study-kicker">DEINE KLAUSURVORBEREITUNG</span><h1>Studium</h1><p>Klausuren, Abgaben und deine Lernprojekte an einem Ort.</p></div></header>' +
      (next ? '<section class="ls-study-next ls-card-action" role="button" tabindex="0" aria-label="Lernprojekt ' + esc(next.project.name) + ' öffnen" data-learning-action="open-project" data-project="' + esc(next.project.id) + '"><div class="ls-study-next-copy"><span class="ls-study-kicker">ALS NÄCHSTES</span><h2>' + esc(next.project.name) + '</h2><p>' + (next.days === 0 ? 'Deine Klausur ist heute.' : 'Deine nächste Klausur ist in ' + next.days + (next.days === 1 ? ' Tag.' : ' Tagen.')) + ' ' + next.due + ' Wiederholungen sind noch offen.</p></div><div class="ls-study-next-date"><strong>' + (next.days === 0 ? 'Heute' : next.days) + '</strong><span>' + (next.days === 0 ? 'KLAUSURTAG' : 'TAGE BIS ZUR KLAUSUR') + '</span></div></section>' :
        '<section class="ls-study-next ls-study-next-empty"><div class="ls-study-next-copy"><span class="ls-study-kicker">DEIN NÄCHSTER SCHRITT</span><h2>Plane deine nächste Klausur.</h2><p>Lege ein Lernprojekt an oder importiere ein vorbereitetes Lernset.</p></div><span class="ls-study-next-mark" aria-hidden="true">+</span></section>') +
      '<section class="ls-section ls-assignment-section"><div class="ls-section-head"><div><h2>Abgaben</h2><small>Deine nächsten 3 offenen Abgaben</small></div><button type="button" class="ls-assignment-add" data-learning-action="assignment-add">＋ Hinzufügen</button></div>' +
      (assignmentMarkup || '<div class="ls-study-empty ls-assignment-empty">Keine offenen Abgaben eingetragen.</div>') + '</section>' +
      '<section class="ls-section ls-study-project-section"><div class="ls-section-head"><div><h2>Deine Lernprojekte</h2></div><button type="button" class="ls-study-import-link" data-learning-action="import-set">Lernset importieren +</button></div>' +
      (projects.length ? '<div class="ls-study-projects">' + projectMarkup + '</div>' : '<div class="ls-study-empty"><strong>Noch keine Lernprojekte</strong><p>Erstelle ein Projekt für deine nächste Klausur oder importiere ein fertiges Lernset mit Themen, Lerninhalten und Prüfungsfragen.</p></div>') +
      '<div class="ls-study-create"><button type="button" data-learning-action="create-project-open">＋ Neues Lernprojekt</button></div></section>' +
      '<dialog class="ls-create-dialog" id="ls-create-dialog" aria-labelledby="ls-create-title"><form id="ls-create-form"><div class="ls-create-head"><span class="ls-study-kicker">NEUES LERNPROJEKT</span><button type="button" class="ls-create-close" data-learning-action="create-project-close" aria-label="Schließen">×</button></div><h2 id="ls-create-title">Projekt anlegen</h2><label for="ls-create-name">Projektname</label><input id="ls-create-name" name="name" type="text" placeholder="z. B. Sportökonomie" maxlength="100" required autocomplete="off"><label for="ls-create-date">Klausurtermin <span>optional</span></label><input id="ls-create-date" name="date" type="date"><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="create-project-close">Abbrechen</button><button type="submit">Projekt erstellen</button></div></form></dialog>' +
      '<dialog class="ls-create-dialog" id="ls-assignment-dialog" aria-labelledby="ls-assignment-title"><form id="ls-assignment-form"><div class="ls-create-head"><span class="ls-study-kicker">STUDIUM</span><button type="button" class="ls-create-close" data-learning-action="assignment-close" aria-label="Schließen">×</button></div><h2 id="ls-assignment-title">Abgabe hinzufügen</h2><label for="ls-assignment-name">Name</label><input id="ls-assignment-name" data-field="assignment-name" type="text" placeholder="z. B. Hausarbeit" maxlength="120" required autocomplete="off"><label for="ls-assignment-subject">Fach</label><input id="ls-assignment-subject" data-field="assignment-subject" type="text" placeholder="z. B. Sportmanagement" maxlength="100" required autocomplete="off"><label for="ls-assignment-date">Abgabedatum</label><input id="ls-assignment-date" data-field="assignment-date" type="date" required><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="assignment-close">Abbrechen</button><button type="submit">Abgabe speichern</button></div></form></dialog>' +
      '<dialog class="ls-create-dialog" id="ls-rename-dialog" aria-labelledby="ls-rename-title"><form id="ls-rename-form"><div class="ls-create-head"><span class="ls-study-kicker">LERNPROJEKT</span><button type="button" class="ls-create-close" data-learning-action="rename-project-close" aria-label="Schließen">×</button></div><h2 id="ls-rename-title">Projekt umbenennen</h2><label for="ls-rename-name">Neuer Projektname</label><input id="ls-rename-name" name="name" type="text" maxlength="100" required autocomplete="off"><div class="ls-create-actions"><button type="button" class="ls-create-cancel" data-learning-action="rename-project-close">Abbrechen</button><button type="submit">Speichern</button></div></form></dialog>' +
      '<details class="ls-import-panel ls-study-import-panel"><summary><span><strong>Fertiges Lernset importieren</strong><small>JSON-Datei im Mindlessly-Format v1</small></span><span aria-hidden="true">＋</span></summary><p>Lade ein vollständig vorbereitetes Lernset hoch. Themen, Lerninhalte, Fragen, Glossar und Prüfungssimulationen werden übernommen. Es wird nichts automatisch ergänzt oder umgeschrieben.</p><input id="ls-set-file" type="file" accept=".json,application/json" hidden><button type="button" data-learning-action="import-set">JSON-Lernset auswählen</button><div class="ls-import-status" id="ls-import-status" aria-live="polite">Deine bestehenden Lernprojekte bleiben unverändert.</div></details>' +
      '<p class="ls-bottom-note">Deine Lernstände und Materialien bleiben in deinem bestehenden Lernsystem gespeichert.</p></div>';
  }
  function importedStudyPanel(project) {
    const set = project && project.learningSet;
    if (!set) return '';
    const pathEngine = window.MindlesslyLearningPath;
    const actions = pathEngine ? pathEngine.getNextActions(project, {cards:Y.cards,stats:Y.st}) : [];
    const examSchedule = pathEngine && pathEngine.buildExamSchedule ? pathEngine.buildExamSchedule(set) : null;
    const examScheduleMarkup = examSchedule ? '<section class="ls-study-next" style="margin:0 0 16px"><div class="ls-study-next-copy"><span class="ls-study-kicker">EXAM PLAN</span><h2>' + (examSchedule.isExamDay ? 'Your exam is today.' : '' + examSchedule.daysUntilExam + (examSchedule.daysUntilExam === 1 ? ' day until the exam.' : ' days until the exam.')) + '</h2>' + (examSchedule.dailyMinutes ? '<p>Suggested study time: ' + examSchedule.dailyMinutes + ' minutes per day based on your estimated total study time.</p>' : '<p>The learning path prioritises open topics and due reviews before the exam.</p>') + '</div><div class="ls-study-next-date"><strong>' + (examSchedule.isExamDay ? 'Today' : examSchedule.daysUntilExam) + '</strong><span>' + (examSchedule.isExamDay ? 'EXAM DAY' : 'DAYS LEFT') + '</span></div></section>' : '';
    const orderedTopics = (set.learningPath && set.learningPath.topicOrder || (set.topics || []).map(topic => String(topic.id)))
      .map(id => (set.topics || []).find(topic => String(topic.id) === String(id))).filter(Boolean);
    const topicMarkup = '<section class="ls-section"><div class="ls-section-head"><h2>Your learning path</h2><small>' + orderedTopics.length + ' topics in a recommended order</small></div>' +
      orderedTopics.map((topic,index) => {
        const questionCount=(set.questions||[]).filter(question=>String(question.topicId)===String(topic.id)).length;
        const objectives=(topic.learningObjectives||[]).map(objective=>esc(typeof objective==='string'?objective:objective.text||'')).filter(Boolean);
        const prerequisites=(topic.prerequisites||[]).map(id=>(set.topics||[]).find(item=>String(item.id)===String(id))).filter(Boolean).map(item=>item.title);
        return '<article class="ls-study-project"><div class="ls-study-project-top"><div><small>TOPIC ' + (index+1) + '</small><h3>' + esc(topic.title) + '</h3><p>' + esc(topic.description||'') + '</p></div><span class="ls-pill">' + questionCount + ' questions</span></div>' +
          (objectives.length?'<ul>' + objectives.map(item=>'<li>'+item+'</li>').join('') + '</ul>':'') +
          (prerequisites.length?'<p><small>Prerequisites: '+esc(prerequisites.join(', '))+'</small></p>':'') +
          (questionCount?'<button type="button" data-learning-action="study-topic" data-project="' + esc(project.id) + '" data-topic="' + esc(topic.id) + '">Practise topic</button>':'') + '</article>';
      }).join('') + '</section>';
    const pathMarkup = actions.length ? '<section class="ls-section"><div class="ls-section-head"><h2>Your next learning step</h2><small>Based on your learning progress</small></div>' +
      actions.map(action => '<article class="ls-study-project"><div class="ls-study-project-top"><div><h3>' + esc(action.title) + '</h3><p>' + esc(action.reason) + '</p></div><span class="ls-pill">' + esc(action.kind) + '</span></div>' +
      '<button type="button" data-learning-action="study-topic" data-project="' + esc(project.id) + '" data-topic="' + esc(action.topicId) + '">Practise topic</button></article>').join('') + '</section>' :
      '<section class="ls-section"><div class="ls-section-head"><h2>Your learning path</h2></div><p class="ls-bottom-note">The topic order is based on your course materials and stated prerequisites. Start with a lesson or a knowledge check.</p></section>';
    const isGerman = String(set.meta && set.meta.language || project.lang || '').toLowerCase().startsWith('de');
    const sourceById = new Map((set.sources || []).map(source => [String(source.id), source]));
    const contents = (set.lessons || set.content || []).map(item =>
      '<details class="ls-import-content"><summary>' + esc(item.title || (isGerman ? 'Lerneinheit' : 'Lesson')) + '</summary><p>' + esc(item.summary || '') + '</p>' +
      (item.sections || []).map(section => '<h4>' + esc(section.heading || '') + '</h4><p>' + esc(section.body || '') + '</p>' +
        ((section.keyPoints || []).length ? '<ul>' + section.keyPoints.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul>' : '')).join('') +
      ((item.takeaways || []).length ? '<p><strong>' + (isGerman ? 'Merke:' : 'Key takeaway:') + '</strong> ' + item.takeaways.map(esc).join(' · ') + '</p>' : '') +
      (set.media || []).filter(media => String(media.topicId || '') === String(item.topicId || '') && (media.type === 'image' || media.type === 'diagram')).map(media => '<figure class="ls-import-media"><img src="' + esc(media.url || media.path || '') + '" alt="' + esc(media.alt || media.title || '') + '" loading="lazy" style="display:block;width:100%;height:auto;max-height:420px;object-fit:contain;border-radius:14px"><figcaption>' + esc(media.title || '') + '</figcaption>' + (media.description ? '<p>' + esc(media.description) + '</p>' : '') + '</figure>').join('') +
      ((item.sourceIds || []).length ? '<div class="ls-import-sources"><strong>' + (isGerman ? 'Wissenschaftliche Grundlagen' : 'Scientific references') + '</strong><ul>' + item.sourceIds.map(id => { const source = sourceById.get(String(id)); return source ? '<li><a href="' + esc(source.url || (source.doi ? 'https://doi.org/' + source.doi : '#')) + '" target="_blank" rel="noopener noreferrer">' + esc(source.authors && source.authors.length ? source.authors[0] + ' et al.' : source.title) + ' (' + esc(source.year || '') + '): ' + esc(source.title) + '</a></li>' : ''; }).join('') + '</ul></div>' : '') + '</details>'
    ).join('');
    const exams = (set.exams || []).map(exam => {
      const originalQuiz = String(exam.id || '').startsWith('exam-original-');
      const durationLabel = Number(exam.durationMinutes) > 0 ? Number(exam.durationMinutes) + ' minutes' : (originalQuiz ? 'no time limit' : 'Zeitlimit: 60 minutes');
      const passLabel = Number.isFinite(Number(exam.passPercent)) ? Number(exam.passPercent) + '% to pass' : (originalQuiz ? 'Original quiz' : 'Übung');
      return '<article class="ls-study-project"><div class="ls-study-project-top"><div><h3>' + esc(exam.title) + '</h3><p>' + (exam.questionIds || []).length + ' Aufgaben · ' + durationLabel + '</p></div><span class="ls-pill">' + passLabel + '</span></div><p>' + esc(exam.description || exam.instructions || '') + '</p><button type="button" data-learning-action="study-exam" data-project="' + esc(project.id) + '" data-exam="' + esc(exam.id) + '">' + (originalQuiz ? 'Original quiz starten' : 'Start exam') + '</button></article>';
    }).join('');
    const glossary = (set.glossary || []).map(term => '<p><strong>' + esc(term.term) + ':</strong> ' + esc(term.definition) + '</p>').join('');
    const prep = set.examPrep || null;
    const dimensionLabels = {knowledge:'Knowledge',understanding:'Understanding',application:'Application',analysis_transfer:'Analysis & transfer'};
    const prepMarkup = prep ? '<section class="ls-section ls-exam-prep"><div class="ls-section-head"><h2>' + esc(prep.overview && prep.overview.title || 'Exam Preparation') + '</h2><small>' + (prep.cases || []).length + ' cases · ' + (prep.comparisons || []).length + ' comparisons · ' + (prep.exams || []).length + ' mock exams</small></div><p>' + esc(prep.overview && prep.overview.description || '') + '</p>' +
      '<div class="ls-section-head"><h3>Full mock exams</h3><small>Timed · free-text answers · 90 minutes</small></div>' + (prep.exams || []).map(exam => {
        const attempts = project.learningSet.mockExamAttempts && project.learningSet.mockExamAttempts[exam.id] || [];
        const latest = attempts.length ? attempts[attempts.length - 1] : null;
        const latestLabel = latest && latest.submittedAt ? 'Last attempt submitted · ' + new Date(latest.submittedAt).toLocaleDateString('en-GB') : latest ? 'In progress · answers saved' : 'Not attempted yet';
        return '<article class="ls-study-project"><div class="ls-study-project-top"><div><h3>' + esc(exam.title) + '</h3><p>' + esc(exam.durationMinutes) + ' minutes · ' + esc(exam.questions.length) + ' questions · ' + esc(exam.totalPoints) + ' points</p></div><span class="ls-pill">' + (latest && latest.submittedAt ? 'Completed' : latest ? 'In progress' : '90 min') + '</span></div><p>' + esc(latestLabel) + '</p><button type="button" data-mock-exam="' + esc(exam.id) + '" data-project="' + esc(project.id) + '">' + (latest && !latest.submittedAt ? 'Resume exam' : latest ? 'Start new attempt' : 'Start exam') + '</button></article>';
      }).join('') +
      '<div class="ls-section-head"><h3>Case studies</h3><small>Apply theory to realistic situations</small></div>' + (prep.cases || []).map(item => '<details class="ls-import-panel"><summary><strong>' + esc(item.title) + '</strong> · ' + esc(item.topic) + '</summary><p>' + esc(item.scenario) + '</p><h4>Tasks</h4><ol>' + (item.tasks || []).map(task => '<li>' + esc(task) + '</li>').join('') + '</ol><details><summary>Show model answer and criteria</summary><p>' + esc(item.model || '') + '</p><ul>' + (item.criteria || []).map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></details></details>').join('') +
      '<div class="ls-section-head"><h3>Comparison sheets</h3></div>' + (prep.comparisons || []).map(item => '<details class="ls-import-panel"><summary><strong>' + esc(item.title) + '</strong></summary><p>' + esc(item.focus || '') + '</p><div class="ls-prep-table-wrap"><table class="ls-prep-table"><tbody>' + (item.rows || []).map(row => '<tr>' + row.map(cell => '<td>' + esc(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div><p><strong>Practice:</strong> ' + esc(item.prompt || '') + '</p></details>').join('') +
      '<div class="ls-section-head"><h3>Open-answer practice</h3><small>' + (prep.openQuestions || []).length + ' prompts · your answers are saved</small></div>' + (prep.openQuestions || []).map((item,index) => {
        const practice = (set.openAnswerPractice || {})[item.id] || {};
        const rating = String(practice.rating || '');
        const assessment = practice.aiAssessment || null;
        const localAI = typeof location !== 'undefined' && ['localhost','127.0.0.1'].includes(location.hostname);
        const assessmentMarkup = assessment ? '<details class="ls-import-panel ls-ai-assessment"><summary>Local AI feedback · ' + Number(assessment.score || 0) + '/100</summary><p>' + esc(assessment.summary || '') + '</p><ul>' + (assessment.criteria || []).map(result => '<li><strong>' + Number(result.score || 0) + '/2 · ' + esc(result.criterion || '') + '</strong><p>' + esc(result.feedback || '') + '</p>' + (result.evidence ? '<small>Evidence: ' + esc(result.evidence) + '</small>' : '') + '</li>').join('') + '</ul>' + ((assessment.improvements || []).length ? '<h4>Next steps</h4><ul>' + assessment.improvements.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul>' : '') + '<small>Assessed with ' + esc(assessment.model || 'local Ollama') + ' · ' + esc(assessment.assessedAt || '') + '. AI feedback is a learning aid, not an official grade.</small></details>' : '';
        return '<article class="ls-import-panel ls-open-practice"><div class="ls-study-project-top"><strong>' + esc(item.type) + ' · ' + esc(item.topic) + ' · ' + esc(dimensionLabels[item.dimension] || 'Unclassified') + '</strong><span class="ls-pill">' + (practice.answer && practice.answer.trim() ? 'Answer saved' : 'Not answered') + '</span></div><p>' + esc(item.prompt) + '</p><label for="ls-open-practice-' + esc(item.id) + '">Your answer</label><textarea id="ls-open-practice-' + esc(item.id) + '" data-open-practice-answer data-project="' + esc(project.id) + '" data-practice-id="' + esc(item.id) + '" rows="' + (String(item.type).toLowerCase().includes('long') ? '7' : '4') + '" placeholder="Write your answer in your own words…">' + esc(practice.answer || '') + '</textarea><small class="ls-save-hint" data-practice-status="' + esc(item.id) + '">Saved automatically on this device.</small>' + (localAI ? '<button type="button" data-open-practice-grade data-project="' + esc(project.id) + '" data-practice-id="' + esc(item.id) + '"' + (practice.answer && practice.answer.trim() ? '' : ' disabled') + '>Assess with local AI</button><small data-ai-assessment-status="' + esc(item.id) + '">Runs on this computer through Ollama.</small>' : '') + assessmentMarkup + '<label for="ls-open-rating-' + esc(item.id) + '">Self-assessment</label><select id="ls-open-rating-' + esc(item.id) + '" data-open-practice-rating data-project="' + esc(project.id) + '" data-practice-id="' + esc(item.id) + '"><option value="">Not assessed yet</option><option value="again" ' + (rating === 'again' ? 'selected' : '') + '>Not yet – I need to review this</option><option value="hard" ' + (rating === 'hard' ? 'selected' : '') + '>Partly – important points are missing</option><option value="good" ' + (rating === 'good' ? 'selected' : '') + '>Good – I covered the key points</option><option value="easy" ' + (rating === 'easy' ? 'selected' : '') + '>Confident – complete and well reasoned</option></select><details><summary>Show model answer and assessment criteria</summary><h4>Model answer</h4><p>' + esc(item.answer || '') + '</p><h4>Assessment criteria</h4><ul>' + (item.criteria || []).map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></details></article>';
      }).join('') + '</section>' : '';
    return examScheduleMarkup + topicMarkup + pathMarkup + '<section class="ls-section"><div class="ls-section-head"><h2>Your imported learning set</h2><small>' + (set.topics || []).length + ' Themen · ' + (set.questions || []).length + ' questions</small></div>' +
      '<div class="ls-import-panel"><h3>' + (isGerman ? 'Lerninhalte' : 'Learning content') + '</h3>' + (contents || '<p>No written lessons are included.</p>') + '</div>' +
      '<div class="ls-section-head"><h2>' + (isGerman ? 'Prüfungssimulationen' : 'Exam simulations') + '</h2><small>' + (set.exams || []).length + ' prepared</small></div>' +
      (exams || '<div class="ls-study-empty">Keine Exam simulations im Lernset.</div>') +
      (set.visualBriefs && set.visualBriefs.length ? '<div class="ls-import-panel"><h3>' + (isGerman ? 'Visualisierungen' : 'Visuals that can be created') + '</h3>' + set.visualBriefs.map(item => '<p><strong>' + esc(item.title) + ':</strong> ' + esc(item.description) + '</p>').join('') + '</div>' : '') +
      (set.media && set.media.some(item => !(set.lessons || set.content || []).some(unit => String(unit.topicId || '') === String(item.topicId || ''))) ? '<div class="ls-import-panel"><h3>' + (isGerman ? 'Weitere Lernmedien' : 'Additional media') + '</h3>' + set.media.filter(item => !(set.lessons || set.content || []).some(unit => String(unit.topicId || '') === String(item.topicId || ''))).map(item => {
        const url=esc(item.url || item.path || '');
        const title=esc(item.title || item.type);
        const description=item.description ? '<p>' + esc(item.description) + '</p>' : '';
        if (item.type === 'image' || item.type === 'diagram') return '<figure class="ls-import-media"><img src="' + url + '" alt="' + title + '" loading="lazy" style="display:block;width:100%;height:auto;max-height:420px;object-fit:contain;border-radius:14px"><figcaption>' + title + '</figcaption>' + description + '</figure>';
        if (item.type === 'video') return '<div class="ls-import-media"><strong>' + title + '</strong><video controls playsinline preload="metadata" src="' + url + '" style="display:block;width:100%;max-height:420px;margin-top:8px;border-radius:14px"></video>' + description + '</div>';
        if (item.type === 'audio' || item.type === 'podcast') return '<div class="ls-import-media"><strong>' + title + '</strong><audio controls preload="none" src="' + url + '" style="display:block;width:100%;margin-top:8px"></audio>' + description + '</div>';
        return '<p><a href="' + url + '" target="_blank" rel="noopener noreferrer">' + title + ' open ↗</a>' + description + '</p>';
      }).join('') + '</div>' : '') +
      (glossary ? '<details class="ls-import-panel"><summary><strong>Glossary</strong></summary>' + glossary + '</details>' : '') +
      '<p class="ls-bottom-note">Imported content and exam plans are stored in this learning project. Existing exam controls use the question pool stored in this project.</p></section>';
  }
  // Keep the selected Study project explicit across the legacy and redesigned view modules.
  function setStudyProject(id) {
    P = id == null ? null : id;
    window.__mindlesslyStudySelectedProjectId = id == null ? null : String(id);
  }
  window.__mindlesslyStudySelectedProjectId = P == null ? null : String(P);

  // Feed the existing canonical spaced-repetition ratings into the new topic-level path.
  // The original scheduler remains the source of truth for card due dates.
  if (typeof window.rate === 'function' && !window.rate.__mindlesslyAdaptive) {
    const canonicalRate = window.rate;
    const adaptiveRate = function(card, grade, recall) {
      const result = canonicalRate.apply(this, arguments);
      try {
        const project = (Y.projects || []).find(item => String(item.id) === String(card && card.p));
        const topic = project && project.learningSet && project.learningSet.topics.find(item => String(item.title) === String(card && card.ch));
        if (project && topic && window.MindlesslyLearningPath) {
          const scores = [0,.35,.75,1];
          const confidences = [0,.3,.7,.95];
          window.MindlesslyLearningPath.recordAssessment(project, topic.id, {
            score:scores[Math.max(0,Math.min(3,Number(grade)||0))],
            confidence:confidences[Math.max(0,Math.min(3,Number(grade)||0))],
            source:recall ? 'active-recall' : 'quiz'
          });
          save();
        }
      } catch (error) {
        console.warn('Adaptive topic progress could not be updated:', error);
      }
      return result;
    };
    adaptiveRate.__mindlesslyAdaptive = true;
    window.rate = adaptiveRate;
  }

  views.Studium = function () {
    if (R) return originalStudyView();
    if (P) {
      const project = (Y.projects || []).find(x => x.id === P);
      return originalStudyView() + importedStudyPanel(project);
    }
    return renderStudyLanding();
  };

  views.Lernstudio = renderLearningStudio;

  function normalizeImportedSet(raw) {
    if (!window.MindlesslyLearningPath) throw new Error('Der Lernpfad-Import ist noch nicht geladen. Bitte App aktualisieren.');
    return window.MindlesslyLearningPath.validatePackage(raw);
  }
  async function importLearningSet(file) {
    const statusEl = document.getElementById('ls-import-status');
    try {
      if (!file || file.size > 12 * 1024 * 1024) throw new Error('Datei fehlt oder ist größer als 12 MB.');
      const parsed = JSON.parse(await file.text());
      const set = normalizeImportedSet(parsed);
      const projectId = uid();
      const topicMap = new Map(set.topics.map(t => [String(t.id), String(t.title).trim()]));
      const project = {
        id: projectId, name: String(set.meta.title).trim(),
        date: set.meta.examDate || '', lang: set.meta.language || 'Deutsch',
        topics: set.topics.map(t => ({id:uid(), name:String(t.title).trim(), description:String(t.description || '')})),
        official: true, importedSetVersion: 1,
        learningSet: {
          schema: parsed.schema, version: parsed.version, metadata: set.meta,
          topics: set.topics, content: Array.isArray(parsed.content) ? parsed.content : [], examPrep: parsed.examPrep || null,
          lessons: set.lessons, media: set.media, visualBriefs: set.visualBriefs, questions: set.questions, exams: set.exams,
          glossary: set.glossary, sources: set.sources,
          learningPath: window.MindlesslyLearningPath.buildPlan(set),
          importFile: file.name, importedAt: new Date().toISOString()
        }
      };
      const topicNameById = new Map(project.topics.map((t,i) => [String(set.topics[i].id), t.name]));
      const importedCards = set.questions.map(q => {
        const choices = Array.isArray(q.options) ? q.options : [];
        const imageMediaId = q.imageMediaId || q.mediaId || q.imageRef;
        const imageMedia = imageMediaId ? (set.media || []).find(item => String(item.id) === String(imageMediaId)) : null;
        const imageObject = q.image && typeof q.image === 'object' ? q.image : {};
        const imageUrl = String(imageObject.url || imageObject.src || q.imageUrl || (typeof q.image === 'string' ? q.image : '') || imageMedia?.url || imageMedia?.path || '');
        const imageMarkers = (Array.isArray(q.markers) ? q.markers : (Array.isArray(q.labels) ? q.labels : [])).map((marker,index) => ({id:String(marker.id || index+1),x:Number(marker.x),y:Number(marker.y),answer:String(marker.answer || marker.label || marker.text || '')})).filter(marker => marker.answer && Number.isFinite(marker.x) && Number.isFinite(marker.y));
        const imageOptions = choices.length ? choices.map(String) : [...new Set(imageMarkers.map(marker => marker.answer))];
        const criteriaRaw = Array.isArray(q.criteria) ? q.criteria : (Array.isArray(q.rubric) ? q.rubric : (q.criteria || q.rubric || q.expectedElements ? [q.criteria || q.rubric || q.expectedElements] : []));
        const importedCriteria = criteriaRaw.map(item => String(typeof item === 'string' ? item : (item.text || item.description || item.criterion || ''))).filter(Boolean);
        const answerIndex = Number.isInteger(q.correctIndex) ? q.correctIndex : choices.findIndex(choice => String(choice).trim().toLocaleLowerCase() === String(q.answer).trim().toLocaleLowerCase());
        const correct = Number.isInteger(answerIndex) && choices[answerIndex] != null ? String(choices[answerIndex]) : String(q.answer);
        const opts = choices.length ? [correct, ...choices.filter((_,i) => i !== answerIndex).map(String)] : [correct];
        return {
          id:uid(), p:projectId, ok:true, flag:false, q:String(q.prompt), a:String(q.answer),
          why:String(q.explanation || ''), kind:String(q.type || 'flashcard'), importedType:String(q.type || 'flashcard'),
          importedUnit:String(q.unit || ''), importedTolerance:q.tolerance!==null&&q.tolerance!==undefined&&String(q.tolerance).trim()!==''&&Number.isFinite(Number(q.tolerance))?Number(q.tolerance):null, importedImageUrl:imageUrl, importedImageAlt:String(imageObject.alt || q.imageAlt || q.prompt || ''), importedImageMarkers:imageMarkers, importedImageOptions:imageOptions, importedCriteria, importedPairs:(Array.isArray(q.pairs)?q.pairs:Array.isArray(q.matchingPairs)?q.matchingPairs:[]).map(pair=>({left:String(pair.left ?? pair.term ?? pair.prompt ?? ''),right:String(pair.right ?? pair.definition ?? pair.answer ?? '')})).filter(pair=>pair.left&&pair.right),
          importedOptions:choices.map(String),
          importedCorrectIndices:choices.map((choice,index)=>({choice,index})).filter(({choice})=>{
            const correctValues=Array.isArray(q.correctOptions)?q.correctOptions:Array.isArray(q.correctAnswers)?q.correctAnswers:(String(q.type||'')==='multi_select'?String(q.answer).split(/[;,]\s*/):[correct]);
            return correctValues.some(value=>String(value).trim().toLocaleLowerCase()===String(choice).trim().toLocaleLowerCase());
          }).map(item=>item.index),
          ch:topicNameById.get(String(q.topicId)) || NONE,
          quote:String(q.sourceQuote || ''), src:String(q.sourceRef || set.meta.title),
          opts:opts, importedQuestionId:String(q.id)
        };
      });
      Y.projects.push(project);
      S.study = S.study && typeof S.study === 'object' ? S.study : {};
      S.study.projects = Y.projects;
      Y.cards.push(...importedCards);
      save();
      if (statusEl) statusEl.textContent = 'Import erfolgreich: ' + project.name + ' · ' + project.topics.length + ' Themen · ' + (Array.isArray(project.learningSet.content) ? project.learningSet.content.length : 0) + ' Lerninhalte · ' + importedCards.length + ' Fragen · ' + set.exams.length + ' Prüfungen.';
      setStudyProject(projectId); R = null; T2 = null;
      show('Studium');
    } catch (error) {
      if (statusEl) statusEl.textContent = 'Import nicht möglich: ' + (error.message || 'Ungültige Datei');
    }
  }



  document.addEventListener('change', function(event) {
    const assignmentToggle = event.target.closest('[data-assignment-complete]');
    if (assignmentToggle) {
      const assignment = (Y.assignments || []).find(item => String(item.id) === String(assignmentToggle.dataset.assignmentComplete));
      if (assignment) { assignment.done = assignmentToggle.checked; assignment.completedAt = assignment.done ? new Date().toISOString() : null; save(); show('Studium'); }
      return;
    }
    const toggle=event.target.closest('[data-prep-toggle]');
    if(!toggle)return;
    const project=Y.projects.find(item=>String(item.id)===String(toggle.dataset.prepToggle));
    if(!project)return;
    project.prepSteps=Array.isArray(project.prepSteps)?project.prepSteps:[];
    const step=project.prepSteps.find(item=>String(item.id)===String(toggle.dataset.step));
    if(step){step.done=toggle.checked;save();show('Lernstudio');}
  });
  document.addEventListener('submit', function(event) {
    const form=event.target.closest('[data-prep-form]');
    if(!form)return;
    event.preventDefault();
    const title=String(new FormData(form).get('title')||'').trim();
    if(!title)return;
    const project=Y.projects.find(item=>String(item.id)===String(form.dataset.prepForm));
    if(!project)return;
    project.prepSteps=Array.isArray(project.prepSteps)?project.prepSteps:[];
    project.prepSteps.push({id:uid(),title,done:false});
    save();show('Lernstudio');
  });

  document.addEventListener('submit', function (event) {
    if (!event.target || event.target.id !== 'ls-assignment-form') return;
    event.preventDefault();
    const form = event.target;
    const name = String(form.querySelector('[data-field="assignment-name"]')?.value || '').trim();
    const subject = String(form.querySelector('[data-field="assignment-subject"]')?.value || '').trim();
    const date = String(form.querySelector('[data-field="assignment-date"]')?.value || '');
    if (!name || !subject) return;
    S.study = S.study && typeof S.study === 'object' ? S.study : {};
    S.study.assignments = Array.isArray(S.study.assignments) ? S.study.assignments : [];
    S.study.assignments.push({id:uid(),name,subject,date,done:false,createdAt:new Date().toISOString()});
    Y.assignments = S.study.assignments;
    save();
    try {
      const persisted = JSON.parse(localStorage.getItem('mindlessly1') || '{}');
      persisted.study = persisted.study && typeof persisted.study === 'object' ? persisted.study : {};
      persisted.study.assignments = S.study.assignments;
      localStorage.setItem('mindlessly1', JSON.stringify(persisted));
    } catch (error) {
      console.error('[Mindlessly] Abgabe konnte nicht lokal gespiegelt werden:', error);
    }
    document.getElementById('ls-assignment-dialog')?.close();
    show('Studium');
  }, true);
  document.addEventListener('submit', function (event) {
    if (!event.target || event.target.id !== 'ls-create-form') return;
    event.preventDefault();
    const name = String(document.getElementById('ls-create-name')?.value || '').trim();
    if (!name) return;
    const date = String(document.getElementById('ls-create-date')?.value || '');
    const projectId = uid();
    Y.projects.push({id:projectId,name:name,date:date});
    S.study = S.study && typeof S.study === 'object' ? S.study : {};
    S.study.projects = Y.projects;
    save();
    const dialog = document.getElementById('ls-create-dialog');
    if (dialog) dialog.close();
    setStudyProject(projectId); R = null; T2 = null;
    show('Studium');
  }, true);
  document.addEventListener('submit', function (event) {
    if (!event.target || event.target.id !== 'ls-rename-form') return;
    event.preventDefault();
    const form = event.target;
    const project = (Y.projects || []).find(item => String(item.id) === String(form.dataset.project));
    const input = document.getElementById('ls-rename-name');
    const cleanName = String(input && input.value || '').trim();
    if (!project || !project.learningSet || !cleanName) {
      if (input) input.setCustomValidity('Bitte gib einen Projektnamen ein.');
      if (input) input.reportValidity();
      return;
    }
    project.name = cleanName;
    if (project.learningSet.metadata && typeof project.learningSet.metadata === 'object') project.learningSet.metadata.title = cleanName;
    save();
    document.getElementById('ls-rename-dialog')?.close();
    draw();
  });
  document.addEventListener('change', function (event) {
    if (event.target && event.target.id === 'ls-set-file') {
      const file = event.target.files && event.target.files[0];
      if (file) importLearningSet(file);
      event.target.value = '';
    }
  });
  document.addEventListener('keydown', function (event) {
    const card = event.target.closest('.ls-card-action[data-learning-action]');
    if (!card || (event.key !== 'Enter' && event.key !== ' ')) return;
    if (event.target.closest('button, a, input, select, textarea')) return;
    event.preventDefault();
    card.click();
  });
  document.addEventListener('click', function (event) {
    const createAction = event.target.closest('[data-learning-action]');
    if (createAction && createAction.dataset.learningAction === 'assignment-add') {
      const dialog = document.getElementById('ls-assignment-dialog');
      if (dialog) { dialog.showModal(); requestAnimationFrame(() => document.getElementById('ls-assignment-name')?.focus()); }
      return;
    }
    if (createAction && createAction.dataset.learningAction === 'assignment-close') {
      document.getElementById('ls-assignment-dialog')?.close();
      return;
    }
    if (createAction && createAction.dataset.learningAction === 'create-project-open') {
      const dialog = document.getElementById('ls-create-dialog');
      if (dialog) { dialog.showModal(); requestAnimationFrame(() => document.getElementById('ls-create-name')?.focus()); }
      return;
    }
    if (createAction && createAction.dataset.learningAction === 'create-project-close') {
      document.getElementById('ls-create-dialog')?.close();
      return;
    }
    const button = event.target.closest('[data-learning-action]');
    if (!button) return;
    const action = button.dataset.learningAction;
    const projectId = button.dataset.project || '';
    const mode = button.dataset.mode || 'quiz';
    if (action === 'import-set') {
      const picker = document.getElementById('ls-set-file');
      if (picker) picker.click();
      return;
    }

    if (action === 'open-czech' || action === 'czech-review' || action === 'czech-grammar') {
      show('Čeština');
      if (action === 'czech-grammar' || action === 'czech-review') requestAnimationFrame(function () {
        const panel = document.getElementById(action === 'czech-grammar' ? 'cz-practice' : 'cz-words');
        if (panel) { panel.open = true; panel.scrollIntoView({behavior:'smooth', block:'start'}); }
      });
      return;
    }
    if (action === 'open-studies') { setStudyProject(null); R = null; T2 = null; show('Studium'); return; }
    if (action === 'rename-imported-project') {
      const project = (Y.projects || []).find(item => String(item.id) === String(projectId));
      if (!project || !project.learningSet) return;
      const dialog = document.getElementById('ls-rename-dialog');
      const input = document.getElementById('ls-rename-name');
      const form = document.getElementById('ls-rename-form');
      if (!dialog || !input || !form) return;
      form.dataset.project = String(project.id);
      input.value = String(project.name || '').trim();
      dialog.showModal();
      requestAnimationFrame(() => { input.focus(); input.select(); });
      return;
    }
    if (action === 'rename-project-close') {
      document.getElementById('ls-rename-dialog')?.close();
      return;
    }
    if (action === 'delete-project') {
       const project = (Y.projects || []).find(item => String(item.id) === String(projectId));
       if (!project) return;
       const projectName = String(project.name || 'dieses Lernprojekt');
       if (!window.confirm('Lernprojekt „' + projectName + '“ wirklich löschen? Alle zugehörigen Lernkarten und Lernfortschritte werden ebenfalls gelöscht.')) return;
       const removedCardIds = new Set((Y.cards || []).filter(card => String(card.p) === String(projectId)).map(card => String(card.id)));
       Y.projects = (Y.projects || []).filter(item => String(item.id) !== String(projectId));
       Y.cards = (Y.cards || []).filter(card => String(card.p) !== String(projectId));
       Y.st = Y.st && typeof Y.st === 'object' ? Y.st : {};
       removedCardIds.forEach(id => { delete Y.st[id]; });
       S.study = S.study && typeof S.study === 'object' ? S.study : {};
       S.study.projects = Y.projects;
       S.study.cards = Y.cards;
       S.study.st = Y.st;
       if (String(P || '') === String(projectId)) {
         setStudyProject(null);
         R = null;
         T2 = null;
       }
       save();
       show('Studium');
       return;
     }
     if (action === 'open-project') { setStudyProject(projectId); R = null; T2 = null; show('Studium'); return; }
    if (action === 'study-exam') {
      setStudyProject(projectId || P); R = null; T2 = null; show('Studium');
      const project = (Y.projects || []).find(item => item.id === P);
      const exam = project && project.learningSet && project.learningSet.exams.find(item => String(item.id) === String(button.dataset.exam));
      if (project && exam) {
        const ids = new Set(exam.questionIds.map(String));
        const allCards = Y.cards;
        const previousSelection = SEL;
        SEL = '';
        const originalQuiz = String(exam.id || '').startsWith('exam-original-');
        const examCards = allCards.filter(card => String(card.p) === String(P) && ids.has(String(card.importedQuestionId)));
        Y.cards = examCards;
        start(originalQuiz ? 'quiz' : 'exam');
        Y.cards = allCards;
        SEL = previousSelection;
        if (R && originalQuiz) { R.mode = 'quiz'; R.list = examCards; R.i = 0; R.log = []; R.end = 0; R.multiSelected = []; }
        else if (R) R.end = Number(exam.durationMinutes) > 0 ? Date.now() + Number(exam.durationMinutes) * 60000 : Date.now() + 60 * 60000;
      } else if (P) start('exam');
      draw();
      return;
    }
    if (action === 'study-topic') {
      const project = (Y.projects || []).find(item => String(item.id) === String(projectId));
      const topic = project && project.learningSet && project.learningSet.topics.find(item => String(item.id) === String(button.dataset.topic));
      if (!project || !topic) return;
      const allCards = Y.cards;
      const previousSelection = SEL;
      SEL = '';
      Y.cards = allCards.filter(card => card.p === project.id && String(card.ch || '') === String(topic.title));
      setStudyProject(project.id); R = null; T2 = null; show('Studium');
      if (Y.cards.length) start('quiz');
      Y.cards = allCards; SEL = previousSelection;
      draw();
      return;
    }
    if (action === 'study-mode') {
      setStudyProject(projectId || (Y.projects[0] && Y.projects[0].id) || null);
      R = null; T2 = null; show('Studium');
      if (P) { start(mode); draw(); }
      return;
    }
  });

  document.addEventListener('input', function (event) {
    const field = event.target.closest('[data-open-practice-answer]');
    if (!field) return;
    const project = (Y.projects || []).find(item => String(item.id) === String(field.dataset.project));
    if (!project || !project.learningSet) return;
    project.learningSet.openAnswerPractice = project.learningSet.openAnswerPractice && typeof project.learningSet.openAnswerPractice === 'object' ? project.learningSet.openAnswerPractice : {};
    const previous = project.learningSet.openAnswerPractice[field.dataset.practiceId] || {};
    project.learningSet.openAnswerPractice[field.dataset.practiceId] = {...previous, answer:field.value, aiAssessment:null, updatedAt:new Date().toISOString()};
    save();
    const status = document.querySelector('[data-practice-status="' + field.dataset.practiceId + '"]');
    if (status) status.textContent = 'Saved automatically.';
    const card = field.closest('.ls-open-practice');
    const gradeButton = card && card.querySelector('[data-open-practice-grade]');
    if (gradeButton) gradeButton.disabled = !field.value.trim();
    const previousAssessment = card && card.querySelector('.ls-ai-assessment');
    if (previousAssessment) previousAssessment.remove();
  });
  document.addEventListener('change', function (event) {
    const field = event.target.closest('[data-open-practice-rating]');
    if (!field) return;
    const project = (Y.projects || []).find(item => String(item.id) === String(field.dataset.project));
    if (!project || !project.learningSet) return;
    project.learningSet.openAnswerPractice = project.learningSet.openAnswerPractice && typeof project.learningSet.openAnswerPractice === 'object' ? project.learningSet.openAnswerPractice : {};
    const previous = project.learningSet.openAnswerPractice[field.dataset.practiceId] || {};
    project.learningSet.openAnswerPractice[field.dataset.practiceId] = {...previous, rating:field.value, updatedAt:new Date().toISOString()};
    save();
  });

  document.addEventListener('click', function (event) {
    const button = event.target.closest('[data-learning-action="choose-project"]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!Y.projects.length) { setStudyProject(null); R = null; show('Studium'); return; }
    const mode = button.dataset.mode || 'quiz';
    const choices = Y.projects.filter(function (project) { return Y.cards.some(function (card) { return card.p === project.id && card.ok; }); });
    const project = choices[0] || Y.projects[0];
    setStudyProject(project.id); R = null; T2 = null; show('Studium'); start(mode); draw();
  }, true);
})();