/* Source trace is deliberately conservative.
 * R5 docs/r5/RESTORATION_R5.md and docs/r5/UNVERIFIED.md verify thematic links
 * for seven schemes but do not provide trustworthy per-NOTES-NN exact mapping.
 * Skills/dársele bien/mal has NO confirmed manuscript among seven notes.
 * Historical 'source' numbers in data/core.json are NOT normalized NOTES IDs.
 */
const source=require('../data/core.json');
const NOTES=Object.freeze(Array.from({length:7},(_,i)=>'NOTES-'+String(i+1).padStart(2,'0')));
const RECORDS=Object.freeze(source.schemes.map((scheme,index)=>Object.freeze({
 index,name:scheme.name,legacySource:scheme.source??null,
 status:index===7?'NO_CONFIRMED_MANUSCRIPT':'THEMATIC_NOT_PAGE_VERIFIED',
 noteId:null,
 noteGroup:index===7?null:'notes',
 detail:index===7
  ?'Для этой восьмой цифровой схемы нет подтверждённого оригинала среди семи рукописных страниц. Она остаётся отдельным электронным учебным материалом.'
  :'Тематическая связь с личными конспектами указана в отчёте R5. Конкретная страница и дословность каждого примера пока не подтверждены; выбери оригинал в архиве.'
})));
function getSource(index){
 if(!Number.isInteger(index)||index<0||index>=RECORDS.length)throw Error('Неизвестная схема');
 return RECORDS[index];
}
module.exports={NOTES,RECORDS,getSource};
