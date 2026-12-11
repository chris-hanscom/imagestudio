const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs/assets/js',f),'utf8');
const ui=read('imagestudio-ui.js');const src=ui.slice(ui.indexOf('let lastCropMode369'),ui.indexOf("$('resizeW').oninput"));
const nodes=new Map();function $(id){if(!nodes.has(id))nodes.set(id,{style:{},attrs:{},value:id==='cropRatio'?'free':'',disabled:true,setAttribute(k,v){this.attrs[k]=v},addEventListener(k,fn){this[k]=fn}});return nodes.get(id)}
const E={base:{},crop:false,cropBox:null,drag:null};const smart={active:false,busy:false};let detects=0,renders=0;const context=vm.createContext({$,E,smart,tool:'crop',resetSmartCrop(){E.crop=false;E.cropBox=null;E.drag=null;smart.active=false;smart.busy=false;$('cropStart').setAttribute('aria-pressed','false');$('smartCropMode').setAttribute('aria-pressed','false');$('cropApply').disabled=true},setSmartMode(){smart.active=true;$('smartCropMode').setAttribute('aria-pressed','true')},smartUI(){},detectSmart(){detects++;E.crop=false;smart.active=true},renderEditor(){renders++}});
vm.runInContext(src,context);const resume=()=>vm.runInContext('resumeCrop369()',context);
resume();assert.equal(E.crop,true);assert.equal($('cropRatio').value,'free');assert.equal($('cropStart').attrs['aria-pressed'],'true');
$('cropRatio').value='1';E.cropBox={x:2,y:2,w:10,h:10};$('cropRatio').change();assert.equal(E.cropBox,null);resume();assert.equal($('cropRatio').value,'1');assert.equal(E.crop,true);
E.cropBox={x:2,y:2,w:10,h:10};$('cropCancel').onclick();assert.equal(E.cropBox,null);assert.equal(E.crop,true);assert.equal($('cropRatio').value,'1');
vm.runInContext("lastCropMode369='smart';resumeCrop369()",context);assert.equal(detects,1);assert.equal(smart.active,true);$('cropCancel').onclick();assert.equal(detects,1);assert.equal(smart.active,true);assert.equal($('smartCropMode').attrs['aria-pressed'],'true');
resume();assert.equal(detects,2);$('cropStart').onclick();assert.equal(E.crop,true);assert.equal($('cropRatio').value,'1');
context.tool='adjust';E.crop=false;resume();assert.equal(E.crop,false);
assert.match(read('editor-advanced.js'),/function advancedRestore\(s\).*if\(tool==='crop'\)resumeCrop369\(\)/);
assert.match(read('editor-workspace.js'),/if\(enteringCrop\)\{resumeCrop369\(\)\}/);
const html=fs.readFileSync(path.join(__dirname,'../docs/index.html'),'utf8');const panel=html.slice(html.indexOf('id="tool-crop"'),html.indexOf('id="tool-transform"'));assert(!panel.includes('id="cropApply"'));assert(!panel.includes('id="cropCancel"'));
console.log('Crop workflow: default mode, remembered ratio, cancellation, Smart mode, restore hook and sidebar cleanup passed.');
