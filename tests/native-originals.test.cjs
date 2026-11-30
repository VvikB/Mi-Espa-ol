const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const vm=require('node:vm');
const ROOT=path.resolve(__dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(ROOT,'data/images.json'),'utf8'));
const source=fs.readFileSync(path.join(ROOT,'mobile/originals.js'),'utf8');
const viewer=fs.readFileSync(path.join(ROOT,'mobile/OriginalViewer.js'),'utf8');
const app=fs.readFileSync(path.join(ROOT,'mobile/App.js'),'utf8');

test('all 25 canonical originals are individually bundled in Expo with byte-for-byte matching hashes',()=>{
 assert.equal(manifest.length,25,'Expected 16 grammar + 7 notes + 2 vocabulary originals');
 const counts=manifest.reduce((a,p)=>(a[p.fields.group]=(a[p.fields.group]||0)+1,a),{});
 assert.deepEqual(counts,{grammar:16,words:2,notes:7});
 const requirePaths=[...source.matchAll(/['"]([^'"]+)['"]:require\(['"]([^'"]+)['"]\)/g)];
 assert.equal(requirePaths.length,25,'Exactly 25 static Expo source imports required');
 for(const entry of manifest){
  const id=String(entry.fields.id);
  const asset=path.join(ROOT,entry.file);
  assert.ok(fs.existsSync(asset),'Missing '+entry.file);
  const bytes=fs.readFileSync(asset);
  assert.equal(bytes.toString('ascii',0,4),'RIFF',entry.file);
  assert.equal(bytes.toString('ascii',8,12),'WEBP',entry.file);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),entry.sha256,entry.file);
  const mapped=requirePaths.filter(([_,key,src])=>key===id&&src==='../'+entry.file);
  assert.equal(mapped.length,1,'Missing/duplicate static reference: '+id);
 }
});

test('all original groups and numeric vocabulary references survive lesson mapping',()=>{
 const mocks={};
 const wrapped=new Function('require','module',source);
 const module={exports:{}};
 wrapped(request=>{mocks[request]=true;return request;},module);
 const lib=module.exports;
 assert.equal(lib.IDS.length,25);
 assert.deepEqual(lib.GROUPS.map(g=>[g.id,g.ids.length]),[['grammar',16],['notes',7],['words',2]]);
 assert.deepEqual(lib.referencesForLesson({originalMaterials:['GRAMMAR-02','NOTES-01',7529,7530,'INVALID']}),['GRAMMAR-02','NOTES-01','7529','7530']);
 assert.equal(lib.getOriginal(7529),'../assets/pages/7529.webp');
 assert.equal(lib.getOriginal('NOTES-07'),'../assets/pages/NOTES-07.webp');
 assert.equal(lib.getOriginal('unavailable'),null);
 assert.match(app,/originals\.GROUPS\.map/);
 assert.match(app,/originals\.referencesForLesson\(opened\)/);
});

test('viewer exposes intact-source caption, 6x zoom and resettable orientation controls',()=>{
 assert.match(viewer,/maximumZoomScale=\{6\}/);
 assert.match(viewer,/Math\.min\(6,/);
 assert.match(viewer,/setRotation\(x=>\(x\+90\)%360\)/);
 assert.match(viewer,/originals\.displayName\(id\)/);
 assert.match(viewer,/setScale\(1\);setRotation\(0\)/);
});

test('scanned image bytes remain separate from JSON and preserve six existing A1 lessons',()=>{
 const course=require('../mobile/content/course.json');
 assert.equal(course.lessons.length,6);
 assert.equal(course.sourceImages.includes('bundled separately'),true);
});
