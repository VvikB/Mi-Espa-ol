/* Editorial links from already authored A1 tasks to existing digital tables.
 * Explicit by immutable task ID: NO invented source pages or fuzzy auto-linking.
 * A link means a related learning rule, not verified verbatim correspondence
 * with one of the 16 original photos.
 */
const course=require('./content/course.json');
const LINKS=Object.freeze({
 'A1-01:task:04':'Правила чтения',
 'A1-01:task:05':'Ударение',
 'A1-01:task:06':'Правила чтения',
 'A1-01:task:11':'Отрицания: позиции слова no',
 'A1-01:task:14':'Ударение',
 'A1-01:task:15':'Ударение',
 'A1-01:task:16':'Вопросительные',
 'A1-01:task:17':'Правила чтения',
 'A1-02:task:04':'Когда артикль обычно отсутствует',
 'A1-02:task:05':'Presente: ser, estar, ir',
 'A1-02:task:06':'Множественное число существительных',
 'A1-02:task:11':'Presente: ser, estar, ir',
 'A1-02:task:14':'Presente: ser, estar, ir',
 'A1-02:task:15':'Род и число существительных',
 'A1-02:task:16':'Presente: ser, estar, ir',
 'A1-02:task:17':'Presente: ser, estar, ir',
 'A1-03:task:04':'Возвратные местоимения',
 'A1-03:task:05':'Presente regular',
 'A1-03:task:06':'Возвратные местоимения',
 'A1-03:task:11':'Presente: ser, estar, ir',
 'A1-03:task:14':'Presente: tener, hacer, poder, venir',
 'A1-03:task:15':'Отрицания: позиции слова no',
 'A1-03:task:16':'Presente regular',
 'A1-03:task:17':'Возвратные местоимения',
 'A1-04:task:05':'Количественные',
 'A1-04:task:06':'Множественное число существительных',
 'A1-04:task:15':'Артикли: все формы (стр. 2 оригинала)',
 'A1-04:task:16':'Количественные',
 'A1-05:task:05':'Presente: ser, estar, ir',
 'A1-05:task:06':'Сочетание de + el / a + el',
 'A1-05:task:14':'Presente: ser, estar, ir',
 'A1-05:task:16':'Артикли: все формы (стр. 2 оригинала)',
 'A1-05:task:17':'Вопросительные',
 'A1-06:task:04':'Presente: ser, estar, ir',
 'A1-06:task:06':'Presente: ser, estar, ir',
 'A1-06:task:14':'Presente: ser, estar, ir',
 'A1-06:task:15':'Указательные: расстояние, род и число',
 'A1-06:task:16':'Presente: ser, estar, ir'
});
const TABLES=Object.freeze(course.atlas.flatMap((chapter,sectionIndex)=>
 chapter.tables.map((table,tableIndex)=>({sectionIndex,tableIndex,tableId:table.id,title:table.title}))));
function forTask(taskId){
 const title=LINKS[taskId];
 if(!title)return null;
 const table=TABLES.find(t=>t.title===title);
 if(!table)throw Error('Linked grammar rule missing: '+title);
 return {...table,taskId};
}
function forTable(sectionIndex,tableIndex){
 const table=TABLES.find(t=>t.sectionIndex===sectionIndex&&t.tableIndex===tableIndex);
 if(!table)return [];
 return course.lessons.flatMap(l=>l.tasks.filter(t=>LINKS[t.id]===table.title)
   .map(t=>({lessonId:l.id,lessonTitle:l.title,taskId:t.id,prompt:t.prompt})));
}
module.exports={LINKS,TABLES,forTask,forTable};
