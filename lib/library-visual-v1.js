/* Mindlessly — visual library and personal collections */
(() => {
  'use strict';
  if (typeof S === 'undefined' || typeof views === 'undefined' || typeof show !== 'function') return;

  const style = document.createElement('style');
  style.id = 'library-visual-v1-styles';
  style.textContent = `
    #m:has(.library-redesign){background:#eef2ee;color:#172b3a}.pad:has(.library-redesign){max-width:none;width:100%;margin:0;padding:0;animation:none}.library-redesign{max-width:1180px;margin:0 auto;padding:20px 16px 48px;color:#172b3a}
    .library-redesign *{box-sizing:border-box}
    .library-redesign .library-heading{margin:0 0 5px;font:26px/1.12 'Young Serif',Georgia,serif;color:#172b3a}
    .library-redesign .library-intro{margin:0 0 17px;color:#63717c;font:15px/1.4 'Instrument Sans',sans-serif}
    .library-redesign .library-searchbar{display:flex;align-items:center;gap:10px;padding:0 16px;margin:0 0 13px;background:#ffffff;border-radius:22px;min-height:54px}
    .library-redesign .library-searchbar svg{width:19px;height:19px;flex:none;color:#63717c}
    .library-redesign .library-searchbar input{width:100%;min-width:0;margin:0;padding:14px 0;border:0!important;outline:0;background:transparent!important;box-shadow:none!important;font:15px 'Instrument Sans',sans-serif;color:#172b3a}
    .library-redesign .library-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 19px}
    .library-redesign .library-view-chip{border:0;border-radius:999px;background:rgba(255,255,255,.72);color:#172b3a;padding:9px 14px;min-height:36px;font:13px 'Instrument Sans',sans-serif;cursor:pointer}
    .library-redesign .library-view-chip[aria-pressed=true]{background:#172b3a;color:#fff}
    .library-redesign .library-select{width:auto;max-width:190px;min-height:36px;margin:0;padding:7px 30px 7px 12px;border:0;border-radius:999px;background:#ffffff;color:#172b3a;font:13px 'Instrument Sans',sans-serif}
    .library-redesign .library-collections-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 10px}
    .library-redesign .library-collections-head h3,.library-redesign .library-results-head h3{margin:0;font:21px/1.2 'Young Serif',Georgia,serif;color:#172b3a}
    .library-redesign .library-add-collection{border:0;background:transparent;color:#172b3a;font:13px 'Instrument Sans',sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:7px 2px}
    .library-redesign .library-collection-strip{display:flex;gap:10px;overflow-x:auto;padding:1px 1px 8px;margin:0 0 18px;scrollbar-width:thin}
    .library-redesign .library-collection-tile{display:flex;flex-direction:column;justify-content:space-between;gap:12px;flex:0 0 154px;min-height:104px;padding:14px;border:0;border-radius:22px;text-align:left;color:#172b3a;cursor:pointer}
    .library-redesign .library-collection-tile[aria-pressed=true]{outline:2px solid #172b3a;outline-offset:2px}
    .library-redesign .library-collection-tile strong{font:17px/1.15 'Young Serif',Georgia,serif;overflow-wrap:anywhere}
    .library-redesign .library-collection-tile span{font:12px 'Instrument Sans',sans-serif;opacity:.78}
    .library-redesign .library-collection-form{margin:0 0 18px;padding:14px 16px;background:#ffffff;border-radius:22px}
    .library-redesign .library-collection-form[hidden]{display:none}
    .library-redesign .library-collection-form form{display:flex;gap:8px;align-items:center}
    .library-redesign .library-collection-form input{flex:1;min-width:0;margin:0}
    .library-redesign .library-collection-form button{margin:0;white-space:nowrap}
    .library-redesign .library-results-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0 12px}
    .library-redesign .library-results-count{font:12px 'Instrument Sans',sans-serif;color:#63717c}
    .library-redesign .library-masonry{columns:2;column-gap:12px}
    .library-redesign .library-masonry-item{display:inline-block;width:100%;break-inside:avoid;margin:0 0 12px;vertical-align:top}
    .library-redesign .library-card{overflow:hidden;background:#ffffff;border-radius:22px;color:#172b3a}
    .library-redesign .library-card-media{display:block;width:100%;max-height:230px;object-fit:cover;background:#e8e9e3}
    .library-redesign .library-media-preview{display:block;width:100%;aspect-ratio:16/9;background:#172b3a;overflow:hidden}
    .library-redesign .library-media-preview iframe,.library-redesign .library-media-preview video{display:block;width:100%;height:100%;max-height:320px;border:0;object-fit:contain;background:#172b3a}
    .library-redesign .library-media-preview audio{display:block;width:calc(100% - 24px);margin:12px;height:40px}

    .library-redesign .library-card-body{padding:15px 15px 13px}
    .library-redesign .library-card-meta{display:flex;align-items:center;gap:7px;margin:0 0 8px;color:#63717c;font:11px/1.3 'Instrument Sans',sans-serif;text-transform:uppercase;letter-spacing:.045em}
    .library-redesign .library-card-title{display:block;width:100%;margin:0 0 7px;padding:0;border:0;background:none;text-align:left;color:#172b3a;font:19px/1.18 'Young Serif',Georgia,serif;overflow-wrap:anywhere}
    .library-redesign button.library-card-title{cursor:pointer}
    .library-redesign .library-card-copy{margin:0;color:#172b3a;font:14px/1.42 'Instrument Sans',sans-serif;overflow-wrap:anywhere}
    .library-redesign .library-card-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:12px}
    .library-redesign .library-card-actions button,.library-redesign .library-card-actions a{border:0;background:transparent;color:#63717c;font:12px 'Instrument Sans',sans-serif;padding:5px 0;cursor:pointer;text-decoration:none}
    .library-redesign .library-assign{position:relative}
    .library-redesign .library-assign summary{list-style:none;cursor:pointer;font:12px 'Instrument Sans',sans-serif;color:#172b3a;padding:5px 0}
    .library-redesign .library-assign summary::-webkit-details-marker{display:none}
    .library-redesign .library-assign-panel{position:relative;z-index:2;display:grid;gap:7px;padding:10px;margin-top:4px;border-radius:14px;background:#eef2ee}
    .library-redesign .library-assign-panel label{display:flex;align-items:center;gap:7px;font:12px 'Instrument Sans',sans-serif;color:#172b3a}
    .library-redesign .library-assign-panel input{width:16px;min-height:16px;margin:0;accent-color:#172b3a}
    .library-redesign .library-card-details{margin-top:10px;padding-top:9px;border-top:1px solid rgba(23,43,58,.12)}
    .library-redesign .library-card-details summary{cursor:pointer;font:12px 'Instrument Sans',sans-serif;color:#63717c}
    .library-redesign .library-card-details p{margin:8px 0 0;font:13px/1.45 'Instrument Sans',sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
    .library-redesign .library-card-details a{color:#172b3a}
    .library-redesign .library-card-edit{display:flex;gap:10px;margin-top:10px}
    .library-redesign .library-card-edit button{border:0;background:transparent;padding:4px 0;color:#63717c;font:12px 'Instrument Sans',sans-serif;cursor:pointer}
    :root[data-theme=dark] #m:has(.library-redesign){background:#0f1c27;color:#eef2ee}
    :root[data-theme=dark] .library-redesign{color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-heading,:root[data-theme=dark] .library-redesign .library-collections-head h3,:root[data-theme=dark] .library-redesign .library-results-head h3,:root[data-theme=dark] .library-redesign .library-card-title,:root[data-theme=dark] .library-redesign .library-card-copy{color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-card,:root[data-theme=dark] .library-redesign .library-searchbar,:root[data-theme=dark] .library-redesign .library-collection-form,:root[data-theme=dark] .library-redesign .library-add{background:#1b2d3b}
    :root[data-theme=dark] .library-redesign .library-assign-panel{background:#263949}
    :root[data-theme=dark] .library-redesign .library-assign-panel label{color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-view-chip{background:#1b2d3b;color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-view-chip[aria-pressed=true]{background:#eef2ee;color:#172b3a}
    :root[data-theme=dark] .library-redesign .library-select{background:#1b2d3b;color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-card-meta,:root[data-theme=dark] .library-redesign .library-card-actions button,:root[data-theme=dark] .library-redesign .library-card-edit button,:root[data-theme=dark] .library-redesign .library-card-details summary{color:#b8c5ce}
    :root[data-theme=dark] .library-redesign .library-card-details{border-color:rgba(238,242,238,.18)}
    :root[data-theme=dark] .library-redesign .library-empty{background:#1b2d3b;color:#b8c5ce}
    :root[data-theme=dark] .library-redesign .library-empty strong{color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-add>summary{color:#eef2ee}
    :root[data-theme=dark] .library-redesign .library-optional-fields summary{color:#b8c5ce}
    @media(prefers-color-scheme:dark){:root:not([data-theme=light]) #m:has(.library-redesign){background:#0f1c27;color:#eef2ee}:root:not([data-theme=light]) .library-redesign{color:#eef2ee}:root:not([data-theme=light]) .library-redesign .library-heading,:root:not([data-theme=light]) .library-redesign .library-collections-head h3,:root:not([data-theme=light]) .library-redesign .library-results-head h3,:root:not([data-theme=light]) .library-redesign .library-card-title,:root:not([data-theme=light]) .library-redesign .library-card-copy{color:#eef2ee}:root:not([data-theme=light]) .library-redesign .library-card,:root:not([data-theme=light]) .library-redesign .library-searchbar,:root:not([data-theme=light]) .library-redesign .library-collection-form,:root:not([data-theme=light]) .library-redesign .library-add,:root:not([data-theme=light]) .library-redesign .library-empty{background:#1b2d3b}:root:not([data-theme=light]) .library-redesign .library-assign-panel{background:#263949}:root:not([data-theme=light]) .library-redesign .library-assign-panel label{color:#eef2ee}:root:not([data-theme=light]) .library-redesign .library-view-chip,:root:not([data-theme=light]) .library-redesign .library-select{background:#1b2d3b;color:#eef2ee}:root:not([data-theme=light]) .library-redesign .library-view-chip[aria-pressed=true]{background:#eef2ee;color:#172b3a}:root:not([data-theme=light]) .library-redesign .library-empty strong{color:#eef2ee}:root:not([data-theme=light]) .library-redesign .library-add>summary{color:#eef2ee}}
    .library-redesign .library-feed-note{width:100%;margin:8px 0 0;font:13px 'Instrument Sans',sans-serif}
    .library-redesign .library-empty{padding:22px;background:#ffffff;border-radius:22px;color:#63717c;font:14px/1.45 'Instrument Sans',sans-serif}
    .library-redesign .library-empty strong{display:block;margin-bottom:5px;color:#172b3a;font:21px 'Young Serif',Georgia,serif}
    .library-redesign .library-add{margin-top:24px;background:#ffffff;border-radius:22px;overflow:hidden}
    .library-redesign .library-add>summary{list-style:none;padding:17px 18px;cursor:pointer;font:15px 'Instrument Sans',sans-serif;color:#172b3a}
    .library-redesign .library-add>summary::-webkit-details-marker{display:none}
    .library-redesign .library-add-form{padding:0 18px 18px}
    .library-redesign .library-add-form form{display:grid;gap:10px}
    .library-redesign .library-add-form label{display:grid;gap:5px;font:13px 'Instrument Sans',sans-serif;color:#172b3a}
    .library-redesign .library-add-form input,.library-redesign .library-add-form select,.library-redesign .library-add-form textarea{width:100%;margin:0}
    .library-redesign .library-optional-fields summary{cursor:pointer;font:13px 'Instrument Sans',sans-serif;color:#63717c}
    .library-redesign .library-optional-fields .fields{display:grid;gap:10px;padding-top:10px}
    @media(min-width:760px){.library-redesign .library-masonry{columns:3;column-gap:14px}.library-redesign .library-masonry-item{margin-bottom:14px}}
    @media(min-width:1120px){.library-redesign .library-masonry{columns:3;column-gap:16px}}
    @media(max-width:420px){.library-redesign .library-collection-tile{flex-basis:138px;min-height:98px}.library-redesign .library-collection-form form{align-items:stretch;flex-direction:column}.library-redesign .library-collection-form button{width:100%}}
    @media(prefers-reduced-motion:no-preference){.library-redesign .library-collection-tile,.library-redesign .library-view-chip{transition:background-color .15s ease,outline-color .15s ease}}
  `;
  style.textContent += `
/* Compact the two-column library preview without hiding saved information. */
.library-redesign .library-masonry-item,
.library-redesign .library-card,
.library-redesign .library-card-body { min-width:0; max-width:100%; box-sizing:border-box; }
.library-redesign .library-card-body { padding:13px 13px 12px; }
.library-redesign .library-card-title { font-size:17px; line-height:1.2; }
.library-redesign .library-card-copy { font-size:13px; line-height:1.4; }
.library-redesign .library-card-actions { flex-wrap:wrap; justify-content:flex-start; column-gap:12px; }
.library-redesign .library-card-actions button,
.library-redesign .library-card-actions a { white-space:normal; overflow-wrap:anywhere; }
`;
document.head.append(style);

  const palette = ['#b8a7f5','#8dc9ed','#c8e879','#f4d77c','#ffb7a9'];
  let viewMode = 'all', activeCollection = '', activeType = 'all', activeTopic = '', searchTerm = '';

  function ensureState() {
    S.libraryCollections = Array.isArray(S.libraryCollections) ? S.libraryCollections : [];
    S.libraryAssignments = S.libraryAssignments && typeof S.libraryAssignments === 'object' ? S.libraryAssignments : {};
    S.librarySavedAt = S.librarySavedAt && typeof S.librarySavedAt === 'object' ? S.librarySavedAt : {};
    S.tags = S.tags && typeof S.tags === 'object' ? S.tags : {};
    S.note = S.note && typeof S.note === 'object' ? S.note : {};
    S.knowledge = S.knowledge && typeof S.knowledge === 'object' ? S.knowledge : {items:[]};
    S.knowledge.items = Array.isArray(S.knowledge.items) ? S.knowledge.items : [];
  }
  function escHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  }
  function plainText(value) {
    try { return typeof plain === 'function' ? plain(String(value ?? '')) : String(value ?? '').replace(/<[^>]*>/g,''); }
    catch { return String(value ?? '').replace(/<[^>]*>/g,''); }
  }
  function safeUrl(value) {
    try { return typeof kSafe === 'function' ? kSafe(value) : ''; } catch { return ''; }
  }
  function collectionFor(key) {
    const ids = S.libraryAssignments[key];
    return Array.isArray(ids) ? ids : [];
  }
  function itemKey(entry) { return entry.kind === 'feed' ? 'feed:' + entry.id : 'knowledge:' + entry.id; }
  function recentMeta(entry) {
    if (viewMode !== 'recent') return '';
    const label = entry.timestamp ? new Date(entry.timestamp).toLocaleDateString('de-DE') : 'Zeitpunkt nicht erfasst';
    return '<span>·</span><span>'+escHtml(label)+'</span>';
  }
  function entries() {
    const feed = C.filter(card => S.save?.[card.i] || (viewMode === 'read' && S.dismissed?.[card.i])).map(card => ({
      kind:'feed', id:String(card.i), title:String(card.h || 'Gespeicherter Beitrag'), type:'feed',
      topic:String(card.t || 'Wissen'), subtitle:String(card.k || ''),
      excerpt:plainText(card.x || card.q || '').slice(0,230),
      note:String(S.note?.[card.i] || ''), tags:String(S.tags?.[card.i] || ''),
      dismissed:Boolean(S.dismissed?.[card.i]),
      timestamp:Number(S.librarySavedAt['feed:' + card.i] || 0)
    }));
    const knowledge = S.knowledge.items.map(item => ({
      kind:'knowledge', id:String(item.id), raw:item, title:String(item.title || 'Ohne Titel'),
      type:['book','article','impulse','podcast','audio','video','note'].includes(item.type) ? item.type : 'impulse',
      topic:item.type==='book'?'Bücher':item.type==='article'?'Wissenschaft':item.type==='podcast'?'Podcasts':item.type==='audio'?'Audio':item.type==='video'?'Video':item.type==='note'?'Notizen':'Wissensimpulse',
      subtitle:String(item.author || item.sourceLabel || ''),
      excerpt:String(item.summary || item.central || item.notes || '').slice(0,230),
      note:String(item.notes || ''), tags:'',
      timestamp:Number(S.librarySavedAt['knowledge:' + item.id] || item.created || 0)
    }));
    return [...feed,...knowledge];
  }
  function topicOptions(all) {
    const values = new Set();
    all.filter(item => item.kind === 'feed').forEach(item => {
      if (item.topic) values.add(item.topic);
      String(item.tags || '').split(/[,;#]/).map(tag=>tag.trim()).filter(Boolean).forEach(tag=>values.add(tag));
    });
    return [...values].sort((a,b)=>a.localeCompare(b,'de'));
  }
  function filteredEntries(all) {
    let list = all.filter(item => {
      if (viewMode === 'read' && !(item.kind === 'feed' && item.dismissed)) return false;
      if (viewMode !== 'read' && item.kind === 'feed' && !S.save?.[item.id]) return false;
      if (activeType !== 'all' && item.type !== 'all' && item.type !== activeType) return false;
      if (activeTopic && item.topic !== activeTopic && !String(item.tags || '').split(/[,;#]/).map(x=>x.trim()).includes(activeTopic)) return false;
      if (activeCollection && !collectionFor(itemKey(item)).includes(activeCollection)) return false;
      const haystack = [item.title,item.subtitle,item.excerpt,item.note,item.tags,item.topic].join(' ').toLocaleLowerCase();
      return !searchTerm || haystack.includes(searchTerm);
    });
    list.sort((a,b) => (b.timestamp || 0) - (a.timestamp || 0));
    if (viewMode === 'recent') list = [...list.filter(item=>item.timestamp).slice(0,40), ...list.filter(item=>!item.timestamp)];
    return list;
  }
  function assignPanel(entry) {
    const key = itemKey(entry), assigned = collectionFor(key);
    if (!S.libraryCollections.length) return '<span class="library-results-count">Noch keine Sammlungen</span>';
    return '<details class="library-assign"><summary>＋ Sammlung</summary><div class="library-assign-panel">' +
      S.libraryCollections.map(collection => '<label><input type="checkbox" data-library-assignment="'+escHtml(key)+'" value="'+escHtml(collection.id)+'" '+(assigned.includes(collection.id)?'checked':'')+'> '+escHtml(collection.name)+'</label>').join('') +
      '</div></details>';
  }
  function mediaPreview(item,title) {
    const source=safeUrl(item.videoUrl||item.audioUrl||'');
    const page=safeUrl(item.url);
    if(item.type==='video'){
      let embed='';
      try{
        const u=new URL(page);
        const host=u.hostname.replace(/^www\./,'').toLowerCase();
        if(host==='youtu.be'||host==='youtube.com'||host.endsWith('.youtube.com')){
          const id=host==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.match(/\/embed\/([^/]+)/)?.[1];
          if(id&&/^[A-Za-z0-9_-]{6,20}$/.test(id))embed='https://www.youtube-nocookie.com/embed/'+id;
        }else if(host==='vimeo.com'||host.endsWith('.vimeo.com')){
          const id=u.pathname.split('/').filter(Boolean).pop();
          if(/^\d{5,15}$/.test(id||''))embed='https://player.vimeo.com/video/'+id;
        }
      }catch{}
      if(embed)return '<div class="library-media-preview"><iframe src="'+escHtml(embed)+'" title="Video: '+escHtml(title)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
      const direct=source||(/\.(mp4|webm|ogv)(\?|$)/i.test(page)?page:'');
      if(direct&&/\.(mp4|webm|ogv)(\?|$)/i.test(direct))return '<div class="library-media-preview"><video controls playsinline preload="metadata" src="'+escHtml(direct)+'"></video></div>';
    }
    if((item.type==='audio'||item.type==='podcast')&&source)return '<div class="library-media-preview"><audio controls preload="none" src="'+escHtml(source)+'"></audio></div>';
    return '';
  }

  function renderEntry(entry) {
    const assignment = assignPanel(entry);
    if (entry.kind === 'feed') {
      return '<article class="library-masonry-item"><div class="library-card"><div class="library-card-body">' +
        '<div class="library-card-meta"><span>BEITRAG</span><span>·</span><span>'+escHtml(entry.topic)+'</span>'+recentMeta(entry)+'</div>' +
        '<button class="library-card-title" type="button" data-open="'+escHtml(entry.id)+'">'+escHtml(entry.title)+'</button>' +
        (entry.excerpt ? '<p class="library-card-copy">'+escHtml(entry.excerpt)+'</p>' : '') +
        '<details class="library-card-details"><summary>Notiz und Themen</summary><textarea class="library-feed-note" data-note="'+escHtml(entry.id)+'" aria-label="Eigene Notiz" placeholder="Eigene Notiz">'+escHtml(entry.note)+'</textarea><input class="library-feed-note" data-tag="'+escHtml(entry.id)+'" aria-label="Themen und Tags" placeholder="Themen, mit Komma trennen" value="'+escHtml(entry.tags)+'"></details>' +
        '<div class="library-card-actions">'+assignment+(entry.dismissed?'<button type="button" data-library-restore="'+escHtml(entry.id)+'">Wieder im Start zeigen</button>':'')+(S.save?.[entry.id]?'<button type="button" data-library-remove="'+escHtml(entry.id)+'">Aus Bibliothek entfernen</button>':'')+'</div>' +
        '</div></div></article>';
    }
    const item = entry.raw || {}, cover = safeUrl(item.cover), url = safeUrl(item.url), media = mediaPreview(item,entry.title);
    const kindLabel = entry.type==='book'?'BUCH':entry.type==='article'?'ARTIKEL':entry.type==='podcast'?'PODCAST':entry.type==='audio'?'AUDIO':entry.type==='video'?'VIDEO':entry.type==='note'?'NOTIZ':'WISSENSIMPULS';
    const details = [item.central && ['Kernaussage',item.central],item.method && ['Methodik',item.method],item.results && ['Erkenntnisse',item.results],item.limits && ['Limitationen',item.limits],item.notes && ['Meine Notizen',item.notes]]
      .filter(Boolean).map(([label,value])=>'<p><b>'+label+'</b><br>'+escHtml(value)+'</p>').join('');
    return '<article class="library-masonry-item"><div class="library-card">' +
      (cover ? '<img class="library-card-media" src="'+escHtml(cover)+'" alt="Cover: '+escHtml(entry.title)+'" loading="lazy">' : '') +
      media +
      '<div class="library-card-body"><div class="library-card-meta"><span>'+kindLabel+'</span>'+(entry.subtitle?'<span>·</span><span>'+escHtml(entry.subtitle)+'</span>':'')+recentMeta(entry)+'</div>' +
      '<h3 class="library-card-title">'+escHtml(entry.title)+'</h3>' +
      (entry.excerpt ? '<p class="library-card-copy">'+escHtml(entry.excerpt)+'</p>' : '') +
      (details || url ? '<details class="library-card-details"><summary>Inhalt und Quelle</summary>'+details+(url?'<p><a href="'+escHtml(url)+'" target="_blank" rel="noopener noreferrer">Originalquelle öffnen ↗</a></p>':'')+'</details>' : '') +
      '<div class="library-card-actions">'+assignment+'<div class="library-card-edit"><button type="button" data-kedit="'+escHtml(entry.id)+'">Bearbeiten</button><button type="button" data-kdel="'+escHtml(entry.id)+'">Löschen</button></div></div>' +
      '</div></div></article>';
  }
  function renderCollections(all) {
    const host = document.getElementById('library-collection-strip');
    if (!host) return;
    if (!S.libraryCollections.length) {
      host.innerHTML = '<div class="library-empty" style="min-width:100%">Erstelle eine Sammlung, um gespeicherte Inhalte thematisch zusammenzustellen.</div>';
      return;
    }
    host.innerHTML = S.libraryCollections.map((collection,index) => {
      const count = all.filter(item=>collectionFor(itemKey(item)).includes(collection.id)).length;
      return '<button type="button" class="library-collection-tile" data-library-collection="'+escHtml(collection.id)+'" aria-pressed="'+(activeCollection===collection.id)+'" style="background:'+palette[index%palette.length]+'"><strong>'+escHtml(collection.name)+'</strong><span>'+count+' Inhalte</span></button>';
    }).join('');
  }
  function renderContent() {
    ensureState();
    const host = document.getElementById('library-content');
    if (!host) return;
    const all = entries(), filtered = filteredEntries(all), topics = topicOptions(all);
    renderCollections(all);
    const topicSelect = document.getElementById('library-topic');
    if (topicSelect) {
      topicSelect.innerHTML = '<option value="">Alle Themen</option>'+topics.map(topic=>'<option value="'+escHtml(topic)+'">'+escHtml(topic)+'</option>').join('');
      topicSelect.value = topics.includes(activeTopic) ? activeTopic : '';
    }
    const typeSelect = document.getElementById('library-type');
    if (typeSelect) typeSelect.value = activeType;
    const recentButton = document.querySelector('[data-library-view="recent"]');
    const allButton = document.querySelector('[data-library-view="all"]');
    const readButton = document.querySelector('[data-library-view="read"]');
    if (recentButton) recentButton.setAttribute('aria-pressed',String(viewMode==='recent'));
    if (allButton) allButton.setAttribute('aria-pressed',String(viewMode==='all'));
    if (readButton) readButton.setAttribute('aria-pressed',String(viewMode==='read'));
    const collectionHeading = document.getElementById('library-active-collection');
    if (collectionHeading) collectionHeading.textContent = activeCollection ? (S.libraryCollections.find(c=>c.id===activeCollection)?.name || 'Sammlung') : viewMode==='recent' ? 'Zuletzt gemerkt' : viewMode==='read' ? 'Gelesene Beiträge' : 'Alle Inhalte';
    const count = document.getElementById('library-count');
    if (count) count.textContent = filtered.length+' Inhalte';
    host.innerHTML = filtered.length
      ? '<div class="library-masonry">'+filtered.map(renderEntry).join('')+'</div>'
      : '<div class="library-empty"><strong>'+(all.length?'Keine passenden Inhalte':'Deine Bibliothek wächst hier.')+'</strong>'+(all.length?'Ändere deine Suche oder Filter.':'Speichere Beiträge aus Start und Entdecken oder füge Bücher, Artikel und Wissensimpulse hinzu.')+'</div>';
  }
  function libraryView() {
    ensureState();
    const count = entries().length;
    return '<div class="library-redesign">' +
      '<h2 class="library-heading">Bibliothek</h2><p class="library-intro">Alles, was du behalten möchtest – gesammelt an einem Ort.</p>' +
      '<label class="library-searchbar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg><input id="library-search-v1" type="search" placeholder="In deiner Bibliothek suchen …" aria-label="Bibliothek durchsuchen"></label>' +
      '<div class="library-controls"><button type="button" class="library-view-chip" data-library-view="all" aria-pressed="true">Alles</button><button type="button" class="library-view-chip" data-library-view="recent" aria-pressed="false">Zuletzt gemerkt</button><button type="button" class="library-view-chip" data-library-view="read" aria-pressed="false">Gelesen</button>' +
      '<select id="library-type" class="library-select" aria-label="Nach Inhaltstyp filtern"><option value="all">Alle Inhaltstypen</option><option value="feed">Feed-Beiträge</option><option value="book">Bücher</option><option value="article">Artikel</option><option value="podcast">Podcasts</option><option value="audio">Audio</option><option value="video">Videos</option><option value="impulse">Wissensimpulse</option><option value="note">Notizen</option></select>' +
      '<select id="library-topic" class="library-select" aria-label="Nach Thema filtern"><option value="">Alle Themen</option></select></div>' +
      '<div class="library-collections-head"><h3>Sammlungen</h3><button type="button" class="library-add-collection" data-library-add>＋ Sammlung erstellen</button></div>' +
      '<div class="library-collection-form" id="library-collection-form-wrap" hidden><form id="library-collection-form"><input id="library-collection-name" maxlength="60" required placeholder="Name der Sammlung" aria-label="Name der Sammlung"><button type="submit">Erstellen</button></form></div>' +
      '<div class="library-collection-strip" id="library-collection-strip"></div>' +
      '<div class="library-results-head"><h3 id="library-active-collection">Alle Inhalte</h3><span class="library-results-count" id="library-count">'+count+' Inhalte</span></div>' +
      '<div id="library-content"></div>' +
      '<details class="library-add" id="library-add"><summary>＋ Inhalt hinzufügen</summary><div class="library-add-form"><form id="kform">' +
      '<label>Art des Inhalts<select id="ktype"><option value="book">Buch</option><option value="article">Wissenschaftlicher Artikel</option><option value="podcast">Podcast</option><option value="audio">Audio-Beitrag</option><option value="video">Video</option><option value="impulse">Wissensimpuls</option><option value="note">Eigene Notiz</option></select></label>' +
      '<label>Titel<input id="ktitle" required maxlength="240" placeholder="Titel des Buchs oder Artikels"></label>' +
      '<label>Autor/in<input id="kauthor" maxlength="180" placeholder="Autorinnen und Autoren"></label>' +
      '<label>Jahr<input id="kyear" maxlength="20" placeholder="Erscheinungsjahr"></label>' +
      '<label>Quelle oder Originalseite<input id="kurl" type="url" placeholder="Podcast, Video, Artikel oder Bild-Link"></label><button type="button" data-kimport>Link erkennen und Daten übernehmen</button><p id="kimport-status" class="muted" aria-live="polite">Füge einen öffentlichen Link ein. Titel, Anbieter und Vorschaubild werden – wenn verfügbar – automatisch erkannt.</p><label>Cover-/Bild-URL (optional)<input id="kcover" type="url" placeholder="https://..."></label><label>Audio-Datei-URL (optional)<input id="kaudio" type="url" placeholder="https://..."></label><label>Video-Datei-URL (optional)<input id="kvideo" type="url" placeholder="https://..."></label>' +
      '<label>Kurze Zusammenfassung<textarea id="ksummary" rows="3" placeholder="Worum geht es?"></textarea></label>' +
      '<details class="library-optional-fields"><summary>Weitere Details (optional)</summary><div class="fields">' +
      '<label>Kernaussage<textarea id="kcentral" rows="2"></textarea></label><label>Methodik<textarea id="kmeth" rows="2"></textarea></label>' +
      '<label>Erkenntnisse<textarea id="kresults" rows="2"></textarea></label><label>Limitationen<textarea id="klimits" rows="2"></textarea></label></div></details>' +
      '<label>Meine Notizen<textarea id="knotes" rows="2"></textarea></label><button type="submit">Speichern</button></form></div></details>' +
      '</div>';
  }

  views.Gemerkt = libraryView;
  views.Wissen = libraryView;
  const originalShow = show;
  show = function(view, options={}) {
    const result = originalShow(view, options);
    if (['Sammlung','Gemerkt','Wissen'].includes(view)) {
      renderContent();
      const search = document.getElementById('library-search-v1');
      if (search) search.value = searchTerm;
    }
    return result;
  };

  document.addEventListener('input', event => {
    if (event.target.id === 'library-collection-name') event.target.setCustomValidity('');
    if (event.target.id === 'library-search-v1') {
      searchTerm = event.target.value.trim().toLocaleLowerCase();
      renderContent();
      const input = document.getElementById('library-search-v1');
      if (input) { input.focus(); input.setSelectionRange(searchTerm.length,searchTerm.length); }
    }
    const note = event.target.closest('[data-note]');
    const tag = event.target.closest('[data-tag]');
    if (note) { ensureState(); S.note[note.dataset.note] = note.value; save(); }
    if (tag) { ensureState(); S.tags[tag.dataset.tag] = tag.value; save(); }
  });

  document.addEventListener('change', event => {
    if (event.target.id === 'library-type') { activeType = event.target.value; renderContent(); }
    if (event.target.id === 'library-topic') { activeTopic = event.target.value; renderContent(); }
    const assignment = event.target.closest('[data-library-assignment]');
    if (assignment) {
      ensureState();
      const key = assignment.dataset.libraryAssignment;
      const ids = new Set(collectionFor(key));
      if (assignment.checked) ids.add(assignment.value); else ids.delete(assignment.value);
      if (ids.size) S.libraryAssignments[key] = [...ids]; else delete S.libraryAssignments[key];
      save();
      if (activeCollection) renderContent(); else renderCollections(entries());
    }
  });

  document.addEventListener('click', event => {
    const add = event.target.closest('[data-library-add]');
    if (add) {
      const wrap = document.getElementById('library-collection-form-wrap');
      if (wrap) { wrap.hidden = !wrap.hidden; if (!wrap.hidden) document.getElementById('library-collection-name')?.focus(); }
      return;
    }
    const mode = event.target.closest('[data-library-view]');
    if (mode) { viewMode = mode.dataset.libraryView; activeCollection = ''; renderContent(); return; }
    const collection = event.target.closest('[data-library-collection]');
    if (collection) { activeCollection = collection.dataset.libraryCollection; viewMode = 'all'; renderContent(); return; }
    const restore = event.target.closest('[data-library-restore]');
    if (restore) {
      const id = restore.dataset.libraryRestore;
      delete S.dismissed?.[id];
      save();
      renderContent();
      return;
    }
    const remove = event.target.closest('[data-library-remove]');
    if (remove) {
      const id = remove.dataset.libraryRemove;
      if (!confirm('Diesen Beitrag aus der Bibliothek entfernen?')) return;
      delete S.save[id];
      delete S.librarySavedAt['feed:'+id];
      delete S.libraryAssignments['feed:'+id];
      save();
      renderContent();
    }
  });

  document.addEventListener('submit', event => {
    if (event.target.id !== 'library-collection-form') return;
    event.preventDefault();
    ensureState();
    const input = document.getElementById('library-collection-name');
    const name = String(input?.value || '').trim();
    if (!name) return;
    if (S.libraryCollections.some(item=>item.name.toLocaleLowerCase()===name.toLocaleLowerCase())) {
      input.setCustomValidity('Diese Sammlung gibt es bereits.');
      input.reportValidity();
      return;
    }
    input.setCustomValidity('');
    const id = 'collection-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,7);
    S.libraryCollections.push({id,name,created:Date.now()});
    if (input) input.value = '';
    save();
    viewMode = 'all';
    activeCollection = '';
    renderContent();
    const wrap = document.getElementById('library-collection-form-wrap');
    if (wrap) wrap.hidden = true;
  });

  // Preserve actual save timestamps for new saves; legacy entries deliberately remain undated.
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-a="save"]');
    if (!button) return;
    const card = button.closest('[data-c]');
    if (!card) return;
    const id = card.dataset.c;
    queueMicrotask(() => {
      ensureState();
      if (S.save[id]) S.librarySavedAt['feed:'+id] = Date.now();
      else delete S.librarySavedAt['feed:'+id];
      save();
    });
  }, true);

  window.addEventListener('mindlessly:discover-save', event => {
    const item = event.detail?.item;
    if (!event.detail?.saved || !item?.id) return;
    queueMicrotask(() => {
      ensureState();
      const id = 'discover-' + item.id;
      if (S.knowledge.items.some(entry=>entry.id===id)) S.librarySavedAt['knowledge:'+id] = Date.now();
      save();
    });
  });

  document.addEventListener('submit', event => {
    if (event.target.id !== 'kform') return;
    const existingIds = new Set(S.knowledge?.items?.map(item=>item.id) || []);
    queueMicrotask(() => {
      ensureState();
      const added = S.knowledge.items.find(item=>!existingIds.has(item.id));
      if (added?.id && !S.librarySavedAt['knowledge:'+added.id]) S.librarySavedAt['knowledge:'+added.id] = added.created || Date.now();
      save();
    });
  }, true);

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-kdel]');
    if (!button) return;
    const id = button.dataset.kdel;
    queueMicrotask(() => {
      ensureState();
      if (!S.knowledge.items.some(item=>item.id===id)) {
        delete S.libraryAssignments['knowledge:'+id];
        delete S.librarySavedAt['knowledge:'+id];
        save();
      }
    });
  }, true);
})();
