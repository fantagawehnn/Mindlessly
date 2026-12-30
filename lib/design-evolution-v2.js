/* Mindlessly Design Evolution 2.0 — presentation-only layer.
   Keeps existing learning records, feed logic, navigation and actions intact. */
(function () {
  'use strict';
  if (typeof S !== 'object' || typeof views !== 'object') return;
  S.variant = ['social','playful','editorial','minimal'].includes(S.variant) ? S.variant : 'social';
  S.showKoru = S.showKoru !== false;

  const style = document.createElement('style');
  style.id = 'mindlessly-design-v2';
  style.textContent = `
  :root[data-variant="social"]{
    --bg:light-dark(#F3F5F9,#0B0D13);--fg:light-dark(#0F172A,#F8FAFC);
    --mute:light-dark(#5A657A,#9AA6BD);--line:light-dark(rgba(15,23,42,.10),rgba(255,255,255,.10));
    --card:light-dark(#FFFFFF,#141824);--surface:var(--card);
    --surface-2:light-dark(#EDF0F6,#1D2334);--buoy:light-dark(#E54B56,#FF5A5F);
    --coral:var(--buoy);--lavender:light-dark(#F5C9C4,#39242B);
    --lime:light-dark(#CDE5B8,#173C38);--sky:light-dark(#C8E4EE,#173B50);
    --shadow-soft:0 12px 32px rgba(0,0,0,.12);--radius-xl:22px;
  }
  :root[data-variant="playful"]{
    --bg:light-dark(#FFF9EE,#13111C);--fg:light-dark(#1E1B2E,#FFFDF9);
    --mute:light-dark(#645E7D,#C4BBD9);--line:light-dark(rgba(30,27,46,.12),rgba(255,255,255,.14));
    --card:light-dark(#FFFFFF,#1E1A2E);--surface:var(--card);
    --surface-2:light-dark(#FFF0D4,#2B2542);--buoy:light-dark(#D97706,#F59E0B);
    --coral:var(--buoy);--lavender:light-dark(#FFE0A6,#4A351C);
    --lime:light-dark(#D6EBC4,#23443A);--sky:light-dark(#CDE8F3,#203D53);
    --shadow-soft:0 14px 34px rgba(30,27,46,.12);--radius-xl:28px;
  }
  :root[data-variant="editorial"]{
    --bg:light-dark(#F6F2EA,#12110F);--fg:light-dark(#171512,#F6F2EA);
    --mute:light-dark(#5C564C,#B6AFA2);--line:light-dark(rgba(23,21,18,.14),rgba(246,242,234,.14));
    --card:light-dark(#FFFFFF,#1B1916);--surface:var(--card);
    --surface-2:light-dark(#ECE5D8,#26231E);--buoy:light-dark(#B87524,#E09F3E);
    --coral:var(--buoy);--lavender:light-dark(#EAD9BC,#3D3020);
    --lime:light-dark(#D9DFC3,#303923);--sky:light-dark(#D7E0E2,#27373B);
    --shadow-soft:0 8px 24px rgba(0,0,0,.10);--radius-xl:10px;
  }
  :root[data-variant="minimal"]{
    --bg:light-dark(#F8F8F9,#09090B);--fg:light-dark(#111113,#FAFAFA);
    --mute:light-dark(#686873,#9A9AA3);--line:light-dark(rgba(17,17,19,.10),rgba(255,255,255,.10));
    --card:light-dark(#FFFFFF,#121215);--surface:var(--card);
    --surface-2:light-dark(#F1F1F4,#1C1C21);--buoy:light-dark(#52525B,#E4E4E7);
    --coral:var(--buoy);--lavender:light-dark(#E8E8EC,#24242A);
    --lime:light-dark(#E4E4E7,#25252B);--sky:light-dark(#E5E7EB,#24242A);
    --shadow-soft:none;--radius-xl:14px;
  }
  body.immersive-feed .home-learning-feed section[data-c] .cover{justify-content:flex-start;padding:0 24px;border-radius:0}
  body.immersive-feed .home-learning-feed section[data-c] .cover:after{
    background:linear-gradient(180deg,rgba(0,0,0,.48) 0%,rgba(0,0,0,.20) 32%,rgba(0,0,0,.58) 58%,rgba(0,0,0,.96) 100%);
  }
  body.immersive-feed .home-learning-feed section[data-c] .cover h2{
    top:clamp(142px,22vh,218px);bottom:auto;left:24px;right:24px;
    max-width:calc(100% - 48px);font-size:clamp(2rem,8vw,3.2rem);
    line-height:1.04;text-wrap:balance;
  }
  body.immersive-feed .home-learning-feed section[data-c] .body{
    inset:48% 0 0;height:auto;max-height:none;min-height:0;
    padding:22px 84px calc(112px + env(safe-area-inset-bottom,0px)) 24px;
    background:linear-gradient(180deg,rgba(17,16,20,.20),rgba(17,16,20,.92) 24%,rgba(17,16,20,.98) 100%);
    overflow-y:auto;overscroll-behavior:contain;
  }
  body.immersive-feed .home-learning-feed section[data-c] .body .lead{font-size:clamp(1.05rem,4vw,1.3rem);line-height:1.4;max-width:680px;text-wrap:pretty}
  body.immersive-feed .home-learning-feed section[data-c] .body p:not(.lead){max-width:680px;font-size:.94rem;line-height:1.48}
  body.immersive-feed .home-learning-feed section[data-c] .body .actions{bottom:calc(16px + env(safe-area-inset-bottom,0px))}
  body.immersive-feed .home-learning-feed section[data-c] .cover .ill{top:8%;height:34%;opacity:.18}
  .home-learning-feed section[data-q],.home-learning-feed section[data-wq],.home-learning-feed section[data-czgcard]{
    justify-content:flex-start;padding:clamp(120px,20vh,190px) clamp(22px,6vw,58px) 110px;
  }
  .home-learning-feed section[data-q] h2,.home-learning-feed section[data-wq] h2,.home-learning-feed section[data-czgcard] h2{margin:14px 0 20px;max-width:760px;text-wrap:balance}
  .home-learning-feed .home-knowledge-story .library-entry-list{
    position:absolute;z-index:3;top:clamp(118px,18vh,170px);left:18px;right:18px;
    bottom:calc(92px + env(safe-area-inset-bottom,0px));overflow:auto;
  }
  .ls-upcoming-item{
    display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;
    gap:10px;min-width:150px;min-height:112px;margin:0;padding:13px 14px;
    border-radius:17px;background:var(--surface);border:1px solid var(--line);
  }
  .ls-upcoming-item>span{margin-top:auto;padding-top:7px;font-weight:700}
  .ls-assignment-section .ls-upcoming-item{flex:1 1 155px}
  .ls-assignment-section .ls-upcoming-item strong{font-size:.84rem;line-height:1.3}
  .ls-assignment-section .ls-upcoming-item small{font-size:.68rem}
  .ls-assignment-section .ls-upcoming-item>span{font-size:.67rem}
  .ls-dashboard .ls-upcoming-item{width:calc(50% - 5px)}
  .ls-dashboard .ls-upcoming-item-list{display:flex;gap:9px;overflow-x:auto;scrollbar-width:none}
  .ls-dashboard .ls-upcoming-item-list::-webkit-scrollbar{display:none}
  .ls-feed-section:has(.ls-upcoming-item){display:flex;flex-wrap:wrap;align-items:stretch;gap:9px}
  .ls-feed-section:has(.ls-upcoming-item)>.ls-feed-section-head{flex:0 0 100%;width:100%;margin-bottom:2px}
  .ls-feed-section:has(.ls-upcoming-item)>.ls-upcoming-item{flex:1 1 155px;max-width:calc(50% - 5px)}
  .library-media-card{overflow:hidden;border-radius:var(--radius-xl,22px)}
  .library-cover{min-height:76px;display:grid;place-items:center;position:relative}
  .library-cover:not(:has(img)){padding:18px 14px}
  .library-cover:not(:has(img)) span{font-size:.68rem;font-weight:850;letter-spacing:.14em}
  .library-media-content h3{line-height:1.2;text-wrap:balance}
  .library-entry-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:.66rem;font-weight:800;letter-spacing:.07em}
  .library-entry-details summary{font-weight:750}
  .pr-v2-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin:0 0 14px}
  .pr-v2-metric{min-width:0;padding:15px 14px;border:1px solid var(--line);border-radius:var(--radius-xl,22px);background:var(--surface)}
  .pr-v2-metric strong{display:block;font:clamp(1.35rem,4vw,2rem)/1.08 "Young Serif",Georgia,serif;letter-spacing:-.03em}
  .pr-v2-metric span{display:block;margin-top:5px;color:var(--mute);font-size:.7rem;line-height:1.25}
  .pr-v2-koru{display:flex;align-items:center;gap:13px;padding:14px 16px;margin:0 0 14px;border-radius:var(--radius-xl,22px);background:var(--surface-2);border:1px solid var(--line)}
  .pr-v2-koru-mark{width:42px;height:42px;flex:0 0 42px;display:grid;place-items:center;border-radius:14px;background:var(--lime);color:var(--fg)}
  .pr-v2-koru-copy{min-width:0;flex:1}.pr-v2-koru-copy strong{display:block;font-size:.9rem}
  .pr-v2-koru-copy small{display:block;margin-top:2px;color:var(--mute);font-size:.72rem}
  .pr-v2-koru button{margin:0;padding:7px 10px;min-height:34px;font-size:.7rem}
  .pr-v2-design{padding:15px;margin:0 0 14px;border:1px solid var(--line);border-radius:var(--radius-xl,22px);background:var(--surface)}
  .pr-v2-design-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:11px}
  .pr-v2-design-head h2{font-size:1rem;margin:0}
  .pr-v2-variants{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
  .pr-v2-variants button{margin:0;min-width:0;padding:9px 5px;min-height:39px;font-size:.68rem;line-height:1.2;border-radius:12px}
  .pr-v2-variants button[aria-pressed="true"]{background:var(--fg);color:var(--bg);border-color:var(--fg)}
  .profile-redesign .pr-head{align-items:center}
  .profile-redesign .pr-head h1{font-size:clamp(2rem,7vw,2.8rem)}
  .profile-redesign .pr-summary{display:none}
  .profile-redesign .pr-card{border-radius:var(--radius-xl,22px)}
  @media(max-width:620px){
    body.immersive-feed .home-learning-feed section[data-c] .cover h2{top:clamp(132px,20vh,190px);font-size:clamp(1.9rem,8vw,2.65rem)}
    body.immersive-feed .home-learning-feed section[data-c] .body{inset:46% 0 0;padding:20px 76px calc(108px + env(safe-area-inset-bottom,0px)) 20px}
    .pr-v2-metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .pr-v2-metric{padding:13px}.pr-v2-design{padding:13px}
    .pr-v2-variants{grid-template-columns:repeat(2,minmax(0,1fr))}
  }
  @media(min-width:900px){
    body.immersive-feed .home-learning-feed section[data-c] .cover h2{top:clamp(170px,24vh,250px);left:clamp(44px,7vw,110px);right:110px;max-width:900px}
    body.immersive-feed .home-learning-feed section[data-c] .body{left:clamp(44px,7vw,110px);right:0;width:auto;padding-left:0;max-width:900px}
  }
  .ls-colorful .ls-dashboard-stats>div:nth-child(1){background:var(--lavender);color:var(--fg)}
  .ls-colorful .ls-dashboard-stats>div:nth-child(2){background:var(--surface-2);color:var(--fg)}
  .ls-colorful .ls-dashboard-stats>div:nth-child(3){background:var(--lime);color:var(--fg)}
  .ls-colorful .ls-dashboard-stats strong,.ls-colorful .ls-dashboard-stats span{color:var(--fg)}
  .ls-colorful .ls-exam-card:nth-child(4n+1){background:var(--lavender);color:var(--fg)}
  .ls-colorful .ls-exam-card:nth-child(4n+2){background:var(--surface-2);color:var(--fg)}
  .ls-colorful .ls-exam-card:nth-child(4n+3){background:var(--lime);color:var(--fg)}
  .ls-colorful .ls-exam-card:nth-child(4n){background:var(--sky);color:var(--fg)}
  .ls-colorful .ls-exam-card .ls-feed-label,.ls-colorful .ls-exam-card .ls-exam-breakdown,.ls-colorful .ls-exam-date small{color:var(--mute);opacity:1}
  .ls-colorful .ls-exam-track{background:var(--line)}
  .ls-colorful .ls-exam-track i{background:var(--buoy)}
  .ls-colorful .ls-review-study{background:var(--lavender);color:var(--fg)}
  .ls-colorful .ls-review-czech{background:var(--lime);color:var(--fg)}
  .ls-colorful .ls-review-card small{color:var(--mute);opacity:1}
  .ls-colorful .ls-upcoming-item{background:var(--surface-2);color:var(--fg);border:1px solid var(--line)}
  .ls-colorful .ls-upcoming-item small,.ls-colorful .ls-upcoming-item>span{color:var(--mute);opacity:1}
  .ls-colorful .ls-feed-area-study{background:var(--lavender);color:var(--fg)}
  .ls-colorful .ls-feed-area-language{background:var(--lime);color:var(--fg)}
  .ls-colorful .ls-empty-color{background:var(--lavender);color:var(--fg)}
  .ls-colorful .ls-empty-color button{background:var(--surface);color:var(--fg)}
  .md-shell .md-discover-heading{display:flex;align-items:center;justify-content:space-between;gap:14px}
  .md-search-toggle{width:46px;height:46px;min-width:46px;min-height:46px;padding:0;margin:0;border-radius:50%;display:grid;place-items:center;font-size:1.55rem;background:var(--surface);border:1px solid var(--line);color:var(--fg)}
  .md-main-search{align-items:center;margin:0 0 14px}
  .md-main-search input{flex:1}
  .md-main-search button{min-width:42px}
  .md-discover-main-stream{display:grid;gap:14px;margin-top:8px}
  .md-discover-main-stream .md-book,.md-discover-main-stream .md-card,.md-discover-main-stream .md-impulse{border-radius:var(--radius-xl,22px);box-shadow:var(--shadow-soft)}
  .md-discover-topics{margin-top:28px;padding-top:18px;border-top:1px solid var(--line)}
  .md-discover-topics h3{font-size:1.2rem;margin:0 0 12px}
  .md-book-chapters>div,.library-chapters{display:grid;gap:8px;margin-top:10px}
  .md-book-chapters details,.library-chapters details{padding:9px 11px;border:1px solid var(--line);border-radius:12px;background:var(--surface-2)}
  .md-book-chapters details p,.library-chapters details p{margin:8px 0 0}
  .ls-assignment-section{display:flex;flex-wrap:wrap;align-items:stretch;gap:9px}
  .ls-assignment-section>.ls-section-head{flex:0 0 100%;width:100%;margin-bottom:2px}
  .ls-assignment-section>.ls-upcoming-item{flex:1 1 155px;max-width:calc(50% - 5px)}
  @media(max-width:420px){.ls-assignment-section>.ls-upcoming-item{max-width:none;flex-basis:100%}}
  `;
  document.head.appendChild(style);

  function applyDesign(){
    document.documentElement.dataset.variant = S.variant;
    if (typeof hd === 'function') hd();
  }
  applyDesign();

  const previousProfile = views.Ich;
  if (typeof previousProfile === 'function') {
    views.Ich = function () {
      let html = previousProfile();
      const start = html.indexOf('<header class="pr-head">');
      const summaryStart = html.indexOf('<section class="pr-summary">', start);
      const summaryEnd = html.indexOf('</section>', summaryStart) + '</section>'.length;
      if (start >= 0 && summaryStart >= 0 && summaryEnd > summaryStart) {
        const saved = Object.values(S.save || {}).filter(Boolean).length;
        const goal = Math.max(1, Number(S.goal) || 10);
        const done = Number(S.n) || 0;
        const koru = S.showKoru
          ? '<section class="pr-v2-koru"><span class="pr-v2-koru-mark" aria-hidden="true">✦</span><div class="pr-v2-koru-copy"><strong>Koru · Dein Begleiter</strong><small>Ein kleiner Schritt zählt. Bleib neugierig und entwickle dich weiter.</small></div><button type="button" data-design-koru aria-pressed="true">Aktiv</button></section>'
          : '<section class="pr-v2-koru"><span class="pr-v2-koru-mark" aria-hidden="true">✦</span><div class="pr-v2-koru-copy"><strong>Koru · Dein Begleiter</strong><small>Der Begleiter ist derzeit ausgeblendet.</small></div><button type="button" data-design-koru aria-pressed="false">Aktivieren</button></section>';
        const variants = [['social','Social'],['playful','Playful'],['editorial','Editorial'],['minimal','Minimal']];
        const replacement =
          '<header class="pr-head"><div><h1>Dein Profil</h1><p>Dein Lernweg auf einen Blick.</p></div><span class="pr-level">Level '+level()+' · '+(Number(S.pts)||0).toLocaleString('de-DE')+' XP</span></header>'+
          '<section class="pr-v2-metrics">'+
            '<div class="pr-v2-metric"><strong>'+(Number(S.pts)||0).toLocaleString('de-DE')+'</strong><span>XP gesamt</span></div>'+
            '<div class="pr-v2-metric"><strong>'+streak()+'</strong><span>Tage Lernserie</span></div>'+
            '<div class="pr-v2-metric"><strong>'+done+'/'+goal+'</strong><span>Tagesziel</span></div>'+
            '<div class="pr-v2-metric"><strong>'+saved+'</strong><span>Gespeichert</span></div>'+
          '</section>'+koru+
          '<section class="pr-v2-design"><div class="pr-v2-design-head"><h2>Designvariante</h2><small>Direkt ausprobieren</small></div><div class="pr-v2-variants">'+
          variants.map(([id,label])=>'<button type="button" data-design-variant="'+id+'" aria-pressed="'+(S.variant===id)+'">'+label+'</button>').join('')+
          '</div></section>';
        html = html.slice(0,start) + replacement + html.slice(summaryEnd);
      }
      return html;
    };
  }

  document.addEventListener('click', function (event) {
    const variant = event.target.closest('[data-design-variant]');
    if (variant) {
      S.variant = variant.dataset.designVariant;
      if (typeof save === 'function') save();
      applyDesign();
      if (typeof show === 'function') show('Ich', {replace:true});
      return;
    }
    const koru = event.target.closest('[data-design-koru]');
    if (koru) {
      S.showKoru = !S.showKoru;
      if (typeof save === 'function') save();
      if (typeof show === 'function') show('Ich', {replace:true});
    }
  });
})();