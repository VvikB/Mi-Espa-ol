/* Source-preserving practice of the 8 already authored schemes in data/core.json.
 * No new learning facts, grade percentages, schema changes or fake listening scores.
 */
const source=require('../data/core.json');
function getScheme(index){
 if(!Number.isInteger(index)||index<0||index>=source.schemes.length)throw Error('Неизвестная речевая схема');
 return source.schemes[index];
}
function getPrompt(index,questionIndex=0){
 const scheme=getScheme(index), quiz=scheme.quiz||[];
 if(!Number.isInteger(questionIndex)||questionIndex<0||questionIndex>=quiz.length)throw Error('Неизвестный вопрос схемы');
 const entry=quiz[questionIndex];
 if(!Array.isArray(entry)||typeof entry[0]!=='string'||typeof entry[1]!=='string'||!entry[0].trim()||!entry[1].trim())throw Error('Вопрос схемы не заполнен');
 return {id:'scheme-'+index+'-question-'+questionIndex,scheme:scheme.name,question:entry[0],expected:entry[1],source:scheme.source??null};
}
function normalize(value){return String(value??'').trim().normalize('NFC').toLocaleLowerCase('es').replace(/\s+/gu,' ').replace(/[¿?¡!.,;:]/gu,'');}
function checkAnswer(index,questionIndex,entered){
 const item=getPrompt(index,questionIndex);
 const raw=String(entered??'').trim();
 if(!raw)return {checked:false,correct:false,reason:'Введи ответ на испанском, затем проверь.',expected:null,entered:raw};
 // This is a self-contained formative activity, not a formal proficiency examination.
 return {checked:true,correct:normalize(raw)===normalize(item.expected),reason:'',expected:item.expected,entered:raw};
}
function questionCount(index){return (getScheme(index).quiz||[]).length;}
module.exports={getScheme,getPrompt,checkAnswer,questionCount,normalize};
