/* Start feed: temporary book placeholder; summary content will be added later. */
(()=>{'use strict';
if(window.__mindlesslyBookPlaceholder)return;window.__mindlesslyBookPlaceholder=true;
const style=document.createElement('style');style.textContent=`
.home-book-placeholder{display:flex;align-items:center;gap:14px;min-height:88px;padding:15px 17px;border:1px solid var(--line);border-radius:17px;background:var(--surface, var(--card));color:var(--fg);cursor:pointer;text-align:left;width:calc(100% - 28px);max-width:820px;margin:12px auto;font:inherit}
.home-book-placeholder:focus-visible{outline:3px solid var(--buoy);outline-offset:3px}
.home-book-placeholder .book-mark{width:42px;height:50px;flex:0 0 42px;border-radius:4px 9px 9px 4px;background:var(--surface-2,var(--line));box-shadow:inset 5px 0 rgba(0,0,0,.12);display:grid;place-items:center;font-size:1.2rem}
.home-book-placeholder .book-copy{min-width:0;display:block}
.home-book-placeholder .book-copy strong{display:block;font:600 1rem/1.25 var(--v4-font-ui,system-ui);color:var(--fg)}
.home-book-placeholder .book-copy small{display:block;margin-top:4px;color:var(--mute);font-size:.78rem}
.home-book-placeholder .book-arrow{margin-left:auto;color:var(--mute);font-size:1.25rem}
#home-book-empty{position:fixed;z-index:10000;inset:0;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top,0px)) 18px calc(16px + env(safe-area-inset-bottom,0px));}
#home-book-empty[hidden]{display:none}
#home-book-empty .book-empty-top{display:flex;align-items:center;gap:14px;min-height:48px;border-bottom:1px solid var(--line);padding-bottom:10px}
#home-book-empty button{margin:0;min-height:42px;border:0;background:transparent;color:var(--fg);padding:8px 10px}
#home-book-empty h1{font:500 1.25rem/1.2 var(--v4-font-ui,system-ui);margin:0}
@media(min-width:900px){.home-book-placeholder{width:calc(100% - 8px)}}\n@media(max-width:480px){.home-book-placeholder{width:calc(100% - 8px);margin:7px auto}}
`;document.head.appendChild(style);
const page=document.createElement('section');page.id='home-book-empty';page.hidden=true;page.innerHTML='<div class="book-empty-top"><button type="button" data-home-book-back aria-label="Zurück">← Zurück</button><h1>Buch</h1></div>';
document.body.appendChild(page);
function addPlaceholder(){
 if(!document.body.classList.contains('immersive-feed'))return;
 const feed=document.querySelector('.home-learning-feed');if(!feed||feed.querySelector('.home-book-placeholder'))return;
 const card=document.createElement('button');card.type='button';card.className='home-book-placeholder';card.dataset.homeBook='';card.innerHTML='<span class="book-mark" aria-hidden="true">▤</span><span class="book-copy"><strong>Buchzusammenfassungen</strong><small>Buchvorschläge und Zusammenfassungen</small></span><span class="book-arrow" aria-hidden="true">›</span>';
 const sections=[...feed.children].filter(el=>el.matches('section'));
 if(sections.length>=2)sections[1].after(card);else feed.append(card);
}
const observer=new MutationObserver(addPlaceholder);observer.observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{
 if(e.target.closest('[data-home-book]')){page.hidden=false;page.querySelector('[data-home-book-back]')?.focus();return}
 if(e.target.closest('[data-home-book-back]')){page.hidden=true;return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!page.hidden)page.hidden=true});
addPlaceholder();
})();