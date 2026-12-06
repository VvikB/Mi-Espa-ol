const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');

test('native academy navigation exposes settings, alphabet and completed learning without changing five tabs',()=>{
 const app=read('mobile/App.js');
 assert.match(app,/const NAV=\[\['today','Сегодня'\],\['lessons','Уроки'\],\['words','Слова'\],\['grammar','Грамматика'\],\['progress','Прогресс'\]\]/);
 assert.match(app,/accessibilityLabel="Открыть настройки"/);
 assert.match(app,/if\(settingsOpen\)return/);
 assert.match(app,/chip\('Алфавит'/);
 assert.match(app,/chip\('Пройденные уроки'/);
});

test('native speech checks saved voice availability and falls back instead of repeatedly alerting',()=>{
 const app=read('mobile/App.js');
 assert.match(app,/Speech\.getAvailableVoicesAsync\(\)/);
 assert.match(app,/if\(!inventory\.some\(v=>v\.identifier===safeVoiceId\)\)/);
 assert.match(app,/voice:safeVoiceId\|\|undefined/);
 assert.match(app,/say\(text,callback,null,appAudioSession\)/);
 assert.match(app,/Используется автоматический испанский голос/);
});

test('all eight native memory maps are rendered from the original digital scheme records',()=>{
 const app=read('mobile/App.js'),map=read('mobile/scheme-memory-map.js');
 const data=JSON.parse(read('data/core.json'));
 assert.equal(data.schemes.length,8);
 assert.match(app,/SchemeMemoryMap scheme=\{sourceAcademy\.schemes\[schemeIndex\]\} index=\{schemeIndex\}/);
 assert.match(map,/scheme\.rows\|\|scheme\.forms/);
 assert.match(map,/scheme\.examples/);
 assert.match(map,/scheme\.rule/);
 assert.match(map,/не факсимиле|not a facsimile/i);
});

test('HTML academy includes the same source-driven memory map and direct navigation shortcuts',()=>{
 const schemes=read('src/schemes.js'),routes=read('src/routes.js'),shell=read('src/shell.html');
 assert.match(schemes,/function memoryMap\(s,i\)/);
 assert.match(schemes,/memoryMap\(s,i\)/);
 assert.match(routes,/Пройденные уроки и прогресс/);
 assert.match(routes,/Алфавит/);
 assert.match(shell,/\.memory-map/);
});

test('grammar section and table selectors use progressive disclosure without deleting table data',()=>{
 const app=read('mobile/App.js');
 assert.match(app,/grammarSectionsOpen/);
 assert.match(app,/grammarTablesOpen/);
 assert.match(app,/learning\.COURSE\.atlas\.map/);
 assert.match(app,/grammar\.tables\.map/);
 assert.match(app,/libraryIndex\.adjacent/);
 assert.match(app,/tableRecall\.items/);
});
test('native restore requires picker, integrity preflight, a verified safety copy and rollback',()=>{
 const app=read('mobile/App.js');
 assert.match(app,/DocumentPicker\.getDocumentAsync/);
 assert.match(app,/restorePreview\.previewRestore/);
 assert.match(app,/backup\.validateBackup\(envelope,sha256\)/);
 assert.match(app,/backup\.makeBackup\(latest,sha256\)/);
 assert.match(app,/const latest=JSON\.parse\(previous\)/);
 assert.match(app,/Прогресс изменился после открытия копии/);
 assert.match(app,/Mi_Espanol_before_restore_/);
 assert.match(app,/Storage\.setItem\(KEY,previous\)/);
 assert.match(app,/Восстановить из копии/);
});

