const rate = new Map();
const cleanText = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/\s+/g, ' ').trim();
const fail = (status, message) => Object.assign(new Error(message), { status });

function allowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return false;
  try {
    const parsed = new URL(origin);
    const host = String(req.headers.host || '').toLowerCase();
    if (parsed.host.toLowerCase() === host) return true;
    return origin === process.env.APP_ORIGIN;
  } catch { return false; }
}

function limit(req) {
  const ip = String(req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const entry = rate.get(ip);
  if (!entry || now - entry.start > 60_000) {
    rate.set(ip, { start: now, count: 1 });
    return;
  }
  entry.count += 1;
  if (entry.count > 15) throw fail(429, 'Zu viele Anfragen. Bitte warte eine Minute.');
}

function parseBody(body) {
  if (body && typeof body === 'object') return body;
  try { return JSON.parse(body || '{}'); } catch { throw fail(400, 'Ungültige Anfrage.'); }
}

async function gateway(prompt, json = true, maxTokens = 4500) {
  const token = process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN;
  const model = process.env.AI_GATEWAY_MODEL || 'google/gemini-3.1-flash-lite';
  if (!token) throw fail(503, 'Die Cloud-KI ist noch nicht verbunden. Der Gateway-Schlüssel muss serverseitig eingerichtet werden.');
  const response = await fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.25,
      max_tokens: maxTokens,
      ...(json ? { response_format: { type: 'json_object' } } : {})
    })
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = payload.error?.message || 'Die KI-Anfrage ist fehlgeschlagen (' + response.status + ').';
    throw fail(response.status === 429 ? 429 : 502, message.slice(0, 300));
  }
  const text = payload.choices?.[0]?.message?.content;
  if (!text) throw fail(502, 'Die KI hat keine Antwort geliefert.');
  if (!json) return text;
  try { return JSON.parse(text.replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim()); }
  catch { throw fail(502, 'Die KI-Antwort war nicht als gültiges JSON lesbar. Bitte erneut versuchen.'); }
}

async function bookSearch(query) {
  const q = String(query || '').trim().slice(0, 140);
  if (q.length < 2) throw fail(400, 'Bitte gib mindestens zwei Zeichen ein.');
  const url = new URL('https://www.googleapis.com/books/v1/volumes');
  url.searchParams.set('q', 'intitle:' + q);
  url.searchParams.set('maxResults', '10');
  url.searchParams.set('printType', 'books');
  url.searchParams.set('orderBy', 'relevance');
  const response = await fetch(url, { headers: { 'User-Agent': 'Mindlessly/1.0' } });
  if (!response.ok) throw fail(502, 'Die Buchsuche ist gerade nicht erreichbar.');
  const data = await response.json();
  return (data.items || []).map(item => {
    const v = item.volumeInfo || {};
    return {
      id: item.id,
      title: cleanText(v.title),
      authors: (v.authors || []).map(cleanText),
      publishedDate: String(v.publishedDate || '').slice(0, 10),
      description: cleanText(v.description).slice(0, 5000),
      image: String(v.imageLinks?.thumbnail || v.imageLinks?.smallThumbnail || '').replace(/^http:/, 'https:'),
      infoLink: v.infoLink || '',
      previewLink: v.previewLink || '',
      categories: v.categories || [],
      pageCount: v.pageCount || null,
      publisher: cleanText(v.publisher)
    };
  }).filter(x => x.title);
}

