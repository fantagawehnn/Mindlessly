/* Start Feed v5: natural, content-height cards; no viewport snapping. */
(()=>{'use strict';if(document.getElementById('mindlessly-start-feed-v5'))return;const s=document.createElement('style');s.id='mindlessly-start-feed-v5';s.textContent=`
body.immersive-feed{--home-header-space:0px;--home-nav-space:0px}
body.immersive-feed #hd{flex:0 0 58px!important;height:58px!important;min-height:58px!important;margin:0!important;padding:8px 18px!important;position:relative!important;background:var(--bg)!important;color:var(--fg)!important;pointer-events:auto!important;border-bottom:1px solid var(--line)}
body.immersive-feed #hd .header-progress,body.immersive-feed #hd .header-progress-label{display:flex!important;color:var(--mute)!important}
body.immersive-feed #nav{position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;flex:0 0 auto!important;width:100%!important;height:auto!important;min-height:0!important;padding:4px 8px calc(6px + env(safe-area-inset-bottom,0px))!important;background:var(--bg)!important;color:var(--fg)!important;border-top:1px solid var(--line)!important}
body.immersive-feed #nav button{color:var(--mute)!important}body.immersive-feed #nav button.on{background:color-mix(in srgb,var(--buoy) 13%,transparent)!important;color:var(--buoy)!important}
body.immersive-feed main.discover-mode{flex:1 1 auto!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;background:var(--bg)!important;color:var(--fg)!important;overflow-x:hidden!important;overflow-y:auto!important;scroll-snap-type:none!important;scroll-behavior:auto!important;overscroll-behavior-y:contain!important}
body.immersive-feed .home-learning-feed{display:block!important;width:100%!important;height:auto!important;min-height:0!important;max-width:none!important;margin:0!important;padding:0 0 28px!important;overflow:visible!important}
body.immersive-feed .home-learning-feed>section[data-c],body.immersive-feed .home-learning-feed>section[data-q],body.immersive-feed .home-learning-feed>section[data-wq],body.immersive-feed .home-learning-feed>section[data-czgcard],body.immersive-feed .home-learning-feed>section.home-study-review,body.immersive-feed .home-learning-feed>section.home-knowledge-story{display:block!important;position:relative!important;box-sizing:border-box!important;width:calc(100% - 28px)!important;max-width:820px!important;height:auto!important;min-height:0!important;max-height:none!important;flex:none!important;margin:12px auto!important;padding:0!important;overflow:hidden!important;border:1px solid var(--line)!important;border-radius:18px!important;scroll-snap-align:none!important;scroll-snap-stop:normal!important;background:var(--surface)!important;color:var(--fg)!important;box-shadow:none!important}
body.immersive-feed .home-learning-feed>section[data-c] .cover{position:relative!important;inset:auto!important;display:flex!important;width:100%!important;height:auto!important;min-height:190px!important;max-height:none!important;padding:28px 20px 20px!important;justify-content:flex-end!important;overflow:hidden!important;border-radius:0!important;background:var(--surface-2)!important;color:var(--fg)!important}
body.immersive-feed .home-learning-feed>section[data-c] .cover:after{display:none!important;content:none!important}
body.immersive-feed .home-learning-feed>section[data-c] .cover .ill{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;max-height:130px!important;min-height:80px!important;opacity:.78!important;margin:0 0 10px!important}
body.immersive-feed .home-learning-feed>section[data-c] .cover h2{position:relative!important;inset:auto!important;max-width:100%!important;margin:10px 0 0!important;font:800 clamp(1.45rem,5vw,2.2rem)/1.08 var(--v4-font-ui)!important;color:var(--fg)!important}
body.immersive-feed .home-learning-feed>section[data-c] .feed-format-kicker{position:static!important;align-self:flex-start!important;margin:0 0 12px!important;padding:5px 9px!important;border:1px solid var(--line)!important;border-radius:999px!important;background:var(--surface)!important;color:var(--buoy)!important;font-size:.64rem!important}
body.immersive-feed .home-learning-feed>section[data-c] .feed-topic-label{position:static!important;display:block!important;max-width:100%!important;margin:0 0 8px!important;padding:0!important;text-align:left!important;color:var(--mute)!important;text-shadow:none!important;font-size:.72rem!important}
body.immersive-feed .home-learning-feed>section[data-c] .cover small:not(.feed-image-credit){position:static!important;color:var(--mute)!important;margin:0 0 8px!important}
body.immersive-feed .home-learning-feed>section[data-c] .body{position:relative!important;inset:auto!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;padding:17px 20px 14px!important;background:var(--surface)!important;color:var(--fg)!important}
body.immersive-feed .home-learning-feed>section[data-c] .body .lead{color:var(--fg)!important;font:650 1.02rem/1.48 var(--v4-font-body)!important;margin:0 0 10px!important}
body.immersive-feed .home-learning-feed>section[data-c] .body>p:not(.lead){color:var(--mute)!important;font-size:.9rem!important;line-height:1.55!important}
body.immersive-feed .home-learning-feed>section[data-c] .body .actions{position:static!important;display:flex!important;justify-content:flex-start!important;margin:14px 0 0!important;padding:8px 0 0!important;background:none!important}
body.immersive-feed .home-learning-feed>section[data-c] .actions button,body.immersive-feed .home-learning-feed>section[data-c] .actions a{color:var(--fg)!important;background:var(--surface-2)!important;border:1px solid var(--line)!important}
body.immersive-feed .home-learning-feed>section[data-q],body.immersive-feed .home-learning-feed>section[data-wq],body.immersive-feed .home-learning-feed>section[data-czgcard],body.immersive-feed .home-learning-feed>section.home-study-review{padding:20px!important;overflow:visible!important}
body.immersive-feed .home-learning-feed>section[data-q] h2,body.immersive-feed .home-learning-feed>section[data-wq] h2,body.immersive-feed .home-learning-feed>section[data-czgcard] h2,body.immersive-feed .home-learning-feed>section.home-study-review h2{color:var(--fg)!important;font:800 clamp(1.2rem,4.4vw,1.65rem)/1.2 var(--v4-font-ui)!important;margin:7px 0 15px!important}
body.immersive-feed .home-learning-feed>section[data-q] button,body.immersive-feed .home-learning-feed>section[data-wq] button,body.immersive-feed .home-learning-feed>section[data-czgcard] button,body.immersive-feed .home-learning-feed>section.home-study-review button{width:100%;margin:0 0 8px!important;text-align:left!important;background:var(--surface-2)!important;color:var(--fg)!important;border:1px solid var(--line)!important;border-radius:13px!important}
body.immersive-feed .home-learning-feed>section.home-knowledge-story{padding:14px!important}body.immersive-feed .home-learning-feed>section.home-knowledge-story:after{display:none!important;content:none!important}
body.immersive-feed .home-learning-feed .home-knowledge-story .library-entry-list{position:relative!important;z-index:auto!important;width:100%!important;max-width:none!important;max-height:none!important;overflow:visible!important}
body.immersive-feed .home-learning-feed .home-knowledge-story .library-entry-list>article.library-media-card{display:grid!important;grid-template-columns:minmax(100px,30%) minmax(0,1fr)!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;overflow:hidden!important;border:0!important;border-radius:12px!important;background:var(--surface-2)!important;color:var(--fg)!important;box-shadow:none!important}
body.immersive-feed .home-learning-feed .home-knowledge-story .library-cover{min-height:150px!important;height:100%!important}body.immersive-feed .home-learning-feed .home-knowledge-story .library-media-content{max-height:none!important;overflow:visible!important;padding:13px!important}
body.immersive-feed .home-feed-end{max-width:820px;margin:12px auto;padding:0 14px;text-align:center}body.immersive-feed .home-feed-end button{border-radius:999px;background:var(--surface-2);color:var(--fg)}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c],
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-q],
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-wq],
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-czgcard],
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.home-study-review,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.home-knowledge-story{
  --fg:#302723;--mute:#62534b;--line:#c9bdb1;--surface:#fffefa;--surface-2:#e8dfd4;
  background:#fffefa!important;color:#302723!important;
  border-color:#c9bdb1!important;
  box-shadow:0 3px 14px rgba(56,47,44,.09)!important;
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .cover{
  background:#e8dfd4!important;color:#302723!important;
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .cover h2,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .body,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .body .lead,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-q] h2,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-wq] h2,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-czgcard] h2,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.home-study-review h2{
  color:#302723!important;
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .body>p:not(.lead),
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .cover small:not(.feed-image-credit),
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .feed-topic-label{
  color:#62534b!important;opacity:1!important;
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-q] button,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-wq] button,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-czgcard] button,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.home-study-review button{
  background:#f0e9e0!important;color:#302723!important;border-color:#c9bdb1!important;
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .actions button,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-c] .actions a{
  background:#f0e9e0!important;color:#302723!important;border-color:#c9bdb1!important;
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed .home-knowledge-story .library-entry-list>article.library-media-card{
  background:#f0e9e0!important;color:#302723!important;
}
@media(min-width:900px){body.immersive-feed #hd{margin-left:196px!important}body.immersive-feed main.discover-mode{height:calc(100dvh - 68px)!important;min-height:0!important;margin-left:196px!important;width:calc(100% - 196px)!important}body.immersive-feed #nav{position:fixed!important;left:0!important;top:0!important;bottom:0!important;width:180px!important;height:100dvh!important;flex-direction:column!important;justify-content:flex-start!important;padding:28px 12px!important;border-top:0!important;border-right:1px solid var(--line)!important}body.immersive-feed #nav button{flex:0 0 auto!important;min-height:52px!important;flex-direction:row!important;justify-content:flex-start!important;gap:12px!important;padding:10px 14px!important;font-size:.92rem!important}}
@media(max-width:480px){body.immersive-feed .home-learning-feed>section[data-c],body.immersive-feed .home-learning-feed>section[data-q],body.immersive-feed .home-learning-feed>section[data-wq],body.immersive-feed .home-learning-feed>section[data-czgcard],body.immersive-feed .home-learning-feed>section.home-study-review,body.immersive-feed .home-learning-feed>section.home-knowledge-story{width:calc(100% - 8px)!important;margin:8px auto!important}body.immersive-feed .home-learning-feed .home-knowledge-story .library-entry-list>article.library-media-card{grid-template-columns:92px minmax(0,1fr)!important}}
@media(prefers-reduced-motion:reduce){body.immersive-feed .home-learning-feed *{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}`;
 document.head.appendChild(s);
})();

