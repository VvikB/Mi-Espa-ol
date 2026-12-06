const test=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto');
const bridge=require('../src/adaptive/bridge.js');
const learning=require('../mobile/learning.js');
const backup=require('../mobile/backup.js');
const restore=require('../mobile/restore-preview.js');
const sha256=async value=>crypto.createHash('sha256').update(value,'utf8').digest('hex');
const profile=()=>({
  unrelatedPreference:{theme:'dark',fontScale:'large'},
  miAdaptive7:{schema:1,events:[],availableMinutes:15,createdAt:1},
  miMobileCourse7:learning.fresh()
});

test('native backup round-trips both progress namespaces and preserves unrelated profile data',async()=>{
 const source=profile();
 source.miAdaptive7.availableMinutes=35;
 source.miMobileCourse7.completedLessons['a1-01']=true;
 const envelope=await backup.makeBackup(source,sha256);
 const decoded=await backup.validateBackup(envelope,sha256);
 assert.deepEqual(decoded,source);
 assert.deepEqual(decoded.unrelatedPreference,source.unrelatedPreference);
});

test('native backup rejects tampering and unsupported envelope versions',async()=>{
 const envelope=await backup.makeBackup(profile(),sha256);
 const tampered={...envelope,payload:{...envelope.payload,miAdaptive7:{...envelope.payload.miAdaptive7,availableMinutes:99}}};
 await assert.rejects(()=>backup.validateBackup(tampered,sha256),/контрольная сумма/i);
 await assert.rejects(()=>backup.validateBackup({...envelope,schema:99},sha256),/резервная копия/i);
});

test('restore preview reports namespace conflicts and performs no writes',async()=>{
 const current=profile();
 const incoming=profile();
 incoming.miAdaptive7.availableMinutes=60;
 incoming.miMobileCourse7.completedLessons['a1-02']=true;
 const envelope=await backup.makeBackup(incoming,sha256);
 const before=JSON.stringify(current);
 const preview=await restore.previewRestore(current,envelope,sha256);
 assert.equal(preview.kind,'native-r7-restore-preview');
 assert.equal(preview.safeToAutoApply,false);
 assert.equal(preview.writesPerformed,0);
 assert.deepEqual(preview.conflicts,['miMobileCourse7','miAdaptive7']);
 assert.equal(JSON.stringify(current),before);
});

test('restore preview rejects invalid progress without modifying the current profile',async()=>{
 const current=profile();
 const invalid=profile();
 invalid.miAdaptive7.availableMinutes=999;
 const envelope=await backup.makeBackup(profile(),sha256);
 const corrupted={...envelope,payload:invalid};
 // Re-sign a structurally invalid payload to prove schema validation is independent of checksum validation.
 const {checksum,...body}=corrupted;
 const signed={...body,checksum:'sha256:'+await sha256(JSON.stringify(body))};
 const before=JSON.stringify(current);
 await assert.rejects(()=>restore.previewRestore(current,signed,sha256));
 assert.equal(JSON.stringify(current),before);
});
