const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),os=require('os'),path=require('path');
const{Technician}=require('../lib/technician');
const staff={role:'technician',name:'Tech'};
function technician(file){const t=new Technician({file,language:'ru',ledPort:'auto'});t.gateway({staff});return t}
test('TNT technician settings persist and require staff',t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tnt-tech-')),file=path.join(dir,'settings.json');
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  const tech=technician(file);
  assert.equal(tech.snapshot().staff.name,'Tech');
  tech.command({type:'language',language:'en'});
  tech.command({type:'port',port:'COM7'});
  tech.command({type:'side-swap',value:true});
  const restored=new Technician({file});
  assert.deepEqual(restored.settings,{language:'en',ledPort:'COM7',sideSwap:true});
  const plain=new Technician();assert.throws(()=>plain.command({type:'ports'}),/STAFF_REQUIRED/);
  assert.throws(()=>tech.command({type:'port',port:'BAD'}),/INVALID_PORT/);
});
test('TNT side test follows the selected side and clears on close',()=>{
  const tech=technician();
  const seen=[];tech.on('side-test',side=>seen.push(side));
  tech.command({type:'side-test',side:'left'});tech.command({type:'side-test',side:'right'});tech.command({type:'side-test',side:null});
  assert.deepEqual(seen,['left','right',null]);
  tech.gateway({staff:null});assert.equal(tech.sideTest,null);
});
