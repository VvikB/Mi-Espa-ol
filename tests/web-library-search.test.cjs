const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const web=fs.readFileSync(path.resolve(__dirname,'../src/core.js'),'utf8');
const db=require('../data/core.json');
const native=require('../mobile/library-index.js');
const begin=web.indexOf('function normalizeGrammarQuery(');
const end=web.indexOf('function tablesHTML(){',begin);
assert.ok(begin>=0&&end>begin,'Search functions available in HTML source');
const functions=web.slice(begin,end).replace(/document\.addEventListener\('click',e=>\{[\s\S]*?\}\);(?=\nfunction moveGrammar)/,'');
const context={
 DB:db,grammarQuery:'',section:0,table:0,studyHide:false,
 esc:x=>String(x).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])),
 setLib:x=>{context.currentMode=x;}
};
vm.createContext(context);
vm.runInContext(functions,context);
function matches(query){context.grammarQuery=query;return Array.from(context.grammarMatches(),x=>({chapterIndex:x.chapterIndex,entryIndex:x.entryIndex,title:x.title}));}
test('HTML and Expo use all the same 73 actual digital grammar source tables',()=>{
 const webList=Array.from(context.grammarEntries());
 assert.equal(db.atlas.length,16);
 assert.equal(webList.length,73);
 assert.equal(native.ITEMS.length,73);
 for(let i=0;i<73;i++){
  assert.equal(webList[i].title,native.ITEMS[i].title);
  assert.equal(webList[i].chapterIndex,native.ITEMS[i].sectionIndex);
  assert.equal(webList[i].entryIndex,native.ITEMS[i].tableIndex);
 }
});
test('HTML and Expo match on accents, Russian titles, examples, and no matches',()=>{
 for(const query of ['café','cafe','артикли','ñ','jamón','queso','несуществующее правило']){
  const webHits=matches(query).map(x=>x.title);
  const nativeHits=native.search(query).map(x=>x.title);
  assert.deepEqual(webHits,nativeHits,query);
 }
 assert.ok(matches('café').some(x=>x.title==='Ударение'));
});
test('HTML table navigation crosses chapter boundaries and preserves the current progress',()=>{
 assert.equal(context.moveGrammar(-1),false);
 const last=db.atlas[0][1].length-1;
 assert.equal(context.jumpGrammar(0,last),true);
 assert.equal(context.moveGrammar(1),true);
 assert.equal(context.section,1);
 assert.equal(context.table,0);
 assert.equal(context.moveGrammar(-1),true);
 assert.equal(context.section,0);
 assert.equal(context.table,last);
 assert.equal(context.jumpGrammar(16,0),false);
 assert.equal(context.jumpGrammar(0,999),false);
 assert.doesNotMatch(functions,/state\.[a-zA-Z]+\s*=/);
});
test('HTML results and preview escape user-controlled and source-provided strings',()=>{
 context.grammarQuery='<script>';
 const html=context.grammarResultsHTML();
 assert.doesNotMatch(html,/<script>/);
 context.grammarQuery='cafe';
 assert.match(context.grammarResultsHTML(),/data-grammar-hit=/);
 assert.match(web,/data-grammar-prev/);
 assert.match(web,/data-grammar-next/);
 assert.match(web,/Открыть архив 16 оригиналов/);
 assert.doesNotMatch(web,/Открыть оригинал страницы \$\{section\+1\}/);
});
