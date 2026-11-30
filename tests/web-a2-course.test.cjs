const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const lesson=require('../mobile/content/a2-01.js');
const lesson02=require('../mobile/content/a2-02.js');
const source=fs.readFileSync(path.resolve(__dirname,'../src/a2-web.js'),'utf8');
const builder=fs.readFileSync(path.resolve(__dirname,'../tools/build_r7_preview.py'),'utf8');
const core=fs.readFileSync(path.resolve(__dirname,'../src/core.js'),'utf8');

function mount(saveBehavior='success'){
 let handler,answer='',renders=0,saveCalls=0;
 const app={innerHTML:''};
 const state={answers:{'existing-A1-legacy':{ok:true}}};
 const document={
  addEventListener:(name,cb)=>{if(name==='click')handler=cb;},
  getElementById:(name)=>name==='app'?app:{value:answer},
  querySelector:()=>null
 };
 const ctx={
  MI_A2_WEB_DATA:lesson,MI_A2_WEB_DATA_02:lesson02,state,document,view:'library',libMode:'a2',
  libraryHTML:()=>ctx.A2Web.render(),
  esc: s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])),
  speak:()=>{},
  save:()=>{saveCalls++;if(saveBehavior==='throw')throw Error('storage failed');return saveBehavior==='success';},
  encodeURIComponent,decodeURIComponent
 };
 vm.createContext(ctx);
 vm.runInContext(source+'\nthis.A2Web=A2Web;',ctx);
 const tap=name=>handler({target:{closest:()=>({
  dataset:{a2Select:name.startsWith('select-')?name.slice(7):undefined},hasAttribute:key=>key===(name.startsWith('select-')?'data-a2-select':'data-a2-'+name)
 })}});
 return {ctx,state,app,tap,setAnswer:v=>{answer=v;},getSaved:()=>saveCalls};
}
test('standalone HTML injects the exact canonical authored A2 record, no second hand-copied lesson',()=>{
 assert.match(builder,/mobile\/content\/a2-01\.js/);
 assert.match(builder,/mobile\/content\/a2-02\.js/);
 assert.match(builder,/JSON\.stringify\(require\(process\.argv\[1\]\)\)/);
 assert.match(builder,/src\/a2-web\.js/);
 assert.match(core,/\['a2','Урок A2 · новый'\]/);
 assert.match(core,/libMode==='a2'\?A2Web\.render\(\)/);
 assert.equal(lesson.tasks.length,20);
});
test('HTML A2 works through all 20 lesson steps and stores only separately scoped progress',()=>{
 const ui=mount();
 assert.match(ui.ctx.A2Web.render(),/A2 · НОВЫЙ АВТОРСКИЙ УРОК/);
 for(const item of lesson.tasks){
  if(!item.stage){
   ui.setAnswer(item.expected||'Mi propia frase');
   ui.tap('check');
   assert.match(ui.app.innerHTML,/Следующий шаг →/,item.id);
  }
  ui.tap('next');
 }
 assert.equal(ui.ctx.A2Web.read().step,20);
 assert.equal(ui.ctx.A2Web.read().completed,true);
 assert.equal(Object.keys(ui.ctx.A2Web.read().results).length,20);
 assert.deepEqual(ui.state.answers,{'existing-A1-legacy':{ok:true}});
 assert.equal(ui.getSaved(),20);
 assert.equal(ui.ctx.A2Web.read().results['A2-01:task:09'].objective,false);
 assert.equal(ui.ctx.A2Web.read().results['A2-01:task:13'].objective,false);
});
test('empty A2 answer cannot advance; reading transcript never yields verified listening',()=>{
 const ui=mount();
 for(let i=0;i<3;i++)ui.tap('next');
 assert.equal(ui.ctx.A2Web.read().step,3);
 ui.setAnswer('');
 ui.tap('check');
 ui.tap('next');
 assert.equal(ui.ctx.A2Web.read().step,3);
 ui.setAnswer('he');
 ui.tap('check');
 ui.tap('next');
 assert.equal(ui.ctx.A2Web.read().step,4);
 assert.match(source,/objective:!heard&&!self/);
 assert.match(source,/Прослушивание не подтверждено технически/);
});

test('failed browser persistence rolls back A2 progress and never discards legacy answers',()=>{
 const ui=mount('failure');
 ui.tap('next');
 assert.equal(ui.ctx.A2Web.read().step,0);
 assert.equal(ui.state.miA2Web,undefined);
 assert.deepEqual(ui.state.answers,{'existing-A1-legacy':{ok:true}});
 assert.equal(ui.getSaved(),1);
});
test('exception in browser save rolls back A2 memory before propagating the error',()=>{
 const ui=mount('throw');
 assert.throws(()=>ui.tap('next'),/storage failed/);
 assert.equal(ui.ctx.A2Web.read().step,0);
 assert.equal(ui.state.miA2Web,undefined);
});
test('failed restart restores previously completed A2 progress',()=>{
 const ui=mount();
 ui.tap('next');
 assert.equal(ui.ctx.A2Web.read().step,1);
 // Restart is only exposed when the lesson is complete; reach the end in the test.
 for(const item of lesson.tasks.slice(1)){
  if(!item.stage){ui.setAnswer(item.expected||'Mi propia frase');ui.tap('check');}
  ui.tap('next');
 }
 assert.equal(ui.ctx.A2Web.read().step,20);
 ui.ctx.save=()=>false;
 ui.tap('restart');
 assert.equal(ui.ctx.A2Web.read().step,20);
 assert.equal(ui.ctx.A2Web.read().completed,true);
});

test('A2-02 HTML opens and completes separately, preserving A2-01 progress and legacy A1 answers',()=>{
 const ui=mount();
 ui.tap('next');
 assert.equal(ui.ctx.A2Web.read().step,1);
 ui.tap('select-A2-02');
 assert.match(ui.ctx.A2Web.render(),/Как прошёл мой день/);
 assert.equal(ui.ctx.A2Web.read().step,0);
 for(const item of lesson02.tasks){
  if(!item.stage){ui.setAnswer(item.expected||'Mi propio relato');ui.tap('check');}
  ui.tap('next');
 }
 assert.equal(ui.ctx.A2Web.read().step,20);
 assert.equal(ui.ctx.A2Web.read().completed,true);
 assert.equal(Object.keys(ui.ctx.A2Web.read().results).length,20);
 ui.tap('select-A2-01');
 assert.equal(ui.ctx.A2Web.read().step,1);
 assert.equal(ui.state.miA2Web02.step,20);
 assert.deepEqual(ui.state.answers,{'existing-A1-legacy':{ok:true}});
 assert.equal(ui.ctx.A2Web.read().results['A2-01:task:09'],undefined);
});
