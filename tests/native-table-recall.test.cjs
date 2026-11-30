const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const recall=require('../mobile/table-recall.js');
const course=require('../mobile/content/course.json');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('every existing grammar row is available as self-recall without rewriting its contents',()=>{
 assert.equal(course.atlas.length,16);
 assert.equal(course.atlas.reduce((sum,s)=>sum+s.tables.length,0),73);
 assert.equal(recall.countAll(),364);
 let seen=0;
 for(let s=0;s<course.atlas.length;s++)for(let t=0;t<course.atlas[s].tables.length;t++){
  const original=course.atlas[s].tables[t];
  const cards=recall.items(s,t);
  assert.equal(cards.length,original.rows.length);
  for(let r=0;r<cards.length;r++){
   const card=recall.get(s,t,r);
   assert.equal(card.prompt, String(original.rows[r][0]));
   assert.deepEqual(card.answers.map(a=>a.text),original.rows[r].slice(1).map(String));
   assert.deepEqual(card.answers.map(a=>a.header),original.headers.slice(1).map(String));
   seen++;
  }
 }
 assert.equal(seen,364);
});
test('missing rows/tables cannot be fabricated, and last index is bounded',()=>{
 assert.throws(()=>recall.items(16,0));
 assert.throws(()=>recall.items(0,999));
 assert.throws(()=>recall.get(0,0,999));
});
test('native grammar form recall is reveal-on-demand and never updates objective lesson grades',()=>{
 assert.match(app,/import tableRecall from '\.\/table-recall'/);
 assert.match(app,/const recallItems=tableRecall\.items\(section,tableIndex\)/);
 assert.match(app,/Тренировать формы · скрыть ответы/);
 assert.match(app,/recallEnabled&&recallItem/);
 assert.match(app,/!recallRevealed\?<Action secondary onPress=\{\(\)=>setRecallRevealed\(true\)\}/);
 assert.match(app,/recallItem\.answers\.map/);
 assert.match(app,/Следующая форма →/);
 assert.match(app,/setRecallIndex\(0\);setRecallRevealed\(false\);\},\[section,tableIndex\]/);
 assert.match(app,/Самопроверка не влияет на оценки и прогресс уроков/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
