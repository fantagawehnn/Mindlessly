/* Mindlessly Experience Design v3 — editorial discovery feed and clear learning spaces.
   Presentation and navigation only. Existing records, SRS and content sources remain intact. */
(function(){
  'use strict';
  if(typeof S!=='object'||typeof views!=='object'||typeof show!=='function')return;

  const style=document.createElement('style');
  style.id='mindlessly-experience-v3';
  style.textContent=`
  /* Start: a compact daily overview, not the content feed */
  .mm-start{max-width:980px;margin:0 auto;padding:10px 0 48px}
  .mm-start-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin:4px 0 22px}
  .mm-start-head h1{font:clamp(2.1rem,7vw,3rem)/1.04 "Young Serif",Georgia,serif;letter-spacing:-.045em;margin:5px 0}
  .mm-start-head p{margin:0;color:var(--mute);font-size:.84rem}
  .mm-start-label{font-size:.67rem;letter-spacing:.12em;font-weight:800;color:var(--mute);text-transform:uppercase}
  .mm-start-tasks{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:0 0 28px}
  .mm-start-task{min-width:0;min-height:112px;padding:14px;border:1px solid var(--line);border-radius:18px;background:var(--surface);display:flex;flex-direction:column;justify-content:space-between;text-align:left;color:var(--fg)}
  .mm-start-task strong{font:1.75rem/1 "Young Serif",Georgia,serif}
  .mm-start-task span{font-size:.72rem;color:var(--mute);line-height:1.3}
  .mm-start-task em{font-size:.65rem;font-style:normal;font-weight:800;color:var(--coral)}
  .mm-start-section{margin:26px 0}
  .mm-start-section-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:12px}
  .mm-start-section-head h2{font:1.45rem/1.1 "Young Serif",Georgia,serif;margin:0}
  .mm-start-section-head button{margin:0;padding:0;border:0;background:none;color:var(--coral);font-size:.76rem;font-weight:750}
  .mm-inspiration-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}
  .mm-inspiration{min-width:0;padding:0;overflow:hidden;text-align:left;border:1px solid var(--line);border-radius:19px;background:var(--surface);color:var(--fg);margin:0}
  .mm-inspiration-art{height:116px;position:relative;overflow:hidden;background:var(--surface-2)}
  .mm-inspiration-art img{width:100%;height:100%;object-fit:cover}
  .mm-inspiration-art span{position:absolute;left:10px;bottom:9px;padding:4px 8px;border-radius:99px;background:#111a;color:#fff;font-size:.62rem;font-weight:800}
  .mm-inspiration-copy{padding:12px}
  .mm-inspiration-copy strong{display:block;font:1rem/1.2 "Young Serif",Georgia,serif}
  .mm-inspiration-copy small{margin-top:5px;font-size:.68rem;color:var(--mute)}
  .mm-start-shortcuts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .mm-start-shortcut{padding:16px;border:1px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-align:left;margin:0}
  .mm-start-shortcut strong{display:block;font:1.15rem "Young Serif",Georgia,serif}
  .mm-start-shortcut span{font-size:.74rem;color:var(--mute)}
  @media(max-width:620px){
    .mm-start{padding-top:2px}
    .mm-start-head{align-items:flex-start;flex-direction:column;margin-bottom:16px}
    .mm-start-tasks{gap:7px}
    .mm-start-task{min-height:100px;padding:11px;border-radius:15px}
    .mm-start-task strong{font-size:1.5rem}
    .mm-start-task span{font-size:.66rem}
    .mm-inspiration-row{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .mm-inspiration-art{height:100px}
    .mm-inspiration-copy{padding:10px}
    .mm-inspiration-copy strong{font-size:.9rem}
  }

  /* Discovery: immersive mixed-format vertical feed. Keep copy in the upper/middle visual field. */
  #m:has(.md-discover-main-stream){padding:0!important;scroll-snap-type:y mandatory;scroll-padding-top:0}
  #discover-root{max-width:none!important;margin:0!important;padding:0!important}
  .md-discover-heading{position:sticky;top:0;z-index:25;padding:12px 18px 10px;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}
  .md-discover-heading h2{font:1.55rem "Young Serif",Georgia,serif;margin:0}
  .md-discover-heading p{display:none}
  .md-discover-main-stream{display:block!important;max-width:none!important;margin:0!important;padding:0 0 22px!important}
  .md-discover-main-stream>.md-card,.md-discover-main-stream>.md-book,.md-discover-main-stream>.md-impulse,
  .md-discover-main-stream>section[data-c],.md-discover-main-stream>section[data-q],.md-discover-main-stream>section[data-wq]{
    position:relative;display:flex;flex-direction:column;justify-content:center;min-height:calc(100svh - 66px - env(safe-area-inset-bottom));height:auto;
    margin:0!important;padding:clamp(22px,6vw,64px) clamp(20px,7vw,80px) 90px!important;
    border:0!important;border-radius:0!important;border-bottom:1px solid var(--line)!important;
    scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden;
  }
  .md-discover-main-stream>.md-card,.md-discover-main-stream>.md-impulse{background:linear-gradient(145deg,var(--surface-2),var(--surface))}
  .md-discover-main-stream>.md-book{display:grid;grid-template-columns:minmax(110px,28%) minmax(0,1fr);align-content:center;gap:clamp(16px,4vw,36px);background:var(--surface)}
  .md-discover-main-stream>.md-card h3,.md-discover-main-stream>.md-impulse h3,.md-discover-main-stream>.md-book h3{
    font:clamp(1.8rem,5.5vw,3.3rem)/1.08 "Young Serif",Georgia,serif;letter-spacing:-.035em;margin:12px 0 18px;max-width:850px
  }
  .md-discover-main-stream>.md-card p,.md-discover-main-stream>.md-impulse p,.md-discover-main-stream>.md-book p{
    font-size:clamp(.96rem,2.2vw,1.18rem);line-height:1.58;max-width:760px
  }
  .md-discover-main-stream .md-meta{font-size:.68rem;letter-spacing:.1em;font-weight:800;color:var(--coral);text-transform:uppercase}
  .md-discover-main-stream .md-actions{display:flex;gap:9px;margin-top:22px;position:relative;bottom:auto;background:none;padding:0}
  .md-discover-main-stream .md-actions button,.md-discover-main-stream .md-actions a{border:1px solid var(--line);border-radius:99px;padding:9px 14px;background:var(--surface-2);color:var(--fg);text-decoration:none}
  .md-discover-main-stream .md-book-cover{min-height:220px;max-height:42vh;border-radius:8px 18px 18px 8px;overflow:hidden;background:var(--surface-2);display:grid;place-items:center}
  .md-discover-main-stream .md-book-cover img{width:100%;height:100%;object-fit:cover}
  .md-discover-main-stream .md-book-info{min-width:0}
  .md-discover-main-stream details{max-width:760px}
  .md-discover-main-stream summary{font-weight:750;color:var(--coral)}
  .md-discover-main-stream .md-book-chapters{max-height:25vh;overflow:auto}
  .md-discover-main-stream .md-book-chapters details{padding:8px 0}
  .md-discover-main-stream>section[data-c]{display:flex!important;justify-content:flex-start!important;align-items:stretch!important;padding:0!important;color:#fff!important;background:#10131c!important}
  .md-discover-main-stream>section[data-c] .cover{position:absolute;inset:0;height:100%;min-height:100%;padding:clamp(24px,8vh,84px) clamp(20px,7vw,80px);justify-content:flex-start;background:var(--c);color:var(--t)}
  .md-discover-main-stream>section[data-c] .cover:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,10,16,.22),rgba(8,10,16,.55) 42%,rgba(8,10,16,.94));pointer-events:none}
  .md-discover-main-stream>section[data-c] .cover>*{position:relative;z-index:1}
  .md-discover-main-stream>section[data-c] .cover h2{display:none}
  .md-discover-main-stream>section[data-c] .cover .feed-topic-label{display:inline-flex;align-self:flex-start;margin-top:10px}
  .md-discover-main-stream>section[data-c] .cover .ill{width:min(100%,520px);height:auto;max-height:30vh;flex:none;margin:0 0 14px}
  .md-discover-main-stream>section[data-c] .cover .big{font-size:clamp(3rem,12vw,6rem);margin:0 0 12px}
  .md-discover-main-stream>section[data-c] .body{position:relative;z-index:2;margin:auto 0 0;padding:0 0 0!important;max-width:850px;color:#fff;background:none}
  .md-discover-main-stream>section[data-c] .body .lead{font-size:clamp(1.25rem,3.5vw,2rem);line-height:1.28;font-weight:750;margin:0 0 14px}
  .md-discover-main-stream>section[data-c] .body>p:not(.lead){font-size:clamp(.9rem,2vw,1.05rem);line-height:1.5;margin:0 0 10px;color:#eef2f8}
  .md-discover-main-stream>section[data-c] .body .actions{position:relative;bottom:auto;margin-top:14px;padding:0;background:none}
  .md-discover-main-stream>section[data-q],.md-discover-main-stream>section[data-wq]{align-items:flex-start;gap:15px;background:var(--surface-2);padding-top:clamp(30px,12vh,120px)!important}
  .md-discover-main-stream>section[data-q] h2,.md-discover-main-stream>section[data-wq] h2{font:clamp(1.8rem,5vw,3rem)/1.12 "Young Serif",Georgia,serif;max-width:780px}
  .md-discover-main-stream>section[data-q] button,.md-discover-main-stream>section[data-wq] button{max-width:720px;border-radius:15px;padding:14px 16px}
  .md-native-feed{display:contents}
  /* Discovery cards use the whole viewport; copy starts high and remains readable in the middle. */
  .home-learning-feed section[data-c]{position:relative;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;padding:0!important;overflow:hidden}
  .home-learning-feed section[data-c] .cover{position:absolute;inset:0;height:100%;min-height:100%;padding:clamp(24px,8vh,86px) clamp(20px,7vw,80px) 0;justify-content:flex-start}
  .home-learning-feed section[data-c] .cover:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,10,16,.20),rgba(8,10,16,.48) 42%,rgba(8,10,16,.94));pointer-events:none}
  .home-learning-feed section[data-c] .cover>*{position:relative;z-index:1}
  .home-learning-feed section[data-c] .cover h2{display:block;font:clamp(1.7rem,5vw,3rem)/1.08 "Young Serif",Georgia,serif;letter-spacing:-.03em;margin:10px 0 0;max-width:820px}
  .home-learning-feed section[data-c] .cover .ill{width:min(100%,520px);height:auto;max-height:28vh;flex:none;margin:0 0 12px}
  .home-learning-feed section[data-c] .body{position:relative;z-index:2;margin:0 auto;max-width:850px;padding:clamp(42vh,46vh,52vh) 24px 84px!important;background:none;color:#fff}
  .home-learning-feed section[data-c] .body .lead{font-size:clamp(1.25rem,3.5vw,2rem);line-height:1.28;font-weight:750;margin:0 0 14px}
  .home-learning-feed section[data-c] .body>p:not(.lead){font-size:clamp(.9rem,2vw,1.05rem);line-height:1.5;color:#eef2f8}
  .home-learning-feed section[data-c] .body .actions{position:relative;bottom:auto;margin-top:14px;padding:0;background:none}
  .home-learning-feed section[data-q],.home-learning-feed section[data-wq],.home-learning-feed section[data-czgcard],.home-learning-feed section.home-study-review{display:flex;flex-direction:column;justify-content:center;min-height:calc(100dvh - 68px);padding:clamp(34px,10vh,110px) clamp(20px,7vw,80px)!important;scroll-snap-align:start}
  .home-learning-feed section[data-q] h2,.home-learning-feed section[data-wq] h2,.home-learning-feed section[data-czgcard] h2,.home-learning-feed section.home-study-review h2{font:clamp(1.8rem,5vw,3rem)/1.12 "Young Serif",Georgia,serif;max-width:800px}
  .home-learning-feed section.home-knowledge-story{align-items:center;justify-content:center}
  .home-learning-feed .home-knowledge-story .library-entry-list{max-height:86%;overflow:auto}
  .home-learning-feed .home-knowledge-story .library-entry-list .library-media-content{max-height:100%;overflow:auto}
  .home-feed-end{scroll-snap-align:end}
  .home-learning-feed .actions [data-mm-audio],.home-learning-feed .library-media-actions [data-mm-audio]{border:1px solid rgba(255,255,255,.25);border-radius:99px;background:rgba(255,255,255,.15);color:inherit;padding:8px 12px;font-size:.72rem}
  .md-discover-topics{padding:26px 18px 60px;scroll-snap-align:start}
  @media(max-width:620px){
    .md-discover-heading{padding:10px 16px}
    .md-discover-main-stream>.md-card,.md-discover-main-stream>.md-impulse{padding:11vh 22px 84px!important}
    .md-discover-main-stream>.md-book{grid-template-columns:100px minmax(0,1fr);gap:14px;padding:10vh 16px 80px!important}
    .md-discover-main-stream .md-book-cover{min-height:155px}
    .md-discover-main-stream>.md-book h3{font-size:1.55rem}
    .md-discover-main-stream>.md-book p{font-size:.82rem}
    .md-discover-main-stream>section[data-c] .cover{padding:10vh 22px 0}
    .md-discover-main-stream>section[data-c] .cover .ill{max-height:24vh}
    .md-discover-main-stream>section[data-c] .body{padding-bottom:10px!important}
    .md-discover-main-stream>section[data-q],.md-discover-main-stream>section[data-wq]{padding:12vh 22px 90px!important}
  }

  /* Learning: keep the current information architecture, remove dashboard clutter */
  .ls-dashboard{max-width:940px}
  .ls-dashboard-stats>div{border:0;border-radius:16px;background:var(--surface-2)}
  .ls-exam-card{border-radius:18px;padding:15px 17px}
  .ls-feed-section{margin:25px 0}
  .ls-feed-section-head h2{font-size:1.35rem}
  .ls-feed-areas{gap:12px}
  .ls-feed-area{min-height:170px;border-radius:22px;padding:20px}
  .ls-study-project{border-radius:20px}
  .ls-study-header{margin-bottom:16px}
  .ls-workspace-nav{margin-bottom:18px}
  .cz2-shell{max-width:980px}
  .cz2-home-hero{background:var(--lavender);border-radius:26px}
  .cz2-tabs{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(14px);padding:8px 0}
  .cz2-practice-grid article{border-radius:19px}
  .mm-method-panel{margin:0 0 20px;padding:18px;border:1px solid var(--line);border-radius:22px;background:var(--surface)}
  .mm-method-head small{font-size:.65rem;letter-spacing:.12em;font-weight:800;color:var(--coral)}
  .mm-method-head h2{font:1.35rem "Young Serif",Georgia,serif;margin:5px 0}
  .mm-method-head p{font-size:.78rem;color:var(--mute);margin:0 0 12px}
  .mm-method-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .mm-method{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-height:112px;padding:13px;border:1px solid var(--line);border-radius:15px;background:var(--bg);color:var(--fg);text-align:left;margin:0}
  .mm-method strong{font-size:.85rem}
  .mm-method span{font-size:.72rem;line-height:1.4;color:var(--mute)}
  .mm-method em{font-size:.65rem;font-style:normal;font-weight:800;color:var(--coral);margin-top:auto}
  .mm-method.active{border-color:var(--coral);background:color-mix(in srgb,var(--coral) 9%,var(--surface))}
  .mm-method-start{width:100%;margin:12px 0 0;border:0;border-radius:99px;background:var(--ink);color:var(--bg);font-weight:750}
  @media(max-width:480px){.mm-method-panel{padding:14px}.mm-method-grid{gap:7px}.mm-method{padding:11px;min-height:120px}}
  /* Pinterest library: keep masonry and make text-only covers self-explanatory */
  .masonry-card>div:first-child:not(:has(img)){background:linear-gradient(145deg,var(--surface-2),var(--lavender))!important}
  .masonry-card .mm-no-image-cover{min-height:120px;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;color:var(--fg)}
  .masonry-card .mm-no-image-cover strong{font:1.15rem "Young Serif",Georgia,serif}
  @media(prefers-reduced-motion:reduce){.md-discover-main-stream *{scroll-behavior:auto!important;transition:none!important}}


  /* Desktop text visibility fix: establish a stacking context for every knowledge card. */
  #m.discover-mode .home-learning-feed>section[data-c]{
    position:relative!important;isolation:isolate;display:block!important;
    color:#fff!important;background:#10131c;
  }
  #m.discover-mode .home-learning-feed>section[data-c]>.cover{
    z-index:1!important;display:flex!important;visibility:visible!important;
    color:#fff!important;
  }
  #m.discover-mode .home-learning-feed>section[data-c]>.body{
    display:block!important;visibility:visible!important;opacity:1!important;
    z-index:5!important;color:#fff!important;
    background:linear-gradient(180deg,rgba(8,10,16,.22),rgba(8,10,16,.92) 18%,#080a10 100%)!important;
    pointer-events:auto;
  }
  #m.discover-mode .home-learning-feed>section[data-c]>.body *,
  #m.discover-mode .home-learning-feed>section[data-c]>.body p,
  #m.discover-mode .home-learning-feed>section[data-c]>.body .lead{
    color:#fff!important;visibility:visible!important;opacity:1!important;
  }
  #m.discover-mode .home-learning-feed>section[data-c]>.cover h2,
  #m.discover-mode .home-learning-feed>section[data-c]>.cover .feed-topic-label,
  #m.discover-mode .home-learning-feed>section[data-c]>.cover .feed-format-kicker{
    color:#fff!important;text-shadow:0 2px 18px rgba(0,0,0,.5);
  }
  @media(min-width:900px){
    #m.discover-mode .home-learning-feed>section[data-c]>.body{
      top:38%!important;left:0;right:0;bottom:0;
      max-width:none!important;padding:28px clamp(36px,7vw,112px) 36px!important;
      overflow-y:auto!important;
    }
    #m.discover-mode .home-learning-feed>section[data-c]>.cover h2{
      max-width:1100px;font-size:clamp(2.4rem,4vw,4.2rem)!important;
    }
  }

  /* Final feed sizing: target the actual mixed-feed DOM, not the unused md stream. */
  #m.discover-mode:has(.home-learning-feed){padding:0!important;overflow-y:auto;scroll-snap-type:y mandatory;scroll-padding:0;}
  #m.discover-mode .home-learning-feed{width:100%;max-width:none;margin:0;padding:0 0 24px;overflow:visible;}
  #m.discover-mode .home-learning-feed>section[data-c],
  #m.discover-mode .home-learning-feed>section[data-q],
  #m.discover-mode .home-learning-feed>section[data-wq],
  #m.discover-mode .home-learning-feed>section[data-czgcard],
  #m.discover-mode .home-learning-feed>section.home-study-review,
  #m.discover-mode .home-learning-feed>section.home-knowledge-story{
    box-sizing:border-box;width:100%;max-width:none;
    min-height:calc(100dvh - 124px);height:auto;
    margin:0!important;border-radius:0!important;
    scroll-snap-align:start;scroll-snap-stop:always;
  }
  #m.discover-mode .home-learning-feed>section[data-c]{
    min-height:calc(100dvh - 124px);height:calc(100dvh - 124px);
    overflow:hidden;background:#10131c;
  }
  #m.discover-mode .home-learning-feed>section[data-c] .cover{
    position:absolute;inset:0;height:100%;min-height:100%;box-sizing:border-box;
    padding:clamp(22px,6vh,64px) clamp(20px,6vw,76px) 0;
    justify-content:flex-start;overflow:hidden;
  }
  #m.discover-mode .home-learning-feed>section[data-c] .cover .feed-photo{
    position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5;
  }
  #m.discover-mode .home-learning-feed>section[data-c] .cover .feed-topic-label,
  #m.discover-mode .home-learning-feed>section[data-c] .cover .feed-format-kicker{position:relative;z-index:2;}
  #m.discover-mode .home-learning-feed>section[data-c] .cover h2{
    position:relative;z-index:2;max-width:900px;
    font-size:clamp(1.8rem,5.2vw,3.4rem);line-height:1.06;
    overflow-wrap:anywhere;
  }
  #m.discover-mode .home-learning-feed>section[data-c] .cover .ill{
    position:relative;z-index:2;max-height:24vh;width:min(100%,560px);
  }
  #m.discover-mode .home-learning-feed>section[data-c] .body{
    position:absolute;z-index:3;left:0;right:0;top:40%;bottom:0;
    box-sizing:border-box;width:100%;max-width:980px;margin:0 auto;
    padding:clamp(18px,3vh,32px) clamp(20px,6vw,76px) calc(22px + env(safe-area-inset-bottom))!important;
    overflow-y:auto;overscroll-behavior:contain;
    background:linear-gradient(180deg,rgba(8,10,16,.08),rgba(8,10,16,.78) 12%,rgba(8,10,16,.96));
    color:#fff;
  }
  #m.discover-mode .home-learning-feed>section[data-c] .body .lead{
    font-size:clamp(1.12rem,3.1vw,1.8rem);line-height:1.3;
  }
  #m.discover-mode .home-learning-feed>section[data-q],
  #m.discover-mode .home-learning-feed>section[data-wq],
  #m.discover-mode .home-learning-feed>section[data-czgcard],
  #m.discover-mode .home-learning-feed>section.home-study-review{
    justify-content:center;align-items:stretch;overflow-y:auto;
    padding:clamp(28px,8vh,84px) clamp(20px,7vw,88px)!important;
  }
  #m.discover-mode .home-learning-feed>section[data-q] h2,
  #m.discover-mode .home-learning-feed>section[data-wq] h2,
  #m.discover-mode .home-learning-feed>section[data-czgcard] h2,
  #m.discover-mode .home-learning-feed>section.home-study-review h2{
    font-size:clamp(1.7rem,5vw,3rem);line-height:1.12;max-width:850px;
  }
  #m.discover-mode .home-learning-feed>section[data-q] button,
  #m.discover-mode .home-learning-feed>section[data-wq] button,
  #m.discover-mode .home-learning-feed>section[data-czgcard] button,
  #m.discover-mode .home-learning-feed>section.home-study-review button{
    max-width:820px;min-height:48px;white-space:normal;text-align:left;
  }
  #m.discover-mode .home-learning-feed>section.home-knowledge-story{
    display:flex;align-items:center;justify-content:center;
    padding:clamp(14px,4vh,40px) clamp(14px,4vw,48px)!important;
    overflow:hidden;
  }
  #m.discover-mode .home-learning-feed .home-knowledge-story .library-entry-list{
    width:min(100%,980px);max-height:90%;overflow-y:auto;
  }
  #m.discover-mode .home-learning-feed .home-knowledge-story .library-entry-list>article.library-media-card{
    width:100%;max-height:none;min-height:min(72vh,720px);
    grid-template-columns:minmax(104px,30%) minmax(0,1fr);
    overflow:hidden;
  }
  #m.discover-mode .home-learning-feed .home-knowledge-story .library-cover{height:100%;min-height:100%;}
  #m.discover-mode .home-learning-feed .home-knowledge-story .library-media-content{
    min-width:0;max-height:72vh;overflow-y:auto;padding:clamp(14px,3vw,28px);
  }
  #m.discover-mode .home-learning-feed .home-knowledge-story .library-media-actions{
    display:flex!important;flex-wrap:wrap;gap:8px;
  }
  #m.discover-mode .home-learning-feed .home-knowledge-story [data-mm-audio]{
    display:inline-flex;align-items:center;border-radius:99px;padding:8px 12px;
  }
  #m.discover-mode .home-learning-feed .home-feed-end{
    min-height:76px;display:grid;place-items:center;scroll-snap-align:end;
  }
  @media(max-width:620px){
    #m.discover-mode .home-learning-feed>section[data-c],
    #m.discover-mode .home-learning-feed>section[data-q],
    #m.discover-mode .home-learning-feed>section[data-wq],
    #m.discover-mode .home-learning-feed>section[data-czgcard],
    #m.discover-mode .home-learning-feed>section.home-study-review,
    #m.discover-mode .home-learning-feed>section.home-knowledge-story{
      min-height:calc(100dvh - 124px);
    }
    #m.discover-mode .home-learning-feed>section[data-c]{height:calc(100dvh - 124px);}
    #m.discover-mode .home-learning-feed>section[data-c] .cover{padding:5vh 20px 0;}
    #m.discover-mode .home-learning-feed>section[data-c] .cover .ill{max-height:20vh;}
    #m.discover-mode .home-learning-feed>section[data-c] .body{
      top:39%;padding:16px 20px calc(18px + env(safe-area-inset-bottom))!important;
    }
    #m.discover-mode .home-learning-feed>section[data-c] .body>p:not(.lead){font-size:.9rem;}
    #m.discover-mode .home-learning-feed>section.home-knowledge-story{padding:12px!important;}
    #m.discover-mode .home-learning-feed .home-knowledge-story .library-entry-list>article.library-media-card{
      grid-template-columns:92px minmax(0,1fr);min-height:0;
    }
    #m.discover-mode .home-learning-feed .home-knowledge-story .library-cover{min-height:260px;}
    #m.discover-mode .home-learning-feed .home-knowledge-story .library-media-content{max-height:70vh;padding:12px;}
  }
  @media(max-height:700px){
    #m.discover-mode .home-learning-feed>section[data-c] .body{top:36%;}
    #m.discover-mode .home-learning-feed>section[data-c] .cover .ill{max-height:18vh;}
  }


  /* Unified styling for Learning and Library across all four global variants. */
  .learning-studio,.ls-study-hub,.cz-hub,.library-page{color:var(--fg);font-family:var(--font-body,"Plus Jakarta Sans",Inter,sans-serif)}
  .learning-studio .ls-heading h1,.ls-study-hub .ls-heading h1,.cz-hub h1,.cz-hub h2,.library-hero h1,.library-hero h2{font-family:var(--font-display,"Plus Jakarta Sans",Inter,sans-serif)!important;letter-spacing:-.04em}
  .learning-studio .ls-heading p,.ls-study-hub .ls-heading p{color:var(--mute)}
  .learning-studio .ls-pill,.ls-study-hub .ls-pill{background:var(--surface-2);border:1px solid var(--line);color:var(--fg)}
  .learning-studio .ls-hero-main,.ls-study-hub .ls-hero-main,.library-hero{
    background:linear-gradient(125deg,color-mix(in srgb,var(--coral) 16%,var(--surface)),var(--surface-2))!important;
    color:var(--fg)!important;border:1px solid var(--line);border-radius:var(--radius-xl,22px);box-shadow:var(--shadow-soft)
  }
  .learning-studio .ls-hero-main h2,.learning-studio .ls-hero-main p,.ls-study-hub .ls-hero-main h2,.ls-study-hub .ls-hero-main p{color:var(--fg)!important;opacity:1}
  .learning-studio .ls-hero-main .ls-eyebrow,.ls-study-hub .ls-hero-main .ls-eyebrow,.library-hero .library-eyebrow,.library-hero .eyebrow{color:var(--coral);opacity:1}
  .learning-studio .ls-hero-main button,.ls-study-hub .ls-hero-main button,.library-add-form form>button[type=submit]{background:var(--coral);color:#fff;border:0;border-radius:999px;font-weight:750}
  .learning-studio .ls-hero-side,.ls-study-hub .ls-hero-side,.learning-studio .ls-tile,.ls-study-hub .ls-tile,.learning-studio .ls-project,.ls-study-hub .ls-study-project{
    background:var(--surface)!important;color:var(--fg);border:1px solid var(--line);border-radius:var(--radius-xl,22px);box-shadow:var(--shadow-soft)
  }
  .learning-studio .ls-tile:nth-child(4n+2),.learning-studio .ls-tile:nth-child(4n+3),.learning-studio .ls-tile:nth-child(4n),.ls-study-hub .ls-tile:nth-child(4n+2),.ls-study-hub .ls-tile:nth-child(4n+3),.ls-study-hub .ls-tile:nth-child(4n){background:var(--surface)!important}
  .learning-studio .ls-tile .ls-icon,.ls-study-hub .ls-tile .ls-icon,.learning-studio .ls-czech .ls-eyebrow,.ls-study-hub .ls-czech .ls-eyebrow{color:var(--coral)}
  .learning-studio .ls-tile p,.learning-studio .ls-project small,.ls-study-hub .ls-tile p,.ls-study-hub .ls-study-project p{color:var(--mute)}
  .learning-studio .ls-czech,.ls-study-hub .ls-czech{background:linear-gradient(120deg,color-mix(in srgb,var(--lime) 32%,var(--surface)),var(--surface))!important;color:var(--fg)!important;border:1px solid var(--line);border-radius:var(--radius-xl,22px);box-shadow:var(--shadow-soft)}
  .learning-studio .ls-czech h3,.learning-studio .ls-czech p,.ls-study-hub .ls-czech h3,.ls-study-hub .ls-czech p{color:var(--fg)!important;opacity:1}
  .learning-studio .ls-czech button,.ls-study-hub .ls-czech button{background:var(--surface-2);color:var(--fg);border:1px solid var(--line);border-radius:999px}
  .learning-studio .ls-section-head h2,.ls-study-hub .ls-section-head h2{font-family:var(--font-display,"Plus Jakarta Sans",sans-serif);letter-spacing:-.025em}
  .learning-studio .ls-progress,.ls-study-hub .ls-progress{background:var(--surface-2)}
  .learning-studio .ls-progress i,.ls-study-hub .ls-progress i{background:var(--coral)}
  .learning-studio .ls-empty,.ls-study-hub .ls-study-empty{background:var(--surface);border-color:var(--line);color:var(--mute)}
  .library-page{max-width:1040px;padding:8px 0 52px}
  .library-hero{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:clamp(20px,4vw,30px);margin:8px 0 20px}
  .library-hero h1,.library-hero h2{margin:8px 0 7px;font:clamp(2rem,6vw,2.8rem)/1.04 var(--font-display,"Plus Jakarta Sans",sans-serif)}
  .library-hero p{color:var(--mute)!important;opacity:1}
  .library-total{flex:0 0 58px;height:58px;display:grid;place-items:center;border-radius:18px;background:var(--surface-2);border:1px solid var(--line);color:var(--fg);font:700 1.35rem var(--font-display,"Plus Jakarta Sans",sans-serif)}
  .library-tools input,.library-tools select,.library-add-form input,.library-add-form textarea,.library-entry-tool-fields input,.library-entry-tool-fields textarea{background:var(--surface-2);color:var(--fg);border:1px solid var(--line);border-radius:var(--radius-sm,14px)}
  .library-tools input::placeholder,.library-add-form input::placeholder,.library-add-form textarea::placeholder{color:var(--mute)}
  .library-section{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius-xl,22px);box-shadow:var(--shadow-soft)}
  .library-section>summary{font-family:var(--font-display,"Plus Jakarta Sans",sans-serif);font-weight:750}
  .library-section>summary:after{color:var(--coral)}
  .library-section-body{padding:4px 16px 18px}
  #library-feed-list{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .library-feed-card{background:var(--surface-2)!important;border:1px solid var(--line);border-radius:var(--radius-lg,18px);padding:17px;min-height:145px;box-shadow:none}
  .library-feed-card .library-entry-meta{color:var(--coral);font-size:.66rem;letter-spacing:.09em;font-weight:800}
  .library-feed-title,.library-title-open{font-family:var(--font-display,"Plus Jakarta Sans",sans-serif)!important;color:var(--fg)!important;font-weight:750;letter-spacing:-.02em}
  .library-entry-tools>summary,.library-title-item>div button{background:var(--surface);border:1px solid var(--line);color:var(--mute)}
  .library-topic-group h3{font-family:var(--font-display,"Plus Jakarta Sans",sans-serif);color:var(--fg)}
  .library-title-item{border-color:var(--line)}
  .library-add{background:transparent;border:1px dashed var(--line);border-radius:var(--radius-xl,22px)}
  .library-add>summary{color:var(--coral)}
  .library-empty{background:var(--surface);border:1px dashed var(--line);border-radius:var(--radius-xl,22px);color:var(--mute)}
  .library-add-form form>label{display:block;color:var(--fg);font-size:.84rem;font-weight:650}
  @media(max-width:620px){.library-page{padding-top:2px}.library-hero{padding:18px}.library-total{flex-basis:46px;height:46px;border-radius:14px}#library-feed-list{grid-template-columns:1fr;gap:9px}.library-feed-card{min-height:118px;padding:14px}.library-search-meta{flex-wrap:wrap;justify-content:flex-start}}

  `;
  document.head.appendChild(style);

  function dueCounts(){
    const dueStudy=(Y.cards||[]).filter(c=>c.ok&&Y.st?.[c.id]?.due<=Date.now()).length;
    const dueWords=Object.keys(S.w||{}).filter(w=>W[w]&&(!S.w[w].due||S.w[w].due<=Date.now())).length;
    const projects=(Y.projects||[]).filter(p=>p.date&&daysTo(p)>=0).length;
    const assignments=(S.study?.assignments||[]).filter(a=>!a.done&&a.due).length;
    return {dueStudy,dueWords,projects,assignments};
  }
  function startOverview(){
    const d=dueCounts(),today=new Date();
    const projects=(Y.projects||[]).filter(p=>p.date&&daysTo(p)>=0).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)));
    const assignments=(S.study?.assignments||[]).filter(a=>!a.done&&a.due).slice().sort((a,b)=>String(a.due).localeCompare(String(b.due)));
    const upcoming=projects[0],assignment=assignments[0];
    const ideas=(typeof order==='function'?order():C.slice()).slice(0,3);
    const date=today.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
    const task=(num,label,detail,route)=>'<button type="button" class="mm-start-task" data-mm-route="'+route+'"><strong>'+num+'</strong><span>'+label+'<br>'+detail+'</span><em>ÖFFNEN ↗</em></button>';
    return '<div class="mm-start"><header class="mm-start-head"><div><span class="mm-start-label">'+date+'</span><h1>Dein Überblick</h1><p>Was ansteht und was es heute Neues zu entdecken gibt.</p></div></header>'+
      '<section class="mm-start-section"><div class="mm-start-section-head"><h2>Anstehend</h2><button type="button" data-mm-route="Lernstudio">Alles ansehen</button></div><div class="mm-start-tasks">'+
      task(d.projects,'Klausuren',upcoming?upcoming.name:'Keine Klausur geplant','Lernstudio')+
      task(d.assignments,'Abgaben',assignment?(assignment.title||assignment.name||'Nächste Abgabe'):'Keine Abgabe geplant','Studium')+
      task(d.dueStudy+d.dueWords,'Wiederholungen',d.dueStudy+' Studium · '+d.dueWords+' Tschechisch','Lernstudio')+
      '</div></section>'+
      '<section class="mm-start-section"><div class="mm-start-section-head"><h2>Neue Inspirationen</h2><button type="button" data-mm-route="Entdecken">Zum Feed ↗</button></div><div class="mm-inspiration-row">'+ideas.map(c=>'<button type="button" class="mm-inspiration" data-mm-open="'+esc(c.i)+'"><div class="mm-inspiration-art"><img loading="lazy" data-feed-image data-image-query="'+esc(c.h+' '+c.t)+'" alt=""><span>'+esc(c.t)+'</span></div><div class="mm-inspiration-copy"><strong>'+esc(c.h)+'</strong><small>'+esc(c.k||'Wissensimpuls')+'</small></div></button>').join('')+'</div></section>'+
      '<section class="mm-start-section"><div class="mm-start-section-head"><h2>Weiterlernen</h2></div><div class="mm-start-shortcuts"><button class="mm-start-shortcut" type="button" data-mm-route="Studium"><strong>Studium & Organisation</strong><span>Lernprojekte und Semesterplanung</span></button><button class="mm-start-shortcut" type="button" data-mm-route="Čeština"><strong>Tschechisch</strong><span>Lernpfad und Sprachpraxis</span></button></div></section></div>';
  }
  // Start uses the immersive mixed-content feed; the daily overview belongs in the feed itself.
  const mixedContentFeed=renderUnifiedHomeFeed;
  renderUnifiedHomeFeed=function(){return mixedContentFeed();};
  if(!S.experienceV3Initialized){S.discoverMode='feed';S.experienceV3Initialized=true;if(typeof save==='function')save();}
  const originalShowUnifiedDiscover=showUnifiedDiscover;
  showUnifiedDiscover=function(options={}){
    if(activeView&&activeView!=='Entdecken')viewScroll[activeView]=m.scrollTop;
    $('pop').hidden=true;obs?.disconnect();activeView='Entdecken';
    [...$('nav').querySelectorAll('[data-route]')].forEach(b=>{const on=b.dataset.route==='Entdecken';b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
    const mode=S.discoverMode||'feed',restore=discoverScroll[mode]||0;
    m.className=mode==='feed'?'discover-mode':'';
    m.innerHTML=mode==='feed'?renderUnifiedDiscoverFeed():renderUnifiedDiscoverArchive();
    m.scrollTop=restore;
    if(mode==='feed'){loadFeedImages();watchHomeFeedEnd();}
    else requestAnimationFrame(()=>{if(activeView==='Entdecken'&&(S.discoverMode||'feed')===mode)m.scrollTop=restore;});
    const hash='#Entdecken';if(options.replace)history.replaceState({mindlesslyView:'Entdecken'},'',hash);else if(options.pop!==true&&history.state?.mindlesslyView!=='Entdecken')history.pushState({mindlesslyView:'Entdecken'},'',hash);
  };
  document.addEventListener('click',function(e){
    const route=e.target.closest('[data-mm-route]');
    if(route){show(route.dataset.mmRoute);return;}
    const open=e.target.closest('[data-mm-open]');
    if(open){const id=open.dataset.mmOpen;show('Entdecken');setTimeout(()=>{const target=m.querySelector('.home-learning-feed [data-c="'+CSS.escape(id)+'"]');if(target)target.scrollIntoView({behavior:'smooth',block:'start'});},120);return;}
  });

  // Add accessible read-aloud controls to knowledge and book cards.
  const baseFormatCard=feedFormatCard;
  feedFormatCard=function(item,format){
    let html=baseFormatCard(item,format);
    const spoken=String(plain([item.q,item.x,item.e].filter(Boolean).join('. '))).slice(0,2200);
    if(spoken)html=html.replace('<div class="actions">','<div class="actions"><button type="button" data-mm-audio="'+esc(spoken)+'" aria-label="Inhalt vorlesen">▶ Anhören</button>');
    return html;
  };
  const baseKnowledgeStory=homeKnowledgeStory;
  homeKnowledgeStory=function(item){
    let html=baseKnowledgeStory(item);
    const spoken=String(item.summary||item.central||item.title||'').slice(0,2200);
    if(spoken)html=html.replace('<div class="library-media-actions">','<div class="library-media-actions"><button type="button" data-mm-audio="'+esc(spoken)+'" aria-label="Zusammenfassung vorlesen">▶ Anhören</button>');
    return html;
  };
  document.addEventListener('click',function(e){
    const button=e.target.closest('[data-mm-audio]');if(!button)return;
    try{
      window.speechSynthesis.cancel();
      const utterance=new SpeechSynthesisUtterance(button.dataset.mmAudio);
      utterance.lang='de-DE';utterance.rate=.96;
      window.speechSynthesis.speak(utterance);
    }catch(_){}
  });

  // The Discover plugin supplies books, magazine articles and research impulses.
  // Add the existing native knowledge cards and due quizzes to the same vertical stream.
  function addNativeCards(){
    const host=document.querySelector('#discover-root .md-discover-main-stream');
    if(!host||host.querySelector('[data-mm-native-feed]'))return;
    const native=document.createElement('div');native.className='mm-native-feed';native.dataset.mmNativeFeed='1';
    const items=typeof order==='function'?order():C.slice();
    let html='';
    items.forEach((item,index)=>{
      html+=card(item);
      if((index+1)%3===0&&typeof quiz==='function'){
        const due=(C||[]).find(c=>S.q?.[c.i]&&S.q[c.i].due<=Date.now());
        if(due)html+=quiz(due);
      }
    });
    const wordQuiz=typeof wquiz==='function'?wquiz():'';
    if(wordQuiz)html+=wordQuiz;
    native.innerHTML=html;
    host.appendChild(native);
    if(typeof seen==='function'&&'IntersectionObserver'in window){
      const timers={};
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        const id=entry.target.dataset.c;if(!id)return;
        if(entry.isIntersecting){timers[id]=setTimeout(()=>seen(id),5000);}
        else{clearTimeout(timers[id]);}
      }),{threshold:.6});
      native.querySelectorAll('[data-c]').forEach(el=>observer.observe(el));
    }
  }
  const discoverObserver=new MutationObserver(()=>{if(document.querySelector('#discover-root .md-discover-main-stream'))addNativeCards();});
  discoverObserver.observe(document.getElementById('m')||document.body,{childList:true,subtree:true});

  // Selectable Czech learning approach, saved with the existing Czech learning state.
  function methodPanel(){
    const x=S.czLearningV2||(S.czLearningV2={screen:'home'});
    const methods=[
      ['guided','Geführter Lernpfad','Kurze Lektionen, kleine Ziele und direkte Rückmeldung.','course'],
      ['dialogue','Dialog & Alltag','Situationen verstehen, Grammatik anwenden und selbst formulieren.','grammar'],
      ['recall','Vokabeln aktiv abrufen','Wiederholung, Karteikarten und langfristiges Behalten.','vocabulary'],
      ['practice','Freies Training','Gemischte Übungen für Wortschatz und Grammatik.','practice']
    ];
    return '<section class="mm-method-panel"><div class="mm-method-head"><div><small>LERNMETHODE</small><h2>Wie möchtest du lernen?</h2><p>Du kannst die Methode jederzeit wechseln.</p></div></div><div class="mm-method-grid">'+methods.map(([id,title,desc,screen])=>'<button type="button" class="mm-method '+((x.method||'guided')===id?'active':'')+'" data-mm-method="'+id+'" data-mm-method-screen="'+screen+'"><strong>'+title+'</strong><span>'+desc+'</span><em>'+((x.method||'guided')===id?'Ausgewählt':'Auswählen')+'</em></button>').join('')+'</div><button type="button" class="mm-method-start" data-mm-method-start>Mit dieser Methode starten ↗</button></section>';
  }
  const czBase=views['Čeština'];
  if(typeof czBase==='function'){
    views['Čeština']=function(){
      const html=czBase();
      const x=S.czLearningV2||{screen:'home'};
      if(x.screen!=='home')return html;
      return html.replace('<div class="cz2-body">','<div class="cz2-body">'+methodPanel());
    };
  }
  document.addEventListener('click',function(e){
    const method=e.target.closest('[data-mm-method]');
    if(method){const x=S.czLearningV2||(S.czLearningV2={screen:'home'});x.method=method.dataset.mmMethod;if(typeof save==='function')save();show('Čeština',{replace:true});return;}
    if(e.target.closest('[data-mm-method-start]')){
      const x=S.czLearningV2||(S.czLearningV2={screen:'home'}),method=x.method||'guided';
      const map={guided:'course',dialogue:'grammar',recall:'vocabulary',practice:'practice'};
      x.screen=map[method]||'course';if(typeof save==='function')save();show('Čeština',{replace:true});return;
    }
  });

  // Clear visual labels for image-free saved cards while preserving the masonry arrangement.
  const libraryObserver=new MutationObserver(()=>{
    document.querySelectorAll('.masonry-card').forEach(cardEl=>{
      const cover=cardEl.firstElementChild;
      if(!cover||cover.querySelector('img')||cover.querySelector('.mm-no-image-cover'))return;
      const title=cardEl.querySelector('h3')?.textContent||'Gespeicherter Inhalt';
      const kind=cover.querySelector('span')?.textContent||'INHALT';
      const panel=document.createElement('div');panel.className='mm-no-image-cover';
      panel.innerHTML='<small>'+kind+'</small><strong>'+title.replace(/[&<>"]/g,'')+'</strong>';
      cover.appendChild(panel);
    });
  });
  libraryObserver.observe(document.getElementById('m')||document.body,{childList:true,subtree:true});

  // The initial route is rendered before external modules load; refresh it once the redesign is active.
  if(activeView==='Feed')show('Feed',{replace:true});
  else if(activeView==='Entdecken')show('Entdecken',{replace:true});
})();
