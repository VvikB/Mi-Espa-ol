const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('all Spanish voice buttons share dedicated iOS speech session by default',()=>{
 assert.match(app,/async function say\(text,callback,voiceId=undefined,appAudioSession=false\)/);
 assert.match(app,/Speech\.speak\(text,\{language:'es-ES',rate:voiceRate,voice:\(voiceId===undefined\?selectedVoiceId:voiceId\)\|\|undefined,volume:1,useApplicationAudioSession:appAudioSession,/);
 assert.match(app,/await Speech\.stop\(\)/);
 assert.match(app,/if\(token!==speechSerial\.current\)return/);
});
test('diagnostic compares auto, explicit voice and alternate iOS audio session',()=>{
 assert.match(app,/async function testVoice\(useSpecific=false,appAudioSession=false\)/);
 assert.match(app,/const chosen=useSpecific\?\(spanish\.find\(v=>v\.identifier===selectedVoiceId\)\?\.identifier\|\|preferred\?\.identifier\):null/);
 assert.match(app,/await say\('Hola\. Buenos días\. Estoy aprendiendo español\.',null,chosen\|\|null,appAudioSession\)/);
 assert.match(app,/testVoice\(true,true\)/);
 assert.match(app,/системная сессия речи/);
 assert.match(app,/сессия приложения/);
});
test('audible listening still requires learner confirmation; written fallback is not listening',()=>{
 assert.match(app,/Да, я услышал\(а\) запись/);
 assert.match(app,/Нет звука\? Открыть текст вместо аудио/);
 assert.match(app,/Результат учитывается как чтение, а не аудирование/);
 assert.match(app,/heard&&speechCompleted/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
