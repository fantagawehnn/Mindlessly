/* Mindlessly editorial feed visual layer v7 */
(()=>{'use strict';
if(document.getElementById('mindlessly-feed-visual-v7'))return;
const style=document.createElement('style');style.id='mindlessly-feed-visual-v7-style';
style.textContent=`
body.immersive-feed{--start-bg:#f0eee9;--start-ink:#282b35;--start-white:#fffdfa;--start-lavender:#b8a7f5;--start-lime:#c8e879;--start-sky:#8dc9ed;--start-coral:#ff806e;--start-butter:#f4d77c}
:root[data-theme="dark"] body.immersive-feed{--start-bg:#171d27;--start-ink:#edf0f5;--start-white:#242c38}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card{position:relative;gap:10px;padding:17px 18px 18px;background:var(--start-white);color:var(--start-ink);border:1px solid color-mix(in srgb,var(--start-ink) 9%,transparent);border-radius:20px;box-shadow:0 3px 14px rgba(40,43,53,.055)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card h2{font:400 clamp(18px,4.7vw,21px)/1.22 "Young Serif",Georgia,serif;letter-spacing:-.01em}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card p{font-size:14px;line-height:1.48;color:color-mix(in srgb,var(--start-ink) 84%,transparent)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--graphic{border-top:4px solid #a58bdc;background:var(--start-white)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--fact{border-top:4px solid #78b9df;background:var(--start-white)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--media,body.immersive-feed main.discover-mode .start-feed-v6 .start-card--video{background:var(--start-white);color:var(--start-ink)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal{border-left:5px solid #91b95b;background:#f7faef}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--language{border-left:5px solid #e47b68;background:#fff5f1}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz{border-left:5px solid #8e79bd;background:#303044;color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--audio{border-top:4px solid #d5ad4e;background:var(--start-white)}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz h2,body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz p{color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal h2{font:400 18px/1.25 "Instrument Sans",system-ui,sans-serif;font-weight:700}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal .start-study-answer{font-size:14px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal button,body.immersive-feed main.discover-mode .start-feed-v6 .start-card--language button{background:#e5efda;color:#34452a;border:1px solid #c8dcb8}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--knowledge-quiz button{background:#48445f;color:#fff}
body.immersive-feed main.discover-mode .start-feed-v6 .start-editorial-image{display:block;width:calc(100% + 36px);height:132px;max-height:34vw;min-height:108px;object-fit:cover;margin:-17px -18px 3px;border-radius:19px 19px 12px 12px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card--media .start-media{max-height:220px}
body.immersive-feed main.discover-mode .start-feed-v6 .start-card .start-media-meta{font-size:11px;letter-spacing:.07em;text-transform:uppercase;opacity:.72}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-feed-v6 .start-card{background:#242c38;color:#edf0f5;border-color:#394451}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-feed-v6 .start-card p{color:#cbd3dd}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-feed-v6 .start-card--reveal{background:#29352a}
:root[data-theme="dark"] body.immersive-feed main.discover-mode .start-feed-v6 .start-card--language{background:#392c30}
@media(min-width:900px){body.immersive-feed main.discover-mode .start-feed-v6 .start-editorial-image{height:168px}}
`;
document.head.appendChild(style);
const root=()=>document.querySelector('.start-feed-stream');
const themeFor=node=>{
 const text=((node.querySelector('h2')?.textContent||'')+' '+(node.dataset.topic||'')).toLowerCase();
 if(/buch|book|atomic habits|literatur/.test(text))return 'books';
 if(/sport|training|laktat|leistung|athlet|bewegung/.test(text))return 'sport';
 if(/natur|umwelt|pflanze|tier|klima|wasser/.test(text))return 'nature';
 if(/lernen|gedächtnis|gehirn|psycholog|denken|verhalten|fehler/.test(text))return 'psychology';
 return 'learning';
};
const addImages=()=>{
 const stream=root();if(!stream)return;
 observer.observe(stream,{childList:true});
 [...stream.querySelectorAll('.start-card')].forEach((node,index)=>{
  if(node.querySelector('.start-editorial-image')||node.matches('.start-card--reveal,.start-card--language,.start-card--knowledge-quiz'))return;
  if(node.querySelector('.start-media'))return;
  if(index%3===2&&node.classList.contains('start-card--fact'))return;
  const theme=themeFor(node),img=document.createElement('img');
  img.className='start-editorial-image';img.alt='';img.loading='lazy';img.decoding='async';img.setAttribute('aria-hidden','true');
  img.src='./assets/feed-'+theme+'.svg';
  node.insertBefore(img,node.firstChild);
 });
};
const observer=new MutationObserver(addImages);
const start=()=>{addImages();const stream=root();if(stream)observer.observe(stream,{childList:true});};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
const original=window.renderUnifiedHomeFeed;
if(typeof original==='function'){
 const wrapped=function(){const result=original.apply(this,arguments);requestAnimationFrame(addImages);return result;};
 window.renderUnifiedHomeFeed=wrapped;
}
document.addEventListener('mindlessly:feed-updated',addImages);
})();