/* Compact Start feed: teaser-first cards, small interactive learning prompts. */
(()=>{'use strict';
if(document.getElementById('mindlessly-start-feed-compact'))return;
const s=document.createElement('style');s.id='mindlessly-start-feed-compact';s.textContent=`
body.immersive-feed .home-learning-feed>section.home-feed-teaser{display:block!important;position:relative!important;width:calc(100% - 28px)!important;max-width:820px!important;height:auto!important;min-height:0!important;max-height:none!important;margin:9px auto!important;padding:0!important;overflow:hidden!important;border:1px solid var(--line)!important;border-radius:17px!important;background:var(--card)!important;color:var(--fg)!important;box-shadow:0 2px 10px rgba(40,32,55,.045)!important}
body.immersive-feed .home-feed-teaser-open{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:6px!important;width:100%!important;min-height:0!important;margin:0!important;padding:15px 17px!important;border:0!important;background:transparent!important;color:inherit!important;text-align:left!important;font:inherit!important;cursor:pointer!important}
body.immersive-feed .home-teaser-kicker{display:block!important;color:var(--buoy)!important;font-size:.64rem!important;font-weight:750!important;letter-spacing:.12em!important;text-transform:uppercase!important}
body.immersive-feed .home-teaser-kicker,body.immersive-feed .home-feed-teaser-open strong{position:static!important;max-width:100%!important}
body.immersive-feed .home-feed-teaser-open strong{font:500 clamp(1.12rem,4vw,1.42rem)/1.2 'Young Serif',Georgia,serif!important;color:var(--fg)!important}
body.immersive-feed .home-teaser-copy{display:block!important;color:var(--mute)!important;font-size:.88rem!important;line-height:1.42!important}
body.immersive-feed .home-teaser-byline{color:var(--mute)!important;font-size:.78rem!important}
body.immersive-feed .home-teaser-more{display:flex!important;align-items:center!important;gap:7px!important;margin-top:3px!important;color:var(--buoy)!important;font-size:.76rem!important;font-weight:700!important}
body.immersive-feed .home-feed-teaser-open:focus-visible{outline:3px solid var(--buoy)!important;outline-offset:-3px!important;border-radius:17px!important}
body.immersive-feed .home-learning-feed>section.home-study-review{width:calc(100% - 28px)!important;max-width:820px!important;height:auto!important;min-height:0!important;max-height:none!important;margin:9px auto!important;padding:15px 17px!important;border:1px solid var(--line)!important;border-radius:17px!important;background:var(--card)!important;color:var(--fg)!important;overflow:visible!important}
body.immersive-feed .home-study-review h2{font:500 1.12rem/1.28 'Young Serif',Georgia,serif!important;margin:5px 0 10px!important}
body.immersive-feed .home-study-review .home-study-kicker{font-size:.62rem!important;letter-spacing:.1em!important}
body.immersive-feed .home-study-review .home-study-meta{font-size:.75rem!important;margin:3px 0 7px!important;color:var(--mute)!important}
body.immersive-feed .home-study-review .home-study-reveal,body.immersive-feed .home-study-review .home-study-option{min-height:36px!important;padding:7px 11px!important;font-size:.78rem!important}
body.immersive-feed .home-learning-feed>section.grammar-feed-card{display:block!important;width:calc(100% - 28px)!important;max-width:820px!important;height:auto!important;min-height:0!important;max-height:none!important;margin:9px auto!important;padding:14px 16px!important;border:1px solid var(--line)!important;border-radius:17px!important;background:var(--card)!important;color:var(--fg)!important;overflow:visible!important}
body.immersive-feed .grammar-feed-card h2{font:500 1.1rem/1.3 'Young Serif',Georgia,serif!important;margin:5px 0 9px!important}
body.immersive-feed .grammar-feed-card button{display:inline-flex!important;width:auto!important;min-height:34px!important;margin:3px 5px 3px 0!important;padding:6px 11px!important;border:1px solid var(--line)!important;border-radius:10px!important;background:var(--bg)!important;color:var(--fg)!important;font-size:.78rem!important}
.home-discover-detail{width:100%;max-width:900px;margin:0 auto;padding:12px 14px 36px}
.home-detail-back{display:inline-flex!important;min-height:40px!important;margin:0 0 14px!important;padding:7px 12px!important;border:1px solid var(--line)!important;border-radius:999px!important;background:var(--card)!important;color:var(--fg)!important;font-size:.82rem!important}
.home-discover-detail>section[data-c]{width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;border-radius:18px!important;overflow:visible!important}
.home-discover-detail>article.library-media-card{display:grid!important;grid-template-columns:minmax(90px,28%) minmax(0,1fr)!important;max-width:100%!important}
@media(max-width:480px){body.immersive-feed .home-learning-feed>section.home-feed-teaser,body.immersive-feed .home-learning-feed>section.home-study-review,body.immersive-feed .home-learning-feed>section.grammar-feed-card{width:calc(100% - 8px)!important;margin:7px auto!important}body.immersive-feed .home-feed-teaser-open{padding:13px 14px!important}}
`;document.head.appendChild(s);
})();


