/* Mi Español R7: input quality guard. PURE validation; no grading, storage or migration.
 * An ordinary misspelling is a valid attempt. Garbage must be clarified before grading.
 * Apply only to short free-text objective prompts, never open writing/speaking.
 */
function checkShortAnswer(task,input){
 if(!task||task.stage||!['input','reading'].includes(task.type)||Array.isArray(task.options)&&task.options.length) return {valid:true,reason:null};
 const raw=String(input??'').trim();
 if(!raw) return {valid:false,reason:'Введи ответ перед проверкой.'};
 const source=[task.expected,...(task.alternatives||[])].filter(x=>typeof x==='string');
 const lengths=source.map(s=>s.trim().length);
 const maxLen=Math.max(0,...lengths);
 if(!maxLen)return {valid:true,reason:null};
 // Long sentences need normal essay validation, not a short-answer heuristic.
 if(maxLen>48)return {valid:true,reason:null};
 const limit=Math.max(18,Math.ceil(maxLen*3)+5);
 if(raw.length>limit)return {valid:false,reason:'Ответ слишком длинный для этого задания. Введи слово или короткую фразу.'};
 if(/[\u{1F300}-\u{1FAFF}]/u.test(raw))return {valid:false,reason:'В этом упражнении введи испанское слово, а не символы или эмодзи.'};
 if(/[А-Яа-яЁё]/u.test(raw))return {valid:false,reason:'Здесь нужен ответ на испанском языке.'};
 if(/[^a-zA-ZáéíóúüñàèìòùÁÉÍÓÚÜÑÀÈÌÒÙ0-9\s¿?¡!.,;:()'’\-]/u.test(raw))
  return {valid:false,reason:'Проверь символы в ответе: нужны испанские буквы и обычная пунктуация.'};
 if(/([a-záéíóúüñ])\1{4,}/iu.test(raw))return {valid:false,reason:'Проверь повторяющиеся буквы. Похоже, произошёл случайный ввод.'};
 const accentCount=(raw.match(/[áéíóúüÁÉÍÓÚÜ]/gu)||[]).length;
 if(maxLen<=10&&accentCount>=4)return {valid:false,reason:'Слишком много знаков ударения для одного слова. Перепроверь ввод.'};
 return {valid:true,reason:null};
}
module.exports={checkShortAnswer};
