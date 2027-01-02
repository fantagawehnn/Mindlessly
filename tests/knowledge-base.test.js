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
  assert.match(sw,/mindlessly-v60-czech-course-fix-knowledge-base-v1/);
  const feed=readFileSync(join(root,"lib/feed-intelligence-v1.js"),"utf8");
  assert.match(feed,/topicAreaId:item\?\.topicAreaId/);
  assert.match(feed,/dataset\.feedTopicArea/);
});
