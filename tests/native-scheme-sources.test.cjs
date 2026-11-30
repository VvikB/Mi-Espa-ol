const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const source=require('../mobile/scheme-sources.js');
const core=require('../data/core.json');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');
test('all eight scheme source records preserve historical source number without invented page mapping',()=>{
 assert.equal(source.RECORDS.length,core.schemes.length);
 assert.equal(source.NOTES.length,7);
 for(let i=0;i<8;i++){
  assert.equal(source.getSource(i).legacySource,core.schemes[i].source);
  assert.equal(source.getSource(i).noteId,null);
 }
 assert.deepEqual(source.NOTES,['NOTES-01','NOTES-02','NOTES-03','NOTES-04','NOTES-05','NOTES-06','NOTES-07']);
});
test('seventh thematic notes are not treated as a literal verified transcription',()=>{
 for(let i=0;i<7;i++){
  assert.equal(source.getSource(i).status,'THEMATIC_NOT_PAGE_VERIFIED');
  assert.equal(source.getSource(i).noteGroup,'notes');
 }
});
test('eighth scheme explicitly has no confirmed handwritten manuscript',()=>{
 const entry=source.getSource(7);
 assert.equal(entry.status,'NO_CONFIRMED_MANUSCRIPT');
 assert.equal(entry.noteGroup,null);
 assert.match(entry.detail,/нет подтверждённого оригинала/);
 assert.throws(()=>source.getSource(8));
});
test('Expo visibly explains source uncertainty rather than automatically claiming a precise note page',()=>{
 assert.match(app,/schemeSources\.getSource\(schemeIndex\)\.detail/);
 assert.match(app,/Этот номер не равен идентификатору страницы NOTES/);
 assert.match(app,/Посмотреть архив семи конспектов/);
});
