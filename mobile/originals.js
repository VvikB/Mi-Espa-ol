/* Exact canonical source scans. Static Metro requires keep them bundled offline.
 * Original WebP bytes remain unchanged in /assets/pages; no generated substitutes.
 */
const PAGES={
  'GRAMMAR-01':require('../assets/pages/GRAMMAR-01.webp'),
  'GRAMMAR-02':require('../assets/pages/GRAMMAR-02.webp'),
  'GRAMMAR-03':require('../assets/pages/GRAMMAR-03.webp'),
  'GRAMMAR-04':require('../assets/pages/GRAMMAR-04.webp'),
  'GRAMMAR-05':require('../assets/pages/GRAMMAR-05.webp'),
  'GRAMMAR-06':require('../assets/pages/GRAMMAR-06.webp'),
  'GRAMMAR-07':require('../assets/pages/GRAMMAR-07.webp'),
  'GRAMMAR-08':require('../assets/pages/GRAMMAR-08.webp'),
  'GRAMMAR-09':require('../assets/pages/GRAMMAR-09.webp'),
  'GRAMMAR-10':require('../assets/pages/GRAMMAR-10.webp'),
  'GRAMMAR-11':require('../assets/pages/GRAMMAR-11.webp'),
  'GRAMMAR-12':require('../assets/pages/GRAMMAR-12.webp'),
  'GRAMMAR-13':require('../assets/pages/GRAMMAR-13.webp'),
  'GRAMMAR-14':require('../assets/pages/GRAMMAR-14.webp'),
  'GRAMMAR-15':require('../assets/pages/GRAMMAR-15.webp'),
  'GRAMMAR-16':require('../assets/pages/GRAMMAR-16.webp'),
  'NOTES-01':require('../assets/pages/NOTES-01.webp'),
  'NOTES-02':require('../assets/pages/NOTES-02.webp'),
  'NOTES-03':require('../assets/pages/NOTES-03.webp'),
  'NOTES-04':require('../assets/pages/NOTES-04.webp'),
  'NOTES-05':require('../assets/pages/NOTES-05.webp'),
  'NOTES-06':require('../assets/pages/NOTES-06.webp'),
  'NOTES-07':require('../assets/pages/NOTES-07.webp'),
  '7529':require('../assets/pages/7529.webp'),
  '7530':require('../assets/pages/7530.webp')
};
const IDS=Object.freeze(Object.keys(PAGES));
const GROUPS=Object.freeze([
 {id:'grammar',title:'Грамматические оригиналы',ids:Object.freeze(IDS.filter(id=>id.startsWith('GRAMMAR-')))},
 {id:'notes',title:'Личные конспекты',ids:Object.freeze(IDS.filter(id=>id.startsWith('NOTES-')))},
 {id:'words',title:'Словарные листы',ids:Object.freeze(IDS.filter(id=>id==='7529'||id==='7530'))}
]);
function getOriginal(id){return Object.prototype.hasOwnProperty.call(PAGES,String(id))?PAGES[String(id)]:null;}
function referencesForLesson(lesson){
 return (Array.isArray(lesson?.originalMaterials)?lesson.originalMaterials:[])
   .map(ref=>String(ref))
   .filter(ref=>Object.prototype.hasOwnProperty.call(PAGES,ref));
}
function displayName(id) {
 const k=String(id);
 return k.startsWith('GRAMMAR-')?'Грамматика · лист '+k.slice(8):
   k.startsWith('NOTES-')?'Конспект · лист '+k.slice(6):
   k==='7529'?'Словарь · лист 7529':k==='7530'?'Словарь · лист 7530':k;
}
module.exports={PAGES,IDS,GROUPS,getOriginal,referencesForLesson,displayName};
