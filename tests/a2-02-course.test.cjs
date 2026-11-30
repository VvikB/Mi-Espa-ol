const test=require('node:test');
const assert=require('node:assert/strict');
const base=require('../mobile/content/course.json');
const one=require('../mobile/content/a2-01.js');
const two=require('../mobile/content/a2-02.js');
const learning=require('../mobile/learning.js');
const {journey}=require('../mobile/journey.js');
test('A2-02 is additive: six A1 lessons and A2-01 byte-equivalent, 160 unique tasks',()=>{
 assert.deepEqual(learning.COURSE.lessons.slice(0,6),base.lessons);
 assert.deepEqual(learning.COURSE.lessons[6],one);
 assert.deepEqual(learning.COURSE.lessons[7],two);
 assert.equal(learning.COURSE.lessons.length,8);
 const tasks=learning.COURSE.lessons.flatMap(l=>l.tasks);
 assert.equal(tasks.length,160);
 assert.equal(new Set(tasks.map(x=>x.id)).size,160);
 assert.deepEqual(two.originalMaterials,[]);
 assert.match(two.authorship,/New A2 lesson authored/);
});
test('A2-02 teaches a complete narrative episode rather than placeholder A2',()=>{
 assert.equal(two.tasks.length,20);
 assert.equal(two.tasks.filter(x=>x.control).length,7);
 assert.equal(two.explanations.length,4);
 assert.equal(two.lexicon.length,10);
 assert.equal(two.dialogue.length,8);
 assert.ok(two.reading.text.length>300);
 assert.ok(two.listening.text.length>250);
 assert.ok(two.tasks.some(t=>t.type==='writing'&&t.rubric.length>=4));
 assert.ok(two.tasks.some(t=>t.type==='speaking'&&t.rubric.length>=4));
 for(const t of two.tasks.filter(x=>['input','reading','listening'].includes(x.type))){
  assert.ok(t.expected,t.id);
  if(t.options.length)assert.ok(t.options.includes(t.expected),t.id);
  assert.equal(learning.assess(t,t.expected,{heard:true}).ok,true,t.id);
  if(t.type==='listening'){
   assert.equal(learning.assess(t,t.expected,{heard:false}).objective,false);
   assert.equal(learning.assess(t,t.expected,{heard:true,transcript:true}).objective,false);
   assert.equal(learning.assess(t,t.expected,{heard:true,transcript:false}).objective,true);
  }
 }
});
test('previous A1 and A2-01 saved history unchanged when starting A2-02',()=>{
 const state={miMobileCourse7:learning.fresh()};
 state.miMobileCourse7.results['A1-01:task:04']={at:1,objective:true,ok:true};
 state.miMobileCourse7.results['A2-01:task:04']={at:2,objective:true,ok:true};
 const before=JSON.stringify(state);
 const opened=learning.begin(state,'A2-02');
 assert.equal(JSON.stringify(state),before);
 assert.equal(learning.read(opened).active.lessonId,'A2-02');
 assert.equal(learning.read(opened).results['A1-01:task:04'].at,1);
 assert.equal(learning.read(opened).results['A2-01:task:04'].at,2);
 assert.equal(journey(opened).levels.find(x=>x.id==='A2').availableLessons,2);
 assert.equal(journey(opened).levels.find(x=>x.id==='B1').status,'not-published');
 assert.equal(journey(opened).levels.find(x=>x.id==='B2').status,'not-published');
});