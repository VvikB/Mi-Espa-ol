const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const practice=require('../mobile/scheme-practice.js');
const core=require('../data/core.json');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('all eight historically authored scheme quizzes are genuinely available',()=>{
 assert.equal(core.schemes.length,8);
 let count=0;
 for(let i=0;i<8;i++){
  assert.ok(practice.questionCount(i)>=1);
  const scheme=practice.getScheme(i);
  for(let n=0;n<practice.questionCount(i);n++){
   const item=practice.getPrompt(i,n);
   assert.equal(item.question,scheme.quiz[n][0]);
   assert.equal(item.expected,scheme.quiz[n][1]);
   assert.equal(practice.checkAnswer(i,n,item.expected).correct,true);
   count++;
  }
 }
 assert.equal(count,core.schemes.reduce((sum,scheme)=>sum+scheme.quiz.length,0));
});
test('a missing answer is not assessed as a wrong language response',()=>{
 const result=practice.checkAnswer(0,0,' ');
 assert.equal(result.checked,false);
 assert.equal(result.expected,null);
 assert.equal(result.correct,false);
});
test('mistakes are visible as model comparisons, without inventing accepted paraphrases',()=>{
 assert.equal(practice.checkAnswer(0,0,'Somos amigos.').correct,true);
 assert.equal(practice.checkAnswer(0,0,'¿Somos amigos?').correct,true);
 assert.equal(practice.checkAnswer(0,0,'Somos familiares.').correct,false);
 assert.equal(practice.checkAnswer(0,0,'aaa').checked,true);
});
test('scheme index and question index validate bounds',()=>{
 assert.throws(()=>practice.getScheme(8));
 assert.throws(()=>practice.getPrompt(0,30));
 assert.throws(()=>practice.getPrompt(-1,0));
});
test('native scheme practice is accessible without modifying the saved progress schema',()=>{
 assert.match(app,/import schemePractice from '\.\/scheme-practice'/);
 assert.match(app,/schemePractice\.getPrompt\(schemeIndex,schemeQuestion\)\.question/);
 assert.match(app,/schemePractice\.checkAnswer\(schemeIndex,schemeQuestion,schemeDraft\)/);
 assert.match(app,/setSchemeFeedback\(null\)/);
 assert.match(app,/Другое грамматически правильное выражение тоже возможно/);
 assert.match(app,/Открыть рукописные конспекты/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
