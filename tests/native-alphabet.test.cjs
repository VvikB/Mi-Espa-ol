const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const alphabet=require('../mobile/alphabet.js');
const app=fs.readFileSync(path.resolve(__dirname,'../mobile/App.js'),'utf8');

test('modern Spanish alphabet has 27 unique ordered letters including Ñ',()=>{
 assert.equal(alphabet.LETTERS.length,27);
 assert.equal(new Set(alphabet.LETTERS.map(l=>l.letter)).size,27);
 assert.deepEqual(alphabet.LETTERS.map(l=>l.letter).join(''),'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ');
 assert.equal(alphabet.getLetter('ñ').name,'eñe');
 assert.equal(alphabet.getLetter('h').name,'hache');
 assert.equal(alphabet.getLetter('ch'),null);
 assert.equal(alphabet.getLetter('ll'),null);
});

test('alphabet examples and notes have no empty teaching fields',()=>{
 for(const entry of alphabet.LETTERS){
  assert.ok(entry.name&&entry.example&&entry.ru,entry.letter);
  assert.match(entry.example,/\p{L}/u,entry.letter);
 }
 assert.ok(alphabet.NOTES.length>=5);
 assert.ok(alphabet.NOTES.some(n=>n.text.includes('ch')&&n.text.includes('ll')));
 assert.ok(alphabet.NOTES.some(n=>n.text.includes('ñ')));
});

test('recall requires exact letter names and does not write grade/progress',()=>{
 assert.equal(alphabet.checkName('Ñ',' eñe '),true);
 assert.equal(alphabet.checkName('Ñ','ene'),false);
 assert.equal(alphabet.checkName('H','hache'),true);
 assert.equal(alphabet.checkName('H',''),false);
 assert.equal(alphabet.quizOptions('Ñ').length,3);
 assert.throws(()=>alphabet.quizOptions('CH'));
});

test('native alphabet view is reachable within existing Grammar tab',()=>{
 assert.match(app,/import alphabet from '\.\/alphabet'/);
 assert.match(app,/alphabet\.LETTERS\.map/);
 assert.match(app,/say\(l\.name\)/);
 assert.match(app,/setAlphabetLetter\(l\.letter\)/);
 assert.match(app,/alphabet\.checkName\(alphabetLetter,entered\)/);
 assert.match(app,/alphabet\.NOTES\.map/);
 assert.match(app,/say\(alphabet\.getLetter\(alphabetLetter\)\.example\)/);
 assert.match(app,/const KEY='mi-espanol-r7-native-preview-v1'/);
 assert.match(app,/\['grammar','Грамматика'\]/);
});

test('alphabet result is explicit and resets on editing instead of exposing stale grading',()=>{
 assert.match(app,/const \[alphabetResult,setAlphabetResult\]=useState\(null\)/);
 assert.match(app,/setAlphabetAnswer\(v\);setAlphabetResult\(null\)/);
 assert.match(app,/setAlphabetResult\(\{letter:alphabetLetter,entered,ok:alphabet\.checkName\(alphabetLetter,entered\)\}\)/);
 assert.match(app,/alphabetResult\.ok\?'✓ Правильно':'✕ Пока неверно'/);
 assert.match(app,/Твой ответ: \{alphabetResult\.entered\}/);
 assert.doesNotMatch(app,/alphabetReveal/);
});
test('native Spanish voice diagnostics compare default and installed voice paths',()=>{
 assert.match(app,/async function testVoice\(useSpecific=false,appAudioSession=false\)/);
 assert.match(app,/const chosen=useSpecific\?\(spanish\.find\(v=>v\.identifier===selectedVoiceId\)\?\.identifier\|\|preferred\?\.identifier\):null/);
 assert.match(app,/voice:\(voiceId===undefined\?selectedVoiceId:voiceId\)\|\|undefined/);
 assert.match(app,/testVoice\(true\)/);
 assert.match(app,/testVoice\(false\)/);
 assert.match(app,/Сообщение «завершено» не доказывает/);
});
