const test=require('node:test');
const assert=require('node:assert/strict');
const base=require('../mobile/content/course.json');
const learning=require('../mobile/learning.js');
const {journey}=require('../mobile/journey.js');
const extra=require('../mobile/content/a2-01.js');
const extra2=require('../mobile/content/a2-02.js');
const initial=()=>({miMobileCourse7:learning.fresh()});

test('new A2-01 is additive: all R6 A1 content and immutable IDs remain byte-equivalent in memory',()=>{
 assert.equal(base.lessons.length,6);
 assert.equal(learning.COURSE.lessons.length,8);
 assert.deepEqual(learning.COURSE.lessons.slice(0,6),base.lessons);
 assert.equal(base.lessons.flatMap(l=>l.tasks).length,120);
 assert.equal(learning.COURSE.lessons.flatMap(l=>l.tasks).length,160);
 assert.equal(new Set(learning.COURSE.lessons.flatMap(l=>l.tasks.map(t=>t.id))).size,160);
 assert.equal(extra.id,'A2-01');
 assert.equal(extra.level,'A2');
 assert.deepEqual(extra.originalMaterials,[]);
 assert.match(extra.authorship,/New A2 lesson authored/);
});

test('A2 lesson teaches a complete scenario: dialogue, original prose, spoken listening, 10 words and 20 tasks',()=>{
 assert.equal(extra.explanations.length,4);
 assert.equal(extra.lexicon.length,10);
 assert.ok(extra.dialogue.length>=6);
 assert.ok(extra.reading.text.length>200);
 assert.ok(extra.listening.text.length>200);
 assert.equal(extra.tasks.length,20);
 assert.ok(extra.tasks.some(t=>t.type==='writing'&&t.rubric.length>=3));
 assert.ok(extra.tasks.some(t=>t.type==='speaking'&&t.rubric.length>=3));
 assert.ok(extra.tasks.some(t=>t.type==='reading'));
 assert.ok(extra.tasks.some(t=>t.type==='listening'));
 assert.ok(extra.tasks.filter(t=>t.control).length>=7);
 assert.ok(extra.tasks.slice(0,3).every(t=>t.stage));
});

test('objectively checked answers and listening credit remain honest in A2',()=>{
 for(const task of extra.tasks){
  if(!['input','reading','listening'].includes(task.type))continue;
  assert.equal(typeof task.expected,'string',task.id);
  assert.equal(learning.assess(task,task.expected,{heard:true}).ok,true,task.id);
  assert.equal(learning.assess(task,'wrong value',{heard:true}).ok,false,task.id);
  if(task.options.length)assert.ok(task.options.includes(task.expected),task.id);
  if(task.type==='listening'){
   assert.equal(learning.assess(task,task.expected,{heard:false}).objective,false);
   assert.equal(learning.assess(task,task.expected,{heard:true,transcript:true}).objective,false);
   assert.equal(learning.assess(task,task.expected,{heard:true,transcript:false}).objective,true);
  }
 }
 const free=extra.tasks.find(t=>t.type==='speaking');
 assert.equal(learning.assess(free,'He terminado',{selfAssessed:true}).objective,false);
});

test('A2 is published in journey; other future levels stay unpublished, and old A1 progress survives',()=>{
 const st=initial();
 st.miMobileCourse7.results['A1-01:task:04']={objective:true,ok:true,at:123};
 const before=JSON.stringify(st);
 const route=journey(st);
 assert.equal(route.levels.find(x=>x.id==='A1').availableLessons,6);
 assert.equal(route.levels.find(x=>x.id==='A2').availableLessons,2);
 assert.equal(route.levels.find(x=>x.id==='B1').status,'not-published');
 assert.equal(route.levels.find(x=>x.id==='B2').status,'not-published');
 assert.equal(JSON.stringify(st),before);
 const begun=learning.begin(st,'A2-01');
 assert.equal(learning.read(begun).active.lessonId,'A2-01');
 assert.equal(learning.read(begun).results['A1-01:task:04'].at,123);
 assert.equal(learning.read(learning.begin(begun,'A2-01')).active.step,0);
});

test('A2-02 is a complete independently authored lesson and preserves all previous lessons',()=>{
 assert.equal(extra2.id,'A2-02');
 assert.equal(extra2.level,'A2');
 assert.equal(extra2.tasks.length,20);
 assert.equal(extra2.explanations.length,4);
 assert.equal(extra2.lexicon.length,10);
 assert.ok(extra2.dialogue.length>=6);
 assert.ok(extra2.reading.text.length>200);
 assert.ok(extra2.listening.text.length>200);
 assert.ok(extra2.tasks.some(t=>t.type==='writing'));
 assert.ok(extra2.tasks.some(t=>t.type==='speaking'));
 assert.deepEqual(learning.COURSE.lessons.slice(0,7),[...base.lessons,extra]);
 assert.equal(learning.COURSE.lessons[7].id,'A2-02');
 assert.equal(new Set(extra2.tasks.map(t=>t.id)).size,20);
});
test('A2-02 objective answers and listening evidence are assessed honestly',()=>{
 for(const task of extra2.tasks.filter(t=>['input','reading','listening'].includes(t.type))){
  assert.equal(learning.assess(task,task.expected,{heard:true}).ok,true,task.id);
  assert.equal(learning.assess(task,'wrong answer',{heard:true}).ok,false,task.id);
  if(task.type==='listening'){
   assert.equal(learning.assess(task,task.expected,{heard:false}).objective,false);
   assert.equal(learning.assess(task,task.expected,{heard:true,transcript:true}).objective,false);
  }
 }
});
test('A2-02 can start without mutating or replacing previous A1 and A2 progress',()=>{
 const state=initial();
 state.miMobileCourse7.results['A1-01:task:04']={objective:true,ok:true,at:123};
 state.miMobileCourse7.results['A2-01:task:04']={objective:true,ok:true,at:456};
 const started=learning.begin(state,'A2-02');
 assert.equal(learning.read(started).active.lessonId,'A2-02');
 assert.equal(learning.read(started).results['A1-01:task:04'].at,123);
 assert.equal(learning.read(started).results['A2-01:task:04'].at,456);
 assert.equal(learning.read(state).active,null);
});