/* Start feed final layout override: neutralize legacy full-screen card dimensions. */
(()=>{'use strict';
const id='mindlessly-start-feed-layout-final';if(document.getElementById(id))return;
const s=document.createElement('style');s.id=id;s.textContent=`
body.immersive-feed main.discover-mode .home-learning-feed{display:block!important;width:100%!important;height:auto!important;min-height:0!important;max-width:none!important;padding:8px 0 30px!important;overflow:visible!important}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser[data-c],
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 box-sizing:border-box!important;display:block!important;position:relative!important;
 width:calc(100% - 32px)!important;max-width:740px!important;
 height:auto!important;min-height:0!important;max-height:none!important;flex:none!important;
 margin:12px auto!important;padding:0!important;border-radius:22px!important;
 overflow:hidden!important;scroll-snap-align:none!important;scroll-snap-stop:normal!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser[data-c]{
 background:color-mix(in srgb,#8264ad 11%,var(--card))!important;
 border:1px solid color-mix(in srgb,#8264ad 24%,var(--line))!important;
 box-shadow:0 5px 18px rgba(44,34,52,.075)!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser:nth-of-type(4n+2){background:color-mix(in srgb,#5888b0 11%,var(--card))!important;border-color:color-mix(in srgb,#5888b0 24%,var(--line))!important}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser:nth-of-type(4n+3){background:color-mix(in srgb,#be5264 10%,var(--card))!important;border-color:color-mix(in srgb,#be5264 23%,var(--line))!important}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser:nth-of-type(4n){background:color-mix(in srgb,#b89b70 13%,var(--card))!important;border-color:color-mix(in srgb,#b89b70 25%,var(--line))!important}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser .home-feed-teaser-open{width:100%!important;min-height:0!important;padding:17px 18px!important}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review{padding:18px!important;background:color-mix(in srgb,#8264ad 12%,var(--card))!important}
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{padding:18px!important;background:color-mix(in srgb,#5888b0 13%,var(--card))!important}
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq]{padding:18px!important;background:color-mix(in srgb,#be5264 10%,var(--card))!important}
@media(max-width:480px){
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser[data-c],
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
 body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{width:calc(100% - 32px)!important;margin:10px 16px!important}
}
`;document.head.appendChild(s);
})();

