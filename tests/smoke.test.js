import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const html = readFileSync(join(root, "index.html"), "utf8");
const pythonServer = readFileSync(join(root, "start.py"), "utf8");
const sw = readFileSync(join(root, "sw.js"), "utf8");
const library = readFileSync(join(root, "lib/library-visual-v1.js"), "utf8");
const startFeedV6 = readFileSync(join(root, "lib/start-feed-redesign-v6.js"), "utf8");
const experienceV3 = readFileSync(join(root, "lib/experience-design-v3.js"), "utf8");
const czechCourse = readFileSync(join(root, "lib/czech-course-mastery-v2.js"), "utf8");
const czechDialog = readFileSync(join(root, "lib/czech-dialog-trainer-v1.js"), "utf8");
const czechAdaptive = readFileSync(join(root, "lib/czech-adaptive-practice-v1.js"), "utf8");
const czechReading = readFileSync(join(root, "lib/czech-reading-trainer-v1.js"), "utf8");
const czechSubpages = readFileSync(join(root, "lib/czech-learning-subpages-v1.js"), "utf8");
const mockExamRunner = readFileSync(join(root, "lib/mock-exam-runner-v1.js"), "utf8");
const manifest = JSON.parse(readFileSync(join(root, "manifest.json"), "utf8"));

function mainInlineScript(source) {
  const start = source.lastIndexOf("<script>");
  assert.notEqual(start, -1, "main inline script must exist");
  const contentStart = start + "<script>".length;
  const end = source.indexOf("</script>", contentStart);
  assert.notEqual(end, -1, "main inline script must be closed");
  return source.slice(contentStart, end);
}

test("Leadership course maps every question to a valid learning objective and keeps the original quiz bank intact", () => {
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const objectives = new Set(course.topics.flatMap(topic => topic.learningObjectives.map(objective => objective.id)));
  assert.equal(course.metadata.courseRevision, 27);
  assert.equal(course.metadata.estimatedStudyMinutes, 915);
  assert.equal(course.questions.length, 244);
  assert.equal(course.questions.filter(question => question.id.startsWith("original-")).length, 112);
  assert.ok(course.questions.every(question => Array.isArray(question.objectiveIds) && question.objectiveIds.length > 0 && question.objectiveIds.every(id => objectives.has(id))));
  assert.ok(course.topics.every(topic => topic.learningObjectives.every(objective => course.questions.some(question => question.objectiveIds.includes(objective.id)))));
  const reflection = course.topics.find(topic => topic.id === "t08").learningObjectives.find(objective => objective.id === "lo-t08-4");
  assert.ok(reflection && reflection.text.includes("Reflect on one's own leadership approach"));
  assert.ok(course.examPrep.openQuestions.some(question => question.id === "leadership-open-16" && question.criteria.length >= 3));
  assert.ok(course.coverageMatrix.some(row => row.objectiveId === "lo-t08-4" && row.questionIds.includes("q-t08-12")));
  assert.ok(course.questions.find(question => question.id === "q-t08-12").criteria.length >= 3);
  const mockExams = course.examPrep.exams;
  const prompts = mockExams.flatMap(exam => exam.questions.map(question => question.prompt.trim().toLowerCase().replace(/[^a-z0-9]+/g, " ")));
  assert.equal(new Set(prompts).size, prompts.length);
  assert.ok(mockExams.every(exam => exam.durationMinutes === 90 && exam.totalPoints === 100));
});

test("Leadership course installer reports successful updates without referencing an undefined legacy variable", () => {
  const seed = readFileSync(join(root, "lib/leadership-course-seed.js"), "utf8");
  assert.ok(!seed.includes("removedCards"));
  assert.match(seed, /projectCards:/);
  assert.match(seed, /existingProjectUpdated:/);
});

test("Leadership open-answer practice supports saved free-text responses and criterion-based self-assessment", () => {
  const studio = readFileSync(join(root, "lib/learning-studio.js"), "utf8");
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const practice = course.examPrep.openQuestions;
  assert.equal(practice.length, 16);
  assert.ok(practice.every(item => item.id && item.answer && Array.isArray(item.criteria) && item.criteria.length >= 2));
  assert.ok(studio.includes("data-open-practice-answer"));
  assert.ok(studio.includes("data-open-practice-rating"));
  assert.ok(studio.includes("openAnswerPractice"));
  const seed = readFileSync(join(root, "lib/leadership-course-seed.js"), "utf8");
  assert.match(seed, /openAnswerPractice: project && project\.learningSet && project\.learningSet\.openAnswerPractice/);
  assert.match(seed, /const importedCriteria = criteriaRaw\.map/);
  assert.match(seed, /importedCorrectIndices, importedCriteria/);
  assert.equal(course.metadata.courseRevision, 27);
  assert.ok(practice.every(item => ['knowledge','understanding','application','analysis_transfer'].includes(item.dimension)));
  assert.deepEqual(Object.fromEntries(['knowledge','understanding','application','analysis_transfer'].map(dimension => [dimension, practice.filter(item => item.dimension === dimension).length])), {knowledge:6,understanding:5,application:2,analysis_transfer:3});
  assert.ok(studio.includes('dimensionLabels'));
  assert.ok(studio.includes("Saved automatically"));
  assert.ok(studio.includes("Show model answer and assessment criteria"));
  const process = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  assert.ok(process.includes("Freitext nach Lernziel"));
  assert.ok(process.includes("assessmentProgressMarkup"));
  assert.ok(process.includes("lokal bewertet"));
});

test("Leadership open-answer questions support local Ollama assessment without a cloud endpoint", () => {
  const studio = readFileSync(join(root, "lib/learning-studio.js"), "utf8");
  const app = readFileSync(join(root, "index.html"), "utf8");
  assert.ok(studio.includes("data-open-practice-grade"));
  assert.ok(studio.includes("location.hostname"));
  assert.ok(studio.includes("aiAssessment:null"));
  assert.ok(app.includes("async function assessOpenPractice(button)"));
  assert.ok(app.includes("const OL='http://localhost:11434'"));
  assert.ok(app.includes("data-open-practice-grade"));
  assert.ok(app.includes("Return exactly one criteria entry per criterion"));
  assert.ok(app.includes("practice.aiAssessment={score:"));
  assert.ok(!app.includes("api.openai.com"));
});

test("Leadership course supports a read-first topic learning flow with targeted comprehension checks", () => {
  const process = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const firstTopic = course.topics[0];
  assert.equal(firstTopic.id, "t01");
  assert.ok(course.content.some(unit => unit.topicId === firstTopic.id && unit.sections.length >= 3));
  assert.ok(course.questions.filter(question => question.topicId === firstTopic.id).length >= 6);
  assert.ok(process.includes("function topicQuestions(project, topicId)"));
  assert.ok(process.includes("function topicLearningView(project)"));
  assert.ok(process.includes("KURZER WISSENSCHECK"));
  assert.ok(process.includes("const nextContentIndex = content.findIndex"));
  assert.ok(process.includes("Musterlösung / Kerngedanke"));
  assert.ok(process.includes("topicLearningProgress"));
  assert.ok(process.includes("data-topic-flow-rating"));
  assert.ok(process.includes("record.phase = 'complete'"));
  assert.ok(process.includes("function chapterQuizQuestions(project, item, chapterIndex)"));
  assert.ok(process.includes("chapterLearningProgress"));
  assert.ok(process.includes("data-chapter-answer"));
  assert.ok(process.includes("data-chapter-action"));
  assert.ok(process.includes("ls-reader-chapter-nav"));
  assert.ok(process.includes("KURZER WISSENSCHECK"));
});

test("Leadership chapter checks use varied question formats and release SRS cards only after chapter completion", () => {
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const process = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  const seed = readFileSync(join(root, "lib/leadership-course-seed.js"), "utf8");
  const feed = readFileSync(join(root, "lib/start-feed-redesign-v6.js"), "utf8");
  const app = readFileSync(join(root, "index.html"), "utf8");
  assert.equal(course.metadata.courseRevision, 27);
  const supported = ["single_choice","true_false","multi_select","matching","ordering","cloze"];
  assert.ok(supported.every(type => course.questions.some(question => question.type === type)));
  assert.ok(process.includes("function chapterQuizAnswerMarkup(question, savedAnswer)"));
  assert.ok(process.includes("data-chapter-submit"));
  assert.ok(process.includes("data-chapter-match"));
  assert.ok(process.includes("data-chapter-order"));
  assert.ok(process.includes("data-chapter-cloze"));
  assert.ok(process.includes("releaseChapterStudyCards(project, item, activeChapterIndex)"));
  assert.ok(seed.includes("learningGate: !!chapterAssignment.unit"));
  assert.ok(seed.includes("learningChapterIndex: chapterAssignment.index"));
  assert.ok(seed.includes("if (!store.st[card.id]) store.st[card.id]"));
  assert.ok(app.includes("function homeStudyCardReleased(card)"));
  assert.ok(app.includes("for(let chapter=0;chapter<=chapterIndex;chapter++)if(!completed?.[chapter])return false"));
  assert.ok(app.includes("Y.cards.filter(c=>c.ok&&homeStudyCardReleased(c))"));
  assert.ok(app.includes("chapterSequenceCompare(a,b)"));
  assert.ok(app.includes("if(!!a.learningGate!==!!b.learningGate)return a.learningGate?-1:1"));
  assert.ok(app.includes("data-home-study-multi-submit"));
  assert.ok(feed.includes("typeof homeStudyQueue!=='undefined'"));
  assert.ok(feed.includes("nextHomeStudyReview()"));
});

