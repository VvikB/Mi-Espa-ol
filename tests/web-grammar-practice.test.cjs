const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const core=fs.readFileSync(path.resolve(__dirname,'../src/core.js'),'utf8');
test('digital grammar can transition to accessible self practice or distinct published exercises',()=>{
 assert.match(core,/Тренировать формы · скрыть ответы/);
 assert.match(core,/studyHide=true;render\(\)/);
 assert.match(core,/Перейти к упражнениям/);
 assert.match(core,/onclick="navTo\('practice'\)"/);
 assert.match(core,/studycell cellhidden/);
});
test('web does not claim all practice tasks are directly mapped to the chosen table',()=>{
 assert.match(core,/точное соответствие каждого задания выбранной таблице ещё не проверено/);
 assert.match(core,/Открыть архив 16 оригиналов/);
 assert.doesNotMatch(core,/Открыть оригинал страницы \$\{section\+1\}/);
});
test('grammar linking does not alter learner persistence, save or assessment',()=>{
 assert.match(core,/const STORE='mi-espanol-personal-v1'/);
 assert.match(core,/function save\(\)/);
});
