const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs/assets/js',f),'utf8');
const smartSrc=read('smartcrop.js');const nodes={cropApply:{disabled:true},smartObject:{value:''}};const smart={active:true,busy:false,index:0,objects:[{x:0,y:0,w:30,h:20},{x:50,y:50,w:20,h:25}]};const E={crop:false,cropBox:null,drag:null};const c=vm.createContext({smart,E,$:id=>nodes[id],currentSmartBounds:()=>smart.objects[smart.index],clearSmartAdjustment(){},renderEditor(){},endCropGrip(){return false}});
vm.runInContext(smartSrc.slice(smartSrc.indexOf('function syncCropApplyState3610'),smartSrc.indexOf('function beginCropGrip')),c);
vm.runInContext(smartSrc.slice(smartSrc.indexOf('function selectSmart('),smartSrc.indexOf('function smartCanvasClick')),c);
const up=read('editor.js').match(/addEventListener\('pointerup',ev=>\{([^\n]+)\}\);/)[1];
vm.runInContext('selectSmart(1)',c);assert.equal(nodes.cropApply.disabled,false);vm.runInContext('(function(ev){'+up+'})({})',c);assert.equal(nodes.cropApply.disabled,false);
vm.runInContext('selectSmart(0)',c);assert.equal(nodes.cropApply.disabled,false);smart.busy=true;vm.runInContext('syncCropApplyState3610()',c);assert.equal(nodes.cropApply.disabled,true);smart.busy=false;smart.active=false;E.crop=true;E.cropBox={w:10,h:10};vm.runInContext('syncCropApplyState3610()',c);assert.equal(nodes.cropApply.disabled,false);E.cropBox=null;vm.runInContext('syncCropApplyState3610()',c);assert.equal(nodes.cropApply.disabled,true);
console.log('Smart subject switching, pointer release, busy state and manual selection validation passed.');
