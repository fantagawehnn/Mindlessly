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

  .ls-quiz-free-answer{margin:12px 0}
  .ls-quiz-free-answer label{display:block;font-weight:750;margin:12px 0 7px}
  .ls-quiz-free-answer textarea{width:100%;min-height:145px;box-sizing:border-box;border:1px solid var(--line);border-radius:16px;padding:14px;font:inherit;line-height:1.5;color:var(--ink);background:var(--surface)}
  .ls-quiz-self-rate{margin:14px 0}
  .ls-quiz-self-rate>strong{display:block;margin-bottom:9px}
  .ls-quiz-self-rate>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
  .ls-quiz-self-rate button{border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--surface);color:var(--ink)}
  .ls-quiz-self-rate button[data-u="next"]{width:100%;margin-top:12px;background:var(--ink);color:var(--bg)}
  .ls-quiz-self-rate button:disabled{opacity:.35}
  .ls-forecast{margin:18px 0;padding:17px;border-radius:19px;background:#F7EBDD;color:#46382D}.ls-forecast .ls-process-kicker{color:#8B6C50}.ls-forecast h3{font:1.35rem/1.1 "Young Serif",Georgia,serif;color:#46382D;margin:4px 0}.ls-forecast p{font-size:.75rem;line-height:1.45;color:#806C59;margin:10px 0}.ls-forecast> b{font-size:.85rem}.ls-forecast-track{height:8px;border-radius:10px;background:rgba(70,56,45,.13);overflow:hidden;margin:12px 0 7px}.ls-forecast-track i{display:block;height:100%;background:#A97745;border-radius:10px}.ls-forecast-facts{display:flex;flex-wrap:wrap;gap:8px 14px;margin:12px 0;font-size:.68rem;color:#806C59}.ls-forecast>small{font-size:.68rem;color:#806C59}
  .ls-next-steps{padding:16px;margin:14px 0;border-radius:18px;background:linear-gradient(135deg,#E5EFF5,#E9F1E8);color:#293D43}
  .ls-next-steps h3{font:1.35rem/1.1 "Young Serif",Georgia,serif;color:#293D43;margin:4px 0}
  .ls-next-steps>p{font-size:.84rem;line-height:1.5}
  .ls-next-steps>small{display:block;margin-top:12px;color:#64777A;font-size:.72rem;line-height:1.4}
  .ls-next-item{display:flex;align-items:flex-start;gap:11px;padding:12px 0;border-top:1px solid #C9D9D9}
  .ls-next-item>span{display:grid;place-items:center;flex:0 0 25px;height:25px;border-radius:9px;background:#D2E2E5;font-size:.75rem;font-weight:800}
  .ls-next-item>div{min-width:0;flex:1}
  .ls-next-item strong{font-size:.88rem}
  .ls-next-item p{font-size:.76rem;line-height:1.4;color:#607477;margin:5px 0 9px}
  .ls-next-item button{border:0;border-radius:11px;padding:9px 12px;background:#345D62;color:white;font-size:.75rem;font-weight:700}
  .ls-summary-status{font-size:.72rem;color:var(--mute);margin:7px 0 10px}.ls-summary-item summary small{color:#A66A37;font-weight:650}
  .ls-learning-gaps{padding:16px;margin:14px 0;border-radius:18px;background:linear-gradient(135deg,#F7E8DE,#F5E9F1);color:#4C3734}
  .ls-learning-gaps>p{font-size:.84rem;line-height:1.5;color:#6D5651}
  .ls-learning-gaps>small{display:block;margin-top:12px;color:#786762;font-size:.72rem;line-height:1.4}
  .ls-gap-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 0;border-top:1px solid #DCCBC5}
  .ls-gap-row>div{display:grid;gap:4px;min-width:0}
  .ls-gap-row strong{font-size:.9rem}
  .ls-gap-row small{font-size:.74rem;color:#765F59}
  .ls-gap-row>span{font-weight:750;font-size:.95rem;white-space:nowrap}
  .ls-quality-warnings{padding:10px 12px;margin:9px 0;border-radius:12px;background:#F7E5DF;color:#783B32;font-size:.8rem}
  .ls-quality-warnings ul{margin:5px 0 0;padding-left:18px}
  .ls-quality-ok{padding:9px 11px;margin:8px 0;border-radius:10px;background:#E4F0E2;color:#355D36;font-size:.78rem}
  @media(max-width:620px){
    .ls-process{padding-top:0}.ls-process-hero{padding:16px;border-radius:19px}
    .ls-process-mode{min-height:105px;padding:12px;border-radius:16px}
    .ls-process-section{margin:20px 0}
    .ls-process-session{padding-top:0}
  }`;
  css.textContent += "\n  .ls-game-progress{margin:0 0 20px;padding:16px;border-radius:20px;background:#c8e879;color:#172b3a}.ls-game-top{display:flex;justify-content:space-between;align-items:center;gap:12px}.ls-game-top strong{display:block;font:1.55rem/1.1 Georgia,serif;margin-top:4px}.ls-game-top>b{font-weight:800}.ls-game-track{height:7px;border-radius:99px;background:rgba(23,43,58,.15);overflow:hidden;margin:10px 0 5px}.ls-game-track i{display:block;height:100%;border-radius:99px;background:#172b3a;transition:width .25s ease}.ls-game-progress>small{font-size:.68rem;opacity:.7}.ls-game-challenges{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:14px}.ls-game-challenges article{padding:12px;border-radius:14px;background:rgba(255,255,255,.55)}.ls-game-challenges article strong{display:block;font:1.3rem Georgia,serif;margin:5px 0}.ls-game-challenges p{font-size:.7rem;line-height:1.35;margin:0;color:#344b3b}.ls-cloze-card{padding:18px;margin:18px 0;border-radius:18px;background:var(--surface);border:1px solid var(--line)}.ls-cloze-card h3{font-size:1.2rem;line-height:1.4;margin:12px 0}.ls-cloze-card textarea{width:100%;box-sizing:border-box;border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--surface);color:var(--ink);font:inherit}.ls-cloze-feedback{padding:16px;border-radius:18px;background:#c8e879;color:#172b3a;margin:16px 0}.ls-cloze-feedback button{border:0;border-radius:999px;padding:10px 13px;margin:5px 5px 0 0;background:#172b3a;color:#fff}.ls-cloze-progress{margin-top:16px;font-weight:700;font-size:.8rem}.ls-match-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:20px 0}.ls-match-column{display:grid;grid-template-columns:minmax(0,1fr);align-content:start;gap:8px;min-width:0}.ls-match-tile{min-height:94px;padding:12px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--ink);font-size:.8rem;text-align:left;overflow-wrap:anywhere}.ls-match-tile.is-selected{outline:2px solid #b8a7f5;background:#f0ebff}.ls-match-tile.is-matched{background:#c8e879;color:#172b3a;opacity:.72}.ls-process-session button:focus-visible,.ls-process-session textarea:focus-visible{outline:3px solid #b8a7f5;outline-offset:3px}\n  .ls-match-meta,.ls-listen-nav{display:flex;justify-content:space-between;gap:10px;margin:15px 0;font-size:.78rem;color:var(--mute)}.ls-match-finish{padding:16px;border-radius:17px;background:#c8e879;color:#172b3a}.ls-match-finish button,.ls-listen-controls button{border:0;border-radius:999px;padding:10px 14px;background:#172b3a;color:white}.ls-listen-content{white-space:pre-wrap;line-height:1.65;padding:18px;margin:18px 0;border-radius:18px;background:var(--surface);border:1px solid var(--line)}.ls-listen-controls{display:flex;gap:7px;flex-wrap:wrap}.ls-listen-nav button{border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink);padding:8px 12px}.ls-listen-nav button:disabled{opacity:.35}@media(max-width:480px){.ls-game-challenges{grid-template-columns:1fr}.ls-match-tile{min-height:84px;padding:10px;font-size:.75rem}}\n  .ls-flash-session{max-width:680px;padding:4px 0 42px}\n  .ls-flash-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}\n  .ls-flash-top button{border:0;background:transparent;color:var(--mute);padding:7px 0;font-size:.8rem}\n  .ls-flash-top span{font-size:.64rem;letter-spacing:.13em;font-weight:800;color:var(--mute)}\n  .ls-flash-top strong{font-size:.78rem;font-variant-numeric:tabular-nums}\n  .ls-flash-progress{height:5px;border-radius:20px;background:var(--line);overflow:hidden}\n  .ls-flash-progress i{height:100%;display:block;background:var(--coral);border-radius:20px;transition:width .2s ease}\n  .ls-flash-context{display:flex;justify-content:space-between;gap:8px;margin:20px 2px 10px;color:var(--mute);font-size:.72rem}\n  .ls-flash-card{min-height:clamp(290px,52vh,440px);padding:clamp(22px,6vw,38px);border-radius:25px;background:var(--lavender);color:#292633;display:flex;flex-direction:column;justify-content:center;box-shadow:0 12px 30px rgba(30,20,50,.08)}\n  .ls-flash-card .ls-process-kicker{color:#51476E}\n  .ls-flash-question{font:clamp(1.6rem,6vw,2.25rem)/1.22 \"Young Serif\",Georgia,serif;letter-spacing:-.025em;margin:28px 0}\n  .ls-flash-hint{font-size:.76rem;color:#51476E;opacity:.8;margin-top:auto}\n  .ls-flash-answer{margin:22px 0 0}\n  .ls-flash-answer-text{font-size:clamp(1.15rem,4vw,1.5rem);line-height:1.45;font-weight:600;white-space:pre-wrap}\n  .ls-flash-answer p{font-size:.9rem;line-height:1.5;color:#51476E}\n  .ls-flash-answer small{display:block;font-size:.68rem;color:#51476E;margin-top:18px}\n  .ls-flash-reveal{width:100%;min-height:56px;margin:14px 0 0!important;border:0;border-radius:16px;background:var(--ink);color:var(--bg);font-size:.95rem;font-weight:750}\n  .ls-flash-rate{margin-top:22px}\n  .ls-flash-rate h3{font-size:1rem;margin:0 0 10px}\n  .ls-flash-ratings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n  .ls-flash-ratings button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:13px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--ink);min-height:70px}\n  .ls-flash-ratings button:nth-child(1){border-color:#E4A5A0;background:#F7E3E1}\n  .ls-flash-ratings button:nth-child(2){border-color:#E9C58A;background:#F8EDD8}\n  .ls-flash-ratings button:nth-child(3){border-color:#B9D99E;background:#EAF3E2}\n  .ls-flash-ratings button:nth-child(4){border-color:#A9D4E1;background:#E3F1F5}\n  .ls-flash-ratings strong{font-size:.83rem}\n  .ls-flash-ratings small{font-size:.67rem;opacity:.72}\n  @media(max-width:620px){.ls-flash-card{min-height:48vh;border-radius:22px}.ls-flash-ratings button{padding:11px}}\n";
  css.textContent += "\n  .ls-quiz-session{max-width:680px}\n  .ls-quiz-question{padding:24px 22px;margin:18px 0 12px;border-radius:22px;background:#CDE5B8;color:#292633;min-height:180px;display:flex;flex-direction:column;justify-content:center}\n  .ls-quiz-question .ls-process-kicker{color:#40543A}\n  .ls-quiz-question h2{font:clamp(1.45rem,5.5vw,2rem)/1.25 \"Young Serif\",Georgia,serif;color:#292633;margin:20px 0 0}\n  .ls-quiz-options{display:grid;gap:9px}\n  .ls-quiz-option{display:flex;align-items:center;gap:12px;width:100%;padding:15px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--ink);font:inherit;text-align:left;min-height:62px;cursor:pointer;transition:background .16s ease,border-color .16s ease,box-shadow .16s ease}\n  .ls-quiz-option>span{display:grid;place-items:center;flex:0 0 25px;height:25px;border:1px solid var(--line);border-radius:50%;font-weight:800}\n  .ls-quiz-option strong{font-size:.87rem;line-height:1.4}\n  .ls-quiz-option.is-correct{background:#EAF3E2;border-color:#A9C995;color:#263B23}\n  .ls-quiz-option.is-correct>span{background:#CDE5B8;border-color:#8CB477}\n  .ls-quiz-option.is-wrong{background:#F7E3E1;border-color:#E4A5A0;color:#633B38}\n  .ls-quiz-option.is-muted{opacity:.52}.ls-quiz-option.is-selected{outline:2px solid currentColor;outline-offset:1px}.ls-quiz-option:disabled{cursor:default}\n  .ls-quiz-hint{font-size:.8rem;color:var(--mute);text-align:center;margin:20px 0}\n  .ls-quiz-feedback{padding:15px;margin-top:12px;border-radius:15px;background:var(--surface);border:1px solid var(--line)}\n  .ls-quiz-feedback.correct{background:#EAF3E2;border-color:#A9C995}\n  .ls-quiz-feedback strong{font-size:.9rem}\n  .ls-quiz-feedback p{font-size:.85rem;line-height:1.5;margin:8px 0}\n  .ls-quiz-feedback small{font-size:.7rem;color:var(--mute)}\n  .ls-quiz-session .ls-flash-reveal{margin-top:14px!important}\n";
  css.textContent += "\n  .ls-summary-panel{margin:20px 0;padding:17px;border-radius:19px;background:#F5C9C4;color:#352B2A}\n  .ls-summary-panel h3{font:1.35rem/1.1 \"Young Serif\",Georgia,serif;margin:4px 0 5px;color:#352B2A}\n  .ls-summary-panel>p{font-size:.76rem;line-height:1.45;color:#5D4542;margin:0 0 12px}\n  .ls-summary-action{width:100%;padding:12px 14px;border:0;border-radius:13px;background:#352B2A;color:white;font-size:.82rem;font-weight:700}\n  .ls-summary-action:disabled{opacity:.55}\n  .ls-summary-list{display:grid;gap:8px;margin-top:12px}\n  .ls-summary-item{border-radius:14px;background:rgba(255,255,255,.62);overflow:hidden}\n  .ls-summary-item summary{padding:12px 13px;font-size:.82rem;font-weight:750;list-style:none;display:flex;justify-content:space-between;gap:8px}\n  .ls-summary-item summary::-webkit-details-marker{display:none}\n  .ls-summary-item summary:after{content:\"＋\"}\n  .ls-summary-item[open] summary:after{content:\"−\"}\n  .ls-summary-body{padding:0 13px 14px;font-size:.82rem;line-height:1.55;color:#403735;white-space:pre-wrap}\n  .ls-summary-body strong{font-weight:800}\n  .ls-summary-meta{font-size:.67rem;color:#765E5A;margin-top:10px}\n";
  css.textContent += '\n.ls-summary-toc{display:flex;gap:7px;overflow-x:auto;padding:2px 0 12px;scrollbar-width:none}.ls-summary-toc a{flex:0 0 auto;text-decoration:none;padding:7px 10px;border-radius:999px;background:rgba(255,255,255,.62);color:#493936;font-size:.7rem;font-weight:700}\n';
  css.textContent += "\n.ls-coverage{margin:18px 0;padding:17px;border:1px solid var(--line);border-radius:19px;background:var(--surface)}.ls-coverage-head{display:flex;justify-content:space-between;align-items:center;gap:12px}.ls-coverage-head h3{font:1.35rem/1.1 \"Young Serif\",Georgia,serif;margin:4px 0}.ls-coverage-head>strong{font-size:1.15rem;font-variant-numeric:tabular-nums}.ls-coverage>p{font-size:.73rem;line-height:1.45;color:var(--mute);margin:9px 0 12px}.ls-coverage-legend{display:flex;gap:14px;flex-wrap:wrap;margin:10px 0;font-size:.67rem;color:var(--mute)}.ls-coverage-legend span{display:flex;align-items:center;gap:5px}.ls-coverage-legend i{width:8px;height:8px;border-radius:50%;background:#A9C995}.ls-coverage-legend i.partial{background:#E9C58A}.ls-coverage-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 0;border-top:1px solid var(--line)}.ls-coverage-row>div:first-child{min-width:0}.ls-coverage-row strong{display:block;font-size:.82rem}.ls-coverage-row small{display:block;font-size:.67rem;color:var(--mute);margin-top:3px}.ls-coverage-count{display:flex;flex-direction:column;align-items:flex-end;gap:3px;white-space:nowrap;font-size:.68rem;color:var(--mute)}.ls-coverage-note{display:block;margin-top:12px;padding-top:10px;border-top:1px solid var(--line);font-size:.7rem;color:var(--mute)}@media(max-width:420px){.ls-coverage{padding:14px}.ls-coverage-count{font-size:.63rem}}\n";
  css.textContent += "\n.ls-syllabus-form{display:grid;gap:8px;margin:12px 0 15px}.ls-syllabus-form textarea{width:100%;padding:11px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit;font-size:.8rem;resize:vertical}.ls-syllabus-form button{justify-self:start;padding:9px 13px;border:0;border-radius:11px;background:var(--ink);color:var(--bg);font-size:.76rem;font-weight:750}.ls-coverage-legend i.missing{background:#E4A5A0}.ls-coverage-count button{border:0;background:transparent;color:var(--mute);font-size:.65rem;text-decoration:underline;padding:2px 0}\n";
  css.textContent += "\n.ls-mastery{margin:18px 0;padding:17px;border-radius:19px;background:#E3F1F5;color:#27383C}.ls-mastery .ls-process-kicker{color:#56747B}.ls-mastery h3{font:1.35rem/1.1 \"Young Serif\",Georgia,serif;color:#27383C;margin:4px 0}.ls-mastery>p{font-size:.73rem;line-height:1.45;color:#56747B;margin:9px 0 12px}.ls-mastery-row{padding:11px 0;border-top:1px solid rgba(39,56,60,.13)}.ls-mastery-title{display:flex;justify-content:space-between;gap:8px;font-size:.8rem}.ls-mastery-title small{font-size:.68rem;color:#56747B}.ls-mastery-bar{height:6px;border-radius:10px;background:rgba(39,56,60,.12);overflow:hidden;margin:8px 0}.ls-mastery-bar i{display:block;height:100%;border-radius:10px;background:#477D88}.ls-mastery-count{display:flex;gap:12px;flex-wrap:wrap;font-size:.65rem;color:#56747B}\n";
  css.textContent += "\n.ls-skill-diagnostics{margin:18px 0;padding:17px;border:1px solid var(--line);border-radius:19px;background:var(--surface)}.ls-skill-diagnostics>p{font-size:.73rem;line-height:1.5;color:var(--mute);margin:9px 0 12px}.ls-skill-diagnostic-row{padding:11px 0;border-top:1px solid var(--line)}.ls-skill-diagnostic-row>div:first-child{display:flex;justify-content:space-between;gap:8px;align-items:baseline}.ls-skill-diagnostic-row strong{font-size:.82rem}.ls-skill-diagnostic-row small{font-size:.66rem;color:var(--mute);text-align:right}.ls-skill-diagnostic-row .ls-mastery-bar{margin:8px 0 0}\n";
  css.textContent += `
  .ls-topic-flow-intro{margin:24px 0 16px;padding:18px;border:1px solid var(--line);border-radius:18px;background:var(--surface)}
  .ls-topic-flow-intro h3{margin:6px 0}.ls-topic-flow-intro p,.ls-topic-flow-note{color:var(--mute);font-size:.84rem;line-height:1.55}
  .ls-topic-flow-progress{display:grid;grid-template-columns:1fr auto;gap:8px;margin:20px 0 18px;font-size:.75rem;color:var(--mute)}
  .ls-topic-flow-progress .ls-process-track{grid-column:1/-1;margin:0;height:6px;background:var(--line)}
  .ls-topic-flow-progress .ls-process-track i{background:var(--coral)}
  .ls-topic-flow-question{padding:20px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}
  .ls-topic-flow-question h2{font-size:1.25rem;line-height:1.4;margin:8px 0 20px}
  .ls-topic-flow-question label{display:block;font-size:.82rem;font-weight:700;margin:14px 0 7px}
  .ls-topic-flow-question textarea{width:100%;min-height:145px;padding:13px;border:1px solid var(--line);border-radius:13px;background:var(--bg);color:var(--fg);font:inherit;resize:vertical}
  .ls-topic-flow-model{margin:18px 0;padding:16px;border-radius:15px;background:color-mix(in srgb,var(--lavender) 35%,var(--surface))}
  .ls-topic-flow-model h3{margin:0 0 8px;font-size:1rem}.ls-topic-flow-model p{line-height:1.6}
  .ls-topic-flow-rating{margin:18px 0 0}.ls-topic-flow-rating>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:10px 0}
  .ls-topic-flow-rating button[aria-pressed=true]{outline:2px solid var(--coral);outline-offset:1px}
  .ls-topic-flow-result{padding:22px;border-radius:20px;background:var(--surface);border:1px solid var(--line)}
  @media(max-width:600px){.ls-topic-flow-question{padding:15px}.ls-topic-flow-rating>div{grid-template-columns:1fr 1fr}}
  `;
  css.textContent += `
  /* Mobile rating grid: the shared 50% button rule must not halve each grid cell. */
  .ls-flash-ratings { width:100%; grid-template-columns:repeat(2,minmax(0,1fr)); }
  .ls-flash-ratings button[data-u="g"] {
    width:100%; min-width:0; max-width:100%; margin:0;
    box-sizing:border-box; overflow-wrap:anywhere;
  }
  @media(max-width:620px) {
    .ls-flash-card { min-height:clamp(260px,40vh,340px); }
    .ls-flash-rate { margin-top:16px; }
  }`;
  document.head.appendChild(css);

  const previousStudyView = views.Studium;


  function quizSession() {
    const card = R.list[R.i];
    if (!card) return '<div class="ls-process-session">' + previousStudyView() + '</div>';
    const total = R.list.length, current = R.i + 1;
    const percent = Math.round((current - 1) / Math.max(1,total) * 100);
    const multiple = card.opts?.length > 1;
    if (multiple) R.o ??= mix(card.opts.map((value,index) => [value,index===0]));
    const options = multiple ? R.o.map(([value,correct],index) => {
      const selected = R.selected === index;
      const cls = R.show ? (correct ? 'is-correct'+(selected?' is-selected':'') : selected ? 'is-wrong is-selected' : 'is-muted') : '';
      return '<button type="button" class="ls-quiz-option '+cls+'" data-u="pick" data-v="'+index+'" '+(R.show?'disabled':'')+'><span>'+(R.show?(correct?'✓':selected?'×':''):'')+'</span><strong>'+esc(value)+'</strong></button>';
    }).join('') : '';
    const openAnswer = R.show
      ? '<article class="ls-quiz-feedback"><strong>Deine Antwort</strong><p>'+(R.userAnswer?esc(R.userAnswer):'<em>Keine Antwort eingetragen.</em>')+'</p><strong>Musterlösung</strong><p>'+esc(card.a)+'</p></article>'
      : '<section class="ls-quiz-free-answer"><label for="ls-quiz-answer">Deine Antwort</label><textarea id="ls-quiz-answer" placeholder="Erkläre den Zusammenhang oder wende das Modell an …">'+esc(R.userAnswer||'')+'</textarea><p class="ls-quiz-hint">Formuliere deine Antwort zunächst selbst. Danach vergleichst du sie mit der Musterlösung.</p></section>';
    const selfRate = '<section class="ls-quiz-self-rate"><strong>Wie vollständig war deine Antwort?</strong><div>'+
      [['0','Nicht gewusst'],['1','Teilweise'],['2','Gut'],['3','Vollständig']].map(([value,label])=>'<button type="button" data-u="quiz-grade" data-v="'+value+'" '+(String(R.selfGrade)===value?'aria-pressed="true"':'')+'>'+label+'</button>').join('')+
      '</div><button type="button" class="ls-flash-reveal" data-u="next" '+(R.selfGrade==null?'disabled':'')+'>Nächste Frage →</button></section>';
    return '<div class="ls-process-session ls-quiz-session">'+
      '<div class="ls-flash-top"><button type="button" data-u="end">← Beenden</button><span>QUIZ</span><strong>'+current+' / '+total+'</strong></div>'+
      '<div class="ls-flash-progress"><i style="width:'+percent+'%"></i></div>'+
      '<div class="ls-flash-context"><span>'+esc(card.ch||'Wissenscheck')+'</span><span>'+R.log.filter(x=>x[1]).length+' richtig</span></div>'+
      '<article class="ls-quiz-question"><span class="ls-process-kicker">FRAGE '+current+'</span><h2>'+esc(card.q)+'</h2></article>'+
      (multiple?'<section class="ls-quiz-options">'+options+'</section>':openAnswer)+
      (R.show?'<article class="ls-quiz-feedback"><strong>'+(multiple?(R.fb||'Auswertung'):'Vergleiche deine Antwort')+'</strong>'+
        (card.why?'<p>'+esc(card.why)+'</p>':'')+'<small>'+esc(card.src||'')+'</small></article>'+
        (multiple?'<button type="button" class="ls-flash-reveal" data-u="next">Nächste Frage →</button>':selfRate):
        (multiple?'':'<button type="button" class="ls-flash-reveal" data-u="show">Antwort vergleichen</button>'))+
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
    const set = project.learningSet && typeof project.learningSet === 'object' ? project.learningSet : {};
    const content = Array.isArray(set.content) ? set.content : [];
    const setTopics = Array.isArray(set.topics) ? set.topics : [];
    const topics = [];
    const add = value => {
      const name = String(value || '').trim();
      if (name && !topics.some(topic => topic.toLocaleLowerCase() === name.toLocaleLowerCase())) topics.push(name);
    };
    setTopics.forEach(topic => add(topic.title));
    content.forEach(item => {
      const parent = setTopics.find(topic => String(topic.id) === String(item.topicId));
      add(parent ? parent.title : item.title);
    });
    cards.forEach(card => add(card.ch || 'Allgemein'));
    (Array.isArray(project.syllabusTopics) ? project.syllabusTopics : []).forEach(add);
    return topics.map(topic => {
      const parent = setTopics.find(item => String(item.title || '').toLocaleLowerCase() === topic.toLocaleLowerCase());
      const topicCards = cards.filter(card => (card.ch || 'Allgemein').toLocaleLowerCase() === topic.toLocaleLowerCase());
      const units = content.filter(item => parent
        ? String(item.topicId || '') === String(parent.id)
        : String(item.title || '').toLocaleLowerCase() === topic.toLocaleLowerCase());
      return {topic, cards: topicCards, units};
    });
  }


  let activeContentProjectId = null;
  let activeContentIndex = 0;

  let activeTopicFlow = null;

  function topicQuestions(project, topicId) {
    const set = project.learningSet || {};
    const topic = (set.topics || []).find(item => String(item.id) === String(topicId));
    const source = (set.questions || []).filter(item =>
      String(item.topicId) === String(topicId) &&
      !String(item.id || '').startsWith('original-') &&
      String(item.prompt || item.question || '').trim() &&
      String(item.answer || item.modelAnswer || '').trim()
    );
    const selected = [];
    const used = new Set();
    (topic && topic.learningObjectives || []).forEach(objective => {
      const match = source.find(question => !used.has(question.id) &&
        Array.isArray(question.objectiveIds) && question.objectiveIds.includes(objective.id));
      if (match) { selected.push(match); used.add(match.id); }
    });
    (topic && topic.learningObjectives || []).forEach(objective => {
      const match = source.find(question => !used.has(question.id) &&
        Array.isArray(question.objectiveIds) && question.objectiveIds.includes(objective.id));
      if (match && selected.length < 6) { selected.push(match); used.add(match.id); }
    });
    source.forEach(question => {
      if (selected.length < 6 && !used.has(question.id)) {
        selected.push(question); used.add(question.id);
      }
    });
    return selected.slice(0, 6);
  }

  function topicLearningView(project) {
    const flow = activeTopicFlow;
    const set = project.learningSet || {};
    const topic = (set.topics || []).find(item => String(item.id) === String(flow.topicId));
    const questions = topicQuestions(project, flow.topicId);
    const progress = project.topicLearningProgress || {};
    const saved = progress[flow.topicId] || {answers:{}};
    const answers = saved.answers || {};
    const completed = flow.phase === 'complete';
    const current = questions[flow.index] || null;
    const ratings = Object.values(answers).filter(item => item && item.rating != null);
    const confident = ratings.filter(item => Number(item.rating) >= 2).length;
    const header = '<button type="button" class="ls-process-back" data-topic-flow-action="back">← Zurück zum Lerntext</button>' +
      '<span class="ls-process-kicker">VOM GRUNDLAGENWISSEN ZUM VERSTÄNDNIS</span><h1 class="ls-process-title">' + esc(topic && topic.title || 'Themenblock') + '</h1>';
    if (!questions.length) return '<div class="ls-process ls-topic-flow">' + header + '<p>Für diesen Themenblock sind noch keine passenden Verständnisfragen hinterlegt.</p></div>';
    if (completed) {
      return '<div class="ls-process ls-topic-flow">' + header +
        '<section class="ls-topic-flow-result"><span class="ls-process-kicker">THEMENBLOCK BEARBEITET</span><h2>Erster Lernzyklus abgeschlossen</h2><p>Du hast ' + ratings.length + ' von ' + questions.length + ' Fragen eingeschätzt. ' + confident + ' Antworten hast du als gut oder sicher bewertet.</p><p>Unsichere Antworten bleiben als Lernhinweis erhalten. Die regulären Quizfragen, Lernkarten und Wiederholungen bleiben unverändert.</p><button type="button" class="primary" data-topic-flow-action="retry">Fragen erneut bearbeiten</button> <button type="button" data-topic-flow-action="back">Zum Lerntext</button></section></div>';
    }
    const response = answers[current.id] || {};
    const percent = Math.round(flow.index / Math.max(1, questions.length) * 100);
    return '<div class="ls-process ls-topic-flow">' + header +
      '<div class="ls-topic-flow-progress"><span>VERSTÄNDNISFRAGEN</span><strong>' + (flow.index + 1) + ' / ' + questions.length + '</strong><div class="ls-process-track"><i style="width:' + percent + '%"></i></div></div>' +
      '<article class="ls-topic-flow-question"><span class="ls-process-kicker">FRAGE ' + (flow.index + 1) + '</span><h2>' + esc(current.prompt || current.question) + '</h2>' +
      '<label for="ls-topic-flow-answer">Erkläre es zunächst in eigenen Worten</label><textarea id="ls-topic-flow-answer" rows="6" placeholder="Schreibe auf, was du verstanden hast …">' + esc(response.answer || '') + '</textarea>' +
      '<button type="button" class="primary" data-topic-flow-action="reveal"' + (response.revealed ? ' disabled' : '') + '>' + (response.revealed ? 'Antwort aufgedeckt' : 'Antwort vergleichen') + '</button>' +
      (response.revealed ? '<section class="ls-topic-flow-model"><h3>Musterlösung / Kerngedanke</h3><p>' + esc(current.modelAnswer || current.answer) + '</p>' + (current.explanation ? '<p>' + esc(current.explanation) + '</p>' : '') + (current.sourceRef ? '<small>Quelle: ' + esc(current.sourceRef) + (current.sourceQuote ? ' · ' + esc(current.sourceQuote) : '') + '</small>' : '') + '</section>' +
        '<section class="ls-topic-flow-rating"><strong>Wie gut konntest du den Inhalt erklären?</strong><div>' +
        [['0','Noch nicht verstanden'],['1','Teilweise verstanden'],['2','Im Wesentlichen verstanden'],['3','Sicher erklären']].map(([value,label]) => '<button type="button" data-topic-flow-rating="' + value + '"' + (String(response.rating) === value ? ' aria-pressed="true"' : '') + '>' + label + '</button>').join('') +
        '</div><button type="button" class="primary" data-topic-flow-action="next" ' + (response.rating == null ? 'disabled' : '') + '>' + (flow.index === questions.length - 1 ? 'Lernzyklus abschließen' : 'Nächste Frage') + ' →</button></section>' : '') +
      '</article><p class="ls-topic-flow-note">Die Fragen bauen auf dem gerade gelesenen Stoff auf. Erst antworten, dann vergleichen und ehrlich einschätzen – die Musterlösung wird nicht vorweggenommen.</p></div>';
  }

  document.addEventListener('input', function(event) {
    if (!activeTopicFlow || event.target.id !== 'ls-topic-flow-answer') return;
    const project = (Y.projects || []).find(item => String(item.id) === String(activeTopicFlow.projectId));
    if (!project) return;
    const question = topicQuestions(project, activeTopicFlow.topicId)[activeTopicFlow.index];
    if (!question) return;
    project.topicLearningProgress ||= {};
    const record = project.topicLearningProgress[activeTopicFlow.topicId] ||= {answers:{}};
    record.answers ||= {};
    const previous = record.answers[question.id] || {};
    record.answers[question.id] = {...previous, answer:event.target.value, revealed:false, rating:null};
    record.index = activeTopicFlow.index; record.phase = 'questions';
    save();
  });

  document.addEventListener('click', function(event) {
    const button = event.target.closest('[data-topic-flow-action], [data-topic-flow-rating]');
    if (!button || !activeTopicFlow) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const project = (Y.projects || []).find(item => String(item.id) === String(activeTopicFlow.projectId));
    if (!project) return;
    const questions = topicQuestions(project, activeTopicFlow.topicId);
    const question = questions[activeTopicFlow.index];
    project.topicLearningProgress ||= {};
    const record = project.topicLearningProgress[activeTopicFlow.topicId] ||= {answers:{}};
    record.answers ||= {};
    const response = question ? (record.answers[question.id] ||= {answer:'',revealed:false,rating:null}) : null;
    if (button.dataset.topicFlowAction === 'back') { activeTopicFlow = null; draw(); return; }
    if (button.dataset.topicFlowAction === 'retry') {
      activeTopicFlow.index = 0; activeTopicFlow.phase = 'questions'; record.index = 0; record.phase = 'questions';
      questions.forEach(item => { if (record.answers[item.id]) record.answers[item.id] = {...record.answers[item.id],revealed:false,rating:null}; });
      save(); draw(); return;
    }
    if (button.dataset.topicFlowAction === 'reveal') {
      const field = document.getElementById('ls-topic-flow-answer');
      if (field) response.answer = field.value;
      if (!String(response.answer || '').trim()) { alert('Schreibe zuerst deine eigene Erklärung auf.'); return; }
      response.revealed = true; save(); draw(); return;
    }
    if (button.dataset.topicFlowRating != null) {
      response.rating = Number(button.dataset.topicFlowRating); save(); draw(); return;
    }
    if (button.dataset.topicFlowAction === 'next') {
      const field = document.getElementById('ls-topic-flow-answer');
      if (field) response.answer = field.value;
      if (response.rating == null) return;
      if (activeTopicFlow.index >= questions.length - 1) { activeTopicFlow.phase = 'complete'; record.phase = 'complete'; project.studyContentProgress ||= {}; project.studyContentProgress[String(record.contentIndex ?? activeTopicFlow.contentIndex ?? activeContentIndex)] = true; }
      else { activeTopicFlow.index += 1; record.index = activeTopicFlow.index; record.phase = 'questions'; }
      save(); draw();
    }
  }, true);

  let activeChapterIndex = 0;
  let activeChapterStage = 'read';

  function chapterQuestionForChapter(project, item, chapterIndex) {
    const pool = (project.learningSet && project.learningSet.questions || []).filter(question =>
      String(question.topicId) === String(item.topicId) &&
      String(question.prompt || question.question || '').trim() &&
      String(question.modelAnswer || question.answer || '').trim()
    );
    const sections = Array.isArray(item.sections) ? item.sections : [];
    const stopWords = new Set(('the and for with from that this what which when where how why are was were has have into about than then their they them your you can may will would should could its our all any not but also use using used based through between across according course chapter section leadership approach model').split(' '));
    const tokens = value => String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(word => word.length > 2 && !stopWords.has(word));
    const chapterData = [null, ...sections].map((section, index) => {
      const heading = section ? section.heading : item.title || '';
      const body = section ? section.body : (item.orientation || item.summary || '');
      const keyPoints = section && Array.isArray(section.keyPoints) ? section.keyPoints.join(' ') : (item.keyPoints || []).join(' ');
      return {index, headingTokens:new Set(tokens(heading)), contentTokens:new Set([...tokens(heading), ...tokens(body), ...tokens(keyPoints)]), objectiveIds:new Set(section?.objectiveIds || [])};
    });
    const scoreQuestion = (question, chapter) => {
      const questionTokens = new Set(tokens([question.prompt || question.question, question.modelAnswer || question.answer, question.explanation || ''].join(' ')));
      let score = 0;
      for (const word of chapter.contentTokens) if (questionTokens.has(word)) score += chapter.headingTokens.has(word) ? 4 : 1;
      const objectiveIds = Array.isArray(question.objectiveIds) ? question.objectiveIds : [];
      const objectives = Array.isArray(item.learningObjectives) ? item.learningObjectives : [];
      for (const objective of objectives) {
        if (!objectiveIds.includes(objective.id)) continue;
        score += Math.max(2, tokens(objective.text).filter(word => chapter.contentTokens.has(word)).length * 2);
      }
      if ([...chapter.objectiveIds].some(id => objectiveIds.includes(id))) score += 12;
      return score;
    };
    const scoredChapters = chapterData.map(chapter => ({chapter,scores:pool.map(question=>scoreQuestion(question,chapter))}));
    scoredChapters.sort((a,b)=>Math.max(...b.scores)-Math.max(...a.scores)||a.chapter.index-b.chapter.index);
    const assignments = new Map(),used = new Set();
    scoredChapters.forEach(entry => {
      let bestIndex = -1,bestScore = -1;
      entry.scores.forEach((score,index)=>{if(!used.has(index)&&score>bestScore){bestScore=score;bestIndex=index;}});
      if(bestIndex>=0&&bestScore>=2){used.add(bestIndex);assignments.set(String(pool[bestIndex].id),entry.chapter.index);}
    });
    pool.forEach(question => {
      if(assignments.has(String(question.id)))return;
      const scores=chapterData.map(chapter=>scoreQuestion(question,chapter));
      assignments.set(String(question.id),scores.indexOf(Math.max(...scores)));
    });
    const target=Math.max(0,Number(chapterIndex)||0);
    if(pool.length===1&&target===0)return pool[0];
    const ranked=pool.filter(question=>assignments.get(String(question.id))===target).map(question=>({
      question,bestIndex:target,bestScore:scoreQuestion(question,chapterData[target])
    })).filter(entry=>entry.bestScore>=2);
    const typePriority = {multi_select:10,matching:10,ordering:10,cloze:10,single_choice:8,true_false:8,short_answer:6,open:5,case:4,flashcard:3};
    ranked.sort((a,b) => b.bestScore-a.bestScore || (typePriority[b.question.type]||0)-(typePriority[a.question.type]||0));
    const interactive = ranked.find(entry => ['single_choice','true_false','multi_select','matching','ordering','cloze'].includes(entry.question.type));
    const strongest = ranked[0];
    if (interactive && strongest && !['single_choice','true_false','multi_select','matching','ordering','cloze'].includes(strongest.question.type) && interactive.bestScore >= Math.max(2, strongest.bestScore * .65)) return interactive.question;
    return strongest?.question || null;
  }

  function chapterQuizQuestions(project, item, chapterIndex) {
    const question = chapterQuestionForChapter(project, item, chapterIndex);
    if (!question) return [];
    const type = String(question.type || '');
    if (['single_choice','true_false'].includes(type)) {
      return Array.isArray(question.options) && question.options.length >= 2 && Array.isArray(question.correctIndices) && question.correctIndices.length === 1 ? [question] : [];
    }
    if (type === 'multi_select') return Array.isArray(question.options) && question.options.length >= 2 && Array.isArray(question.correctIndices) && question.correctIndices.length >= 1 ? [question] : [];
    if (type === 'matching') return Array.isArray(question.leftItems) && question.leftItems.length && Array.isArray(question.rightItems) && Array.isArray(question.correctPairs) ? [question] : [];
    if (type === 'ordering') return Array.isArray(question.items) && question.items.length >= 2 && Array.isArray(question.correctOrder) ? [question] : [];
    if (type === 'cloze') return Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length ? [question] : [];
    return [];
  }

  function chapterQuizAnswerSubmitted(answer) {
    return typeof answer === 'number' || !!(answer && typeof answer === 'object' && answer.submitted);
  }

  function chapterQuizAnswerMarkup(question, savedAnswer) {
    const id = esc(question.id);
    const type = String(question.type || '');
    const submitted = chapterQuizAnswerSubmitted(savedAnswer);
    const savedValue = typeof savedAnswer === 'number' ? savedAnswer : submitted ? savedAnswer.value : null;
    const answerCorrect = typeof savedAnswer === 'number' ? question.correctIndices?.includes(savedAnswer) : !!savedAnswer?.correct;
    let controls = '';
    if (type === 'single_choice' || type === 'true_false' || type === 'multi_select') {
      const multi = type === 'multi_select';
      controls = '<div class="ls-chapter-quiz-options">' + question.options.map((option,index) =>
        '<label class="ls-chapter-quiz-option"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="chapter-' + id + '" value="' + index + '" ' +
        ((multi ? Array.isArray(savedValue) && savedValue.includes(index) : savedValue != null && Number(savedValue) === index) ? 'checked' : '') + (submitted ? ' disabled' : '') + '><span>' + esc(option) + '</span></label>'
      ).join('') + '</div>';
    } else if (type === 'matching') {
      controls = '<div class="ls-chapter-match-list">' + question.leftItems.map((left,index) => {
        const selected = submitted && savedValue ? savedValue[left] : '';
        return '<label><span>' + esc(left) + '</span><select data-chapter-match="' + id + '" data-match-left="' + esc(left) + '" ' + (submitted ? 'disabled' : '') + '><option value="">Zuordnen …</option>' +
          question.rightItems.map(right => '<option value="' + esc(right) + '" ' + (selected === right ? 'selected' : '') + '>' + esc(right) + '</option>').join('') + '</select></label>';
      }).join('') + '</div>';
    } else if (type === 'ordering') {
      controls = '<div class="ls-chapter-order-list">' + question.items.map((item,index) => {
        const selected = submitted && savedValue ? savedValue[item] : '';
        return '<label><span>' + esc(item) + '</span><select data-chapter-order="' + id + '" data-order-item="' + esc(item) + '" ' + (submitted ? 'disabled' : '') + '><option value="">Position …</option>' +
          question.items.map((_,rank) => '<option value="' + (rank+1) + '" ' + (String(selected) === String(rank+1) ? 'selected' : '') + '>' + (rank+1) + '</option>').join('') + '</select></label>';
      }).join('') + '</div>';
    } else if (type === 'cloze') {
      controls = '<input class="ls-chapter-cloze" type="text" data-chapter-cloze="' + id + '" value="' + esc(savedValue || '') + '" placeholder="Deine Antwort …" ' + (submitted ? 'disabled' : '') + '>';
    }
    const feedback = submitted ? '<p class="ls-chapter-quiz-feedback">' + (answerCorrect ? 'Richtig.' : 'Noch nicht richtig.') + ' ' + esc(question.explanation || question.modelAnswer || '') + '</p>' : '';
    return '<article class="ls-chapter-quiz-question" data-chapter-question="' + id + '"><small>' + esc(String(type).replace(/_/g,' ').toUpperCase()) + '</small><h3>' + esc(question.prompt || question.question) + '</h3>' + controls +
      (submitted ? feedback : '<button type="button" class="primary" data-chapter-submit="' + id + '">' + (type === 'cloze' ? 'Antwort prüfen' : 'Auswerten') + '</button>') + '</article>';
  }

  function releaseChapterStudyCards(project, item, chapterIndex) {
    (Y.cards || []).filter(card => String(card.p) === String(project.id) && card.learningGate &&
      String(card.learningContentId) === String(item.id) && Number(card.learningChapterIndex) === Number(chapterIndex)
    ).forEach(card => {
      const state = Y.st[card.id] ||= {box:0,due:0,right:0,wrong:0,days:[]};
      if (!Number(state.due)) state.due = 0;
    });
  }

  function chapterReviewPrompt(project, item, chapterIndex) {
    const question = chapterQuestionForChapter(project, item, chapterIndex);
    if (question) {
      return {
        prompt: question.prompt || question.question,
        answer: question.modelAnswer || question.answer,
        criteria: question.explanation ? [question.explanation] : []
      };
    }
    const sections = Array.isArray(item.sections) ? item.sections : [];
    const chapter = chapterIndex === 0 ? null : sections[chapterIndex - 1];
    const heading = chapter ? chapter.heading : item.title || 'Einführung';
    const body = String(chapter ? chapter.body : (item.orientation || item.summary || '')).trim();
    const keyPoints = (chapter ? chapter.keyPoints : item.keyPoints) || [];
    const answer = keyPoints.length ? keyPoints.map(point => '• ' + point).join('\\n') : body;
    return {
      prompt: 'Erkläre die zentrale Aussage von „' + heading + '“ in eigenen Worten und nenne die wichtigsten Aspekte.',
      answer: answer || 'Formuliere die zentrale Aussage und beziehe dich auf die Inhalte dieses Kapitels.',
      criteria: keyPoints.slice(0, 3)
    };
  }

  function contentReaderView(project) {
    const units = project.learningSet && Array.isArray(project.learningSet.content) ? project.learningSet.content : [];
    const item = units[activeContentIndex];
    if (!item) { activeContentProjectId = null; return projectView(project); }
    const sections = Array.isArray(item.sections) ? item.sections : [];
    const chapterCount = sections.length + 1;
    const savedAll = project.chapterLearningProgress || {};
    const saved = savedAll[String(item.id)] || {chapterIndex:0,stage:'read',quizAnswers:{}};
    activeChapterIndex = Math.min(chapterCount - 1, Math.max(0, Number(saved.chapterIndex) || 0));
    activeChapterStage = saved.stage === 'quiz' ? 'quiz' : 'read';
    const chapterDone = Array.from({length:chapterCount}, (_, index) => !!(saved.completed && saved.completed[index]));
    const completedCount = chapterDone.filter(Boolean).length;
    const percent = Math.round(completedCount / Math.max(1, chapterCount) * 100);
    const courseMedia = project.learningSet && Array.isArray(project.learningSet.media) ? project.learningSet.media : [];
    const renderMedia = section => (section.mediaIds || []).map(id => {
      const graphic = courseMedia.find(media => String(media.id) === String(id));
      if (!graphic || !graphic.path && !graphic.url) return '';
      const src = esc(graphic.path || graphic.url);
      const title = esc(graphic.title || 'Course diagram');
      const description = graphic.description ? '<p class="ls-reader-figure-description">' + esc(graphic.description) + '</p>' : '';
      const source = graphic.source ? '<small>Source: ' + esc(graphic.source) + ' · Diagram redrawn for this lesson</small>' : '<small>Diagram redrawn for this lesson from the course material.</small>';
      return '<figure class="ls-reader-figure"><img src="' + src + '" alt="' + title + '" loading="lazy"><figcaption>' + title + '</figcaption>' + description + source + '</figure>';
    }).join('');
    const chapter = activeChapterIndex === 0 ? null : sections[activeChapterIndex - 1];
    const heading = chapter ? chapter.heading : 'Einführung: Überblick und Lernziele';
    const body = chapter ? chapter.body : (item.orientation || item.summary || 'In dieser Einführung erhältst du einen Überblick über das Thema und seine Bedeutung.');
    const chapterMedia = chapter ? renderMedia(chapter) : '';
    const keyPoints = chapter ? chapter.keyPoints || [] : item.keyPoints || [];
    const chapterExamples = chapter ? [] : item.examples || [];
    const chapterMisconceptions = chapter ? [] : item.misconceptions || [];
    const chapterTakeaways = chapter ? [] : item.takeaways || [];
    const memoryAid = activeChapterIndex === chapterCount - 1 ? item.memoryAid : null;
    const inQuiz = activeChapterStage === 'quiz';
    const quizQuestions = inQuiz ? chapterQuizQuestions(project, item, activeChapterIndex) : [];
    const quizAnswers = saved.quizAnswers || {};
    const chapterReviews = saved.chapterReviews || {};
    const review = chapterReviewPrompt(project, item, activeChapterIndex);
    const reviewState = chapterReviews[String(activeChapterIndex)] || {};
    const quizMarkup = inQuiz ? (quizQuestions.length ? '<section class="ls-chapter-quiz"><span class="ls-process-kicker">KURZER WISSENSCHECK</span><h2>Bevor es weitergeht</h2><p>Bearbeite die Aufgabe zum gerade gelesenen Kapitel. Je nach Inhalt kannst du auswählen, zuordnen, sortieren oder einen Begriff ergänzen.</p>' +
      quizQuestions.map(question => chapterQuizAnswerMarkup(question, quizAnswers[question.id])).join('') +
      '<button type="button" class="primary" data-chapter-action="continue" ' + (quizQuestions.some(question => !chapterQuizAnswerSubmitted(quizAnswers[question.id])) ? 'disabled' : '') + '>Kapitel abschließen und weiter →</button></section>' : '<section class="ls-chapter-quiz"><span class="ls-process-kicker">AKTIVER WISSENSABRUF</span><h2>Kurze Wiederholung</h2><h3>' + esc(review.prompt) + '</h3><p>Schreibe zuerst deine eigene Antwort. Vergleiche sie anschließend mit den Kernpunkten und schätze ein, wie sicher du den Inhalt erklären kannst.</p><textarea id="ls-chapter-reflection" data-chapter-review-answer rows="5" placeholder="Deine Antwort …">' + esc(reviewState.answer || '') + '</textarea>' + (reviewState.revealed ? '<div class="ls-chapter-review-answer"><strong>Musterantwort / Kernpunkte</strong><p>' + esc(review.answer) + '</p></div><div class="ls-chapter-review-rating"><strong>Wie sicher kannst du das erklären?</strong><div>' + [[0,'Noch nicht'],[1,'Teilweise'],[2,'Im Wesentlichen'],[3,'Sicher']].map(([value,label]) => '<button type="button" data-chapter-action="rate" data-rating="' + value + '" class="' + (Number(reviewState.rating) === value ? 'is-selected' : '') + '">' + label + '</button>').join('') + '</div></div>' : '<button type="button" class="primary" data-chapter-action="reveal">Antwort vergleichen</button>') + '<button type="button" class="primary" data-chapter-action="continue" ' + (!reviewState.revealed || reviewState.rating == null ? 'disabled' : '') + '>Kapitel abschließen und weiter →</button></section>') : '';
    const readMarkup = '<header class="ls-reader-head"><span class="ls-process-kicker">' + esc(project.name) + ' · KAPITEL ' + (activeChapterIndex + 1) + ' / ' + chapterCount + '</span><h1>' + esc(heading) + '</h1>' + (activeChapterIndex === 0 ? '<p>' + esc(item.title || '') + '</p>' : '') + '</header>' +
      (body ? '<section class="ls-reader-section"><p>' + esc(body) + '</p></section>' : '') + chapterMedia +
      (keyPoints.length ? '<aside class="ls-reader-takeaways"><strong>' + (activeChapterIndex === 0 ? 'Das lernst du in diesem Thema' : 'Wichtige Punkte') + '</strong><ul>' + keyPoints.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></aside>' : '') +
      (chapterExamples.length ? '<section class="ls-reader-extra"><h3>Beispiele</h3><ul>' + chapterExamples.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></section>' : '') +
      (chapterMisconceptions.length ? '<section class="ls-reader-extra"><h3>Häufige Verwechslungen</h3><ul>' + chapterMisconceptions.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></section>' : '') +
      (chapterTakeaways.length ? '<aside class="ls-reader-takeaways"><strong>Das solltest du mitnehmen</strong><ul>' + chapterTakeaways.map(point => '<li>' + esc(point) + '</li>').join('') + '</ul></aside>' : '') +
      (memoryAid ? '<aside class="ls-reader-takeaways ls-reader-memory-aid"><strong>Eselsbrücke</strong><h3>' + esc(memoryAid.title || 'Merke dir das') + '</h3><p><strong>' + esc(memoryAid.mnemonic || '') + '</strong></p><p>' + esc(memoryAid.explanation || '') + '</p>' + (memoryAid.examTip ? '<p><strong>Klausurtipp:</strong> ' + esc(memoryAid.examTip) + '</p>' : '') + '</aside>' : '');
    return '<div class="ls-process ls-content-reader"><button type="button" class="ls-process-back" data-content-action="back">← Zurück zum Lernprojekt</button>' +
      '<div class="ls-reader-progress"><span>THEMENFORTSCHRITT</span><strong>' + completedCount + ' von ' + chapterCount + ' Kapiteln abgeschlossen</strong><div class="ls-process-track"><i style="width:' + percent + '%"></i></div></div>' +
      '<nav class="ls-reader-chapter-nav" aria-label="Kapitel">' + Array.from({length:chapterCount}, (_, index) => '<button type="button" data-chapter-jump="' + index + '" class="' + (index === activeChapterIndex ? 'is-active' : '') + '" ' + (index > 0 && !chapterDone[index - 1] ? 'disabled' : '') + '><span>' + (chapterDone[index] ? '✓' : index + 1) + '</span>' + (index === 0 ? 'Einführung' : esc(sections[index - 1].heading.replace(/^\d+\.\s*/,''))) + '</button>').join('') + '</nav>' +
      (inQuiz ? quizMarkup : readMarkup) +
      (inQuiz ? '' : '<div class="ls-reader-actions"><button type="button" data-chapter-action="previous" ' + (activeChapterIndex === 0 ? 'disabled' : '') + '>← Zurück</button><button type="button" class="primary" data-chapter-action="start-quiz">' + (activeChapterIndex === 0 ? 'Einführung abschließen' : 'Kapitel gelesen – zum Quiz →') + '</button></div>') +
      '</div>';
  }

  document.addEventListener('click', function(event) {
    const answerButton = event.target.closest('[data-chapter-answer]');
    const submitButton = event.target.closest('[data-chapter-submit]');
    const jumpButton = event.target.closest('[data-chapter-jump]');
    const actionButton = event.target.closest('[data-chapter-action]');
    if (!answerButton && !submitButton && !jumpButton && !actionButton) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const project = (Y.projects || []).find(item => String(item.id) === String(activeContentProjectId));
    if (!project) return;
    const units = project.learningSet && project.learningSet.content || [];
    const item = units[activeContentIndex];
    if (!item) return;
    project.chapterLearningProgress ||= {};
    const record = project.chapterLearningProgress[String(item.id)] ||= {chapterIndex:0,stage:'read',completed:{},quizAnswers:{}};
    record.completed ||= {}; record.quizAnswers ||= {}; record.chapterReviews ||= {};
    if (actionButton && actionButton.dataset.chapterAction === 'reveal') {
      const field = document.getElementById('ls-chapter-reflection');
      const answer = String(field && field.value || '').trim();
      if (!answer) { alert('Schreibe zuerst deine eigene Antwort auf.'); return; }
      record.chapterReviews[String(activeChapterIndex)] = {...(record.chapterReviews[String(activeChapterIndex)] || {}), answer, revealed:true, rating:null};
      save(); draw(); return;
    }
    if (actionButton && actionButton.dataset.chapterAction === 'rate') {
      const reviewRecord = record.chapterReviews[String(activeChapterIndex)] || {};
      if (!reviewRecord.revealed) return;
      reviewRecord.rating = Number(actionButton.dataset.rating);
      record.chapterReviews[String(activeChapterIndex)] = reviewRecord;
      save(); draw(); return;
    }
    const chapterCount = (item.sections || []).length + 1;
    const questions = chapterQuizQuestions(project, item, activeChapterIndex);
    if (submitButton) {
      const question = questions.find(entry => String(entry.id) === String(submitButton.dataset.chapterSubmit));
      const article = submitButton.closest('[data-chapter-question]');
      if (!question || !article || record.quizAnswers[question.id]?.submitted) return;
      const type = String(question.type || '');
      let value = null, correct = false;
      if (type === 'single_choice' || type === 'true_false') {
        const selected = article.querySelector('input[type="radio"]:checked');
        if (!selected) return;
        value = Number(selected.value);
        correct = question.correctIndices.includes(value);
      } else if (type === 'multi_select') {
        value = [...article.querySelectorAll('input[type="checkbox"]:checked')].map(input => Number(input.value)).sort((a,b)=>a-b);
        if (!value.length) return;
        const expected = [...question.correctIndices].map(Number).sort((a,b)=>a-b);
        correct = value.length === expected.length && value.every((entry,index)=>entry === expected[index]);
      } else if (type === 'matching') {
        value = {};
        article.querySelectorAll('[data-chapter-match]').forEach(select => { value[select.dataset.matchLeft] = select.value; });
        if (Object.values(value).some(entry => !entry)) return;
        correct = question.correctPairs.every(pair => value[pair.left] === pair.right);
      } else if (type === 'ordering') {
        value = {};
        article.querySelectorAll('[data-chapter-order]').forEach(select => { value[select.dataset.orderItem] = Number(select.value); });
        const ranks = Object.values(value);
        if (ranks.some(rank => !rank) || new Set(ranks).size !== ranks.length) return;
        const ordered = Object.keys(value).sort((a,b)=>value[a]-value[b]);
        correct = ordered.every((entry,index)=>entry === question.correctOrder[index]);
      } else if (type === 'cloze') {
        const input = article.querySelector('[data-chapter-cloze]');
        value = String(input?.value || '').trim();
        if (!value) return;
        const normalize = text => String(text || '').normalize('NFKC').toLocaleLowerCase().replace(/[.,!?;:]/g,'').trim();
        correct = question.acceptedAnswers.some(answer => normalize(answer) === normalize(value));
      }
      record.quizAnswers[question.id] = {value,correct,submitted:true};
      save(); draw(); return;
    }
    if (answerButton) {
      const question = questions.find(entry => String(entry.id) === String(answerButton.dataset.chapterAnswer));
      if (!question || record.quizAnswers[question.id] != null) return;
      record.quizAnswers[question.id] = Number(answerButton.dataset.chapterOption);
      save(); draw(); return;
    }
    if (jumpButton) {
      const target = Number(jumpButton.dataset.chapterJump);
      if (target > 0 && !record.completed[target - 1]) return;
      activeChapterIndex = Math.max(0, Math.min(chapterCount - 1, target));
      record.chapterIndex = activeChapterIndex; record.stage = 'read'; activeChapterStage = 'read';
      save(); draw(); return;
    }
    if (actionButton.dataset.chapterAction === 'previous') {
      activeChapterIndex = Math.max(0, activeChapterIndex - 1);
      record.chapterIndex = activeChapterIndex; record.stage = 'read'; activeChapterStage = 'read';
    } else if (actionButton.dataset.chapterAction === 'start-quiz') {
      record.chapterIndex = activeChapterIndex;
      record.stage = 'quiz'; activeChapterStage = 'quiz';
    } else if (actionButton.dataset.chapterAction === 'continue') {
      const quiz = chapterQuizQuestions(project, item, activeChapterIndex);
      if (quiz.length && quiz.some(question => !chapterQuizAnswerSubmitted(record.quizAnswers[question.id]))) return;
      if (!quiz.length) {
        const reviewRecord = record.chapterReviews[String(activeChapterIndex)] || {};
        if (!reviewRecord.revealed || reviewRecord.rating == null) return;
      }
      record.completed[activeChapterIndex] = true;
      releaseChapterStudyCards(project, item, activeChapterIndex);
      if (activeChapterIndex < chapterCount - 1) activeChapterIndex += 1;
      else {
        project.studyContentProgress ||= {};
        project.studyContentProgress[String(activeContentIndex)] = true;
      }
      record.chapterIndex = activeChapterIndex; record.stage = 'read'; activeChapterStage = 'read';
    }
    save(); draw();
  }, true);

  document.addEventListener('input', function(event) {
    const field = event.target.closest('[data-chapter-review-answer]');
    if (!field) return;
    const project = (Y.projects || []).find(item => String(item.id) === String(activeContentProjectId));
    const item = project && project.learningSet && project.learningSet.content && project.learningSet.content[activeContentIndex];
    if (!project || !item) return;
    project.chapterLearningProgress ||= {};
    const record = project.chapterLearningProgress[String(item.id)] ||= {chapterIndex:activeChapterIndex,stage:'quiz',completed:{},quizAnswers:{}};
    record.chapterReviews ||= {};
    const key = String(activeChapterIndex);
    const previous = record.chapterReviews[key] || {};
    if (String(previous.answer || '') !== field.value) {
      const wasRevealed = !!previous.revealed;
      record.chapterReviews[key] = {...previous,answer:field.value,revealed:false,rating:null};
      save();
      if (wasRevealed) {
        const panel = field.closest('.ls-chapter-quiz');
        panel?.querySelector('.ls-chapter-review-answer')?.remove();
        panel?.querySelector('.ls-chapter-review-rating')?.remove();
        const continueButton = panel?.querySelector('[data-chapter-action="continue"]');
        if (continueButton) continueButton.disabled = true;
        if (panel && !panel.querySelector('[data-chapter-action="reveal"]')) {
          const reveal = document.createElement('button');
          reveal.type = 'button';
          reveal.className = 'primary';
          reveal.dataset.chapterAction = 'reveal';
          reveal.textContent = 'Antwort vergleichen';
          continueButton ? panel.insertBefore(reveal, continueButton) : panel.appendChild(reveal);
        }
      }
    }
  });

  document.addEventListener('click', function(event) {
    const button = event.target.closest('[data-content-open], [data-content-open-next]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    activeContentProjectId = P;
    activeContentIndex = Math.max(0,Number(button.dataset.contentOpen ?? button.dataset.contentOpenNext)||0);
    const readerProject = (Y.projects || []).find(item => String(item.id) === String(P));
    const readerUnit = (readerProject?.learningSet?.content || [])[activeContentIndex];
    const chapterState = readerUnit && (readerProject?.chapterLearningProgress || {})[String(readerUnit.id)];
    activeChapterIndex = Math.max(0,Number(chapterState?.chapterIndex)||0);
    activeChapterStage = chapterState?.stage === 'quiz' ? 'quiz' : 'read';
    draw();
  }, true);

  document.addEventListener('click', function(event) {
    const button = event.target.closest('[data-content-action]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const project = (Y.projects || []).find(item => String(item.id) === String(activeContentProjectId));
    if (!project) return;
    const units = project.learningSet && Array.isArray(project.learningSet.content) ? project.learningSet.content : [];
    if (button.dataset.contentAction === 'back') { activeContentProjectId = null; draw(); return; }
    if (button.dataset.contentAction === 'questions') {
      const item = units[activeContentIndex];
      if (!item || !item.topicId) { alert('Dieser Lerntext ist noch keinem Themenblock zugeordnet.'); return; }
      project.topicLearningProgress ||= {};
      const saved = project.topicLearningProgress[item.topicId] || {};
      activeTopicFlow = {projectId:project.id,topicId:item.topicId,contentIndex:activeContentIndex,index:Math.max(0,Number(saved.index)||0),phase:saved.phase === 'complete' ? 'complete' : 'questions'};
      saved.contentIndex = activeContentIndex;
      save(); draw(); return;
    }
    if (button.dataset.contentAction === 'previous') activeContentIndex = Math.max(0,activeContentIndex-1);
    if (button.dataset.contentAction === 'next') activeContentIndex = Math.min(units.length-1,activeContentIndex+1);
    if (button.dataset.contentAction === 'complete') {
      project.studyContentProgress ||= {};
      const key = String(activeContentIndex);
      if (project.studyContentProgress[key]) delete project.studyContentProgress[key];
      else project.studyContentProgress[key] = true;
      save();
    }
    draw();
  }, true);

  css.textContent += "\n.ls-reader-figure{margin:18px 0 8px;padding:12px;border-radius:16px;background:var(--surface);border:1px solid var(--line);overflow:hidden}.ls-reader-figure img{display:block;width:100%;height:auto;max-height:440px;object-fit:contain;border-radius:10px}.ls-reader-figure figcaption{font-weight:750;font-size:.88rem;margin:10px 0 4px;color:var(--ink)}.ls-reader-figure-description{font-size:.78rem!important;line-height:1.45!important;color:var(--mute)!important;margin:4px 0!important}.ls-reader-figure small{display:block;font-size:.68rem;color:var(--mute);margin-top:7px}.ls-reader-library{margin:22px 0;padding:17px;border-radius:22px;background:var(--surface);border:1px solid var(--line)}.ls-reader-library-head{display:flex;justify-content:space-between;align-items:end;margin-bottom:12px}.ls-reader-library-head h3{margin:4px 0 0}.ls-reader-chapter{width:100%;display:flex;align-items:center;gap:12px;text-align:left;padding:13px 2px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--ink)}.ls-reader-chapter:last-child{border-bottom:0}.ls-reader-chapter-number{display:grid;place-items:center;flex:0 0 38px;height:38px;border-radius:12px;background:#EAE6FA;color:#51428B;font-weight:800}.ls-reader-chapter>span:nth-child(2){display:grid;gap:4px;flex:1}.ls-reader-chapter small{font-size:.75rem;color:var(--mute)}.ls-reader-progress{display:grid;gap:8px;margin:12px 0 28px;font-size:.75rem;color:var(--mute)}.ls-reader-progress strong{text-align:right;color:var(--ink)}.ls-reader-head{margin:18px 0 26px}.ls-reader-head h1{font-size:clamp(1.7rem,6vw,2.4rem);line-height:1.12;margin:8px 0}.ls-reader-head p,.ls-reader-section p{line-height:1.75;color:var(--ink);white-space:pre-line}.ls-reader-section{padding:18px 0;border-bottom:1px solid var(--line)}.ls-reader-section h3{font-size:1.12rem;margin:0 0 10px}.ls-reader-section li,.ls-reader-takeaways li{margin:8px 0;line-height:1.55}.ls-reader-takeaways{margin:20px 0;padding:18px;border-radius:18px;background:#F2F0FA}.ls-reader-actions{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:26px 0}.ls-reader-actions button{min-height:44px;padding:10px 13px;border:1px solid var(--line);border-radius:13px;background:var(--surface);color:var(--ink)}.ls-reader-actions button.primary{background:var(--ink);color:var(--surface)}.ls-reader-actions button:disabled{opacity:.35}\n";
  css.textContent += "\n.ls-reader-chapter-nav{display:flex;gap:7px;overflow-x:auto;padding:3px 0 15px;scrollbar-width:thin}.ls-reader-chapter-nav button{flex:0 0 auto;display:flex;align-items:center;gap:7px;max-width:230px;padding:8px 11px;border:1px solid var(--line);border-radius:999px;background:var(--surface);color:var(--ink);font-size:.72rem;white-space:nowrap}.ls-reader-chapter-nav button span{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--line);font-size:.65rem;font-weight:800}.ls-reader-chapter-nav button.is-active{background:var(--lavender);border-color:var(--lavender);color:#292633}.ls-reader-chapter-nav button:disabled{opacity:.35}.ls-chapter-quiz{margin:20px 0;padding:18px;border:1px solid var(--line);border-radius:20px;background:var(--surface)}.ls-chapter-quiz>p{font-size:.82rem;line-height:1.5;color:var(--mute)}.ls-chapter-review-answer{padding:14px;margin:12px 0;border-radius:14px;background:var(--lavender);color:#292633}.ls-chapter-review-answer p{font-size:.84rem;line-height:1.55;white-space:pre-line}.ls-chapter-review-rating>div{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:9px 0}.ls-chapter-review-rating button{padding:10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)}.ls-chapter-review-rating button.is-selected{background:var(--ink);color:var(--bg)}.ls-chapter-quiz-question{padding:14px 0;border-top:1px solid var(--line)}.ls-chapter-quiz-question>small{font-size:.66rem;color:var(--mute)}.ls-chapter-quiz-question h3{font-size:.95rem;line-height:1.4;margin:8px 0 12px}.ls-chapter-quiz-option{display:flex;align-items:center;gap:9px;width:100%;margin:6px 0;padding:11px;text-align:left;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:var(--ink);font:inherit;font-size:.8rem}.ls-chapter-quiz-option span{display:grid;place-items:center;flex:0 0 22px;height:22px;border-radius:50%;background:var(--line);font-size:.68rem;font-weight:800}.ls-chapter-quiz-option.is-correct{border-color:#9bbf85;background:#eaf3e2}.ls-chapter-quiz-option.is-wrong{border-color:#d99b93;background:#f7e3e1}.ls-chapter-quiz-option.is-selected{outline:2px solid currentColor;outline-offset:1px}.ls-chapter-quiz-feedback{font-size:.77rem;line-height:1.5;color:var(--mute);padding:9px 11px;border-radius:10px;background:var(--bg)}.ls-chapter-quiz>button{width:100%;margin-top:12px}.ls-chapter-quiz>button:disabled{opacity:.35}.ls-chapter-quiz-options{display:grid;gap:8px}.ls-chapter-quiz-option{cursor:pointer;align-items:flex-start}.ls-chapter-quiz-option input{flex:0 0 auto;width:18px;height:18px;margin:2px 0 0;accent-color:var(--ink)}.ls-chapter-match-list,.ls-chapter-order-list{display:grid;gap:9px}.ls-chapter-match-list label,.ls-chapter-order-list label{display:grid;grid-template-columns:minmax(0,1fr) minmax(130px,.8fr);align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);font-size:.8rem}.ls-chapter-match-list select,.ls-chapter-order-list select,.ls-chapter-cloze{width:100%;min-width:0;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit;font-size:.8rem}.ls-chapter-cloze{margin:8px 0}.ls-chapter-quiz-question>button{width:100%;margin-top:10px}\n";
  let matchState = null;
  let listenState = null;
  let clozeState = null;
  function matchView() {
    const pairs = matchState.pairs;
    const questionTiles = pairs.map(card =>
      '<button type="button" class="ls-match-tile '+(matchState.matched.has(card.id)?'is-matched ':'')+(matchState.selected?.id===card.id&&matchState.selected?.side==='q'?'is-selected':'')+'" data-match-side="q" data-match-id="'+esc(card.id)+'" '+(matchState.matched.has(card.id)?'disabled':'')+'>'+esc(card.q)+'</button>'
    );
    const answerTiles = matchState.answerOrder.map(card =>
      '<button type="button" class="ls-match-tile '+(matchState.matched.has(card.id)?'is-matched ':'')+(matchState.selected?.id===card.id&&matchState.selected?.side==='a'?'is-selected':'')+'" data-match-side="a" data-match-id="'+esc(card.id)+'" '+(matchState.matched.has(card.id)?'disabled':'')+'>'+esc(card.a)+'</button>'
    );
    return '<div class="ls-process-session ls-match-session"><button type="button" class="ls-process-back" data-match-action="close">← Zurück zum Lernprojekt</button><span class="ls-process-kicker">MATCH-CHALLENGE</span><h2>Finde die passenden Paare.</h2><p class="ls-process-sub">Wähle zuerst eine Frage und anschließend die passende Antwort.</p><div class="ls-match-meta"><strong>'+matchState.matched.size+' / '+pairs.length+' Paare</strong><span>'+matchState.moves+' Versuche</span></div><div class="ls-match-grid"><div class="ls-match-column" aria-label="Fragen">'+questionTiles.join('')+'</div><div class="ls-match-column" aria-label="Antworten">'+answerTiles.join('')+'</div></div>'+(matchState.matched.size===pairs.length?'<section class="ls-match-finish"><strong>Alle Paare gefunden.</strong><p>Du hast '+matchState.moves+' Versuche benötigt.</p><button type="button" data-match-action="close">Zurück zum Projekt</button></section>':'<p class="ls-process-sub" role="status">'+(matchState.feedback||'Du schaffst das – nimm dir Zeit.')+'</p>')+'</div>';
  }
  function clozeView() {
    const card=clozeState.cards[clozeState.index];
    return '<div class="ls-process-session ls-cloze-session"><button type="button" class="ls-process-back" data-cloze-action="close">← Zurück zum Lernprojekt</button><span class="ls-process-kicker">LÜCKENTEXT-CHALLENGE</span><h2>Erinnere dich selbst.</h2><p class="ls-process-sub">Beantworte die Frage ohne Auswahlmöglichkeiten.</p><div class="ls-cloze-progress">'+(clozeState.index+1)+' / '+clozeState.cards.length+'</div><article class="ls-cloze-card"><span class="ls-process-kicker">FRAGE</span><h3>'+esc(card.q)+'</h3><label for="ls-cloze-answer">Deine Antwort</label><textarea id="ls-cloze-answer" rows="3" placeholder="Schreibe deine Antwort …">'+esc(clozeState.answer||'')+'</textarea></article>'+(clozeState.revealed?'<section class="ls-cloze-feedback"><strong>Musterantwort</strong><p>'+esc(card.a)+'</p><p>Vergleiche deine Antwort mit der Musterantwort und entscheide selbst, ob du sie sicher beherrschst.</p><button type="button" data-cloze-action="again">Noch üben</button><button type="button" data-cloze-action="secure">Sicher gewusst</button></section>':'<button type="button" data-cloze-action="reveal">Antwort anzeigen</button>')+'</div>';
  }
  function listenView() {
    const item=listenState.items[listenState.index]||{title:'Zusammenfassung',text:'Für dieses Projekt sind noch keine zusammenhängenden Lerntexte vorhanden.'};
    return '<div class="ls-process-session ls-listen-session"><button type="button" class="ls-process-back" data-listen-action="close">← Zurück zum Lernprojekt</button><span class="ls-process-kicker">AUDIO-LERNEN</span><h2>'+esc(item.title)+'</h2><p class="ls-process-sub">Lass dir deine vorhandenen Lerninhalte vorlesen. Die Texte bleiben auch ohne Audio verfügbar.</p><article class="ls-listen-content">'+esc(item.text)+'</article><div class="ls-listen-controls"><button type="button" data-listen-action="play">▶ Anhören</button><button type="button" data-listen-action="pause">Pause</button><button type="button" data-listen-action="stop">Stop</button></div><div class="ls-listen-nav"><button type="button" data-listen-action="previous" '+(listenState.index===0?'disabled':'')+'>Zurück</button><span>'+ (listenState.index+1)+' / '+listenState.items.length+'</span><button type="button" data-listen-action="next" '+(listenState.index>=listenState.items.length-1?'disabled':'')+'>Weiter</button></div><small class="ls-process-sub">'+(typeof speechSynthesis==='undefined'?'Vorlesefunktion wird von diesem Browser nicht unterstützt.':'Die Sprachausgabe nutzt die Vorlesefunktion deines Geräts.')+'</small></div>';
  }
  function projectView(project) {
    if (String(activeContentProjectId) === String(project.id)) return contentReaderView(project);
    const cards = cardsOf(project.id);
    const approved = cards.filter(card => card.ok);
    const drafts = Y.cards.filter(card => card.p === project.id && !card.ok);
    const due = approved.filter(isDue).length;
    const d = daysTo(project);
    const secure = approved.filter(card => status(card) >= 4).length;
    const progress = approved.length ? Math.round(secure / approved.length * 100) : 0;
    const topicLearningProgress = project.topicLearningProgress || {};
    const completedTopicBlocks = (project.learningSet && project.learningSet.topics || []).filter(topic =>
      topicLearningProgress[String(topic.id)] && topicLearningProgress[String(topic.id)].phase === 'complete'
    ).length;
    const totalTopicBlocks = (project.learningSet && project.learningSet.topics || []).length;
    const examPrep = project.learningSet && project.learningSet.examPrep || {};
    const openPracticeQuestions = Array.isArray(examPrep.openQuestions) ? examPrep.openQuestions : [];
    const openPracticeRecords = project.learningSet && project.learningSet.openAnswerPractice || {};
    const diagnosticDimensions = [
      {id:'knowledge',label:'Wissen'},
      {id:'understanding',label:'Verständnis'},
      {id:'application',label:'Anwendung'},
      {id:'analysis_transfer',label:'Analyse & Transfer'}
    ];
    const assessmentProgressMarkup = openPracticeQuestions.length
      ? '<section class="ls-skill-diagnostics"><div class="ls-coverage-head"><div><span class="ls-process-kicker">KOMPETENZBEREICHE</span><h3>Freitext nach Lernziel</h3></div><strong>' + openPracticeQuestions.length + ' Fragen</strong></div><p>Beantwortete, selbst eingeschätzte und lokal mit Ollama bewertete Aufgaben werden getrennt gezählt. Das zeigt Übungsfortschritt, keinen objektiven Kompetenznachweis.</p>' +
        diagnosticDimensions.map(dimension => {
          const questions = openPracticeQuestions.filter(item => item.dimension === dimension.id);
          const records = questions.map(item => openPracticeRecords[item.id] || {});
          const answered = records.filter(record => String(record.answer || '').trim()).length;
          const rated = records.filter(record => ['again','hard','good','easy'].includes(String(record.rating || ''))).length;
          const aiAssessed = records.filter(record => record.aiAssessment && Number.isFinite(Number(record.aiAssessment.score))).length;
          const percent = questions.length ? Math.round(answered / questions.length * 100) : 0;
          return '<article class="ls-skill-diagnostic-row"><div><strong>' + dimension.label + '</strong><small>' + answered + ' / ' + questions.length + ' beantwortet · ' + rated + ' eingeschätzt · ' + aiAssessed + ' lokal bewertet</small></div><div class="ls-mastery-bar"><i style="width:' + percent + '%"></i></div></article>';
        }).join('') + '</section>'
      : '';
    const topicData = topicSources(project);
    const topics = topicData.map(item => item.topic);

    const summaries = project.topicSummaries && typeof project.topicSummaries === 'object' ? project.topicSummaries : {};
    const summaryCount = topics.filter(topic => summaries[topic] && summaries[topic].text).length;
    const summaryIsStale = item => !!(summaries[item.topic] && summaries[item.topic].text && (Number(summaries[item.topic].cardCount || 0) !== item.cards.length || Number(summaries[item.topic].contentCount || 0) !== item.units.length));
    const staleSummaryCount = topicData.filter(summaryIsStale).length;
    const readySummaries = topicData.filter(item => summaries[item.topic] && summaries[item.topic].text);
    const syllabus = Array.isArray(project.syllabusTopics) ? project.syllabusTopics : [];
    const coverage = topicData.map(item => {
      const hasContent = item.units.length > 0;
      const hasCards = item.cards.length > 0;
      const state = hasContent && hasCards ? 'covered' : hasContent || hasCards ? 'partial' : 'missing';
      const label = hasContent && hasCards ? 'Material + Fragen' : hasContent ? 'Nur Lernmaterial' : hasCards ? 'Nur Lernkarten' : 'Noch keine Inhalte';
      return {topic:item.topic, content:item.units.length, cards:item.cards.length, state, label};
    });
    const coverageCounts = {
      covered: coverage.filter(item => item.state === 'covered').length,
      partial: coverage.filter(item => item.state === 'partial').length
    };
    const learningGaps = topicData.map(item => {
      const attempts = item.cards.flatMap(card => Array.isArray(Y.st[card.id]?.attempts) ? Y.st[card.id].attempts : []).sort((a,b) => a.at-b.at).slice(-8);
      const accuracy = attempts.length ? attempts.reduce((sum,attempt) => sum + Number(attempt.score || 0),0) / attempts.length : null;
      return {topic:item.topic,attempts:attempts.length,accuracy,weak:attempts.length>=3&&accuracy<.6};
    }).filter(item => item.weak).sort((a,b) => a.accuracy-b.accuracy);
    const learningGapMarkup = '<section class="ls-learning-gaps"><div class="ls-coverage-head"><div><span class="ls-process-kicker">ADAPTIVE LERNANALYSE</span><h3>Deine aktuellen Lernlücken</h3></div><strong>' + learningGaps.length + '</strong></div>' +
      (learningGaps.length ? '<p>Diese Themen zeigen in deinen letzten Abfragen wiederholt Unsicherheiten. Sie werden bei freien Plätzen bevorzugt in deinen Start-Feed aufgenommen.</p>' + learningGaps.map(item => '<article class="ls-gap-row"><div><strong>' + esc(item.topic) + '</strong><small>' + item.attempts + ' letzte Antworten · ' + Math.round(item.accuracy*100) + ' % sicher bewertet</small></div><span>' + Math.round(item.accuracy*100) + ' %</span><button type="button" class="ls-gap-generate" data-gap-generate="1" data-gap-topic="' + esc(item.topic) + '">Gezielt üben</button></article>').join('') :
      '<p>Noch keine eindeutigen Lernlücken erkannt. Nach mindestens drei Antworten zu einem Thema kann Mindlessly wiederkehrende Unsicherheiten erkennen. Einzelne Fehler werden weiterhin normal wiederholt.</p>') +
      '<small>Grundlage sind deine letzten bis zu acht Antworten je Thema. Die Analyse aktualisiert sich automatisch nach dem Lernen.</small></section>';
    const mastery = topicData.map(item => {
      const levels = item.cards.map(card => status(card));
      const mastered = levels.filter(level => level >= 4).length;
      const learning = levels.filter(level => level >= 2 && level < 4).length;
      const newCards = levels.filter(level => level <= 1).length;
      const assessed = levels.filter(level => level >= 2).length;
      const percent = levels.length ? Math.round(mastered / levels.length * 100) : 0;
      const label = !levels.length ? 'Noch keine Lernkarten' : !assessed ? 'Noch nicht abgefragt' : mastered === levels.length ? 'Beherrscht' : mastered ? 'Teilweise sicher' : learning ? 'Im Lernprozess' : 'Noch unsicher';
      return {topic:item.topic,total:levels.length,mastered,learning,newCards,assessed,percent,label};
    });
    const coverageMarkup = '<section class="ls-coverage"><div class="ls-coverage-head"><div><span class="ls-process-kicker">KLAUSURSTOFF</span><h3>Dein Klausurstoffplan</h3></div><strong>' + coverageCounts.covered + ' / ' + coverage.length + '</strong></div><p>Trage hier alle Themen aus deinem offiziellen Stoffplan ein. Mindlessly gleicht sie anschließend mit vorhandenen Lerninhalten und freigegebenen Lernkarten ab.</p><form data-syllabus-form class="ls-syllabus-form"><textarea name="topics" rows="3" placeholder="Ein Thema pro Zeile, z. B. Grundlagen\nModelle und Theorien\nAnwendungsfälle"></textarea><button type="submit">Themen hinzufügen</button></form><div class="ls-coverage-legend"><span><i class="full"></i>Vollständig: Material + Fragen</span><span><i class="partial"></i>Teilweise</span><span><i class="missing"></i>Noch offen</span></div>' + coverage.map(item => '<article class="ls-coverage-row"><div><strong>' + esc(item.topic) + '</strong><small>' + esc(item.label) + '</small></div><div class="ls-coverage-count"><span>' + item.content + ' Material</span><span>' + item.cards + ' Fragen</span>' + (item.content>0 && item.cards===0 ? '<button type="button" class="ls-gap-generate" data-gap-generate="1" data-gap-topic="' + esc(item.topic) + '">Fragen erstellen</button>' : item.content===0 ? '<button type="button" class="ls-gap-generate" data-trigger-upload="1">Material hinzufügen</button>' : '') + '<button type="button" data-syllabus-remove="' + esc(item.topic) + '" aria-label="Thema entfernen">Entfernen</button></div></article>').join('') + (coverageCounts.partial || coverage.some(item=>item.state==='missing') ? '<small class="ls-coverage-note">' + coverageCounts.partial + ' teilweise und ' + coverage.filter(item=>item.state==='missing').length + ' noch nicht bearbeitete Themen.</small>' : '<small class="ls-coverage-note">Alle eingetragenen Themen haben Lernmaterial und Übungsfragen.</small>') + '</section>';

    const forecastCards = approved;
    const forecastAttempts = forecastCards.flatMap(card => Array.isArray(Y.st[card.id]?.attempts) ? Y.st[card.id].attempts : []).sort((a,b)=>a.at-b.at).slice(-30);
    const forecastAccuracy = forecastAttempts.length ? forecastAttempts.reduce((sum,item)=>sum+Number(item.score||0),0)/forecastAttempts.length : 0;
    const syllabusNames = Array.isArray(project.syllabusTopics) ? project.syllabusTopics : [];
    const syllabusCovered = syllabusNames.filter(name => {
      const match = topicData.find(item=>item.topic.toLocaleLowerCase()===String(name).toLocaleLowerCase());
      return !!match && match.cards.length>0 && match.units.length>0;
    }).length;
    const syllabusCoverage = syllabusNames.length ? syllabusCovered/syllabusNames.length : (coverage.length ? coverage.filter(item=>item.cards>0&&item.content>0).length/coverage.length : 0);
    const forecastReady = forecastAttempts.length >= 5 && forecastCards.length > 0;
    const forecastScore = Math.round((forecastAccuracy*.7 + syllabusCoverage*.3)*100);
    const forecastLabel = forecastScore >= 80 ? 'Gute Vorbereitung erkennbar' : forecastScore >= 60 ? 'Auf gutem Weg' : 'Gezielter Lernbedarf';
    const recentActiveDays = new Set(forecastCards.flatMap(card => Array.isArray(Y.st[card.id]?.activityDays) ? Y.st[card.id].activityDays : []).filter(day => day >= new Date(Date.now()-14*86400000).toLocaleDateString('sv'))).size;
    const forecastMarkup = '<section class="ls-forecast"><div class="ls-coverage-head"><div><span class="ls-process-kicker">KLAUSUR-CHECK</span><h3>Dein Vorbereitungsstand</h3></div><strong>' + (forecastReady ? forecastScore + ' %' : '–') + '</strong></div>' +
      (forecastReady ? '<div class="ls-forecast-track"><i style="width:' + forecastScore + '%"></i></div><b>' + forecastLabel + '</b><p>Orientierungswert aus deinen letzten ' + forecastAttempts.length + ' Bewertungen (70 %) und der Abdeckung deines Stoffplans (30 %). Das ist keine Bestehenswahrscheinlichkeit.</p>' : '<p>Für eine sinnvolle Einschätzung fehlen noch Daten. Mindestens fünf bewertete Antworten werden benötigt. Du kannst ganz normal in deinem eigenen Rhythmus lernen.</p>') +
      '<div class="ls-forecast-facts"><span>' + forecastAttempts.length + ' Bewertungen ausgewertet</span><span>' + syllabusCovered + ' / ' + (syllabusNames.length || coverage.length) + ' Themen vollständig abgedeckt</span><span>' + recentActiveDays + ' Lerntage in den letzten 14 Tagen</span></div>' +
      (d != null && d >= 0 ? '<small>Noch ' + d + ' Tage bis zur Klausur. Keine tägliche Lernpflicht.</small>' : '') + '</section>';
    const dueCards = approved.filter(isDue);
    const dueTopicCounts = new Map();
    dueCards.forEach(card => { const name = card.ch || 'Allgemein'; dueTopicCounts.set(name,(dueTopicCounts.get(name)||0)+1); });
    const dueTopic = [...dueTopicCounts.entries()].sort((a,b)=>b[1]-a[1])[0];
    const nextSteps = [];
    if (dueCards.length) nextSteps.push({title: dueTopic ? 'Fällige Wiederholungen: ' + dueTopic[0] : 'Fällige Wiederholungen', detail: dueCards.length + ' Karten sind bereit für die nächste Wiederholung' + (dueTopic ? ' · ' + dueTopic[1] + ' davon aus diesem Thema.' : '.'), mode:'cards', action:'Wiederholen'});
    if (learningGaps.length) nextSteps.push({title:'Unsicheres Thema: ' + learningGaps[0].topic,detail:'Deine letzten ' + learningGaps[0].attempts + ' Antworten lagen bei ' + Math.round(learningGaps[0].accuracy*100) + ' % sicher. Übe gezielt statt alles erneut durchzugehen.',mode:'weak',action:'Schwächen üben'});
    const contentOnly = coverage.filter(item=>item.content>0&&item.cards===0);
    const cardsOnly = coverage.filter(item=>item.cards>0&&item.content===0);
    if (contentOnly.length) nextSteps.push({title:'Fragen fehlen: ' + contentOnly[0].topic,detail:'Lernmaterial ist vorhanden, aber noch keine freigegebenen Fragen. Erstelle daraus passende Verständnis- und Transferfragen.',mode:'generate',action:'Fragen erstellen'});
    else if (cardsOnly.length) nextSteps.push({title:'Lernmaterial ergänzen: ' + cardsOnly[0].topic,detail:'Zu diesem Thema gibt es Fragen, aber noch keine hinterlegte Lerneinheit. Lade deine Unterlagen hoch, damit auch eine vollständige Zusammenfassung möglich wird.',mode:'upload',action:'Material hinzufügen'});
    const recommendationsMarkup = '<section class="ls-next-steps"><div class="ls-coverage-head"><div><span class="ls-process-kicker">FLEXIBLE LERNEMPFEHLUNG</span><h3>Dein nächster sinnvoller Schritt</h3></div><strong>' + nextSteps.length + '</strong></div>' +
      (nextSteps.length ? '<div class="ls-next-list">' + nextSteps.slice(0,3).map((item,index)=>'<article class="ls-next-item"><span>'+(index+1)+'</span><div><strong>'+esc(item.title)+'</strong><p>'+esc(item.detail)+'</p>'+(item.mode==='generate'?'<button type="button" data-gap-generate="1" data-gap-topic="'+esc(contentOnly[0].topic)+'">'+esc(item.action)+'</button>':item.mode==='upload'?'<button type="button" data-trigger-upload="1">'+esc(item.action)+'</button>':'<button type="button" data-u="mode" data-v="'+item.mode+'">'+esc(item.action)+'</button>')+'</div></article>').join('')+'</div><small>Die Reihenfolge richtet sich nach fälligen Wiederholungen, deinen tatsächlichen Antworten und offenen Stoffbereichen. Es gibt kein tägliches Soll.</small>' : '<p>Aktuell gibt es keine dringende Empfehlung. Lerne weiter in deinem eigenen Rhythmus oder nutze eine Lernform deiner Wahl.</p>') + '</section>';
    const masteryMarkup = '<section class="ls-mastery"><div class="ls-coverage-head"><div><span class="ls-process-kicker">DEIN WISSENSSTAND</span><h3>Themen sicher beherrschen</h3></div><strong>' + mastery.filter(item => item.total && item.mastered === item.total).length + ' / ' + mastery.filter(item => item.total).length + '</strong></div><p>Bewertung anhand deiner Lernkarten und Wiederholungen. Themen ohne Lernkarten oder Abfragen gelten nicht automatisch als beherrscht.</p>' + mastery.map(item => '<article class="ls-mastery-row"><div class="ls-mastery-title"><strong>' + esc(item.topic) + '</strong><small>' + esc(item.label) + '</small></div><div class="ls-mastery-bar"><i style="width:' + item.percent + '%"></i></div><div class="ls-mastery-count"><span>' + item.mastered + ' sicher</span><span>' + item.learning + ' im Lernen</span><span>' + item.newCards + ' neu</span></div></article>').join('') + '</section>';

    const summaryMarkup = '<section class="ls-summary-panel" id="ls-exam-script"><span class="ls-process-kicker">KLAUSURVORBEREITUNG</span><h3>Dein Klausurskript</h3><p>Alle Themen als Kapitel mit einer Inhaltsübersicht. Öffne ein Kapitel, um die Zusammenfassung zu lesen.</p><button type="button" class="ls-summary-action" data-summary-generate="' + esc(project.id) + '">' + (summaryCount ? 'Alle Zusammenfassungen aktualisieren' : 'Zusammenfassungen für alle Themen erstellen') + '</button>' +
      (readySummaries.length ? '<nav class="ls-summary-toc" aria-label="Inhaltsübersicht">' + readySummaries.map((item,index) => '<a href="#ls-summary-' + index + '">' + (index + 1) + '. ' + esc(item.topic) + '</a>').join('') + '</nav>' : '') +
      readySummaries.map((item,index) => '<details class="ls-summary-item" id="ls-summary-' + index + '"><summary><span>' + (index + 1) + '. ' + esc(item.topic) + '</span><small>' + (summaries[item.topic].updatedAt ? ' · aktualisiert' : '') + '</small></summary><div class="ls-summary-body">' + esc(summaries[item.topic].text) + '<div class="ls-summary-meta">' + (summaries[item.topic].cardCount || 0) + ' Lernkarten · ' + (summaries[item.topic].contentCount || 0) + ' Lerneinheiten als Grundlage</div></div></details>').join('') +
      '</section>';

    const modes = [
      ['cards','Erinnern','Aktiv erinnern und bewerten'],
      ['quiz','Wissen testen','Mit Fragen und direktem Feedback'],
      ['weak','Lücken schließen','Unsichere Inhalte gezielt üben'],
      ['exam','Prüfung simulieren','Unter realistischen Bedingungen'],
      ['match','Zuordnen','Begriffe und Antworten spielerisch verbinden'],
      ['listen','Anhören','Lerninhalte als Audio erleben'],
      ['cloze','Lückentext','Wissen ohne Antwortvorgaben abrufen']
    ];
    const content = project.learningSet && Array.isArray(project.learningSet.content) ? project.learningSet.content : [];
    const hasAudioContent = content.some(unit => unit.summary || (unit.sections || []).some(section => section.body) || (unit.takeaways || []).length) || Object.values(project.topicSummaries || {}).some(summary => summary && summary.text);
    const contentProgress = project.studyContentProgress && typeof project.studyContentProgress === 'object' ? project.studyContentProgress : {};
    const completedContent = Object.keys(contentProgress).filter(key => contentProgress[key]).length;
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
      ((card.qualityIssues && card.qualityIssues.length) ? '<div class="ls-quality-warnings"><strong>Automatische Qualitätsprüfung</strong><ul>' + card.qualityIssues.map(issue => '<li>' + esc(issue) + '</li>').join('') + '</ul></div>' : '<p class="ls-quality-ok">Strukturelle Prüfung bestanden. Inhalt bitte trotzdem mit dem Originalmaterial abgleichen.</p>') +
      (card.sourceUnverified ? '<p class="ls-quality-warnings">Quellenbeleg konnte nicht automatisch bestätigt werden.</p>' : '') +
      '<textarea data-e="q" data-id="' + esc(card.id) + '">' + esc(card.q) + '</textarea><textarea data-e="a" data-id="' + esc(card.id) + '" rows="3">' + esc(card.a) + '</textarea>' +
      btn('ok',card.id,'Zum Lernen freigeben') + btn('del',card.id,'Löschen') + '</details>').join('');
    const topicRows = topicData.map((item,index) => {
      const group = item.cards;
      const known = group.filter(card => status(card) >= 4).length;
      const pct = group.length ? Math.round(known / group.length * 100) : 0;
      const mastery = window.MindlesslyLearningMethodology ? window.MindlesslyLearningMethodology.topicMastery(group,Y.st) : null;
      const unitIndexes = item.units.map(unit => content.indexOf(unit)).filter((value,index,all) => value >= 0 && all.indexOf(value) === index);
      const unitLinks = unitIndexes.map(unitIndex => {
        const unit = content[unitIndex];
        const done = !!contentProgress[String(unitIndex)];
        return '<button type="button" class="ls-project-unit" data-content-open="' + unitIndex + '"><span class="ls-project-unit-index">' + (done ? '✓' : String(unitIndex+1).padStart(2,'0')) + '</span><span><strong>' + esc(unit.title || 'Lerneinheit') + '</strong><small>' + (unit.sections || []).length + ' Abschnitte · ' + (done ? 'Abgeschlossen' : 'Noch offen') + '</small></span><b>→</b></button>';
      }).join('');
      return '<details class="ls-project-topic"><summary><span class="ls-project-topic-copy"><strong>' + String(index+1).padStart(2,'0') + ' · ' + esc(item.topic) + '</strong><small>' + group.length + ' Lernkarten · ' + item.units.length + ' Lerneinheiten</small></span><span class="ls-project-topic-state">' + (mastery ? mastery.label : group.length ? known + '/' + group.length : '›') + '</span></summary><div class="ls-project-topic-body">' +
        (unitLinks || '<p class="ls-project-muted">Für dieses Thema sind keine eigenen Lerneinheiten hinterlegt.</p>') +
        (group.length ? '<div class="ls-project-topic-progress"><span>' + known + ' von ' + group.length + ' Karten sicher</span><div class="ls-process-track"><i style="width:' + pct + '%"></i></div></div>' : '') +
        '</div></details>';
    }).join('');
    const primaryModes = modes.slice(1,4).map(([mode,title,desc]) => {
      const available = approved.length > 0;
      return '<button type="button" class="ls-project-action" data-u="mode" data-v="' + mode + '"' + (!available ? ' disabled aria-disabled="true"' : '') + '><strong>' + title + '</strong><small>' + (mode === 'quiz' ? 'Wissen überprüfen' : mode === 'weak' ? 'Unsicheres gezielt üben' : 'Unter Zeitdruck testen') + '</small><b>→</b></button>';
    }).join('');
    const extraModes = modes.slice(4).map(([mode,title,desc]) => {
      const available = mode === 'listen' ? hasAudioContent : mode === 'match' ? approved.length >= 2 : approved.length > 0;
      return '<button type="button" class="ls-project-extra-action" data-u="mode" data-v="' + mode + '"' + (!available ? ' disabled aria-disabled="true"' : '') + '><strong>' + title + '</strong><small>' + desc + '</small></button>';
    }).join('');
    const dateLabel = project.date ? new Date(project.date + 'T00:00:00').toLocaleDateString('de-DE',{day:'2-digit',month:'long',year:'numeric'}) : 'Kein Klausurtermin';
    const topicProgress = project.topicLearningProgress || {};
    const nextContentIndex = content.findIndex((unit,index) => unit.topicId ? !(topicProgress[unit.topicId] && topicProgress[unit.topicId].phase === 'complete') : !contentProgress[String(index)]);
    const nextAction = nextContentIndex >= 0
      ? '<button type="button" class="ls-project-continue" data-content-open-next="' + nextContentIndex + '"><span><small>DEIN NÄCHSTER SCHRITT</small><strong>' + (completedContent ? 'Nächste Lerneinheit lesen' : 'Mit dem ersten Themenblock starten') + '</strong></span><b>' + (completedContent ? 'Weiterlesen →' : 'Starten →') + '</b></button>'
      : approved.length
        ? '<button type="button" class="ls-project-continue" data-u="mode" data-v="cards"><span><small>DEIN NÄCHSTER SCHRITT</small><strong>' + (due ? due + ' Wiederholungen' : 'Weiterlernen') + '</strong></span><b>Weiter →</b></button>'
        : '';
    return '<div class="ls-process ls-project-clean">' +
      '<button type="button" class="ls-process-back" data-u="home">← Alle Lernprojekte</button>' +
      '<header class="ls-process-head ls-project-head"><div><span class="ls-process-kicker">LERNPROJEKT</span><h1 class="ls-process-title">' + esc(project.name) + '</h1><p class="ls-process-sub">' + dateLabel + '</p></div><details class="ls-project-options"><summary aria-label="Projektoptionen">···</summary><div><button type="button" data-u="drop" data-v="' + esc(project.id) + '">Projekt löschen</button></div></details></header>' +
      '<section class="ls-project-overview"><div class="ls-project-overview-top"><div><span class="ls-process-kicker">KARTENABRUF</span><strong>' + progress + '%</strong></div><small>' + secure + ' von ' + approved.length + ' Karten sicher</small></div><div class="ls-process-track"><i style="width:' + progress + '%"></i></div><div class="ls-project-stats"><span>' + completedTopicBlocks + '/' + totalTopicBlocks + ' Themenblöcke bearbeitet</span><span>' + content.length + ' Lerneinheiten</span><span>' + due + ' Wiederholungen fällig</span></div></section>' +
      nextAction +
      '<section class="ls-project-actions-section"><div class="ls-project-actions-grid">' + primaryModes + '</div>' +
      (extraModes ? '<details class="ls-project-more"><summary>Weitere Lernmethoden</summary><div class="ls-project-extra-grid">' + extraModes + '</div></details>' : '') +
      '</section>' +
      (topics.length ? '<section class="ls-project-topics-section"><div class="ls-project-section-heading"><h2>Deine Lerninhalte</h2><small>' + topics.length + ' Themen · ' + completedContent + ' / ' + content.length + ' Einheiten abgeschlossen</small></div><p class="ls-project-muted">Öffne ein Thema, um die zugehörigen Lerneinheiten und deinen Lernstand zu sehen.</p><div class="ls-project-topic-list">' + topicRows + '</div></section>' : '') +
      (exams.length ? '<details class="ls-project-more"><summary>Prüfungssimulationen <small>' + exams.length + ' vorbereitet</small></summary><div class="ls-process-fold-body">' + examMarkup + '</div></details>' : '') +
      '<details class="ls-project-more"><summary>Lernanalyse & Klausurplan</summary><div class="ls-project-analysis">' + assessmentProgressMarkup + (topics.length ? coverageMarkup + forecastMarkup + recommendationsMarkup + learningGapMarkup + masteryMarkup + summaryMarkup : '<p class="ls-project-muted">Sobald Lerninhalte und Antworten vorhanden sind, erscheinen hier deine Auswertungen.</p>') + '</div></details>' +
      '<details class="ls-project-more"><summary>Material & Lernkarten verwalten</summary><div class="ls-process-fold-body"><label class="ls-process-upload">Unterlagen hinzufügen (PDF, DOCX, PPTX, TXT, Fotos)<input type="file" id="up" multiple accept=".pdf,.docx,.pptx,.txt,.md,image/*"></label><p role="status" class="ls-process-sub">' + esc(busy || '') + '</p><details class="ls-project-admin-fold"><summary>Lernkarten verwalten <small>' + approved.length + ' freigegeben</small></summary>' + (questionMarkup || '<p class="ls-process-sub">Noch keine freigegebenen Karten.</p>') + '</details>' + (drafts.length ? '<details class="ls-project-admin-fold"><summary>Entwürfe prüfen <small>' + drafts.length + '</small></summary>' + draftMarkup + '</details>' : '') + '</div></details>' +
      '</div>';
  }


  document.addEventListener('submit', function(event) {
    const form = event.target.closest('[data-syllabus-form]');
    if (!form) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const project = (Y.projects || []).find(item => String(item.id) === String(P));
    if (!project) return;
    const field = form.querySelector('textarea[name="topics"]');
    const incoming = String(field && field.value || '').split(/[\\n;,]+/).map(value => value.trim()).filter(Boolean);
    project.syllabusTopics ||= [];
    incoming.forEach(name => {
      if (!project.syllabusTopics.some(existing => String(existing).toLocaleLowerCase() === name.toLocaleLowerCase())) project.syllabusTopics.push(name);
    });
    save(); draw();
  }, true);
  document.addEventListener('click', function(event) {
    const button = event.target.closest('[data-syllabus-remove]');
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const project = (Y.projects || []).find(item => String(item.id) === String(P));
    if (!project || !Array.isArray(project.syllabusTopics)) return;
    const name = button.dataset.syllabusRemove;
    project.syllabusTopics = project.syllabusTopics.filter(topic => String(topic).toLocaleLowerCase() !== String(name).toLocaleLowerCase());
    save(); draw();
  }, true);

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
    const groups = topicSources(project).filter(item => item.cards.length || item.units.length).map(item => item.topic);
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


  let examSetupOpen = false;
  let examState = null;
  let examClock = null;
  css.textContent += "\n.ls-exam-setup{max-width:680px;margin:0 auto;padding:10px 0 42px}.ls-exam-setup h2,.ls-exam-result h2{font:clamp(1.8rem,6vw,2.4rem)/1.1 Georgia,serif}.ls-exam-settings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:20px 0}.ls-exam-setting{padding:15px;border:1px solid var(--line);border-radius:16px;background:var(--surface)}.ls-exam-setting label{display:block;font-size:.74rem;color:var(--mute);margin-bottom:8px}.ls-exam-setting select{width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)}.ls-exam-start{width:100%;padding:15px;border:0;border-radius:15px;background:var(--ink);color:var(--bg);font-weight:750}.ls-exam-timer{font-size:1.15rem;font-weight:850;font-variant-numeric:tabular-nums;padding:9px 13px;border-radius:12px;background:#F5C9C4;color:#352B2A}.ls-exam-answer{width:100%;min-height:145px;margin:12px 0;padding:14px;border:1px solid var(--line);border-radius:15px;background:var(--surface);color:var(--ink);font:inherit}.ls-exam-choice{display:flex;align-items:flex-start;gap:10px;width:100%;text-align:left;padding:14px;margin:8px 0;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink)}.ls-exam-choice.selected{border:2px solid var(--ink);background:var(--lavender)}.ls-exam-nav{display:flex;gap:8px;margin-top:18px}.ls-exam-nav button{flex:1;padding:13px;border-radius:13px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}.ls-exam-nav button.primary{background:var(--ink);color:var(--bg)}.ls-exam-review{padding:13px;margin:9px 0;border-radius:14px;background:var(--surface);border:1px solid var(--line)}.ls-exam-review small{display:block;color:var(--mute);margin:5px 0}.ls-exam-topic-row{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);font-size:.83rem}.ls-exam-result{max-width:720px;margin:0 auto;padding:10px 0 40px}.ls-exam-score{padding:20px;border-radius:20px;background:#CDE5B8;color:#292633;margin:16px 0}.ls-exam-score strong{font:2.5rem/1 Georgia,serif}.ls-exam-progress{height:6px;border-radius:20px;background:var(--line);overflow:hidden;margin:12px 0}.ls-exam-progress i{display:block;height:100%;background:var(--coral)}@media(max-width:520px){.ls-exam-settings{grid-template-columns:1fr 1fr}.ls-exam-timer{font-size:1rem}}\n";
  css.textContent += "\n.ls-exam-question-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:18px 0}.ls-exam-question-grid button{min-height:42px;border:1px solid var(--line);border-radius:11px;background:var(--surface);color:var(--ink);font-weight:750}.ls-exam-question-grid button.answered{background:#EAF3E2;border-color:#A9C995}.ls-exam-question-grid button.current{outline:2px solid var(--ink);outline-offset:1px}.ls-exam-tools{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:16px 0 5px;font-size:.74rem;color:var(--mute)}.ls-exam-tools button{border:0;background:transparent;color:var(--ink);font-weight:750;padding:8px 0}\n";
  function examSetupView() {
    const total = cardsOf(P).filter(card => card.ok).length;
    return '<div class="ls-exam-setup"><button type="button" class="ls-process-back" data-exam-action="cancel">← Zurück</button><span class="ls-process-kicker">PRÜFUNGSSIMULATION</span><h2>Wie möchtest du geprüft werden?</h2><p class="ls-process-sub">Du bearbeitest alle Aufgaben ohne Lösungshinweise. Die Auswertung erscheint erst nach Abgabe.</p><div class="ls-exam-settings"><div class="ls-exam-setting"><label for="ls-exam-duration">Zeitlimit</label><select id="ls-exam-duration"><option value="20">20 Minuten</option><option value="30" selected>30 Minuten</option><option value="45">45 Minuten</option><option value="60">60 Minuten</option></select></div><div class="ls-exam-setting"><label for="ls-exam-count">Aufgaben</label><select id="ls-exam-count"><option value="10">10 Aufgaben</option><option value="15">15 Aufgaben</option><option value="20" selected>20 Aufgaben</option></select></div></div><p class="ls-process-sub">' + total + ' freigegebene Lernkarten verfügbar. Es werden höchstens so viele Aufgaben wie vorhanden verwendet.</p><button class="ls-exam-start" type="button" data-exam-action="start" ' + (!total ? 'disabled' : '') + '>Prüfung beginnen →</button></div>';
  }
  function examRemaining() {
    return Math.max(0, Math.ceil((examState.endAt - Date.now()) / 1000));
  }
  function examFinish() {
    if (!examState || examState.finished) return;
    examState.finished = true;
    if (examClock) clearInterval(examClock);
    examClock = null;
    examState.expired = Date.now() >= examState.endAt;
    draw();
  }
  function examResultView() {
    const answers = examState.answers;
    const objective = examState.questions.filter((card,index) => examState.types[index] === 'choice');
    const correct = objective.filter(card => answers[card.id] && answers[card.id].correct).length;
    const pct = objective.length ? Math.round(correct / objective.length * 100) : 0;
    const byTopic = {};
    examState.questions.forEach((card,index) => {
      const key = card.ch || 'Allgemein';
      byTopic[key] ||= {total:0,correct:0,open:0};
      byTopic[key].total++;
      if (examState.types[index] === 'choice') {
        if (answers[card.id] && answers[card.id].correct) byTopic[key].correct++;
      } else byTopic[key].open++;
    });
    return '<div class="ls-exam-result"><span class="ls-process-kicker">PRÜFUNG ABGESCHLOSSEN</span><h2>Deine Auswertung</h2><section class="ls-exam-score"><span class="ls-process-kicker">ERGEBNIS DER AUSWAHLFRAGEN</span><strong>' + correct + ' / ' + objective.length + '</strong><p>' + pct + ' % richtig' + (examState.expired ? ' · Zeit abgelaufen' : '') + '</p><div class="ls-exam-progress"><i style="width:' + pct + '%"></i></div></section><h3>Ergebnis nach Themen</h3>' +
      Object.entries(byTopic).map(([topic,data]) => '<div class="ls-exam-topic-row"><span>' + esc(topic) + '</span><strong>' + data.correct + ' / ' + (data.total-data.open) + ' richtig' + (data.open ? ' · ' + data.open + ' offene Fragen selbst prüfen' : '') + '</strong></div>').join('') +
      '<h3 style="margin-top:24px">Aufgaben durchgehen</h3>' +
      examState.questions.map((card,index) => {
        const answer = answers[card.id];
        const choice = examState.types[index] === 'choice';
        return '<article class="ls-exam-review"><strong>' + (index+1) + '. ' + esc(card.q) + '</strong><small>' + esc(card.ch || 'Allgemein') + '</small>' +
          (choice ? '<p>' + (answer ? (answer.correct ? 'Richtig' : 'Nicht richtig') + ' · Deine Antwort: ' + esc(answer.value) : 'Nicht beantwortet') + '</p>' : '<p>Deine Antwort: ' + esc(answer && answer.value || 'Nicht beantwortet') + '</p>') +
          '<small>Musterlösung: ' + esc(card.a) + '</small>' + (card.why ? '<small>' + esc(card.why) + '</small>' : '') + '</article>';
      }).join('') +
      '<button class="ls-exam-start" type="button" data-exam-action="close">Zurück zum Lernprojekt</button></div>';
  }
  function examSessionView() {
    if (!examState) return '';
    if (examState.finished) return examResultView();
    const index = examState.index;
    const card = examState.questions[index];
    const remaining = examRemaining();
    const choice = examState.types[index] === 'choice';
    const answer = examState.answers[card.id];
    const percent = Math.round(index / examState.questions.length * 100);
    return '<div class="ls-process-session"><div class="ls-flash-top"><button type="button" data-exam-action="quit">Prüfung beenden</button><span>PRÜFUNG</span><strong class="ls-exam-timer" id="ls-exam-clock">' + Math.floor(remaining/60) + ':' + String(remaining%60).padStart(2,'0') + '</strong></div><div class="ls-flash-progress"><i style="width:' + percent + '%"></i></div><div class="ls-flash-context"><span>Aufgabe ' + (index+1) + ' von ' + examState.questions.length + '</span><span>' + Object.keys(examState.answers).length + ' beantwortet</span></div><span class="ls-process-kicker">' + esc(card.ch || 'Aufgabe') + '</span><h2>' + esc(card.q) + '</h2>' +
      (choice ? card.opts.map((option,optionIndex) => '<button type="button" class="ls-exam-choice ' + (answer && answer.index===optionIndex ? 'selected' : '') + '" data-exam-action="choice" data-option="' + optionIndex + '">' + esc(option) + '</button>').join('') : '<textarea class="ls-exam-answer" id="ls-exam-answer" placeholder="Deine Antwort …">' + esc(answer && answer.value || '') + '</textarea>') +
      '<div class="ls-exam-tools"><span>' + Object.keys(examState.answers).length + ' von ' + examState.questions.length + ' beantwortet</span><button type="button" data-exam-action="submit">Prüfung abgeben</button></div>' +
      '<nav class="ls-exam-question-grid" aria-label="Aufgabenübersicht">' + examState.questions.map((item,questionIndex) => '<button type="button" class="' + (examState.answers[item.id] ? 'answered ' : '') + (questionIndex===index ? 'current' : '') + '" data-exam-action="jump" data-index="' + questionIndex + '" aria-label="Aufgabe ' + (questionIndex+1) + (examState.answers[item.id] ? ', beantwortet' : ', offen') + '">' + (questionIndex+1) + '</button>').join('') + '</nav>' +
      '<div class="ls-exam-nav">' + (index ? '<button type="button" data-exam-action="previous">Zurück</button>' : '<span></span>') + (index < examState.questions.length-1 ? '<button type="button" class="primary" data-exam-action="next">Nächste Aufgabe →</button>' : '<button type="button" class="primary" data-exam-action="submit">Prüfung abgeben</button>') + '</div></div>';
  }
  document.addEventListener('click', function(event) {
    const button = event.target.closest('[data-trigger-upload]');
    if (!button) return;
    event.preventDefault(); event.stopImmediatePropagation();
    document.getElementById('up')?.click();
  }, true);

  document.addEventListener('click', async function(event) {
    const button = event.target.closest('[data-gap-generate]');
    if (!button) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const project = (Y.projects || []).find(item => String(item.id) === String(P));
    const topic = button.dataset.gapTopic || '';
    if (!project || !topic || typeof AI === 'undefined' || typeof AI.json !== 'function') { alert('Die gezielte Fragenerstellung ist gerade nicht verfügbar.'); return; }
    const source = topicSources(project).find(item => item.topic.toLocaleLowerCase() === topic.toLocaleLowerCase());
    if (!source || (!source.units.length && !source.cards.length)) { alert('Für dieses Thema liegen noch keine Lerninhalte vor.'); return; }
    const material = {units:source.units.map(unit=>({title:unit.title,summary:unit.summary,sections:unit.sections,keyPoints:unit.keyPoints,takeaways:unit.takeaways})),existingQuestions:source.cards.map(card=>({question:card.q,answer:card.a,explanation:card.why}))};
    button.disabled = true; button.textContent = 'Erstelle Fragen …';
    try {
      const prompt = 'Erstelle 4 neue anspruchsvolle Übungsfragen ausschließlich aus dem folgenden Material zum Thema "' + topic + '". Schwerpunkt: Verständnis, Begründung, Vergleich und Anwendung. Vermeide Wiederholungen vorhandener Fragen. Erzeuge genau 2 Multiple-Choice-Fragen mit jeweils drei plausiblen falschen Antworten und genau 2 offene Transferfragen. Musterantworten müssen fachlich vollständig sein. Erfinde keine Fakten. Gib ausschließlich ein JSON-Array mit Objekten {"format":"multiple_choice" oder "freitext","frage":"...","antwort":"...","warum":"...","falsch":[...],"beleg":"wörtliche kurze Textstelle"} zurück. Material: ' + JSON.stringify(material);
      const generated = await AI.json(prompt);
      let added = 0;
      for (const item of (Array.isArray(generated) ? generated : [])) {
        if (!item.frage || !item.antwort || Y.cards.some(card => card.p === project.id && norm(card.q) === norm(item.frage))) continue;
        const format = item.format === 'freitext' ? 'freitext' : 'multiple_choice';
        const card = {id:uid(),p:project.id,ok:false,q:String(item.frage),a:String(item.antwort),why:String(item.warum||''),kind:format==='freitext'?'Freitext · Transfer':'Multiple Choice · Verständnis',format,ch:topic,quote:String(item.beleg||''),sourceUnverified:!item.beleg||!JSON.stringify(material).includes(String(item.beleg)),opts:format==='freitext'?[]:[String(item.antwort),...(Array.isArray(item.falsch)?item.falsch:[])].map(String),src:'Gezielte Lernlückenübung'};
        card.qualityIssues = typeof assessStudyCard === 'function' ? assessStudyCard(card, JSON.stringify(material)) : [];
        card.flag = card.sourceUnverified || card.qualityIssues.length > 0;
        Y.cards.push(card); added++;
      }
      save();
      alert(added + ' neue Fragen wurden als Entwürfe angelegt. Bitte prüfe sie und gib sie anschließend frei.');
    } catch (error) {
      alert('Die Fragen konnten nicht erstellt werden: ' + (error.message || 'Unbekannter Fehler'));
    } finally { draw(); }
  }, true);

  document.addEventListener('click', function(event) {
    const button=event.target.closest('[data-u="mode"][data-v="match"],[data-u="mode"][data-v="listen"],[data-u="mode"][data-v="cloze"]');
    if(!button)return;
    event.preventDefault();event.stopImmediatePropagation();
    const project=(Y.projects||[]).find(item=>String(item.id)===String(P));
    if(!project)return;
    if(button.dataset.v==='cloze'){
      const pool=cardsOf(project.id).filter(card=>card.ok&&card.q&&card.a);
      if(!pool.length){alert('Für den Lückentext werden freigegebene Lernkarten benötigt.');return;}
      clozeState={cards:mix(pool.slice()).slice(0,Math.min(10,pool.length)),index:0,answer:'',revealed:false};
    } else if(button.dataset.v==='match'){
      const pool=cardsOf(project.id).filter(card=>card.ok&&card.q&&card.a);
      if(pool.length<2){alert('Für die Zuordnungs-Challenge werden mindestens zwei freigegebene Lernkarten benötigt.');return;}
      const pairs=mix(pool.slice().sort(()=>Math.random()-.5).slice(0,Math.min(5,pool.length)));matchState={pairs,answerOrder:mix(pairs),matched:new Set(),selected:null,moves:0,feedback:''};
    } else {
      const items=[];
      const content=project.learningSet&&Array.isArray(project.learningSet.content)?project.learningSet.content:[];
      content.forEach(unit=>{const text=[unit.summary,...(unit.sections||[]).map(section=>(section.heading?section.heading+'. ':'')+(section.body||'')),...(unit.takeaways||[])].filter(Boolean).join('\n\n');if(text.trim())items.push({title:unit.title||'Lerneinheit',text});});
      Object.entries(project.topicSummaries||{}).forEach(([title,summary])=>{if(summary&&summary.text&&!items.some(item=>item.title===title))items.push({title,text:summary.text});});
      if(!items.length){alert('Für Audio liegen noch keine Lerntexte oder Zusammenfassungen vor.');return;}
      listenState={items,index:0};
    }
    R=null;draw();
  },true);
  document.addEventListener('click',function(event){
    const button=event.target.closest('[data-cloze-action]');
    if(!button||!clozeState)return;
    event.preventDefault();event.stopImmediatePropagation();
    const action=button.dataset.clozeAction;
    if(action==='close'){clozeState=null;draw();return;}
    if(action==='reveal'){clozeState.answer=document.getElementById('ls-cloze-answer')?.value.trim()||'';clozeState.revealed=true;draw();return;}
    if(action==='again'||action==='secure'){
      // Reuse the app's canonical recall rating and spaced-repetition schedule.
      // "Noch üben" maps to 0; "Sicher gewusst" maps to a successful, good recall (2).
      const card=clozeState.cards[clozeState.index];
      if(card&&typeof rate==='function')rate(card,action==='secure'?2:0,true);
      clozeState.index++;
      if(clozeState.index>=clozeState.cards.length){clozeState=null;draw();return;}
      clozeState.answer='';clozeState.revealed=false;draw();
    }
  },true);
  document.addEventListener('click',function(event){
    const button=event.target.closest('[data-match-action],[data-match-side]');
    if(!button||!matchState)return;
    event.preventDefault();event.stopImmediatePropagation();
    if(button.dataset.matchAction==='close'){matchState=null;draw();return;}
    const id=button.dataset.matchId,side=button.dataset.matchSide;
    if(!id||matchState.matched.has(id))return;
    if(!matchState.selected){matchState.selected={id,side};matchState.feedback='Wähle jetzt eine Karte aus der anderen Spalte.';draw();return;}
    if(matchState.selected.side===side){
      matchState.selected={id,side};matchState.feedback='Wähle jetzt eine Karte aus der anderen Spalte.';
    }else if(matchState.selected.id===id){
      matchState.matched.add(id);matchState.feedback='Richtig zugeordnet.';matchState.selected=null;
    }else{
      matchState.moves++;matchState.feedback='Noch nicht das passende Paar. Versuch es erneut.';matchState.selected=null;
    }
    draw();
  },true);
  document.addEventListener('click',function(event){
    const button=event.target.closest('[data-listen-action]');
    if(!button||!listenState)return;
    event.preventDefault();event.stopImmediatePropagation();
    const action=button.dataset.listenAction;
    if(action==='close'){if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel();listenState=null;draw();return;}
    if(action==='previous'||action==='next'){if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel();listenState.index=Math.max(0,Math.min(listenState.items.length-1,listenState.index+(action==='next'?1:-1)));draw();return;}
    if(typeof speechSynthesis==='undefined')return;
    if(action==='stop'){speechSynthesis.cancel();return;}
    if(action==='pause'){speechSynthesis.pause();return;}
    if(action==='play'){
      speechSynthesis.cancel();
      const item=listenState.items[listenState.index];
      const utterance=new SpeechSynthesisUtterance(item.title+'. '+item.text);
      utterance.lang='de-DE';utterance.rate=1;
      speechSynthesis.speak(utterance);
    }
  },true);
  document.addEventListener('click', function(event) {
    const modeButton = event.target.closest('[data-u="mode"][data-v="exam"]');
    if (modeButton) {
      event.preventDefault(); event.stopImmediatePropagation();
      examSetupOpen = true; examState = null; draw(); return;
    }
    const action = event.target.closest('[data-exam-action]');
    if (!action) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const type = action.dataset.examAction;
    if (type === 'cancel' || type === 'close') { examSetupOpen = false; examState = null; if (R) R = null; draw(); return; }
    if (type === 'start') {
      const duration = Number(document.getElementById('ls-exam-duration')?.value || 30);
      const count = Number(document.getElementById('ls-exam-count')?.value || 20);
      start('exam');
      if (!R || !R.list.length) { examSetupOpen = false; draw(); return; }
      const questions = R.list.slice(0,count);
      const types = questions.map((card,index) => card.opts?.length > 1 && index % 2 === 0 ? 'choice' : 'open');
      examState = {questions,types,index:0,answers:{},endAt:Date.now()+duration*60000,finished:false,expired:false};
      R = {mode:'exam-custom',list:questions,i:0,log:[],end:examState.endAt};
      examSetupOpen = false;
      if (examClock) clearInterval(examClock);
      examClock = setInterval(() => {
        if (!examState || examState.finished) return;
        const node = document.getElementById('ls-exam-clock');
        if (node) { const seconds=examRemaining(); node.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0'); }
        if (examRemaining() <= 0) examFinish();
      },1000);
      draw(); return;
    }
    if (!examState || examState.finished) return;
    const card = examState.questions[examState.index];
    const saveOpen = () => {
      const field = document.getElementById('ls-exam-answer');
      if (field) examState.answers[card.id] = {value:field.value.trim(),correct:null};
    };
    if (type === 'choice') {
      const optionIndex = Number(action.dataset.option);
      const options = card.opts || [];
      const value = options[optionIndex];
      examState.answers[card.id] = {index:optionIndex,value,correct:optionIndex===0};
      draw(); return;
    }
    if (type === 'next' || type === 'previous' || type === 'jump' || type === 'submit') {
      if (examState.types[examState.index] === 'open') saveOpen();
      if (type === 'next') examState.index=Math.min(examState.index+1,examState.questions.length-1);
      if (type === 'previous') examState.index=Math.max(0,examState.index-1);
      if (type === 'jump') examState.index=Math.max(0,Math.min(Number(action.dataset.index)||0,examState.questions.length-1));
      if (type === 'submit') { examFinish(); return; }
      draw(); return;
    }
    if (type === 'quit') { examFinish(); return; }
  }, true);
  document.addEventListener('input', function(event) {
    if (!examState || examState.finished || event.target.id !== 'ls-exam-answer') return;
    const card = examState.questions[examState.index];
    examState.answers[card.id] = {value:event.target.value,correct:null};
  });

  views.Studium = function () {
    if (examSetupOpen) return examSetupView();
    if (examState) return examSessionView();
    if (matchState) return matchView();
    if (listenState) return listenView();
    if (clozeState) return clozeView();
    if (R) return R.mode === 'cards' ? flashcardSession() : R.mode === 'quiz' ? quizSession() : '<div class="ls-process-session">' + previousStudyView() + '</div>';
    // Resolve selection from the shared window state first: Study creation/import and
    // this presentation layer are separate classic scripts with independent closures.
    const selectedProjectId = window.__mindlesslyStudySelectedProjectId ?? P;
    if (!selectedProjectId) return previousStudyView();
    const project = (Y.projects || []).find(item => String(item.id) === String(selectedProjectId));
    if (project && activeTopicFlow && String(activeTopicFlow.projectId) === String(project.id)) return topicLearningView(project);
    return project ? projectView(project) : previousStudyView();
  };
})();
/* Foundational topic learning flow */
