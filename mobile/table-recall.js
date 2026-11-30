/* Offline self-recall over all published digital grammar tables.
 * Displays real atlas cells verbatim; NEVER converts exposure into a graded task.
 * Does not modify lesson IDs, source assets or the student's course progress.
 */
const atlas=require('./content/course.json').atlas;
function items(sectionIndex,tableIndex){
 const table=atlas[sectionIndex]?.tables?.[tableIndex];
 if(!table)throw Error('Неизвестная грамматическая таблица');
 return table.rows.filter(row=>row.length>=2).map((row,index)=>({
  id:table.id+':recall:'+index,
  promptHeader:String(table.headers[0]),prompt:String(row[0]),
  answers:row.slice(1).map((text,j)=>({header:String(table.headers[j+1]),text:String(text)}))
 }));
}
function get(sectionIndex,tableIndex,rowIndex){
 const list=items(sectionIndex,tableIndex);
 if(!Number.isInteger(rowIndex)||rowIndex<0||rowIndex>=list.length)throw Error('Неизвестная карточка таблицы');
 return list[rowIndex];
}
function countAll(){
 return atlas.reduce((sum,section)=>sum+section.tables.reduce((n,table)=>n+table.rows.filter(row=>row.length>=2).length,0),0);
}
module.exports={items,get,countAll};
