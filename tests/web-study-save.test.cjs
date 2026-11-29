const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/adaptive/web.js'),'utf8');

function mountWeb(){
 let progress={miAdaptive7:{availableMinutes:15,events:[]},miJourney3:{taskReviews:{},lessonReviews:{}}};
 const handlers={};
 const mount={
  style:{},innerHTML:'',
  addEventListener:(kind,fn)=>{handlers[kind]=fn;},
  querySelector:()=>({value:'21'})
 };
 const doc={
  createElement:()=>mount,
  body:{appendChild:()=>{}},
  addEventListener:()=>{}
 };
 const core={
  dailyPlan:()=>({assignments:[],deferredReviews:0}),
  weekSummary:()=>({minutes:0,activeDays:0,wordsPracticed:0,correct:0,attempted:0}),
  dayProgress:()=>({plannedMinutes:21,actualMinutes:0,wordsPracticed:0,remainingSuggestedMinutes:21}),
  activityCalendar:()=>[],
  skillEvidence:()=>[]
 };
 const bridge={
  read:p=>p.miAdaptive7,
  dueFromReviews:()=>[],
  setMinutes:(p,n)=>({...p,miAdaptive7:{...p.miAdaptive7,availableMinutes:n}}),
  add:(p,e)=>({...p,miAdaptive7:{...p.miAdaptive7,events:[...p.miAdaptive7.events,e]}})
 };
 const store={
  loadProgress:()=>progress,
  saveProgress:p=>{progress=p;}
 };
 vm.runInNewContext(source,{document:doc,MiAdaptiveCore:core,MiAdaptiveBridge:bridge,StateStore:store,Date,FormData:class{},Math});
 const click=(name,dataset={})=>handlers.click({target:{closest:()=>({dataset,hasAttribute:key=>key==='data-r7-'+name})}});
 return {click,mount,get:()=>progress};
}

test('Web cockpit saves time without strict-mode ReferenceError after persistence',()=>{
 const ui=mountWeb();
 ui.click('toggle');
 ui.click('save-minutes');
 assert.equal(ui.get().miAdaptive7.availableMinutes,21);
 assert.match(ui.mount.innerHTML,/План обновлён/);
 assert.doesNotMatch(ui.mount.innerHTML,/R7 не может прочитать данные/);
});

test('Web cockpit gives a usable message if the native R6 lesson handler is missing',()=>{
 const ui=mountWeb();
 ui.click('toggle');
 ui.click('route-lesson',{r7RouteLesson:'A1-01'});
 assert.match(ui.mount.innerHTML,/Открой урок через раздел/);
 assert.doesNotMatch(ui.mount.innerHTML,/R7 не может прочитать данные/);
});
test('Unavailable originals navigation is explained rather than closing the panel silently',()=>{
 const ui=mountWeb();
 ui.click('toggle');
 ui.click('originals');
 assert.match(ui.mount.innerHTML,/Оригиналы доступны в разделе/);
});
