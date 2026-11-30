const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const index=require('../mobile/library-index.js');
const course=require('../mobile/content/course.json');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('all source-derived digital grammar tables are indexed with stable section/table coordinates',()=>{
 const expected=course.atlas.reduce((n,g)=>n+g.tables.length,0);
 assert.equal(course.atlas.length,16);
 assert.equal(expected,73);
 assert.equal(index.ITEMS.length,expected);
 assert.equal(new Set(index.ITEMS.map(x=>x.id)).size,expected);
 for(const item of index.ITEMS){
  const original=course.atlas[item.sectionIndex].tables[item.tableIndex];
  assert.equal(original.id,item.id);
  assert.equal(original.title,item.title);
 }
});
test('searches source titles, exceptions, Spanish accents and example table rows, offline',()=>{
 assert.ok(index.search('артикли').length>0);
 assert.ok(index.search('café').some(x=>x.title==='Ударение'));
 assert.ok(index.search('cafe').some(x=>x.title==='Ударение'));
 assert.ok(index.search('ñ').some(x=>x.title==='Правила чтения'));
 assert.ok(index.search('несуществующее правило').length===0);
 assert.deepEqual(index.search(''),[]);
 assert.ok(index.search('a').length<=25);
});
test('table browsing crosses section boundaries without duplicates and refuses to run out of bounds',()=>{
 assert.equal(index.adjacent(0,0,-1),null);
 assert.equal(index.adjacent(15,course.atlas[15].tables.length-1,1),null);
 const last=course.atlas[0].tables.length-1;
 assert.deepEqual(index.adjacent(0,last,1),{sectionIndex:1,tableIndex:0});
 assert.deepEqual(index.adjacent(1,0,-1),{sectionIndex:0,tableIndex:last});
 assert.throws(()=>index.adjacent(0,0,0));
});
test('Expo presents grammar search, navigable results and accessible step buttons',()=>{
 assert.match(app,/import libraryIndex from '\.\/library-index'/);
 assert.match(app,/const \[grammarSearch,setGrammarSearch\]=useState\(''\)/);
 assert.match(app,/libraryIndex\.search\(grammarSearch\)/);
 assert.match(app,/accessibilityLabel="Поиск по электронной грамматике"/);
 assert.match(app,/setSection\(hit\.sectionIndex\);setTableIndex\(hit\.tableIndex\);setGrammarSearch\(''\)/);
 assert.match(app,/libraryIndex\.adjacent\(section,tableIndex,-1\)/);
 assert.match(app,/libraryIndex\.adjacent\(section,tableIndex,1\)/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
