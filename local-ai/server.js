const http = require('node:http');
const crypto = require('node:crypto');
const PORT = Number(process.env.PORT || 8766);
const HOST = process.env.HOST || '127.0.0.1';
const OLLAMA_URL = (process.env.OLLAMA_URL || 'http://127.0.0.1:11434').replace(/\/$/, '');
const MODEL = process.env.OLLAMA_MODEL || 'qwen2.5:7b';
const TOKEN = process.env.MINDLESSLY_AI_TOKEN || crypto.randomBytes(24).toString('hex');
const send = (res,status,data) => { res.writeHead(status,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'GET, POST, OPTIONS'});res.end(JSON.stringify(data)); };
const fail = (status,message) => Object.assign(new Error(message),{status});
async function body(req){let s='';for await(const c of req){s+=c;if(s.length>1000000)throw fail(413,'Anfrage zu groß.');}try{return JSON.parse(s||'{}')}catch{throw fail(400,'Ungültiges JSON.');}}
async function ask(prompt,json=true,maxTokens=5000){
 let r;try{r=await fetch(OLLAMA_URL+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:MODEL,stream:false,format:json?'json':undefined,messages:[{role:'system',content:'Du bist die sorgfältige deutschsprachige Lernredaktion von Mindlessly. Erfinde keine Tatsachen. Unterscheide belegte Fakten von Einordnung und Anwendung.'},{role:'user',content:prompt}],options:{temperature:0.25,num_predict:maxTokens}})});}catch{throw fail(503,'Ollama ist nicht erreichbar. Starte Ollama auf dem Rechner.');}
 const d=await r.json().catch(()=>({}));if(!r.ok)throw fail(502,d.error||'Ollama-Anfrage fehlgeschlagen.');const t=d.message&&d.message.content;if(!t)throw fail(502,'Das lokale Modell hat keine Antwort geliefert.');if(!json)return t;try{return JSON.parse(t.replace(/^\s*```(?:json)?/i,'').replace(/```\s*$/,'').trim())}catch{throw fail(502,'Die KI-Antwort war kein gültiges JSON.');}
}
async function books(){
 const qs=['subject:psychology','subject:sports','subject:business'];
 const groups=await Promise.all(qs.map(async q=>{const u=new URL('https://www.googleapis.com/books/v1/volumes');u.searchParams.set('q',q);u.searchParams.set('maxResults','5');u.searchParams.set('orderBy','relevance');const r=await fetch(u);if(!r.ok)return [];const d=await r.json();return (d.items||[]).map(it=>{const v=it.volumeInfo||{};return{id:it.id,title:v.title||'',authors:v.authors||[],description:String(v.description||'').slice(0,2500),url:v.infoLink||v.previewLink||'',publishedDate:v.publishedDate||''}})}));
 const seen=new Set();return groups.flat().filter(x=>x.title&&x.description.length>100&&!seen.has(x.id)&&seen.add(x.id)).slice(0,10);
}
async function news(topic){
 const qs={Sport:'Sportwissenschaft Training Leistungssport Forschung',Psychologie:'Psychologie Verhalten Kognition Forschung Studien',Magazine:'Wissenschaft Psychologie Gesellschaft Kultur Forschung',Wissen:'Wissenschaft Entdeckungen Forschung erklärt',Management:'Management Führung Organisation Forschung',Business:'Wirtschaft Unternehmen Innovation Forschung'};
 const u=new URL('https://news.google.com/rss/search');u.searchParams.set('q',qs[topic]||qs.Wissen);u.searchParams.set('hl','de');u.searchParams.set('gl','DE');u.searchParams.set('ceid','DE:de');const r=await fetch(u);if(!r.ok)throw fail(502,'RSS-Quellen gerade nicht erreichbar.');const xml=await r.text();
 return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0,10).map((m,i)=>{const x=m[1],tag=n=>(x.match(new RegExp('<'+n+'(?:\\s[^>]*)?>([\\s\\S]*?)<\\/'+n+'>','i'))||[,''])[1].replace(/<[^>]*>/g,' ').trim(),src=(x.match(/<source[^>]*>([\s\S]*?)<\/source>/i)||[,''])[1];return{id:String(i),title:tag('title'),description:tag('description').slice(0,1800),url:tag('link'),publisher:src,publishedAt:tag('pubDate')}}).filter(x=>x.title&&x.url&&x.description.length>35);
}
async function generateFeed(topic,exclude=[]){
 const src=topic==='Bücher'?await books():await news(topic);if(!src.length)throw fail(502,'Keine ausreichend ausführlichen Quellen gefunden.');const isBook=topic==='Bücher';
 const prompt=(isBook?'Erstelle bis zu 5 deutschsprachige Buch-Lernkarten. Nutze nur die Beschreibungen; keine erfundenen Kapitel, Zitate oder Studien. Erklärungen 4–6 Sätze, Vertiefung 2–4 Sätze.':'Erstelle bis zu 5 deutschsprachige Magazin-Lernkarten nur aus Titel und Beschreibung der RSS-Quellen. Erfinde keine Fakten. Erklärungen 4–6 Sätze, Vertiefung 2–4 Sätze.')+' Gib JSON {"cards":[{"sourceId":"exakte ID","title":"...","intro":"...","explanation":"...","example":"...","deepDive":"...","question":"...","answer":"...","distractors":["...","..."],"sourceUrl":"...","sourceName":"..."}]}. Nicht wiederholen: '+JSON.stringify(exclude.slice(-40))+' Quellen: '+JSON.stringify(src);
 const out=await ask(prompt,true,6500),map=new Map(src.map(x=>[String(x.id),x]));return (out.cards||[]).map(c=>{const s=map.get(String(c.sourceId));if(!s||!c.title||!c.explanation||!c.question)return null;return Object.assign({},c,{topic,sourceUrl:s.url,sourceName:s.publisher||s.title,sourceDate:s.publishedAt||s.publishedDate||''})}).filter(Boolean);
}
async function generateBook(book){
 if(!book||!book.title||!book.description||book.description.length<80)throw fail(422,'Keine ausreichend ausführliche Buchbeschreibung verfügbar.');
 return ask('Erstelle deutschsprachige Lerninhalte zu diesem Buch. Nutze ausschließlich die bereitgestellten Metadaten und die Beschreibung. Erfinde keine Kapitel, Zitate, Studien oder Autorenaussagen. Erstelle 5–7 längere Karten mit Einführung, Erklärung (4–7 Sätze), gekennzeichnetem Anwendungsbeispiel und Vertiefung (3–5 Sätze). JSON {"summary":"...","central":"...","cards":[{"title":"...","intro":"...","explanation":"...","example":"...","deepDive":"...","question":"...","answer":"...","distractors":["...","..."]}],"limitations":"..."}. Bei dünner Beschreibung weniger Karten. Buch: '+JSON.stringify({title:book.title,authors:book.authors,publishedDate:book.publishedDate,description:book.description.slice(0,5000),categories:book.categories}),true,6500);
}
http.createServer(async(req,res)=>{
 if(req.method==='OPTIONS')return send(res,204,{});
 if(req.headers.authorization!=='Bearer '+TOKEN)return send(res,401,{error:'Ungültiger lokaler Zugangsschlüssel.'});
 if(req.url==='/health'&&req.method==='GET'){try{const r=await fetch(OLLAMA_URL+'/api/tags');if(!r.ok)throw 0;const d=await r.json();return send(res,200,{ok:true,model:MODEL,availableModels:(d.models||[]).map(x=>x.name)})}catch{return send(res,503,{error:'Ollama ist nicht erreichbar oder das Modell fehlt.'})}}
 if(req.url!=='/api/ai'||req.method!=='POST')return send(res,404,{error:'Nicht gefunden.'});
 try{const b=await body(req);let out;switch(b.action){
 case 'generate-book':out=await generateBook(b.book);break;
 case 'generate-feed':out={cards:await generateFeed(String(b.topic||'Wissen'),Array.isArray(b.exclude)?b.exclude.map(String):[])};break;
 case 'generate-json':out=await ask(String(b.prompt||'').slice(0,18000),true,4500);break;
 case 'generate-text':out={text:await ask(String(b.prompt||'').slice(0,18000),false,2500)};break;
 default:throw fail(400,'Unbekannte lokale KI-Funktion.');}
 return send(res,200,out);
 }catch(e){return send(res,e.status||500,{error:e.message||'Lokaler KI-Fehler.'})}
}).listen(PORT,HOST,()=>{console.log('Mindlessly Local AI: http://'+HOST+':'+PORT);console.log('Modell: '+MODEL);console.log('Token für die App: '+TOKEN);console.log('Ollama: '+OLLAMA_URL)});