test("Leadership mock exams support timed free-text attempts and transparent rubric scoring", () => {
  assert.doesNotThrow(() => new vm.Script(mockExamRunner, {filename:"lib/mock-exam-runner-v1.js"}));
  assert.ok(html.includes('lib/mock-exam-runner-v1.js'));
  assert.ok(sw.includes('"lib/mock-exam-runner-v1.js"'));
  assert.match(mockExamRunner, /data-me-answer/);
  assert.match(mockExamRunner, /data-me-submit/);
  assert.match(mockExamRunner, /data-me-rating/);
  assert.match(mockExamRunner, /mockExamAttempts/);
  const sandbox = {window:{},document:{createElement:()=>({}),head:{appendChild(){}},addEventListener(){}}};
  vm.runInNewContext(mockExamRunner,sandbox);
  const grading = sandbox.window.MindlesslyMockExam;
  const sampleQuestion = {points:5,rubric:["Accurate definition (2)","Four elements explained (3)"]};
  assert.deepEqual(Array.from(grading.weightsFor(sampleQuestion)),[2,3]);
  const sampleScore = grading.evaluate({questions:[sampleQuestion]},{0:{0:"1",1:"0.5"}});
  assert.equal(sampleScore.earned,3.5);
  assert.equal(sampleScore.percent,70);
  assert.equal(sampleScore.complete,true);
  const seed = readFileSync(join(root,"lib/leadership-course-seed.js"),"utf8");
  assert.match(seed,/mockExamAttempts: project && project\.learningSet && project\.learningSet\.mockExamAttempts/);
  const course = JSON.parse(readFileSync(join(root,"learning-imports/leadership-skills-ws26-27-v2.json"),"utf8"));
  assert.equal(course.examPrep.exams.length,3);
  assert.ok(course.examPrep.exams.every(exam=>exam.durationMinutes===90));
  assert.ok(course.examPrep.exams.every(exam=>exam.questions.every(question=>question.points>0&&question.prompt&&question.answer)));
});

test("Czech dialogue trainer parses, is reachable from the learning hub and works offline", () => {
  assert.doesNotThrow(() => new vm.Script(czechDialog, {filename:"lib/czech-dialog-trainer-v1.js"}));
  assert.ok(html.includes("lib/czech-dialog-trainer-v1.js"));
  assert.ok(sw.includes('"lib/czech-dialog-trainer-v1.js"'));
  assert.match(czechDialog, /Dialogtrainer|Dialoge/);
  assert.match(czechDialog, /data-czd-answer/);
  assert.match(czechDialog, /data-czd-continue/);
  assert.match(czechDialog, /dialogStats/);
});

test("Czech listening uses verified Tatoeba audio with visible non-commercial attribution", () => {
  const moduleSource = readFileSync(join(root,"lib/czech-audio-practice-v2.js"),"utf8");
  const hub = readFileSync(join(root,"lib/czech-learning-subpages-v1.js"),"utf8");
  const app = readFileSync(join(root,"index.html"),"utf8");
  const worker = readFileSync(join(root,"sw.js"),"utf8");
  assert.doesNotThrow(() => new vm.Script(moduleSource,{filename:"lib/czech-audio-practice-v2.js"}));
  assert.ok(hub.includes("['audio','Hören']"));
  assert.ok(hub.includes("window.MindlesslyCzechAudio.render()"));
  const baseHub = readFileSync(join(root,"lib/czech-learning.js"),"utf8");
  assert.ok(baseHub.includes("['audio','Hören']"));
  assert.ok(baseHub.includes("x.screen==='audio'&&window.MindlesslyCzechAudio"));
  assert.ok(app.includes("lib/czech-audio-practice-v2.js"));
  assert.ok(worker.includes("lib/czech-audio-practice-v2.js"));
  assert.ok(worker.includes("lib/czech-reading-trainer-v1.js"));
  assert.ok(worker.includes('mindlessly-v79-sport-nutrition-quality'));
  assert.ok(moduleSource.includes("CC BY-NC 4.0"));
  assert.ok(moduleSource.includes("api.tatoeba.org/v1/audios/"));
  assert.ok(moduleSource.includes('<audio class="cza-audio" controls'));
  assert.ok(moduleSource.includes("tatoeba.org/user/profile/slampisko"));
  const attribution = readFileSync(join(root,"docs/CZECH_AUDIO_ATTRIBUTIONS.md"),"utf8");
  assert.ok(attribution.includes("CC BY-NC 4.0"));
  assert.ok(attribution.includes("must not be used in a commercial version"));
  assert.equal((moduleSource.match(/audio:\d+/g)||[]).length,20,"The curated audio set should contain twenty individually checked clips");
  assert.ok(moduleSource.includes("SpeechRecognition"));
  assert.ok(moduleSource.includes("pdtsc_001.ogg"));
  assert.ok(moduleSource.includes("CC BY-NC-SA 4.0"));
  assert.ok(moduleSource.includes("data-cza-dialogue-audio"));
  assert.ok(moduleSource.includes("dialogueCorrect>=4"));
  assert.ok(moduleSource.includes("Anna Havlová"));
  assert.ok(attribution.includes("PDTSC 1.0"));
  assert.ok(attribution.includes("CC BY-NC-SA 4.0"));
});


test("Czech adaptive practice shares vocabulary and grammar review state", () => {
  assert.doesNotThrow(() => new vm.Script(czechAdaptive, {filename:"lib/czech-adaptive-practice-v1.js"}));
  assert.ok(html.includes("lib/czech-adaptive-practice-v1.js"));
  assert.ok(sw.includes('"lib/czech-adaptive-practice-v1.js"'));
  assert.ok(czechSubpages.includes("data-cza-start"));
  assert.match(czechAdaptive, /S\.w/);
  assert.match(czechAdaptive, /grammarReview/);
  assert.match(czechAdaptive, /INTERVALS=\[0,1,3,7,21\]/);
});


test("Czech course mastery engine parses and is available offline", () => {
  assert.doesNotThrow(() => new vm.Script(czechCourse, {filename:"lib/czech-course-mastery-v2.js"}));
  assert.ok(html.includes("lib/czech-course-mastery-v2.js"));
  assert.ok(sw.includes("\"lib/czech-course-mastery-v2.js\""));
  assert.match(czechCourse, /Pflichtwortschatz/);
  assert.match(czechCourse, /Wortschatzprüfung/);
  assert.match(czechCourse, /Grammatikprüfung/);
  assert.match(czechCourse, /Satzbauprüfung/);
  assert.match(czechCourse, /Hörverstehen/);
  assert.match(czechCourse, /speechSynthesis/);
  assert.match(czechCourse, /data-course-speak/);
  assert.match(czechCourse, /Abschlusstest/);
  assert.match(czechCourse, /finalPassed/);
});

test("Czech reading comprehension includes graded multi-turn dialogues and detail questions", () => {
  assert.doesNotThrow(() => new vm.Script(czechReading, {filename:"lib/czech-reading-trainer-v1.js"}));
  assert.ok(html.includes("lib/czech-reading-trainer-v1.js"));
  assert.ok(sw.includes('"lib/czech-reading-trainer-v1.js"'));
  for (const id of ["a1-cafe-dialog","a2-train-dialog","b1-flat-dialog","b2-project-dialog","c1-city-dialog"]) assert.ok(czechReading.includes(id));
  assert.match(czechReading, /Math\.ceil\(p\.questions\.length\*\.8\)/);
  assert.match(czechReading, /readingStats/);
  assert.match(czechReading, /data-czr-answer/);
});

test("main application JavaScript parses", () => {
  try { new vm.Script(mainInlineScript(html), {filename:"index-inline.js"}); } catch (error) { throw new Error(error.stack || error.message); }
});

test("service worker JavaScript parses", () => {
  assert.doesNotThrow(() => new Function(sw));
});

