/* Mindlessly Discover — external discovery with a local-first reading cache.
   Sources: Wikimedia/Wikipedia and Open Library. No account or API key required.
   Only metadata and user-opened summaries are cached; external pages remain attributed. */
(() => {
  'use strict';
  const STORE_KEY = 'mindlessly.discover.v1';
  const DAY = 86400000;
  const topics = ['Psychologie','Wissenschaft','Sport','Geschichte','Wirtschaft','Philosophie','Gesellschaft','Gesundheit','Technologie','Kultur','Natur','Persönliche Entwicklung','Sprachen'];
  const topicTerms = {
    Psychologie:'Psychologie Kognition Verhalten', Wissenschaft:'Wissenschaft Forschung', Sport:'Sportwissenschaft Training',
    Geschichte:'Geschichte historische Ereignisse', Wirtschaft:'Wirtschaft Ökonomie', Philosophie:'Philosophie Ethik',
    Gesellschaft:'Gesellschaft Soziologie', Gesundheit:'Gesundheit Medizin', Technologie:'Technologie Innovation',
    Kultur:'Kultur Kunst Literatur', Natur:'Natur Ökologie', 'Persönliche Entwicklung':'Lernen Motivation', Sprachen:'Tschechisch Sprache Grammatik Wortschatz Sprachlernen'
  };
  const seedBooks = [
    {id:'seed-atomic-habits',title:'Die 1%-Methode',author:'James Clear',year:2018,subject:'Psychologie · Gewohnheiten',description:'Ein praxisorientierter Ansatz für kleine, wiederholbare Verhaltensänderungen.',summary:'James Clear beschreibt Gewohnheiten als wiederkehrende Verhaltensmuster, die durch Auslöser, Verlangen, Reaktion und Belohnung geprägt werden. Statt ausschließlich auf große Ziele zu setzen, empfiehlt er, die Umgebung so zu gestalten, dass gewünschte Handlungen leichter und unerwünschte schwerer werden. Kleine Veränderungen können sich über längere Zeit summieren; entscheidend sind Wiederholung und ein praktikables System.',keyIdeas:['Umgebung und Auslöser beeinflussen Verhalten.','Kleine, wiederholbare Schritte erleichtern Kontinuität.','Identität und Selbstbild können durch wiederholtes Handeln geprägt werden.'],url:'https://jamesclear.com/atomic-habits'},
    {id:'seed-thinking-fast-slow',title:'Schnelles Denken, langsames Denken',author:'Daniel Kahneman',year:2011,subject:'Psychologie · Entscheidungen',description:'Wie intuitive und reflektierte Denkprozesse Urteile und Entscheidungen prägen.',summary:'Daniel Kahneman beschreibt zwei Modi des Denkens: ein schnelles, intuitives und weitgehend automatisches sowie ein langsameres, stärker aufmerksames und anstrengendes Denken. Beide sind nützlich, können aber auch systematische Fehler hervorbringen. Das Buch erläutert kognitive Verzerrungen und zeigt, weshalb Menschen ihre Urteile oft für verlässlicher halten, als sie tatsächlich sind. Die Unterscheidung ist ein Erklärungsmodell und keine wörtliche Einteilung des Gehirns in zwei getrennte Systeme.',keyIdeas:['Intuition ist effizient, aber anfällig für systematische Verzerrungen.','Kontext und Formulierung beeinflussen Urteile.','Bewusstes Nachprüfen kann manche Denkfehler reduzieren.']},
    {id:'seed-sapiens',title:'Eine kurze Geschichte der Menschheit',author:'Yuval Noah Harari',year:2011,subject:'Geschichte · Gesellschaft',description:'Ein weit gespannter Überblick über die Entwicklung menschlicher Gesellschaften.',summary:'Harari entwirft einen Überblick über die Entwicklung des Homo sapiens. Er behandelt kognitive und landwirtschaftliche Umbrüche, die Entstehung großer sozialer Ordnungen sowie die Rolle von Geld, Religion und politischen Institutionen. Die zugespitzten Thesen sind als interpretierende Gesamterzählung zu lesen und sollten mit historischer Fachliteratur abgeglichen werden.',keyIdeas:['Gemeinsame Vorstellungen können große Kooperation ermöglichen.','Landwirtschaft und Sesshaftigkeit veränderten soziale Strukturen tiefgreifend.','Historische Gesamterzählungen vereinfachen komplexe Forschungslagen.'],url:'https://www.ynharari.com/book/sapiens/'},
    {id:'seed-deep-work',title:'Konzentriert arbeiten',author:'Cal Newport',year:2016,subject:'Produktivität · Konzentration',description:'Ein Plädoyer für konzentrierte Arbeit und gegen ständige Ablenkung.',summary:'Cal Newport unterscheidet konzentrierte, anspruchsvolle Arbeit von Tätigkeiten, die häufig unterbrochen werden und wenig kognitive Tiefe verlangen. Er argumentiert, dass die Fähigkeit zu längerer Konzentration trainierbar und in einer ablenkungsreichen Umgebung besonders wertvoll ist. Das Buch stellt Strategien vor, um Zeitblöcke zu schützen, Ablenkungen zu reduzieren und digitale Werkzeuge bewusster einzusetzen.',keyIdeas:['Konzentration ist eine Fähigkeit, die durch Übung gestärkt werden kann.','Ablenkungen und häufige Aufgabenwechsel haben Kosten.','Zeit und Aufmerksamkeit sollten bewusst gestaltet werden.'],url:'https://calnewport.com/books/deep-work/'},
    {id:'seed-man-search',title:'… trotzdem Ja zum Leben sagen',author:'Viktor E. Frankl',year:1946,subject:'Psychologie · Sinn',description:'Ein Erfahrungsbericht und eine Auseinandersetzung mit Sinn und innerer Haltung.',summary:'Viktor Frankl verbindet seine Erfahrungen aus den Konzentrationslagern mit seiner psychotherapeutischen Perspektive. Im Zentrum steht die Frage, wie Menschen selbst unter extremen Bedingungen Sinn finden können. Frankl beschreibt Sinn nicht als allgemeingültige Formel, sondern als etwas, das sich in konkreten Situationen, Beziehungen, Aufgaben und der eigenen Haltung zeigen kann. Das Buch ist zugleich ein historisches Zeugnis und ein grundlegender Text der Logotherapie. Es sollte als persönliche Deutung und nicht als einfache Anleitung verstanden werden, Leid zu bewältigen.',keyIdeas:['Sinn kann in Aufgaben, Beziehungen und der eigenen Haltung liegen.','Menschen können nicht jede Situation wählen, aber manchmal ihre Haltung dazu.','Frankls persönliche Erfahrungen prägen die Perspektive des Buches.'],url:'https://www.viktorfrankl.org/'},
    {id:'seed-thinking-systems',title:'Thinking in Systems',author:'Donella H. Meadows',year:2008,subject:'Wissenschaft · Systeme',description:'Eine Einführung in Rückkopplungen, Systemverhalten und komplexe Zusammenhänge.',summary:'Donella Meadows erklärt, wie Systeme aus Elementen, Verbindungen und einer Funktion oder Zielsetzung bestehen. Besonders wichtig sind Rückkopplungsschleifen: Sie können Entwicklungen verstärken oder stabilisieren. Verzögerungen, Informationsflüsse und Systemgrenzen beeinflussen, wie sich ein System verhält. Das Buch zeigt, warum gut gemeinte Einzelmaßnahmen unerwartete Nebenwirkungen haben können und weshalb es oft wirksamer ist, Strukturen und Informationsflüsse zu verändern als nur Symptome zu behandeln.',keyIdeas:['Ein System ist mehr als die Summe seiner Einzelteile.','Rückkopplungen können Veränderungen verstärken oder ausgleichen.','Verzögerungen erschweren die Einschätzung von Ursache und Wirkung.','Hebelpunkte ermöglichen Veränderungen an grundlegenden Strukturen.'],url:'https://www.chelseagreen.com/product/thinking-in-systems/'},
    {id:'seed-1984',title:'1984',author:'George Orwell',year:1949,subject:'Literatur · Gesellschaft',description:'Dystopischer Roman über Überwachung, Sprache und politische Macht.',summary:'George Orwells Roman schildert eine Gesellschaft, in der eine totalitäre Partei das öffentliche und private Leben kontrolliert. Überwachung, Propaganda und die gezielte Veränderung von Sprache dienen dazu, unabhängiges Denken zu begrenzen. Im Mittelpunkt steht Winston Smith, der beginnt, die offizielle Wirklichkeit infrage zu stellen. Der Roman regt dazu an, über den Zusammenhang von Macht, Information, Erinnerung und individueller Freiheit nachzudenken.',keyIdeas:['Wer Informationen kontrolliert, kann die Deutung von Wirklichkeit beeinflussen.','Sprache prägt, welche Gedanken formulierbar erscheinen.','Überwachung verändert Verhalten auch dann, wenn sie nicht ständig sichtbar ist.']},
    {id:'seed-psychology-money',title:'The Psychology of Money',author:'Morgan Housel',year:2020,subject:'Wirtschaft · Psychologie',description:'Geschichten über Verhalten, Risiko und Entscheidungen im Umgang mit Geld.',summary:'Morgan Housel betrachtet finanzielle Entscheidungen vor allem als Verhaltensfragen. Wissen über Märkte allein erklärt nicht, warum Menschen sparen, investieren oder Risiken eingehen. Persönliche Erfahrungen, Erwartungen, Zeit und Zufall beeinflussen Entscheidungen. Das Buch betont die Bedeutung eines langen Zeithorizonts, ausreichender Sicherheitsreserven und der Fähigkeit, eigene Ziele von fremden Maßstäben zu unterscheiden.',keyIdeas:['Finanzielle Entscheidungen sind stark von persönlichen Erfahrungen geprägt.','Zeit und Durchhaltevermögen können wichtiger sein als perfekte Prognosen.','Ein Sicherheitsabstand schützt vor unerwarteten Entwicklungen.']},
    {id:'seed-educated',title:'Educated – Eine wahre Geschichte',author:'Tara Westover',year:2018,subject:'Biografie · Bildung',description:'Memoir über Bildung, Selbstbestimmung und die Auseinandersetzung mit der eigenen Herkunft.',summary:'Tara Westover erzählt von ihrer Kindheit in einer abgeschieden lebenden Familie und ihrem späteren Weg in formale Bildung. Das Buch zeigt Bildung als Zugang zu neuen Perspektiven, aber auch als Prozess, der Beziehungen und das eigene Selbstbild verändern kann. Es behandelt Erinnerung, Loyalität, Gewalt und die schwierige Frage, wie Menschen ihre Herkunft einordnen, ohne sie einfach auslöschen zu können.',keyIdeas:['Bildung kann neue Handlungsmöglichkeiten eröffnen.','Neue Perspektiven können familiäre Bindungen herausfordern.','Erinnerung und Identität sind oft komplex und umkämpft.']},
    {id:'seed-flow',title:'Flow – Das Geheimnis des Glücks',author:'Mihály Csíkszentmihályi',year:1990,subject:'Psychologie · Motivation',description:'Psychologische Betrachtung des vertieften Aufgehens in einer Tätigkeit.',summary:'Csíkszentmihályi untersucht Zustände intensiver Konzentration, in denen Menschen ganz in einer Tätigkeit aufgehen. Flow wird wahrscheinlicher, wenn Anforderungen und Fähigkeiten in einem passenden Verhältnis stehen, Ziele klar sind und Rückmeldungen unmittelbar erfolgen. Das Buch verbindet Forschung mit Beispielen aus Arbeit, Sport, Kunst und Alltag und fragt, wie Tätigkeiten als sinnvoll und erfüllend erlebt werden können.',keyIdeas:['Ein ausgewogenes Verhältnis von Herausforderung und Fähigkeit ist zentral.','Klare Ziele und unmittelbare Rückmeldung unterstützen Konzentration.','Flow ist ein Erlebenszustand, kein garantiert erreichbares Produktivitätswerkzeug.']},
    {id:'seed-mindset',title:'Selbstbild – Wie unser Denken Erfolge oder Niederlagen bewirkt',author:'Carol S. Dweck',year:2006,subject:'Psychologie · Entwicklung',description:'Wie Überzeugungen über Fähigkeiten den Umgang mit Herausforderungen beeinflussen.',summary:'Carol Dweck unterscheidet zwischen Überzeugungen, nach denen Fähigkeiten weitgehend feststehen, und solchen, nach denen sie durch Lernen und Anstrengung entwickelt werden können. Diese Denkweisen beeinflussen, wie Menschen Herausforderungen, Rückschläge und Feedback interpretieren. Das Buch plädiert nicht dafür, Anstrengung allein zu idealisieren, sondern Lernprozesse, Strategien und hilfreiche Rückmeldungen ernst zu nehmen.',keyIdeas:['Überzeugungen über Fähigkeiten beeinflussen den Umgang mit Fehlern.','Feedback und Strategien sind wichtiger als pauschales Lob für Anstrengung.','Entwicklung erfordert passende Lernbedingungen und Unterstützung.']},
    {id:'seed-nudge',title:'Nudge – Wie man kluge Entscheidungen anstößt',author:'Richard H. Thaler & Cass R. Sunstein',year:2008,subject:'Wirtschaft · Verhaltensökonomie',description:'Wie Entscheidungsumgebungen menschliches Verhalten beeinflussen.',summary:'Thaler und Sunstein zeigen, dass Entscheidungen nicht in einem neutralen Raum getroffen werden. Reihenfolge, Voreinstellungen und Darstellung von Optionen können beeinflussen, was Menschen wählen. Ein Nudge verändert die Entscheidungsarchitektur, ohne Optionen grundsätzlich zu verbieten. Das Buch wirft zugleich normative Fragen auf: Wer gestaltet solche Umgebungen, mit welchem Ziel und wie transparent?',keyIdeas:['Die Gestaltung einer Auswahl beeinflusst Entscheidungen.','Voreinstellungen können besonders wirksam sein.','Ein Nudge sollte transparent und mit Blick auf Autonomie beurteilt werden.']},
    {id:'seed-silent-spring',title:'Der stumme Frühling',author:'Rachel Carson',year:1962,subject:'Natur · Umwelt',description:'Einflussreiches Sachbuch über Pestizide und ökologische Zusammenhänge.',summary:'Rachel Carson beschreibt, wie der breite Einsatz chemischer Pestizide ökologische Kreisläufe beeinträchtigen kann. Sie verbindet wissenschaftliche Beobachtungen mit einer verständlichen Darstellung möglicher Folgen für Tiere, Pflanzen und Menschen. Das Buch wurde zu einem wichtigen Bezugspunkt der modernen Umweltbewegung und regt dazu an, technische Eingriffe anhand ihrer langfristigen und systemischen Folgen zu bewerten.',keyIdeas:['Ökologische Systeme reagieren auf Eingriffe über mehrere Wirkungsketten.','Kurzfristiger Nutzen muss gegen langfristige Nebenwirkungen abgewogen werden.','Wissenschaftliche Kommunikation kann öffentliche Debatten verändern.']},
    {id:'seed-principles',title:'Principles',author:'Ray Dalio',year:2017,subject:'Wirtschaft · Entscheidungen',description:'Persönliche Regeln und Entscheidungsmodelle für Arbeit und Organisationen.',summary:'Ray Dalio beschreibt Prinzipien als explizite Regeln, die helfen sollen, Entscheidungen wiederholbar und nachvollziehbar zu treffen. Er behandelt Fehleranalyse, offene Rückmeldung, Teamarbeit und systematische Entscheidungsprozesse. Seine Vorschläge spiegeln die Erfahrungen und den Führungsansatz des Autors wider; sie sind nicht als universell gültige Organisationsformeln zu verstehen.',keyIdeas:['Fehler können als Material für Verbesserungen ausgewertet werden.','Klare Prinzipien machen Entscheidungen überprüfbarer.','Organisationsmodelle müssen zum jeweiligen Kontext passen.']}
  ];
  const seedImpulses = [
    {id:'imp-01',topic:'Psychologie',title:'Warum Wiederholung allein nicht genügt',body:'Beim Lernen ist es hilfreich, Informationen aktiv aus dem Gedächtnis abzurufen. Eine kurze Selbstabfrage macht Wissenslücken sichtbar und trainiert den Abruf stärker als bloßes Wiederlesen.',source:'Lernimpuls · redaktionell formuliert',detail:'Der Impuls ist eine allgemeine Lernstrategie, keine Garantie für einen bestimmten Lernerfolg.'},
    {id:'imp-02',topic:'Wissenschaft',title:'Korrelation ist nicht Kausalität',body:'Zwei Größen können gemeinsam auftreten, ohne dass die eine die andere verursacht. Eine dritte Variable oder Zufall können den Zusammenhang erklären.',source:'Wissenschaftliches Grundkonzept',detail:'Bei der Interpretation von Studien ist deshalb entscheidend, welches Forschungsdesign vorliegt.'},
    {id:'imp-03',topic:'Sport',title:'Anpassung entsteht in der Erholung',body:'Training setzt einen Reiz. Die anschließende Anpassung hängt auch davon ab, ob ausreichend Erholung und Energie zur Verfügung stehen.',source:'Sportwissenschaftliches Grundkonzept',detail:'Die passende Belastung ist individuell und hängt unter anderem von Trainingszustand und Kontext ab.'},
    {id:'imp-04',topic:'Philosophie',title:'Eine gute Frage kann mehr öffnen als eine schnelle Antwort',body:'Philosophisches Denken prüft zunächst Begriffe, Voraussetzungen und Argumente. Dadurch wird oft sichtbar, dass eine scheinbar einfache Frage mehrere Ebenen hat.',source:'Denkimpuls',detail:'Versuche, bei einer starken Behauptung zuerst zu klären, was genau damit gemeint ist.'},
    {id:'imp-czech-recall',topic:'Sprachen',title:'Ein Wort aktiv abrufen',body:'Decke die Übersetzung ab und versuche, ein tschechisches Wort aus dem Gedächtnis zu nennen. Erst danach kontrollierst du die Lösung.',source:'Sprachlernimpuls',detail:'Aktiver Abruf macht sichtbar, welche Wörter bereits verfügbar sind und welche du noch wiederholen solltest.'}
  ];
  const safe = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const validUrl = value => { try { const u = new URL(value); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
  const readStore = () => { try { const x=JSON.parse(localStorage.getItem(STORE_KEY)||'{}'); return {tab:x.tab||'Magazin',interests:Array.isArray(x.interests)?x.interests:[],hidden:Array.isArray(x.hidden)?x.hidden:[],saved:Array.isArray(x.saved)?x.saved:[],articles:Array.isArray(x.articles)?x.articles:[],research:Array.isArray(x.research)?x.research:[],books:Array.isArray(x.books)?x.books:[],results:Array.isArray(x.results)?x.results:[],sort:x.sort||'newest',query:x.query||'',lastSync:x.lastSync||0}; } catch { return {tab:'Magazin',interests:[],hidden:[],saved:[],articles:[],research:[],books:[],results:[],sort:'newest',query:'',lastSync:0}; } };
  let state = readStore(), busy = false, mountedRoot = null;
  const persist = () => { state.articles=state.articles.slice(-80); state.books=state.books.slice(-100); state.saved=state.saved.slice(-100); try { localStorage.setItem(STORE_KEY,JSON.stringify(state)); } catch(e) { status('Lokaler Speicher ist voll. Entferne ältere gespeicherte Inhalte oder exportiere sie.'); } };
  const root = () => document.getElementById('discover-root');
  const status = text => { const el=root()?.querySelector('[data-status]'); if(el) el.textContent=text; };
  const online = () => navigator.onLine;
  const category = title => {
    const t=String(title||'').toLocaleLowerCase('de');
    if(/tschech|tschechien|czech|sprache|grammatik|wortschatz|sprachlern/.test(t))return 'Sprachen';
    if(/sport|training|bewegung|athlet/.test(t))return 'Sport';
    if(/psych|gehirn|verhalten|kognition/.test(t))return 'Psychologie';
    if(/geschichte|histor|altertum/.test(t))return 'Geschichte';
    if(/gesund|medizin|körper|schlaf/.test(t))return 'Gesundheit';
    if(/wirtschaft|ökonomie|unternehmen|geld/.test(t))return 'Wirtschaft';
    if(/technik|technologie|computer|digital/.test(t))return 'Technologie';
    if(/natur|klima|ökologie|tier/.test(t))return 'Natur';
    return 'Wissenschaft';
  };
  const allArticles = () => [...state.articles,...state.research];
  const allBooks = () => [...seedBooks,...state.books.filter(x=>!seedBooks.some(s=>s.id===x.id))];
  const isSaved = id => state.saved.includes(id);
  const saveButton = id => '<button class="md-save" type="button" data-save="'+safe(id)+'">'+(isSaved(id)?'Gespeichert':'Merken')+'</button>';
  const readingMinutes = a => Math.max(1,Math.ceil(String(a.body||a.excerpt||'').trim().split(/\s+/).filter(Boolean).length/220));
  const articleCard = a => '<article class="md-card"><div class="md-meta">'+safe(a.topic||category(a.title))+' · '+safe(a.sourceLabel||'Externe Quelle')+' · '+readingMinutes(a)+' Min. Lesezeit</div><h3>'+safe(a.title)+'</h3><p>'+safe(a.excerpt||a.body||'Öffne den Beitrag, um mehr zu erfahren.')+'</p>'+(a.body?'<details class="md-reading" open><summary>Gespeicherte Zusammenfassung</summary><p>'+safe(a.body)+'</p></details>':'')+'<div class="md-actions">'+(a.pageid?'<button class="md-save" type="button" data-read="'+safe(a.id)+'">Zusammenfassung laden</button>':'')+(a.url?'<a href="'+safe(validUrl(a.url))+'" target="_blank" rel="noopener noreferrer">Originalquelle ↗</a>':'')+saveButton(a.id)+'</div></article>';
  const bookCard = b => '<article class="md-book"><div class="md-book-cover">'+(b.cover?'<img loading="lazy" src="'+safe(validUrl(b.cover))+'" alt="Buchcover '+safe(b.title)+'">':'<span>BOOK<br>NOTES</span>')+'</div><div class="md-book-info"><div class="md-meta">'+safe(b.subject||'Buch')+(b.year?' · '+safe(b.year):'')+'</div><h3>'+safe(b.title)+'</h3><p>'+safe(b.author||'Autor/in unbekannt')+'</p><p>'+safe(b.description||'Bibliografischer Eintrag. Eine redaktionelle Zusammenfassung ist noch nicht hinterlegt.')+'</p>'+(b.summary?'<details class="md-book-summary"><summary>Wissenswerte Zusammenfassung lesen</summary><div><p>'+safe(b.summary)+'</p>'+(b.keyIdeas?.length?'<strong>Wichtige Gedanken</strong><ul>'+b.keyIdeas.map(x=>'<li>'+safe(x)+'</li>').join('')+'</ul>':'')+'</div></details>':'')+'<div class="md-actions">'+(b.url?'<a href="'+safe(validUrl(b.url))+'" target="_blank" rel="noopener noreferrer">Buchdetails ↗</a>':'')+saveButton(b.id)+'</div></div></article>';
  const impulseCard = x => '<article class="md-impulse"><div class="md-meta">WISSENSIMPULS · '+safe(x.topic)+'</div><h3>'+safe(x.title)+'</h3><p>'+safe(x.body)+'</p><details><summary>Einordnen</summary><p>'+safe(x.detail||x.source||'')+'</p></details><div class="md-actions"><span class="md-source">'+safe(x.source||'')+'</span>'+saveButton(x.id)+'</div></article>';
  function render() {
    const host=root(); if(!host)return;
    const tabs=['Magazin','Impulse','Bücher'];
    const interestLine=topics.map(t=>'<button type="button" class="md-chip '+(state.interests.includes(t)?'active':'')+'" data-interest="'+safe(t)+'" aria-pressed="'+state.interests.includes(t)+'">'+safe(t)+'</button>').join('');
    let body='';
    if(state.tab==='Magazin') {
      const feed=allArticles().filter(a=>!state.hidden.includes(a.id));
      const picked=feed.filter(a=>(!state.interests.length||state.interests.includes(a.topic))&&!(state.results||[]).some(r=>r.id===a.id)).sort((a,b)=>state.sort==='title'?String(a.title).localeCompare(String(b.title),'de'):(b.addedAt||0)-(a.addedAt||0));
      body='<section class="md-section"><div class="md-kicker">DEIN WISSENSMAGAZIN</div><h2>Neugierig bleiben.</h2><p class="md-sub">Externe Beiträge entdecken, Quellen prüfen und interessante Texte für später speichern.</p><div class="md-toolbar"><input type="search" data-search placeholder="Thema oder Artikel suchen" value="'+safe(state.query)+'"><button type="button" data-search-go>Suche</button><button type="button" data-research-go>Studien suchen</button></div><div class="md-section-head"><h3>Deine Themen</h3><span>Interessen anpassen</span></div><div class="md-chips">'+interestLine+'</div><div class="md-sort"><span>Sortieren</span><button type="button" data-sort="newest" class="'+(state.sort==='newest'?'active':'')+'">Neueste</button><button type="button" data-sort="title" class="'+(state.sort==='title'?'active':'')+'">A–Z</button></div><div class="md-section-head"><h3>Aus deinen Themen</h3><span>'+picked.length+' lokal verfügbar</span></div><div class="md-grid">'+(picked.length?picked.map(articleCard).join(''):'<div class="md-empty">Noch keine Magazinbeiträge gespeichert. Suche online nach einem Thema – die Treffer werden für offline vorgemerkt.</div>')+'</div><div class="md-section-head"><h3>Neu für dich · neue Beiträge finden</h3><span>Wikipedia · Crossref-Forschungsmetadaten</span></div><p class="md-sub">Lass passende Beiträge zu deinen ausgewählten Interessen automatisch zusammenstellen.</p><button type="button" data-personal-feed>Beiträge für meine Themen finden</button><div data-results class="md-grid">'+(state.results||[]).map(articleCard).join('')+'</div></section>';
    } else if(state.tab==='Impulse') {
      const custom=[...seedImpulses,...allArticles().slice(-8).map(a=>({id:'article-imp-'+a.id,topic:a.topic,title:a.title,body:a.excerpt||a.body||'',source:a.sourceLabel||'Externe Quelle',detail:'Der vollständige Beitrag ist über die Originalquelle erreichbar.'}))];
      const selected=custom.filter(x=>!state.interests.length||state.interests.includes(x.topic));
      body='<section class="md-section"><div class="md-kicker">KURZ GEDACHT</div><h2>Wissen für zwischendurch.</h2><p class="md-sub">Kurze Impulse zum Mitnehmen. Wenn dich etwas interessiert, kannst du tiefer einsteigen.</p><div class="md-impulse-list">'+(selected.length?selected.map(impulseCard).join(''):'<div class="md-empty">Wähle mindestens ein Thema aus oder entferne die Themenfilter.</div>')+'</div></section>';
    } else {
      body='<section class="md-section"><div class="md-kicker">DIE WELT DER BÜCHER</div><h2>Ideen, die bleiben.</h2><p class="md-sub">Ein durchsuchbarer Buchkatalog. Bibliografische Daten kommen aus Open Library; kurze Einordnungen sind redaktionell gekennzeichnet.</p><div class="md-toolbar"><input type="search" data-book-search placeholder="Buchtitel oder Autor suchen"><button type="button" data-book-go>Suchen</button></div><div class="md-section-head"><h3>Bekannte Werke</h3><span>Offline verfügbar</span></div><div class="md-book-list">'+seedBooks.map(bookCard).join('')+'</div><div class="md-section-head"><h3>Suchergebnisse</h3><span>Open Library</span></div><div data-book-results class="md-book-list">'+state.books.map(bookCard).join('')+'</div></section>';
    }
    const saved=state.saved.length;
    host.innerHTML='<div class="md-shell"><div class="md-top"><div><div class="md-kicker">MINDLESSLY / ENTDECKEN</div><h1>Entdecken</h1></div><span class="md-offline '+(online()?'':'is-offline')+'">'+(online()?'Online · Cache aktiv':'Offline · gespeicherte Inhalte')+'</span></div><nav class="md-tabs" aria-label="Entdecken">'+tabs.map(t=>'<button type="button" data-tab="'+t+'" class="'+(state.tab===t?'active':'')+'" aria-current="'+(state.tab===t?'page':'false')+'">'+t+'</button>').join('')+'<button type="button" data-tab="Gespeichert" class="'+(state.tab==='Gespeichert'?'active':'')+'">Merkliste ('+saved+')</button></nav>'+(state.tab==='Gespeichert'?'<section class="md-section"><h2>Deine Merkliste</h2><div class="md-grid">'+state.saved.map(id=>allArticles().find(a=>a.id===id)).filter(Boolean).map(articleCard).join('')+'</div><div class="md-impulse-list">'+seedImpulses.filter(x=>state.saved.includes(x.id)).map(impulseCard).join('')+'</div><div class="md-book-list">'+allBooks().filter(b=>state.saved.includes(b.id)).map(bookCard).join('')+'</div></section>':body)+'<p class="md-status" data-status role="status">'+(online()?'Quellen: Wikimedia, Crossref und Open Library.':'Offline-Modus: nur lokal gespeicherte Inhalte sind verfügbar.')+'</p><p class="md-footnote">Externe Quellen werden als solche gekennzeichnet. Die App speichert Treffer und geöffnete Zusammenfassungen lokal; ein externer Originaltext ist nicht automatisch offline verfügbar.</p></div>';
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
      const results=(data.query?.search||[]).map(x=>({id:'wiki-'+x.pageid,addedAt:Date.now(),title:x.title,excerpt:String(x.snippet||'').replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"').replace(/&#039;/g,"'"),topic:category(x.title),sourceLabel:'Wikipedia',url:'https://de.wikipedia.org/?curid='+x.pageid,pageid:x.pageid}));
      const known=new Set(state.articles.map(a=>a.id));
      state.articles.push(...results.filter(a=>!known.has(a.id)));
      state.results=results;
      state.lastSync=Date.now();persist();renderResults(results);status(results.length+' Treffer gefunden. Metadaten lokal gespeichert.');
    } catch(e) { status('Suche nicht möglich: '+e.message+'. Bereits gespeicherte Inhalte bleiben verfügbar.'); }
    finally {busy=false;}
  }
  async function loadPersonalFeed() {
    if(!online()){status('Offline: Deine gespeicherten Beiträge bleiben verfügbar.');return;}
    const selected=state.interests.slice(0,4);
    if(!selected.length){status('Wähle zuerst mindestens ein Interessengebiet aus.');return;}
    status('Stelle neue Beiträge zu deinen Themen zusammen …');
    try {
      const batches=await Promise.all(selected.map(async topic=>{
        const term=topicTerms[topic]||topic;
        const wikiUrl='https://de.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(term)+'&format=json&origin=*&srlimit=4';
        const crossrefUrl='https://api.crossref.org/works?query='+encodeURIComponent(term)+'&rows=4&select=DOI,title,author,published,container-title,URL';
        const [wikiResponse,crossrefResponse]=await Promise.all([
          fetch(wikiUrl,{headers:{Accept:'application/json'}}),
          fetch(crossrefUrl,{headers:{Accept:'application/json'}})
        ]);
        if(!wikiResponse.ok||!crossrefResponse.ok)throw new Error('Mindestens eine Quelle ist vorübergehend nicht erreichbar.');
        const [wikiData,crossrefData]=await Promise.all([wikiResponse.json(),crossrefResponse.json()]);
        const wiki=(wikiData.query?.search||[]).map(x=>({id:'wiki-'+x.pageid,addedAt:Date.now(),title:x.title,excerpt:String(x.snippet||'').replace(/<[^>]*>/g,' ').replace(/&quot;/g,'"').replace(/&#039;/g,"'"),topic,sourceLabel:'Wikipedia',url:'https://de.wikipedia.org/?curid='+x.pageid,pageid:x.pageid}));
        const papers=(crossrefData.message?.items||[]).map(x=>{
          const title=Array.isArray(x.title)?x.title[0]:'';
          const authors=(x.author||[]).slice(0,3).map(a=>[a.given,a.family].filter(Boolean).join(' ')).filter(Boolean).join(', ');
          const dateParts=x.published?.['date-parts']?.[0]||[];
          const journal=Array.isArray(x['container-title'])?x['container-title'][0]:'';
          const doi=String(x.DOI||'').trim();
          return {id:'crossref-'+(doi||title).toLowerCase().replace(/[^a-z0-9]+/g,'-'),addedAt:Date.now(),title,excerpt:[authors,journal,dateParts[0]||''].filter(Boolean).join(' · ')||'Wissenschaftliche Veröffentlichung',topic,sourceLabel:'Forschung · Crossref',url:doi?'https://doi.org/'+encodeURIComponent(doi):validUrl(x.URL),doi};
        }).filter(x=>x.title);
        return [...wiki,...papers];
      }));
      const results=batches.flat();
      const known=new Set([...state.articles,...state.research].map(a=>a.id));
      for(const item of results){if(known.has(item.id))continue;(item.sourceLabel==='Forschung · Crossref'?state.research:state.articles).push(item);known.add(item.id);}
      state.articles=state.articles.slice(-80);state.research=state.research.slice(-80);
      state.results=results;state.lastSync=Date.now();persist();renderResults(results);
      status(results.length+' passende Beiträge aus '+selected.length+' Themenbereichen gefunden und lokal gespeichert.');
    }catch(e){status('Der Themen-Feed konnte nicht vollständig geladen werden: '+e.message+'. Bereits gespeicherte Inhalte bleiben erhalten.');}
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
      const visibleResult=(state.results||[]).find(a=>a.id===id);if(visibleResult&&visibleResult!==item)Object.assign(visibleResult,item);
      item.summaryCachedAt=Date.now();
      if(data.content_urls?.desktop?.page)item.url=validUrl(data.content_urls.desktop.page)||item.url;
      persist();render();status(item.body?'Zusammenfassung gespeichert und offline verfügbar.':'Für diesen Treffer gibt es keine Zusammenfassung.');
    }catch(e){status('Zusammenfassung konnte nicht geladen werden: '+e.message);}
  }
  async function searchResearch(query) {
    if(!online()){status('Offline: Bereits gespeicherte Forschungsbeiträge bleiben verfügbar.');return;}
    const q=query.trim();if(!q)return;
    status('Suche nach wissenschaftlichen Veröffentlichungen …');
    try {
      const endpoint='https://api.crossref.org/works?query.bibliographic='+encodeURIComponent(q)+'&rows=12&select=DOI,title,author,published,container-title,type,URL';
      const response=await fetch(endpoint,{headers:{Accept:'application/json'}});
      if(!response.ok)throw new Error('Crossref antwortet mit '+response.status);
      const data=await response.json();
      const results=(data.message?.items||[]).map(x=>{
        const title=Array.isArray(x.title)?x.title[0]:'';
        const authors=(x.author||[]).slice(0,3).map(a=>[a.given,a.family].filter(Boolean).join(' ')).filter(Boolean).join(', ');
        const dateParts=x.published?.['date-parts']?.[0]||[];
        const year=dateParts[0]||'';
        const journal=Array.isArray(x['container-title'])?x['container-title'][0]:'';
        const doi=String(x.DOI||'').trim();
        return {id:'crossref-'+(doi||title).toLowerCase().replace(/[^a-z0-9]+/g,'-'),addedAt:Date.now(),title:title||'Titel nicht verfügbar',excerpt:[authors, journal, year].filter(Boolean).join(' · ')||'Wissenschaftliche Veröffentlichung',topic:category(title),sourceLabel:'Forschung · Crossref',url:doi?'https://doi.org/'+encodeURIComponent(doi):validUrl(x.URL),doi,year};
      }).filter(x=>x.title);
      const known=new Set(state.research.map(a=>a.id));
      state.research.push(...results.filter(a=>!known.has(a.id)));
      state.research=state.research.slice(-80);
      state.results=results;state.lastSync=Date.now();persist();renderResults(results);
      status(results.length+' Forschungsmetadaten gefunden. Titel, Autorenschaft und Publikationsangaben lokal gespeichert; Volltexte werden nicht kopiert.');
    }catch(e){status('Forschungssuche nicht möglich: '+e.message+'. Bereits gespeicherte Inhalte bleiben verfügbar.');}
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
    if(b.dataset.sort){state.sort=b.dataset.sort;persist();render();return;}
    if(b.dataset.read){readArticle(b.dataset.read);return;}
    if(b.dataset.save){const id=b.dataset.save,saved=!state.saved.includes(id);state.saved=saved?[...state.saved,id]:state.saved.filter(x=>x!==id);const item=allBooks().find(x=>x.id===id)||allArticles().find(x=>x.id===id)||seedImpulses.find(x=>x.id===id)||allArticles().map(a=>({id:'article-imp-'+a.id,topic:a.topic,title:a.title,body:a.excerpt||a.body||'',source:a.sourceLabel||'Externe Quelle',detail:'Der vollständige Beitrag ist über die Originalquelle erreichbar.'})).find(x=>x.id===id);if(item)window.dispatchEvent(new CustomEvent('mindlessly:discover-save',{detail:{saved,item,kind:allBooks().some(x=>x.id===id)?'book':seedImpulses.some(x=>x.id===id)?'impulse':'article'}}));persist();render();return;}
    if(b.hasAttribute('data-personal-feed')){loadPersonalFeed();return;}
    if(b.hasAttribute('data-search-go')){const q=root().querySelector('[data-search]')?.value||'';state.query=q;persist();searchArticles(q);return;}
    if(b.hasAttribute('data-research-go')){const q=root().querySelector('[data-search]')?.value||'';state.query=q;persist();searchResearch(q);return;}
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