async function newsSources(topic) {
  const queries = {
    Sport: 'Sportwissenschaft Training Leistungssport Forschung',
    Psychologie: 'Psychologie Verhalten Kognition Forschung Studien',
    Magazine: 'Wissenschaft Psychologie Gesellschaft Kultur Forschung',
    Wissen: 'Wissenschaft Entdeckungen Forschung erklärt',
    Management: 'Management Führung Organisation Forschung',
    Business: 'Wirtschaft Unternehmen Innovation Forschung'
  };
  const q = queries[topic] || queries.Wissen;
  const url = new URL('https://news.google.com/rss/search');
  url.searchParams.set('q', q);
  url.searchParams.set('hl', 'de');
  url.searchParams.set('gl', 'DE');
  url.searchParams.set('ceid', 'DE:de');
  const response = await fetch(url, { headers: { 'User-Agent': 'Mindlessly/1.0' } });
  if (!response.ok) throw fail(502, 'Aktuelle Magazinquellen sind gerade nicht erreichbar.');
  const xml = await response.text();
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 10).map((match, index) => {
    const item = match[1];
    const tag = name => cleanText((item.match(new RegExp('<' + name + '(?:\\s[^>]*)?>([\\s\\S]*?)<\\/' + name + '>', 'i')) || [,''])[1]);
    const source = (item.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [,''])[1];
    const sourceUrl = (item.match(/<source[^>]*url=["']([^"']+)["']/i) || [,''])[1];
    return { id: String(index), title: tag('title'), description: tag('description').slice(0, 1800), url: tag('link'), publisher: cleanText(source), publisherUrl: sourceUrl, publishedAt: tag('pubDate') };
  }).filter(x => x.title && x.url && x.description.length > 35);
}

async function bookSources() {
  const results = await Promise.all(['subject:psychology', 'subject:sports', 'subject:business'].map(async q => {
    const url = new URL('https://www.googleapis.com/books/v1/volumes');
    url.searchParams.set('q', q); url.searchParams.set('maxResults', '5'); url.searchParams.set('orderBy', 'relevance');
    const r = await fetch(url); if (!r.ok) return [];
    const data = await r.json();
    return (data.items || []).map(item => { const v=item.volumeInfo||{}; return { id:item.id, title:cleanText(v.title), authors:v.authors||[], description:cleanText(v.description).slice(0,2500), url:v.infoLink||v.previewLink||'', publisher:cleanText(v.publisher), publishedDate:v.publishedDate||'' }; });
  }));
  const seen = new Set();
  return results.flat().filter(x => x.title && x.description.length > 100 && !seen.has(x.id) && seen.add(x.id)).slice(0, 10);
}

async function generateBook(book) {
  if (!book || !book.title || !book.description || book.description.length < 80) {
    throw fail(422, 'Zu diesem Titel ist keine ausreichend ausführliche, verlässliche Buchbeschreibung verfügbar. Ich möchte daraus keine Inhalte erfinden.');
  }
  const source = {
    title: String(book.title).slice(0, 240),
    authors: (book.authors || []).slice(0, 8),
    publishedDate: String(book.publishedDate || '').slice(0, 20),
    publisher: String(book.publisher || '').slice(0, 180),
    description: String(book.description).slice(0, 5000),
    categories: (book.categories || []).slice(0, 8),
    pageCount: book.pageCount || null,
    infoLink: String(book.infoLink || book.previewLink || '').slice(0, 1000)
  };
  return gateway(`Du erstellst deutschsprachige Lerninhalte zu einem real existierenden Buch. Nutze ausschließlich die bereitgestellten Metadaten und die Buchbeschreibung als Tatsachengrundlage. Erfinde keine Kapitel, Zitate, Studien, Beispiele aus dem Buch oder Aussagen des Autors. Wenn die Beschreibung eine Aussage nicht trägt, lasse sie weg oder kennzeichne sie ausdrücklich als eigene Anwendungsidee. Keine seiten- oder kapitelweisen Behauptungen ohne Quelle. Schreibe ausführlich: 5 bis 7 Karten, pro Karte eine klare Einführung, eine Erklärung mit 4 bis 7 vollständigen Sätzen, ein als Anwendung gekennzeichnetes Beispiel und eine Vertiefung mit 3 bis 5 Sätzen. Keine künstlich verkürzten Karteikarten. Gib JSON zurück: {"summary":"ausführliche, quellennahe Zusammenfassung","central":"zentrale Leitidee, soweit aus Beschreibung ableitbar","cards":[{"title":"...","intro":"...","explanation":"...","example":"...","deepDive":"...","question":"...","answer":"...","distractors":["...","..."]}],"limitations":"Welche Aspekte mangels zugänglicher Buchinhalte nicht zuverlässig abgedeckt werden können"}. Wenn die Beschreibung nicht genug Substanz für eine Karte liefert, erstelle weniger Karten statt zu spekulieren.\nBUCHDATEN:\n${JSON.stringify(source)}`, true, 6500);
}

