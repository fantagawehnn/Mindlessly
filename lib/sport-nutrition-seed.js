/* Installs the German Sporternährung topic course once without replacing learning progress. */
(function(){
'use strict';
const COURSE_KEY='sport-nutrition-de';
const PACKAGE_PATH='../learning-imports/sporternaehrung-v1.json';
const scriptUrl=document.currentScript&&document.currentScript.src;
function norm(value){return String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();}
function buildCards(set,projectId,projectTopics,existingCards){
 const topicNameById=new Map(projectTopics.map((topic,index)=>[String(set.topics[index].id),topic.name]));
 const sourceById=new Map((set.sources||[]).map(source=>[String(source.id),String(source.title||source.id)]));
 const existingByQuestion=new Map(existingCards.filter(card=>String(card.p)===String(projectId)&&card.importedQuestionId!=null).map(card=>[String(card.importedQuestionId),card]));
 const added=[];
 set.questions.forEach(question=>{
  const questionId=String(question.id),choices=Array.isArray(question.options)?question.options:[];
  const answerIndex=Number.isInteger(question.correctIndex)?question.correctIndex:choices.findIndex(choice=>String(choice).trim().toLowerCase()===String(question.answer).trim().toLowerCase());
  const correct=Number.isInteger(answerIndex)&&choices[answerIndex]!=null?String(choices[answerIndex]):String(question.answer);
  const opts=choices.length?[correct,...choices.filter((_,index)=>index!==answerIndex).map(String)]:[correct];
  const fields={q:String(question.prompt),a:String(question.answer),why:String(question.explanation||''),kind:String(question.type||'flashcard'),importedType:String(question.type||'flashcard'),importedOptions:choices.map(String),importedCorrectIndices:choices.map((choice,index)=>({choice,index})).filter(item=>String(item.choice).trim().toLowerCase()===correct.trim().toLowerCase()).map(item=>item.index),importedCriteria:[],ch:topicNameById.get(String(question.topicId))||'Allgemein',quote:String(question.sourceQuote||''),src:sourceById.get(String(question.sourceRef||''))||String(question.sourceRef||set.meta.title),opts,importedQuestionId:questionId};
  const existing=existingByQuestion.get(questionId);
  if(existing)Object.assign(existing,fields,{p:projectId});
  else added.push({id:uid(),p:projectId,ok:true,flag:false,...fields});
 });
 return added;
}
async function install(){
 try{
  if(!window.MindlesslyLearningPath||typeof S==='undefined'||!S.study)return;
  const store=S.study;store.projects=Array.isArray(store.projects)?store.projects:[];store.cards=Array.isArray(store.cards)?store.cards:[];store.st=store.st&&typeof store.st==='object'?store.st:{};
  if(!scriptUrl)return;
  const response=await fetch(new URL(PACKAGE_PATH,scriptUrl).href,{cache:'no-cache'});
  if(!response.ok)throw new Error('Lernpaket nicht verfügbar ('+response.status+')');
  const raw=await response.json();
  const installed=store.projects.find(project=>project.learningSet&&project.learningSet.metadata&&project.learningSet.metadata.courseKey===COURSE_KEY);
  if(installed&&Number(installed.learningSet.metadata.courseRevision||0)>=Number(raw.metadata&&raw.metadata.courseRevision||1))return;
  const set=window.MindlesslyLearningPath.validatePackage(raw);set.meta.courseKey=COURSE_KEY;
  const matches=store.projects.filter(project=>project.learningSet&&project.learningSet.metadata&&project.learningSet.metadata.courseKey===COURSE_KEY);
  let project=matches[0]||null;const previousTopics=project&&Array.isArray(project.topics)?project.topics:[];
  const projectId=project?project.id:uid();
  const projectTopics=set.topics.map(topic=>{const previous=previousTopics.find(item=>norm(item.name)===norm(topic.title));return previous?{...previous,name:String(topic.title),description:String(topic.description||previous.description||'')}:{id:uid(),name:String(topic.title),description:String(topic.description||'')};});
  const learningPath=window.MindlesslyLearningPath.buildPlan(set);
  const learningSet={schema:raw.schema,version:raw.version,metadata:{...set.meta,title:'Sporternährung',courseKey:COURSE_KEY,courseRevision:Number(raw.metadata&&raw.metadata.courseRevision||3),projectType:'topic',priority:'secondary'},topics:set.topics,content:Array.isArray(raw.content)?raw.content:[],lessons:set.lessons,media:set.media,visualBriefs:set.visualBriefs,questions:set.questions,exams:set.exams,glossary:set.glossary,sources:set.sources,learningPath,importFile:'learning-imports/sporternaehrung-v1.json',importedAt:project&&project.learningSet&&project.learningSet.importedAt?project.learningSet.importedAt:new Date().toISOString()};
  if(!project){project={id:projectId,name:'Sporternährung',date:'',lang:'de',topics:projectTopics,official:true,projectType:'topic',priority:'secondary',importedSetVersion:Number(raw.metadata&&raw.metadata.courseRevision||3),learningSet};store.projects.push(project);}
  else{project.name='Sporternährung';project.date='';project.lang='de';project.topics=projectTopics;project.official=true;project.projectType='topic';project.priority='secondary';project.importedSetVersion=Number(raw.metadata&&raw.metadata.courseRevision||3);project.learningSet=learningSet;}
  const added=buildCards(set,projectId,projectTopics,store.cards);store.cards.push(...added);save();
  console.info('[Mindlessly] Sporternährung installiert:',{topics:set.topics.length,questions:set.questions.length,addedCards:added.length});
 }catch(error){console.warn('[Mindlessly] Sporternährung konnte nicht automatisch installiert werden.',error);}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();