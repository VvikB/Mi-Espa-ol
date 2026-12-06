import React, {useEffect,useMemo,useRef,useState} from 'react';
import {View,Text,TextInput,ScrollView,Pressable,StyleSheet,Alert,ActivityIndicator,Platform} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import * as Speech from 'expo-speech';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as Crypto from 'expo-crypto';
import * as DocumentPicker from 'expo-document-picker';
import backup from './backup';
import restorePreview from './restore-preview';
import OriginalViewer from './OriginalViewer';
import originals from './originals';
import alphabet from './alphabet';
import sourceAcademy from '../data/core.json';
import schemePractice from './scheme-practice';
import SchemeMemoryMap from './scheme-memory-map';
import schemeSources from './scheme-sources';
import libraryIndex from './library-index';
import grammarLinks from './grammar-links';
import tableRecall from './table-recall';
import Storage from 'expo-sqlite/kv-store';
import learning from './learning';
import journeyModel from './journey';
import feedbackModel from './feedback';
import answerQuality from './answer-quality';
const adaptive=require('../src/adaptive/core.js');
const bridge=require('../src/adaptive/bridge.js');
const KEY='mi-espanol-r7-native-preview-v1';
const PREF_KEY='mi-espanol-r7-interface-preferences-v1';
const NAV=[['today','Сегодня'],['lessons','Уроки'],['words','Слова'],['grammar','Грамматика'],['progress','Прогресс']];
const SKILLS=[['vocabulary','Слова'],['grammar','Грамматика'],['reading','Чтение'],['listening','Аудирование'],['writing','Письмо'],['speaking','Разговор']];
const format=n=>Math.max(0,Math.floor(n||0));
const design=require('../src/design/premium-tokens.json');
const colors=design.colors;

function Action({children,onPress,secondary=false,disabled=false}){
 return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={[s.action,secondary&&s.secondary,disabled&&s.disabled]}>
 <Text style={[s.actionText,secondary&&s.secondaryText]}>{children}</Text></Pressable>;
}
function BrandSignature(){return <View style={s.brandRow}><View style={s.brandSeal}><Text style={s.brandLetter}>M</Text><Text style={s.brandAccent}>´</Text></View><View><Text style={s.brandName}>Mi Español</Text><Text style={s.brandTag}>TU ACADEMIA PERSONAL</Text></View></View>;}
function Panel({children}){return <View style={s.panel}>{children}</View>;}
function Heading({children}){return <Text style={s.h2}>{children}</Text>;}
function Note({children}){return <Text style={s.note}>{children}</Text>;}
function SmallStat({number,caption}){return <View style={s.stat}><Text style={s.statNumber}>{number}</Text><Note>{caption}</Note></View>;}
const today=learning.day;
function nextWordReview(course){return Object.values(course.cardReviews||{}).filter(x=>x.due<=Date.now()).length;}
const initial=()=>({miAdaptive7:{schema:1,events:[],availableMinutes:15,createdAt:Date.now()},miMobileCourse7:learning.fresh()});