async function generateFeed(topic, exclude = []) {
  const sources = topic === 'Bücher' ? await bookSources() : await newsSources(topic);
  if (!sources.length) throw fail(502, 'Es wurden keine ausreichend ausführlichen Quellen gefunden.');
  const prompt = topic === 'Bücher'
    ? `Erstelle aus den folgenden realen Buchmetadaten bis zu 5 ausführliche Buch-Lernkarten. Stütze Tatsachen ausschließlich auf die jeweiligen Beschreibungen. Keine erfundenen Kapitel, Zitate, Studien oder Autorenaussagen. Wenn eine Beschreibung zu dünn ist, überspringe sie. Erklärungen 4 bis 6 Sätze, Vertiefung 2 bis 4 Sätze. JSON {"cards":[{"sourceId":"exakte ID","title":"...","intro":"...","explanation":"...","example":"...","deepDive":"...","question":"...","answer":"...","distractors":["...","..."]}]}. Bereits vorhandene Titel nicht wiederholen: ${JSON.stringify(exclude.slice(-40))}. Quellen: ${JSON.stringify(sources)}`
    : `Erstelle aus diesen aktuellen RSS-Quellen bis zu 5 deutschsprachige Magazin-Lernkarten. Nutze ausschließlich Informationen, die in Titel und Beschreibung der jeweiligen Quelle stehen. Keine zusätzlichen Zahlen, Ursachen, Studienergebnisse oder Hintergründe erfinden. Wenn eine Quelle zu wenig Inhalt bietet, überspringe sie. Erklärungen 4 bis 6 Sätze, Vertiefung 2 bis 4 Sätze; trenne belegte Fakten von ausdrücklich gekennzeichneten Einordnungen. Jede Karte muss sourceId, sourceUrl und sourceName enthalten. JSON {"cards":[{"sourceId":"exakte ID","title":"...","intro":"...","explanation":"...","example":"...","deepDive":"...","question":"...","answer":"...","distractors":["...","..."],"sourceUrl":"...","sourceName":"..."}]}. Thema: ${topic}. Bereits vorhandene Titel nicht wiederholen: ${JSON.stringify(exclude.slice(-40))}. Quellen: ${JSON.stringify(sources)}`;
  const result = await gateway(prompt, true, 6500);
  const byId = new Map(sources.map(x => [String(x.id), x]));
  return (result.cards || []).map(card => {
    const src = byId.get(String(card.sourceId));
    if (!src || !card.title || !card.explanation || !card.question) return null;
    return {
      ...card,
      topic,
      sourceUrl: topic === 'Bücher' ? src.url : src.url,
      sourceName: topic === 'Bücher' ? [src.title, ...(src.authors || [])].join(' · ') : (src.publisher || 'Quelle'),
      sourceDate: src.publishedAt || src.publishedDate || ''
    };
  }).filter(Boolean);
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Nur POST ist erlaubt.' });
  if (!allowedOrigin(req)) return res.status(403).json({ error: 'Anfragequelle nicht erlaubt.' });
  try {
    limit(req);
    const body = parseBody(req.body);
    let result;
    switch (body.action) {
      case 'book-search': result = { books: await bookSearch(body.query) }; break;
      case 'generate-book': result = await generateBook(body.book); break;
      case 'generate-feed': result = { cards: await generateFeed(String(body.topic || 'Wissen'), Array.isArray(body.exclude) ? body.exclude.map(String) : []) }; break;
      case 'generate-json': result = await gateway(String(body.prompt || '').slice(0, 18000), true, 4500); break;
      case 'generate-text': result = { text: await gateway(String(body.prompt || '').slice(0, 18000), false, 2500) }; break;
      default: throw fail(400, 'Unbekannte KI-Funktion.');
    }
    return res.status(200).json(result);
  } catch (error) {
    return res.status(error.status || 500).json({ error: error.message || 'Interner Fehler.' });
  }
};
