/* Mi Español A2-01: NEW independently authored educational material,
 * NOT a verified transcription of any user's seven PDFs or 25 source scans.
 * Additive: preserves every pre-existing A1 lesson ID and task ID.
 */
const id='A2-01';
const reading='Esta semana he trabajado mucho, pero también he hecho cosas nuevas. El lunes he visitado un museo con mi amiga Clara. Hemos visto fotografías antiguas y hemos aprendido algo sobre la ciudad. Hoy he escrito un correo a mi hermano y le he contado la visita. Clara todavía no ha visto mi mensaje. Esta noche vamos a hablar por teléfono. El año pasado fui al mismo museo con mi familia.';
const listening='Hola, Pablo. Hoy he terminado el curso de fotografía. Esta semana he hecho muchas fotos y he aprendido a usar la cámara. Todavía no he enviado las imágenes a mi hermana. ¿Has visto las fotos del museo? El sábado pasado fuimos juntos, ¿te acuerdas? Mañana voy a seleccionar las mejores.';
const task=(n,type,skill,prompt,expected=null,options=[],explanation='',extra={})=>({
 id:id+':task:'+String(n).padStart(2,'0'),type,skill,stage:null,
 activityKind:options.length?'choice':type,control:n>=14,
 prompt,expected,alternatives:[],options,explanation,text:'',rubric:[],extension:false,...extra
});
const tasks=[
 task(1,'gap','reading','Изучите объяснение: haber в настоящем времени + participio, отличие «hoy» и «el año pasado».',null,[],'',{stage:'explanation',activityKind:'study',control:false}),
 task(2,'gap','reading','Прочитайте диалог, прослушайте реплики, сравните утвердительные, отрицательные и вопросительные формы.',null,[],'',{stage:'dialogue',activityKind:'study',control:false}),
 task(3,'gap','reading','Познакомьтесь с десятью опорными выражениями и повторите испанское произношение.',null,[],'',{stage:'lexicon',activityKind:'study',control:false}),
 task(4,'input','grammar','Вставьте только форму haber: Hoy yo ___ visitado un museo.','he',[],'Yo: he + participio.'),
 task(5,'input','grammar','Вставьте только причастие: Esta semana hemos ___ mucho. (trabajar)','trabajado',[],'Работающее правило -ar → -ado: trabajar → trabajado.'),
 task(6,'input','grammar','Выберите правильную фразу о результате этой недели.','Esta semana he aprendido mucho.',['Esta semana he aprendido mucho.','Esta semana soy aprendido mucho.','Esta semana he aprender mucho.'],'Haber в личной форме + participio; после he не нужен инфинитив.'),
 task(7,'reading','reading','Что автор сделал в понедельник?','Посетил музей с Кларой',['Посетил музей с Кларой','Написал брату письмо','Поговорил по телефону'],'El lunes he visitado un museo con mi amiga Clara.',{text:reading}),
 task(8,'reading','reading','Кто пока не видел сообщение?','Клара',['Клара','Брат','Семья'],'Clara todavía no ha visto mi mensaje.',{text:reading}),
 task(9,'listening','listening','Что говорящий завершил сегодня?','Курс фотографии',['Курс фотографии','Ремонт квартиры','Посещение музея'],'Hoy he terminado el curso de fotografía.',{text:listening}),
 task(10,'listening','listening','Что он ещё не отправил сестре?','Фотографии',['Фотографии','Письмо','Билеты'],'Todavía no he enviado las imágenes a mi hermana.',{text:listening}),
 task(11,'input','grammar','Отрицание: вставьте только недостающую форму: Todavía no ___ terminado. (yo)','he',[],'No стоит перед вспомогательным глаголом: no he terminado.'),
 task(12,'writing','writing','Напишите 4–5 предложений о том, что вы сделали на этой неделе: два положительных, одно отрицательное, один вопрос. Используйте haber + participio и одно нерегулярное причастие.',null,[],'Это самооценка. Сохранённый текст автоматически не доказывает правильность.',{rubric:['Я использовал(а) 2 формы haber + participio','Есть todavía no + haber','Есть visto, hecho или escrito','Событие из завершённого прошлого названо отдельно']}),
 task(13,'speaking','speaking','Расскажите вслух о трёх результатах этой недели и задайте вопрос партнёру ¿Has…? После ответа уточните одну деталь.',null,[],'Самостоятельная устная практика: автоматической оценки произношения нет.',{rubric:['Произнёс(ла) три разные законченные фразы','Задал(а) вопрос с Has + participio','Различил(а) эту неделю и прошлый год']}),
 task(14,'input','grammar','Контроль: вставьте только форму haber: Nosotros ___ visto la película.','hemos',[],'Nosotros: hemos. Visto — нерегулярное причастие ver.'),
 task(15,'input','grammar','Контроль: выберите правильное причастие hacer.','hecho',['hacido','hecho','haciendo'],'Hacer → hecho; *hacido неверно.'),
 task(16,'input','grammar','Контроль: запишите целиком «Я написал письмо» с He + escribir в нужной форме.','He escrito una carta.',[],'He + escrito (нерегулярное причастие). Артикль una нужен для заданной фразы.'),
 task(17,'input','grammar','Контроль: выберите правильный вопрос «Ты видел фотографии?»','¿Has visto las fotos?',['¿Has visto las fotos?','¿Eres visto las fotos?','¿Has ver las fotos?'],'Вопрос строится с has + visto.'),
 task(18,'input','grammar','Контроль: вставьте одно слово: Ana todavía no ___ vuelto.','ha',[],'Ana → ha; volver → vuelto.'),
 task(19,'reading','reading','Контроль: когда автор посещал тот же музей с семьёй?','В прошлом году',['В прошлом году','Сегодня','На этой неделе'],'El año pasado fui al mismo museo con mi familia: отдельный завершённый период.',{text:reading}),
 task(20,'listening','listening','Контроль без текста: что говорящий планирует сделать завтра?','Выбрать лучшие фотографии',['Выбрать лучшие фотографии','Закончить курс','Отправиться в музей'],'Mañana voy a seleccionar las mejores.',{text:listening})
];
const lexicon=[
 ['esta semana','на этой неделе','Текущий период, часто совместим с pretérito perfecto'],
 ['hoy','сегодня','Сегодня: he trabajado'],
 ['ya','уже','¿Ya has terminado?'],
 ['todavía no','ещё не','Todavía no he visto'],
 ['he hecho','я сделал(а)','Hacer → hecho'],
 ['he visto','я увидел(а)','Ver → visto'],
 ['he escrito','я написал(а)','Escribir → escrito'],
 ['he vuelto','я вернулся(лась)','Volver → vuelto'],
 ['el año pasado','в прошлом году','Завершённый период: fui, no he ido'],
 ['¿Has…?','Ты …?','Вопросительное haber для tú']
].map(([es,ru,note],i)=>({id:id+':lexicon:'+(i+1),es,ru,note,requiredForProduction:i<8,wordIndex:null}));
const dialogue=[
 ['Clara','¿Has visitado el museo nuevo?','Ты уже посетил(а) новый музей?'],
 ['Luis','Sí, lo he visitado esta semana.','Да, я побывал там на этой неделе.'],
 ['Clara','¿Has visto la exposición de fotografías?','Ты видел(а) фотовыставку?'],
 ['Luis','Sí, la he visto y he hecho algunas fotos.','Да, я видел(а) её и сделал(а) несколько фотографий.'],
 ['Clara','Yo todavía no he ido.','А я ещё не ходила.'],
 ['Luis','Podemos ir juntos mañana.','Можем пойти вместе завтра.'],
 ['Clara','Buena idea. ¿Has escrito ya a Marta?','Хорошая идея. Ты уже написал(а) Марте?'],
 ['Luis','No, todavía no le he escrito.','Нет, пока ещё не написал(а) ей.']
].map(([speaker,es,ru],i)=>({id:id+':dialogue:1:turn:'+String(i+1).padStart(2,'0'),speaker,es,ru}));
const lesson={
 id,title:'Что я уже сделал(а)',level:'A2',
 objective:'Сказать о недавнем опыте и результатах текущего периода, задать вопрос, объяснить ещё не завершённое действие и отличить этот период от завершённого прошлого.',
 prerequisites:'Опубликованные A1-01–A1-06: presente de indicativo, личные местоимения, отрицание, вопросы и бытовые ситуации.',
 situation:'Вы рассказываете другу о недавней учебной неделе и посещении музея.',
 estimatedMinutes:50,
 originalMaterials:[],
 authorship:'New A2 lesson authored for Mi Español; no claim of verbatim user-source transcription.',
 explanations:[
 {id:id+':explanation:1',title:'Haber + participio',
 text:'Pretérito perfecto compuesto: he, has, ha, hemos, habéis, han + причастие. Trabajar → trabajado; aprender → aprendido; vivir → vivido. Причастие не меняется по лицу.',
 referenceText:'Yo he trabajado; tú has aprendido; ella ha vivido; nosotros hemos hablado; vosotros habéis llegado; ellos han terminado. При отрицании no стоит перед haber: No he terminado. В вопросе: ¿Has visto…? Причастие не согласуется с подлежащим в составной форме. Не заменяйте вспомогательный haber на ser или estar.'},
 {id:id+':explanation:2',title:'Частые нерегулярные причастия',
 text:'Hacer → hecho; ver → visto; escribir → escrito; volver → vuelto. Запоминайте с he/has/ha, а не отдельно.',
 referenceText:'He hecho la tarea. ¿Has visto la película? Clara ha escrito una carta. Hemos vuelto tarde. В отличие от причастия в конструкции с estar, в pretérito perfecto compuesto форма не согласуется: Ana ha escrito (не escrita) dos mensajes.'},
 {id:id+':explanation:3',title:'Ya и todavía no',
 text:'Ya he terminado — я уже закончил(а). Todavía no he terminado — ещё не закончил(а). ¿Has…? помогает спросить собеседника об опыте.',
 referenceText:'¿Ya has terminado? — Ты уже закончил(а)? No, todavía no he terminado. Ya и todavía no могут располагаться по-разному в предложении, но основная проверяемая модель — Ya he… и Todavía no he…. Просьба о результате не означает, что речь всегда идёт о сегодняшнем дне.'},
 {id:id+':explanation:4',title:'Сегодня, эта неделя и прошлый год',
 text:'В Испании pretérito perfecto часто используют для событий текущего периода: hoy, esta semana. Для завершённого прошлого: el año pasado fui. В Латинской Америке и части Испании выбор времён различается: pretérito indefinido может встречаться и с hoy. Это региональная вариативность, не ошибка.',
 referenceText:'Сравните: Hoy he visitado un museo. / El año pasado fui al museo. В некоторых регионах естественно Hoy visité un museo. Учебный контроль в этом уроке проверяет конкретно конструкцию haber + participio и контраст текущего/завершённого периода, а не объявляет все другие нормативные варианты неправильными. Формы fui и visité будут отрабатываться отдельно.'}
 ],
 lexicon,dialogue,
 reading:{text:reading,support:['he hecho — я сделал(а)','hemos visto — мы увидели','todavía no — ещё не','el año pasado — в прошлом году','fui — я ходил(а), форма indefinido']},
 listening:{text:listening},tasks
};
module.exports=lesson;
