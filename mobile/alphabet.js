/* A1 alphabet reference: 27 modern Spanish letters. Original authored educational data.
 * Names are Spain-preferred common names; voice playback remains unverified until device QA.
 * Digraphs CH and LL are not independent letters. No progress writes in this module.
 */
const LETTERS=Object.freeze([
 {letter:'A',name:'a',example:'agua',ru:'вода'},
 {letter:'B',name:'be',example:'barco',ru:'корабль'},
 {letter:'C',name:'ce',example:'casa',ru:'дом'},
 {letter:'D',name:'de',example:'día',ru:'день'},
 {letter:'E',name:'e',example:'elefante',ru:'слон'},
 {letter:'F',name:'efe',example:'familia',ru:'семья'},
 {letter:'G',name:'ge',example:'gato',ru:'кот'},
 {letter:'H',name:'hache',example:'hola',ru:'привет'},
 {letter:'I',name:'i',example:'isla',ru:'остров'},
 {letter:'J',name:'jota',example:'jardín',ru:'сад'},
 {letter:'K',name:'ka',example:'kilo',ru:'килограмм'},
 {letter:'L',name:'ele',example:'libro',ru:'книга'},
 {letter:'M',name:'eme',example:'madre',ru:'мать'},
 {letter:'N',name:'ene',example:'noche',ru:'ночь'},
 {letter:'Ñ',name:'eñe',example:'año',ru:'год'},
 {letter:'O',name:'o',example:'oso',ru:'медведь'},
 {letter:'P',name:'pe',example:'pan',ru:'хлеб'},
 {letter:'Q',name:'cu',example:'queso',ru:'сыр'},
 {letter:'R',name:'erre',example:'ratón',ru:'мышь'},
 {letter:'S',name:'ese',example:'sol',ru:'солнце'},
 {letter:'T',name:'te',example:'tarde',ru:'вечер / поздно'},
 {letter:'U',name:'u',example:'uva',ru:'виноград'},
 {letter:'V',name:'uve',example:'vaca',ru:'корова'},
 {letter:'W',name:'uve doble',example:'web',ru:'веб'},
 {letter:'X',name:'equis',example:'examen',ru:'экзамен'},
 {letter:'Y',name:'ye',example:'yo',ru:'я'},
 {letter:'Z',name:'zeta',example:'zapato',ru:'туфля'}
].map(x=>Object.freeze(x)));
const NOTES=Object.freeze([
 {id:'alphabet',title:'27 букв',text:'В современном испанском алфавите 27 букв, включая ñ. Сочетания ch и ll больше не считаются отдельными буквами.'},
 {id:'silent-h',title:'Немая h',text:'В начале слова hola буква h не произносится.'},
 {id:'enie',title:'n и ñ',text:'n и ñ — разные буквы. Например, ano и año имеют разное значение; внимательно следи за тильдой.'},
 {id:'qu',title:'qu перед e/i',text:'В словах queso и quince сочетание qu перед e/i передаёт звук [k]; u здесь не произносится.'},
 {id:'accent',title:'Ударение',text:'Слова, оканчивающиеся на гласную, n или s, обычно ударяются на предпоследний слог; надстрочный знак указывает на исключения.'},
 {id:'regions',title:'Испания и Латинская Америка',text:'Название буквы и произношение слова — не одно и то же. Звуки c и z могут различаться по региону; это не делает региональный вариант ошибкой.'}
].map(x=>Object.freeze(x)));
function getLetter(letter){return LETTERS.find(x=>x.letter===String(letter||'').toLocaleUpperCase('es'))||null;}
function quizOptions(letter){
 const selected=getLetter(letter);
 if(!selected)throw Error('Неизвестная буква');
 const index=LETTERS.indexOf(selected);
 return [selected,LETTERS[(index+5)%27],LETTERS[(index+13)%27]].map(x=>x.name);
}
function checkName(letter,entered){const match=getLetter(letter);return !!match&&String(entered||'').trim().toLocaleLowerCase('es')===match.name;}
module.exports={LETTERS,NOTES,getLetter,quizOptions,checkName};
