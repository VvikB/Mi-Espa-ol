const test=require('node:test');
const assert=require('node:assert/strict');
const {feedbackFor}=require('../mobile/feedback.js');
const learning=require('../mobile/learning.js');
const task=learning.COURSE.lessons[0].tasks.find(x=>x.type==='input'&&!x.stage);
test('right response shows authored explanation and objective reference',()=>{
 const result=learning.assess(task,task.expected);
 const v=feedbackFor(task,result);
 assert.equal(v.title,'Верно!');
 assert.equal(v.objective,true);
 assert.equal(v.showExpected,true);
 assert.equal(v.expected,task.expected);
 assert.equal(v.explanation,task.explanation);
 assert.equal(v.needsReview,false);
});
test('wrong response explains error and targets later repetition',()=>{
 const v=feedbackFor(task,learning.assess(task,'неправильно'));
 assert.equal(v.needsReview,true);
 assert.match(v.description,/Сравни свой ответ/);
 assert.equal(v.showExpected,true);
});
test('self-assessed speaking never exposes a fictional objective result',()=>{
 const task=learning.COURSE.lessons[0].tasks.find(x=>x.type==='speaking');
 const v=feedbackFor(task,learning.assess(task,'Hola',{selfAssessed:true}));
 assert.equal(v.objective,false);
 assert.equal(v.needsReview,false);
 assert.equal(v.showExpected,false);
});
test('unheard listening or opened transcript is not counted as checked audio',()=>{
 const task=learning.COURSE.lessons[0].tasks.find(x=>x.type==='listening');
 const v=feedbackFor(task,learning.assess(task,task.expected,{heard:false,transcript:true}));
 assert.equal(v.objective,false);
 assert.match(v.description,/не засчитывается/);
 assert.equal(v.showExpected,false);
});
test('study exposure is distinguished from passing an exercise',()=>{
 const task=learning.COURSE.lessons[0].tasks.find(x=>x.stage);
 const v=feedbackFor(task,learning.assess(task,''));
 assert.equal(v.title,'Материал изучен');
 assert.equal(v.objective,false);
 assert.equal(v.needsReview,false);
});