/* Start feed card polish: inset editorial cards with restrained topic color. */
(()=>{'use strict';
const id='mindlessly-start-feed-card-polish';if(document.getElementById(id))return;
const s=document.createElement('style');s.id=id;s.textContent=`
body.immersive-feed .home-learning-feed>section.home-feed-teaser,
body.immersive-feed .home-learning-feed>section.home-study-review,
body.immersive-feed .home-learning-feed>section.grammar-feed-card,
body.immersive-feed .home-learning-feed>section[data-q],
body.immersive-feed .home-learning-feed>section[data-wq],
body.immersive-feed .home-learning-feed>section[data-czgcard]{
 width:calc(100% - 32px)!important;max-width:740px!important;
 margin:14px auto!important;border-radius:24px!important;
 border:1px solid color-mix(in srgb,var(--buoy) 13%,var(--line))!important;
 box-shadow:0 5px 18px rgba(44,34,52,.075)!important;
}
body.immersive-feed .home-learning-feed>section.home-feed-teaser{background:var(--card)!important}
body.immersive-feed .home-learning-feed>section.home-feed-teaser:nth-of-type(4n+1){background:color-mix(in srgb,#8264ad 10%,var(--card))!important}
body.immersive-feed .home-learning-feed>section.home-feed-teaser:nth-of-type(4n+2){background:color-mix(in srgb,#5888b0 10%,var(--card))!important}
body.immersive-feed .home-learning-feed>section.home-feed-teaser:nth-of-type(4n+3){background:color-mix(in srgb,#be5264 9%,var(--card))!important}
body.immersive-feed .home-learning-feed>section.home-feed-teaser:nth-of-type(4n){background:color-mix(in srgb,#b89b70 12%,var(--card))!important}
body.immersive-feed .home-feed-teaser-open{padding:18px 19px!important;gap:8px!important}
body.immersive-feed .home-feed-teaser-open strong{font-size:clamp(1.18rem,4vw,1.5rem)!important}
body.immersive-feed .home-learning-feed>section.home-study-review{background:color-mix(in srgb,#8264ad 12%,var(--card))!important;padding:19px 20px!important}
body.immersive-feed .home-learning-feed>section.grammar-feed-card,
body.immersive-feed .home-learning-feed>section[data-czgcard]{background:color-mix(in srgb,#5888b0 13%,var(--card))!important;padding:18px 19px!important}
body.immersive-feed .home-learning-feed>section[data-q],
body.immersive-feed .home-learning-feed>section[data-wq]{background:color-mix(in srgb,#be5264 10%,var(--card))!important;padding:19px 20px!important}
body.immersive-feed .home-learning-feed>section.home-study-review button,
body.immersive-feed .home-learning-feed>section.grammar-feed-card button,
body.immersive-feed .home-learning-feed>section[data-q] button,
body.immersive-feed .home-learning-feed>section[data-wq] button,
body.immersive-feed .home-learning-feed>section[data-czgcard] button{
 border-radius:14px!important;background:color-mix(in srgb,var(--bg) 62%,var(--card))!important;
 border:1px solid color-mix(in srgb,var(--fg) 10%,transparent)!important;
}
body.immersive-feed .home-learning-feed>section.home-feed-teaser,
body.immersive-feed .home-learning-feed>section.home-study-review,
body.immersive-feed .home-learning-feed>section.grammar-feed-card{overflow:hidden!important}
body.immersive-feed .home-learning-feed>section.home-feed-teaser:active{transform:scale(.995)}
@media(min-width:900px){
 body.immersive-feed .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed .home-learning-feed>section.home-study-review,
 body.immersive-feed .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed .home-learning-feed>section[data-q],
 body.immersive-feed .home-learning-feed>section[data-wq],
 body.immersive-feed .home-learning-feed>section[data-czgcard]{width:calc(100% - 48px)!important}
}
@media(max-width:480px){
 body.immersive-feed .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed .home-learning-feed>section.home-study-review,
 body.immersive-feed .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed .home-learning-feed>section[data-q],
 body.immersive-feed .home-learning-feed>section[data-wq],
 body.immersive-feed .home-learning-feed>section[data-czgcard]{width:calc(100% - 28px)!important;margin:11px auto!important;border-radius:22px!important}
 body.immersive-feed .home-feed-teaser-open{padding:16px 17px!important}
}
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.home-feed-teaser,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.home-study-review,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section.grammar-feed-card,
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-q],
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-wq],
:root[data-theme="light"] body.immersive-feed .home-learning-feed>section[data-czgcard]{color:#382f2c!important}
:root[data-theme="dark"] body.immersive-feed .home-learning-feed>section.home-feed-teaser,
:root[data-theme="dark"] body.immersive-feed .home-learning-feed>section.home-study-review,
:root[data-theme="dark"] body.immersive-feed .home-learning-feed>section.grammar-feed-card,
:root[data-theme="dark"] body.immersive-feed .home-learning-feed>section[data-q],
:root[data-theme="dark"] body.immersive-feed .home-learning-feed>section[data-wq],
:root[data-theme="dark"] body.immersive-feed .home-learning-feed>section[data-czgcard]{border-color:#ffffff20!important;box-shadow:0 5px 20px #0005!important}
`;document.head.appendChild(s);
})();


