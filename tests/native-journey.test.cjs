const test=require('node:test');
const assert=require('node:assert/strict');
const learning=require('../mobile/learning.js');
const {journey,LEVELS}=require('../mobile/journey.js');
const initial=()=>({miMobileCourse7:learning.fresh()});
test('journey shows only authored A1 lessons and marks future CEFR levels unpublished',()=>{
 const result=journey(initial());
 assert.deepEqual(LEVELS,['A1','A2','B1','B2']);
 assert.equal(result.levels[0].availableLessons,6);
 assert.equal(result.levels[1].availableLessons,2);
 assert.equal(result.levels[1].status,'available');
 assert.equal(result.levels[0].status,'available');
 for(const level of result.levels.slice(2)){
  assert.equal(level.availableLessons,0);
  assert.equal(level.status,'not-published');
 }
 assert.equal(result.lessons.length,8);
 assert.equal(result.nextLessonId,'A1-01');
});
test('resume is derived from existing active step without changing saved state',()=>{
 const started=learning.begin(initial(),'A1-02');
 const prior=JSON.stringify(started);
 const route=journey(started);
 const lesson=route.lessons.find(x=>x.id==='A1-02');
 assert.equal(lesson.status,'active');
 assert.equal(lesson.nextStep,1);
 assert.equal(route.nextLessonId,'A1-02');
 assert.equal(JSON.stringify(started),prior);
});
test('existing completed results remain distinct from objective assessment',()=>{
 const state=initial();
 state.miMobileCourse7.completedLessons['A1-01']={at:1,completedTasks:20};
 state.miMobileCourse7.results['A1-01:task:04']={objective:false,ok:true};
 const item=journey(state).lessons[0];
 assert.equal(item.status,'completed');
 assert.equal(item.completedSteps,1);
 assert.equal(item.checked,0);
 assert.equal(item.correct,0);
});
test('journey keeps non-native R6 history separate and does not invent a sync',()=>{
 const state={...initial(),miJourney3:{lessonReviews:{'A1-01':{cycleCompletedAt:1}}}};
 const before=JSON.stringify(state);
 const route=journey(state);
 assert.equal(route.lessons[0].status,'available');
 assert.equal(JSON.stringify(state),before);
});

test('completed lesson can still require review of objectively wrong answers',()=>{
 const state=initial();
 state.miMobileCourse7.completedLessons['A1-01']={at:1,completedTasks:20};
 const task=learning.COURSE.lessons[0].tasks.find(x=>x.type==='input'&&!x.stage);
 state.miMobileCourse7.results[task.id]={objective:true,ok:false};
 const l=journey(state).lessons[0];
 assert.equal(l.status,'completed');
 assert.equal(l.needsReview,true);
 state.miMobileCourse7.taskReviews={[task.id]:{needsWork:false}};
 assert.equal(journey(state).lessons[0].needsReview,false);
 assert.equal(learning.lessonProgress(state,'A1-01').completed,true);
});
