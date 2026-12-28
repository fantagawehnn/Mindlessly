/* Mindlessly Discover — external discovery with a local-first reading cache.
   Sources: Wikimedia/Wikipedia and Open Library. No account or API key required.
   Only metadata and user-opened summaries are cached; external pages remain attributed. */
(() => {
  'use strict';
  const STORE_KEY = 'mindlessly.discover.v1';
  const DAY = 86400000;
  const topics = ['Psychologie','Wissenschaft','Sport','Geschichte','Wirtschaft','Philosophie','Gesellschaft','Gesundheit','Technologie','Kultur','Natur','Persönliche Entwicklung'];
  const topicTerms = {
    Psychologie:'Psychologie Kognition Verhalten', Wissenschaft:'Wissenschaft Forschung', Sport:'Sportwissenschaft Training',
    Geschichte:'Geschichte historische Ereignisse', Wirtschaft:'Wirtschaft Ökonomie', Philosophie:'Philosophie Ethik',
    Gesellschaft:'Gesellschaft Soziologie', Gesundheit:'Gesundheit Medizin', Technologie:'Technologie Innovation',
    Kultur:'Kultur Kunst Literatur', Natur:'Natur Ökologie', 'Persönliche Entwicklung':'Lernen Motivation'
  };
  const seedBooks = [
    {id:'seed-atomic-habits',title:'Die 1%-Methode (Atomic Habits)',author:'James Clear',year:2018,subject:'Gewohnheiten · Psychologie',description:'Ein praxisorientierter Ansatz, um Verhaltensänderungen über kleine, wiederholbare Schritte und die Gestaltung der eigenen Umgebung zu verstehen.',source:'Redaktioneller Katalogeintrag',url:'https://jamesclear.com/atomic-habits'},
    {id:'seed-thinking-fast-slow',title:'Schnelles Denken, langsames Denken',author:'Daniel Kahneman',year:2011,subject:'Psychologie · Entscheidungsfindung',description:'Eine Einführung in zwei unterschiedliche Arten des Denkens und in typische Verzerrungen menschlicher Urteile.',source:'Redaktioneller Katalogeintrag',url:'https://www.penguinrandomhouse.com/books/'},
    {id:'seed-sapiens',title:'Eine kurze Geschichte der Menschheit',author:'Yuval Noah Harari',year:2011,subject:'Geschichte · Gesellschaft',description:'Ein weit gespannter Überblick über die Entwicklung menschlicher Gesellschaften – von frühen Gemeinschaften bis zu modernen Institutionen.',source:'Redaktioneller Katalogeintrag',url:'https://www.ynharari.com/book/sapiens/'},
    {id:'seed-deep-work',title:'Konzentriert arbeiten (Deep Work)',author:'Cal Newport',year:2016,subject:'Produktivität · Konzentration',description:'Ein Plädoyer für konzentrierte Arbeit und für Rahmenbedingungen, die anspruchsvolle geistige Tätigkeiten ermöglichen.',source:'Redaktioneller Katalogeintrag',url:'https://calnewport.com/books/deep-work/'},
    {id:'seed-man-search',title:'… trotzdem Ja zum Leben sagen',author:'Viktor E. Frankl',year:1946,subject:'Psychologie · Sinn',description:'Frankls Bericht und Gedanken zur Frage, wie Menschen unter extremen Bedingungen Sinn und Orientierung finden können.',source:'Redaktioneller Katalogeintrag',url:'https://www.viktorfrankl.org/'},
    {id:'seed-thinking-systems',title:'Thinking in Systems',author:'Donella H. Meadows',year:2008,subject:'Wissenschaft · Systeme',description:'Eine verständliche Einführung in Rückkopplungen, Systemverhalten und die Frage, warum komplexe Probleme selten einfache Lösungen haben.',source:'Redaktioneller Katalogeintrag',url:'https://www.chelseagreen.com/product/thinking-in-systems/'}
  ];
  const seedImpulses = [
    {id:'imp-01',topic:'Psychologie',title:'Warum Wiederholung allein nicht genügt',body:'Beim Lernen ist es hilfreich, Informationen aktiv aus dem Gedächtnis abzurufen. Eine kurze Selbstabfrage macht Wissenslücken sichtbar und trainiert den Abruf stärker als bloßes Wiederlesen.',source:'Lernimpuls · redaktionell formuliert',detail:'Der Impuls ist eine allgemeine Lernstrategie, keine Garantie für einen bestimmten Lernerfolg.'},
    {id:'imp-02',topic:'Wissenschaft',title:'Korrelation ist nicht Kausalität',body:'Zwei Größen können gemeinsam auftreten, ohne dass die eine die andere verursacht. Eine dritte Variable oder Zufall können den Zusammenhang erklären.',source:'Wissenschaftliches Grundkonzept',detail:'Bei der Interpretation von Studien ist deshalb entscheidend, welches Forschungsdesign vorliegt.'},
    {id:'imp-03',topic:'Sport',title:'Anpassung entsteht in der Erholung',body:'Training setzt einen Reiz. Die anschließende Anpassung hängt auch davon ab, ob ausreichend Erholung und Energie zur Verfügung stehen.',source:'Sportwissenschaftliches Grundkonzept',detail:'Die passende Belastung ist individuell und hängt unter anderem von Trainingszustand und Kontext ab.'},
    {id:'imp-04',topic:'Philosophie',title:'Eine gute Frage kann mehr öffnen als eine schnelle Antwort',body:'Philosophisches Denken prüft zunächst Begriffe, Voraussetzungen und Argumente. Dadurch wird oft sichtbar, dass eine scheinbar einfache Frage mehrere Ebenen hat.',source:'Denkimpuls',detail:'Versuche, bei einer starken Behauptung zuerst zu klären, was genau damit gemeint ist.'}
  ];
  const safe = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const validUrl = value => { try { const u = new URL(value); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
  const readStore = () => { try { const x=JSON.parse(localStorage.getItem(STORE_KEY)||'{}'); return {tab:x.tab||'Magazin',interests:Array.isArray(x.interests)?x.interests:[],hidden:Array.isArray(x.hidden)?x.hidden:[],saved:Array.isArray(x.saved)?x.saved:[],articles:Array.isArray(x.articles)?x.articles:[],books:Array.isArray(x.books)?x.books:[],results:Array.isArray(x.results)?x.results:[],query:x.query||'',lastSync:x.lastSync||0}; } catch { return {tab:'Magazin',interests:[],hidden:[],saved:[],articles:[],books:[],results:[],query:'',lastSync:0}; } };
  let state = readStore(), busy = false, mountedRoot = null;
  const persist = () => { state.articles=state.articles.slice(-80); state.books=state.books.slice(-100); state.saved=state.saved.slice(-100); try { localStorage.setItem(STORE_KEY,JSON.stringify(state)); } catch(e) { status('Lokaler Speicher ist voll. Entferne ältere gespeicherte Inhalte oder exportiere sie.'); } };
  const root = () => document.getElementById('discover-root');
  const status = text => { const el=root()?.querySelector('[data-status]'); if(el) el.textContent=text; };
  const online = () => navigator.onLine;
  const category = title => {
    const t=String(title||'').toLocaleLowerCase('de');
    if(/sport|training|bewegung|athlet/.test(t))return 'Sport';
    if(/psych|gehirn|verhalten|kognition/.test(t))return 'Psychologie';
    if(/geschichte|histor|altertum/.test(t))return 'Geschichte';
    if(/gesund|medizin|körper|schlaf/.test(t))return 'Gesundheit';
    if(/wirtschaft|ökonomie|unternehmen|geld/.test(t))return 'Wirtschaft';
    if(/technik|technologie|computer|digital/.test(t))return 'Technologie';
    if(/natur|klima|ökologie|tier/.test(t))return 'Natur';
    return 'Wissenschaft';
  };
  const allArticles = () => state.articles;
  const allBooks = () => [...seedBooks,...state.books.filter(x=>!seedBooks.some(s=>s.id===x.id))];
  const isSaved = id => state.saved.includes(id);
  const saveButton = id => '<button class="md-save" type="button" data-save="'+safe(id)+'">'+(isSaved(id)?'Gespeichert':'Merken')+'</button>';
  const articleCard = a => '<article class="md-card"><div class="md-meta">'+safe(a.topic||category(a.title))+' · '+safe(a.sourceLabel||'Externe Quelle')+'</div><h3>'+safe(a.title)+'</h3><p>'+safe(a.excerpt||a.body||'Öffne den Beitrag, um mehr zu erfahren.')+'</p>'+(a.body?'<details class="md-reading" open><summary>Gespeicherte Zusammenfassung</summary><p>'+safe(a.body)+'</p></details>':'')+'<div class="md-actions">'+(a.pageid?'<button class="md-save" type="button" data-read="'+safe(a.id)+'">Zusammenfassung laden</button>':'')+(a.url?'<a href="'+safe(validUrl(a.url))+'" target="_blank" rel="noopener noreferrer">Originalquelle ↗</a>':'')+saveButton(a.id)+'</div></article>';
  const bookCard = b => '<article class="md-book"><div class="md-book-cover">'+(b.cover?'<img loading="lazy" src="'+safe(validUrl(b.cover))+'" alt="Buchcover '+safe(b.title)+'">':'<span>BOOK<br>NOTES</span>')+'</div><div class="md-book-info"><div class="md-meta">'+safe(b.subject||'Buch')+(b.year?' · '+safe(b.year):'')+'</div><h3>'+safe(b.title)+'</h3><p>'+safe(b.author||'Autor/in unbekannt')+'</p><p>'+safe(b.description||'Bibliografischer Eintrag. Eine redaktionelle Zusammenfassung ist noch nicht hinterlegt.')+'</p><div class="md-actions">'+(b.url?'<a href="'+safe(validUrl(b.url))+'" target="_blank" rel="noopener noreferrer">Buchdetails ↗</a>':'')+saveButton(b.id)+'</div></div></article>';
  const impulseCard = x => '<article class="md-impulse"><div class="md-meta">WISSENSIMPULS · '+safe(x.topic)+'</div><h3>'+safe(x.title)+'</h3><p>'+safe(x.body)+'</p><details><summary>Einordnen</summary><p>'+safe(x.detail||x.source||'')+'</p></details><div class="md-actions"><span class="md-source">'+safe(x.source||'')+'</span>'+saveButton(x.id)+'</div></article>';
  function render() {
    const host=root(); if(!host)return;
    const tabs=['Magazin','Impulse','Bücher'];
    const interestLine=topics.map(t=>'<button type="button" class="md-chip '+(state.interests.includes(t)?'active':'')+'" data-interest="'+safe(t)+'" aria-pressed="'+state.interests.includes(t)+'">'+safe(t)+'</button>').join('');
    let body='';
    if(state.tab==='Magazin') {
      const feed=allArticles().filter(a=>!state.hidden.includes(a.id));
      const picked=feed.filter(a=>!state.interests.length||state.interests.includes(a.topic));
      body='<section class="md-section"><div class="md-kicker">DEIN WISSENSMAGAZIN</div><h2>Neugierig bleiben.</h2><p class="md-sub">Externe Beiträge entdecken, Quellen prüfen und interessante Texte für später speichern.</p><div class="md-toolbar"><input type="search" data-search placeholder="Thema oder Artikel suchen" value="'+safe(state.query)+'"><button type="button" data-search-go>Suche</button></div><div class="md-section-head"><h3>Deine Themen</h3><span>Interessen anpassen</span></div><div class="md-chips">'+interestLine+'</div><div class="md-section-head"><h3>Aus deinen Themen</h3><span>'+picked.length+' lokal verfügbar</span></div><div class="md-grid">'+(picked.length?picked.slice().reverse().map(articleCard).join(''):'<div class="md-empty">Noch keine Magazinbeiträge gespeichert. Suche online nach einem Thema – die Treffer werden für offline vorgemerkt.</div>')+'</div><div class="md-section-head"><h3>Neue Beiträge finden</h3><span>Wikipedia · Wikimedia</span></div><div data-results class="md-grid">'+(state.results||[]).map(articleCard).join('')+'</div></section>';
    } else if(state.tab==='Impulse') {
      const custom=[...seedImpulses,...allArticles().slice(-8).map(a=>({id:'article-imp-'+a.id,topic:a.topic,title:a.title,body:a.excerpt||a.body||'',source:a.sourceLabel||'Externe Quelle',detail:'Der vollständige Beitrag ist über die Originalquelle erreichbar.'}))];
      const selected=custom.filter(x=>!state.interests.length||state.interests.includes(x.topic));
      body='<section class="md-section"><div class="md-kicker">KURZ GEDACHT</div><h2>Wissen für zwischendurch.</h2><p class="md-sub">Kurze Impulse zum Mitnehmen. Wenn dich etwas interessiert, kannst du tiefer einsteigen.</p><div class="md-impulse-list">'+(selected.length?selected.map(impulseCard).join(''):'<div class="md-empty">Wähle mindestens ein Thema aus oder entferne die Themenfilter.</div>')+'</div></section>';
    } else {
      body='<section class="md-section"><div class="md-kicker">DIE WELT DER BÜCHER</div><h2>Ideen, die bleiben.</h2><p class="md-sub">Ein durchsuchbarer Buchkatalog. Bibliografische Daten kommen aus Open Library; kurze Einordnungen sind redaktionell gekennzeichnet.</p><div class="md-toolbar"><input type="search" data-book-search placeholder="Buchtitel oder Autor suchen"><button type="button" data-book-go>Suchen</button></div><div class="md-section-head"><h3>Bekannte Werke</h3><span>Offline verfügbar</span></div><div class="md-book-list">'+seedBooks.map(bookCard).join('')+'</div><div class="md-section-head"><h3>Suchergebnisse</h3><span>Open Library</span></div><div data-book-results class="md-book-list">'+state.books.map(bookCard).join('')+'</div></section>';
    }
    const saved=state.saved.length;
    host.innerHTML='<div class="md-shell"><div class="md-top"><div><div class="md-kicker">MINDLESSLY / ENTDECKEN</div><h1>Entdecken</h1></div><span class="md-offline '+(online()?'':'is-offline')+'">'+(online()?'Online · Cache aktiv':'Offline · gespeicherte Inhalte')+'</span></div><nav class="md-tabs" aria-label="Entdecken">'+tabs.map(t=>'<button type="button" data-tab="'+t+'" class="'+(state.tab===t?'active':'')+'" aria-current="'+(state.tab===t?'page':'false')+'">'+t+'</button>').join('')+'<button type="button" data-tab="Gespeichert" class="'+(state.tab==='Gespeichert'?'active':'')+'">Merkliste ('+saved+')</button></nav>'+(state.tab==='Gespeichert'?'<section class="md-section"><h2>Deine Merkliste</h2><div class="md-grid">'+state.saved.map(id=>allArticles().find(a=>a.id===id)).filter(Boolean).map(articleCard).join('')+'</div><div class="md-impulse-list">'+seedImpulses.filter(x=>state.saved.includes(x.id)).map(impulseCard).join('')+'</div><div class="md-book-list">'+allBooks().filter(b=>state.saved.includes(b.id)).map(bookCard).join('')+'</div></section>':body)+'<p class="md-status" data-status role="status">'+(online()?'Quellen: Wikimedia und Open Library.':'Offline-Modus: nur lokal gespeicherte Inhalte sind verfügbar.')+'</p><p class="md-footnote">Externe Quellen werden als solche gekennzeichnet. Die App speichert Treffer und geöffnete Zusammenfassungen lokal; ein externer Originaltext ist nicht automatisch offline verfügbar.</p></div>';
  }
  async function searchArticles(query) {
    if(!online()) { status('Du bist offline. Angezeigt werden nur bereits gespeicherte Beiträge.'); return; }
    const q=query.trim(); if(!q)return;
    busy=true;status('Suche in externen Wissensquellen …');
    try {
      const url='https://de.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(q)+'&format=json&origin=*&srlimit=12';
      const response=await fetch(url,{headers:{Accept:'application/json'}});
      if(!response.ok)throw new Error('Wikipedia-Suche antwortet mit '+response.status);
      const data=await response.json();
      const results=(data.query?.search||[]).map(x=>({id:'wiki-'+x.pageid,title:x.title,excerpt:String(x.snippet||'').replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"').replace(/&#039;/g,"'"),topic:category(x.title),sourceLabel:'Wikipedia',url:'https://de.wikipedia.org/?curid='+x.pageid,pageid:x.pageid}));
      const known=new Set(state.articles.map(a=>a.id));
      state.articles.push(...results.filter(a=>!known.has(a.id)));
      state.results=results;
      state.lastSync=Date.now();persist();renderResults(results);status(results.length+' Treffer gefunden. Metadaten lokal gespeichert.');
    } catch(e) { status('Suche nicht möglich: '+e.message+'. Bereits gespeicherte Inhalte bleiben verfügbar.'); }
    finally {busy=false;}
  }
  function renderResults(results) {
    const el=root()?.querySelector('[data-results]'); if(!el)return;
    el.innerHTML=results.length?results.map(articleCard).join(''):'<div class="md-empty">Keine Treffer gefunden.</div>';
  }
  async function readArticle(id) {
    const item=state.articles.find(a=>a.id===id); if(!item)return;
    if(item.body){status('Die Zusammenfassung ist bereits lokal gespeichert.');return;}
    if(!online()){status('Offline: Für diesen Beitrag wurde noch keine Zusammenfassung gespeichert.');return;}
    status('Lade eine kurze Zusammenfassung aus Wikipedia …');
    try {
      const endpoint='https://de.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(item.title.replace(/ /g,'_'));
      const response=await fetch(endpoint,{headers:{Accept:'application/json'}});
      if(!response.ok)throw new Error('Artikelzusammenfassung nicht verfügbar');
      const data=await response.json();
      item.body=String(data.extract||'').slice(0,12000);
      item.excerpt=item.body||item.excerpt;
      item.summaryCachedAt=Date.now();
      if(data.content_urls?.desktop?.page)item.url=validUrl(data.content_urls.desktop.page)||item.url;
      persist();render();status(item.body?'Zusammenfassung gespeichert und offline verfügbar.':'Für diesen Treffer gibt es keine Zusammenfassung.');
    }catch(e){status('Zusammenfassung konnte nicht geladen werden: '+e.message);}
  }
  async function searchBooks(query) {
    if(!online()){status('Offline: der integrierte Buchbestand und bereits gespeicherte Suchtreffer bleiben verfügbar.');return;}
    const q=query.trim();if(!q)return;
    status('Suche im Open-Library-Katalog …');
    try {
      const response=await fetch('https://openlibrary.org/search.json?q='+encodeURIComponent(q)+'&limit=20&fields=key,title,author_name,first_publish_year,cover_i,subject');
      if(!response.ok)throw new Error('Open Library antwortet mit '+response.status);
      const data=await response.json();
      const results=(data.docs||[]).map(x=>({id:'ol-'+String(x.key||'').replaceAll('/','-'),title:x.title||'Ohne Titel',author:(x.author_name||[]).slice(0,3).join(', '),year:x.first_publish_year||'',subject:(x.subject||[]).slice(0,2).join(' · '),description:'Bibliografischer Katalogeintrag. Eine geprüfte inhaltliche Zusammenfassung ist noch nicht hinterlegt.',cover:x.cover_i?'https://covers.openlibrary.org/b/id/'+x.cover_i+'-M-M.jpg':'',url:x.key?'https://openlibrary.org'+x.key:'',source:'Open Library'}));
      const known=new Set(state.books.map(b=>b.id));state.books.push(...results.filter(b=>!known.has(b.id)));
      persist();renderBookResults(results);status(results.length+' Bücher gefunden. Metadaten lokal gespeichert.');
    }catch(e){status('Buchsuche nicht möglich: '+e.message+'. Bereits gespeicherte Bücher bleiben verfügbar.');}
  }
  function renderBookResults(results) { const el=root()?.querySelector('[data-book-results]');if(el)el.innerHTML=results.length?results.map(bookCard).join(''):'<div class="md-empty">Keine passenden Bücher gefunden.</div>'; }
  function handleClick(e) {
    const b=e.target.closest('button');if(!b||!root()?.contains(b))return;
    if(b.dataset.tab){state.tab=b.dataset.tab;persist();render();return;}
    if(b.dataset.interest){const t=b.dataset.interest;state.interests=state.interests.includes(t)?state.interests.filter(x=>x!==t):[...state.interests,t];persist();render();return;}
    if(b.dataset.read){readArticle(b.dataset.read);return;}
    if(b.dataset.save){const id=b.dataset.save;state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist();render();return;}
    if(b.hasAttribute('data-search-go')){const q=root().querySelector('[data-search]')?.value||'';state.query=q;persist();searchArticles(q);return;}
    if(b.hasAttribute('data-book-go')){searchBooks(root().querySelector('[data-book-search]')?.value||'');return;}
  }
  function handleKey(e){if(e.key!=='Enter')return;if(e.target.matches('[data-search]')){state.query=e.target.value;persist();searchArticles(e.target.value);}if(e.target.matches('[data-book-search]'))searchBooks(e.target.value);}
  function mount() { const el=root(); if(!el||el===mountedRoot)return; mountedRoot=el; render(); }
  document.addEventListener('click',handleClick);
  document.addEventListener('keydown',handleKey);
  window.addEventListener('online',()=>{if(root())render();});
  window.addEventListener('offline',()=>{if(root())render();});
  const observer=new MutationObserver(()=>{if(root())mount();else mountedRoot=null;});
  observer.observe(document.getElementById('m')||document.body,{childList:true,subtree:true});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();