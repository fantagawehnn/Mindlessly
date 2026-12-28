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
  page.on("pageerror",error=>errors.push(error.message));
  const response=await page.goto(origin,{waitUntil:"domcontentloaded"});
  assert.equal(response?.status(),200,"App entry point must be served successfully");
  await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
  await page.waitForFunction(()=>window.JSZip?.loadAsync);
  await page.evaluate(()=>window.pdfReady);
  await page.waitForFunction(()=>window.pdfjsLib?.getDocument);
  return{context,page,errors};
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
      await page.locator('.subnav button[data-subview="Čeština"]').click();
      assert.equal(await page.locator('.subnav button[aria-current="page"]').textContent(),"Tschechisch");
      await page.locator(".cz-hub-progress").waitFor();
      assert.equal(await page.locator(".cz-hub-stats").count(),0,"Repeated progress tiles should be removed");
      assert.equal(await page.locator(".cz-hub-progress-grid > div").count(),3,"Learning progress should show only three non-duplicated metrics");
      assert.equal(await page.locator(".cz-hub-achievements").count(),0,"Duplicate achievement copy should be removed");
      await page.locator(".cz-hub-review [data-cz-open=\"words\"]").waitFor();
      assert.equal(await page.locator(".cz-hub-review h2").count(),0,"The next action should not be surrounded by explanatory text");
      await page.locator("#cz-words").waitFor();
      await page.locator("#cz-theory").waitFor();
      await page.locator("#cz-practice").waitFor();
      assert.match(await page.locator("#cz-practice summary").textContent(),/\d+\s*\/\s*\d+/);
      await page.locator('.subnav button[data-subview="Studium"]').click();
      assert.equal(await page.locator('.subnav button[aria-current="page"]').textContent(),"Lernprojekte");
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.getByRole("heading",{name:"Bibliothek"}).waitFor();
      await page.locator("#library-search").waitFor();
      assert.equal(await page.locator(".library-stats").count(),0,"The archive should not repeat counts already shown by the result summary");
      assert.equal(await page.locator(".library-language-bridge").count(),0,"The library is a personal archive, not a second language dashboard");
      await page.locator("#library-add details.library-optional-fields").waitFor({state:"attached"});
      await page.locator("#library-add > summary").click();
      await page.locator("#ktitle").fill("Test Book Cover");
      await page.locator("#kauthor").fill("Test Author");
      await page.locator("#kform button[type=submit]").click();
      await page.locator(".library-media-card.book .library-cover").waitFor();
      assert.equal(await page.locator(".library-media-card.book h3").textContent(),"Test Book Cover","Books should appear as cover-led library cards");
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".profile-hero").waitFor();
      assert.ok(await page.locator(".profile-hero").evaluate(el=>el.getBoundingClientRect().height<80),"Profile heading should stay compact");
      assert.equal(await page.locator(".profile-section").filter({hasText:"App & Offline"}).locator("h3").count(),0,"App settings should not include redundant explanations");
      assert.equal(await page.locator(".profile-section").filter({hasText:"App & Offline"}).locator(".profile-tool-row").first().isVisible(),false,"App actions should stay inside the collapsed section");
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('.subnav button[data-subview="Čeština"]').click();
      await page.locator(".cz-hub-progress").waitFor();
      assert.ok(await page.locator(".cz-hub-progress").evaluate(el=>el.getBoundingClientRect().height>100),"Learning progress should be visible as a real section");
      assert.equal(await page.locator(".cz-hub-hero").count(),0,"Learning should start with the actual learning controls, not an explanatory hero");
      await page.goBack();
      await page.goBack();
      await page.goBack();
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
      }
    });
    await t.test("new tab experience: dashboard, magazine, impulses and book catalogue",async()=>{
      await page.route("https://de.wikipedia.org/w/api.php**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({query:{search:[{pageid:12345,title:"Superkompensation",snippet:"Ein Begriff aus der Trainingswissenschaft."}]}})}));
      await page.route("https://de.wikipedia.org/api/rest_v1/page/summary/**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({extract:"Superkompensation beschreibt eine Anpassungsreaktion nach einer Belastung.",content_urls:{desktop:{page:"https://de.wikipedia.org/wiki/Superkompensation"}}})}));
      await page.route("https://openlibrary.org/search.json**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({docs:[{key:"/works/OL123W",title:"Test Book",author_name:["Test Author"],first_publish_year:2020,subject:["Psychology"]}]})}));
      await page.route("https://api.crossref.org/works**",route=>route.fulfill({status:200,contentType:"application/json",body:JSON.stringify({message:{items:[{DOI:"10.1000/test-doi",title:["Training adaptation and recovery"],author:[{given:"Alex",family:"Example"}],published:{"date-parts":[[2025]]}, "container-title":["Journal of Sport Science"],URL:"https://doi.org/10.1000/test-doi"}]}})}));
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".social-greeting").waitFor();
      assert.equal(await page.locator(".header-progress-track").count(),0,"The unexplained colored header bar should be removed");
      assert.match(await page.locator("#hd").textContent(),/Tagesziel/,"Header progress must be labelled in plain language");
      const firstImpulse=(await page.locator(".social-feature h3").textContent())?.trim();
      await page.reload({waitUntil:"domcontentloaded"});
      await page.locator("#boot").waitFor({state:"hidden",timeout:10000});
      await page.locator(".social-greeting").waitFor();
      const nextImpulse=(await page.locator(".social-feature h3").textContent())?.trim();
      assert.notEqual(nextImpulse,firstImpulse,"A fresh app session should rotate the home recommendation");
      assert.equal(await page.locator(".social-topics").count(),0,"Start should not show topic chips that all lead to the same destination");
      assert.equal(await page.locator(".social-stats").count(),0,"Start should not repeat a dashboard of zero or profile metrics");
      await page.locator(".social-feature").waitFor();
      await page.locator(".social-quick.word").waitFor();
      await page.locator(".social-search #globalSearch").waitFor();
      await page.locator("#globalSearch").fill("Superkompensation");
      await page.locator("#globalSearchResults").getByRole("button",{name:/Superkompensation/}).waitFor();
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await page.locator(".discover-feed").waitFor();
      assert.equal(await page.locator(".feed-intro,.discover-feed-head,.feed-source-note").count(),0,"Discover should not add explanatory copy around the learning content");
      assert.equal(await page.locator(".czech-bridge").count(),0,"Discover should not repeat the separate Czech learning bridge; Czech practice is integrated into the feed");
      assert.equal(await page.locator(".language-feed-card").count(),0,"The daily Czech word should not be duplicated in Discover");
      assert.equal(await page.locator(".discover-feed").getByText("WORT DES TAGES").count(),0,"Discover should not repeat the Start daily word label");
      await page.locator('[data-feed-filter="Wissen"]').first().evaluate(el=>el.click());
      assert.ok(await page.locator(".discover-feed section[data-c]").count()>0,"The Wissen filter should show knowledge cards");
      await page.locator('[data-feed-filter="Sport"]').first().evaluate(el=>el.click());
      const sportCards=page.locator(".discover-feed section[data-c]");
      assert.ok(await sportCards.count()>0,"Sport filter should show matching knowledge cards");
      assert.equal(await sportCards.evaluateAll(nodes=>nodes.every(node=>node.dataset.topic==="Sport")),true,"Sport filter must not include other topics");
      const feedScroll=await page.locator("#m").evaluate(el=>({scrollHeight:el.scrollHeight,clientHeight:el.clientHeight,overflowY:getComputedStyle(el).overflowY}));
      assert.ok(feedScroll.scrollHeight>feedScroll.clientHeight,"Discover feed should have a scrollable full document");
      assert.equal(feedScroll.overflowY,"auto","Discover must scroll in the main content area");
      await page.locator(".discover-feed section[data-c]").last().scrollIntoViewIfNeeded();
      assert.ok(await page.locator("#m").evaluate(el=>el.scrollTop>0),"The bottom of Discover must be reachable by scrolling");
      await page.locator('[data-feed-filter="Alle"]').evaluate(el=>el.click());
      const feedPosition=await page.locator("#m").evaluate(el=>{el.scrollTop=Math.min(240,Math.max(0,el.scrollHeight-el.clientHeight));return el.scrollTop});
      assert.ok(feedPosition>0,"Feed should provide a meaningful scroll position to restore");
      await page.locator('[data-discover-mode="archive"]').evaluate(el=>el.click());
      await page.locator('#discover-root [data-tab="Feed"]').waitFor();
      const archivePosition=await page.locator("#m").evaluate(el=>{el.scrollTop=Math.min(160,Math.max(0,el.scrollHeight-el.clientHeight));return el.scrollTop});
      await page.locator('[data-discover-mode="feed"]').evaluate(el=>el.click());
      await page.locator(".discover-feed").waitFor();
      await page.waitForFunction(expected=>Math.abs(document.querySelector("#m").scrollTop-expected)<=1,feedPosition);
      await page.locator('[data-discover-mode="archive"]').evaluate(el=>el.click());
      await page.locator('#discover-root [data-tab="Feed"]').waitFor();
      await page.waitForFunction(expected=>Math.abs(document.querySelector("#m").scrollTop-expected)<=1,archivePosition);
      assert.ok(archivePosition>0,"Archive should provide a meaningful scroll position to restore");
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.locator(".profile-hub").waitFor();
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await page.locator('#discover-root [data-tab="Feed"]').waitFor();
      await page.waitForFunction(expected=>Math.abs(document.querySelector("#m").scrollTop-expected)<=1,archivePosition);
      assert.equal(await page.locator('#nav button[data-route="Entdecken"]').getAttribute("aria-current"),"page","Returning from another tab should restore Discover as the active navigation item");
      await page.locator("#discover-root .md-tabs").waitFor();
      assert.equal(await page.locator("#discover-root [data-tab]").count(),3,"Discover archive should have only Feed, Books and saved content");
      assert.equal(await page.locator("#discover-root .md-feed-stream .md-impulse").count(),5,"Feed should include the five editorial learning impulses without a separate duplicate impulse tab");
      await page.locator('[data-interest="Sport"]').click();
      assert.equal(await page.locator('[data-interest="Sport"]').getAttribute("aria-pressed"),"true");
      await page.locator("[data-sort=\"title\"]").click();
      assert.equal(await page.locator("[data-sort=\"title\"]").getAttribute("class"),"active");
      await page.locator("[data-sort=\"newest\"]").click();
      await page.locator("[data-personal-feed]").click();
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.getByRole("heading",{name:"Training adaptation and recovery"}).waitFor();
      await page.waitForFunction(()=>document.querySelector("#discover-root [data-status]")?.textContent.includes("passende Beiträge aus 1 Themenbereichen gefunden"));
      await page.locator('[data-search]').fill("Superkompensation");
      await page.locator('[data-search-go]').click();
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.locator('[data-read="wiki-12345"]').click();
      await page.getByText("Superkompensation beschreibt eine Anpassungsreaktion").first().waitFor();
      await page.locator('[data-save="wiki-12345"]').first().click();
      await page.locator('[data-search]').fill("training recovery");
      await page.locator('[data-research-go]').click();
      await page.getByRole("heading",{name:"Training adaptation and recovery"}).waitFor();
      await page.getByText("Forschung · Crossref").waitFor();
      await page.locator('[data-save="crossref-10-1000-test-doi"]').first().click();
      await page.locator('[data-tab="Feed"]').click();
      await page.locator("#discover-root .md-feed-stream .md-impulse").first().waitFor();
      await page.locator('[data-save="imp-03"]').first().click();
      await page.locator('[data-tab="Bücher"]').click();
      await page.locator(".md-book-list .md-book").first().waitFor();
      await page.getByText("Wissenswerte Zusammenfassung lesen").first().click();
      await page.getByText("James Clear beschreibt Gewohnheiten als wiederkehrende Verhaltensmuster").waitFor();
      await page.locator('[data-book-search]').fill("Test Book");
      await page.locator('[data-book-go]').click();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await page.locator('[data-save="ol--works-OL123W"]').first().click();
      await page.locator('[data-tab="Gespeichert"]').click();
      await page.locator("#discover-root .md-section").waitFor();
      await page.getByRole("heading",{name:"Superkompensation"}).waitFor();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await page.getByRole("heading",{name:"Anpassung entsteht in der Erholung"}).waitFor();
      await context.setOffline(true);
      await page.locator('[data-tab="Bücher"]').click();
      await page.getByRole("heading",{name:"Test Book"}).waitFor();
      await page.locator('[data-tab="Feed"]').click();
      await page.getByText("Superkompensation beschreibt eine Anpassungsreaktion").first().waitFor();
      await context.setOffline(false);
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.getByRole("heading",{name:"Bibliothek"}).waitFor();
      await page.locator("#library-search").waitFor();
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.getByRole("heading",{name:"Profil"}).waitFor();
    });
    await t.test("Czech daily learning appears across the app",async()=>{
      await page.locator('#nav button[data-route="Feed"]').click();
      await page.locator(".social-quick.word").waitFor();
      await page.locator("#globalSearch").fill("Genitiv");
      await page.getByRole("button",{name:/Genitiv/}).first().waitFor();
      await page.locator('#nav button[data-route="Entdecken"]').click();
      const feedMode=page.locator('[data-discover-mode="feed"]');
      if(await feedMode.count())await feedMode.evaluate(el=>el.click());
      await page.locator(".discover-feed").waitFor();
      assert.equal(await page.locator(".language-feed-card").count(),0,"The daily word is shown on Start only, not repeated in Discover");
      await page.locator(".discover-feed section[data-wq], .discover-feed section[data-czgcard]").first().waitFor();
      await page.locator('[data-discover-mode="archive"]').evaluate(el=>el.click());
      await page.locator("#discover-root").waitFor();
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('.subnav button[data-subview="Studium"]').click();
      await page.locator(".czech-bridge").waitFor();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      assert.equal(await page.locator(".czech-bridge").count(),0,"The library must not repeat Czech learning progress");
      await page.locator('#nav button[data-route="Profil"]').click();
      await page.getByRole("heading",{name:"Profil"}).waitFor();
      assert.equal(await page.locator(".czech-bridge").count(),0,"Profile should not repeat the Czech learning bridge");
      await page.locator(".profile-section").filter({hasText:"Einstellungen"}).waitFor();
    });
    await t.test("Czech vocabulary create, persist and delete",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('.subnav button[data-subview="Čeština"]').click();
      await page.locator('#cz-words > summary').click();
      await page.locator("#czword").fill("zkouška");await page.locator("#czmeaning").fill("Prüfung");
      await page.locator("#czpron").fill("skouschka");await page.locator("#czexample").fill("Zkouška je zítra.");
      await page.locator("#czadd button[type=submit]").click();
      await page.locator('#cz-words > summary').click();
      await page.locator("[data-czdel=\"zkouška\"]").waitFor();
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('.subnav button[data-subview="Čeština"]').click();
      await page.locator('#cz-words > summary').click();
      await page.locator("[data-czdel=\"zkouška\"]").waitFor();
      page.once("dialog",dialog=>dialog.accept());await page.locator('[data-czdel="zkouška"]').click();
      await page.locator('#cz-words > summary').click();
      await page.getByText("Du hast noch keine eigenen Wörter hinzugefügt.").waitFor();
    });
    await t.test("Czech grammar answer is stored",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('#cz-practice > summary').click();
      await page.locator('[data-czg="byt1"][data-choice="0"]').click();
      assert.match(await page.locator('[data-czgcard="byt1"] .fb').textContent(),/Richtig/);
      assert.equal(await page.locator(".cz-hub-progress-grid b").nth(2).textContent(),"100 %","Grammar accuracy should update immediately after a correct answer");
      assert.match(await page.locator("#cz-practice summary").textContent(),/1\s*\/\s*\d+/,"The grammar section counter should update immediately");
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator('.subnav button[data-subview="Čeština"]').click();
      await page.locator('#cz-practice > summary').click();
      assert.match(await page.locator('[data-czgcard="byt1"] .fb').textContent(),/Richtig/);
    });
    await t.test("knowledge library create, search, edit and delete",async()=>{
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator('#library-add > summary').click();
      await page.locator("#ktitle").fill("E2E Testbuch");await page.locator("#kauthor").fill("Test Author");
      await page.locator("#kyear").fill("2026");await page.locator("#kurl").fill("https://example.com/book");
      await page.locator("#ksummary").fill("Zusammenfassung für den Browser-Test");await page.locator("#knotes").fill("Persönliche Testnotiz");
      await page.locator("#kform button[type=submit]").click();await page.getByRole("heading",{name:"E2E Testbuch"}).waitFor();
      await page.locator("#library-search").fill("Testbuch");await page.getByRole("heading",{name:"E2E Testbuch"}).waitFor();
      assert.match(await page.locator("#library-results-summary").textContent(),/1 von \d+ Einträgen gefunden/);
      await page.locator("#library-filter").selectOption("book");
      await page.locator("#library-notes-only").check();
      assert.match(await page.locator("#library-results-summary").textContent(),/1 von \d+ Einträgen gefunden/);
      await page.locator("#library-notes-only").uncheck();
      assert.match(await page.locator("#library-results-summary").textContent(),/1 von \d+ Einträgen gefunden/);
      await page.locator("#library-search").fill("does-not-exist");
      await page.getByText("Keine passenden Einträge gefunden. Prüfe Suchbegriff oder Filter.").waitFor();
      await page.locator("#library-clear").click();
      await page.getByRole("heading",{name:"E2E Testbuch"}).waitFor();
      await page.locator("#library-search").fill("Testbuch");
      await page.getByRole("article").filter({hasText:"E2E Testbuch"}).locator("[data-kedit]").click();await page.locator("#ktitle").fill("E2E Testbuch bearbeitet");
      await page.locator("#kform button[type=submit]").click();await page.getByRole("heading",{name:"E2E Testbuch bearbeitet"}).waitFor();
      const testEntry=page.getByRole("article").filter({hasText:"E2E Testbuch bearbeitet"});page.once("dialog",dialog=>dialog.accept());await testEntry.getByLabel("Eintrag löschen").click();
      await page.getByRole("heading",{name:"E2E Testbuch bearbeitet"}).waitFor({state:"detached"});
    });
    await t.test("discover saved content is added to the personal knowledge library",async()=>{
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await page.locator('[data-discover-mode="archive"]').evaluate(el=>el.click());
      await page.locator('#discover-root [data-tab="Feed"]').click();
      const psychology=page.locator('#discover-root [data-interest="Psychologie"]');if(await psychology.getAttribute("aria-pressed")!=="true")await psychology.click();
      await page.locator('#discover-root [data-tab="Feed"]').click();
      await page.locator('#discover-root [data-save="imp-01"]').click();
      await page.locator('#discover-root [data-tab="Bücher"]').click();
      await page.locator('#discover-root [data-save="seed-atomic-habits"]').click();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      await page.locator("#library-search").waitFor();
      await page.getByRole("heading",{name:"Warum Wiederholung allein nicht genügt"}).waitFor();
      assert.match(await page.locator('#library-knowledge-list').textContent(),/Beim Lernen ist es hilfreich/);
      await page.getByRole("heading",{name:"Die 1%-Methode"}).waitFor();
      await page.locator('#nav button[data-route="Entdecken"]').click();
      await page.locator('[data-discover-mode="feed"]').evaluate(el=>el.click());
      await page.locator('.discover-feed section[data-c] button[data-a="save"]:not(.on)').first().click();
      await page.locator('#nav button[data-route="Sammlung"]').click();
      const feedNote=page.locator("#library-feed-list .library-entry-tools").first();
      await feedNote.waitFor();
      assert.equal(await feedNote.locator("textarea[data-note]").isVisible(),false,"Feed notes should stay hidden until requested");
      await feedNote.locator("summary").click();
      await feedNote.locator("textarea[data-note]").fill("Merke ich mir");
      await feedNote.locator("input[data-tag]").fill("Lernen");
      await page.reload({waitUntil:"domcontentloaded"});await page.locator("#boot").waitFor({state:"hidden"});
      await page.locator("#nav button[data-route=\"Sammlung\"]").click();
      const reopenedNote=page.locator("#library-feed-list .library-entry-tools").first();
      await reopenedNote.locator("summary").click();
      assert.equal(await reopenedNote.locator("textarea[data-note]").inputValue(),"Merke ich mir","Notes must persist after reload");
      assert.equal(await reopenedNote.locator("input[data-tag]").inputValue(),"Lernen","Tags must persist after reload");
    });
    await t.test("study project creation and deletion",async()=>{
      await page.locator('#nav button[data-route="Lernen"]').click();
      await page.locator('.subnav button[data-subview="Studium"]').click();await page.locator("#pn").fill("Browser-Testprojekt");
      await page.locator('[data-u="new"]').click();await page.getByRole("heading",{name:"Browser-Testprojekt"}).waitFor();
      assert.equal(await page.locator("#up").count(),1,"Study document upload must be available");
      await page.locator('[data-u="drop"]').click();await page.locator('[data-u="drop"]').click();await page.locator("#pn").waitFor();
      assert.equal(await page.getByRole("heading",{name:"Browser-Testprojekt"}).count(),0);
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
      await page.locator(".profile-section").filter({hasText:"Backup"}).locator("> summary").click();
      const downloadPromise=page.waitForEvent("download");await page.getByRole("button",{name:"Sicherung herunterladen"}).click();
      const download=await downloadPromise,path=await download.path();assert.ok(path,"Backup download should produce a file");
      const backup=await readFile(path,"utf8"),parsed=JSON.parse(backup);
      assert.ok(parsed.knowledge?.items?.some(item=>item.title==="Sicherungs-Testeintrag"));
      assert.ok(parsed.study&&typeof parsed.study==="object","Backup must include Study Guide data");
      assert.ok(Array.isArray(parsed._files),"Backup must include an embedded file list");
      const failedBackup=JSON.parse(backup);
      failedBackup.study.projects.push({id:"partial-restore-marker",name:"Darf nicht übernommen werden"});
      failedBackup._files=[["broken-original.bin","data:application/octet-stream;base64,QQ=="]];
      const failedContext=await browser.newContext(),failedPage=await failedContext.newPage();
      await failedPage.goto(origin,{waitUntil:"domcontentloaded"});await failedPage.locator("#boot").waitFor({state:"hidden"});
      await failedPage.locator("nav button").filter({hasText:"Profil"}).click();
      await failedPage.locator(".profile-section").filter({hasText:"Backup"}).locator("> summary").click();
      await failedPage.evaluate(()=>{const original=window.fetch;window.fetch=async(url,...args)=>String(url).startsWith("data:")?Promise.reject(new Error("simulierter Dateifehler")):original(url,...args)});
      await failedPage.locator("#imp").setInputFiles({name:"broken-mindlessly-backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(failedBackup))});
      await failedPage.locator("#pop").waitFor({state:"visible",timeout:5000});
      await failedPage.locator('#pop [data-u="impok"]').click();
      await failedPage.getByText(/Wiederherstellung abgebrochen/).waitFor({timeout:5000});
      await failedPage.locator('#nav button[data-route="Lernen"]').click();
      await failedPage.locator('.subnav button[data-subview="Studium"]').click();
      assert.equal(await failedPage.getByRole("button",{name:"Darf nicht übernommen werden"}).count(),0,"A failed file read must not merge any part of the backup");
      await failedContext.close();
      const other=await browser.newContext(),restorePage=await other.newPage();
      await restorePage.goto(origin,{waitUntil:"domcontentloaded"});await restorePage.locator("#boot").waitFor({state:"hidden"});
      await restorePage.locator("nav button").filter({hasText:"Profil"}).click();
      await restorePage.locator(".profile-section").filter({hasText:"Backup"}).locator("> summary").click();
      await restorePage.locator("#imp").setInputFiles({name:"mindlessly-test-backup.json",mimeType:"application/json",buffer:Buffer.from(backup)});
      await restorePage.locator("#pop").waitFor({state:"visible",timeout:5000});
      await restorePage.locator("#pop [data-u=\"impok\"]").click();
      await restorePage.waitForFunction(()=>document.querySelector("#sync")?.textContent.includes("Sicherung eingelesen"),null,{timeout:10000});
      await restorePage.locator('#nav button[data-route="Sammlung"]').click();
      await restorePage.locator("#library-search").waitFor();
      await restorePage.locator("#library-knowledge-section > summary").click();
      await restorePage.getByRole("heading",{name:"Sicherungs-Testeintrag"}).waitFor();await other.close();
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
      await context.setOffline(false);
    });
    await t.test("no uncaught browser JavaScript errors",async()=>{assert.deepEqual(errors,[])});
  }finally{await context.close()}
});
