const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {checkShortAnswer}=require('../mobile/answer-quality.js');
const lesson=require('../mobile/content/course.json').lessons[0];
const cafe=lesson.tasks.find(t=>t.id==='A1-01:task:05');
const choice=lesson.tasks.find(t=>t.options.length>0);
const native=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');
test('café without accent is an educational mistake, not garbage',()=>{
 for(const value of ['cafe','café','cafee','cafè','cafe!']){
  const result=checkShortAnswer(cafe,value);
  assert.equal(result.valid,true,value);
 }
});
test('nonsensical strings are rejected BEFORE objective grading and history writes',()=>{
 for(const value of ['i¿¿úóáéíóúüüíééíóíí','ааа','cafe😀','xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx','áéíóúáéíóú','aaaaaa']){
  assert.equal(checkShortAnswer(cafe,value).valid,false,value);
 }
 assert.equal(checkShortAnswer(cafe,'').valid,false);
});
test('free writing/speaking and option tasks remain unaffected',()=>{
 assert.equal(checkShortAnswer(choice,'incorrect choice').valid,true);
 assert.equal(checkShortAnswer({type:'writing',expected:''},'¡Hola, soy estudiante!').valid,true);
 assert.equal(checkShortAnswer({type:'speaking',expected:''},'что произнёс').valid,true);
});
test('short input quality does not mutate tasks, saved IDs or grading model',()=>{
 const snapshot=JSON.stringify(cafe);
 checkShortAnswer(cafe,'asdf');
 assert.equal(JSON.stringify(cafe),snapshot);
 assert.match(native,/answerQuality\.checkShortAnswer\(task,answer\)/);
 assert.match(native,/answerQuality\.checkShortAnswer\(item\.task,reviewAnswer\)/);
 assert.match(native,/if\(!quality\.valid\)\{setFeedback\(null\);setAnswerIssue\(quality\.reason\);return;\}/);
 assert.match(native,/Это не считается ошибкой знания и не записывается в статистику/);
 assert.match(native,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
