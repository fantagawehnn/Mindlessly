import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import vm from "node:vm";
import { chromium } from "playwright";

const root = process.cwd();
let server, origin, browser;
const mime = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".json":"application/manifest+json",".png":"image/png",".ttf":"font/ttf",".txt":"text/plain; charset=utf-8",".css":"text/css; charset=utf-8"};

before(async () => {
  server = createServer(async (req,res) => {
    try {
      let pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
      if(pathname==="/")pathname="/index.html";
      const file=resolve(root,"."+pathname);
      if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end("Forbidden");return}
      const body=await readFile(file);
      res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream","Cache-Control":"no-store"});res.end(body);
    } catch {res.writeHead(404).end("Not found")}
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  origin=`http://127.0.0.1:${server.address().port}/`;
  browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
});
after(async()=>{await browser?.close();await new Promise(resolve=>server?.close(resolve))});

async function freshPage(){
  const context=await browser.newContext({acceptDownloads:true}),page=await context.newPage(),errors=[];
  page.on("pageerror",error=>errors.push(error.stack||error.message));
  page.on("console",message=>{if(message.type()==="error"&&!message.text().includes("ERR_INTERNET_DISCONNECTED"))errors.push(message.text());});
  const response=await page.goto(origin,{waitUntil:"domcontentloaded"});
  assert.equal(response?.status(),200,"App entry point must be served successfully");
  try { await page.locator("#boot").waitFor({state:"hidden",timeout:10000}); } catch (error) { throw new Error(`${error.message}\nBrowser errors during startup:\n${errors.join("\n") || "none captured"}`); }
  await page.waitForFunction(()=>window.JSZip?.loadAsync);
  await page.evaluate(()=>window.pdfReady);
  await page.waitForFunction(()=>window.pdfjsLib?.getDocument);
  return{context,page,errors};
}
async function openDiscoverArchive(page){
  await page.waitForFunction(()=>!!document.querySelector("#discover-root .md-topic-grid")||!!document.querySelector('[data-discover-mode="archive"]'),null,{timeout:10000});
  if(await page.locator("#discover-root .md-topic-grid").count()===0)await page.locator('[data-discover-mode="archive"]').click();
  await page.locator("#discover-root .md-topic-grid").waitFor();
}
function makePdf(){
  const stream="BT /F1 18 Tf 20 100 Td (Mindlessly PDF smoke test) Tj ET";
  const objects=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 144] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`];
  let pdf="%PDF-1.4\n";const offsets=[0];
  objects.forEach((object,index)=>{offsets.push(Buffer.byteLength(pdf));pdf+=`${index+1} 0 obj\n${object}\nendobj\n`});
  const xref=Buffer.byteLength(pdf);pdf+=`xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
  for(const offset of offsets.slice(1))pdf+=String(offset).padStart(10,"0")+" 00000 n \n";
  pdf+=`trailer\n<< /Size ${objects.length+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;return pdf;
}

test("Discover module has valid JavaScript syntax",async()=>{
  const source=await readFile(resolve(root,"lib/discover.js"),"utf8");
  assert.doesNotThrow(()=>new vm.Script(source,{filename:"lib/discover.js"}));
});

test("Czech learning module has valid JavaScript syntax",async()=>{
  const source=await readFile(resolve(root,"lib/czech-learning.js"),"utf8");
  assert.doesNotThrow(()=>new vm.Script(source,{filename:"lib/czech-learning.js"}));
});

test("Mindlessly browser end-to-end",async t=>{
  const{context,page,errors}=await freshPage();
  try{
    await t.test("startup, navigation and core libraries",async()=>{
      assert.equal(await page.title(),"Mindlessly");
      assert.equal(await page.locator("#nav button[data-route]").count(),5,"Only five primary navigation tabs should be visible");
      assert.deepEqual(await page.locator("#nav button[data-route] .nav-label").allTextContents(),["Start","Entdecken","Lernen","Bibliothek","Profil"]);
      for(const [name,route] of [["Start","Feed"],["Entdecken","Entdecken"],["Lernen","Lernen"],["Bibliothek","Sammlung"],["Profil","Profil"]]){
        const nav=page.locator('#nav button[data-route="'+route+'"]');await nav.click();
        assert.equal(await nav.evaluate(el=>el.classList.contains("on")),true,`Navigation ${name} should be active`);
        assert.equal(await nav.getAttribute("aria-current"),"page");
      }
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      assert.equal(await page.locator(".subnav span").textContent(),"Tschechisch");
      await page.locator(".cz2-shell").waitFor();
      await page.locator(".cz2-center-header").waitFor();
      await page.locator(".cz2-center-progress").waitFor();
      assert.equal(await page.locator("[data-cz2-tab]").count(),7,"The Czech learning area should expose seven clear destinations");
      await page.locator('[data-cz2-tab="progress"]').click();
      await page.locator(".cz2-progress-hero").waitFor();
      assert.equal(await page.locator(".cz2-progress-list > div").count(),5,"Progress should show five language competencies");
      await page.locator('[data-cz2-tab="vocabulary"]').click();
      await page.locator("#cz-words").waitFor();
      await page.locator('[data-cz2-tab="grammar"]').click();
      await page.locator("#cz-theory").waitFor();
      await page.locator("#cz-practice").waitFor();
      await page.locator("#cz-practice > summary").click();
      assert.match(await page.locator("#cz-practice summary").textContent(),/\d+\s*\/\s*\d+/);
      await page.locator('[data-cz2-tab="grammar"]').click();
      await page.locator('[data-czexp-open="reading"]').click();
      await page.locator(".czr-list").waitFor();
      assert.equal(await page.locator(".czr-list > button").count(),12,"Reading practice should include seven texts and five graded dialogues");
      await page.locator('[data-czr-open="a1-cafe-dialog"]').click();
      await page.locator(".czr-text").waitFor();
      assert.match(await page.locator(".czr-text").textContent(),/Číšník:/,"Dialogue speakers should be shown in context");
      await page.locator("[data-czr-start]").click();
      for (const answer of [1,1,0,2,0]) {
        await page.locator('[data-czr-answer="'+answer+'"]').click();
        await page.locator(".czr-feedback").waitFor();
        await page.locator("[data-czr-next]").click();
      }
      await page.locator(".czr-result").waitFor();
      assert.match(await page.locator(".czr-result").textContent(),/5\s*\/\s*5/,"A1 dialogue comprehension should record all five correct answers");
      await page.locator("[data-czr-home]").click();
      await page.locator("[data-czr-back-to-hub]").click();
      await page.locator('[data-cz2-tab="audio"]').click();
      await page.locator(".cza-panel").waitFor();
      const firstAudioUrl=await page.locator(".cza-audio").getAttribute("src");
      assert.match(firstAudioUrl,/api\.tatoeba\.org\/v1\/audios\//,"Listening exercises should use real Tatoeba recordings");
      await page.locator("[data-cza-choice]").first().click();
      await page.locator(".cza-reveal p[lang=cs]").waitFor();
      await page.locator('[data-cza-action="next"]').click();
      const secondAudioUrl=await page.locator(".cza-audio").getAttribute("src");
      assert.notEqual(firstAudioUrl,secondAudioUrl,"Next should advance to a different recorded sentence");
      await page.locator('[data-cz2-tab="practice"]').click();
      await page.locator('[data-cza-start]').click();
      await page.locator('.cza-card h2').waitFor();
      await page.locator('[data-cza-answer]').first().click();
      await page.locator('.cza-feedback').waitFor();
      await page.locator('[data-cza-next]').click();
      await page.locator('[data-cz2-tab="home"]').click();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.getByRole("heading",{name:"Studium"}).waitFor();
      assert.equal(await page.locator(".subnav").count(),1,"The Studium hub must not render a duplicate learning navigation");
      assert.equal(await page.locator(".subnav button").count(),1);
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.getByRole("heading",{name:"Bibliothek"}).waitFor();
      await page.locator("#library-search-v1").waitFor();
      assert.equal(await page.locator(".library-stats").count(),0,"The archive should not repeat counts already shown by the result summary");
      assert.equal(await page.locator(".library-language-bridge").count(),0,"The library is a personal archive, not a second language dashboard");
      await page.locator("[data-library-add]").click();
      await page.locator("#library-collection-name").fill("Test Collection");
      await page.locator("#library-collection-form button[type=submit]").click();
      await page.locator(".library-collection-tile").filter({hasText:"Test Collection"}).waitFor();
      await page.locator("#library-add details.library-optional-fields").waitFor({state:"attached"});
      await page.locator("#library-add > summary").click();
      await page.locator("#ktitle").fill("Test Book Cover");
      await page.locator("#kauthor").fill("Test Author");
      await page.locator("#kform button[type=submit]").click();
      const testBook=page.locator("#library-content .library-masonry-item").filter({hasText:"Test Book Cover"});
      await testBook.waitFor();
      assert.equal(await testBook.locator(".library-card-title").textContent(),"Test Book Cover","Saved books should appear in the visual archive");
      await testBook.locator(".library-assign summary").click();
      await testBook.locator(".library-assign input").check();
      await page.locator(".library-collection-tile").filter({hasText:"Test Collection"}).click();
      await page.locator("#library-content .library-masonry-item").filter({hasText:"Test Book Cover"}).waitFor();
      await page.evaluate(()=>{const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");state.czLearningV2=state.czLearningV2||{};state.czLearningV2.completedLessons=["A1-0"];state.czLearningV2.lessonReviews={"A1-0":{dueAt:Date.now()+86400000,intervalDays:1,reps:0,lapses:0}};localStorage.setItem("mindlessly1",JSON.stringify(state));});
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".pr-head").waitFor();
      assert.equal((await page.locator(".pr-head h1").textContent()).trim(),"Dein Bereich");
      const appOffline=page.locator(".pr-settings details").filter({hasText:"App & Offline"});
      assert.equal(await appOffline.locator("h3").count(),0,"App settings should not include redundant explanations");
      assert.equal(await appOffline.locator(".profile-tool-row").first().isVisible(),false,"App actions should stay inside the collapsed section");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator(".cz2-shell").waitFor();
      assert.equal(await page.locator("[data-cz2-tab]").count(),7,"The Czech learning navigation should persist when the user returns");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.waitForFunction(()=>location.hash.includes("Studium"));
      assert.equal(await page.evaluate(()=>!!window.pdfjsLib?.getDocument),true,"PDF.js must initialize");
      assert.equal(await page.evaluate(()=>!!window.JSZip?.loadAsync),true,"JSZip must initialize");
    });
    await t.test("responsive layout stays inside the viewport on every main tab",async()=>{
      for(const width of [360,390,768,1280]){
        await page.setViewportSize({width,height:900});
        for(const [route,label] of [["Feed","Start"],["Entdecken","Entdecken"],["Lernen","Lernen"],["Sammlung","Bibliothek"],["Profil","Profil"]]){
          await page.locator('#nav button[data-route="'+route+'"]').click();
          await page.waitForTimeout(80);
          const layout=await page.evaluate(()=>({
            viewport:window.innerWidth,
            document:document.documentElement.scrollWidth,
            body:document.body.scrollWidth,
            nav:(()=>{const r=document.querySelector("#nav").getBoundingClientRect();return{left:r.left,right:r.right,width:r.width}})()
          }));
          assert.ok(layout.document<=layout.viewport+1&&layout.body<=layout.viewport+1,
            `${label} should not create horizontal overflow at ${width}px (document ${layout.document}px, body ${layout.body}px)`);
          assert.ok(layout.nav.left>=-1&&layout.nav.right<=width+1,
            `Primary navigation should stay within the viewport at ${width}px`);
          assert.equal(await page.locator('#nav button[data-route="'+route+'"]').getAttribute("aria-current"),"page");
        }
        await page.locator('#nav button[data-route="Lernen"]').click();
        await page.locator("[data-learning-action='open-studies']").first().click();
        const studyLayout=await page.evaluate(()=>({viewport:window.innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
        assert.ok(studyLayout.document<=studyLayout.viewport+1&&studyLayout.body<=studyLayout.viewport+1,
          "Studium should not create horizontal overflow at "+width+"px (document "+studyLayout.document+"px, body "+studyLayout.body+"px)");
      }
    });
    await t.test("new Start feed and Discover topic worlds",async()=>{
      await page.route("https://de.wikipedia.org/w/api.php**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{search:[{pageid:12345,title:"Superkompensation",snippet:"Ein Begriff aus der Trainingswissenschaft."}]}})}));
      await page.route("https://de.wikipedia.org/api/rest_v1/page/summary/**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({extract:"Superkompensation beschreibt eine Anpassungsreaktion nach einer Belastung.",content_urls:{desktop:{page:"https://de.wikipedia.org/wiki/Superkompensation"}}})}));
      await page.route("https://openlibrary.org/search.json**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({docs:[{key:"/works/OL123W",title:"Test Book",author_name:["Test Author"],first_publish_year:2020,subject:["Psychology"]}]})}));
      await page.route("https://api.crossref.org/works**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({message:{items:[{DOI:"10.1000/test-doi",title:["Training adaptation and recovery"],author:[{given:"Alex",family:"Example"}],published:{"date-parts":[[2025]]},"container-title":["Journal of Sport Science"],URL:"https://doi.org/10.1000/test-doi"}]}})}));
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".start-feed-v6").waitFor();
      assert.equal(await page.locator(".start-feed-heading h1").textContent(),"Heute entdeckt");
      assert.equal(await page.locator("#hd").isVisible(),false,"Start should show only its feed heading above the content");
      assert.equal(await page.locator(".start-feed-heading button").count(),0,"The Start heading must not add filters or switches");
      assert.equal(await page.locator(".home-learning-feed").count(),0,"The former Start overview/feed renderer must not be used");
      assert.equal(await page.locator(".home-book-placeholder,#home-book-empty").count(),0,"Start must not render empty book placeholders");
      assert.equal(await page.getByText("Dein Überblick",{exact:true}).count(),0,"The former Start overview must be removed");
      const startScroll=await page.locator("#m").evaluate(el=>({height:el.scrollHeight,client:el.clientHeight,overflow:getComputedStyle(el).overflowY}));
      assert.ok(startScroll.height>startScroll.client,"Start should be a scrollable long-form feed");
      assert.equal(startScroll.overflow,"auto");
      const firstBatchCount=await page.locator(".start-feed-v6 [data-c]").count();
      assert.ok(firstBatchCount>0,"Start should render existing knowledge content");
      const firstCard=page.locator(".start-feed-v6 .start-card").first();
      const cardStyle=await firstCard.evaluate(el=>({height:el.getBoundingClientRect().height,feed:document.querySelector("#m").clientHeight,radius:getComputedStyle(el).borderRadius,border:getComputedStyle(el).borderWidth,shadow:getComputedStyle(el).boxShadow,minHeight:getComputedStyle(el).minHeight,background:getComputedStyle(el).backgroundColor}));
      assert.ok(cardStyle.height<cardStyle.feed,"Start cards should use natural content height rather than full-screen panels");
      assert.equal(cardStyle.radius,"22px");
      assert.equal(cardStyle.border,"0px");
      assert.equal(cardStyle.shadow,"none");
      assert.equal(cardStyle.minHeight,"0px");
      assert.ok(["rgb(255, 253, 250)","rgb(247, 250, 239)","rgb(255, 245, 241)","rgb(48, 48, 68)","rgb(36, 44, 56)"].includes(cardStyle.background),"Editorial card background should use the current light/dark palette; got "+cardStyle.background);
      const feedWidth=await page.locator(".start-feed-v6").evaluate(el=>el.getBoundingClientRect().width);
      assert.ok(feedWidth<=640,"Desktop Start feed should be centered and no wider than 640px");
      const originalTheme=await page.evaluate(()=>document.documentElement.dataset.theme||"light");
      await page.evaluate(()=>{document.documentElement.dataset.theme="dark"});
      assert.equal(await page.locator("body").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(23, 29, 39)","Dark mode should use the current deep page background");
      const darkCardBackground=await firstCard.evaluate(el=>getComputedStyle(el).backgroundColor);
      const isMediaCard=await firstCard.evaluate(el=>el.classList.contains("start-card--media")||el.classList.contains("start-card--video"));
      if(isMediaCard)assert.equal(darkCardBackground,"rgb(27, 45, 59)");
      else assert.equal(darkCardBackground,"rgb(36, 44, 56)","Semantic cards should use the dark editorial surface in dark mode");
      await page.evaluate(theme=>{document.documentElement.dataset.theme=theme},originalTheme);
      assert.ok(firstBatchCount>=8,"The initial Start feed should include a substantial set of existing knowledge cards");
      assert.equal(await page.locator(".start-feed-v6 [data-a]").count(),0,"Feed cards must not expose save, like, share or detail action buttons");
      const openCard=page.locator(".start-feed-v6 [data-start-open-c]").nth(2);
      await openCard.scrollIntoViewIfNeeded();
      const beforeDetailScroll=await page.locator("#m").evaluate(el=>el.scrollTop);
      await openCard.click();
      await page.locator(".start-detail").waitFor();
      assert.ok(await page.locator('.start-detail [data-a="save"]').count()>0,"Save, like and share actions should remain available in the large view");
      await page.locator("[data-start-back]").click();
      await page.locator(".start-feed-v6").waitFor();
      const afterDetailScroll=await page.locator("#m").evaluate(el=>el.scrollTop);
      assert.ok(Math.abs(afterDetailScroll-beforeDetailScroll)<3,"Returning from detail should restore the previous feed position");
      await page.locator(".start-feed-v6 [data-start-open-c]").first().click();
      await page.locator(".start-detail").waitFor();
      await page.goBack();
      await page.locator(".start-feed-v6").waitFor();
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      for(const topic of ["Magazin","Sport","Bücher","Wissen"])await page.locator('#discover-root .md-topic-tile[data-topic="'+topic+'"]').waitFor();
      assert.equal(await page.locator(".home-word-card").count(),0,"The daily word must not be duplicated in Discover");
      await page.locator('#discover-root .md-topic-tile[data-topic="Sport"]').click();
      await page.getByRole("heading",{name:"Sport",exact:true}).waitFor();
      await page.locator("#discover-root .md-feed-stream").waitFor();
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Bücher"]').click();
      await page.locator(".md-book-list .md-book").first().waitFor();
      await page.locator('[data-book-search]').fill("Test Book");
      await page.locator('[data-book-go]').click();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await page.locator('[data-save="ol--works-OL123W"]').first().click();
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Magazin"]').click();
      await page.locator('[data-search]').fill("Superkompensation");
      await page.locator('[data-search-go]').click();
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.locator('[data-read="wiki-12345"]').click();
      await page.getByText("Superkompensation beschreibt eine Anpassungsreaktion").first().waitFor();
      await page.locator('[data-save="wiki-12345"]').first().click();
      await page.locator('[data-search]').fill("training recovery");
      await page.locator('[data-research-go]').click();
      await page.getByRole("heading",{name:"Training adaptation and recovery"}).waitFor();
      await page.locator('[data-save="crossref-10-1000-test-doi"]').first().click();
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".profile-redesign").waitFor();
      await page.setViewportSize({width:360,height:800});
      const profileLayout=await page.evaluate(()=>{
        const root=document.querySelector(".profile-redesign");
        const overflowing=[...root.querySelectorAll("*")].filter(el=>{
          const rect=el.getBoundingClientRect();
          return rect.width>0&&(rect.left < -1 || rect.right > window.innerWidth+1);
        }).map(el=>({tag:el.tagName,className:typeof el.className==="string"?el.className:"",right:el.getBoundingClientRect().right}));
        return {viewport:window.innerWidth,documentWidth:document.documentElement.scrollWidth,overflowing};
      });
      assert.ok(profileLayout.documentWidth<=profileLayout.viewport,JSON.stringify(profileLayout));
      assert.deepEqual(profileLayout.overflowing,[],JSON.stringify(profileLayout));
      await page.setViewportSize({width:1280,height:800});
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      const savedTab=page.locator('[data-tab="Gespeichert"]');
      await savedTab.scrollIntoViewIfNeeded();
      await page.locator("#m").evaluate(el=>{el.scrollTop=0;});
      await savedTab.evaluate(el=>el.click());
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await context.setOffline(true);
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Bücher"]').click();
      await page.getByRole("heading",{name:"Die 1%-Methode"}).waitFor();
      await context.setOffline(false);
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator("#library-search-v1").waitFor();
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.getByRole("heading",{name:"Dein Bereich"}).waitFor();
    });
    await t.test("Learning Studio overview connects playful modes with the existing Czech and Study areas",async()=>{
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator(".learning-studio").waitFor();
      assert.equal(await page.locator(".subnav").count(),0,"The Learning Studio overview should not add a second navigation row");
      await page.locator(".lo7-study-stats").waitFor();
      assert.equal(await page.locator(".lo7-study-heading h2").textContent(),"Studium");
      const overviewSections=(await page.locator(".lo7-section-head h2").allTextContents()).map(x=>x.trim());
      assert.ok(overviewSections.includes("Heute Wissen festigen"),"The overview should show the next learning step");
      assert.ok(overviewSections.includes("Lernprojekte"),"The overview should show study projects");
      await page.locator(".lo7-czech-card").waitFor();
      await page.locator("[data-learning-action='open-czech']").click();
      await page.locator(".cz2-shell").waitFor();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator(".learning-studio").waitFor();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator(".ls-study-hub").waitFor();
    });
    await t.test("Lernprojekte und Abgaben lassen sich direkt aus der Lernübersicht anlegen",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator('[data-learning-action="create-project-open"]').first().click();
      await page.locator("#ls-create-name").fill("Übersichts-Klausurprojekt");
      await page.locator("#ls-create-form button[type=submit]").click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.projects?.some(project=>project.name==="Übersichts-Klausurprojekt"));
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator('[data-learning-action="assignment-add"]').first().click();
      await page.locator("#ls-assignment-form").evaluate(form=>{
        const values={"ls-assignment-name":"Übersichts-Abgabe","ls-assignment-subject":"Sportmanagement","ls-assignment-date":"2027-01-15"};
        for(const [id,value] of Object.entries(values)){
          const input=form.querySelector("#"+id);
          input.value=value;
          input.dispatchEvent(new Event("input",{bubbles:true}));
          input.dispatchEvent(new Event("change",{bubbles:true}));
        }
      });
      await page.locator("#ls-assignment-form button[type=submit]").click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.assignments?.some(item=>item.name==="Übersichts-Abgabe"));
    });
    await t.test("Czech vocabulary review appears inline in Start without a separate word card",async()=>{
      const word=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        const selected=Object.keys(W)[0];
        if(!selected)throw new Error("The Czech base vocabulary must be available for the feed test");
        state.w??={};state.w[selected]={box:1,due:Date.now()-1000};
        localStorage.setItem("mindlessly1",JSON.stringify(state));return selected;
      });
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".start-feed-v6").waitFor();
      assert.equal(await page.locator(".home-word-card").count(),0);
      const languageCard=page.locator(".start-card--language").first();
      await languageCard.waitFor();
      await languageCard.locator('[data-ans="1"]').click();
      assert.match(await languageCard.locator(".fb").textContent(),/Richtig/);
      const due=await page.evaluate(word=>JSON.parse(localStorage.getItem("mindlessly1")).w[word].due,word);
      assert.ok(due>Date.now(),"A correct vocabulary answer should update its existing review schedule");
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      assert.equal(await page.locator(".home-word-card").count(),0);
      await page.locator('#discover-root .md-topic-tile[data-topic="Sport"]').click();
      assert.equal(await page.locator(".home-word-card").count(),0);
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator(".ls-study-hub").waitFor();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      assert.equal(await page.locator(".czech-bridge").count(),0);
      await page.locator('#nav button[data-route="Profil"]').click();
      assert.equal(await page.locator(".czech-bridge").count(),0);
      await page.locator(".pr-settings").waitFor();
    });
    await t.test("study reviews appear in Start and update spaced repetition only after active recall",async()=>{
      await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        state.study={projects:[{id:"feed-project",name:"Feed-Klausur"}],cards:[{id:"feed-card",p:"feed-project",ok:true,q:"Was bedeutet aktiver Abruf?",a:"Wissen wird ohne vorheriges Nachlesen aus dem Gedächtnis abgerufen.",ch:"Lernpsychologie",src:"Testmaterial",quote:"Aktiver Abruf"}],st:{ "feed-card":{box:2,due:Date.now()-60000,right:2,wrong:0,days:[]} }};
        localStorage.setItem("mindlessly1",JSON.stringify(state));
      });
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator('#nav button[data-route="Feed"]').click();
      const review=page.locator(".start-card--reveal").first();
      await review.waitFor();
      assert.equal(await review.locator(".home-study-answer").isVisible(),false,"The answer must start hidden");
      await review.click();
      assert.equal(await review.locator(".home-study-answer").isVisible(),true,"The answer is shown only after tapping the card");
      assert.equal(await review.getAttribute("aria-expanded"),"true");
      await review.locator('[data-home-study-rate="2"]').click();
      assert.match(await review.locator(".fb").textContent(),/Gut abgerufen/);
      const due=await page.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")).study.st["feed-card"].due);
      assert.ok(due>Date.now(),"A successful recall schedules the next repetition");
      assert.equal(await review.locator('[data-home-study-rate]:disabled').count(),2,"A completed review cannot be rated twice");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      const feedProject = page.locator(".ls-study-project").filter({hasText:"Feed-Klausur"}).first();
      await feedProject.locator(".ls-study-project-actions").waitFor();
      await feedProject.locator('.ls-study-project-actions [data-mode="exam"]').click();
      await page.getByRole("heading",{name:"Was bedeutet aktiver Abruf?"}).waitFor();
    });
    await t.test("study projects can be deleted without affecting other projects",async()=>{
      await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        state.study={
          projects:[{id:"old-study-project",name:"Altes Lernprojekt",date:"2027-01-15"},{id:"keep-study-project",name:"Bleibt erhalten",date:"2027-02-01"}],
          cards:[
            {id:"old-study-card",p:"old-study-project",ok:true,q:"Alte Frage",a:"Alte Antwort"},
            {id:"keep-study-card",p:"keep-study-project",ok:true,q:"Andere Frage",a:"Andere Antwort"}
          ],
          st:{"old-study-card":{right:3,wrong:1,due:123},"keep-study-card":{right:1,wrong:0,due:456}}
        };
        localStorage.setItem("mindlessly1",JSON.stringify(state));
      });
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      const oldProject=page.locator(".ls-study-project").filter({hasText:"Altes Lernprojekt"});
      await oldProject.waitFor();
      page.once("dialog",dialog=>dialog.dismiss());
      await oldProject.locator('[data-learning-action="delete-project"]').click();
      await oldProject.waitFor();
      page.once("dialog",dialog=>dialog.accept());
      await oldProject.locator('[data-learning-action="delete-project"]').click();
      await oldProject.waitFor({state:"detached"});
      const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study);
      assert.equal(saved.projects.some(project=>project.id==="old-study-project"),false,"The selected project is removed");
      assert.equal(saved.projects.some(project=>project.id==="keep-study-project"),true,"Other projects are preserved");
      assert.equal(saved.cards.some(card=>card.id==="old-study-card"),false,"Cards belonging to the deleted project are removed");
      assert.equal(saved.cards.some(card=>card.id==="keep-study-card"),true,"Cards from other projects are preserved");
      assert.equal(Object.hasOwn(saved.st,"old-study-card"),false,"Spaced-repetition progress for deleted cards is removed");
      assert.equal(saved.st["keep-study-card"].right,1,"Progress for other projects is preserved");
    });
    await t.test("Czech vocabulary create, persist and delete",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator('[data-cz2-tab="vocabulary"]').click();
      await page.locator('#cz-words > summary').click();
      await page.locator("#czword").fill("zkouška");await page.locator("#czmeaning").fill("Prüfung");
      await page.locator("#czpron").fill("skouschka");await page.locator("#czexample").fill("Zkouška je zítra.");
      await page.locator("#czadd button[type=submit]").click();
      await page.locator('#cz-words > summary').click();
      await page.locator("[data-czdel=\"zkouška\"]").waitFor();
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator('[data-cz2-tab="vocabulary"]').click();
      await page.locator('#cz-words > summary').click();
      await page.locator("[data-czdel=\"zkouška\"]").waitFor();
      page.once("dialog",dialog=>dialog.accept());await page.locator('[data-czdel="zkouška"]').click();
      await page.locator('#cz-words > summary').click();
      await page.getByText("Du hast noch keine eigenen Wörter hinzugefügt.").waitFor();
    });
      await page.locator('[data-cz2-tab="audio"]').click();
      await page.locator(".cza-panel").waitFor();
      const firstAudioUrl=await page.locator(".cza-audio").getAttribute("src");
      assert.match(firstAudioUrl,/api\.tatoeba\.org\/v1\/audios\//,"Listening exercises should use real Tatoeba recordings");
      await page.locator("[data-cza-choice]").first().click();
      await page.locator(".cza-reveal p[lang=cs]").waitFor();
      await page.locator('[data-cza-action="next"]').click();
      const secondAudioUrl=await page.locator(".cza-audio").getAttribute("src");
      assert.notEqual(firstAudioUrl,secondAudioUrl,"Next should advance to a different recorded sentence");
      await page.locator('[data-cz2-tab="practice"]').click();
      await page.locator('[data-cza-start]').click();
      await page.locator('.cza-card h2').waitFor();
      await page.locator('[data-cza-answer]').first().click();
      await page.locator('.cza-feedback').waitFor();
      await page.locator('[data-cza-next]').click();
      await page.locator('[data-cz2-tab="home"]').click();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.getByRole("heading",{name:"Studium"}).waitFor();
      assert.equal(await page.locator(".subnav").count(),1,"The Studium hub must not render a duplicate learning navigation");
      assert.equal(await page.locator(".subnav button").count(),1);
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.getByRole("heading",{name:"Bibliothek"}).waitFor();
      await page.locator("#library-search-v1").waitFor();
      assert.equal(await page.locator(".library-stats").count(),0,"The archive should not repeat counts already shown by the result summary");
      assert.equal(await page.locator(".library-language-bridge").count(),0,"The library is a personal archive, not a second language dashboard");
      await page.locator("[data-library-add]").click();
      await page.locator("#library-collection-name").fill("Test Collection");
      await page.locator("#library-collection-form button[type=submit]").click();
      await page.locator(".library-collection-tile").filter({hasText:"Test Collection"}).waitFor();
      await page.locator("#library-add details.library-optional-fields").waitFor({state:"attached"});
      await page.locator("#library-add > summary").click();
      await page.locator("#ktitle").fill("Test Book Cover");
      await page.locator("#kauthor").fill("Test Author");
      await page.locator("#kform button[type=submit]").click();
      const testBook=page.locator("#library-content .library-masonry-item").filter({hasText:"Test Book Cover"});
      await testBook.waitFor();
      assert.equal(await testBook.locator(".library-card-title").textContent(),"Test Book Cover","Saved books should appear in the visual archive");
      await testBook.locator(".library-assign summary").click();
      await testBook.locator(".library-assign input").check();
      await page.locator(".library-collection-tile").filter({hasText:"Test Collection"}).click();
      await page.locator("#library-content .library-masonry-item").filter({hasText:"Test Book Cover"}).waitFor();
      await page.evaluate(()=>{const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");state.czLearningV2=state.czLearningV2||{};state.czLearningV2.completedLessons=["A1-0"];state.czLearningV2.lessonReviews={"A1-0":{dueAt:Date.now()+86400000,intervalDays:1,reps:0,lapses:0}};localStorage.setItem("mindlessly1",JSON.stringify(state));});
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".pr-head").waitFor();
      assert.equal((await page.locator(".pr-head h1").textContent()).trim(),"Dein Bereich");
      const appOffline=page.locator(".pr-settings details").filter({hasText:"App & Offline"});
      assert.equal(await appOffline.locator("h3").count(),0,"App settings should not include redundant explanations");
      assert.equal(await appOffline.locator(".profile-tool-row").first().isVisible(),false,"App actions should stay inside the collapsed section");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator(".cz2-shell").waitFor();
      assert.equal(await page.locator("[data-cz2-tab]").count(),7,"The Czech learning navigation should persist when the user returns");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.waitForFunction(()=>location.hash.includes("Studium"));
      assert.equal(await page.evaluate(()=>!!window.pdfjsLib?.getDocument),true,"PDF.js must initialize");
      assert.equal(await page.evaluate(()=>!!window.JSZip?.loadAsync),true,"JSZip must initialize");
    });
    await t.test("responsive layout stays inside the viewport on every main tab",async()=>{
      for(const width of [360,390,768,1280]){
        await page.setViewportSize({width,height:900});
        for(const [route,label] of [["Feed","Start"],["Entdecken","Entdecken"],["Lernen","Lernen"],["Sammlung","Bibliothek"],["Profil","Profil"]]){
          await page.locator('#nav button[data-route="'+route+'"]').click();
          await page.waitForTimeout(80);
          const layout=await page.evaluate(()=>({
            viewport:window.innerWidth,
            document:document.documentElement.scrollWidth,
            body:document.body.scrollWidth,
            nav:(()=>{const r=document.querySelector("#nav").getBoundingClientRect();return{left:r.left,right:r.right,width:r.width}})()
          }));
          assert.ok(layout.document<=layout.viewport+1&&layout.body<=layout.viewport+1,
            `${label} should not create horizontal overflow at ${width}px (document ${layout.document}px, body ${layout.body}px)`);
          assert.ok(layout.nav.left>=-1&&layout.nav.right<=width+1,
            `Primary navigation should stay within the viewport at ${width}px`);
          assert.equal(await page.locator('#nav button[data-route="'+route+'"]').getAttribute("aria-current"),"page");
        }
        await page.locator('#nav button[data-route="Lernen"]').click();
        await page.locator("[data-learning-action='open-studies']").first().click();
        const studyLayout=await page.evaluate(()=>({viewport:window.innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
        assert.ok(studyLayout.document<=studyLayout.viewport+1&&studyLayout.body<=studyLayout.viewport+1,
          "Studium should not create horizontal overflow at "+width+"px (document "+studyLayout.document+"px, body "+studyLayout.body+"px)");
      }
    });
    await t.test("new Start feed and Discover topic worlds",async()=>{
      await page.route("https://de.wikipedia.org/w/api.php**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{search:[{pageid:12345,title:"Superkompensation",snippet:"Ein Begriff aus der Trainingswissenschaft."}]}})}));
      await page.route("https://de.wikipedia.org/api/rest_v1/page/summary/**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({extract:"Superkompensation beschreibt eine Anpassungsreaktion nach einer Belastung.",content_urls:{desktop:{page:"https://de.wikipedia.org/wiki/Superkompensation"}}})}));
      await page.route("https://openlibrary.org/search.json**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({docs:[{key:"/works/OL123W",title:"Test Book",author_name:["Test Author"],first_publish_year:2020,subject:["Psychology"]}]})}));
      await page.route("https://api.crossref.org/works**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({message:{items:[{DOI:"10.1000/test-doi",title:["Training adaptation and recovery"],author:[{given:"Alex",family:"Example"}],published:{"date-parts":[[2025]]},"container-title":["Journal of Sport Science"],URL:"https://doi.org/10.1000/test-doi"}]}})}));
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".start-feed-v6").waitFor();
      assert.equal(await page.locator(".start-feed-heading h1").textContent(),"Heute entdeckt");
      assert.equal(await page.locator("#hd").isVisible(),false,"Start should show only its feed heading above the content");
      assert.equal(await page.locator(".start-feed-heading button").count(),0,"The Start heading must not add filters or switches");
      assert.equal(await page.locator(".home-learning-feed").count(),0,"The former Start overview/feed renderer must not be used");
      assert.equal(await page.locator(".home-book-placeholder,#home-book-empty").count(),0,"Start must not render empty book placeholders");
      assert.equal(await page.getByText("Dein Überblick",{exact:true}).count(),0,"The former Start overview must be removed");
      const startScroll=await page.locator("#m").evaluate(el=>({height:el.scrollHeight,client:el.clientHeight,overflow:getComputedStyle(el).overflowY}));
      assert.ok(startScroll.height>startScroll.client,"Start should be a scrollable long-form feed");
      assert.equal(startScroll.overflow,"auto");
      const firstBatchCount=await page.locator(".start-feed-v6 [data-c]").count();
      assert.ok(firstBatchCount>0,"Start should render existing knowledge content");
      const firstCard=page.locator(".start-feed-v6 .start-card").first();
      const cardStyle=await firstCard.evaluate(el=>({height:el.getBoundingClientRect().height,feed:document.querySelector("#m").clientHeight,radius:getComputedStyle(el).borderRadius,border:getComputedStyle(el).borderWidth,shadow:getComputedStyle(el).boxShadow,minHeight:getComputedStyle(el).minHeight,background:getComputedStyle(el).backgroundColor}));
      assert.ok(cardStyle.height<cardStyle.feed,"Start cards should use natural content height rather than full-screen panels");
      assert.equal(cardStyle.radius,"22px");
      assert.equal(cardStyle.border,"0px");
      assert.equal(cardStyle.shadow,"none");
      assert.equal(cardStyle.minHeight,"0px");
      assert.ok(["rgb(255, 253, 250)","rgb(247, 250, 239)","rgb(255, 245, 241)","rgb(48, 48, 68)","rgb(36, 44, 56)"].includes(cardStyle.background),"Editorial card background should use the current light/dark palette; got "+cardStyle.background);
      const feedWidth=await page.locator(".start-feed-v6").evaluate(el=>el.getBoundingClientRect().width);
      assert.ok(feedWidth<=640,"Desktop Start feed should be centered and no wider than 640px");
      const originalTheme=await page.evaluate(()=>document.documentElement.dataset.theme||"light");
      await page.evaluate(()=>{document.documentElement.dataset.theme="dark"});
      assert.equal(await page.locator("body").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(23, 29, 39)","Dark mode should use the current deep page background");
      const darkCardBackground=await firstCard.evaluate(el=>getComputedStyle(el).backgroundColor);
      const isMediaCard=await firstCard.evaluate(el=>el.classList.contains("start-card--media")||el.classList.contains("start-card--video"));
      if(isMediaCard)assert.equal(darkCardBackground,"rgb(27, 45, 59)");
      else assert.equal(darkCardBackground,"rgb(36, 44, 56)","Semantic cards should use the dark editorial surface in dark mode");
      await page.evaluate(theme=>{document.documentElement.dataset.theme=theme},originalTheme);
      assert.ok(firstBatchCount>=8,"The initial Start feed should include a substantial set of existing knowledge cards");
      assert.equal(await page.locator(".start-feed-v6 [data-a]").count(),0,"Feed cards must not expose save, like, share or detail action buttons");
      const openCard=page.locator(".start-feed-v6 [data-start-open-c]").nth(2);
      await openCard.scrollIntoViewIfNeeded();
      const beforeDetailScroll=await page.locator("#m").evaluate(el=>el.scrollTop);
      await openCard.click();
      await page.locator(".start-detail").waitFor();
      assert.ok(await page.locator('.start-detail [data-a="save"]').count()>0,"Save, like and share actions should remain available in the large view");
      await page.locator("[data-start-back]").click();
      await page.locator(".start-feed-v6").waitFor();
      const afterDetailScroll=await page.locator("#m").evaluate(el=>el.scrollTop);
      assert.ok(Math.abs(afterDetailScroll-beforeDetailScroll)<3,"Returning from detail should restore the previous feed position");
      await page.locator(".start-feed-v6 [data-start-open-c]").first().click();
      await page.locator(".start-detail").waitFor();
      await page.goBack();
      await page.locator(".start-feed-v6").waitFor();
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      for(const topic of ["Magazin","Sport","Bücher","Wissen"])await page.locator('#discover-root .md-topic-tile[data-topic="'+topic+'"]').waitFor();
      assert.equal(await page.locator(".home-word-card").count(),0,"The daily word must not be duplicated in Discover");
      await page.locator('#discover-root .md-topic-tile[data-topic="Sport"]').click();
      await page.getByRole("heading",{name:"Sport",exact:true}).waitFor();
      await page.locator("#discover-root .md-feed-stream").waitFor();
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Bücher"]').click();
      await page.locator(".md-book-list .md-book").first().waitFor();
      await page.locator('[data-book-search]').fill("Test Book");
      await page.locator('[data-book-go]').click();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await page.locator('[data-save="ol--works-OL123W"]').first().click();
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Magazin"]').click();
      await page.locator('[data-search]').fill("Superkompensation");
      await page.locator('[data-search-go]').click();
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.locator('[data-read="wiki-12345"]').click();
      await page.getByText("Superkompensation beschreibt eine Anpassungsreaktion").first().waitFor();
      await page.locator('[data-save="wiki-12345"]').first().click();
      await page.locator('[data-search]').fill("training recovery");
      await page.locator('[data-research-go]').click();
      await page.getByRole("heading",{name:"Training adaptation and recovery"}).waitFor();
      await page.locator('[data-save="crossref-10-1000-test-doi"]').first().click();
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".profile-redesign").waitFor();
      await page.setViewportSize({width:360,height:800});
      const profileLayout=await page.evaluate(()=>{
        const root=document.querySelector(".profile-redesign");
        const overflowing=[...root.querySelectorAll("*")].filter(el=>{
          const rect=el.getBoundingClientRect();
          return rect.width>0&&(rect.left < -1 || rect.right > window.innerWidth+1);
        }).map(el=>({tag:el.tagName,className:typeof el.className==="string"?el.className:"",right:el.getBoundingClientRect().right}));
        return {viewport:window.innerWidth,documentWidth:document.documentElement.scrollWidth,overflowing};
      });
      assert.ok(profileLayout.documentWidth<=profileLayout.viewport,JSON.stringify(profileLayout));
      assert.deepEqual(profileLayout.overflowing,[],JSON.stringify(profileLayout));
      await page.setViewportSize({width:1280,height:800});
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      const savedTab=page.locator('[data-tab="Gespeichert"]');
      await savedTab.scrollIntoViewIfNeeded();
      await page.locator("#m").evaluate(el=>{el.scrollTop=0;});
      await savedTab.evaluate(el=>el.click());
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await context.setOffline(true);
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Bücher"]').click();
      await page.getByRole("heading",{name:"Die 1%-Methode"}).waitFor();
      await context.setOffline(false);
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator("#library-search-v1").waitFor();
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.getByRole("heading",{name:"Dein Bereich"}).waitFor();
    });
    await t.test("Learning Studio overview connects playful modes with the existing Czech and Study areas",async()=>{
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator(".learning-studio").waitFor();
      assert.equal(await page.locator(".subnav").count(),0,"The Learning Studio overview should not add a second navigation row");
      await page.locator(".lo7-study-stats").waitFor();
      assert.equal(await page.locator(".lo7-study-heading h2").textContent(),"Studium");
      const overviewSections=(await page.locator(".lo7-section-head h2").allTextContents()).map(x=>x.trim());
      assert.ok(overviewSections.includes("Heute Wissen festigen"),"The overview should show the next learning step");
      assert.ok(overviewSections.includes("Lernprojekte"),"The overview should show study projects");
      await page.locator(".lo7-czech-card").waitFor();
      await page.locator("[data-learning-action='open-czech']").click();
      await page.locator(".cz2-shell").waitFor();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator(".learning-studio").waitFor();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator(".ls-study-hub").waitFor();
    });
    await t.test("Lernprojekte und Abgaben lassen sich direkt aus der Lernübersicht anlegen",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator('[data-learning-action="create-project-open"]').first().click();
      await page.locator("#ls-create-name").fill("Übersichts-Klausurprojekt");
      await page.locator("#ls-create-form button[type=submit]").click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.projects?.some(project=>project.name==="Übersichts-Klausurprojekt"));
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator('[data-learning-action="assignment-add"]').first().click();
      await page.locator("#ls-assignment-form").evaluate(form=>{
        const values={"ls-assignment-name":"Übersichts-Abgabe","ls-assignment-subject":"Sportmanagement","ls-assignment-date":"2027-01-15"};
        for(const [id,value] of Object.entries(values)){
          const input=form.querySelector("#"+id);
          input.value=value;
          input.dispatchEvent(new Event("input",{bubbles:true}));
          input.dispatchEvent(new Event("change",{bubbles:true}));
        }
      });
      await page.locator("#ls-assignment-form button[type=submit]").click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.assignments?.some(item=>item.name==="Übersichts-Abgabe"));
    });
    await t.test("Czech vocabulary review appears inline in Start without a separate word card",async()=>{
      const word=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        const selected=Object.keys(W)[0];
        if(!selected)throw new Error("The Czech base vocabulary must be available for the feed test");
        state.w??={};state.w[selected]={box:1,due:Date.now()-1000};
        localStorage.setItem("mindlessly1",JSON.stringify(state));return selected;
      });
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".start-feed-v6").waitFor();
      assert.equal(await page.locator(".home-word-card").count(),0);
      const languageCard=page.locator(".start-card--language").first();
      await languageCard.waitFor();
      await languageCard.locator('[data-ans="1"]').click();
      assert.match(await languageCard.locator(".fb").textContent(),/Richtig/);
      const due=await page.evaluate(word=>JSON.parse(localStorage.getItem("mindlessly1")).w[word].due,word);
      assert.ok(due>Date.now(),"A correct vocabulary answer should update its existing review schedule");
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      assert.equal(await page.locator(".home-word-card").count(),0);
      await page.locator('#discover-root .md-topic-tile[data-topic="Sport"]').click();
      assert.equal(await page.locator(".home-word-card").count(),0);
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      await page.locator(".ls-study-hub").waitFor();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      assert.equal(await page.locator(".czech-bridge").count(),0);
      await page.locator('#nav button[data-route="Profil"]').click();
      assert.equal(await page.locator(".czech-bridge").count(),0);
      await page.locator(".pr-settings").waitFor();
    });
    await t.test("study reviews appear in Start and update spaced repetition only after active recall",async()=>{
      await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        state.study={projects:[{id:"feed-project",name:"Feed-Klausur"}],cards:[{id:"feed-card",p:"feed-project",ok:true,q:"Was bedeutet aktiver Abruf?",a:"Wissen wird ohne vorheriges Nachlesen aus dem Gedächtnis abgerufen.",ch:"Lernpsychologie",src:"Testmaterial",quote:"Aktiver Abruf"}],st:{ "feed-card":{box:2,due:Date.now()-60000,right:2,wrong:0,days:[]} }};
        localStorage.setItem("mindlessly1",JSON.stringify(state));
      });
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator('#nav button[data-route="Feed"]').click();
      const review=page.locator(".start-card--reveal").first();
      await review.waitFor();
      assert.equal(await review.locator(".home-study-answer").isVisible(),false,"The answer must start hidden");
      await review.click();
      assert.equal(await review.locator(".home-study-answer").isVisible(),true,"The answer is shown only after tapping the card");
      assert.equal(await review.getAttribute("aria-expanded"),"true");
      await review.locator('[data-home-study-rate="2"]').click();
      assert.match(await review.locator(".fb").textContent(),/Gut abgerufen/);
      const due=await page.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")).study.st["feed-card"].due);
      assert.ok(due>Date.now(),"A successful recall schedules the next repetition");
      assert.equal(await review.locator('[data-home-study-rate]:disabled').count(),2,"A completed review cannot be rated twice");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      const feedProject = page.locator(".ls-study-project").filter({hasText:"Feed-Klausur"}).first();
      await feedProject.locator(".ls-study-project-actions").waitFor();
      await feedProject.locator('.ls-study-project-actions [data-mode="exam"]').click();
      await page.getByRole("heading",{name:"Was bedeutet aktiver Abruf?"}).waitFor();
    });
    await t.test("study projects can be deleted without affecting other projects",async()=>{
      await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        state.study={
          projects:[{id:"old-study-project",name:"Altes Lernprojekt",date:"2027-01-15"},{id:"keep-study-project",name:"Bleibt erhalten",date:"2027-02-01"}],
          cards:[
            {id:"old-study-card",p:"old-study-project",ok:true,q:"Alte Frage",a:"Alte Antwort"},
            {id:"keep-study-card",p:"keep-study-project",ok:true,q:"Andere Frage",a:"Andere Antwort"}
          ],
          st:{"old-study-card":{right:3,wrong:1,due:123},"keep-study-card":{right:1,wrong:0,due:456}}
        };
        localStorage.setItem("mindlessly1",JSON.stringify(state));
      });
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      const oldProject=page.locator(".ls-study-project").filter({hasText:"Altes Lernprojekt"});
      await oldProject.waitFor();
      page.once("dialog",dialog=>dialog.dismiss());
      await oldProject.locator('[data-learning-action="delete-project"]').click();
      await oldProject.waitFor();
      page.once("dialog",dialog=>dialog.accept());
      await oldProject.locator('[data-learning-action="delete-project"]').click();
      await oldProject.waitFor({state:"detached"});
      const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study);
      assert.equal(saved.projects.some(project=>project.id==="old-study-project"),false,"The selected project is removed");
      assert.equal(saved.projects.some(project=>project.id==="keep-study-project"),true,"Other projects are preserved");
      assert.equal(saved.cards.some(card=>card.id==="old-study-card"),false,"Cards belonging to the deleted project are removed");
      assert.equal(saved.cards.some(card=>card.id==="keep-study-card"),true,"Cards from other projects are preserved");
      assert.equal(Object.hasOwn(saved.st,"old-study-card"),false,"Spaced-repetition progress for deleted cards is removed");
      assert.equal(saved.st["keep-study-card"].right,1,"Progress for other projects is preserved");
    });
    await t.test("Czech vocabulary create, persist and delete",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator('[data-cz2-tab="vocabulary"]').click();
      await page.locator('#cz-words > summary').click();
      await page.locator("#czword").fill("zkouška");await page.locator("#czmeaning").fill("Prüfung");
      await page.locator("#czpron").fill("skouschka");await page.locator("#czexample").fill("Zkouška je zítra.");
      await page.locator("#czadd button[type=submit]").click();
      await page.locator('#cz-words > summary').click();
      await page.locator("[data-czdel=\"zkouška\"]").waitFor();
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator('[data-cz2-tab="vocabulary"]').click();
      await page.locator('#cz-words > summary').click();
      await page.locator("[data-czdel=\"zkouška\"]").waitFor();
      page.once("dialog",dialog=>dialog.accept());await page.locator('[data-czdel="zkouška"]').click();
      await page.locator('#cz-words > summary').click();
      await page.getByText("Du hast noch keine eigenen Wörter hinzugefügt.").waitFor();
    });
      await page.locator('[data-cz2-tab="audio"]').click();
      await page.locator('[data-cza-action="dialogue"]').click();
      const dialogueAudioUrl=await page.locator(".cza-dialogue-audio").getAttribute("src");
      assert.match(dialogueAudioUrl,/ufal\.mff\.cuni\.cz\/pdtsc1\.0\/audio_data\/pdtsc_001\.ogg/,"Dialog listening should stream the licensed PDTSC recording");
      assert.match(await page.locator(".cza-disclaimer").textContent(),/Internetverbindung/);
      assert.equal(await page.locator(".cza-dialogue-transcript").count(),0,"The transcript must remain hidden before the comprehension test is complete");
      for (const answer of [1,0,1,1,0]) {
        await page.locator('[data-cza-dialog-choice="'+answer+'"]').click();
        await page.locator(".cza-status").waitFor();
        await page.locator('[data-cza-action="dialogue-next"]').click();
      }
      await page.locator(".cza-dialogue-transcript").waitFor();
      assert.match(await page.locator(".cza-dialogue-transcript").textContent(),/Jmenuji se Petra/);
      assert.match(await page.locator(".cza-card h2").textContent(),/4 \/ 5 richtig/,"The authentic dialogue should pass at four of five correct answers");
      assert.match(await page.locator(".cza-status").textContent(),/Bestanden/);
      assert.match(await page.locator(".cza-attribution").textContent(),/CC BY-NC-SA 4.0/);
      await page.locator('[data-cza-action="phrases"]').click();
      await page.locator(".cza-audio").waitFor();
    await t.test("Czech grammar answer is stored",async()=>{
      const isolated=await freshPage();
      const grammarPage=isolated.page;
      try {
        await grammarPage.locator('#nav button[data-route="Lernen"]').click();
        await grammarPage.locator("[data-learning-action='open-czech']").first().click();
        await grammarPage.locator('[data-cz2-tab="grammar"]').click();
        await grammarPage.locator('[data-czexp-open="grammar-learn"]').click();
        await grammarPage.locator('[data-czexp-lesson]').first().click();
        const feedback=grammarPage.locator(".czx-check p");
        const answer=grammarPage.locator(".czx-check button:not([disabled])").first();
        await answer.waitFor({state:"visible"});
        await answer.click();
        const result=await feedback.textContent();
        assert.match(result,/Richtig|Noch nicht/,"The grammar lesson should show immediate feedback");
        await grammarPage.reload({waitUntil:"domcontentloaded"});await grammarPage.locator("#boot").waitFor({state:"hidden"});
        await grammarPage.locator('#nav button[data-route="Lernen"]').click();
        await grammarPage.locator("[data-learning-action='open-czech']").first().click();
        await grammarPage.locator('[data-cz2-tab="grammar"]').click();
        await grammarPage.locator('[data-czexp-open="grammar-learn"]').click();
        await grammarPage.locator('[data-czexp-lesson]').first().click();
        assert.equal(await grammarPage.locator(".czx-check p").textContent(),result,"The grammar answer and feedback should persist after reload");
      } finally {
        await isolated.context.close();
      }
    });
    await t.test("Czech lessons require vocabulary, grammar, sentence-building and final exams",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-czech']").first().click();
      await page.locator('[data-cz2-tab="home"]').click();
      await page.locator('[data-cz2-action="start"]').first().click();
      for(let i=0;i<12;i++){
        await page.locator('[data-cz2-answer]').first().click();
        if(i<11) await page.locator('[data-cz2-answer]').first().waitFor();
      }
      await page.locator('.cz2-level-result').waitFor();
      assert.equal((await page.locator('.cz2-level-result').textContent()).trim(),"A1");
      await page.locator('[data-cz2-action="course"]').click();
      await page.locator('[data-course-open="A1-0"]').click();
      assert.equal(await page.locator('.czm-card').nth(1).locator('.czm-word').count(),8,"Each lesson must teach at least eight required words");
      await page.locator('[data-course-action="begin"][data-course-stage="vocab"]').click();
      assert.equal(await page.locator('[data-course-choice]').count(),4);
      for(let i=0;i<8;i++){
        await page.locator('[data-course-choice]').first().click();
        if(i<7) await page.locator('[data-course-action="next"]').click();
      }
      assert.equal((await page.locator('.czm-result-score').textContent()).trim(),"2 / 8");
      const failed=await page.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")).czLearningV2);
      assert.equal(failed.courseMastery["A1-0"]?.vocabPassed,undefined,"One quiz must not mark a lesson complete");
      assert.ok(!failed.completedLessons.includes("A1-0"),"A lesson must remain incomplete until every test is passed");
      await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1"));
        state.czLearningV2.courseMastery??={};
        state.czLearningV2.completedLessons??=[];
        state.czLearningV2.lessonReviews??={};
        for(const id of ["A1-0","A1-1","A1-2","A1-3"]){
          state.czLearningV2.courseMastery[id]={vocabPassed:true,grammarPassed:true,buildPassed:true,finalPassed:true};
          if(!state.czLearningV2.completedLessons.includes(id))state.czLearningV2.completedLessons.push(id);
        }
        state.czLearningV2.lessonReviews["A1-0"]={dueAt:Date.now()+86400000,intervalDays:1,reps:0,lapses:0};
        state.czLearningV2.selectedLesson=null;
        state.czLearningV2.courseSession=null;
        state.czLearningV2.screen="course";
        localStorage.setItem("mindlessly1",JSON.stringify(state));
        S.czLearningV2=state.czLearningV2;
        show("Čeština");
      });
      await page.locator('[data-course-open="A2-0"]').waitFor();
      assert.equal(await page.locator('[data-course-open="A2-0"]').isDisabled(),false,"Passing all three A1 lessons must unlock A2");
    });
    await t.test("Czech course completion schedules a lesson review",async()=>{
      const review=await page.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")).czLearningV2.lessonReviews["A1-0"]);
      assert.ok(review,"A passed course lesson must be scheduled for spaced repetition");
      assert.ok(review.dueAt>Date.now(),"The first lesson review must be scheduled in the future");
      assert.equal(review.intervalDays,1);
    });
    await t.test("Czech free mixed practice gives feedback and advances",async()=>{
      await page.locator('[data-cz2-tab="practice"]').click();
      await page.locator('[data-cz2-action="mixed"]').click();
      await page.locator('[data-cz2-mixed-answer]').first().click();
      await page.locator('.cz2-note').waitFor();
      await page.locator('[data-cz2-action="mixed-next"]').click();
      await page.locator('[data-cz2-mixed-answer]').first().waitFor();
    });
    await t.test("Czech learning opens correctly from a direct app link",async()=>{
      await page.goto(origin+"#"+encodeURIComponent("Čeština"),{waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator(".cz2-shell").waitFor();
      assert.equal(await page.locator("[data-cz2-tab]").count(),7);
    });
    await t.test("knowledge library create, search, edit and delete",async()=>{
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator("#library-search-v1").waitFor();
      await page.locator('#library-add > summary').click();
      await page.locator("#ktitle").fill("E2E Testbuch");await page.locator("#kauthor").fill("Test Author");
      await page.locator("#kyear").fill("2026");await page.locator("#kurl").fill("https://example.com/book");
      await page.locator("#ksummary").fill("Zusammenfassung für den Browser-Test");await page.locator("#knotes").fill("Persönliche Testnotiz");
      await page.locator("#kform button[type=submit]").click();
      let testBook=page.locator("#library-content .library-masonry-item").filter({hasText:"E2E Testbuch"});
      await testBook.waitFor();
      await page.locator("[data-library-view=recent]").click();
      testBook=page.locator("#library-content .library-masonry-item").filter({hasText:"E2E Testbuch"});
      await testBook.waitFor();
      assert.doesNotMatch(await testBook.locator(".library-card-meta").textContent(),/Zeitpunkt nicht erfasst/,"Newly added items should have a real save date");
      await page.locator("[data-library-view=all]").click();
      await page.locator("#library-search-v1").fill("Testbuch");
      await testBook.waitFor();
      await page.locator("#library-type").selectOption("book");
      assert.ok(await page.locator("#library-content .library-masonry-item").filter({hasText:"E2E Testbuch"}).count()>0,"The type filter should retain matching books");
      await page.locator("#library-search-v1").fill("does-not-exist");
      await page.locator(".library-empty").filter({hasText:"Keine passenden Inhalte"}).waitFor();
      await page.locator("#library-search-v1").fill("");
      await page.locator("#library-type").selectOption("all");
      testBook=page.locator("#library-content .library-masonry-item").filter({hasText:"E2E Testbuch"});
      await testBook.waitFor();
      await testBook.locator("[data-kedit]").click();
      await page.locator("#ktitle").fill("E2E Testbuch bearbeitet");
      await page.locator("#kform button[type=submit]").click();
      const editedEntry=page.locator("#library-content .library-masonry-item").filter({hasText:"E2E Testbuch bearbeitet"});
      await editedEntry.waitFor();
      page.once("dialog",dialog=>dialog.accept());
      await editedEntry.locator("[data-kdel]").click();
      await editedEntry.waitFor({state:"detached"});
    });
await t.test("media link import and library playback previews",async()=>{
      await page.route("https://cdn.example.test/video.jpg",route=>route.fulfill({
        status:200,contentType:"image/png",body:Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l2cAAAAASUVORK5CYII=","base64")
      }));
      await page.route("https://cdn.example.test/episode.mp3",route=>route.fulfill({
        status:200,contentType:"audio/mpeg",body:Buffer.from("SUQz","base64")
      }));
      await page.route("https://www.youtube-nocookie.com/embed/**",route=>route.fulfill({
        status:200,contentType:"text/html",body:"<!doctype html><html><body></body></html>"
      }));
      await page.route("https://noembed.com/embed?**",route=>route.fulfill({
        status:200,contentType:"application/json",
        body:JSON.stringify({title:"Test Video: Training Load",author_name:"Test Channel",provider_name:"YouTube",thumbnail_url:"https://cdn.example.test/video.jpg"})
      }));
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator('#library-add > summary').click();
      await page.locator("#kurl").fill("https://www.youtube.com/watch?v=abcdefghijk");
      await page.locator("[data-kimport]").click();
      await page.getByText(/Vorschau erkannt/).waitFor();
      assert.equal(await page.locator("#ktype").inputValue(),"video","YouTube links should be recognized as video resources");
      assert.equal(await page.locator("#ktitle").inputValue(),"Test Video: Training Load");
      assert.equal(await page.locator("#kauthor").inputValue(),"Test Channel");
      await page.locator("#kform button[type=submit]").click();
      const videoCard=page.locator("#library-content .library-masonry-item").filter({hasText:"Test Video: Training Load"});
      await videoCard.waitFor();
      const videoFrame=videoCard.locator(".library-media-preview iframe");
      await videoFrame.waitFor();
      assert.match(await videoFrame.getAttribute("src"),/youtube-nocookie\.com\/embed\/abcdefghijk/,"YouTube links should render privacy-enhanced embedded previews");

      await page.locator('#library-add > summary').click();
      await page.locator("#ktype").selectOption("audio");
      await page.locator("#ktitle").fill("Test Audio Resource");
      await page.locator("#kurl").fill("https://example.test/episode");
      await page.locator("#kaudio").fill("https://cdn.example.test/episode.mp3");
      await page.locator("#kform button[type=submit]").click();
      const audioCard=page.locator("#library-content .library-masonry-item").filter({hasText:"Test Audio Resource"});
      await audioCard.waitFor();
      const audioPlayer=audioCard.locator(".library-media-preview audio");
      await audioPlayer.waitFor();
      assert.equal(await audioPlayer.getAttribute("src"),"https://cdn.example.test/episode.mp3");
      assert.equal(await audioPlayer.getAttribute("controls"),"");
    });
        await t.test("topic content and saved items connect to the personal library",async()=>{
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await openDiscoverArchive(page);
      await page.locator('#discover-root .md-topic-tile[data-topic="Wissen"]').click();
      await page.locator('#discover-root [data-save="imp-01"]').click();
      await page.locator("#discover-root .md-back").first().click();
      await page.locator('#discover-root .md-topic-tile[data-topic="Bücher"]').click();
      await page.locator('#discover-root [data-save="seed-atomic-habits"]').click();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator("#library-search-v1").waitFor();
      await page.locator("#library-content .library-masonry-item").filter({hasText:"Warum Wiederholung allein nicht genügt"}).waitFor();
      await page.locator("#library-content .library-masonry-item").filter({hasText:"Die 1%-Methode"}).waitFor();
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".start-feed-v6 [data-start-open-c]").first().click();
      await page.locator(".start-detail").waitFor();
      await page.locator('.start-detail [data-a="save"]').click();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      let feedNote=page.locator("#library-content textarea[data-note]").first().locator("xpath=ancestor::article[contains(@class,'library-masonry-item')]");
      await feedNote.waitFor();
      assert.equal(await feedNote.locator("textarea[data-note]").isVisible(),false);
      await feedNote.locator("details.library-card-details summary").click();
      await feedNote.locator("textarea[data-note]").fill("Merke ich mir");
      await feedNote.locator("input[data-tag]").fill("Lernen");
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('#nav button[data-route="Sammlung"]').click();
      const reopenedNote=page.locator("#library-content textarea[data-note]").first().locator("xpath=ancestor::article[contains(@class,'library-masonry-item')]");
      await reopenedNote.locator("details.library-card-details summary").click();
      assert.equal(await reopenedNote.locator("textarea[data-note]").inputValue(),"Merke ich mir");
      assert.equal(await reopenedNote.locator("input[data-tag]").inputValue(),"Lernen");
    });
    await t.test("study project creation and deletion",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator("[data-learning-action='open-studies']").first().click();
      const studyHome=page.locator('[data-u="home"]');if(await studyHome.count())await studyHome.click();
      await page.locator('[data-learning-action="create-project-open"]').click();
      await page.locator("#ls-create-name").fill("Browser-Testprojekt");
      await page.locator("#ls-create-form button[type=submit]").click();
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.projects?.some(project=>project.name==="Browser-Testprojekt"),null,{timeout:5000}).catch(async error=>{
        const debug=await page.evaluate(()=>({body:document.body.innerText.slice(-2500),state:JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.projects?.map(project=>project.name),selectedProject:typeof P!=="undefined"?P:"P unavailable",activeView:typeof activeView!=="undefined"?activeView:"unknown",rendered:typeof views!=="undefined"?String(views.Studium()).includes("Browser-Testprojekt"):"views unavailable",dialog:document.querySelector("#ls-create-dialog")?.open}));
        throw new Error("Project creation did not persist: "+JSON.stringify(debug)+"; "+error.message);
      });
      await page.getByRole("heading",{name:"Browser-Testprojekt",level:1}).waitFor({timeout:5000}).catch(async error=>{
        const debug=await page.evaluate(()=>({body:document.body.innerText.slice(-2500),state:JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.projects?.map(project=>project.name),selectedProject:typeof P!=="undefined"?P:"P unavailable",rendered:typeof views!=="undefined"?String(views.Studium()).slice(0,900):"views unavailable",renderer:typeof views!=="undefined"?String(views.Studium).slice(0,500):"views unavailable",dialog:document.querySelector("#ls-create-dialog")?.open}));
        throw new Error("Project persisted but view did not open: "+JSON.stringify(debug)+"; "+error.message);
      });
      assert.equal(await page.locator("#up").count(),1,"Study document upload must be available");
      await page.locator(".ls-project-options summary").click();await page.locator('[data-u="drop"]').click();await page.locator('[data-u="drop"]').click();
      await page.getByRole("heading",{name:"Browser-Testprojekt"}).waitFor({state:"detached"});
    });
    await t.test("PDF.js extracts text from an in-memory PDF",async()=>{
      const bytes=[...Buffer.from(makePdf(),"binary")];
      const result=await page.evaluate(async data=>{
        const doc=await window.pdfjsLib.getDocument({data:new Uint8Array(data)}).promise;
        return(await doc.getPage(1)).getTextContent().then(x=>x.items.map(i=>i.str).join(" "));
      },bytes);
      assert.match(result,/Mindlessly PDF smoke test/);
    });
    await t.test("backup download and restore in a fresh browser profile",async()=>{
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator('#library-add > summary').click();
      await page.locator("#ktitle").fill("Sicherungs-Testeintrag");await page.locator("#kform button[type=submit]").click();
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".pr-settings details").filter({hasText:"Datensicherung"}).locator("> summary").click();
      const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Backup herunterladen"}).click();
      const download=await downloadPromise,path=await download.path();assert.ok(path,"Backup download should produce a file");
      const backup=await readFile(path,"utf8"),parsed=JSON.parse(backup);
      assert.ok(parsed.knowledge?.items?.some(item=>item.title==="Sicherungs-Testeintrag"));
      assert.ok(parsed.study&&typeof parsed.study==="object","Backup must include Study Guide data");
      assert.ok(Array.isArray(parsed._files),"Backup must include an embedded file list");
      assert.ok(parsed.czLearningV2?.completedLessons?.includes("A1-0"),"Backup must include completed Czech course lessons");
      assert.ok(parsed.czLearningV2?.lessonReviews?.["A1-0"],"Backup must include Czech lesson review schedules");
      const failedBackup=JSON.parse(backup);
      failedBackup.study.projects.push({id:"partial-restore-marker",name:"Darf nicht übernommen werden"});
      failedBackup._files=[["broken-original.bin","data:application/octet-stream;base64,QQ=="]];
      const failedContext=await browser.newContext(),failedPage=await failedContext.newPage();
      await failedPage.goto(origin,{waitUntil:"domcontentloaded"});await failedPage.locator("#boot").waitFor({state:"hidden"});
      await failedPage.locator("nav button").filter({hasText:"Profil"}).click();
      await failedPage.locator(".pr-settings details").filter({hasText:"Datensicherung"}).locator("> summary").click();
      await failedPage.evaluate(()=>{const original=window.fetch;window.fetch=async(url,...args)=>String(url).startsWith("data:")?Promise.reject(new Error("simulierter Dateifehler")):original(url,...args)});
      await failedPage.locator("#imp").setInputFiles({name:"broken-mindlessly-backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(failedBackup))});
      await failedPage.locator("#pop").waitFor({state:"visible",timeout:5000});
      await failedPage.locator('#pop [data-u="impok"]').click();
      await failedPage.getByText(/Wiederherstellung abgebrochen/).waitFor({timeout:5000});
      await failedPage.locator('#nav button[data-route="Lernen"]').click();
      await failedPage.locator('#nav button[data-route="Lernen"]').click();
      await failedPage.locator("[data-learning-action='open-studies']").first().click();
      assert.equal(await failedPage.getByRole("button",{name:"Darf nicht übernommen werden"}).count(),0,"A failed file read must not merge any part of the backup");
      await failedContext.close();
      const other=await browser.newContext(),restorePage=await other.newPage();
      await restorePage.goto(origin,{waitUntil:"domcontentloaded"});await restorePage.locator("#boot").waitFor({state:"hidden"});
      await restorePage.locator("nav button").filter({hasText:"Profil"}).click();
      await restorePage.locator(".pr-settings details").filter({hasText:"Datensicherung"}).locator("> summary").click();
      await restorePage.locator("#imp").setInputFiles({name:"mindlessly-test-backup.json",mimeType:"application/json",buffer:Buffer.from(backup)});
      await restorePage.locator("#pop").waitFor({state:"visible",timeout:5000});
      await restorePage.locator("#pop [data-u=\"impok\"]").click();
      await restorePage.waitForFunction(()=>document.querySelector("#sync")?.textContent.includes("Sicherung eingelesen"),null,{timeout:10000});
      await restorePage.locator('#nav button[data-route="Sammlung"]').click();
      await restorePage.locator("#library-search-v1").waitFor();
      await restorePage.locator("#library-content .library-masonry-item").filter({hasText:"Sicherungs-Testeintrag"}).waitFor();
      const restoredCzech=await restorePage.evaluate(()=>JSON.parse(localStorage.getItem("mindlessly1")).czLearningV2);
      assert.ok(restoredCzech.completedLessons.includes("A1-0"),"Restored backup must retain completed Czech course lessons");
      assert.ok(restoredCzech.lessonReviews["A1-0"].dueAt,"Restored backup must retain Czech review dates");
      assert.equal(restoredCzech.placement.level,"A1","Restored backup must retain Czech placement");
      await other.close();
    });
    await t.test("complete JSON learning set imports into Studium without modifying other projects",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      const openStudy=page.locator("[data-learning-action='open-studies']").first();
      await openStudy.waitFor({state:"visible"});
      await openStudy.click();
      await page.locator("#ls-set-file").setInputFiles({
        name:"mindlessly-demo.json",
        mimeType:"application/json",
        buffer:Buffer.from(JSON.stringify({
          schema:"mindlessly-learning-set",version:1,
          metadata:{title:"Import-Testmodul",language:"Deutsch",examDate:null,learningObjectives:["Grundlagen erklären"]},
          sources:[{id:"src-1",title:"Testskript",reference:"Seite 1"}],
          topics:[{id:"topic-1",title:"Grundlagen",description:"Ein Testthema",learningObjectives:["Grundlagen erklären"]}],
          content:[{id:"content-1",topicId:"topic-1",title:"Einführung",summary:"Eine kurze Einführung",sections:[{heading:"Definition",body:"Ein Testinhalt",keyPoints:["Kernpunkt"]}],takeaways:["Merksatz"],sourceRefs:["src-1"]}],
          glossary:[{term:"Testbegriff",definition:"Testdefinition",topicId:"topic-1"}],
          questions:[{id:"q-1",topicId:"topic-1",type:"flashcard",difficulty:"easy",prompt:"Was ist der Testbegriff?",answer:"Eine Testdefinition.",explanation:"Weil dies die angegebene Definition ist.",options:[],correctIndex:null,sourceRef:"src-1"}],
          exams:[{id:"exam-1",title:"Grundlagenprüfung",durationMinutes:10,passPercent:50,questionIds:["q-1"],instructions:"Ohne Unterlagen bearbeiten."}]
        }))
      });
      await page.waitForFunction(()=>JSON.parse(localStorage.getItem("mindlessly1")||"{}").study?.projects?.some(project=>project.name==="Import-Testmodul"),null,{timeout:5000}).catch(async error=>{
        const debug=await page.evaluate(()=>({body:document.body.innerText.slice(-3000),status:document.querySelector("#ls-import-status")?.textContent,input:document.querySelector("#ls-set-file")?.outerHTML,selectedProject:typeof P!=="undefined"?P:"P unavailable",activeView:typeof activeView!=="undefined"?activeView:"unknown",rendered:typeof views!=="undefined"?String(views.Studium()).includes("Import-Testmodul"):"views unavailable"}));
        throw new Error("Learning set import did not persist: "+JSON.stringify(debug)+"; "+error.message);
      });
      assert.match(await page.locator("body").innerText(),/Import-Testmodul/,"Imported project should be shown in Studium");
      const importedProjectCard=page.locator('[data-learning-action="open-project"]').filter({hasText:"Import-Testmodul"});
      if(await importedProjectCard.count()) await importedProjectCard.click();
      await page.getByRole("heading",{name:"Import-Testmodul",level:1}).waitFor();
      await page.getByRole("heading",{name:"Deine Lerninhalte"}).waitFor();
      assert.equal(await page.locator(".ls-project-actions-grid .ls-project-action").count(),3,"Project page should show only three primary learning actions");
      assert.equal(await page.locator(".ls-game-progress").count(),0,"Project overview should not show XP or gamification blocks");
      assert.equal(await page.locator(".ls-project-topic").count(),1,"Imported lessons should be grouped under their canonical topic, not section headings");
      await page.locator(".ls-project-topic summary").click();
      await page.locator('[data-content-open="0"]').waitFor();
      await page.getByRole("heading",{name:"Deine Lerninhalte"}).waitFor();
      await page.locator('[data-content-open="0"]').click();
      await page.getByRole("heading",{name:"Einführung: Überblick und Lernziele",level:1}).waitFor();
      await page.getByText("Eine kurze Einführung").waitFor();
      await page.locator('[data-chapter-action="start-quiz"]').click();
      await page.getByRole("heading",{name:"Kurze Wiederholung",level:2}).waitFor();
      await page.getByRole("heading",{name:"Was ist der Testbegriff?",level:3}).waitFor();
      await page.locator("#ls-chapter-reflection").fill("Eine Testdefinition.");
      await page.locator('[data-chapter-action="reveal"]').click();
      await page.getByText("Eine Testdefinition.",{exact:true}).last().waitFor();
      await page.locator("#ls-chapter-reflection").fill("Die Kernaussage ist, dass Führung Orientierung und Zusammenarbeit ermöglicht.");
      const savedDraft=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        return state.study?.projects?.find(project=>project.name==="Import-Testmodul")?.chapterLearningProgress?.["content-1"]?.chapterReviews?.["0"]?.answer;
      });
      assert.equal(savedDraft,"Die Kernaussage ist, dass Führung Orientierung und Zusammenarbeit ermöglicht.","Open chapter-review answers must autosave while typing");
      await page.locator('[data-chapter-action="reveal"]').click();
      await page.waitForFunction(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        const project=state.study?.projects?.find(project=>project.name==="Import-Testmodul");
        return project?.chapterLearningProgress?.["content-1"]?.chapterReviews?.["0"]?.revealed===true;
      });
      await page.getByText("Musterantwort / Kernpunkte").waitFor(); 
      await page.locator('[data-chapter-action="rate"][data-rating="2"]').click();
      const savedReview=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        return state.study?.projects?.find(project=>project.name==="Import-Testmodul")?.chapterLearningProgress?.["content-1"]?.chapterReviews?.["0"];
      });
      assert.equal(savedReview?.revealed,true,"The learner's answer comparison must persist");
      assert.equal(savedReview?.rating,2,"The learner's self-rating must persist");
      await page.locator("#ls-chapter-reflection").fill("Ich überarbeite meine Erklärung und ergänze ein Beispiel.");
      await page.locator('[data-chapter-action="reveal"]').waitFor();
      await page.getByText("Musterantwort / Kernpunkte").waitFor({state:"detached"});
      assert.equal(await page.locator('[data-chapter-action="continue"]').isDisabled(),true,"Changing an answer must invalidate its previous self-assessment");
      await page.locator("#ls-chapter-reflection").fill("Die Kernaussage ist, dass Führung Orientierung und Zusammenarbeit ermöglicht.");
      await page.locator('[data-chapter-action="reveal"]').click();
      await page.locator('[data-chapter-action="rate"][data-rating="2"]').click();
      const savedQuizProgress=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        return state.study?.projects?.find(project=>project.name==="Import-Testmodul")?.chapterLearningProgress?.["content-1"];
      });
      assert.equal(savedQuizProgress?.chapterIndex,0,"The current chapter must be saved");
      assert.equal(savedQuizProgress?.stage,"quiz","The review checkpoint must be saved before continuing");
      await page.locator('[data-chapter-action="continue"]').click();
      await page.getByRole("heading",{name:"Definition",level:1}).waitFor();
      const savedNextChapter=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        return state.study?.projects?.find(project=>project.name==="Import-Testmodul")?.chapterLearningProgress?.["content-1"];
      });
      assert.equal(savedNextChapter?.chapterIndex,1,"The next chapter position must persist");
      assert.equal(savedNextChapter?.completed?.[0],true,"The introduction completion must persist");
      await page.getByText("Ein Testinhalt").waitFor();
      const importedSet=await page.evaluate(()=>{
        const state=JSON.parse(localStorage.getItem("mindlessly1")||"{}");
        return state.study?.projects?.find(project=>project.name==="Import-Testmodul")?.learningSet||null;
      });
      assert.equal(importedSet?.content?.[0]?.title,"Einführung","Imported learning content should persist in the existing project store");
      assert.equal(importedSet?.exams?.[0]?.id,"exam-1","Imported exam definitions should persist in the existing project store");
    });
    await t.test("offline reload works after service-worker installation",async()=>{
      await page.goto(origin,{waitUntil:"domcontentloaded"});await page.evaluate(async()=>{await navigator.serviceWorker.ready});
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await page.evaluate(()=>window.pdfReady);
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await context.setOffline(true);await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.evaluate(()=>window.pdfReady);
      assert.equal(await page.title(),"Mindlessly");assert.equal(await page.evaluate(()=>!!window.pdfjsLib?.getDocument),true);
      const cachedLearningModules=await page.evaluate(async()=>Promise.all(["./lib/learning-process-redesign.js","./lib/czech-learning.js"].map(async path=>{const response=await fetch(path);return{path,ok:response.ok,bytes:(await response.text()).length}})));
      assert.ok(cachedLearningModules.every(item=>item.ok&&item.bytes>1000),"Both learning modules must be available from the offline cache");
      await context.setOffline(false);
    });
    await t.test("no uncaught browser JavaScript errors",async()=>{assert.deepEqual(errors,[])});
  }finally{await context.close()}
});
