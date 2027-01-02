import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root=process.cwd();
const html=readFileSync(join(root,"index.html"),"utf8");
const sw=readFileSync(join(root,"sw.js"),"utf8");

test("structured knowledge database enriches legacy cards with taxonomy, search and source quality",()=>{
  const source=readFileSync(join(root,"lib/knowledge-base-v1.js"),"utf8");
  assert.doesNotThrow(()=>new vm.Script(source,{filename:"lib/knowledge-base-v1.js"}));
  const rows=[
    {i:1,t:"Sport",k:"Studie",n:2,h:"Laktat und Trainingssteuerung",q:"Warum ist Laktat nutzbar?",x:"Laktat dient als Energieträger.",e:"Im Training beobachten.",m:"Individuelle Unterschiede.",s:"Brooks (2018), Cell Metabolism",f:"Was ist Laktat?",a:["Energieträger","Abfall"]},
    {i:2,t:"Psychologie",k:"Grundlagen",n:1,h:"Gewohnheiten gestalten",q:"Wie werden Gewohnheiten leichter?",x:"Die Umgebung beeinflusst Verhalten.",e:"Lege Material bereit.",m:"Kontext zählt.",s:"Wood & Rünger (2016)",f:"Was beeinflusst Verhalten?",a:["Umgebung","Zufall"]},
    {i:3,t:"Wissen",k:"Studie",n:2,h:"Kohlenhydrate im Sport",q:"Wann sind Kohlenhydrate wichtig?",x:"Kohlenhydrate unterstützen intensive Belastungen.",e:"Verpflegung an Belastung anpassen.",m:"Bedarf ist individuell.",s:"Burke et al. (2011)",f:"Wofür sind Kohlenhydrate relevant?",a:["Intensive Belastung","Nur Schlaf"]},
    {i:4,t:"Business",k:"Grundlagen",n:3,h:"Kosten und Nutzen",q:"Was ist ein Zielkonflikt?",x:"Mehrere Ziele konkurrieren um Ressourcen.",e:"Prioritäten offenlegen.",m:"Kontextabhängig.",s:"",f:"Was konkurriert?",a:["Ziele","Farben"]}
  ];
  const sandbox={window:{MindlesslyKnowledgeRows:rows}};
  vm.runInNewContext(source,sandbox);
  const kb=sandbox.window.MindlesslyKnowledgeBase;
  assert.ok(kb);
  assert.equal(kb.version,1);
  assert.equal(kb.records.length,4);
  assert.equal(kb.getByLegacyId(1).primaryCategoryId,"sportwissen");
  assert.equal(kb.getByLegacyId(1).topicAreaId,"sport-bewegung-leistung");
  assert.equal(kb.getByLegacyId(2).topicAreaId,"mensch-denken-verhalten");
  assert.equal(kb.getByLegacyId(3).topicAreaId,"ernaehrung-lebensmittel-kulinarik");
  assert.equal(kb.getByLegacyId(4).sourceStatus,"missing");
  assert.equal(kb.getById("knowledge-001").i,1);
  assert.equal(kb.search("kohlenhydrate")[0].i,3);
  assert.equal(kb.getAll({topicAreaId:"sport-bewegung-leistung"}).length,1);
  assert.equal(kb.getAll({sourceStatus:"missing"}).length,1);
  assert.equal(kb.stats().total,4);
  assert.equal(kb.validate().valid,false);
  assert.ok(kb.validate().issues.some(issue=>issue.code==="missing-source"));
  assert.equal(kb.primaryCategories.length,7);
  assert.equal(kb.topicAreas.length,21);
  const personal=kb.classify({type:"video",title:"Trainingssteuerung im Kanu",summary:"Laktat und Belastungssteuerung im Training",url:"https://example.org/video"});
  assert.equal(personal.primaryCategoryId,"sportwissen");
  assert.equal(personal.topicAreaId,"sport-bewegung-leistung");
  assert.equal(personal.sourceStatus,"unverified-link");
});

test("knowledge database is loaded before feed classification and included in offline cache",()=>{
  assert.ok(html.includes("window.MindlesslyKnowledgeRows=C"));
  assert.ok(html.includes('lib/knowledge-base-v1.js'));
  assert.ok(sw.includes('"lib/knowledge-base-v1.js"'));
  assert.match(sw,/const VERSION="mindlessly-v76-knowledge-and-sport-sources"/);
  const feed=readFileSync(join(root,"lib/feed-intelligence-v1.js"),"utf8");
  assert.match(feed,/topicAreaId:item\?\.topicAreaId/);
  assert.match(feed,/dataset\.feedTopicArea/);
});


