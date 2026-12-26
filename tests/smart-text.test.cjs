const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8'),src=read('assets/js/smart-text.js'),simple=read('assets/js/editor-simple.js'),advanced=read('assets/js/editor-advanced.js');
const c=vm.createContext({});vm.runInContext(read('assets/js/text-styles.js')+'\n'+src+'\nthis.smartTextContrast377=smartTextContrast377;',c);
const ctx={font:'',save(){},restore(){},measureText(t){const s=Number(this.font.match(/([\d.]+)px/)[1]);return {width:t.length*s*.57,actualBoundingBoxAscent:s*.75,actualBoundingBoxDescent:s*.12,fontBoundingBoxAscent:s*.85,fontBoundingBoxDescent:s*.2}}};
const W=1280,H=720;
const layer=(extras={})=>({type:'text',id:'text1',name:'Title',visible:true,locked:false,text:'A GREAT STORY',subtitle:'',font:'system-ui',weight:700,fontStyle:'normal',template:'plain',fontSize:58,x:.5,y:.5,w:.5,h:.2,color:'#ffffff',fill:'#23344d',opacity:100,angle:0,...extras});
function pixels(fn,w=120,h=70){const data=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const value=fn(x,y,w,h),rgb=Array.isArray(value)?value:[value,value,value];data.set([...rgb,255],(y*w+x)*4)}return c.smartTextRaster377(data,w,h)}
test('contrast analysis selects dark text on white and preserves readable white on black',()=>{
 const l=layer(),dark=c.smartTextOptimize377(ctx,l,pixels(()=>0),W,H),light=c.smartTextOptimize377(ctx,l,pixels(()=>255),W,H);
 assert.equal(dark.color,'#ffffff');assert.equal(light.color,'#111827');assert.equal(dark.template,'plain');assert.equal(light.template,'plain');
 assert.equal(dark.x,l.x);assert.equal(dark.y,l.y);assert.equal(light.x,l.x);assert.equal(light.y,l.y);assert.equal(l.color,'#ffffff');
});
test('busy backgrounds get a high-contrast backing or an equally readable treatment',()=>{
 const l=layer(),r=pixels((x,y)=>(x+y)%2?0:255),result=c.smartTextOptimize377(ctx,l,r,W,H);
 assert.equal(result.template,'pill');
 assert.ok(c.smartTextContrast377(c.smartTextColor377(result.color),c.smartTextColor377(result.fill))>=4.5);
 assert.equal(result.text,l.text);assert.equal(result.id,l.id);
});
test('placement avoids foreground proposals and existing layer obstacles when room is available',()=>{
 const l=layer(),obstacle={x:.5,y:.5,w:.6,h:.43,weight:1.35},r=pixels(()=>30);
 const result=c.smartTextOptimize377(ctx,l,r,W,H,[obstacle]);
 assert.ok(c.smartTextOverlap377(c.smartTextBox377(result,W,H),obstacle)<.06);
 assert.ok(Math.hypot(result.x-l.x,result.y-l.y)>.15);
});
test('rotated multiline and rich text stay editable, preserve typography, fit inside image and leave input unmodified',()=>{
 const l=layer({text:'Big title\nsecond line',fontSize:290,angle:37,textRuns:[{start:0,end:3,font:'heavy',scale:1.4,color:'#ffdd00'},{start:10,end:18,scale:.48}],subtitle:'a detail',subtitleRuns:[{start:0,end:1,font:'italic'}]});
 const before=JSON.stringify(l),result=c.smartTextOptimize377(ctx,l,pixels(()=>255),W,H),b=c.smartTextBox377(result,W,H);
 assert.equal(JSON.stringify(l),before);assert.equal(result.text,l.text);assert.equal(result.subtitle,l.subtitle);assert.equal(result.angle,37);assert.equal(result.font,l.font);
 assert.equal(result.textRuns[0].scale,1.4);assert.equal(result.textRuns[0].font,'heavy');assert.equal(result.subtitleRuns[0].font,'italic');assert.ok(result.fontSize<l.fontSize);
 assert.ok(b.x-b.w/2>=-1e-8&&b.y-b.h/2>=-1e-8&&b.x+b.w/2<=1+1e-8&&b.y+b.h/2<=1+1e-8);
});
test('dominant color can produce a muted coordinating background without sacrificing contrast',()=>{
 const r=pixels(()=>[35,100,220]),l=layer(),out=c.smartTextColors377(l,{values:[0,1]},'pill',r.accent,true).layer;
 assert.ok(r.accent[2]>r.accent[0]);assert.notEqual(out.fill,l.fill);assert.ok(c.smartTextContrast377(c.smartTextColor377(out.fill),c.smartTextColor377(out.color))>=4.5);
});
test('rotation follows pointer in image pixels, preserves center and handles wrap, Shift snap and center crossing',()=>{
 const l=layer({angle:30}),start=[.5,.3],a=c.textPointerAngle377(l,start,W,H);
 assert.equal(a,-90);assert.equal(c.rotateTextGeometry377(l,a,[.7,.5],W,H),120);
 assert.equal(c.rotateTextGeometry377(l,a,[.5,.7],W,H),-150);
 const point=deg=>[.5+Math.cos(deg*Math.PI/180)*100/W,.5+Math.sin(deg*Math.PI/180)*100/H];
 assert.equal(c.rotateTextGeometry377(l,179,point(-179),W,H),32);
 assert.equal(c.rotateTextGeometry377(l,a,point(-66),W,H,true),60);
 assert.equal(c.rotateTextGeometry377(l,a,[.5,.5],W,H,false,75),75);assert.equal(l.angle,30);
});
test('Smart Text uses a single editable-layer operation and rotation participates in drag history',()=>{
 assert.match(simple,/advancedBegin\(\);Object.assign\(l,result\);applied=true;preview=null;advancedFinish\(\)/);
 assert.match(simple,/findSubjects\(data,input.width,input.height\)/);
 assert.match(simple,/cachedPhoto35\(\),input=scaled\(photo,256\)/);
 assert.match(simple,/handle==='rotate'\?'rotateLayer'/);assert.match(advanced,/d.type==='rotateLayer'.*rotateTextGeometry377/);
 assert.match(advanced,/if\(d.textInteraction&&!d.moved\).*advancedBegin\(\)/);
 assert.match(read('index.html'),/<input type="hidden" id="textSubtitle"\/>/);
 assert.doesNotMatch(read('index.html'),/<label for="textSubtitle">/);
 assert.doesNotMatch(advanced,/field\('Subtitle','subtitle'/);
});
test('Smart Text click preserves the photo and other layers, records exactly one undo and skips locked text',async()=>{
 const l=layer(),other=layer({id:'other',x:.8}),base={width:W,height:H},button={dataset:{},disabled:false,innerHTML:''},history=[];
 const data=new Uint8ClampedArray(32*18*4).fill(255);
 const sandbox=vm.createContext({console,requestAnimationFrame:cb=>cb(),setTimeout:cb=>cb(),E:{base,crop:false},advanced:{layers:[l,other]},smart:{active:false},smartCache:null,precisionCompare:false,advancedDrag:null,preview:null,
  $:id=>id==='smartText377'?button:{classList:{contains:()=>true}},activeLayer351:()=>l,finishText351(){},advancedFinish(){if(sandbox.pending){history.push(sandbox.pending);sandbox.pending=null}},advancedBegin(){sandbox.pending=JSON.stringify(l)},cachedPhoto35:()=>base,
  scaled:()=>({width:32,height:18,getContext:()=>({getImageData:()=>({data})})}),findSubjects:()=>[],canvas:{getContext:()=>ctx},
  refreshLayers35(){},renderOverlayOnly35(){},toast(){},syncTextControls373(){}});
 vm.runInContext(read('assets/js/text-styles.js')+'\n'+src+'\n'+simple.slice(simple.indexOf('async function applySmartText377'),simple.indexOf('// Undo/redo')),sandbox);
 const otherBefore=JSON.stringify(other),before=JSON.stringify(l);
 await button.onclick();assert.equal(l.color,'#111827');assert.equal(history.length,1);assert.equal(history[0],before);assert.equal(JSON.stringify(other),otherBefore);assert.equal(sandbox.E.base,base);assert.equal(button.dataset.busy,undefined);
 l.locked=true;await button.onclick();assert.equal(history.length,1);
});
