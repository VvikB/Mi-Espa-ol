/* R7 standalone HTML A2 preview. Same canonical authored A2 content as Expo.
 * Safe additive browser record in legacy progress; no false listening or speech grade.
 * MI_A2_WEB_DATA is injected at build time by tools/build_r7_preview.py.
 */
const A2Web=(()=>{
 const lessons=[MI_A2_WEB_DATA,MI_A2_WEB_DATA_02];
 let lesson=lessons[0];
 const storageKey=()=>lesson.id==='A2-01'?'miA2Web':'miA2Web02';
 let feedback=null,openedTranscript=false;
 const base=()=>({step:0,results:{},completed:false});
 const read=()=>{
  const p=state[storageKey()];
  if(!p||typeof p!=='object'||!Number.isInteger(p.step)||p.step<0||p.step>lesson.tasks.length)return base();
  return p;
 };
 const norm=s=>String(s||'').normalize('NFC').trim().toLocaleLowerCase('es').replace(/[¿¡!?.,;:]/g,'').replace(/\s+/g,' ');
 const audio=(s,label='🔊')=>'<button type="button" data-a2-audio="'+encodeURIComponent(s)+'">'+esc(label)+'</button>';
 const heading=(x)=>'<h3>'+esc(x)+'</h3>';
 const explain=()=>'<details class="lesson"><summary>Объяснения и исключения · '+lesson.explanations.length+'</summary>'+lesson.explanations.map(x=>'<div class="lesson">'+heading(x.title)+'<p>'+esc(x.text)+'</p><details><summary>Подробнее</summary><p>'+esc(x.referenceText)+'</p></details></div>').join('')+'</details>';
 const lexicon=()=>'<details class="lesson"><summary>Слова и выражения · '+lesson.lexicon.length+'</summary>'+lesson.lexicon.map(x=>'<div class="row between"><span><b lang="es">'+esc(x.es)+'</b> — '+esc(x.ru)+'</span>'+audio(x.es)+'</div>').join('')+'</details>';
 const dialogue=()=>'<details class="lesson"><summary>Диалог · '+lesson.dialogue.length+' реплик</summary>'+lesson.dialogue.map(x=>'<div class="lesson"><b>'+esc(x.speaker)+'</b><p lang="es">'+esc(x.es)+' '+audio(x.es)+'</p><p class="muted">'+esc(x.ru)+'</p></div>').join('')+'</details>';
 function render(){
  const p=read(),t=lesson.tasks[p.step];
  const selector='<nav aria-label="Выбор опубликованного урока A2" class="row">'+lessons.map(x=>'<button type="button" data-a2-select="'+x.id+'" '+(lesson.id===x.id?'aria-current="true"':'')+'>'+esc(x.id+' · '+x.title)+'</button>').join('')+'</nav>';
  const intro='<section class="panel">'+selector+'<p class="muted">A2 · НОВЫЙ АВТОРСКИЙ УРОК · единый текст с Expo</p><h2>'+esc(lesson.title)+'</h2><p>'+esc(lesson.objective)+'</p><p class="warning">Материал написан для Mi Español. Он не является дословной оцифровкой личных конспектов. Региональные варианты испанского объяснены в справке.</p><p>Пройдено шагов: '+Object.keys(p.results||{}).length+' из '+lesson.tasks.length+'. Самостоятельные письменные и устные ответы не оцениваются как объективно правильные.</p></section>';
  if(!t)return intro+'<section class="panel"><h3>Урок пройден</h3><p>Все '+lesson.tasks.length+' шагов просмотрены. Это не сертификат A2: проверьте ошибки и продолжайте курс.</p><button type="button" data-a2-restart>Пройти заново</button></section>';
  let extra='';
  if(t.stage==='explanation')extra=explain();
  if(t.stage==='dialogue')extra=dialogue();
  if(t.stage==='lexicon')extra=lexicon();
  if(t.type==='reading')extra='<p lang="es">'+esc(t.text)+'</p>';
  if(t.type==='listening')extra='<div class="row">'+audio(t.text,'🔊 Слушать без текста')+'<button type="button" data-a2-transcript>Открыть текст вместо аудио</button></div>'+
    (openedTranscript?'<p lang="es">'+esc(t.text)+'</p>':'')+'<p class="muted">Аудио в браузере — тренировка понимания; технически подтверждённого прослушивания нет, поэтому результаты не засчитываются как объективно проверенное аудирование.</p>';
  if(t.type==='writing'||t.type==='speaking')extra='<p class="muted">Рубрика для самопроверки: '+t.rubric.map(esc).join('; ')+'</p>';
  const input=t.stage?'':(t.options?.length?
    '<div role="group" aria-label="Выберите ответ">'+t.options.map((s,i)=>'<label class="row"><input type="radio" name="a2-answer" value="'+esc(s)+'">'+esc(s)+'</label>').join('')+'</div>':
    '<label for="a2-answer">Ваш ответ</label>'+(t.type==='writing'||t.type==='speaking'?'<textarea id="a2-answer" class="field" rows="4"></textarea>':'<input id="a2-answer" class="field" autocomplete="off" lang="es">'));
  const fb=feedback&&feedback.id===t.id?'<div class="answer" role="status"><b>'+esc(feedback.message)+'</b>'+(feedback.showExpected?'<p>Эталон: <span lang="es">'+esc(t.expected)+'</span></p>':'')+'<p>'+esc(t.explanation||'')+'</p></div>':'';
  return intro+'<section class="panel"><p class="muted">Шаг '+(p.step+1)+' из '+lesson.tasks.length+(t.control?' · контроль':' · практика')+'</p>'+heading(t.prompt)+extra+input+fb+
    '<div class="row">'+(t.stage||(feedback?.id===t.id&&feedback.valid===true)?'<button class="primary" type="button" data-a2-next>Следующий шаг →</button>':'<button class="primary" type="button" data-a2-check>Проверить</button>')+
    (feedback?.id===t.id?'<button type="button" data-a2-retry>Попробовать ещё раз</button>':'')+'</div>'+
    '<p class="muted">Продвижение сохраняется локально в HTML отдельно от Expo. Изучение и самопроверка не доказывают владение уровнем A2.</p></section>';
 }
 function check(){
  const p=read(),t=lesson.tasks[p.step];if(!t||t.stage)return;
  const text=document.getElementById('a2-answer');
  const selected=document.querySelector('input[name="a2-answer"]:checked');
  const answer=String(selected?.value??text?.value??'').trim();
  if(!answer){feedback={id:t.id,valid:false,message:'Сначала выбери или введи ответ.',showExpected:false,answer};renderPage();return;}
  const self=['speaking','writing'].includes(t.type);
  const heard=t.type==='listening';
  const ok=!self&&[t.expected,...(t.alternatives||[])].some(x=>norm(x)===norm(answer));
  feedback={id:t.id,valid:true,answer,ok,self,objective:!heard&&!self,message:self?'Текст сохранится как самостоятельная практика. Объективной оценки нет.':heard?'Сверьте ответ с записью. Прослушивание не подтверждено технически.':ok?'Верно!':'Сравните ответ с эталоном.',showExpected:!self};
  renderPage();
 }
 function next(){
  const p=read(),t=lesson.tasks[p.step];if(!t)return;
  if(!t.stage&&(feedback?.id!==t.id||feedback.valid!==true))return;
  const result=t.stage?{kind:'study',objective:false}:{
   kind:t.type==='writing'||t.type==='speaking'?'self':t.type,
   objective:feedback.objective===true,ok:feedback.objective?feedback.ok:null,
   answer:feedback.answer||'',transcriptOpened:openedTranscript
  };
  const updated={step:p.step+1,results:{...(p.results||{}),[t.id]:result},completed:p.step+1===lesson.tasks.length};
  const previous=state[storageKey()];
  state[storageKey()]=updated;
  try {
   if(save()===true){feedback=null;openedTranscript=false;renderPage();}
   else state[storageKey()]=previous;
  } catch(error) {
   state[storageKey()]=previous;
   throw error;
  }
 }
 function renderPage(){const area=document.getElementById('app');if(area&&libMode==='a2'&&view==='library')area.innerHTML=libraryHTML();}
 function restart(){
  const previous=state[storageKey()];
  state[storageKey()]=base();
  try {
   if(save()===true){feedback=null;openedTranscript=false;renderPage();}
   else state[storageKey()]=previous;
  } catch(error) {
   state[storageKey()]=previous;
   throw error;
  }
 }
 document.addEventListener('click',e=>{
  const target=e.target.closest('[data-a2-check],[data-a2-next],[data-a2-retry],[data-a2-restart],[data-a2-audio],[data-a2-transcript],[data-a2-select]');
  if(!target||libMode!=='a2'||view!=='library')return;
  if(target.hasAttribute('data-a2-select')){const chosen=lessons.find(x=>x.id===target.dataset.a2Select);if(chosen){lesson=chosen;feedback=null;openedTranscript=false;renderPage();}}
  else if(target.hasAttribute('data-a2-check'))check();
  else if(target.hasAttribute('data-a2-next'))next();
  else if(target.hasAttribute('data-a2-retry')){feedback=null;renderPage();}
  else if(target.hasAttribute('data-a2-restart'))restart();
  else if(target.hasAttribute('data-a2-transcript')){openedTranscript=true;renderPage();}
  else if(target.hasAttribute('data-a2-audio'))speak(decodeURIComponent(target.dataset.a2Audio));
 });
 return {render,read};
})();