export default function App(){
 const [store,setStore]=useState(null);
 const [loadError,setLoadError]=useState('');
 const [tab,setTab]=useState('today');
 const [settingsOpen,setSettingsOpen]=useState(false);
 const [voiceRate,setVoiceRate]=useState(0.82);
 const [spanishVoices,setSpanishVoices]=useState([]);
 const [selectedVoiceId,setSelectedVoiceId]=useState(null);
 const [voiceSelectionNotice,setVoiceSelectionNotice]=useState('Открой список, чтобы выбрать установленный испанский голос.');
 const [voicePickerOpen,setVoicePickerOpen]=useState(false);
 const [minutes,setMinutes]=useState('15');
 const [lessonId,setLessonId]=useState(null);
 const [answer,setAnswer]=useState('');
 const [feedback,setFeedback]=useState(null);
 const [answerIssue,setAnswerIssue]=useState('');
 const [heard,setHeard]=useState(false);
 const [speechCompleted,setSpeechCompleted]=useState(false);
 const [speechStatus,setSpeechStatus]=useState('Нажми «Проверить звук» для диагностики.');
 const [voiceInventory,setVoiceInventory]=useState('Проверка голосов ещё не запускалась.');
 const speechSerial=useRef(0);
 const [transcript,setTranscript]=useState(false);
 const [showTranslation,setShowTranslation]=useState(false);
 const [showReference,setShowReference]=useState(false);
 const [wordSearch,setWordSearch]=useState('');
 const [cardIndex,setCardIndex]=useState(0);
 const [cardRevealed,setCardRevealed]=useState(false);
 const [section,setSection]=useState(0);
 const [tableIndex,setTableIndex]=useState(0);
 const [grammarSearch,setGrammarSearch]=useState('');
 const [grammarSectionsOpen,setGrammarSectionsOpen]=useState(false);
 const [grammarTablesOpen,setGrammarTablesOpen]=useState(false);
 const [recallEnabled,setRecallEnabled]=useState(false);
 const [recallIndex,setRecallIndex]=useState(0);
 const [recallRevealed,setRecallRevealed]=useState(false);
 useEffect(()=>{setRecallIndex(0);setRecallRevealed(false);},[section,tableIndex]);
 const [returnToLesson,setReturnToLesson]=useState(false);
 const [originalId,setOriginalId]=useState(null);
 const [libraryMode,setLibraryMode]=useState('tables');
 const [schemeIndex,setSchemeIndex]=useState(0);
 const [schemeQuestion,setSchemeQuestion]=useState(0);
 const [schemeDraft,setSchemeDraft]=useState('');
 const [schemeFeedback,setSchemeFeedback]=useState(null);
 const [sourceGroup,setSourceGroup]=useState('grammar');
 const [alphabetLetter,setAlphabetLetter]=useState('Ñ');
 const [alphabetAnswer,setAlphabetAnswer]=useState('');
 const [alphabetResult,setAlphabetResult]=useState(null);
 const [manualSkill,setManualSkill]=useState('vocabulary');
 const [manualMinutes,setManualMinutes]=useState('10');
 const [manualWords,setManualWords]=useState('0');
 const [notice,setNotice]=useState('');
 const [reviewAnswer,setReviewAnswer]=useState('');
 const [reviewResult,setReviewResult]=useState(null);
 useEffect(()=>{let alive=true;(async()=>{try{
   const raw=await Storage.getItem(KEY);
   const next=raw?JSON.parse(raw):initial();
   bridge.read(next);learning.read(next);
   try{const prefs=await Storage.getItem(PREF_KEY);if(prefs){const parsed=JSON.parse(prefs);if([0.7,0.82,1].includes(parsed?.voiceRate)&&alive)setVoiceRate(parsed.voiceRate);if(typeof parsed?.voiceId==='string'&&parsed.voiceId.length<256&&alive)setSelectedVoiceId(parsed.voiceId);}}catch(_){/* Preference damage must never hide saved course data. */}
   if(alive){
    setStore(next);setMinutes(String(bridge.read(next).availableMinutes));
    // Restore the visible lesson route, not only the saved course payload.
    const resumed=learning.read(next).active;
    if(resumed){setLessonId(resumed.lessonId);setTab('lessons');}
   }
 }catch(e){if(alive)setLoadError(e.message);}})();
 return()=>{alive=false;speechSerial.current++;Speech.stop().catch(()=>{});};},[]);
 async function save(next){
  try{
   bridge.read(next);learning.read(next);
   const serialized=JSON.stringify(next);
   await Storage.setItem(KEY,serialized);
   // A successful write call alone does not prove the saved value can be read back.
   const stored=await Storage.getItem(KEY);
   if(stored===null||stored===undefined||JSON.stringify(JSON.parse(stored))!==serialized)
    throw Error('Не удалось подтвердить сохранение: данные не совпали после чтения');
   setStore(next);return true;
  }catch(e){Alert.alert('Сохранение не выполнено',e.message);return false;}
 }
 async function saveVoiceRate(rate){
  if(![0.7,0.82,1].includes(rate))return;
  try{await Storage.setItem(PREF_KEY,JSON.stringify({voiceRate:rate,voiceId:selectedVoiceId}));const check=JSON.parse(await Storage.getItem(PREF_KEY));if(check.voiceRate!==rate)throw Error('Сохранение настройки не подтвердилось');setVoiceRate(rate);}catch(e){Alert.alert('Настройка звука',String(e.message||e));}
 }
 async function say(text,callback,voiceId=undefined,appAudioSession=false){
  if(!text)return;
  const token=++speechSerial.current;
  setSpeechStatus('Подготовка испанского голоса…');
  try{
   let safeVoiceId=(voiceId===undefined?selectedVoiceId:voiceId)||null;
   if(safeVoiceId){
    try{
     const inventory=await Speech.getAvailableVoicesAsync();
     if(!inventory.some(v=>v.identifier===safeVoiceId)){
      const stale=safeVoiceId;safeVoiceId=null;
      if(stale===selectedVoiceId){
       setSelectedVoiceId(null);
       setVoiceSelectionNotice('Сохранённый голос больше недоступен. Используется автоматический испанский голос.');
       try{await Storage.setItem(PREF_KEY,JSON.stringify({voiceRate,voiceId:null}));}catch(_){/* Runtime fallback still works if preference storage is unavailable. */}
      }
     }
    }catch(_){safeVoiceId=null;setSpeechStatus('Не удалось проверить выбранный голос. Пробуем автоматический голос устройства…');}
   }
   await Speech.stop();
   if(token!==speechSerial.current)return;
   Speech.speak(text,{language:'es-ES',rate:voiceRate,voice:safeVoiceId||undefined,volume:1,useApplicationAudioSession:appAudioSession,
     onStart:()=>{if(token===speechSerial.current)setSpeechStatus('Воспроизведение запущено. Если тишина — проверь бесшумный режим iPhone.');},
     onDone:()=>{if(token===speechSerial.current){setSpeechStatus('Синтезатор завершил речь. Подтверди, что действительно слышал(а) её.');callback?.();}},
     onStopped:()=>{if(token===speechSerial.current)setSpeechStatus('Воспроизведение остановлено.');},
     onError:e=>{if(token===speechSerial.current){
      const message=String(e?.message||e||'неизвестная ошибка');
      if(safeVoiceId&&/voice|identifier|cannot find/i.test(message)){
       setSelectedVoiceId(null);setVoiceSelectionNotice('Выбранный голос недоступен. Переключено на автоматический голос.');
       Storage.setItem(PREF_KEY,JSON.stringify({voiceRate,voiceId:null})).catch(()=>{});
       setSpeechStatus('Выбранный голос недоступен. Повторяем через автоматический голос…');
       say(text,callback,null,appAudioSession);
      }else{setSpeechStatus('Ошибка воспроизведения: '+message);}
     }}
   });
  }catch(e){if(token===speechSerial.current){setSpeechStatus('Не удалось запустить речь: '+e.message);Alert.alert('Озвучка',e.message);}}
 }
 async function listVoices(){
  try{
   const available=await Speech.getAvailableVoicesAsync();
   const spanish=available.filter(v=>String(v.language||'').toLocaleLowerCase().startsWith('es'))
    .sort((a,b)=>String(a.language).localeCompare(String(b.language))||String(a.name).localeCompare(String(b.name)));
   setSpanishVoices(spanish);setVoicePickerOpen(true);
   setVoiceSelectionNotice(spanish.length
    ?'Выбери голос. Он будет использоваться во всех учебных разделах.'
    :'Испанские голоса не обнаружены. Остаётся автоматический голос устройства.');
   if(selectedVoiceId&&!spanish.some(v=>v.identifier===selectedVoiceId))
    setVoiceSelectionNotice('Ранее выбранный голос недоступен. Выбери другой или автоматический.');
  }catch(e){setVoiceSelectionNotice('Не удалось получить список голосов: '+String(e.message||e));}
 }
 async function chooseVoice(identifier){
  if(identifier!==null&&!spanishVoices.some(v=>v.identifier===identifier)){
   setVoiceSelectionNotice('Голоса нет среди установленных на устройстве. Обнови список.');return;
  }
  try{
   await Storage.setItem(PREF_KEY,JSON.stringify({voiceRate,voiceId:identifier}));
   const saved=JSON.parse(await Storage.getItem(PREF_KEY));
   if(saved.voiceId!==identifier)throw Error('Не удалось подтвердить сохранение');
   setSelectedVoiceId(identifier);
   setVoiceSelectionNotice(identifier?'Голос выбран и сохранён. Проверь его произношение.':'Автоматический голос сохранён.');
  }catch(e){Alert.alert('Испанский голос',String(e.message||e));}
 }
 async function testVoice(useSpecific=false,appAudioSession=false){
  try{
   const voices=await Speech.getAvailableVoicesAsync();
   const spanish=voices.filter(v=>String(v.language||'').toLowerCase().startsWith('es'));
   const preferred=spanish.find(v=>String(v.language).toLowerCase()==='es-es')||spanish[0]||null;
   const chosen=useSpecific?(spanish.find(v=>v.identifier===selectedVoiceId)?.identifier||preferred?.identifier):null;
   setVoiceInventory('Испанских голосов на устройстве: '+spanish.length+
    '. Предпочтительный: '+(preferred?preferred.name+' ('+preferred.language+')':'не обнаружен')+
    '. Тест: '+(useSpecific?'конкретный системный голос':'автоматический выбор')+'. Режим аудио: '+(appAudioSession?'сессия приложения':'системная сессия речи')+'.');
   if(useSpecific&&!chosen){setSpeechStatus('Нет испанского голоса для отдельного теста. Попробуй установить Español в настройках речи iOS.');return;}
   await say('Hola. Buenos días. Estoy aprendiendo español.',null,chosen||null,appAudioSession);
  }catch(e){setSpeechStatus('Не удалось проверить голоса: '+e.message);Alert.alert('Диагностика голоса',e.message);}
 }
 function openLesson(id){
  // Invalidate callbacks from a different lesson's TTS before navigation.
  speechSerial.current++;Speech.stop().catch(()=>{});
  setLessonId(id);setTab('lessons');setFeedback(null);setAnswerIssue('');setAnswer('');setHeard(false);setSpeechCompleted(false);setTranscript(false);
  setShowTranslation(false);setShowReference(false);
 }
 async function startLesson(id){
  try{const ok=await save(learning.begin(store,id));if(ok)openLesson(id);}
  catch(e){Alert.alert('Урок',e.message);}
 }
 function resetTask(){speechSerial.current++;Speech.stop().catch(()=>{});setAnswer('');setFeedback(null);setAnswerIssue('');setHeard(false);setSpeechCompleted(false);setTranscript(false);setShowReference(false);}
 async function submitTask(task){
  if(!task)return;
  if(!task.stage&&task.type!=='gap'&&!['writing','speaking'].includes(task.type)&&!answer.trim())
   return Alert.alert('Введите ответ','Сначала выберите или напишите ответ.');
  if(['writing','speaking'].includes(task.type)&&!answer.trim())
   return Alert.alert('Практика','Напишите свою фразу или заметку о произнесённом ответе.');
  const quality=answerQuality.checkShortAnswer(task,answer);
  if(!quality.valid){setFeedback(null);setAnswerIssue(quality.reason);return;}
  setAnswerIssue('');
  try {
   const result=learning.assess(task,answer,{heard:heard&&speechCompleted,transcript,selfAssessed:['writing','speaking'].includes(task.type)});
   setFeedback(result);
  }catch(e){Alert.alert('Проверка',e.message);}
 }
 async function nextTask(task){
  try{
   const result=learning.reassessBeforeSave(task,answer,{heard,transcript,speechCompleted,priorFeedback:feedback});
   const before=learning.read(store).active,step=before?.step;
   let next=learning.advance(store,result);
   // Non-objective exposure and self-checks never increase objective accuracy.
   if(!task.stage&&task.type!=='gap'){
    const event={
     id:'native-task-'+before.lessonId+'-'+step+'-'+Date.now()+'-'+Math.random().toString(36).slice(2),
     day:today(),skill:result.skill||task.skill||'reading',minutes:0,words:0,
     attempted:result.objective?1:0,correct:result.objective&&result.ok?1:0,
     objective:result.objective===true,selfAssessed:result.kind==='self',sourceId:task.id
    };
    next=bridge.add(next,event,adaptive);
   }
   if(await save(next)){
    resetTask();
    if(!learning.read(next).active){setLessonId(null);setNotice('Урок пройден. Можно повторить материал или перейти к следующему.');}
   }
  }catch(e){Alert.alert('Сохранение задания',e.message);}
 }
 async function submitReview(){
  const item=learning.reviewQueue(store)[0];
  if(!item)return;
  if(!reviewAnswer.trim())return Alert.alert('Повторение','Выбери или введи ответ.');
  const quality=answerQuality.checkShortAnswer(item.task,reviewAnswer);
  if(!quality.valid)return Alert.alert('Проверь ввод',quality.reason);
  const check=learning.assess(item.task,reviewAnswer);
  setReviewResult({taskId:item.id,ok:check.ok,explanation:item.task.explanation,expected:item.task.expected});
 }
 async function finishReview(){
  const item=learning.reviewQueue(store)[0];
  if(!item||!reviewResult||reviewResult.taskId!==item.id)return;
  try{
   let next=learning.recordReview(store,item.id,reviewAnswer);
   next=bridge.add(next,{id:'review-'+item.id+'-'+Date.now()+'-'+Math.random().toString(36).slice(2),
     day:today(),skill:item.task.skill||'grammar',minutes:0,words:0,attempted:1,correct:reviewResult.ok?1:0,objective:true,sourceId:item.id},adaptive);
   if(await save(next)){setReviewAnswer('');setReviewResult(null);setNotice('Повторение сохранено.');}
  }catch(e){Alert.alert('Повторение',e.message);}
 }
 async function exportNativeProgress(){
  try{
   if(!store||!FileSystem.documentDirectory)throw Error('Нет доступа к локальным файлам');
   const envelope=await backup.makeBackup(store,text=>Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,text));
   const name='Mi_Espanol_R7_progress_'+today()+'.json';
   const uri=FileSystem.documentDirectory+name;
   await FileSystem.writeAsStringAsync(uri,JSON.stringify(envelope,null,2));
   // Verify the actual file bytes before presenting an external share.
   const parsed=JSON.parse(await FileSystem.readAsStringAsync(uri));
   await backup.validateBackup(parsed,text=>Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,text));
   if(!(await Sharing.isAvailableAsync()))throw Error('Системное меню экспорта недоступно. Файл создан локально, но ещё не передан в «Файлы».');
   await Sharing.shareAsync(uri,{mimeType:'application/json',dialogTitle:'Сохранить резервную копию Mi Español',UTI:'public.json'});
   setNotice('Открылось системное меню. Выбери «Сохранить в Файлы» или другую надёжную папку. Само открытие меню не гарантирует сохранение копии.');
  }catch(e){Alert.alert('Резервная копия',String(e.message||e));}
 }
 async function importNativeProgress(){
  try{
   if(!store)throw Error('Учебные данные ещё не загружены');
   const picked=await DocumentPicker.getDocumentAsync({type:['application/json','text/json'],copyToCacheDirectory:true,multiple:false});
   if(picked.canceled)return;
   const asset=picked.assets?.[0];if(!asset?.uri)throw Error('Файл не выбран');
   if(asset.size&&asset.size>15*1024*1024)throw Error('Файл больше допустимых 15 МБ');
   const envelope=JSON.parse(await FileSystem.readAsStringAsync(asset.uri));
   const sha256=text=>Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256,text);
   const preview=await restorePreview.previewRestore(store,envelope,sha256);
   const incoming=await backup.validateBackup(envelope,sha256);
   if(!Object.prototype.hasOwnProperty.call(incoming,'miAdaptive7')||!Object.prototype.hasOwnProperty.call(incoming,'miMobileCourse7'))
    throw Error('В копии отсутствуют обязательные разделы учебного прогресса');
   const changed=preview.namespaces.filter(x=>x.differs);
   const detail='Файл: '+asset.name+'\n'+
    'Завершённые уроки: '+preview.backup.lessonsCompleted+'\n'+
    'Ответы заданий: '+preview.backup.taskResults+'\n'+
    'Повторения слов: '+preview.backup.wordReviews+'\n'+
    'События практики: '+preview.backup.journalEvents+'\n\n'+
    (changed.length?'Будут заменены разделы: '+changed.map(x=>x.namespace).join(', '):'Содержимое совпадает с текущими данными')+
    '\n\nПеред заменой приложение создаст и проверит локальную страховочную копию текущего состояния. HTML-прогресс не затрагивается.';
   Alert.alert('Проверка резервной копии',detail,[
    {text:'Отмена',style:'cancel'},
    {text:'Создать копию и восстановить',style:'destructive',onPress:()=>{
     (async()=>{
      const previous=await Storage.getItem(KEY);
      if(previous===null)throw Error('Не удалось прочитать текущее состояние для страховочной копии');
      // Progress may have changed while the picker/confirmation was open. Never overwrite
      // a newer profile using the stale React closure captured before the confirmation.
      const latest=JSON.parse(previous);
      backup.validateState(latest);
      if(JSON.stringify(latest)!==JSON.stringify(store))
       throw Error('Прогресс изменился после открытия копии. Импорт отменён без изменений. Открой восстановление ещё раз, чтобы увидеть актуальное сравнение.');
      const latestIncoming=await backup.validateBackup(envelope,sha256);
      const safety=await backup.makeBackup(latest,sha256);
      const safetyUri=FileSystem.documentDirectory+'Mi_Espanol_before_restore_'+Date.now()+'.json';
      await FileSystem.writeAsStringAsync(safetyUri,JSON.stringify(safety,null,2));
      const savedSafety=JSON.parse(await FileSystem.readAsStringAsync(safetyUri));
      await backup.validateBackup(savedSafety,sha256);
      const next={...latest,miAdaptive7:latestIncoming.miAdaptive7,miMobileCourse7:latestIncoming.miMobileCourse7};
      const ok=await save(next);
      if(!ok){
       try{
        await Storage.setItem(KEY,previous);
        const restored=await Storage.getItem(KEY);
        if(restored!==previous)throw Error('Контрольное чтение после отката не совпало');
        setStore(JSON.parse(previous));
        Alert.alert('Восстановление отменено','Текущие данные возвращены из страховочной копии. Сам импорт не применён.');
       }catch(rollbackError){
        setLoadError('Не удалось подтвердить откат после ошибки восстановления: '+String(rollbackError.message||rollbackError));
        Alert.alert('Требуется проверка данных','Не удалось подтвердить автоматический откат. Не закрывай приложение. Страховочная копия сохранена здесь: '+safetyUri);
       }
       return;
      }
      setNotice('Резервная копия восстановлена. Текущий прогресс предварительно сохранён в локальную страховочную копию.');
      Alert.alert('Восстановление завершено','Данные импортированы после проверки контрольной суммы. Страховочная копия текущего состояния сохранена локально:\\n'+safetyUri);
     })().catch(e=>Alert.alert('Восстановление не выполнено',String(e.message||e)));
    }}
   ]);
  }catch(e){Alert.alert('Проверка резервной копии',String(e.message||e));}
 }
 async function rateCard(remembered){
  try{const next=learning.updateCard(store,cardIndex,remembered);
   if(await save(next)){setCardRevealed(false);setCardIndex((cardIndex+1)%learning.COURSE.words.length);}
  }catch(e){Alert.alert('Карточки',e.message);}
 }
 if(loadError)return <View style={s.loading}><BrandSignature/><Text style={s.h2}>Не удалось открыть сохранённые данные</Text><Note>{loadError}</Note><Note>Мы не обнуляем и не заменяем неизвестный прогресс. Проверь предыдущую версию или обратись к отчёту разработчика.</Note></View>;
 if(!store)return <View style={s.loading}><BrandSignature/><ActivityIndicator/><Text>Подготавливаем твою академию…</Text></View>;
 const profile=bridge.read(store),course=learning.read(store),report=adaptive.weekSummary(profile.events,today());
 const lessonJourney=journeyModel.journey(store);
 const dailyPulse=adaptive.dayProgress(profile.events,today(),profile.availableMinutes);
 const calendar=adaptive.activityCalendar(profile.events,today(),28);
 const skillEvidence=adaptive.skillEvidence(profile.events,today());
 const skillNames=Object.fromEntries(SKILLS);
 const reviewDue=learning.reviewQueue(store);
 const dueCards=Object.entries(course.cardReviews||{}).filter(([id,r])=>Number.isFinite(r?.due)&&r.due<=Date.now());
 const firstPending=learning.COURSE.lessons.find(l=>!learning.lessonProgress(store,l.id)?.completed);
 const suggested=adaptive.dailyPlan({day:today(),availableMinutes:profile.availableMinutes,
   due:[...reviewDue.map(x=>({id:'task:'+x.id,dueDay:new Date(x.due).toISOString().slice(0,10),estimatedMinutes:3})),
     ...dueCards.map(([id,r])=>({id:'word:'+id,dueDay:new Date(r.due).toISOString().slice(0,10),estimatedMinutes:1}))],
   nextLessonId:firstPending?.id});
 const active=course.active;
 const opened=lessonId&&learning.COURSE.lessons.find(l=>l.id===lessonId);
 const currentTask=opened&&active?.lessonId===opened.id?opened.tasks[active.step]:null;
 const taskFeedback=feedback&&currentTask?feedbackModel.feedbackFor(currentTask,feedback):null;
 const due=learning.COURSE.lessons.filter(l=>!learning.lessonProgress(store,l.id)?.completed).length;
 const found=learning.COURSE.words.filter(w=>(w.es+' '+w.ru+' '+w.cat).toLocaleLowerCase().includes(wordSearch.toLocaleLowerCase())).slice(0,80);
 const grammar=learning.COURSE.atlas[section],table=grammar.tables[tableIndex]||grammar.tables[0];
 const grammarMatches=libraryIndex.search(grammarSearch);
 const relatedExercises=grammarLinks.forTable(section,tableIndex);
 const recallItems=tableRecall.items(section,tableIndex);
 const recallItem=recallItems.length?recallItems[Math.min(recallIndex,recallItems.length-1)]:null;
 const chip=(label,handler,selected=false)=><Pressable key={label} accessibilityRole="button" onPress={handler} style={[s.chip,selected&&s.chipSelected]}><Text style={[s.chipText,selected&&s.chipSelectedText]}>{label}</Text></Pressable>;
 const body=()=>{
 if(tab==='today')return <>
  <View style={s.hero}>
   <Text style={s.heroEyebrow}>MI ESPAÑOL · TU ACADEMIA</Text>
   <Text style={s.heroTitle}>¡Hola! Твой испанский</Text>
   <Text style={s.heroSubtitle}>Продолжай в своём ритме. Сегодня важен реальный шаг, а не идеальный план.</Text>
   <View style={s.heroRule}/>
   <View style={s.heroMetrics}>
    <View style={s.heroMetric}><Text style={s.heroNumber}>{format(dailyPulse.actualMinutes)}</Text><Text style={s.heroMetricLabel}>минут практики сегодня</Text></View>
    <View style={s.heroMetric}><Text style={s.heroNumber}>{reviewDue.length}</Text><Text style={s.heroMetricLabel}>заданий к повторению</Text></View>
   </View>
   <Action secondary onPress={()=>{if(active){openLesson(active.lessonId);}else if(firstPending){startLesson(firstPending.id);}else setTab('lessons');}}>{active?'Продолжить текущий урок':firstPending?'Начать следующий урок':'Открыть уроки'}</Action>
  </View>
  <View style={s.stats}><SmallStat number={learning.COURSE.words.length} caption="слов в библиотеке"/><SmallStat number={learning.COURSE.lessons.length} caption="уроков A1–B2 опубликовано"/><SmallStat number={report.activeDays} caption="дней практики за 7 дней"/></View>
  <Panel><Heading>Быстрый доступ</Heading><View style={s.chips}>{chip('Алфавит',()=>{setLibraryMode('alphabet');setTab('grammar');})}{chip('Пройденные уроки',()=>setTab('progress'))}{chip('Грамматика',()=>{setLibraryMode('tables');setTab('grammar');})}{chip('Мои схемы',()=>{setLibraryMode('schemes');setTab('grammar');})}{chip('Словарь',()=>setTab('words'))}</View></Panel>
   <Panel><Heading>Сегодня · {today()}</Heading><Note>Время — ориентир, а не обязательный норматив. Пропущенные занятия не считаются поражением.</Note>
   <View style={s.inline}><TextInput value={minutes} onChangeText={setMinutes} keyboardType="number-pad" accessibilityLabel="Доступные минуты" style={[s.input,{width:90}]}/><Action onPress={()=>{const n=Number(minutes);if(!Number.isInteger(n)||n<0||n>180)return Alert.alert('Время','Введите от 0 до 180 минут');save(bridge.setMinutes(store,n));}}>Сохранить</Action></View>
   <Note>Выделено: {profile.availableMinutes} минут · карточек к повторению: {nextWordReview(course)}</Note>
   <Text style={s.body}>Сегодня: записано {format(dailyPulse.actualMinutes)} мин из ориентировочных {dailyPulse.plannedMinutes} мин · {dailyPulse.wordsPracticed} слов в практике.</Text>
   <Note>Осталось по ориентиру: {format(dailyPulse.remainingSuggestedMinutes)} мин. Заниматься больше можно; записанное время не подтверждает правильность ответов.</Note>
   <Action secondary onPress={()=>testVoice(false)}>🔊 Проверить испанский звук</Action>
   <Note>{voiceInventory}</Note><Note>{speechStatus}</Note>
  </Panel>
  <Panel><Heading>Предложение на сегодня</Heading>
   <Note>Это рекомендация по твоему свободному времени и срокам повторений, не обязательное задание.</Note>
   {suggested.assignments.length? suggested.assignments.slice(0,5).map((x,i)=><View key={i} style={s.section}>
      <Text style={s.body}>{x.kind==='lesson'?'Новый урок · '+x.id:x.id.startsWith('word:')?'Карточка словаря':'Повторить ошибку'} · около {x.estimatedMinutes} мин</Text>
      <Action secondary onPress={()=>{if(x.kind==='lesson'){openLesson(x.id);}
        else if(x.id.startsWith('word:')){setCardIndex(Number(x.id.slice(5)));setCardRevealed(false);setTab('words');}
        else {setReviewAnswer('');setReviewResult(null);setTab('progress');}
      }}>Открыть</Action>
   </View>):<Note>На выбранное время ничего не назначено. Можно выбрать любую тему самостоятельно.</Note>}
   {!!suggested.deferredReviews&&<Note>Осталось повторений за пределами плана: {suggested.deferredReviews}. Они не пропадут.</Note>}
  </Panel>
  <Panel><Heading>Повторение по ошибкам</Heading><Text style={s.body}>Заданий к повторению: {reviewDue.length}</Text><Action secondary onPress={()=>setTab('progress')}>Открыть повторение</Action></Panel>
  <Panel><Heading>Продолжить обучение</Heading>
   {active?<><Text style={s.body}>Урок {active.lessonId} · шаг {active.step+1}</Text><Action onPress={()=>openLesson(active.lessonId)}>Продолжить урок</Action></>:
    <><Text style={s.body}>{due===0?'Все шесть уроков пройдены. Можно повторять.':'Выбери урок и начни обучение.'}</Text><Action onPress={()=>{setTab('lessons');setLessonId(null);}}>Открыть уроки</Action></>}
  </Panel>
  <Panel><Heading>Неделя в цифрах</Heading><Note>Последние 7 дней. Календарь и показатели навыков в «Прогрессе» охватывают 28 дней, поэтому итоги могут различаться.</Note>
   <Text style={s.big}>{format(report.minutes)} мин</Text><Note>{report.wordsPracticed} слов в практике; {report.correct} из {report.attempted} объективно проверенных ответов.</Note>
   <Note>История занятий из веб-версии пока не синхронизируется с телефоном.</Note>
  </Panel>
 </>;
 if(tab==='lessons')return opened?<>
   <Pressable onPress={()=>{setLessonId(null);Speech.stop();}}><Text style={s.back}>‹ К списку уроков</Text></Pressable>
   <Text style={s.eyebrow}>{opened.id} · {opened.level}</Text><Text style={s.title}>{opened.title}</Text>
   <Panel><Heading>Цель урока</Heading><Text style={s.body}>{opened.objective}</Text><Note>{opened.situation}</Note><Note>{opened.originalMaterials.length?'Исходные материалы: '+opened.originalMaterials.join(', '):'Новый авторский учебный материал. Не является дословной оцифровкой личных конспектов или книг.'}</Note>
    <View style={s.chips}>{originals.referencesForLesson(opened).map(id=><Pressable key={id} onPress={()=>setOriginalId(id)} style={s.chip}><Text style={s.chipText}>Оригинал {id}</Text></Pressable>)}</View></Panel>
   {!currentTask?<Panel><Heading>Учебный материал</Heading><Text style={s.body}>Ты можешь изучить содержание и начать упражнения.</Text>
     {opened.explanations.map(x=><View key={x.id} style={s.section}><Text style={s.h3}>{x.title}</Text><Text style={s.body}>{x.text}</Text><Pressable onPress={()=>setShowReference(!showReference)}><Text style={s.link}>{showReference?'Скрыть справку':'Дополнительная справка'}</Text></Pressable>{showReference&&<Note>{x.referenceText}</Note>}</View>)}
     <Action onPress={()=>startLesson(opened.id)}>Начать / продолжить упражнения</Action></Panel>
   :<Panel><View style={s.inline}><Text style={s.h3}>Шаг {active.step+1} / {opened.tasks.length}</Text><Text style={s.eyebrow}>{currentTask.control?'КОНТРОЛЬ':'ПРАКТИКА'}</Text></View>
    <View style={s.track}><View style={[s.trackFill,{width:(100*(active.step+1)/opened.tasks.length)+'%'}]}/></View>
    <Text style={s.body}>{currentTask.prompt}</Text>
    {currentTask.stage==='explanation'&&opened.explanations.map(x=><View key={x.id} style={s.section}><Text style={s.h3}>{x.title}</Text><Text style={s.body}>{x.text}</Text><Pressable onPress={()=>setShowReference(!showReference)}><Text style={s.link}>{showReference?'Скрыть':'Подробнее'}</Text></Pressable>{showReference&&<Note>{x.referenceText}</Note>}</View>)}
    {currentTask.stage==='dialogue'&&<>{opened.dialogue.map(x=><View key={x.id} style={s.section}><Text style={s.h3}>{x.speaker}</Text><Text style={s.spanish}>{x.es}</Text>{showTranslation&&<Note>{x.ru}</Note>}<Action secondary onPress={()=>say(x.es)}>▶ Слушать</Action></View>)}<Action secondary onPress={()=>setShowTranslation(!showTranslation)}>{showTranslation?'Скрыть перевод':'Показать перевод'}</Action></>}
    {currentTask.stage==='lexicon'&&opened.lexicon.map(x=><View key={x.id} style={s.section}><View style={s.inline}><View style={{flex:1}}><Text style={s.spanish}>{x.es}</Text><Note>{x.ru} · {x.note}</Note></View><Pressable onPress={()=>say(x.es)}><Text style={s.link}>🔊</Text></Pressable></View></View>)}
    {!currentTask.stage&&currentTask.type==='reading'&&<View style={s.section}><Text style={s.spanish}>{currentTask.text}</Text></View>}
    {!currentTask.stage&&currentTask.type==='listening'&&<>
      <Action secondary onPress={()=>{setHeard(false);setSpeechCompleted(false);setFeedback(null);say(currentTask.text,()=>setSpeechCompleted(true));}}>🔊 Прослушать испанский</Action>
      <Note>{heard?'Ты подтвердил(а), что услышал(а) запись.':speechCompleted?'Озвучка завершилась. Слышал(а) фразу?':'Прослушай аудио до конца перед проверкой.'}</Note>
      {speechCompleted&&!transcript&&!heard&&<Action secondary onPress={()=>{setHeard(true);setFeedback(null);}}>Да, я услышал(а) запись</Action>}
      <Note>{speechStatus}</Note>
      <Pressable onPress={()=>{setTranscript(true);setHeard(false);setFeedback(null);}}><Text style={s.link}>Нет звука? Открыть текст вместо аудио</Text></Pressable>
      {transcript&&<><Text style={s.spanish}>{currentTask.text}</Text><Note>Результат учитывается как чтение, а не аудирование.</Note></>}
    </>}
    {!currentTask.stage&&['input','reading','listening'].includes(currentTask.type)&&<>
      {!!currentTask.options.length?learning.optionsFor(currentTask).map((x,i)=><Pressable key={i} onPress={()=>{setAnswer(x);setFeedback(null);setAnswerIssue('');}} style={[s.option,answer===x&&s.optionSelected]}><Text style={s.body}>{x}</Text></Pressable>):
        <><TextInput value={answer} onChangeText={v=>{setAnswer(v);setFeedback(null);setAnswerIssue('');}} accessibilityLabel="Ответ на испанском" autoCapitalize="none" autoCorrect={false} style={s.input} placeholder="Respuesta en español"/><View style={s.chips}>{'áéíóúüñ¿¡'.split('').map(c=>chip(c,()=>{setAnswer(v=>v+c);setFeedback(null);setAnswerIssue('');}))}</View></>}
    </>}
    {!currentTask.stage&&['writing','speaking'].includes(currentTask.type)&&<>
     <TextInput multiline value={answer} onChangeText={v=>{setAnswer(v);setFeedback(null);}} accessibilityLabel="Собственный текст или заметка" style={[s.input,{minHeight:110,textAlignVertical:'top'}]} placeholder="Напиши свои фразы…"/>
     <Note>Свободный текст и произношение не оцениваются автоматически. Это самопроверка.</Note>
    </>}
    {!!answerIssue&&<View accessibilityLiveRegion="polite" style={s.feedbackPanel}><Text style={s.h3}>Проверь ввод</Text><Text style={s.body}>{answerIssue}</Text><Note>Это не считается ошибкой знания и не записывается в статистику. Исправь текст и проверь ещё раз.</Note></View>}
    {taskFeedback&&<View style={[s.feedbackPanel,taskFeedback.needsReview&&s.feedbackWrong]}>
      <Text style={s.h3}>{taskFeedback.title}</Text>
      {!!taskFeedback.submitted&&<Text style={s.body}>Твой ответ: {taskFeedback.submitted}</Text>}
      <Text style={s.body}>{taskFeedback.description}</Text>
      {taskFeedback.showExpected&&<Text style={s.spanish}>Правильный вариант: {taskFeedback.expected}</Text>}
      {!!taskFeedback.explanation&&<Note>{taskFeedback.explanation}</Note>}
      <Note>{taskFeedback.nextAction}</Note>
    </View>}
    {!!currentTask&&!!grammarLinks.forTask(currentTask.id)&&<Action secondary onPress={()=>{const link=grammarLinks.forTask(currentTask.id);setSection(link.sectionIndex);setTableIndex(link.tableIndex);setLibraryMode('tables');setReturnToLesson(true);setTab('grammar');}}>Почему? Открыть подходящее правило</Action>}
    {taskFeedback?.needsReview&&<Action secondary onPress={()=>{setFeedback(null);}}>Исправить ответ и проверить ещё раз</Action>}
    {feedback||currentTask.stage||currentTask.type==='gap'?<Action onPress={()=>nextTask(currentTask)}>{taskFeedback?.needsReview?'Пропустить и записать ошибку для повторения':active.step===opened.tasks.length-1?'Завершить урок':'Следующий шаг →'}</Action>:
      <Action onPress={()=>submitTask(currentTask)}>Проверить ответ</Action>}
   </Panel>}
 </>:<>
   <Text style={s.eyebrow}>ACADEMIA · A1–B2</Text><Text style={s.title}>Мой учебный маршрут</Text>
   <Note>Объяснение → диалог → практика → проверка → повторение. Теперь доступен первый авторский урок A2, остальные темы A2–B2 пока готовятся. Пройденные A1 сохраняются.</Note>
   <View style={s.levels}>{lessonJourney.levels.map(l=><View key={l.id} style={[s.levelTile,l.status==='not-published'&&s.levelPending]}>
     <Text style={s.levelName}>{l.id}</Text>
     <Note>{l.status==='not-published'?'Материалы готовятся':l.completedLessons+' из '+l.availableLessons+' уроков пройдено'}</Note>
   </View>)}</View>
   {!!lessonJourney.nextLessonId&&<Panel><Heading>Точка продолжения</Heading><Note>Следующий урок выбран по твоим сохранённым результатам.</Note><Action onPress={()=>{const next=lessonJourney.lessons.find(x=>x.id===lessonJourney.nextLessonId);if(next?.status==='active'||next?.status==='started')startLesson(next.id);else openLesson(lessonJourney.nextLessonId);}}>Продолжить · {lessonJourney.nextLessonId}</Action></Panel>}
   {learning.COURSE.lessons.map((l,i)=>{const p=learning.lessonProgress(store,l.id),route=lessonJourney.lessons.find(x=>x.id===l.id);return <Panel key={l.id}>
     <View style={s.inline}><Text style={s.eyebrow}>{l.id} · {l.estimatedMinutes} мин (ориентир)</Text><Text style={s.eyebrow}>{route?.status==='active'?'В ПРОЦЕССЕ':p.completed?(route?.needsReview?'✓ ЗАВЕРШЁН · ЕСТЬ ОШИБКИ':'✓ ПРОЙДЕН'):route?.status==='started'?'НАЧАТ':'ДОСТУПЕН'}</Text></View>
     <Heading>{l.title}</Heading><Text style={s.body}>{l.objective}</Text>
     <Note>Шагов: {p.done}/{p.total} · объективно проверенных контрольных: {p.correct}/{p.checked}</Note>
     {!!route?.nextStep&&<Note>Продолжение с шага {route.nextStep}</Note>}
     {route?.needsReview&&<Note>Есть ошибки в проверенных ответах. Они требуют повторения; завершение урока само по себе не означает освоение темы.</Note>}
     <Action onPress={()=>openLesson(l.id)}>Открыть урок</Action>
     <Action secondary onPress={()=>startLesson(l.id)}>{course.active?.lessonId===l.id?'Продолжить':'Начать упражнения'}</Action>
   </Panel>;})}
   <Note>{lessonJourney.note}</Note>
 </>;
 if(tab==='words')return <>
  <Text style={s.eyebrow}>DICCIONARIO</Text><Text style={s.title}>Словарь</Text>
  <Panel><Heading>Карточки · {learning.COURSE.words.length}</Heading>
   <Action secondary onPress={()=>{const dueIds=Object.entries(course.cardReviews).filter(([id,r])=>r.due<=Date.now()).sort((a,b)=>a[1].due-b[1].due).map(([id])=>Number(id));
     const unseen=learning.COURSE.words.find(w=>!course.cardReviews[w.id]);
     const target=dueIds[0]??unseen?.id??0;setCardIndex(target);setCardRevealed(false);
   }}>Повторить к сроку / новое слово</Action>
   <Text style={s.spanish}>{learning.COURSE.words[cardIndex].es}</Text>
   {cardRevealed&&<><Text style={s.h3}>{learning.COURSE.words[cardIndex].ru}</Text><Note>{learning.COURSE.words[cardIndex].note}</Note></>}
   <Action secondary onPress={()=>say(learning.COURSE.words[cardIndex].es)}>🔊 Произнести</Action>
   {!cardRevealed?<Action onPress={()=>setCardRevealed(true)}>Показать перевод</Action>:
   <View style={s.inline}><Action secondary onPress={()=>rateCard(false)}>Не помню</Action><Action onPress={()=>rateCard(true)}>Помню</Action></View>}
  </Panel>
  <TextInput value={wordSearch} onChangeText={setWordSearch} placeholder="Поиск на español или русском" placeholderTextColor="#697d92" accessibilityLabel="Поиск словаря" style={s.input}/>
  <Note>Найдено по запросу: {found.length} {found.length===80?'(первые 80)': ''}. Введи слово или перевод для точного поиска.</Note>
  {found.map(w=><View key={w.id} style={s.wordRow}><View style={{flex:1}}><Text style={s.spanish}>{w.es}</Text><Note>{w.ru}</Note></View><Pressable onPress={()=>say(w.es)}><Text style={s.link}>🔊</Text></Pressable><Pressable onPress={()=>{setCardIndex(w.id);setCardRevealed(false);}}><Text style={s.link}>Карточка</Text></Pressable></View>)}
 </>;
 if(tab==='grammar')return <>
  <Text style={s.eyebrow}>BIBLIOTECA DIGITAL</Text><Text style={s.title}>Грамматика и материалы</Text>
  <Note>Электронные правила и схемы — для изучения. Оригиналы открываются отдельно по кнопке, без длинной ленты сканов.</Note>
  <View style={s.libraryNav}>
   {[
     ['tables','Правила'],['schemes','Мои схемы'],['alphabet','Алфавит'],['originals','Оригиналы']
   ].map(([key,label])=><Pressable key={key} accessibilityRole="button" accessibilityState={{selected:libraryMode===key}} onPress={()=>setLibraryMode(key)} style={[s.libraryTab,libraryMode===key&&s.libraryTabSelected]}><Text style={[s.libraryTabText,libraryMode===key&&s.libraryTabTextSelected]}>{label}</Text></Pressable>)}
  </View>
  {libraryMode==='tables'&&<>
   <Panel><Heading>Электронная грамматика</Heading><Note>{learning.COURSE.atlas.length} разделов · {learning.COURSE.atlas.reduce((n,a)=>n+a.tables.length,0)} таблиц. Ищи по русским или испанским словам, названию правила или примеру; содержание и оригиналы не изменяются.</Note>
     <TextInput style={s.input} accessibilityLabel="Поиск по электронной грамматике" value={grammarSearch} onChangeText={setGrammarSearch} autoCorrect={false} placeholder="Например: café, артикли, ser..." placeholderTextColor={colors.muted}/>
     {!!grammarSearch.trim()&&<><Note>Найдено таблиц: {grammarMatches.length}{grammarMatches.length===25?' (первые 25)':''}</Note>{grammarMatches.length===0&&<Note>Совпадений не найдено. Попробуй другое слово или название правила.</Note>}
       {grammarMatches.map(hit=><Pressable key={hit.id} accessibilityRole="button" onPress={()=>{setSection(hit.sectionIndex);setTableIndex(hit.tableIndex);setGrammarSearch('');}} style={s.section}><Text style={s.h3}>{hit.title}</Text><Note>{hit.sectionTitle} · {hit.preview}</Note></Pressable>)}
     </>}
     {!grammarSearch.trim()&&<><View style={s.inline}><Text style={s.body}>Раздел: {grammar.title}</Text><Action secondary onPress={()=>setGrammarSectionsOpen(v=>!v)}>{grammarSectionsOpen?'Скрыть разделы':'Все разделы'}</Action></View>{grammarSectionsOpen&&<View style={s.chips}>{learning.COURSE.atlas.map((a,i)=>chip((i+1)+'. '+a.title,()=>{setSection(i);setTableIndex(0);setGrammarSectionsOpen(false);},i===section))}</View>}</>}
   </Panel>
   <Panel><Heading>{grammar.title}</Heading><View style={s.inline}><Text style={s.body}>Таблица {tableIndex+1} из {grammar.tables.length}</Text><Action secondary onPress={()=>setGrammarTablesOpen(v=>!v)}>{grammarTablesOpen?'Скрыть список':'Все таблицы'}</Action></View>{grammarTablesOpen&&<View style={s.chips}>{grammar.tables.map((t,i)=>chip(t.title,()=>{setTableIndex(i);setGrammarTablesOpen(false);},i===tableIndex))}</View>}
    <Text style={s.h3}>{table.title}</Text><Note>Полная таблица прокручивается горизонтально, если не помещается на экран.</Note>
    <View style={s.inline}><Action secondary disabled={!libraryIndex.adjacent(section,tableIndex,-1)} onPress={()=>{const prev=libraryIndex.adjacent(section,tableIndex,-1);if(prev){setSection(prev.sectionIndex);setTableIndex(prev.tableIndex);}}}>← Предыдущая</Action><Action secondary disabled={!libraryIndex.adjacent(section,tableIndex,1)} onPress={()=>{const next=libraryIndex.adjacent(section,tableIndex,1);if(next){setSection(next.sectionIndex);setTableIndex(next.tableIndex);}}}>Следующая →</Action></View>
    <Action secondary onPress={()=>{setRecallEnabled(v=>!v);setRecallIndex(0);setRecallRevealed(false);}}>{recallEnabled?'Вернуться к полной таблице':'Тренировать формы · скрыть ответы'}</Action>
    {recallEnabled&&recallItem&&<View style={s.section}>
     <Text style={s.h3}>Самопроверка · {Math.min(recallIndex+1,recallItems.length)} из {recallItems.length}</Text>
     <Note>Вспомни скрытые ячейки по первому столбцу. Ответы взяты из этой же электронной таблицы. Самопроверка не влияет на оценки и прогресс уроков.</Note>
     <Text style={s.eyebrow}>{recallItem.promptHeader}</Text><Text style={s.spanish}>{recallItem.prompt}</Text>
     {!recallRevealed?<Action secondary onPress={()=>setRecallRevealed(true)}>Показать ответы</Action>:<>{recallItem.answers.map((a,i)=><View key={i} style={s.section}><Note>{a.header}</Note><Text style={s.body}>{a.text}</Text></View>)}<Action secondary onPress={()=>{setRecallIndex(i=>(i+1)%recallItems.length);setRecallRevealed(false);}}>Следующая форма →</Action></>}
    </View>}
    {!recallEnabled&&<ScrollView horizontal nestedScrollEnabled showsHorizontalScrollIndicator={true} indicatorStyle="black"><View style={s.table}>
     <View style={s.tableRow}>{table.headers.map((h,i)=><Text key={i} style={[s.cell,s.headerCell]}>{String(h)}</Text>)}</View>
     {table.rows.map((r,i)=><View key={i} style={s.tableRow}>{r.map((v,j)=><Text key={j} style={s.cell}>{String(v)}</Text>)}</View>)}
    </View></ScrollView>}
    <Note>Связанные задания A1: {relatedExercises.length}. Это тематические ссылки на уже опубликованные упражнения, а не доказанное построчное соответствие скану.</Note>
    {relatedExercises.length>0&&<View style={s.section}>{Array.from(new Set(relatedExercises.map(x=>x.lessonId))).map(id=><Action key={id} secondary onPress={()=>{const exists=learning.read(store).active?.lessonId===id;if(exists){setReturnToLesson(false);setTab('lessons');}else{setReturnToLesson(false);openLesson(id);}}}>Открыть урок {id} · {learning.COURSE.lessons.find(l=>l.id===id)?.title}</Action>)}</View>}
    {returnToLesson&&lessonId&&<Action onPress={()=>{setTab('lessons');setReturnToLesson(false);}}>← Вернуться к текущему заданию</Action>}
    <Action secondary onPress={()=>{setSourceGroup('grammar');setLibraryMode('originals');}}>Посмотреть оригинальные листы грамматики</Action>
   </Panel>
  </>}
  {libraryMode==='schemes'&&<>
    <Panel><Heading>Восемь цифровых речевых схем</Heading><Note>Ранее восстановленные схемы из HTML-базы. Каждую можно изучать, слушать и сопоставлять с рукописным конспектом. Построчная сверка с оригиналами ещё предстоит.</Note>
      <View style={s.chips}>{sourceAcademy.schemes.map((sc,i)=>chip(sc.name,()=>{setSchemeIndex(i);setSchemeQuestion(0);setSchemeDraft('');setSchemeFeedback(null);},i===schemeIndex))}</View>
    </Panel>
    <Panel><Heading>{sourceAcademy.schemes[schemeIndex].name}</Heading>
      <Note>Цветная карта памяти построена из цифровой схемы. Это учебная визуализация, а не факсимиле рукописного листа.</Note>
      <SchemeMemoryMap scheme={sourceAcademy.schemes[schemeIndex]} index={schemeIndex}/>
      <Text style={s.body}>{sourceAcademy.schemes[schemeIndex].rule}</Text>
      <View style={s.table}>
        {(sourceAcademy.schemes[schemeIndex].rows||sourceAcademy.schemes[schemeIndex].forms||[]).map((r,i)=><View style={s.tableRow} key={i}><Text style={s.cell}>{String(r[0])}</Text><Text style={s.cell}>{String(r[1])}</Text></View>)}
      </View>
      <Text style={s.h3}>Примеры</Text>
      {(sourceAcademy.schemes[schemeIndex].examples||[]).map((ex,i)=>{const phrase=Array.isArray(ex)?ex[0]:ex;return <View style={s.section} key={i}><Text style={s.spanish}>{String(phrase)}</Text>{Array.isArray(ex)&&!!ex[1]&&<Note>{ex[1]}</Note>}<Action secondary onPress={()=>say(String(phrase))}>🔊 Слушать пример</Action></View>;})}
      <View style={s.section}>
        <Text style={s.h3}>Практика речи · {schemeQuestion+1} / {schemePractice.questionCount(schemeIndex)}</Text>
        <Note>Переведи на испанский. Это проверка по авторскому образцу схемы, а не оценка уровня владения языком.</Note>
        <Text style={s.body}>{schemePractice.getPrompt(schemeIndex,schemeQuestion).question}</Text>
        <TextInput style={s.input} accessibilityLabel="Ответ на испанском по речевой схеме" value={schemeDraft} onChangeText={v=>{setSchemeDraft(v);setSchemeFeedback(null);}} autoCapitalize="none" autoCorrect={false} placeholder="Escribe en español" placeholderTextColor={colors.muted}/>
        <View style={s.chips}>{'áéíóúüñ¿¡'.split('').map(character=>chip(character,()=>{setSchemeDraft(v=>v+character);setSchemeFeedback(null);}))}</View>
        <Action secondary onPress={()=>setSchemeFeedback(schemePractice.checkAnswer(schemeIndex,schemeQuestion,schemeDraft))}>Проверить фразу</Action>
        {schemeFeedback&&<View accessibilityLiveRegion="polite" style={s.feedbackPanel}>
          <Text style={s.h3}>{!schemeFeedback.checked?'Сначала введи фразу':schemeFeedback.correct?'✓ Совпадает с образцом':'Проверь формулировку'}</Text>
          {!!schemeFeedback.reason&&<Note>{schemeFeedback.reason}</Note>}
          {schemeFeedback.checked&&<><Note>Твой ответ: {schemeFeedback.entered}</Note><Text style={s.spanish}>Авторский образец: {schemeFeedback.expected}</Text><Note>Другое грамматически правильное выражение тоже возможно. Здесь используется точное сравнение с образцом; оно не подтверждает отсутствие других допустимых ответов.</Note></>}
        </View>}
        <Action secondary onPress={()=>{setSchemeQuestion(v=>(v+1)%schemePractice.questionCount(schemeIndex));setSchemeDraft('');setSchemeFeedback(null);}}>Следующее упражнение →</Action>
      </View>
      <View style={s.section}><Text style={s.h3}>Происхождение схемы</Text><Note>{schemeSources.getSource(schemeIndex).detail}</Note><Note>Архивный номер источника: {String(schemeSources.getSource(schemeIndex).legacySource??'не указан')}. Этот номер не равен идентификатору страницы NOTES.</Note></View>
      <Action secondary onPress={()=>{setSourceGroup('notes');setLibraryMode('originals');}}>Открыть рукописные конспекты</Action>
    </Panel>
  </>}
  {libraryMode==='alphabet'&&<>
   <Panel><Heading>Алфавит · 27 букв</Heading><Note>Нажми букву, чтобы услышать её испанское название. Затем проверь написание названия или прослушай отдельное слово-пример.</Note>
    <View style={s.chips}>{alphabet.LETTERS.map(l=><Pressable key={l.letter} accessibilityRole="button" accessibilityLabel={'Буква '+l.letter} onPress={()=>{setAlphabetLetter(l.letter);setAlphabetAnswer('');setAlphabetResult(null);say(l.name);}} style={[s.chip,alphabetLetter===l.letter&&s.chipSelected]}><Text style={[s.chipText,alphabetLetter===l.letter&&s.chipSelectedText]}>{l.letter}</Text></Pressable>)}</View>
    <Text style={s.title}>{alphabetLetter}</Text>
    <Text style={s.spanish}>{alphabet.getLetter(alphabetLetter).name}</Text>
    <TextInput style={s.input} accessibilityLabel={'Название буквы '+alphabetLetter+' на испанском'} value={alphabetAnswer} onChangeText={v=>{setAlphabetAnswer(v);setAlphabetResult(null);}} placeholder="Название буквы по-испански" placeholderTextColor={colors.muted} autoCapitalize="none" autoCorrect={false}/>
    <Action secondary disabled={!alphabetAnswer.trim()} onPress={()=>{const entered=alphabetAnswer.trim();setAlphabetResult({letter:alphabetLetter,entered,ok:alphabet.checkName(alphabetLetter,entered)});}}>Проверить название</Action>
    {alphabetResult?.letter===alphabetLetter&&<View accessibilityLiveRegion="polite" style={s.section}>
      <Text style={s.h3}>{alphabetResult.ok?'✓ Правильно':'✕ Пока неверно'}</Text><Note>Твой ответ: {alphabetResult.entered}</Note>
      <Text style={s.spanish}>Правильно: {alphabet.getLetter(alphabetLetter).name}</Text>
      {!alphabetResult.ok&&<Note>Ñ — eñe, а N — ene. Измени ответ и проверь ещё раз.</Note>}
    </View>}
    <Text style={s.spanish}>{alphabet.getLetter(alphabetLetter).example}</Text><Note>{alphabet.getLetter(alphabetLetter).ru}</Note>
    <Action secondary onPress={()=>say(alphabet.getLetter(alphabetLetter).example)}>🔊 Произнести слово-пример</Action>
   </Panel>
   <Panel><Heading>Правила чтения</Heading>{alphabet.NOTES.map(n=><View key={n.id} style={s.section}><Text style={s.h3}>{n.title}</Text><Note>{n.text}</Note></View>)}</Panel>
  </>}
  {libraryMode==='originals'&&<>
   <Panel><Heading>Библиотека оригиналов · {originals.IDS.length}</Heading>
     <Note>Оригинальные изображения сохранены без изменений. Выбери тип материалов, затем конкретную страницу.</Note>
     <View style={s.libraryNav}>{originals.GROUPS.map(g=><Pressable key={g.id} accessibilityRole="button" accessibilityState={{selected:sourceGroup===g.id}} onPress={()=>setSourceGroup(g.id)} style={[s.libraryTab,sourceGroup===g.id&&s.libraryTabSelected]}><Text style={[s.libraryTabText,sourceGroup===g.id&&s.libraryTabTextSelected]}>{g.title.replace(' оригиналы','')} · {g.ids.length}</Text></Pressable>)}</View>
     <View style={s.chips}>{(originals.GROUPS.find(g=>g.id===sourceGroup)?.ids||[]).map(id=><Pressable key={id} accessibilityRole="button" onPress={()=>setOriginalId(id)} style={s.chip}><Text style={s.chipText}>{originals.displayName(id)}</Text></Pressable>)}</View>
     <Action secondary onPress={()=>setLibraryMode(sourceGroup==='notes'?'schemes':sourceGroup==='words'?'tables':'tables')}>Вернуться к электронным материалам</Action>
   </Panel>
   {sourceGroup==='words'&&<Panel><Heading>Электронный словарь</Heading><Note>483 записи уже доступны во вкладке «Слова». Построчная проверка обеих рукописных страниц ещё не завершена.</Note><Action onPress={()=>setTab('words')}>Открыть электронный словарь</Action></Panel>}
  </>}
 </>;
 if(settingsOpen)return <>
  <Pressable accessibilityRole="button" onPress={()=>setSettingsOpen(false)}><Text style={s.back}>‹ Вернуться в академию</Text></Pressable>
  <Text style={s.eyebrow}>PERSONALIZACIÓN</Text><Text style={s.title}>Настройки</Text>
  <Panel><Heading>Испанское произношение</Heading><Note>Выбранная скорость применяется к речи в уроках, словаре и речевых схемах и сохраняется отдельно от учебного прогресса.</Note><View style={s.chips}>{[[0.7,'Медленно'],[0.82,'Обычно'],[1,'Быстро']].map(([rate,label])=>chip(label,()=>saveVoiceRate(rate),voiceRate===rate))}</View><Note>Текущая скорость: {voiceRate}</Note><Action secondary onPress={()=>testVoice(false)}>🔊 Проверить автоматический голос</Action><Action secondary onPress={()=>testVoice(true)}>🔊 Проверить установленный Español</Action><Action secondary onPress={()=>testVoice(true,true)}>🔊 Сравнить аудиосессию приложения</Action>
   <Action secondary onPress={listVoices}>Выбрать испанский голос · {selectedVoiceId?'выбран':'автоматически'}</Action>
   {voicePickerOpen&&<View style={s.section}>
    <Note>Установлено испанских голосов: {spanishVoices.length}. Голоса и акценты зависят от iOS.</Note>
    <Pressable accessibilityRole="radio" accessibilityState={{selected:!selectedVoiceId}} onPress={()=>chooseVoice(null)} style={s.voiceChoice}><Text style={s.body}>{!selectedVoiceId?'✓ ':''}Автоматический · Español</Text></Pressable>
    <ScrollView nestedScrollEnabled style={s.voiceList}>
     {spanishVoices.map(v=><Pressable key={v.identifier} accessibilityRole="radio" accessibilityState={{selected:selectedVoiceId===v.identifier}} onPress={()=>chooseVoice(v.identifier)} style={s.voiceChoice}><Text style={s.body}>{selectedVoiceId===v.identifier?'✓ ':''}{v.name} · {v.language}</Text></Pressable>)}
    </ScrollView>
    <Note>{voiceSelectionNotice}</Note>
    <Action secondary onPress={()=>say('Hola. Me llamo Mi Español.')}>🔊 Прослушать выбранный голос</Action>
    <Action secondary onPress={()=>setVoicePickerOpen(false)}>Свернуть список голосов</Action>
   </View>}
   <Note>{voiceInventory}</Note><Note>{speechStatus}</Note></Panel>
  <Panel><Heading>Учебное время</Heading><Note>Ежедневный ориентир задаётся в разделе «Сегодня». Он не является обязательной нормой и не списывает пропущенные занятия.</Note><Action secondary onPress={()=>{setSettingsOpen(false);setTab('today');}}>Настроить учебное время</Action></Panel>
  <Panel><Heading>Библиотека и источники</Heading><Note>16 грамматических оригиналов, 7 личных конспектов, 2 словарных листа. Электронные материалы открываются отдельно от сканов.</Note><Action secondary onPress={()=>{setSettingsOpen(false);setLibraryMode('tables');setTab('grammar');}}>Открыть библиотеку</Action></Panel>
  <Panel><Heading>Версия и данные</Heading><Note>Mi Español R7 · учебная сборка. Учебный прогресс хранится локально; автоматической синхронизации между HTML и Expo сейчас нет.</Note><Action onPress={exportNativeProgress}>Создать резервную копию JSON</Action><Action secondary onPress={importNativeProgress}>Восстановить из копии</Action><Note>Перед восстановлением файл проверяется, затем приложение создаёт и проверяет страховочную копию текущих данных. Контрольная сумма выявляет случайное повреждение, но не шифрует файл и не подтверждает отправителя. Храни копию в приватном месте. HTML-прогресс не затрагивается.</Note></Panel>
  <Panel><Heading>Дальнейшие настройки</Heading><Note>Светлая, тёмная и системная темы, размер текста, уменьшение анимации и подробные подсказки входят в утверждённый план, но пока не представлены как работающие переключатели.</Note></Panel>
 </>;
 if(tab==='progress')return <>
  <Text style={s.eyebrow}>MI PROGRESO</Text><Text style={s.title}>Мой прогресс</Text><Action secondary onPress={()=>setSettingsOpen(true)}>⚙ Настройки и справка</Action>
  <View style={s.stats}><SmallStat number={format(report.minutes)} caption="минут за неделю"/><SmallStat number={report.activeDays} caption="активных дней"/><SmallStat number={report.wordsPracticed} caption="слов в практике"/></View>
  <Panel><Heading>Календарь занятий · 28 дней</Heading>
   <Note>Подсвечены дни, когда ты записывал занятия. Это не оценка знаний.</Note>
   <View style={s.calendar}>{calendar.map(x=><View key={x.day} accessibilityLabel={x.day+': '+x.minutes+' минут'} style={[s.calendarDay,x.minutes>0&&s.calendarActive]}><Text style={s.calendarText}>{x.day.slice(8)}</Text></View>)}</View>
  </Panel>
  <Panel><Heading>Навыки · 28 дней</Heading>
   {skillEvidence.map(x=><View key={x.id} style={s.section}>
     <View style={s.inline}><Text style={s.body}>{skillNames[x.id]}</Text><Text style={s.eyebrow}>{x.minutes} мин · {x.activeDays} дней</Text></View>
     <Note>{x.attempted?x.correct+' из '+x.attempted+' проверенных ответов':'Пока нет объективно проверенных ответов'}{x.selfAssessed?' · самостоятельная практика: '+x.selfAssessed:''}</Note>
     {x.recommendation==='repeat_errors'&&<Text style={s.link}>Рекомендация: повторить ошибки</Text>}
   </View>)}
  </Panel>
  <Panel><Heading>Адресное повторение</Heading>
    <Note>Повторяем конкретные ошибки и задания, срок которых наступил. Проверяем только письменные ответы и чтение; аудирование по-прежнему требует подтверждённого звука.</Note>
    {reviewDue.length===0?<Text style={s.body}>Сейчас нет заданий к повторению. Новые сроки появятся после учебных проверок.</Text>:
     <><Text style={s.eyebrow}>{reviewDue.length} заданий · {reviewDue[0].lessonId}</Text>
       <Text style={s.h3}>{reviewDue[0].title}</Text>
       <Text style={s.body}>{reviewDue[0].task.prompt}</Text>
       {!!reviewDue[0].task.options?.length?learning.optionsFor(reviewDue[0].task).map((x,i)=>
        <Pressable key={i} onPress={()=>{setReviewAnswer(x);setReviewResult(null);}} style={[s.option,reviewAnswer===x&&s.optionSelected]}><Text style={s.body}>{x}</Text></Pressable>):
        <TextInput style={s.input} value={reviewAnswer} onChangeText={v=>{setReviewAnswer(v);setReviewResult(null);}} placeholder="Ответ на испанском" placeholderTextColor={colors.muted} autoCapitalize="none" autoCorrect={false}/>}
       {reviewResult?.taskId===reviewDue[0].id?<><Text style={s.h3}>{reviewResult.ok?'Верно':'Нужно повторить'}</Text><Text style={s.spanish}>Ответ: {reviewResult.expected}</Text><Note>{reviewResult.explanation}</Note>{!!grammarLinks.forTask(reviewDue[0].id)&&<Action secondary onPress={()=>{const link=grammarLinks.forTask(reviewDue[0].id);setSection(link.sectionIndex);setTableIndex(link.tableIndex);setLibraryMode('tables');setTab('grammar');}}>Открыть правило для повторения</Action>}<Action onPress={finishReview}>Записать результат и продолжить</Action></>:
        <Action onPress={submitReview}>Проверить повторение</Action>}
     </>}
  </Panel>
  <Panel><Heading>Пройденные уроки</Heading>
   {learning.COURSE.lessons.map(l=>{const p=learning.lessonProgress(store,l.id);return <View key={l.id} style={s.section}><Text style={s.body}>{p.completed?'✓':'○'} {l.id} · {l.title}</Text><Note>Заданий с результатом: {p.done}/{p.total}; проверенных: {p.correct}/{p.checked}</Note></View>;})}
  </Panel>
  <Panel><Heading>Записать дополнительную практику</Heading>
    <View style={s.chips}>{SKILLS.map(([v,l])=>chip(l,()=>setManualSkill(v),manualSkill===v))}</View>
    <Text style={s.body}>Минут</Text><TextInput style={s.input} value={manualMinutes} onChangeText={setManualMinutes} keyboardType="number-pad"/>
    <Text style={s.body}>Слов в практике</Text><TextInput style={s.input} value={manualWords} onChangeText={setManualWords} keyboardType="number-pad"/>
    <Action onPress={async()=>{const m=Number(manualMinutes),w=Number(manualWords);
      if(!Number.isInteger(m)||m<0||m>180||!Number.isInteger(w)||w<0||w>500)return Alert.alert('Проверь значения','Минуты: 0–180, слова: 0–500');
      try{const n=bridge.add(store,{id:'manual-'+Date.now()+'-'+Math.random().toString(36).slice(2),day:today(),skill:manualSkill,minutes:m,words:w,attempted:0,correct:0,objective:false},adaptive);if(await save(n))setNotice('Практика записана');}catch(e){Alert.alert('Ошибка',e.message);}
    }}>Сохранить фактическое занятие</Action>
    <Note>Ручная запись не повышает показатель проверенных знаний.</Note>
  </Panel>
  <Panel><Heading>Звук и произношение</Heading><Note>Для выбора другого голоса открой «Настройки и справка» выше, затем «Испанское произношение». Выбранный голос действует во всех учебных разделах.</Note><Action secondary onPress={()=>testVoice(false)}>🔊 Автоматический голос</Action><Action secondary onPress={()=>testVoice(true)}>🔊 Выбрать голос Español</Action><Note>{voiceInventory}</Note><Note>{speechStatus}</Note><Note>Проверь оба варианта при выключенном бесшумном режиме. Сообщение «завершено» не доказывает, что речь была слышна.</Note><Note>На физическом iPhone Expo Speech может не звучать, если включён бесшумный режим. Выключи его и проверь громкость мультимедиа. Проигрывание через голос устройства не заменяет запись диктора.</Note></Panel>
  <Panel><Heading>Защита данных</Heading><Note>Нативный прогресс хранится локально и пока не синхронизируется с Web R6.</Note><Action onPress={exportNativeProgress}>Создать резервную копию JSON</Action><Action secondary onPress={importNativeProgress}>Восстановить из копии</Action><Note>Файл содержит учебную историю, поэтому храни его приватно. Перед импортом создаётся проверенная локальная страховочная копия; данные HTML не изменяются.</Note></Panel>
 </>;
 };
 return <View style={s.screen}><StatusBar style="dark"/><OriginalViewer visible={originalId!==null} initialId={originalId} onClose={()=>setOriginalId(null)}/><ScrollView key={tab+'-'+(lessonId||'')+'-'+(active?.step??'')} style={s.main} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
   <View style={s.headerRow}><BrandSignature/><Pressable accessibilityRole="button" accessibilityLabel="Открыть настройки" onPress={()=>setSettingsOpen(true)} style={s.settingsEntry}><Text style={s.settingsEntryText}>Настройки</Text></Pressable></View>{body()}{!!notice&&<Note>{notice}</Note>}
   <Text style={s.footer}>Mi Español · Учись в удобном ритме</Text>
  </ScrollView>
  <View style={s.nav}>{NAV.map(([id,label])=><Pressable accessibilityRole="tab" accessibilityState={{selected:tab===id}} key={id} onPress={()=>{speechSerial.current++;Speech.stop().catch(()=>{});setTab(id);setSettingsOpen(false);setLessonId(null);setNotice('');}} style={[s.navItem,tab===id&&s.navSelected]}><Text numberOfLines={1} style={[s.navLabel,tab===id&&s.navTextSelected]}>{label}</Text></Pressable>)}</View>
 </View>;
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:colors.background},
 voiceList:{maxHeight:240},
 voiceChoice:{minHeight:46,paddingVertical:12,paddingHorizontal:10,borderBottomWidth:1,borderColor:colors.line},
 headerRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10},settingsEntry:{paddingVertical:9,paddingHorizontal:12,borderRadius:12,backgroundColor:colors.sky},settingsEntryText:{fontSize:12,fontWeight:'700',color:colors.navy},
  brandRow:{flexDirection:'row',alignItems:'center',gap:11,paddingBottom:8},
 brandSeal:{width:39,height:39,borderRadius:12,backgroundColor:colors.navy,justifyContent:'center',alignItems:'center'},
 brandLetter:{fontSize:25,fontWeight:'800',color:'#FFF8EA'},
 brandAccent:{fontSize:15,color:'#D2A65F',position:'absolute',top:0,right:6},
 brandName:{fontSize:18,fontWeight:'800',color:colors.navy},brandTag:{fontSize:9,color:colors.muted,letterSpacing:1.3,fontWeight:'700'},
 libraryNav:{flexDirection:'row',flexWrap:'wrap',gap:7,marginVertical:10},
 libraryTab:{borderWidth:1,borderColor:colors.line,backgroundColor:colors.white,borderRadius:12,paddingVertical:11,paddingHorizontal:13,minHeight:44,justifyContent:'center'},
 libraryTabSelected:{backgroundColor:colors.navy,borderColor:colors.navy},
 libraryTabText:{fontSize:13,fontWeight:'700',color:colors.navy},
 libraryTabTextSelected:{color:colors.white},main:{flex:1},content:{paddingHorizontal:design.spacing.screen,paddingTop:65,paddingBottom:55,gap:design.spacing.section},
 loading:{flex:1,alignItems:'center',justifyContent:'center',padding:30,gap:15},
 eyebrow:{color:colors.accent,fontSize:11,letterSpacing:1.4,fontWeight:'800',textTransform:'uppercase'},
 title:{fontSize:32,fontWeight:'800',color:colors.navy,marginVertical:4},
 hero:{backgroundColor:colors.navy,borderRadius:26,padding:23,gap:15,overflow:'hidden'},
 heroEyebrow:{color:'#DCE8F4',fontSize:11,fontWeight:'800',letterSpacing:2},
 heroTitle:{color:colors.white,fontSize:30,fontWeight:'800',lineHeight:38},
 heroSubtitle:{color:'#EDF4F9',fontSize:15,lineHeight:23},
 heroRule:{height:1,backgroundColor:'#526E89'},
 heroMetrics:{flexDirection:'row',gap:12},heroMetric:{flex:1,gap:3},
 heroNumber:{fontSize:27,color:colors.white,fontWeight:'800'},
 heroMetricLabel:{color:'#E0EAF3',fontSize:12,lineHeight:17},
 h2:{fontSize:20,fontWeight:'700',color:colors.navy,marginBottom:6},
 h3:{fontSize:16,fontWeight:'700',color:colors.ink,marginBottom:5},
 spanish:{fontSize:19,color:colors.navy,lineHeight:28},
 body:{color:colors.ink,fontSize:15,lineHeight:23},
 note:{color:colors.muted,fontSize:12,lineHeight:19},
 big:{fontSize:30,fontWeight:'800',color:colors.navy},
 panel:{backgroundColor:colors.white,borderRadius:design.radii.panel,padding:design.spacing.panel,gap:11,borderWidth:1,borderColor:colors.line},
 feedbackPanel:{backgroundColor:colors.sky,borderRadius:16,borderWidth:1,borderColor:colors.line,padding:16,gap:8},
 feedbackWrong:{borderColor:'#A55942',borderWidth:2},
 levels:{flexDirection:'row',flexWrap:'wrap',gap:8},levelTile:{width:'48%',minHeight:86,backgroundColor:colors.white,borderRadius:16,padding:14,borderWidth:1,borderColor:colors.line,gap:6},levelPending:{opacity:.66},levelName:{fontSize:23,fontWeight:'800',color:colors.navy},
 stats:{flexDirection:'row',gap:8},stat:{flex:1,backgroundColor:colors.white,padding:12,borderRadius:design.radii.stat,minWidth:0},
 statNumber:{fontSize:22,fontWeight:'800',color:colors.navy},inline:{flexDirection:'row',gap:9,alignItems:'center',justifyContent:'space-between',flexWrap:'wrap'},
 section:{borderTopWidth:1,borderTopColor:colors.line,paddingTop:12,gap:7},
 action:{backgroundColor:colors.navy,paddingVertical:13,paddingHorizontal:15,borderRadius:design.radii.button,alignItems:'center',justifyContent:'center',minHeight:42,flexGrow:0},
 actionText:{color:colors.white,fontWeight:'700',fontSize:14},secondary:{backgroundColor:colors.sky},
 secondaryText:{color:colors.navy},disabled:{opacity:.45},input:{backgroundColor:colors.white,borderWidth:1,borderColor:'#bfcfe1',borderRadius:12,padding:12,color:colors.navy,fontSize:16},
 chips:{flexDirection:'row',flexWrap:'wrap',gap:7,paddingVertical:5},
 chip:{backgroundColor:colors.sky,borderRadius:12,paddingVertical:8,paddingHorizontal:11,maxWidth:260},
 chipSelected:{backgroundColor:colors.navy},chipText:{color:colors.navy,fontSize:12,fontWeight:'600'},chipSelectedText:{color:colors.white},
 link:{color:colors.accent,fontSize:14,fontWeight:'700',padding:7},
 back:{color:colors.accent,fontWeight:'700',fontSize:15,paddingVertical:8},
 track:{height:7,backgroundColor:colors.line,borderRadius:5,overflow:'hidden'},trackFill:{height:7,backgroundColor:colors.accent},
 option:{padding:13,borderRadius:12,backgroundColor:colors.background,borderWidth:1,borderColor:colors.line},
 optionSelected:{borderColor:colors.accent,backgroundColor:colors.sky},
 wordRow:{padding:12,backgroundColor:colors.white,borderRadius:12,flexDirection:'row',alignItems:'center',gap:9},
 table:{paddingVertical:6},tableRow:{flexDirection:'row'},cell:{width:132,borderWidth:1,borderColor:colors.line,padding:10,fontSize:13,color:colors.ink},headerCell:{backgroundColor:colors.sky,fontWeight:'700'},
 calendar:{flexDirection:'row',flexWrap:'wrap',gap:5},
 calendarDay:{width:'12.8%',backgroundColor:'#eef2f7',minHeight:38,borderRadius:10,alignItems:'center',justifyContent:'center',marginBottom:5},
 calendarActive:{backgroundColor:'#b7dbfa',borderWidth:1,borderColor:colors.accent},
 calendarText:{color:colors.navy,fontSize:12,fontWeight:'600'},
 footer:{color:colors.muted,fontSize:11,textAlign:'center',marginTop:14},
 nav:{flexDirection:'row',backgroundColor:colors.white,borderTopWidth:1,borderColor:colors.line,paddingBottom:22,paddingTop:10},
 navItem:{flex:1,alignItems:'center',justifyContent:'center',paddingVertical:9,minHeight:43},navSelected:{borderTopWidth:2,borderTopColor:colors.accent},
 navLabel:{fontSize:11,color:colors.muted},navTextSelected:{color:colors.navy,fontWeight:'800'}
});
