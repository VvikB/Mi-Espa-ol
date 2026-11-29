/* LEARN-02 read-only course journey: never certifies CEFR levels.
 * All lesson ids and scores are drawn from the existing canonical native bundle.
 */
const learning=require('./learning.js');
const LEVELS=['A1','A2','B1','B2'];
function journey(state){
 const course=learning.read(state);
 const lessons=learning.COURSE.lessons.map((lesson,index)=>{
  const progress=learning.lessonProgress(state,lesson.id);
  const isActive=course.active?.lessonId===lesson.id;
  const status=isActive?'active':progress.completed?'completed':progress.done>0?'started':'available';
  // Completion means all steps visited, not every checked answer correct.
  const needsReview=lesson.tasks.some(task=>{
   const graded=course.results[task.id],review=course.taskReviews?.[task.id];
   return review?review.needsWork===true:graded?.objective===true&&graded.ok===false;
  });
  return {id:lesson.id,index,level:lesson.level||lesson.id.split('-')[0],
   title:lesson.title,objective:lesson.objective,estimatedMinutes:lesson.estimatedMinutes,
   originalMaterials:(lesson.originalMaterials||[]).slice(),status,
   completedSteps:progress.done,totalSteps:progress.total,needsReview,
   checked:progress.checked,correct:progress.correct,
   nextStep:isActive?course.active.step+1:null};
 });
 const levels=LEVELS.map(level=>{
  const items=lessons.filter(x=>x.level===level);
  return {id:level,availableLessons:items.length,
   completedLessons:items.filter(x=>x.status==='completed').length,
   status:items.length?'available':'not-published'};
 });
 const next=lessons.find(x=>x.status==='active')||
   lessons.find(x=>x.status==='started')||
   lessons.find(x=>x.status==='available')||null;
 return {levels,lessons,nextLessonId:next?.id||null,
  note:'Доступные уроки не равны подтверждённому владению языком. Уровень A1–B2 не сертифицируется автоматически.'};
}
module.exports={LEVELS,journey};