test("social editorial design is active and installed PWAs receive a fresh app shell", () => {
  assert.match(html, /class="social-home"/);
  assert.match(html, /class="social-feature"/);
  assert.match(html, /--coral:#FF735F/);
  assert.match(html, /\.md-card:nth-child\(5n\+1\)/);
  assert.match(sw, /const VERSION="mindlessly-v[^"]+"/);
  assert.ok(sw.includes('"lib/learning-process-redesign.js"'));
  assert.ok(sw.includes('"lib/czech-learning.js"'));
  assert.ok(sw.includes(String.raw`const isScriptOrStyle=/\.(?:js|css)$/`));
  assert.ok(sw.includes(String.raw`/jsdelivr\.net|projectnaptha\.com/`));
  const scriptPattern=sw.match(/const isScriptOrStyle=(\/.*?\/)\.test\(url\.pathname\)/)?.[1];
  assert.ok(scriptPattern, "script/style matcher must be present");
  const isScriptOrStyle=new Function("pathname", `return ${scriptPattern}.test(pathname)`);
  assert.equal(isScriptOrStyle("/lib/learning-studio.js"), true);
  assert.equal(isScriptOrStyle("/styles/app.css"), true);
  assert.equal(isScriptOrStyle("/icon.png"), false);
  const externalPattern=sw.match(/if\((\/.*?\/)\.test\(url\.hostname\)\)/)?.[1];
  assert.ok(externalPattern, "external host matcher must be present");
  const isOcrHost=new Function("hostname", `return ${externalPattern}.test(hostname)`);
  assert.equal(isOcrHost("cdn.jsdelivr.net"), true);
  assert.equal(isOcrHost("example.com"), false);
  assert.match(html, /navigator\.serviceWorker\.register\('\.\/sw\.js'.*\.then\(reg=>reg\.update\(\)\)/);
  assert.match(html, /controllerchange/);
});

test("Social Knowledge v4 is loaded app-wide and precached for offline use", () => {
  assert.ok(html.includes('lib/social-knowledge-design-v4.js'));
  assert.ok(html.includes('lib/start-feed-design-v5.js'));
  assert.ok(sw.includes('"lib/start-feed-design-v5.js"'));
  assert.ok(sw.includes('"lib/social-knowledge-design-v4.js"'));
  assert.match(sw, /const VERSION="mindlessly-v/);
});

test("PWA manifest is valid and scoped to the app directory", () => {
  assert.equal(manifest.name, "Mindlessly");
  assert.equal(manifest.start_url, "./index.html");
  assert.equal(manifest.scope, "./");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
});

test("all locally referenced library assets exist", () => {
  const refs = new Set();
  for (const match of html.matchAll(/(?:src|href)=["'](lib\/[^"']+)["']/g)) refs.add(match[1]);
  for (const match of html.matchAll(/url\(["']?(lib\/[^'")]+)["']?\)/g)) refs.add(match[1]);
  refs.add("lib/pdf.min.mjs");
  refs.add("lib/pdf.worker.min.mjs");
  assert.ok(html.includes("window.pdfReady=import('./lib/pdf.min.mjs')"));
  assert.ok(html.includes("GlobalWorkerOptions.workerSrc=new URL('./lib/pdf.worker.min.mjs',import.meta.url)"));
  assert.ok(refs.size > 0, "expected local library references");
  for (const ref of refs) assert.ok(existsSync(join(root, ref)), `Missing local asset: ${ref}`);
});

test("offline persistence and backup entry points remain present", () => {
  assert.match(html, /indexedDB\.open\(['"]mindlessly['"]/);
  assert.match(html, /id="imp"/);
  assert.ok(html.includes("btn('exp'"));
  assert.ok(sw.includes("cache.addAll(CORE)"));
  assert.ok(html.includes("navigator.serviceWorker.register('./sw.js'"));
  assert.ok(sw.includes("lib/pdf.worker.min.mjs"));
  assert.ok(sw.includes("lib/pdf.min.mjs"));
  assert.ok(sw.includes('caches.open("ocr")'));
  assert.ok(html.includes("pdfjsLib.getDocument"));
  assert.ok(!html.includes("cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174"));
  assert.ok(html.includes('data-w="${esc(w)}">'));
  assert.ok(html.includes('data-say="${esc(d.w)}. ${esc(o.s)}"'));
  assert.ok(html.includes("stale=keys.filter"));
  assert.ok(html.includes("const btn=(u,v,l)=>`<button data-u=\"${esc(u)}\" data-v=\"${esc(v)}\">"));
  assert.ok(html.includes("<h2>${esc(c.h)}</h2>"));
  assert.ok(html.includes("return out+esc(source.slice(last))"));
  assert.ok(html.includes(String.raw`source.matchAll(/\{(.+?)\}/g)`));
});

test("Entdecken combines knowledge, Czech practice and quizzes in one feed while retaining the magazine archive", () => {
  assert.match(html, /function renderUnifiedDiscoverFeed\(\)/);
  assert.match(html, /data-discover-mode="feed"/);
  assert.match(html, /data-discover-mode="archive"/);
  assert.match(html, /function discoverFeedWordQuestion\(word\)/);
  assert.match(html, /function discoverFeedGrammarQuestion\(q\)/);
  assert.match(html, /data-feed-filter=/);
  assert.match(html, /const showBeforeDiscoverFeed=show/);
});

test("Czech learning is organized as a compact hub with expandable vocabulary, grammar and practice sections", () => {
  assert.match(html, /function renderCzechLearningHub\(\)/);
  assert.match(html, /id="cz-words"/);
  assert.match(html, /id="cz-theory"/);
  assert.match(html, /id="cz-practice"/);
  assert.match(html, /Czech learning hub: compact overview/);
});

test("Start and Czech learning do not duplicate navigation already provided by the main tabs and expandable sections", () => {
  const homeSource = html.slice(html.indexOf("dashboard=function(){"), html.indexOf("// Learning and library pages"));
  const czechSource = html.slice(html.indexOf("function renderCzechLearningHub()"), html.indexOf("function refreshCzechProgress()"));
  assert.doesNotMatch(homeSource, /<div class="dash-actions">/);
  assert.doesNotMatch(czechSource, /<div class="cz-hub-shortcuts">/);
  assert.match(html, /id="cz-words"/);
  assert.match(html, /id="cz-theory"/);
  assert.match(html, /id="cz-practice"/);
  assert.ok(html.includes('data-subview="Lernstudio">← Lernen'));
});

test("Bibliothek unifies saved feed cards and personal knowledge in one searchable archive", () => {
  assert.match(html, /function unifiedLibraryView\(\)/);
  assert.match(html, /id="library-search"/);
  assert.match(html, /id="library-feed-list"/);
  assert.match(html, /id="library-knowledge-list"/);
  assert.match(html, /views\.Gemerkt=unifiedLibraryView/);
  assert.match(html, /views\.Wissen=unifiedLibraryView/);
  assert.match(html, /function renderUnifiedLibraryLists\(\)/);
  assert.doesNotMatch(html, /return libraryLanguageBridge\(\)/);
  assert.match(html, /library-optional-fields/);
  assert.match(html, /const noResults=!matched/);
  assert.match(html, /id="library-results-summary"/);
  assert.match(html, /data-library-clear/);
  assert.match(html, /id="library-notes-only"/);
  assert.match(html, /id="library-topics"/);
  assert.match(html, /data-library-tag/);
  assert.match(html, /id="library-clear" data-library-clear hidden>Zurücksetzen/);
});

test("Profile separates progress, learning preferences, offline tools and backup", () => {
  assert.match(html, /function renderProfileHub\(\)/);
  assert.match(html, /profile-section.*Einstellungen/);
  assert.match(html, /Datensicherung & Wiederherstellung/);
  assert.match(html, /views\.Ich=renderProfileHub/);
});

test("learning areas and Czech mixed practice remain wired", () => {
  assert.match(html, /views\.Studium/);
  assert.match(html, /views\.Wissen/);
  assert.match(html, /data-czmix-start/);
  assert.match(html, /data-czgcard/);
});

test("backup restore includes personal learning areas and OCR is connected", () => {
  assert.match(html, /S\.czCustom=both/);
  assert.match(html, /S\.czLearningV2=\{/);
  assert.ok(html.includes("'czLearningV2'"), "Backup preview must recognize the current Czech learning state");
  assert.match(html, /S\.knowledge=\{/);
  assert.match(html, /S\.czGrammar=\{/);
  for (const key of ["czCustom","czGrammar","czMixed","knowledge","learn","model","orig","ui"]) assert.ok(html.includes("'" + key + "'"), `Backup preview should recognize ${key}`);
  assert.match(html, /fetch\('ocr\?lang=deu&psm=11'/);
  assert.match(html, /Import fehlgeschlagen:/);
});


test("local storage handles unavailable databases and aborted transactions", () => {
  assert.ok(html.includes("indexedDB.open('mindlessly',1)"));
  assert.ok(html.includes('q.onerror=()=>reject'));
  assert.ok(html.includes('transaction.onabort=()=>reject'));
  assert.match(html, /idbSaveChain/);
  assert.ok(html.includes("addEventListener('pagehide'"));
  assert.match(html, /store-status/);
});

test("PDF import waits for the local PDF module before reading files", () => {
  assert.ok(html.includes("window.pdfReady=import('./lib/pdf.min.mjs')"));
  assert.ok(html.includes('await window.pdfReady;const d=await pdfjsLib.getDocument'));
});

test("quiet visual redesign keeps learning content primary and Study untouched", () => {
  assert.match(html, /aria-label="Impuls öffnen"/);
  assert.match(html, /data-discover-mode="feed" aria-label="Feed"/);
  assert.doesNotMatch(html, /DEIN GEMISCHTER LERNFEED/);
  assert.doesNotMatch(html, /Neugier in Bewegung\./);
  assert.match(html, /placeholder="Suchen"/);
  assert.match(html, /\.library-cover\{height:150px/);
  assert.match(html, /#library-knowledge-list,#library-feed-list\{display:grid;grid-template-columns:repeat\(2/);
  assert.match(html, /function renderProfileHub\(\)/);
  assert.match(html, /views\.Studium/);
  assert.match(html, /Datensicherung/);
});


test("Start is the Today discovered feed and Discover keeps its separate topic worlds", () => {
  assert.ok(html.includes('lib/start-feed-redesign-v6.js'));
  assert.match(startFeedV6, /function renderUnifiedHomeFeed\(\)/);
  assert.match(startFeedV6, /startPrepare\(\)/);
  assert.match(startFeedV6, /startRenderBatch\(8\)/);
  assert.match(startFeedV6, /data-start-open-c=/);
  assert.match(startFeedV6, /start-card--reveal/);
  assert.match(startFeedV6, /discoverFeedWordQuestion/);
  assert.doesNotMatch(experienceV3, /function startOverview/);
  assert.match(html, /function cz\(text,c\)/);
  assert.match(html, /S\.discoverMode\?\?='archive'/);
  assert.match(html, /data-topic=/);
  const discover = readFileSync(join(root, "lib/discover.js"), "utf8");
  assert.match(discover, /md-topic-grid/);
  assert.match(discover, /md-topic-header/);
});


test("Start feed design v5 is presentation-only and syntactically valid", () => {
  const startDesign = readFileSync(join(root, "lib/start-feed-design-v5.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(startDesign, {filename:"lib/start-feed-design-v5.js"}));
  assert.match(startDesign, /scroll-snap-type:none/);
  assert.match(startDesign, /height:auto!important/);
});

test("all active application modules parse", () => {
  for (const file of ["lib/discover.js", "lib/learning-studio.js", "lib/profile-redesign.js"]) {
    assert.doesNotThrow(() => new vm.Script(readFileSync(join(root, file), "utf8"), {filename:file}));
  }
});

test("Learning Studio adds a playful overview without replacing existing Czech or Study systems", () => {
  const learning = readFileSync(join(root, "lib/learning-studio.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(learning, {filename:"lib/learning-studio.js"}));
  assert.match(html, /lib\/learning-studio\.js/);
  assert.match(sw, /lib\/learning-studio\.js/);
  assert.match(learning, /views\.Lernstudio = renderLearningStudio/);
  assert.match(learning, /data-learning-action="study-mode"/);
  assert.match(html, /data-cz-open/);
  assert.match(html, /id="cz-practice"/);
  assert.match(html, /views\.Čeština\s*=\s*renderCzechLearningHub/);
  assert.match(learning, /Y\.cards/);
  assert.match(learning, /S\.w/);
});


test("Profile redesign preserves learning metrics, preferences and backup controls", () => {
 const profile=readFileSync(join(root,"lib/profile-redesign.js"),"utf8");
 assert.doesNotThrow(()=>new vm.Script(profile,{filename:"lib/profile-redesign.js"}));
 assert.match(html,/lib\/profile-redesign\.js/);
 assert.match(sw,/lib\/profile-redesign\.js/);
 for(const token of ["views.Ich=renderProfileRedesign","data-set=","data-pref=","data-u=\"exp\"","id=\"imp\"","id=\"orig\"" ,"S.time"]) assert.ok(profile.includes(token),token);
});

test("immersive feed metadata, text and action rail do not overlap", () => {
  assert.match(html, /\.home-learning-feed section\[data-c\] \.cover small:not\(\.feed-image-credit\)\{[^}]*top:calc\(76px \+ env\(safe-area-inset-top,0px\)\);bottom:auto/);
  assert.match(html, /\.home-learning-feed section\[data-c\] \.body\{[^}]*padding:28px 88px calc\(132px \+ env\(safe-area-inset-bottom,0px\)\) 24px/);
  assert.match(html, /\.home-learning-feed section\[data-c\] \.body\{[^}]*position:absolute/);
  assert.match(html, /\.home-learning-feed section\[data-c\] \.body \.actions\{[^}]*position:absolute;right:12px;bottom:calc\(18px \+ env\(safe-area-inset-bottom,0px\)\)/);
});


test("Start cards open a detail view and study reviews reveal inline", () => {
  assert.match(startFeedV6, /data-start-open-library=/);
  assert.match(startFeedV6, /startOpenDetail\('knowledge'/);
  assert.match(startFeedV6, /start-detail-back/);
  assert.match(startFeedV6, /mindlesslyHomeDetail/);
  assert.match(startFeedV6, /data-start-study-reveal/);
  assert.match(startFeedV6, /studyCursor/);
  assert.match(startFeedV6, /contentSinceQuestion>=2/);
  assert.match(startFeedV6, /startNextStudyMarkup\(\)/);
  assert.match(startFeedV6, /nextHomeStudyReview\(\)/);
  assert.match(startFeedV6, /data-home-study-rate="0"/);
  assert.match(startFeedV6, /data-home-study-rate="2"/);
  assert.match(startFeedV6, /data-start-speak=/);
  assert.match(startFeedV6, /start-detail-player/);
});


test("Start uses the semantic Today discovered feed without the old overview", () => {
  assert.ok(html.includes('lib/start-feed-redesign-v6.js'));
  assert.doesNotMatch(html, /lib\/start-book-placeholder\.js/);
  assert.ok(sw.includes('"lib/start-feed-redesign-v6.js"'));
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
  assert.match(sw, /const PREVIOUS_VERSION="mindlessly-v78-leadership-sequential-learning"/);
  assert.doesNotThrow(() => new vm.Script(startFeedV6, {filename:"lib/start-feed-redesign-v6.js"}));
  assert.doesNotMatch(experienceV3, /function startOverview/);
  assert.match(startFeedV6, /window\.renderUnifiedHomeFeed=renderUnifiedHomeFeed/);
  assert.match(startFeedV6, /data-start-study-reveal/);
  assert.match(startFeedV6, /Nochmal/);
  assert.match(startFeedV6, /Gewusst/);
  assert.match(startFeedV6, /Heute entdeckt/);
  assert.match(startFeedV6, /--start-lavender:#b8a7f5/);
  assert.match(startFeedV6, /--start-brown:#b99a82/);
  assert.match(startFeedV6, /--start-sky:#8dc9ed/);
  assert.match(startFeedV6, /--start-coral:#ff735f/);
  assert.match(startFeedV6, /--start-butter:#f4d77c/);
  assert.match(startFeedV6, /max-width:640px/);
  assert.doesNotMatch(startFeedV6, /min-height:100vh|height:100vh|scroll-snap-type/);
});

test("Learning overview v6 keeps study planning integrated and Czech as its own course", () => {
  const overview = readFileSync(join(root, "lib/learning-overview-v6.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(overview, {filename:"lib/learning-overview-v6.js"}));
  assert.ok(html.includes("lib/learning-overview-v6.js"));
  assert.ok(sw.includes('"lib/learning-overview-v6.js"'));
  assert.ok(sw.includes("mindlessly-v79-sport-nutrition-quality"));
  assert.ok(overview.includes("views.Lernstudio = renderLearningOverviewV7"));
  assert.ok(overview.includes('data-learning-action="create-project-open"'));
  assert.ok(overview.includes('data-learning-action="assignment-add"'));
  assert.ok(overview.includes('data-learning-action="open-czech"'));
  assert.ok(overview.includes('data-learning-action="open-studies"'));
  assert.ok(overview.includes("Y.assignments"));
  assert.ok(overview.includes("#eef2ee"));
  assert.ok(overview.includes("#172b3a"));
  assert.ok(overview.includes("Young Serif"));
  assert.ok(overview.includes("Instrument Sans"));
});

test("visual library uses shared design tokens and persistent multi-collection assignments", () => {
  assert.ok(html.includes('lib/library-visual-v1.js'));
  assert.ok(sw.includes('"lib/library-visual-v1.js"'));
  assert.doesNotThrow(() => new vm.Script(library, {filename:"library-visual-v1.js"}));
  assert.match(library, /S\.libraryCollections = Array\.isArray/);
  assert.match(library, /S\.libraryAssignments/);
  assert.match(library, /data-library-assignment/);
  assert.match(library, /data-library-view="recent"/);
  assert.match(library, /library-masonry/);
  assert.match(library, /library-collection-form/);
  assert.match(library, /librarySavedAt/);
  assert.match(library, /Zeitpunkt nicht erfasst/);
});


test("intelligent Start feed covers seven categories with five ephemeral test posts each", () => {
  const intelligence = readFileSync(join(root, "lib/feed-intelligence-v1.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(intelligence, {filename:"lib/feed-intelligence-v1.js"}));
  assert.ok(html.includes('lib/feed-intelligence-v1.js'));
  assert.ok(sw.includes('"lib/feed-intelligence-v1.js"'));
  for (const type of ["podcast","audio","video","note"]) assert.ok(html.includes('value="'+type+'"'), `Missing Library type: ${type}`);
  for (const field of ["kcover","kaudio","kvideo"]) assert.ok(html.includes('id="'+field+'"'), `Missing media field: ${field}`);
  assert.match(html, /cover,audioUrl,videoUrl/);
  assert.match(intelligence, /const categories = \[/);
  assert.match(intelligence, /const testContent = \[/);
  const dataset = intelligence.match(/const testContent = \[([\s\S]*?)\n  \];/);
  assert.ok(dataset, "test content dataset must exist");
  const counts = Array(7).fill(0);
  for (const match of dataset[1].matchAll(/\{category:(\d),type:/g)) counts[Number(match[1])]++;
  assert.deepEqual(counts, [5,5,5,5,5,5,5]);
  assert.match(intelligence, /due && history\.sinceReview<2/);
  assert.match(intelligence, /recentCategories/);
  assert.match(intelligence, /recentTypes/);
  assert.match(intelligence, /data-feed-test/);
  assert.match(intelligence, /classifyExisting:classifyNode/);
  assert.match(intelligence, /window\.appendHomeFeedBatch = function/);
});

test("Learning projects include interactive matching, audio playback and a compact project view", () => {
  const process = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(process, {filename:"learning-process-redesign.js"}));
  assert.match(process, /MATCH-CHALLENGE/);
  assert.match(process, /SpeechSynthesisUtterance/);
  assert.match(process, /ls-project-clean/);
  assert.match(process, /ls-project-topic/);
  assert.doesNotMatch(process, /DEIN LERNLEVEL|XP bis Level/);
  assert.match(process, /data-match-side/);
  assert.match(process, /const answerTiles = matchState\.answerOrder\.map/);
  assert.match(process, /answerOrder:mix\(pairs\)/);
  assert.doesNotMatch(process, /const answerTiles = shuffled\(pairs\)/);
  assert.match(process, /const hasAudioContent =/);
  assert.match(process, /mode === 'listen' \? hasAudioContent/);
  assert.match(process, /mode === 'match' \? approved\.length >= 2/);
  assert.match(process, /ls-match-column" aria-label="Fragen/);
  assert.match(process, /ls-match-column" aria-label="Antworten/);
  assert.match(process, /questionTiles\.join\(''\)/);
  assert.match(process, /answerTiles\.join\(''\)/);
  assert.match(process, /matchState\.selected\.side===side/);
  assert.match(process, /Wähle jetzt eine Karte aus der anderen Spalte/);
  assert.match(process, /button:focus-visible/);
  assert.match(process, /data-listen-action/);
  assert.match(process, /LÜCKENTEXT-CHALLENGE/);
  assert.match(process, /data-cloze-action/);
  assert.match(process, /rate\(card,action==='secure'\?2:0,true\)/);
});

test("Learning project experience v2 is loaded, offline cached and preserves the existing learning engine", () => {
  const experience = readFileSync(join(root, "lib/learning-project-experience-v2.js"), "utf8");
  assert.ok(html.includes('lib/learning-project-experience-v2.js'));
  assert.ok(sw.includes('"lib/learning-project-experience-v2.js"'));
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
  assert.match(experience, /presentation only/i);
  assert.match(experience, /\.ls-process-mode/);
  assert.match(experience, /Erinnern/);
  assert.match(experience, /Wissen testen/);
  assert.match(experience, /Lücken schließen/);
  assert.match(experience, /Prüfung simulieren/);
  assert.doesNotThrow(() => new vm.Script(experience, {filename:"learning-project-experience-v2.js"}));
});


test("colorful editorial Start feed artwork is loaded and cached offline", () => {
  const visual = readFileSync(join(root, "lib/start-feed-visual-v7.js"), "utf8");
  assert.ok(html.includes('lib/start-feed-visual-v7.js'));
  assert.ok(sw.includes('"lib/start-feed-visual-v7.js"'));
  for (const asset of ["feed-psychology.svg","feed-sport.svg","feed-books.svg","feed-nature.svg","feed-learning.svg"]) {
    assert.ok(sw.includes('"assets/'+asset+'"'));
    assert.ok(existsSync(join(root,"assets",asset)));
  }
  assert.match(visual,/start-editorial-image/);
  assert.match(visual,/start-card--knowledge-quiz/);
  assert.match(visual,/MutationObserver/);
  assert.match(sw,/mindlessly-v79-sport-nutrition-quality/);
});

test("adaptive exam learning path validates v1/v2 imports, prerequisites, question types and media", () => {
  const engineSource = readFileSync(join(root, "lib/learning-path-engine-v1.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(engineSource, {filename:"learning-path-engine-v1.js"}));
  assert.ok(html.includes('lib/learning-path-engine-v1.js'));
  assert.ok(sw.includes('"lib/learning-path-engine-v1.js"'));
  const sandbox = {window:{}};
  vm.runInNewContext(engineSource, sandbox);
  const engine = sandbox.window.MindlesslyLearningPath;
  const legacySet = JSON.parse(readFileSync(join(root,"learning-imports/leadership-skills-mindlessly-fixed.json"),"utf8"));
  assert.equal(engine.validatePackage(legacySet).questions.length,legacySet.questions.length,"existing v1 learning set must remain importable");
  const legacyStored={schema:legacySet.schema,version:legacySet.version,metadata:legacySet.metadata,topics:legacySet.topics,questions:legacySet.questions,exams:legacySet.exams,content:legacySet.content,sources:legacySet.sources,glossary:legacySet.glossary};
  assert.ok(engine.buildPlan(legacyStored,Date.parse("2027-01-01T00:00:00Z")).topicOrder.length,"existing imported projects must gain a path without reimport");
  const sample = {
    schema:"mindlessly-learning-set",version:2,
    metadata:{title:"Testkurs",examDate:"2027-02-01"},
    sources:[{id:"s1",file:"skript.pdf"}],
    topics:[
      {id:"a",title:"Grundlagen",prerequisites:[]},
      {id:"b",title:"Anwendung",prerequisites:["a"]}
    ],
    lessons:[{id:"l1",topicId:"a",title:"Grundlagen",summary:"Erklärung"}],
    media:[{id:"m1",topicId:"a",type:"diagram",url:"assets/diagram.svg"}],
    questions:[
      {id:"q1",topicId:"a",type:"multiple_choice",prompt:"Welche Antwort?",answer:"A",options:["A","B"],sourceId:"s1"},
      {id:"q2",topicId:"b",type:"case_study",prompt:"Wende das Modell an.",answer:"Begründete Anwendung."}
    ],
    exams:[{id:"exam1",title:"Probeklausur",questionIds:["q1","q2"],durationMinutes:60}]
  };
  const validated=engine.validatePackage(sample);
  const plan=engine.buildPlan(validated,Date.parse("2027-01-01T00:00:00Z"));
  assert.deepEqual(Array.from(plan.topicOrder),["a","b"]);
  assert.ok(plan.steps.some(step=>step.type==="media"&&step.topicId==="a"));
  assert.ok(plan.steps.some(step=>step.type==="practice"&&step.topicId==="b"));
  const project={id:"p1",learningSet:{...sample,learningPath:plan}};
  const first=engine.recordAssessment(project,"a",{score:1,confidence:1,source:"quiz"},Date.parse("2027-01-01T00:00:00Z"));
  assert.equal(first.mastery,100);
  assert.equal(first.attempts,1);
  assert.equal(first.nextReviewAt,"2027-01-08T00:00:00.000Z");
  const actions=engine.getNextActions(project,{cards:[],stats:{}},Date.parse("2027-01-01T00:00:00Z"));
  assert.ok(actions.some(action=>action.topicId==="a"));
  assert.throws(()=>engine.validatePackage({...sample,topics:[{id:"a",title:"A",prerequisites:["b"]},{id:"b",title:"B",prerequisites:["a"]}]}),/Kreis/);
  assert.throws(()=>engine.validatePackage({...sample,questions:[{...sample.questions[0],sourceId:"missing"}]}),/unbekannte Quelle/);
});

test("Study import integrates a generated path while preserving existing project and review state", () => {
  const learning=readFileSync(join(root,"lib/learning-studio.js"),"utf8");
  assert.match(learning,/MindlesslyLearningPath\.validatePackage/);
  assert.match(learning,/MindlesslyLearningPath\.buildPlan/);
  assert.match(learning,/learningPath:/);
  assert.match(learning,/data-learning-action="study-topic"/);
  assert.match(learning,/set\.lessons \|\| set\.content/);
  assert.match(learning,/set\.media/);
});


test("exam-date study schedule derives a daily target only from supplied course estimates", () => {
  const source = readFileSync(join(root,"lib/learning-path-engine-v1.js"),"utf8");
  const sandbox = {window:{}};
  vm.runInNewContext(source,sandbox);
  const engine=sandbox.window.MindlesslyLearningPath;
  const set={metadata:{examDate:"2027-01-11",estimatedStudyMinutes:600}};
  const schedule=engine.buildExamSchedule(set,Date.parse("2027-01-01T00:00:00Z"));
  assert.equal(schedule.examDate,"2027-01-11");
  assert.equal(schedule.daysUntilExam,11);
  assert.equal(schedule.dailyMinutes,55);
  assert.equal(engine.buildExamSchedule({metadata:{examDate:"2027-01-11"}},Date.parse("2027-01-01T00:00:00Z")).dailyMinutes,null);
  assert.equal(engine.buildExamSchedule({metadata:{}},Date.parse("2027-01-01T00:00:00Z")),null);
  const project={id:"p",learningSet:{metadata:{examDate:"2027-01-05"},topics:[{id:"a",title:"Grundlagen",prerequisites:[]}],questions:[{id:"q",topicId:"a"}],lessons:[{id:"l",topicId:"a"}],learningPath:{topicOrder:["a"],progress:{},assessments:[]}}};
  const actions=engine.getNextActions(project,{cards:[],stats:{}},Date.parse("2027-01-01T00:00:00Z"));
  assert.equal(actions[0].examUrgency,"high");
});


test("imported multi-select questions retain their options and exact correct selections", () => {
  const studio = readFileSync(join(root,"lib/learning-studio.js"),"utf8");
  const app = readFileSync(join(root,"index.html"),"utf8");
  assert.ok(studio.includes("importedType:String(q.type || 'flashcard')"));
  assert.ok(studio.includes("importedCorrectIndices"));
  assert.ok(app.includes("function multiSelectView(c)"));
  assert.ok(app.includes("data-ms="));
  assert.ok(app.includes("multi-submit"));
  assert.ok(app.includes("multi-grade"));
});


test("Leadership Skills course includes complete topic summaries and every original Socrative quiz question", () => {
  const engineSource = readFileSync(join(root, "lib/learning-path-engine-v1.js"), "utf8");
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const seed = readFileSync(join(root, "lib/leadership-course-seed.js"), "utf8");
  const sandbox = {window:{}};
  vm.runInNewContext(engineSource, sandbox);
  const validated = sandbox.window.MindlesslyLearningPath.validatePackage(course);
  assert.equal(course.topics.length, 13);
  assert.equal(course.content.length, 13);
  assert.equal(course.lessons.length, 13);
  assert.ok(course.content.every(unit => unit.summary && unit.takeaways && unit.takeaways.length));
  assert.equal(validated.questions.length, 244);
  assert.deepEqual(
    ["q1","q2","q3"].map(id => course.questions.filter(question => question.id.startsWith("original-"+id+"-")).length),
    [34,21,14]
  );
  for (const id of ["q1","q2","q3"]) {
    const exam = course.exams.find(item => item.id === "exam-original-"+id);
    assert.ok(exam);
    assert.equal(exam.questionIds.length, id === "q1" ? 34 : id === "q2" ? 21 : 14);
    assert.ok(exam.questionIds.every(questionId => course.questions.some(question => question.id === questionId)));
  }
  assert.ok(course.questions.filter(question => question.id.startsWith("original-")).every(question => question.sourceId && question.sourceRef && question.sourceQuote));
  assert.deepEqual(course.questions.find(question => question.id === "original-q1-12").sourceOptions, ["Task Behaviors","Process Behaviors","Skill Acquisition","Trait Awareness"]);
  assert.equal(course.metadata.courseRevision, 27);
  assert.equal(course.metadata.language, "en");
  assert.equal(course.metadata.title, "leadershipskills");
  assert.equal(course.examPrep.cases.length, 11);
  assert.equal(course.examPrep.comparisons.length, 6);
  assert.equal(course.examPrep.openQuestions.length, 16);
  assert.equal(course.examPrep.exams.length, 3);
  assert.ok(course.examPrep.exams.every(exam => exam.durationMinutes === 90 && exam.totalPoints === 100 && exam.questions.length === 9));
  assert.match(seed, /const matchingProjects = store\.projects\.filter\(hasLegacyCourse\)/);
  assert.match(seed, /Keep the original card ID and SRS state/);
  assert.doesNotMatch(seed, /removedCards\.forEach/);
  assert.match(seed, /examPrep: raw\.examPrep \|\| null/);
  assert.match(seed, /const learningPath = window\.MindlesslyLearningPath\.buildPlan\(set\)/);
  assert.doesNotMatch(seed, /mergeLearningPath/);
  assert.doesNotThrow(() => new vm.Script(seed, {filename:"leadership-course-seed.js"}));
  assert.ok(html.includes('lib/leadership-course-seed.js'));
  assert.ok(sw.includes('"learning-imports/leadership-skills-ws26-27-v2.json"'));
  const studio = readFileSync(join(root, "lib/learning-studio.js"), "utf8");
  assert.match(studio, /examPrep: parsed\.examPrep \|\| null/);
  assert.match(studio, /Full mock exams/);
  assert.match(studio, /Case studies/);
  assert.match(studio, /Comparison sheets/);
  assert.match(studio, /Open-answer practice/);
});


test("imported cloze and calculation questions use dedicated answer interactions", () => {
  const czech = readFileSync(join(root,"lib/czech-course-mastery-v2.js"),"utf8");
  assert.ok(czech.includes("].filter(a=>Array.isArray(a)).map(a=>"));
  const studio = readFileSync(join(root,"lib/learning-studio.js"),"utf8");
  const app = readFileSync(join(root,"index.html"),"utf8");
  assert.ok(studio.includes("importedUnit:String(q.unit || '')"));
  assert.ok(studio.includes("importedTolerance:q.tolerance!==null&&q.tolerance!==undefined"));
  assert.ok(app.includes("function importedClozeView(c)"));
  assert.ok(app.includes("function calculationQuestionView(c)"));
  assert.ok(app.includes("btn('imported-cloze-submit'"));
  assert.ok(app.includes("btn('calculation-submit'"));
  assert.ok(app.includes("imported-cloze-grade"));
  assert.ok(app.includes("calculation-grade"));
  assert.ok(app.includes("const shown=hasBlank?prompt.replace("));
  assert.ok(app.includes("prompt+' _____'"));
  assert.ok(app.includes("k.importedTolerance!==null&&k.importedTolerance!==undefined"));
});


test("image-label questions validate safe images and marker coordinates and use a dedicated learning interaction", () => {
  const engineSource=readFileSync(join(root,"lib/learning-path-engine-v1.js"),"utf8");
  const sandbox={window:{}};vm.runInNewContext(engineSource,sandbox);
  const engine=sandbox.window.MindlesslyLearningPath;
  const sample={schema:"mindlessly-learning-set",version:2,metadata:{title:"Bildtest"},topics:[{id:"t",title:"Grundlagen"}],questions:[{id:"q",topicId:"t",type:"image_label",prompt:"Beschrifte die Grafik.",answer:"Modell",image:{url:"https://example.org/model.png"},markers:[{id:"1",x:25,y:40,answer:"Struktur A"},{id:"2",x:70,y:60,answer:"Struktur B"}],options:["Struktur A","Struktur B","Distraktor"]}]};
  assert.equal(engine.validatePackage(sample).questions[0].type,"image_label");
  assert.throws(()=>engine.validatePackage({...sample,questions:[{...sample.questions[0],image:{url:"http://example.org/model.png"}}]}),/sichere Bild-URL/);
  assert.throws(()=>engine.validatePackage({...sample,questions:[{...sample.questions[0],markers:[{id:"1",x:120,y:40,answer:"Struktur A"}]}]}),/Bildmarkierungen/);
  const studio=readFileSync(join(root,"lib/learning-studio.js"),"utf8");
  const app=readFileSync(join(root,"index.html"),"utf8");
  const prompt=readFileSync(join(root,"learning-imports/ERSTELLUNGSPROMPT.md"),"utf8");
  assert.ok(studio.includes("importedImageUrl:imageUrl"));
  assert.ok(studio.includes("importedImageMarkers:imageMarkers"));
  assert.ok(app.includes("function imageLabelView(c)"));
  assert.ok(app.includes("data-image-label="));
  assert.ok(app.includes("image-label-submit"));
  assert.ok(app.includes("image-label-grade"));
  assert.ok(prompt.includes('"type": "image_label"'));
  assert.ok(prompt.includes('"markers"'));
});


test("open-answer questions preserve assessment criteria and use reveal-then-self-assess interactions", () => {
  const studio=readFileSync(join(root,"lib/learning-studio.js"),"utf8");
  const app=readFileSync(join(root,"index.html"),"utf8");
  const prompt=readFileSync(join(root,"learning-imports/ERSTELLUNGSPROMPT.md"),"utf8");
  assert.ok(studio.includes("const criteriaRaw = Array.isArray(q.criteria)"));
  assert.ok(studio.includes("importedCriteria"));
  assert.ok(app.includes("function openAnswerView(c)"));
  assert.ok(app.includes("imported-open-answer"));
  assert.ok(app.includes("open-answer-reveal"));
  assert.ok(app.includes("open-answer-grade"));
  assert.ok(app.includes("['open_question','short_answer','essay','open','oral','case_study','case']"));
  assert.ok(prompt.includes("Bewertung erfolgt anschließend durch die lernende Person"));
});

test("imported matching questions preserve pairs and use a dedicated pair-matching interaction", () => {
  const studio = readFileSync(join(root,"lib/learning-studio.js"),"utf8");
  const app = readFileSync(join(root,"index.html"),"utf8");
  assert.ok(studio.includes("importedPairs:"));
  assert.ok(studio.includes("Array.isArray(q.matchingPairs)"));
  assert.ok(app.includes("function matchingQuestionView(c)"));
  assert.ok(app.includes("data-match="));
  assert.ok(app.includes("matching-submit"));
  assert.ok(app.includes("matching-grade"));
});


test("Adaptive successive relearning preserves card state and schedules retrieval by confidence", () => {
  const source=readFileSync(join(root,"lib/learning-methodology-v1.js"),"utf8");
  assert.doesNotThrow(()=>new vm.Script(source,{filename:"learning-methodology-v1.js"}));
  assert.ok(html.includes("lib/learning-methodology-v1.js"),"the adaptive scheduler must load in the app");
  assert.ok(sw.includes("\"lib/learning-methodology-v1.js\""),"the adaptive scheduler must be available offline");
  assert.match(mainInlineScript(html),/MindlesslyLearningMethodology\.recordReview/);
  assert.match(mainInlineScript(html),/requeued\.add\(current\.id\)/);
  const sandbox={window:{}};
  vm.runInNewContext(source,sandbox);
  const engine=sandbox.window.MindlesslyLearningMethodology;
  const now=Date.parse("2027-01-01T12:00:00Z");
  const card={id:"card-a",p:"project",ch:"Grundlagen"};
  const wrong={box:3,due:0,right:4,wrong:1,days:["2026-12-01"],attempts:[{at:now-86400000,score:.75,recall:true}]};
  const first=engine.recordReview(card,wrong,{grade:0,recall:true,now});
  assert.equal(first.due,now+600000,"first error returns after a short in-session delay");
  assert.equal(wrong.box,1);
  assert.equal(wrong.right,4,"existing review counters are retained");
  const second=engine.recordReview(card,wrong,{grade:0,recall:true,retry:true,now:now+600000});
  assert.equal(second.due,now+600000+86400000,"a repeated error moves to the next day");
  assert.equal(wrong.wrong,3);
  assert.equal(wrong.attempts.length,3);
  const hard={};
  assert.equal(engine.recordReview(card,hard,{grade:1,recall:true,now}).due,now+86400000);
  const good={};
  assert.equal(engine.recordReview(card,good,{grade:2,recall:true,now}).due,now+3*86400000);
  const easy={};
  const expected=[7,14,30,45];
  expected.forEach((days,index)=>{
    const result=engine.recordReview(card,easy,{grade:3,recall:true,now:now+index*86400000});
    assert.equal(result.due,now+index*86400000+days*86400000);
  });
  const exam={};
  const capped=engine.recordReview(card,exam,{grade:3,recall:true,now,examDate:"2027-01-04"});
  assert.ok(capped.due<=Date.parse("2027-01-04T00:00:00Z"));
  const building=engine.topicMastery([{id:"a"}],{});
  assert.equal(building.label,"Im Aufbau");
  const training=engine.topicMastery([{id:"a"}],{a:{attempts:[{at:now,score:.75,recall:true}]}});
  assert.equal(training.label,"Im Training");
  const difficultRecall=engine.topicMastery([{id:"a"}],{a:{attempts:[{at:now,score:.35,recall:true}]}});
  assert.equal(difficultRecall.label,"Im Training","a difficult but correct active recall establishes the topic foundation");
  const secured=engine.topicMastery([{id:"a"}],{a:{attempts:[
    {at:now,score:.75,recall:true},
    {at:now+86400000,score:1,recall:true,mixed:true}
  ]}});
  assert.equal(secured.label,"Gesichert");
  const project={id:"p",learningSet:{topics:[
    {id:"advanced",title:"Vertiefung",prerequisites:["base"]},
    {id:"base",title:"Grundlagen",prerequisites:[]}
  ]}};
  assert.deepEqual(Array.from(engine.buildTopicOrder(project)),["base","advanced"]);
  const cards=[{id:"advanced-card",p:"p",ch:"Vertiefung"},{id:"base-card",p:"p",ch:"Grundlagen"}];
  const initial=engine.sortCards(cards,{}, {project,now});
  assert.equal(initial[0].id,"base-card","new cards follow the supplied prerequisite order");
  const afterFoundation=engine.sortCards(cards,{"base-card":{attempts:[{at:now,score:.75,recall:true}]}},{project,now});
  assert.equal(afterFoundation[0].id,"advanced-card","the next topic follows after the first topic's foundation recall");
  const dueFirst=engine.sortCards(cards,{"advanced-card":{due:now-1000}},{project,now});
  assert.equal(dueFirst[0].id,"advanced-card","overdue reviews outrank new material");
  assert.equal(new Set(initial.map(item=>item.id)).size,cards.length,"the queue must not duplicate cards");
  const mixedCards=[
    {id:"base-known",p:"p",ch:"Grundlagen"},{id:"base-new",p:"p",ch:"Grundlagen"},
    {id:"advanced-known",p:"p",ch:"Vertiefung"},{id:"advanced-new",p:"p",ch:"Vertiefung"}
  ];
  const mixedStates={
    "base-known":{attempts:[{at:now,score:.75,recall:true}]},
    "advanced-known":{attempts:[{at:now,score:.75,recall:true}]}
  };
  const mixedQueue=engine.sortCards(mixedCards,mixedStates,{project,now});
  assert.deepEqual(Array.from(mixedQueue.slice(0,2).map(item=>item.id)),["base-new","advanced-new"],"established topics should be interleaved");
});


test("Profile layout stays within mobile viewport and neutralizes global section sizing", () => {
  const profile = readFileSync(join(root, "lib/profile-redesign.js"), "utf8");
  assert.doesNotThrow(() => new vm.Script(profile, {filename:"lib/profile-redesign.js"}));
  assert.match(profile, /profile-redesign > section/);
  assert.match(profile, /minmax\(0,1fr\)/);
  assert.match(profile, /max-width:760px/);
  assert.match(profile, /max-width:360px/);
  assert.match(profile, /min-width:0/);
});


test("Leadership course diagrams render inline and remain available offline", () => {
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const reader = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  assert.equal(course.metadata.courseRevision, 27);
  assert.equal(course.media.filter(item => item.type === "diagram").length, 20);
  assert.ok(course.content.filter(unit => unit.sections.some(section => Array.isArray(section.mediaIds) && section.mediaIds.length)).length >= 12);
  assert.ok(reader.includes("renderMedia(chapter)"));
  assert.ok(reader.includes("ls-reader-figure"));
  for (const media of course.media.filter(item => item.type === "diagram")) {
    assert.ok(existsSync(join(root, media.path.replace(/^\.\//, ""))), media.path + " must exist");
    assert.ok(sw.includes(media.path.replace(/^\.\//, "")), media.path + " must be cached by the service worker");
  }
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
});


test("All supporting Leadership diagrams are attached to the right course sections and cached offline", () => {
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const expected = ["six-power-bases","theory-x-y-and-styles","trait-approach-and-big-five","servant-ten-characteristics","ei-four-quadrant-assessment","communication-workshop-rounds"];
  for (const id of expected) {
    const media = course.media.find(item => item.id === id);
    assert.ok(media, id + " metadata exists");
    assert.ok(course.content.some(unit => unit.sections.some(section => (section.mediaIds || []).includes(id))), id + " is attached to a lesson section");
    assert.ok(existsSync(join(root, media.path.replace(/^\.\//, ""))), media.path + " exists");
    assert.ok(sw.includes(media.path.replace(/^\.\//, "")), media.path + " is cached offline");
  }
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
});


test("Leadership exam comparison map is inline and offline cached", () => {
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const media = course.media.find(item => item.id === "leadership-approach-comparison-map");
  assert.ok(media);
  assert.ok(course.content[12].sections[1].mediaIds.includes(media.id));
  assert.ok(existsSync(join(root, media.path.replace(/^\.\//, ""))));
  assert.ok(sw.includes(media.path.replace(/^\.\//, "")));
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
});


test("Leadership course audit: memory aids, visual coverage and original quiz blocks", () => {
  const course = JSON.parse(readFileSync(join(root, "learning-imports/leadership-skills-ws26-27-v2.json"), "utf8"));
  const reader = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  const sw = readFileSync(join(root, "sw.js"), "utf8");
  assert.equal(course.metadata.courseRevision, 27);
  assert.equal(course.content.length, 13);
  assert.ok(course.content.every(unit => unit.memoryAid && unit.memoryAid.mnemonic && unit.memoryAid.examTip), "every topic has a mnemonic and exam tip");
  assert.ok(reader.includes("ls-reader-memory-aid"));
  const original = course.questions.filter(q => /^original-q[1-5]-/.test(q.id));
  assert.equal(original.length, 112);
  const counts = Object.fromEntries([1,2,3,4,5].map(n => [n, original.filter(q => q.id.startsWith("original-q"+n+"-")).length]));
  assert.deepEqual(counts, {1:34,2:21,3:14,4:20,5:23});
  assert.equal(course.media.filter(item => item.type === "diagram").length, 20);
  const expected = ["leadership-research-timeline","leadership-dimensions-map","assigned-emergent-leadership","george-five-dimensions"];
  for (const id of expected) {
    const media = course.media.find(item => item.id === id);
    assert.ok(media, id + " metadata exists");
    assert.ok(course.content.some(unit => unit.sections.some(section => (section.mediaIds || []).includes(id))), id + " is attached to a lesson section");
    assert.ok(sw.includes(media.path.replace(/^\.\//, "")), media.path + " is cached offline");
  }
  assert.ok(course.questions.filter(q => /^q-t11-0[4-8]$/.test(q.id)).every(q => q.sourceId === "src-guide"), "supplementary Adaptive transfer questions are not mislabelled as original quiz items");
});


test("local OCR endpoint limits payload size, origin, content type and concurrency", () => {
  assert.match(pythonServer, /OCR_MAX_BYTES = 20 \* 1024 \* 1024/);
  assert.match(pythonServer, /OCR_CONCURRENCY = threading\.BoundedSemaphore\(2\)/);
  assert.match(pythonServer, /ALLOWED_HOSTS/);
  assert.match(pythonServer, /ALLOWED_ORIGINS/);
  assert.match(pythonServer, /Content-Length required/);
  assert.match(pythonServer, /Unsupported image content type/);
  assert.match(pythonServer, /OCR processing timed out/);
  assert.match(pythonServer, /OCR_BODY_TIMEOUT_SECONDS = 10/);
  assert.match(pythonServer, /self\.connection\.settimeout\(OCR_BODY_TIMEOUT_SECONDS\)/);
  assert.match(pythonServer, /except socket\.timeout/);
  assert.match(pythonServer, /Request body read timed out/);
  assert.match(pythonServer, /parsed\.path != "\/ocr"/);
});

test("backup import protects resources without restricting multi-file study uploads", () => {
  assert.match(html, /BACKUP_LIMITS=\{json:140\*1024\*1024,file:40\*1024\*1024,total:100\*1024\*1024,count:1000\}/);
  assert.match(html, /files\.length>BACKUP_LIMITS\.count/);
  assert.match(html, /totalFileBytes>BACKUP_LIMITS\.total/);
  assert.match(html, /decodedBytes>BACKUP_LIMITS\.file/);
  assert.match(html, /for\(const\[n,u\]of\(B\._files\|\|\[\]\)\)/);
  assert.match(html, /id="up" multiple/);
  assert.match(html, /if\(t\.id==='up'\)upload\(\[\.\.\.t\.files\]\)/);
  assert.match(html, /upload=files=>\{const p=proj\(\);for\(const f of\[\.\.\.files\]\.sort/);
  assert.match(html, /queue=queue\.then\(\(\)=>handle\(p,f\)\)/);
});

test("legacy saved-feed and study-card renderers escape imported identifiers and text", () => {
  assert.ok(html.includes('<button data-open="${esc(c.i)}">${esc(c.h)}</button><small>${esc(c.t)}, ${esc(c.k)}</small>'), "saved-feed list escapes identifiers and user-visible text");
  assert.ok(html.includes('data-id="${esc(c.id)}"'), "study card action escapes imported card IDs");
  assert.ok(html.includes("data-open=\"'+esc(c.i)+'\""), "global search escapes feed-card identifiers");
});


test("learning project progress separates card recall from completed comprehension blocks", () => {
  const process = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  const sw = readFileSync(join(root, "sw.js"), "utf8");
  assert.ok(process.includes("const completedTopicBlocks"));
  assert.ok(process.includes("const totalTopicBlocks"));
  assert.ok(process.includes("KARTENABRUF"));
  assert.ok(process.includes("Themenblöcke bearbeitet"));
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
});


test("quiz answer feedback marks the selected answer and reveals the correct option", () => {
  const process = readFileSync(join(root, "lib/learning-process-redesign.js"), "utf8");
  assert.ok(html.includes('class="home-study-option${R.show?(ok?\' is-correct\':R.selected===i?\' is-wrong\':\'\'):\'\'}"'), "main quiz options receive correct or wrong feedback classes");
  assert.ok(html.includes("R.show&&R.selected===i?'× ':''"), "main quiz marks the selected wrong answer");
  assert.match(html, /R\.selected=null/);
  assert.ok(process.includes("data-u=\"pick\" data-v=\"'+index+'\""), "study quiz options are clickable through the shared quiz handler");
  assert.ok(process.includes("correct ? 'is-correct'+(selected?' is-selected':'')"), "study quiz highlights a selected correct answer");
  assert.ok(process.includes("selected ? 'is-wrong is-selected'"), "study quiz highlights a selected wrong answer");
  assert.ok(process.includes("question.correctIndices.includes(optionIndex) ? 'is-correct'+(selected?' is-selected':'')"), "chapter quiz highlights correct and selected answers");
  assert.match(process, /\.ls-quiz-option\.is-selected/);
  assert.match(process, /\.ls-chapter-quiz-option\.is-selected/);
  assert.match(sw, /mindlessly-v79-sport-nutrition-quality/);
});


test("archive extraction dependencies are fully hash-locked and installed by CI", () => {
  const requirements = readFileSync(join(root, "requirements/archive-extraction.txt"), "utf8");
  const archiveWorkflow = readFileSync(join(root, ".github/workflows/extract-leadership-archive.yml"), "utf8");
  const qualityWorkflow = readFileSync(join(root, ".github/workflows/quality.yml"), "utf8");
  for (const dependency of ["pypdf==6.4.1","python-docx==1.2.0","python-pptx==1.0.2","lxml==6.0.2","Pillow==12.0.0","XlsxWriter==3.2.9","typing_extensions==4.15.0"]) assert.ok(requirements.includes(dependency), dependency + " is pinned");
  assert.equal((requirements.match(/--hash=sha256:[a-f0-9]{64}/g) || []).length, 8, "all allowed wheel hashes are explicit");
  assert.ok(archiveWorkflow.includes("pip install --require-hashes --only-binary=:all: -r requirements/archive-extraction.txt"));
  assert.ok(qualityWorkflow.includes("pip install --require-hashes --only-binary=:all: -r requirements/archive-extraction.txt"));
  assert.ok(qualityWorkflow.includes("python-version: \"3.12\""));
});

// Dependency-lock validation is covered by the dedicated GitHub Actions workflow.
