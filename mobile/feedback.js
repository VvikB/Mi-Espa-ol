/* LEARN-02 feedback presentation from existing authored task content.
 * Pure view model: no scores, grade, achievements or study time are created here.
 */
function feedbackFor(task,result){
 if(!task||!result)throw Error('Нет результата задания для обратной связи');
 const objective=result.objective===true;
 const self=result.kind==='self';
 const study=result.kind==='study';
 const checked=objective&&!self&&!study;
 const answer=typeof result.answer==='string'?result.answer.trim():null;
 const explanation=typeof task.explanation==='string'?task.explanation.trim():'';
 const expected=typeof task.expected==='string'?task.expected.trim():'';
 const sample=Array.isArray(task.rubric)?task.rubric.filter(x=>typeof x==='string'&&x.trim()).slice(0,3):[];
 let title,description,nextAction;
 if(study){
  title='Материал изучен';
  description='Просмотр объяснения или диалога не считается правильным ответом.';
  nextAction='Продолжи к практическому заданию.';
 }else if(self){
  title='Самостоятельная практика записана';
  description='Это полезная практика, но приложение не проверяет автоматически свободную речь и письмо.';
  nextAction='Сравни фразу с образцом и продолжи обучение.';
 }else if(!objective){
  title='Практика без объективной оценки';
  description=task.type==='listening'
    ?'Звук не подтверждён или использована текстовая подсказка. Результат не засчитывается как проверенное аудирование.'
    :'Ответ сохранён без подтверждённой объективной оценки.';
  nextAction='Для проверки аудирования нужен действительно услышанный звук; можно продолжить как чтение.';
 }else if(result.ok===true){
  title='Верно!';
  description='Ответ проверен по вариантам, предусмотренным в задании.';
  nextAction='Продолжай: следующим шагом закрепим материал.';
 }else{
  title='Есть ошибка — разберём её';
  description='Сравни свой ответ с эталоном и обрати внимание на объяснение.';
  nextAction='Повтори правило и попробуй похожее задание при следующем повторении.';
 }
 return {title,description,nextAction,objective:checked,
  showExpected:checked&&!!expected,expected:checked?expected:null,
  submitted:answer,explanation,sample,needsReview:checked&&result.ok!==true};
}
module.exports={feedbackFor};
