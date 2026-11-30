const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const alpha=require('../mobile/alphabet.js');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('each of 27 canonical alphabet letters has its own name audio and separate example audio',()=>{
 assert.equal(alpha.LETTERS.length,27);
 for(const entry of alpha.LETTERS){
  assert.ok(entry.name&&entry.example,entry.letter);
 }
 assert.match(app,/onPress=\{\(\)=>\{setAlphabetLetter\(l\.letter\);setAlphabetAnswer\(''\);setAlphabetResult\(null\);say\(l\.name\);\}\}/);
 assert.match(app,/say\(alphabet\.getLetter\(alphabetLetter\)\.example\)\}>🔊 Произнести слово-пример/);
 assert.doesNotMatch(app,/🔊 Название буквы \{alphabetLetter\}/);
 assert.match(app,/Нажми букву, чтобы услышать её испанское название/);
});
test('voice selection uses device Spanish voices with readable name and locale and allows automatic mode',()=>{
 assert.match(app,/Speech\.getAvailableVoicesAsync\(\)/);
 assert.match(app,/available\.filter\(v=>String\(v\.language\|\|'\'\)\.toLocaleLowerCase\(\)\.startsWith\('es'\)\)/);
 assert.match(app,/spanishVoices\.map\(v=>/);
 assert.match(app,/v\.name\} · \{v\.language/);
 assert.match(app,/chooseVoice\(null\)/);
 assert.match(app,/chooseVoice\(v\.identifier\)/);
 assert.match(app,/Прослушать выбранный голос/);
});
test('selected voice is retained independently of protected learning state and used by all shared speak routes',()=>{
 assert.match(app,/const PREF_KEY='mi-espanol-r7-interface-preferences-v1'/);
 assert.match(app,/JSON\.stringify\(\{voiceRate,voiceId:identifier\}\)/);
 assert.match(app,/setSelectedVoiceId\(identifier\)/);
 assert.match(app,/setSelectedVoiceId\(parsed\.voiceId\)/);
 assert.match(app,/voice:\(voiceId===undefined\?selectedVoiceId:voiceId\)\|\|undefined/);
 assert.match(app,/useApplicationAudioSession:appAudioSession/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
});
test('time window is explicit rather than implying seven-day and twenty-eight-day totals are identical',()=>{
 assert.match(app,/Последние 7 дней/);
 assert.match(app,/охватывают 28 дней/);
});