test("all editorial knowledge cards and quiz questions work independently",()=>{
  const declaration=html.indexOf("const C=`");
  const terminator=html.indexOf("`.split('\\n')",declaration);
  assert.ok(declaration>=0 && terminator>declaration,"legacy knowledge dataset must be discoverable");
  const dataset=html.slice(declaration+"const C=`".length,terminator);
  const rows=dataset.split("\n").filter(line=>line.trim()).map((line,index)=>{
    const fields=line.split("|");
    assert.ok(fields.length>=11,`card ${index+1} must contain all legacy fields`);
    return {i:index+1,t:fields[0],k:fields[1],n:Number(fields[2]),h:fields[3],q:fields[4],x:fields[5],e:fields[6],m:fields[7],s:fields[8],f:fields[9],a:fields[10].split(";"),sourceUrl:fields[11]||"",topicAreaId:fields[12]||""};
  });
  const source=readFileSync(join(root,"lib/knowledge-base-v1.js"),"utf8");
  const sandbox={window:{MindlesslyKnowledgeRows:rows}};
  vm.runInNewContext(source,sandbox);
  const kb=sandbox.window.MindlesslyKnowledgeBase;
  assert.equal(rows.length,141,"the full editorial dataset must be checked");
  assert.match(rows[73].s,/Thomas, Erdman & Burke \(2016\)/,"card 74 citation must match its linked Nutrition and Athletic Performance record");
  assert.doesNotMatch(rows[73].s,/IOC Consensus Statement/,"card 74 must not imply a second unlinked source");
  assert.match(rows[80].s,/Fullagar et al\. \(2014\)/,"card 81 must use the indexed publication year");
  assert.match(rows[116].s,/Kirschen, Jones & Hale \(2018\)/,"card 117 citation must match PMID 29944513");
  assert.equal(rows[116].sourceUrl,"https://pubmed.ncbi.nlm.nih.gov/29944513/");
  const sportSourceLinks={"60":"https://doi.org/10.1249/mss.0b013e318279a10a","61":"https://doi.org/10.1007/s40279-014-0253-z","62":"https://doi.org/10.1519/00124278-200102000-00019","63":"https://doi.org/10.1249/mss.0b013e318279a10a","64":"https://doi.org/10.1007/s40279-014-0253-z","69":"https://doi.org/10.1016/j.cmet.2018.03.008","70":"https://doi.org/10.1113/jphysiol.2007.143834","72":"https://doi.org/10.1007/s40279-017-0835-7","73":"https://doi.org/10.1123/ijspp.2017-0759","75":"https://doi.org/10.1186/s12970-017-0177-8","76":"https://doi.org/10.1136/bjsports-2023-106994","77":"https://doi.org/10.1016/j.jand.2015.12.006","78":"https://doi.org/10.1016/j.jand.2015.12.006","79":"https://doi.org/10.1249/mss.0b013e31802ca597","80":"https://doi.org/10.1136/bjsports-2018-099027","82":"https://doi.org/10.1123/ijspp.2017-0759"};
  for(const [id,url] of Object.entries(sportSourceLinks)){assert.equal(rows[Number(id)-1].sourceUrl,url,"card "+id+" must retain its DOI source link");assert.equal(kb.getByLegacyId(Number(id)).source.url,url,"card "+id+" must expose its DOI source link");assert.equal(kb.getByLegacyId(Number(id)).sourceStatus,"unverified-link","card "+id+" must remain conservatively unverified");}
  assert.match(rows[72-1].s,/Blagrove et al\. \(2017\)/,"card 72 publication year must match its source");
  const topicAssignments={138:"gesellschaft-politik-recht",139:"geografie-laender-kulturen",140:"natur-umwelt-nachhaltigkeit",141:"kunst-kultur-kreativitaet"};
  for(const [id,topic] of Object.entries(topicAssignments)){assert.equal(rows[Number(id)-1].topicAreaId,topic,"new card "+id+" must declare its topic area");assert.equal(kb.getByLegacyId(Number(id)).topicAreaId,topic,"new card "+id+" topic must reach the knowledge index");}


  for(const row of rows){
    assert.ok(row.h.trim().length>0,`card ${row.i} needs a standalone title`);
    assert.ok(row.x.trim().length>0,`card ${row.i} needs a complete explanation`);
    assert.ok(row.e.trim().length>=20,`practice note on card ${row.i} must stand on its own`);
    assert.ok(row.m.trim().length>0,`context note on card ${row.i} must be present`);
    assert.ok(row.f.trim().length>=25,`question on card ${row.i} needs enough context`);
    assert.match(row.f,/[?？]\s*$/u, `question on card ${row.i} must be a complete question`);
    assert.ok(row.a.length>=3,`question on card ${row.i} needs at least three answer options`);
    assert.equal(new Set(row.a.map(value=>value.trim().toLocaleLowerCase("de"))).size,row.a.length,`question on card ${row.i} must not repeat answer options`);
  }
  for(const row of rows.slice(133)){ assert.match(row.sourceUrl,/^https:\/\//,`new card ${row.i} must have a direct HTTPS source link`); assert.equal(kb.getByLegacyId(row.i).source.url,row.sourceUrl,`new card ${row.i} must expose its source URL in the knowledge index`); assert.equal(kb.getByLegacyId(row.i).sourceStatus,"unverified-link"); }
  const questionIssues=kb.validate().issues.filter(issue=>issue.code.startsWith("question-"));
  assert.equal(questionIssues.length,0,`all editorial quiz questions must pass validation: ${JSON.stringify(questionIssues)}`);
});


test("knowledge validation detects incomplete and context-dependent standalone questions",()=>{
  const rows=[
    {i:1,t:"Sport",k:"Studie",n:2,h:"Tapering im Ausdauersport",q:"Trainingsumfang vor dem Wettkampf reduzieren",x:"Ein Tapering reduziert vor einem Wettkampf den Trainingsumfang, während die Intensität weitgehend erhalten bleibt.",e:"Reduziere den Umfang vor einem wichtigen Wettkampf schrittweise.",m:"Die Dauer und Reduktion hängen von Sportart und Trainingsumfang ab.",s:"Bosquet et al. (2007)",f:"Welche Trainingsvariable bleibt während eines Taperings typischerweise relativ hoch?",a:["die Intensität","der Umfang","beides sinkt gleich"]},
    {i:2,t:"Sport",k:"Grundlagen",n:1,h:"Trainingsplanung",q:"Trainingsplanung ordnet Belastung und Erholung.",x:"Eine Trainingsplanung berücksichtigt Belastung, Anpassung und Erholung.",e:"",m:"",s:"Beispielquelle (2020)",f:"Was passiert danach?",a:["Erholung","Erholung","Belastung"]}
  ];
  const sandbox={window:{MindlesslyKnowledgeRows:rows}};
  vm.runInNewContext(readFileSync(join(root,"lib/knowledge-base-v1.js"),"utf8"),sandbox);
  const issues=sandbox.window.MindlesslyKnowledgeBase.validate().issues.filter(issue=>issue.id==="knowledge-002");
  const codes=new Set(issues.map(issue=>issue.code));
  for(const code of ["practice-note-too-short","missing-context-note","question-too-short","question-context-dependent","insufficient-answer-options","duplicate-answer-option"]) assert.ok(codes.has(code),`expected validation issue: ${code}`);
  const validIssues=sandbox.window.MindlesslyKnowledgeBase.validate().issues.filter(issue=>issue.id==="knowledge-001");
  assert.equal(validIssues.length,0,"a complete standalone question should pass validation");
});


test("Leadership Skills has a distinct source question for every chapter checkpoint",()=>{
  const course=JSON.parse(readFileSync(join(root,"learning-imports/leadership-skills-ws26-27-v2.json"),"utf8"));
  for(const unit of course.content){
    const chapterCount=(unit.sections||[]).length+1;
    const pool=course.questions.filter(question=>
      String(question.topicId)===String(unit.topicId) &&
      String(question.prompt||question.question||"").trim() &&
      String(question.modelAnswer||question.answer||"").trim()
    );
    assert.ok(pool.length>=chapterCount,`${unit.title} needs one distinct source question for each of its ${chapterCount} chapters`);
    assert.equal(new Set(pool.slice(0,chapterCount).map(question=>question.id)).size,chapterCount,`${unit.title} must not reuse a source question across chapter checkpoints`);
  }
});


test("chapter review selects source questions by chapter content rather than question order",()=>{
  const course=JSON.parse(readFileSync(join(root,"learning-imports/leadership-skills-ws26-27-v2.json"),"utf8"));
  const source=readFileSync(join(root,"lib/learning-process-redesign.js"),"utf8");
  const start=source.indexOf("  function chapterQuestionForChapter");
  const end=source.indexOf("function chapterQuizQuestions",start);
  assert.ok(start>=0&&end>start,"chapter question selector must exist");
  const sandbox={};
  vm.runInNewContext(source.slice(start,end)+"\nglobalThis.selectChapterQuestion=chapterQuestionForChapter;",sandbox);
  const select=sandbox.selectChapterQuestion;
  const project={learningSet:{questions:course.questions}};
  const unit=(id)=>course.content.find(item=>item.topicId===id);
  assert.equal(select(project,unit("t02"),1).id,"q-t02-02","Trait/process chapter should use its direct comparison question");
  assert.equal(select(project,unit("t02"),3).id,"q-t02-05","Power chapter should use a question about the six power bases");
  assert.equal(select(project,unit("t02"),5).id,"original-q1-24","Culture chapter should use a question about universal attributes");
  assert.equal(select(project,unit("t05"),4).id,"q-t05-06","Mumford chapter should use a question about the Skills Model");
});
