/* Mindlessly Adaptive Successive Relearning.
 * Keeps the existing per-card Y.st records; adds scheduling metadata without resetting history.
 */
(function(root){
  'use strict';
  const DAY=86400000;
  const clean=value=>String(value==null?'':value).trim();
  const attemptsOf=state=>Array.isArray(state&&state.attempts)?state.attempts:[];
  const recalled=attempt=>Number(attempt.score)>=.35&&attempt.recall===true;
  const success=attempt=>Number(attempt.score)>=.6&&attempt.recall===true;
  const dayKey=value=>new Date(Number(value)||Date.parse(value)||0).toISOString().slice(0,10);

  function buildTopicOrder(project){
    const set=project&&project.learningSet||{};
    const topics=Array.isArray(set.topics)?set.topics:[];
    if(!topics.length)return [];
    const hasDependencies=topics.some(topic=>Array.isArray(topic.prerequisites)&&topic.prerequisites.length);
    if(!hasDependencies)return topics.map(topic=>String(topic.id));
    const pending=new Set(topics.map(topic=>String(topic.id))),done=[],ordered=[];
    while(pending.size){
      const ready=topics.filter(topic=>pending.has(String(topic.id))&&(topic.prerequisites||[]).every(id=>done.includes(String(id))));
      if(!ready.length)break;
      ready.forEach(topic=>{const id=String(topic.id);ordered.push(id);done.push(id);pending.delete(id)});
    }
    return ordered.length===topics.length?ordered:topics.map(topic=>String(topic.id));
  }

  function topicMastery(cards,states){
    const attempts=(Array.isArray(cards)?cards:[]).flatMap(card=>attemptsOf(states&&states[card.id])).sort((a,b)=>(Number(a.at)||0)-(Number(b.at)||0));
    const recalledAttempts=attempts.filter(recalled);
    const successful=attempts.filter(success);
    const days=new Set(successful.map(item=>dayKey(item.at)));
    const mixed=successful.some(item=>item.mixed===true);
    if(days.size>=2&&mixed)return {key:'secured',label:'Gesichert',successfulDays:days.size,mixedTransfer:true,attempts:attempts.length};
    if(recalledAttempts.length)return {key:'training',label:'Im Training',successfulDays:new Set(recalledAttempts.map(item=>dayKey(item.at))).size,mixedTransfer:mixed,attempts:attempts.length};
    return {key:'building',label:'Im Aufbau',successfulDays:0,mixedTransfer:false,attempts:attempts.length};
  }

  function recordReview(card,state,options){
    const o=options||{},now=Number.isFinite(o.now)?o.now:Date.now(),grade=Math.max(0,Math.min(3,Number(o.grade)||0));
    const recall=o.recall===true,retry=o.retry===true,score=grade===0?0:grade===1?.35:grade===2?.75:1;
    const attempts=attemptsOf(state);
    const previousCorrect=Number(state.consecutiveCorrect)||0;
    const consecutiveCorrect=grade===0?0:previousCorrect+1;
    state.activityDays=Array.isArray(state.activityDays)?state.activityDays:[];
    const day=new Date(now).toISOString().slice(0,10);
    if(!state.activityDays.includes(day))state.activityDays.push(day);
    state.activityDays=state.activityDays.slice(-30);
    state.attempts=attempts;
    state.attempts.push({at:now,score,recall,mode:clean(o.mode)||'review',mixed:o.mixed===true,retry});
    state.attempts=state.attempts.slice(-12);
    state.lastReviewedAt=now;
    state.lastAttemptAt=now;
    state.lastScore=score;
    state.lastGrade=grade;
    state.lastRecall=recall;
    state.lastMixed=o.mixed===true;
    state.consecutiveCorrect=consecutiveCorrect;
    state.right=Number(state.right)||0;
    state.wrong=Number(state.wrong)||0;
    state.box=Number(state.box)||0;
    state.days=Array.isArray(state.days)?state.days:[];
    let intervalDays;
    if(grade===0){
      state.wrong++;
      state.box=1;
      intervalDays=retry?1:0;
      state.due=now+(retry?DAY:10*60*1000);
    }else{
      state.right++;
      if(!state.days.includes(day))state.days.push(day);
      if(!recall)intervalDays=1;
      else if(grade===1)intervalDays=1;
      else if(grade===2)intervalDays=3;
      else intervalDays=consecutiveCorrect>=4?45:consecutiveCorrect===3?30:consecutiveCorrect===2?14:7;
      state.box=Math.max(state.box,grade===1?2:grade===2?3:consecutiveCorrect>=3?5:4);
      let due=now+intervalDays*DAY;
      const examDate=clean(o.examDate);
      if(/^\d{4}-\d{2}-\d{2}$/.test(examDate)){
        const beforeExam=Date.parse(examDate+'T12:00:00')-12*60*60*1000;
        if(Number.isFinite(beforeExam)&&beforeExam>now)due=Math.min(due,beforeExam);
      }
      state.due=due;
    }
    return {due:state.due,intervalDays,consecutiveCorrect,state};
  }

  function sortCards(cards,states,options){
    const list=Array.isArray(cards)?cards.slice():[],store=states||{},o=options||{},now=Number.isFinite(o.now)?o.now:Date.now();
    const project=o.project||null;
    const topics=project&&project.learningSet&&Array.isArray(project.learningSet.topics)?project.learningSet.topics:[];
    const explicitOrder=buildTopicOrder(project);
    const byId=new Map(topics.map(topic=>[String(topic.id),topic]));
    const titleOrder=explicitOrder.map(id=>clean(byId.get(id)&&byId.get(id).title)).filter(Boolean);
    const topicNames=[...new Set(list.map(card=>clean(card.ch)||'Allgemein'))];
    const orderedNames=[...titleOrder.filter(name=>topicNames.includes(name)),...topicNames.filter(name=>!titleOrder.includes(name))];
    const groups=new Map(orderedNames.map(name=>[name,[]]));
    list.forEach(card=>{const key=clean(card.ch)||'Allgemein';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(card)});
    const stateOf=card=>store[card.id]||{};
    const lastScore=card=>{const a=attemptsOf(stateOf(card));return a.length?Number(a[a.length-1].score):null};
    const due=list.filter(card=>Number(stateOf(card).due)>0&&Number(stateOf(card).due)<=now)
      .sort((a,b)=>(Number(stateOf(a).due)||0)-(Number(stateOf(b).due)||0)||(Number(stateOf(b).wrong)||0)-(Number(stateOf(a).wrong)||0));
    const dueIds=new Set(due.map(card=>card.id));
    const remaining=list.filter(card=>!dueIds.has(card.id));
    const weak=remaining.filter(card=>lastScore(card)!==null&&(lastScore(card)<.6||(Number(stateOf(card).wrong)||0)>(Number(stateOf(card).right)||0)))
      .sort((a,b)=>(lastScore(a)??1)-(lastScore(b)??1)||(Number(stateOf(a).lastReviewedAt)||0)-(Number(stateOf(b).lastReviewedAt)||0));
    const weakIds=new Set(weak.map(card=>card.id));
    const rest=remaining.filter(card=>!weakIds.has(card.id));
    const fresh=rest.filter(card=>attemptsOf(stateOf(card)).length===0);
    const freshGroups=new Map(orderedNames.map(name=>[name,fresh.filter(card=>(clean(card.ch)||'Allgemein')===name)]));
    const roundRobin=names=>{
      const queues=names.map(name=>(freshGroups.get(name)||[]).slice()),out=[];
      while(queues.some(queue=>queue.length))queues.forEach(queue=>{if(queue.length)out.push(queue.shift())});
      return out;
    };
    let freshOrder=[];
    if(fresh.length){
      const establishedNames=orderedNames.filter(name=>(groups.get(name)||[]).some(card=>attemptsOf(stateOf(card)).some(recalled)));
      const isPrerequisiteReady=name=>{
        const topic=topics.find(item=>clean(item.title)===name);
        return !topic||(topic.prerequisites||[]).every(id=>{
          const parent=byId.get(String(id));
          if(!parent)return true;
          const parentCards=groups.get(clean(parent.title))||[];
          return !parentCards.length||parentCards.some(card=>attemptsOf(stateOf(card)).some(recalled));
        });
      };
      if(establishedNames.length>=2||o.interleave===true){
        const nextTopic=orderedNames.find(name=>!establishedNames.includes(name)&&(freshGroups.get(name)||[]).length&&isPrerequisiteReady(name));
        freshOrder=roundRobin([...establishedNames,...(nextTopic?[nextTopic]:[])]);
      }else{
        const firstIncomplete=orderedNames.find(name=>(groups.get(name)||[]).length&&!establishedNames.includes(name));
        const current=firstIncomplete||orderedNames.find(name=>(freshGroups.get(name)||[]).length)||orderedNames[0];
        const ready=orderedNames.filter(isPrerequisiteReady);
        const selected=ready.includes(current)?current:(ready.find(name=>(freshGroups.get(name)||[]).length)||current);
        freshOrder=(freshGroups.get(selected)||[]).slice();
      }
    }
    const used=new Set([...due,...weak,...freshOrder].map(card=>card.id));
    const finalRest=rest.filter(card=>!used.has(card.id));
    return [...due,...weak,...freshOrder,...finalRest];
  }

  root.MindlesslyLearningMethodology={version:1,buildTopicOrder,topicMastery,recordReview,sortCards};
})(typeof window!=='undefined'?window:globalThis);