/* Start feed visual alignment: reuse Discover's neutral editorial surfaces and shape,
   while keeping Start cards compact and naturally sized. */
(()=>{'use strict';
const id='mindlessly-start-discover-alignment';if(document.getElementById(id))return;
const s=document.createElement('style');s.id=id;s.textContent=`
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 box-sizing:border-box!important;width:calc(100% - 32px)!important;max-width:740px!important;
 min-height:0!important;height:auto!important;margin:10px auto!important;
 border:1px solid var(--line)!important;border-radius:22px!important;
 background:linear-gradient(145deg,var(--surface-2),var(--surface))!important;
 color:var(--fg)!important;box-shadow:0 5px 18px rgba(44,34,52,.07)!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser .home-feed-teaser-open{
 width:100%!important;min-height:0!important;padding:15px 17px!important;gap:6px!important;
}
body.immersive-feed main.discover-mode .home-feed-teaser-open strong{
 font-size:clamp(1.08rem,3.8vw,1.32rem)!important;line-height:1.2!important;
}
body.immersive-feed main.discover-mode .home-feed-teaser-open p{
 font-size:.82rem!important;line-height:1.45!important;
}
body.immersive-feed main.discover-mode .home-feed-teaser-open small,
body.immersive-feed main.discover-mode .home-feed-teaser-open .home-feed-meta{
 font-size:.65rem!important;letter-spacing:.045em!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 padding:15px 17px!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review h2,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card h2,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q] h2,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq] h2,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard] h2{
 font-size:1.12rem!important;line-height:1.25!important;margin:4px 0 8px!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review button,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card button,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q] button,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq] button,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard] button{
 min-height:34px!important;padding:7px 11px!important;border-radius:13px!important;
 background:color-mix(in srgb,var(--surface-2) 76%,var(--bg))!important;
 border:1px solid var(--line)!important;color:var(--fg)!important;font-size:.78rem!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser:active{
 transform:scale(.995);transition:transform .12s ease;
}
@media(min-width:900px){
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
 body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
  width:calc(100% - 48px)!important;
 }
}
@media(max-width:480px){
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
 body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
  width:calc(100% - 28px)!important;margin:9px auto!important;border-radius:20px!important;
 }
}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 border-color:var(--line)!important;box-shadow:0 5px 20px #0004!important;
}
`;document.head.appendChild(s);
})();


