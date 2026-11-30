/* Mi Español A2-02: independently authored Spanish curriculum, not a user-source transcription.
 * Additive to immutable published A1 and A2-01 course IDs.
 */
const id='A2-02';
const reading='Lucía vive en Valencia y trabaja en una biblioteca. Antes iba al trabajo en coche, pero ahora suele ir en bicicleta. Ayer llovió mucho y tuvo que tomar el autobús. Primero salió de casa a las ocho, después esperó diez minutos y finalmente llegó a la biblioteca a las nueve menos cuarto. Allí recibió a un grupo de estudiantes, buscó varios libros y les explicó cómo hacerse socios. Por la tarde volvió a casa, preparó la cena y habló con su hermana.';
const listening='Hola, soy Daniel. El sábado pasado fui a Granada con mis amigos. Salimos temprano, llegamos a las diez y visitamos un museo. Después comimos en un restaurante pequeño. Yo pedí una sopa y mis amigos pidieron pescado. Por la tarde perdimos el autobús, así que volvimos en tren. El domingo me quedé en casa porque estaba cansado.';
const task=(n,type,skill,prompt,expected=null,options=[],explanation='',extra={})=>({
 id:id+':task:'+String(n).padStart(2,'0'),type,skill,stage:null,
 activityKind:options.length?'choice':type,control:n>=14,
 prompt,expected,alternatives:[],options,explanation,text:'',rubric:[],extension:false,...extra
});
const tasks=[
 task(1,'gap','reading','Изучите, как рассказать о завершённом вчерашнем дне: ayer, el sábado pasado, primero, después, finalmente.',null,[],'',{stage:'explanation',activityKind:'study',control:false}),
 task(2,'gap','reading','Прочитайте и прослушайте диалог о поездке. Заметьте формы fui, tuve, hizo и связки событий.',null,[],'',{stage:'dialogue',activityKind:'study',control:false}),
 task(3,'gap','reading','Выучите десять выражений для рассказа о прошедшем дне и поездке.',null,[],'',{stage:'lexicon',activityKind:'study',control:false}),
 task(4,'input','grammar','Вставьте форму pretérito indefinido: Ayer yo ___ a la biblioteca. (ir)','fui',[],'Ir в indefinido: fui, fuiste, fue, fuimos, fuisteis, fueron.'),
 task(5,'input','grammar','Вставьте форму: El sábado nosotros ___ temprano. (salir)','salimos',[],'Salir: salí, saliste, salió, salimos, salisteis, salieron. Форма salimos совпадает с настоящим временем: помогает контекст.'),
 task(6,'input','grammar','Выберите законченное событие вчера.','Ayer llegué a las nueve.',['Ayer llegué a las nueve.','Ayer llegaba siempre a las nueve.','Mañana llegué a las nueve.'],'Ayer + однократное завершённое действие: llegué. Имперфект выражал бы привычку или фон.'),
 task(7,'reading','reading','Во сколько Лусия приехала в библиотеку?','Без четверти девять',['Без четверти девять','В девять','В восемь'],'A las nueve menos cuarto = 8:45.',{text:reading}),
 task(8,'reading','reading','Почему Лусия вчера поехала на автобусе?','Из-за дождя',['Из-за дождя','Потому что не было велосипеда','Потому что опоздала'],'Ayer llovió mucho y tuvo que tomar el autobús.',{text:reading}),
 task(9,'listening','listening','В какой город Даниэль ездил в прошлую субботу?','В Гранаду',['В Гранаду','В Валенсию','В Мадрид'],'El sábado pasado fui a Granada.',{text:listening}),
 task(10,'listening','listening','На чём друзья вернулись после пропущенного автобуса?','На поезде',['На поезде','На такси','Пешком'],'Perdimos el autobús, así que volvimos en tren.',{text:listening}),
 task(11,'input','grammar','Вставьте форму: Lucía ___ que tomar el autobús. (tener, indefinido)','tuvo',[],'Tener → tuvo в 3-м лице единственного числа.'),
 task(12,'writing','writing','Напишите 5–6 предложений о вчерашнем дне: когда вы вышли, куда пошли, что сделали, в каком порядке и почему. Используйте ayer и три глагола indefinido.',null,[],'Это письменная самопроверка: автоматическая оценка содержания не выдаётся.',{rubric:['Указан завершённый период (ayer)','Есть минимум три уместные формы indefinido','Есть primero, después или finalmente','События образуют связный рассказ','Различаю факты вчера и привычки раньше']}),
 task(13,'speaking','speaking','Расскажите вслух о поездке в прошлом месяце: куда поехали, что увидели, что изменилось в планах и как вернулись. Задайте собеседнику вопрос ¿Adónde fuiste?',null,[],'Самостоятельная устная практика, без автоматического распознавания и оценки произношения.',{rubric:['Назвал(а) место и время','Использовал(а) 3 формы indefinido','Связал(а) события по порядку','Задал(а) вопрос собеседнику']}),
 task(14,'input','grammar','Контроль: Nosotros ___ un museo ayer. (visitar)','visitamos',[],'Для -ar в indefinido: visitamos.'),
 task(15,'input','grammar','Контроль: выберите правильную форму hacer, yo.','hice',['hacé','hice','hago'],'Hacer → hice для yo в indefinido.'),
 task(16,'input','grammar','Контроль: переведите «Мы потеряли автобус» с глаголом perder.','Perdimos el autobús.',[],'Perder, nosotros: perdimos. Артикль el используется с autobús.'),
 task(17,'input','grammar','Контроль: выберите вопрос о завершённой поездке.','¿Adónde fuiste ayer?',['¿Adónde fuiste ayer?','¿Adónde vas mañana ayer?','¿Adónde fui tú ayer?'],'Для tú глагол ir в indefinido: fuiste.'),
 task(18,'input','grammar','Контроль: Yo ___ una sopa. (pedir, indefinido)','pedí',[],'Pedir → pedí в форме yo; ударение на í.'),
 task(19,'reading','reading','Контроль: что Лусия сделала после встречи со студентами?','Нашла несколько книг',['Нашла несколько книг','Поехала в Гранаду','Потеряла автобус'],'Allí recibió a un grupo de estudiantes, buscó varios libros.',{text:reading}),
 task(20,'listening','listening','Контроль: почему Даниэль остался дома в воскресенье?','Потому что устал',['Потому что устал','Потому что пошёл дождь','Потому что работал'],'El domingo me quedé en casa porque estaba cansado.',{text:listening})
];
const lexicon=[
 ['ayer','вчера','Маркер завершённого прошлого'],
 ['el sábado pasado','в прошлую субботу','Завершённый временной период'],
 ['primero','сначала','Порядок событий'],
 ['después','потом','Следующее событие'],
 ['finalmente','наконец','Завершение последовательности'],
 ['salí','я вышел/вышла','Salir, pretérito indefinido'],
 ['fui','я пошёл/поехал','Ir, pretérito indefinido; также ser в другом контексте'],
 ['tuve que','мне пришлось','Tener que, завершённое прошлое'],
 ['perdimos','мы потеряли','Perder, nosotros'],
 ['volvimos','мы вернулись','Volver, nosotros']
].map(([es,ru,note],i)=>({id:id+':lexicon:'+(i+1),es,ru,note,requiredForProduction:i<8,wordIndex:null}));
const dialogue=[
 ['Clara','¿Qué hiciste el sábado pasado?','Что ты делал в прошлую субботу?'],
 ['Luis','Fui a Granada con mis amigos.','Я ездил в Гранаду с друзьями.'],
 ['Clara','¿A qué hora salisteis?','Во сколько вы выехали?'],
 ['Luis','Salimos a las ocho y llegamos a las diez.','Выехали в восемь и приехали в десять.'],
 ['Clara','¿Qué visitasteis primero?','Что вы посетили сначала?'],
 ['Luis','Primero visitamos un museo y después comimos.','Сначала музей, а затем поели.'],
 ['Clara','¿Volvisteis en autobús?','Вы вернулись на автобусе?'],
 ['Luis','No, perdimos el autobús y volvimos en tren.','Нет, мы пропустили автобус и вернулись на поезде.']
].map(([speaker,es,ru],i)=>({id:id+':dialogue:1:turn:'+String(i+1).padStart(2,'0'),speaker,es,ru}));
module.exports={
 id,title:'Как прошёл мой день',level:'A2',
 objective:'Рассказать о последовательности законченных событий в прошлом: поездка, время, неожиданное изменение плана и причина.',
 prerequisites:'A1: настоящее время, вопросы и бытовые события; A2-01: отличие текущего периода от завершённого прошлого.',
 situation:'Вы делитесь воспоминаниями о вчерашнем дне и короткой поездке.',
 estimatedMinutes:55,originalMaterials:[],
 authorship:'New A2 lesson authored for Mi Español; no claim of verbatim user-source transcription.',
 explanations:[
  {id:id+':explanation:1',title:'Pretérito indefinido: завершённые события',
   text:'С помощью indefinido рассказываем о законченном событии в завершённом периоде: ayer fui, el sábado salimos. Для -ar: hablé, hablaste, habló, hablamos, hablasteis, hablaron; для -er/-ir: comí, comiste, comió, comimos, comisteis, comieron.',
   referenceText:'Ayer llamé a un amigo. Llegamos a las diez. Слова ayer, anoche, el mes pasado часто задают законченный период. Важно: выбор indefinido и perfecto зависит также от региона; не сводите живой испанский к механическому запрету других форм.'},
  {id:id+':explanation:2',title:'Частые неправильные формы',
   text:'Ir/ser: fui, fuiste, fue, fuimos, fuisteis, fueron. Tener: tuve, tuviste, tuvo. Hacer: hice, hiciste, hizo. Это формы indefinido, не причастия.',
   referenceText:'Сравните: He ido (perfecto, недавний опыт) и fui (indefinido, завершённая поездка). При употреблении ser контекст определяет смысл fui. Примеры: Fui al museo. / Fue una experiencia inolvidable. Ударения у fui, fue, tuvo, hizo нет.'},
  {id:id+':explanation:3',title:'Связный рассказ и причина',
   text:'Primero salí, después llegué, finalmente volví. Porque объясняет причину; así que — следствие. Например: Perdimos el autobús, así que volvimos en tren.',
   referenceText:'Повествование удобно делить на начало, основное событие, неожиданность и завершение. Primero/Después/Finalmente не требуют отдельного времени; формы глагола определяются смыслом.'},
  {id:id+':explanation:4',title:'Indefinido и imperfecto — не одно и то же',
   text:'Ayer llovió описывает завершённое событие; antes iba a trabajar en coche — прежнюю привычку. Estaba cansado — состояние в фоне истории.',
   referenceText:'Сравните: Ayer fui al trabajo en autobús (однократное законченное действие) / Antes iba en coche (повторявшаяся привычка). Имперфект подробно изучается в следующих уроках. Региональные различия с perfecto признаются, а не помечаются автоматически как ошибка.'}
 ],
 lexicon,dialogue,reading:{text:reading,support:['llovió — прошёл дождь','tuvo que — пришлось','salió — вышла','a las nueve menos cuarto — в 8:45','antes iba — раньше ездила']},
 listening:{text:listening},tasks
};