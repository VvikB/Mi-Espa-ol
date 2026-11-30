const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const base=path.resolve(__dirname,'..');
const tokens=require('../src/design/premium-tokens.json');
const expo=fs.readFileSync(path.join(base,'mobile/App.js'),'utf8');
const web=fs.readFileSync(path.join(base,'src/adaptive/web.js'),'utf8');

test('Premium Academy tokens have a stable, accessible contrast direction',()=>{
 assert.equal(tokens.version,1);
 assert.equal(tokens.colors.navy,'#18314E');
 assert.equal(tokens.colors.background,'#F8F7F3');
 assert.ok(tokens.radii.panel>=18);
 assert.ok(tokens.spacing.screen>=16);
});
test('Expo consumes shared tokens, shows real results, preserves the five text tabs',()=>{
 assert.match(expo,/require\('\.\.\/src\/design\/premium-tokens\.json'\)/);
 assert.match(expo,/const colors=design\.colors/);
 assert.match(expo,/dailyPulse\.actualMinutes/);
 assert.match(expo,/MI ESPAÑOL · TU ACADEMIA/);
 assert.match(expo,/\['today','Сегодня'\]/);
 assert.match(expo,/\['grammar','Грамматика'\]/);
 assert.match(expo,/\['progress','Прогресс'\]/);
 assert.match(expo,/const KEY='mi-espanol-r7-native-preview-v1'/);
 assert.match(expo,/OriginalViewer/);
 assert.match(expo,/exportNativeProgress/);
});
test('Web design mirrors the shared tokens without changing R6 storage contract',()=>{
 assert.ok(web.includes(tokens.colors.navy));
 assert.ok(web.includes(tokens.colors.background));
 assert.match(web,/MI ESPAÑOL · TU ACADEMIA/);
 assert.match(web,/MiAdaptiveBridge/);
 assert.match(web,/StateStore\.loadProgress/);
 assert.match(web,/setLib\('originals'\)/);
 assert.doesNotMatch(web,/localStorage\.clear\(|\.removeItem\(/);
});

test('LEARN-02 preserves real-only Expo course map and Web R6 lesson route',()=>{
 const journey=fs.readFileSync(path.join(base,'mobile/journey.js'),'utf8');
 assert.match(journey,/const LEVELS=\['A1','A2','B1','B2'\]/);
 assert.match(journey,/status:items.length\?'available':'not-published'/);
 assert.match(expo,/journeyModel\.journey\(store\)/);
 assert.match(expo,/Мой учебный маршрут/);
 assert.match(expo,/lessonJourney\.nextLessonId/);
 assert.match(web,/data-r7-route-lesson/);
 assert.match(web,/LessonUI\.show\(b\.dataset\.r7RouteLesson\)/);
 assert.match(expo,/const KEY='mi-espanol-r7-native-preview-v1'/);
});

test('Expo LEARN-02 feedback uses authored model and clears stale evaluation on edits',()=>{
 assert.match(expo,/import feedbackModel from '\.\/feedback'/);
 assert.match(expo,/feedbackModel\.feedbackFor\(currentTask,feedback\)/);
 assert.match(expo,/taskFeedback\.description/);
 assert.match(expo,/taskFeedback\.showExpected/);
 assert.match(expo,/setAnswer\(x\);setFeedback\(null\)/);
});

test('Spanish accent keyboard clears stale feedback when editing a previously checked answer',()=>{
 assert.match(expo,/chip\(c,\(\)=>\{setAnswer\(v=>v\+c\);setFeedback\(null\);setAnswerIssue\(''\);\}\)/);
});

test('Expo audio evidence is invalidated and rechecked before recording a result',()=>{
 assert.match(expo,/learning\.reassessBeforeSave\(task,answer,\{heard,transcript,speechCompleted,priorFeedback:feedback\}\)/);
 assert.match(expo,/setSpeechCompleted\(false\);setFeedback\(null\);say\(currentTask\.text/);
 assert.match(expo,/setTranscript\(true\);setHeard\(false\);setFeedback\(null\)/);
 assert.match(expo,/onPress=\{\(\)=>\{setHeard\(true\);setFeedback\(null\);\}\}/);
 assert.match(expo,/speechSerial\.current\+\+;Speech\.stop\(\)\.catch\(\(\)=>\{\}\);/);
});

test('cold-start lessons and post-write readback are explicit without resetting saved data',()=>{
 assert.match(expo,/const resumed=learning\.read\(next\)\.active/);
 assert.match(expo,/if\(resumed\)\{setLessonId\(resumed\.lessonId\);setTab\('lessons'\);\}/);
 assert.match(expo,/await Storage\.setItem\(KEY,serialized\)/);
 assert.match(expo,/const stored=await Storage\.getItem\(KEY\)/);
 assert.match(expo,/JSON\.stringify\(JSON\.parse\(stored\)\)!==serialized/);
 assert.doesNotMatch(expo,/Storage\.removeItem\(KEY\)/);
});

test('voice inventory remains independently visible while TTS callbacks update playback status',()=>{
 assert.match(expo,/const \[voiceInventory,setVoiceInventory\]=useState/);
 assert.match(expo,/setVoiceInventory\('Испанских голосов на устройстве:/);
 assert.match(expo,/<Note>\{voiceInventory\}<\/Note><Note>\{speechStatus\}<\/Note>/);
});

test('Expo reading material uses four concise local library screens, not a giant original-page feed',()=>{
 assert.match(expo,/\['tables','Правила'\]/);
 assert.match(expo,/\['schemes','Мои схемы'\]/);
 assert.match(expo,/\['alphabet','Алфавит'\]/);
 assert.match(expo,/\['originals','Оригиналы'\]/);
 assert.match(expo,/libraryMode==='tables'/);
 assert.match(expo,/libraryMode==='schemes'/);
 assert.match(expo,/sourceAcademy\.schemes\.map/);
 assert.match(expo,/libraryMode==='originals'/);
 assert.match(expo,/originals\.GROUPS\.find/);
 assert.match(expo,/setSourceGroup\('notes'\)/);
});
test('Expo explicitly asks learner to correct a wrong answer or record the error',()=>{
 assert.match(expo,/Исправить ответ и проверить ещё раз/);
 assert.match(expo,/Пропустить и записать ошибку для повторения/);
 assert.match(expo,/Твой ответ: \{taskFeedback\.submitted\}/);
 assert.match(expo,/setFeedback\(null\)/);
});
test('Settings have a real entry point, separate stored rate and an honest future-feature label',()=>{
 assert.match(expo,/const PREF_KEY='mi-espanol-r7-interface-preferences-v1'/);
 assert.match(expo,/async function saveVoiceRate\(rate\)/);
 assert.match(expo,/rate:voiceRate/);
 assert.match(expo,/setSettingsOpen\(true\)/);
 assert.match(expo,/if\(tab==='progress'&&settingsOpen\)/);
 assert.match(expo,/пока не представлены как работающие переключатели/);
 assert.match(expo,/function BrandSignature\(\)/);
 assert.match(expo,/<BrandSignature\/>/);
 const config=require('../mobile/app.json');
 assert.equal(config.expo.name,'Mi Español');
});