/* Rounded Start feed cards with consistent breathing room, matching Discover. */
(()=>{'use strict';
const id='mindlessly-start-rounded-spaced-cards';if(document.getElementById(id))return;
const s=document.createElement('style');s.id=id;s.textContent=`
body.immersive-feed main.discover-mode .home-learning-feed{
 display:flex!important;flex-direction:column!important;align-items:center!important;
 gap:14px!important;padding:12px 0 30px!important;
}
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
body.immersive-feed main.discover-mode .home-learning-feed>section.home-knowledge-story,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 width:calc(100% - 32px)!important;max-width:740px!important;
 margin:0 auto!important;border-radius:22px!important;
}
@media(max-width:480px){
 body.immersive-feed main.discover-mode .home-learning-feed{gap:12px!important;padding-top:10px!important}
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
 body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-knowledge-story,
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
  width:calc(100% - 32px)!important;border-radius:22px!important;
 }
}
`;document.head.appendChild(s);
})();


/* Start feed: solid, borderless cards with consistent rounded corners. */
(()=>{'use strict';
const id='mindlessly-start-solid-borderless-cards';if(document.getElementById(id))return;
const s=document.createElement('style');s.id=id;s.textContent=`
body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
body.immersive-feed main.discover-mode .home-learning-feed>section.home-knowledge-story,
body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 background:var(--surface)!important;
 background-image:none!important;
 border:0!important;
 outline:0!important;
 border-radius:22px!important;
 box-shadow:0 3px 14px rgba(44,34,52,.07)!important;
}
@media(max-width:480px){
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
 body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
 body.immersive-feed main.discover-mode .home-learning-feed>section.home-knowledge-story,
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
 body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{border-radius:22px!important}
}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.home-feed-teaser,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.home-study-review,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.grammar-feed-card,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section.home-knowledge-story,
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section[data-q],
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section[data-wq],
:root[data-theme="dark"] body.immersive-feed main.discover-mode .home-learning-feed>section[data-czgcard]{
 box-shadow:0 3px 16px rgba(0,0,0,.22)!important;
}
`;document.head.appendChild(s);
})();
