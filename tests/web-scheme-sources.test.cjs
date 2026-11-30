const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const web=fs.readFileSync(path.resolve(__dirname,'../src/schemes.js'),'utf8');
const native=require('../mobile/scheme-sources.js');
const core=require('../data/core.json');

test('web and Expo both distinguish seven thematic notes from unsourced eighth scheme',()=>{
 assert.equal(core.schemes.length,8);
 assert.equal(native.RECORDS.filter(x=>x.status==='THEMATIC_NOT_PAGE_VERIFIED').length,7);
 assert.equal(native.getSource(7).status,'NO_CONFIRMED_MANUSCRIPT');
 assert.match(web,/function sourceStatus\(i\)/);
 assert.match(web,/i===7/);
 assert.match(web,/нет подтверждённого рукописного оригинала/);
 assert.match(web,/конкретная страница NOTES и дословность примеров ещё не проверены/);
});
test('web reports source uncertainty in both digital schemes and original archive',()=>{
 assert.match(web,/role="note"[^\n]*esc\(sourceStatus\(i\)\)/);
 assert.match(web,/sourceIndex=i;srcGroup='notes'/);
 assert.match(web,/sourceStatus\(sourceIndex\)/);
 assert.match(web,/страницы не подставляются как доказанный источник/);
 assert.doesNotMatch(web,/sourceIndex=i;srcIndex=i/);
});
test('web preserves historical exercises, handwriting browsing, and speech functions',()=>{
 for(const key of ['scheme-practice','data-scheme-check','data-scheme-next','data-scheme-source','data-scheme-save','AudioService.cancel()']){
  assert.ok(web.includes(key),key);
 }
});
