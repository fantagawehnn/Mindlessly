/* Mindlessly Social Knowledge Design v4
   App-wide presentation layer inspired by visual micro-learning and social feeds.
   Deliberately presentation-only: no records, navigation, learning logic or actions are changed. */
(() => {
  'use strict';
  if (document.getElementById('mindlessly-social-knowledge-v4')) return;

  const style = document.createElement('style');
  style.id = 'mindlessly-social-knowledge-v4';
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

    :root {
      color-scheme: light dark;
      --v4-cream:#F2EEE6;
      --v4-sand:#E5DDD2;
      --v4-espresso:#382F2C;
      --v4-violet:#8264AD;
      --v4-crimson:#BE5264;
      --v4-blue:#5888B0;
      --bg:light-dark(#F2EEE6,#211E20);
      --fg:light-dark(#382F2C,#F2EEE6);
      --mute:light-dark(#796D66,#B9AAA0);
      --line:light-dark(#D8CFC3,rgba(242,238,230,.13));
      --card:light-dark(#FAF8F3,#2B2627);
      --surface:var(--card);
      --surface-2:light-dark(#EAE3D9,#383132);
      --buoy:light-dark(#8264AD,#A991C8);
      --coral:var(--buoy);
      --lavender:light-dark(#E7DFF0,#43384D);
      --rose:light-dark(#F0DDDF,#4B3338);
      --lime:light-dark(#E2E6D9,#343C32);
      --sky:light-dark(#DCE7EF,#303D48);
      --butter:light-dark(#EFE5D4,#433B30);
      --v4-font-ui:'Manrope','Instrument Sans',system-ui,sans-serif;
      --v4-font-body:'DM Sans','Instrument Sans',system-ui,sans-serif;
      --shadow-soft:0 7px 22px rgba(56,47,44,.055);
      --radius-xl:22px;
      --radius-lg:18px;
    }
    :root[data-theme="light"] {
      color-scheme:light;
      --bg:#F2EEE6;--fg:#382F2C;--mute:#796D66;--line:#D8CFC3;
      --card:#FAF8F3;--surface:#FAF8F3;--surface-2:#EAE3D9;--buoy:#8264AD;--coral:#8264AD;
      --lavender:#E7DFF0;--rose:#F0DDDF;--lime:#E2E6D9;--sky:#DCE7EF;--butter:#EFE5D4;
    }
    :root[data-theme="dark"] {
      color-scheme:dark;
      --bg:#211E20;--fg:#F2EEE6;--mute:#B9AAA0;--line:rgba(242,238,230,.13);
      --card:#2B2627;--surface:#2B2627;--surface-2:#383132;--buoy:#A991C8;--coral:#A991C8;
      --lavender:#43384D;--rose:#4B3338;--lime:#343C32;--sky:#303D48;--butter:#433B30;
    }

    html,body,button,input,select,textarea {font-family:var(--v4-font-body)!important}
    body {background:var(--bg)!important;color:var(--fg)!important;font-size:15px;line-height:1.55}
    h1,h2,h3,h4,h5,h6,.brand,.big,.metric,.ls-xp,.pr-xp,.pr-goal strong,.pr-total strong {
      font-family:var(--v4-font-ui)!important;font-weight:750!important;letter-spacing:-.035em;
    }
    h1,h2,h3 {color:var(--fg)}
    p {line-height:1.58}
    button,input,select,textarea {border-color:var(--line);border-radius:13px}
    button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible {
      outline:3px solid color-mix(in srgb,var(--buoy) 72%,transparent);outline-offset:3px;
    }
    .card,.dash-card,.library-entry-list>article,.profile-section,.ls-project {
      background:var(--surface);border-color:var(--line);box-shadow:none;
    }

    /* Shared app shell and navigation */
    #hd {background:var(--bg);color:var(--fg);border-color:var(--line)}
    #hd .brand,.brand {font-family:var(--v4-font-ui)!important;font-weight:800!important;letter-spacing:-.06em}
    #hd i {background:var(--buoy)}
    #nav {background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(16px);border-color:var(--line)}
    #nav button {color:var(--mute);font-family:var(--v4-font-ui)!important;font-weight:650}
    #nav button.on {background:color-mix(in srgb,var(--buoy) 13%,transparent);color:var(--buoy)}
    #nav .ic {stroke-width:1.8}
    .subnav button,.md-tabs button,.discover-feed-filters button,.library-topics button {
      background:var(--surface);color:var(--mute);border:1px solid var(--line);box-shadow:none;
    }
    .subnav button.on,.md-tabs button.active,.discover-feed-filters button.active,.library-topics button.on {
      background:var(--fg);color:var(--bg);border-color:var(--fg);
    }
    .page-scroll,.pad {color:var(--fg)}
    .page-inner {gap:18px}

    /* Start: personal social feed, with content-led rather than dashboard surfaces */
    .social-home {max-width:1060px;padding:8px 0 42px}
    .social-greeting h2 {font:800 clamp(2rem,7vw,3.35rem)/1.04 var(--v4-font-ui)!important;letter-spacing:-.055em}
    .social-eyebrow,.social-label {color:var(--mute);letter-spacing:.1em}
    .social-feature {
      min-height:250px;padding:clamp(22px,4vw,36px);border-radius:22px;
      background:var(--surface)!important;color:var(--fg)!important;
      border:1px solid var(--line);box-shadow:none;
    }
    .social-feature:after {width:190px;height:190px;right:-60px;top:-95px;background:var(--lavender);opacity:.85}
    .social-feature:before {width:90px;height:90px;right:95px;bottom:-60px;background:var(--rose);opacity:.85}
    .social-feature h3 {font:800 clamp(1.9rem,5.8vw,3.1rem)/1.05 var(--v4-font-ui)!important;color:var(--fg)!important;max-width:700px}
    .social-feature p,.social-feature .social-label,.social-feature-meta {color:var(--mute)!important}
    .social-feature button {background:var(--fg);color:var(--bg);border:0;border-radius:999px}
    .social-row-head h3 {font:750 1.2rem/1.2 var(--v4-font-ui)!important}
    .social-row-head a,.social-text-link {color:var(--buoy)}
    .social-topics button {background:var(--surface)!important;color:var(--fg)!important;border:1px solid var(--line);box-shadow:none}
    .social-topics button:focus-visible,.social-topics button.on {background:var(--lavender)!important;color:var(--fg)!important;border-color:var(--buoy)}
    .social-quick-grid {gap:10px}
    .social-quick {background:var(--surface)!important;color:var(--fg)!important;border:1px solid var(--line);border-top:3px solid var(--buoy);border-radius:18px;box-shadow:none;min-height:138px}
    .social-quick.word {border-top-color:var(--v4-violet)}
    .social-quick.challenge {border-top-color:var(--v4-crimson)}
    .social-quick h3,.social-quick p {color:var(--fg)!important;opacity:1}
    .social-quick button {background:var(--surface-2)!important;color:var(--fg)!important;border:0;border-radius:999px}
    .social-stat {background:var(--surface);border-color:var(--line);border-radius:15px;box-shadow:none}
    .social-stat b {font:750 1.55rem/1.15 var(--v4-font-ui)!important}
    .social-search input {background:var(--surface);border-color:var(--line)}

    /* Start: bind the Social Knowledge visual system to the actual mm-start markup. */
    .mm-start {max-width:1060px;padding:8px 12px 42px;color:var(--fg)}
    .mm-start-head {margin:8px 0 22px;align-items:flex-end}
    .mm-start-head h1 {font:800 clamp(2rem,7vw,3.2rem)/1.04 var(--v4-font-ui)!important;letter-spacing:-.055em;color:var(--fg)}
    .mm-start-head p,.mm-start-label {color:var(--mute)!important}
    .mm-start-label {font:700 .68rem var(--v4-font-ui);letter-spacing:.11em}
    .mm-start-tasks {gap:10px;margin-bottom:26px}
    .mm-start-task {background:var(--surface)!important;color:var(--fg)!important;border:1px solid var(--line)!important;border-radius:17px!important;box-shadow:none!important;min-height:112px;padding:15px}
    .mm-start-task strong {font:800 clamp(1.45rem,4vw,1.8rem)/1 var(--v4-font-ui)!important;letter-spacing:-.04em}
    .mm-start-task span {color:var(--mute)!important;font-family:var(--v4-font-body)}
    .mm-start-task em {color:var(--buoy)!important;font-family:var(--v4-font-ui)}
    .mm-start-section {margin:25px 0}
    .mm-start-section-head h2 {font:750 1.35rem/1.15 var(--v4-font-ui)!important;letter-spacing:-.03em}
    .mm-start-section-head button {color:var(--buoy)!important;font-family:var(--v4-font-ui)}
    .mm-inspiration-row {gap:12px}
    .mm-inspiration {background:var(--surface)!important;color:var(--fg)!important;border:1px solid var(--line)!important;border-radius:17px!important;box-shadow:none!important}
    .mm-inspiration-art {background:var(--surface-2)!important}
    .mm-inspiration-copy {padding:13px}
    .mm-inspiration-copy strong {font:700 1rem/1.25 var(--v4-font-ui)!important;letter-spacing:-.02em}
    .mm-inspiration-copy small {color:var(--mute)!important}
    .mm-start-shortcuts {gap:10px}
    .mm-start-shortcut {background:var(--surface)!important;color:var(--fg)!important;border:1px solid var(--line)!important;border-radius:17px!important;box-shadow:none!important}
    .mm-start-shortcut strong {font:750 1.08rem/1.2 var(--v4-font-ui)!important}
    .mm-start-shortcut span {color:var(--mute)!important}
    @media(max-width:620px) {
      .mm-start {padding:4px 0 32px}
      .mm-start-task {min-height:100px;padding:11px}
      .mm-inspiration-row {gap:9px}
      .mm-inspiration-art {height:104px}
      .mm-inspiration-copy {padding:10px}
      .mm-inspiration-copy strong {font-size:.9rem}
    }

        /* Entdecken: visual micro-learning with varied neutral post surfaces */
    .md-shell {max-width:1080px}
    .md-top h1 {font:800 clamp(2.3rem,7vw,3.5rem)/1.03 var(--v4-font-ui)!important;letter-spacing:-.06em}
    .md-section h2 {font:800 clamp(1.8rem,5vw,2.7rem)/1.08 var(--v4-font-ui)!important}
    .md-grid,.md-impulse-list {gap:14px}
    .md-card,.md-impulse,.md-book {
      background:var(--surface)!important;color:var(--fg)!important;
      border:1px solid var(--line)!important;border-radius:18px!important;box-shadow:none!important;
    }
    .md-card {padding:clamp(17px,3vw,24px);border-top:3px solid var(--buoy)!important}
    .md-card:nth-child(3n+2) {border-top-color:var(--v4-crimson)!important}
    .md-card:nth-child(3n) {border-top-color:var(--v4-blue)!important}
    .md-card h3,.md-impulse h3,.md-book h3 {font:750 clamp(1.2rem,3vw,1.65rem)/1.16 var(--v4-font-ui)!important;color:var(--fg)!important}
    .md-card p,.md-impulse p,.md-book p {color:var(--fg);opacity:.82}
    .md-meta,.md-impulse .md-meta,.md-impulse .md-source {color:var(--buoy)!important;opacity:1}
    .md-impulse {border-top:3px solid var(--v4-crimson)!important}
    .md-impulse:nth-child(3n+2) {border-top-color:var(--v4-violet)!important}
    .md-impulse:nth-child(3n) {border-top-color:var(--v4-blue)!important}
    .md-book {padding:16px}
    .md-book-cover {box-shadow:none;border:1px solid var(--line)}
    .md-save,.md-card .md-actions button,.md-impulse button {background:var(--surface-2)!important;color:var(--fg)!important;border:1px solid var(--line)}
    .md-toolbar input {background:var(--surface);border-color:var(--line)}
    .md-toolbar button {background:var(--buoy);color:#fff;border:0}
    .md-empty {background:var(--surface);border-color:var(--line)}

    /* Immersive discovery and Start learning stories */
    .home-learning-feed>section[data-c],.home-learning-feed>section[data-q],
    .home-learning-feed>section[data-wq],.home-learning-feed>section[data-czgcard],
    .home-learning-feed>section.home-knowledge-story {
      background:var(--bg)!important;color:var(--fg)!important;
    }
    .home-learning-feed>section[data-c] .cover {
      background:var(--surface-2)!important;color:var(--fg)!important;
      border-radius:0!important;
    }
    .home-learning-feed>section[data-c] .cover:after {
      background:linear-gradient(180deg,transparent 30%,color-mix(in srgb,var(--bg) 88%,transparent))!important;
    }
    .home-learning-feed>section[data-c] .body {color:var(--fg)!important}
    .home-learning-feed>section[data-c] .body>p:not(.lead) {color:var(--mute)!important}
    .home-learning-feed>section[data-c] .body .lead {color:var(--fg)!important}
    .home-learning-feed section[data-q],.home-learning-feed section[data-wq],
    .home-learning-feed section[data-czgcard] {background:var(--surface)!important}
    .home-learning-feed section[data-q] h2,.home-learning-feed section[data-wq] h2,
    .home-learning-feed section[data-czgcard] h2 {font-family:var(--v4-font-ui)!important;color:var(--fg)!important}
    .home-learning-feed section[data-q] button,.home-learning-feed section[data-wq] button,
    .home-learning-feed section[data-czgcard] button {
      background:var(--surface-2);color:var(--fg);border:1px solid var(--line);border-radius:13px;
    }
    .home-learning-feed .home-knowledge-story .library-entry-list>article.library-media-card {
      background:var(--surface);border:1px solid var(--line);border-radius:18px;
    }

    /* Lernen: clear practice workspace with Imprint-like visual learning elements */
    .learning-studio,.ls-study-hub {color:var(--fg)}
    .ls-heading h1,.ls-study-hub h1 {font:800 clamp(2rem,6vw,3rem)/1.05 var(--v4-font-ui)!important}
    .ls-heading h2,.ls-section-head h2,.ls-tile h3,.ls-project h3 {font-family:var(--v4-font-ui)!important}
    .ls-hero {gap:11px}
    .ls-hero-main,.ls-hero-side,.ls-czech {
      background:var(--surface)!important;color:var(--fg)!important;
      border:1px solid var(--line);border-top:3px solid var(--buoy);
      border-radius:18px;box-shadow:none;
    }
    .ls-hero-main h2,.ls-hero-main p,.ls-czech h3,.ls-czech p {color:var(--fg)!important;opacity:1}
    .ls-hero-main button,.ls-hero-side button,.ls-czech button {
      background:var(--surface-2)!important;color:var(--fg)!important;border:1px solid var(--line);border-radius:999px;
    }
    .ls-hero-side {border-top-color:var(--v4-crimson)}
    .ls-xp {font:800 2.4rem var(--v4-font-ui)!important}
    .ls-progress i,.pr-bar i {background:var(--buoy)}
    .ls-tile,.ls-project,.ls-study-project {
      background:var(--surface)!important;border:1px solid var(--line)!important;
      border-radius:16px!important;box-shadow:none!important;
    }
    .ls-tile:nth-child(n) {background:var(--surface)!important}
    .ls-tile:nth-child(3n+1) {border-top:3px solid var(--v4-violet)!important}
    .ls-tile:nth-child(3n+2) {border-top:3px solid var(--v4-crimson)!important}
    .ls-tile:nth-child(3n) {border-top:3px solid var(--v4-blue)!important}
    .ls-czech {border-top-color:var(--v4-blue)}
    .ls-pill {background:var(--surface-2);border-color:var(--line)}
    .ls-section {margin:22px 0}
    .ls-empty {border-color:var(--line);background:var(--surface)}

    /* Czech learning hub and study subsections */
    .cz-hub-hero,.cz-hub-review,.czech-bridge {
      background:var(--surface)!important;color:var(--fg)!important;
      border:1px solid var(--line)!important;border-top:3px solid var(--v4-blue)!important;
      border-radius:18px!important;box-shadow:none!important;
    }
    .cz-hub-hero h2,.cz-hub-hero h3,.cz-hub-review h2,.czech-bridge h2,
    .czech-bridge h3,.cz-hub-hero p,.cz-hub-review p,.czech-bridge p {color:var(--fg)!important;opacity:1}
    .cz-hub-section,.cz-hub-shortcuts>*,.cz-hub-section-body {border-color:var(--line)}
    .cz-hub-section summary {font-family:var(--v4-font-ui);font-weight:700}
    .cz-word {color:var(--v4-violet);border-color:var(--v4-violet)}

    /* Bibliothek: visual archive, neutral framework; imagery carries color */
    .library-page {max-width:1100px}
    .library-hero {color:var(--fg)}
    .library-hero h2 {font:800 clamp(2rem,6vw,2.8rem)/1.05 var(--v4-font-ui)!important}
    .library-total {background:var(--surface);border-color:var(--line);border-radius:15px}
    .library-tools input,.library-tools select {background:var(--surface);border-color:var(--line);border-radius:13px}
    .library-section>summary {font-family:var(--v4-font-ui);font-weight:750}
    .library-entry-list>article.library-media-card,.library-entry-list>article {
      background:var(--surface)!important;border:1px solid var(--line)!important;border-radius:16px!important;box-shadow:none!important;
    }
    .library-cover {background:var(--surface-2)!important;color:var(--fg)!important}
    .library-media-content h3,.library-entry-list h3 {font-family:var(--v4-font-ui)!important}
    .library-entry-tools button,.library-entry-tool-fields button {border-radius:999px}

    /* Profil: data remains calm and readable; accent is reserved for progress */
    .profile-redesign,.profile-section {color:var(--fg)}
    .pr-head h1 {font:800 clamp(2rem,6vw,3rem)/1.05 var(--v4-font-ui)!important}
    .pr-main,.pr-goal {
      background:var(--surface)!important;color:var(--fg)!important;
      border:1px solid var(--line)!important;border-top:3px solid var(--buoy)!important;
      border-radius:18px!important;box-shadow:none!important;
    }
    .pr-main h2,.pr-main p,.pr-goal strong {color:var(--fg)!important;opacity:1}
    .pr-card {background:var(--surface)!important;border:1px solid var(--line)!important;border-radius:16px!important;box-shadow:none!important}
    .pr-badge {background:var(--surface-2)!important;border-color:var(--line)!important}
    .pr-badge b {background:var(--lavender)!important;color:var(--fg)}
    .pr-settings details {border-color:var(--line)}

    /* Buttons, feedback, forms and accessibility */
    .btn-accent,.primary,.action-primary {background:var(--buoy);color:#fff;border-color:var(--buoy)}
    .btn-ghost,.secondary {background:var(--surface-2);color:var(--fg);border-color:var(--line)}
    .toast,#pop {background:var(--fg);color:var(--bg);box-shadow:0 8px 26px rgba(0,0,0,.16)}
    .meter i,.progress-line i {background:var(--buoy)}
    ::selection {background:color-mix(in srgb,var(--buoy) 28%,transparent)}
    @media(max-width:620px) {
      .social-home {padding-top:2px}
      .social-feature {min-height:230px;border-radius:18px}
      .social-quick {min-height:128px;padding:14px}
      .md-card,.md-impulse {border-radius:15px!important}
      .ls-hero {grid-template-columns:1fr}
      .pr-summary {grid-template-columns:1fr}
    }
    @media(min-width:900px) {
      .social-home,.md-shell,.library-page {padding-left:12px;padding-right:12px}
    }
    @media(prefers-reduced-motion:reduce) {
      *,*::before,*::after {scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}
    }
  `;
  document.head.appendChild(style);
})();
