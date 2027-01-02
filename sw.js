// Mindlessly service worker v79
const CORE=["./","index.html","manifest.json","icon.png","icon192.png","maskable.png","lib/InstrumentSans-Bold.ttf","lib/InstrumentSans-Regular.ttf","lib/YoungSerif-Regular.ttf","lib/jszip.min.js","lib/pdf.min.mjs","lib/pdf.worker.min.mjs","lib/discover.js","lib/learning-path-engine-v1.js","lib/learning-methodology-v1.js","lib/learning-studio.js","lib/learning-process-redesign.js","lib/profile-redesign.js","lib/czech-learning.js","lib/czech-learning-subpages-v1.js","lib/czech-course-mastery-v2.js","lib/czech-dialog-trainer-v1.js","lib/czech-reading-trainer-v1.js","lib/czech-audio-practice-v2.js","lib/czech-adaptive-practice-v1.js","lib/design-evolution-v2.js","lib/experience-design-v3.js","lib/social-knowledge-design-v4.js","lib/start-feed-design-v5.js","lib/start-feed-redesign-v6.js","lib/start-feed-visual-v7.js","assets/feed-psychology.svg","assets/feed-sport.svg","assets/feed-books.svg","assets/feed-nature.svg","assets/feed-learning.svg","assets/learning/sportnutrition/energieverfuegbarkeit.svg","assets/learning/sportnutrition/kohlenhydrate.svg","assets/learning/sportnutrition/protein.svg","assets/learning/sportnutrition/hydration.svg","assets/learning/sportnutrition/training-wettkampf.svg","assets/learning/sportnutrition/supplemente.svg","lib/knowledge-base-v1.js","lib/feed-intelligence-v1.js","lib/learning-overview-v6.js","lib/learning-feed-v1.js","lib/library-visual-v1.js","lib/learning-project-experience-v2.js","lib/leadership-course-seed.js","lib/sport-nutrition-seed.js","lib/mock-exam-runner-v1.js","learning-imports/leadership-skills-ws26-27-v2.json","learning-imports/sporternaehrung-v1.json","assets/leadership/leadership-process.svg","assets/leadership/katz-three-skills.svg","assets/leadership/mumford-skills-model.svg","assets/leadership/blake-mouton-grid.svg","assets/leadership/slii-development-matrix.svg","assets/leadership/authentic-leadership-components.svg","assets/leadership/servant-leadership-model.svg","assets/leadership/emotional-intelligence-five-components.svg","assets/leadership/adaptive-leadership-four-as.svg","assets/leadership/six-power-bases.svg","assets/leadership/theory-x-y-and-styles.svg","assets/leadership/trait-approach-and-big-five.svg","assets/leadership/servant-ten-characteristics.svg","assets/leadership/ei-four-quadrant-assessment.svg","assets/leadership/communication-workshop-rounds.svg","assets/leadership/leadership-approach-comparison-map.svg","assets/leadership/assigned-emergent-leadership.svg","assets/leadership/george-five-dimensions.svg","assets/leadership/leadership-dimensions-map.svg","assets/leadership/leadership-research-timeline.svg"];
const PREVIOUS_VERSION="mindlessly-v78-leadership-sequential-learning";
const VERSION="mindlessly-v79-sport-nutrition-quality";
self.addEventListener("install",event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil((async()=>{const names=await caches.keys();await Promise.all(names.filter(name=>name.startsWith("mindlessly-")&&name!==VERSION&&name!=="mindlessly-ocr").map(name=>caches.delete(name)));await self.clients.claim()})()));
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(/jsdelivr\.net|projectnaptha\.com/.test(url.hostname)){
  event.respondWith((async()=>{const cache=await caches.open("ocr"),cached=await cache.match(request);if(cached)return cached;const response=await fetch(request);if(response.ok||response.type==="opaque")await cache.put(request,response.clone());return response})());
  return;
 }
 if(url.hostname==="covers.openlibrary.org"){
  event.respondWith((async()=>{const cache=await caches.open("mindlessly-external-media-v1"),cached=await cache.match(request);if(cached)return cached;const response=await fetch(request);if(response.ok||response.type==="opaque")await cache.put(request,response.clone());return response})());
  return;
 }
 if(url.origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(VERSION);
  const isAppShell=request.mode==="navigate"||url.pathname.endsWith("/index.html");
  if(isAppShell){
   try{
    const response=await fetch(request);
    if(response.ok)await cache.put(request,response.clone());
    return response;
   }catch(error){
    const cached=await cache.match(request,{ignoreSearch:true})||await cache.match("./");
    if(cached)return cached;
    throw error;
   }
  }
  const isScriptOrStyle=/\.(?:js|css)$/.test(url.pathname);
  if(isScriptOrStyle){
   try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response}
   catch(error){const cached=await cache.match(request,{ignoreSearch:true});if(cached)return cached;throw error}
  }
  const cached=await cache.match(request,{ignoreSearch:true});
  if(cached)return cached;
  const response=await fetch(request);
  if(response.ok)await cache.put(request,response.clone());
  return response;
 })());
});
