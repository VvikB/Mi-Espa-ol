const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const links=require('../mobile/grammar-links.js');
const course=require('../mobile/content/course.json');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('all manually sourced task-to-rule links resolve to existing tasks and canonical digital tables',()=>{
 assert.ok(Object.keys(links.LINKS).length>=30);
 const ids=new Set(course.lessons.flatMap(l=>l.tasks.map(t=>t.id)));
 const keys=new Set(links.TABLES.map(t=>t.tableId));
 assert.equal(links.TABLES.length,73);
 for(const taskId of Object.keys(links.LINKS)){
  assert.ok(ids.has(taskId),'missing authored lesson task '+taskId);
  const link=links.forTask(taskId);
  assert.ok(keys.has(link.tableId));
  assert.equal(links.forTable(link.sectionIndex,link.tableIndex).some(x=>x.taskId===taskId),true);
 }
});
test('café accent error and other actual learner tasks point to semantically relevant existing table',()=>{
 assert.equal(links.forTask('A1-01:task:05').title,'Ударение');
 assert.equal(links.forTask('A1-02:task:05').title,'Presente: ser, estar, ir');
 assert.equal(links.forTask('A1-05:task:06').title,'Сочетание de + el / a + el');
 assert.equal(links.forTask('A1-01:task:01'),null);
 assert.deepEqual(links.forTable(-1,0),[]);
});
test('native lesson-to-grammar-to-lesson route does not modify progress schema',()=>{
 assert.match(app,/import grammarLinks from '\.\/grammar-links'/);
 assert.match(app,/grammarLinks\.forTask\(currentTask\.id\)/);
 assert.match(app,/setReturnToLesson\(true\);setTab\('grammar'\)/);
 assert.match(app,/Вернуться к текущему заданию/);
 assert.match(app,/Связанные задания A1/);
 assert.match(app,/Открыть правило для повторения/);
 assert.match(app,/grammarLinks\.forTask\(reviewDue\[0\]\.id\)/);
 assert.match(app,/relatedExercises\.map\(x=>x\.lessonId\)/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
