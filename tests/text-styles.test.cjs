const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8');
const source=read('assets/js/text-styles.js'),advancedSource=read('assets/js/editor-advanced.js'),simple=read('assets/js/editor-simple.js');
function fakeCanvas(){
 const calls=[],ctx={calls,font:'',save(){calls.push(['save'])},restore(){calls.push(['restore'])},measureText(t){return {width:String(t).length*(parseFloat(this.font.match(/(\d+(?:\.\d+)?)px/)?.[1])||20)*.61}}};
 for(const method of ['scale','translate','rotate','beginPath','roundRect','rect','moveTo','lineTo','quadraticCurveTo','closePath','fill','stroke','fillText','strokeText','drawImage'])ctx[method]=(...args)=>calls.push([method,...args,ctx.fillStyle,ctx.strokeStyle]);
 return {width:1280,height:720,getContext:()=>ctx,ctx};
}
function engine(){
 const c=vm.createContext({document:{createElement:()=>fakeCanvas()}});
 vm.runInContext(source+'\nthis.presets=TEXT_STYLES373;this.fonts=TEXT_FONTS373;this.effects=TEXT_EFFECTS373;',c);
 vm.runInContext('const clamp35=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));'+advancedSource.slice(advancedSource.indexOf('function paintLayer35'),advancedSource.indexOf('const layerImageCache35')),c);
 return c;
}
const layer=(c,p,extras={})=>({id:'original',type:'text',visible:true,x:.5,y:.5,w:.9,h:.65,opacity:100,template:p.id,text:'Two lines\nSecond',subtitle:'Subtitle',fontSize:72,color:p.color,fill:p.fill,...c.fonts[p.font],...extras});
test('all 17 unique presets use a known font and render through the layer painter',()=>{
 const c=engine();assert.equal(c.presets.length,17);assert.equal(new Set(c.presets.map(p=>p.id)).size,17);assert.equal(c.effects.size,10);
 for(const p of c.presets){assert.ok(c.fonts[p.font]);const cv=fakeCanvas(),l=layer(c,p),before=JSON.stringify(l);c.paintLayer35(cv.ctx,cv,l);assert.equal(JSON.stringify(l),before);const calls=cv.ctx.calls;assert.ok(calls.some(x=>['fillText','strokeText'].includes(x[0])),p.id);assert.equal(calls.filter(x=>x[0]==='save').length,calls.filter(x=>x[0]==='restore').length,p.id)}
});
test('new effects include multiline and subtitle in their bounds and fit uniformly',()=>{
 const c=engine();
 for(const p of c.presets.filter(p=>c.effects.has(p.id))){
  const cv=fakeCanvas(),l=layer(c,p,{w:.1,h:.05}),m=c.textLayout373(cv.ctx,l);
  assert.ok(m.width>m.subWidth&&m.height>m.size*2);
  c.paintLayer35(cv.ctx,cv,l);
  const scale=cv.ctx.calls.find(x=>x[0]==='scale');assert.ok(scale[1]>0&&scale[1]<1);assert.equal(scale[1],scale[2]);
  assert.ok(cv.ctx.calls.some(x=>['fillText','strokeText'].includes(x[0])&&x[1]==='Subtitle'));
 }
});
test('outline, caption, depth and hollow styles use distinct drawing operations',()=>{
 const c=engine();
 const calls=id=>{const cv=fakeCanvas();c.paintLayer35(cv.ctx,cv,layer(c,c.presets.find(x=>x.id===id),{subtitle:'',text:'Title'}));return cv.ctx.calls};
 assert.ok(calls('outline').some(x=>x[0]==='strokeText'));
 assert.ok(calls('caption').some(x=>x[0]==='roundRect'));
 assert.ok(calls('retro').filter(x=>x[0]==='fillText').length>3);
 assert.ok(!calls('hollow').some(x=>x[0]==='fillText'));
 assert.ok(calls('sticker').filter(x=>x[0]==='strokeText').length>=2);
});
test('gallery uses exact layer painter and preset changes update an existing layer without adding one',()=>{
 const c=engine(),html=read('index.html');
 assert.ok(html.indexOf('assets/js/text-styles.js')<html.indexOf('assets/js/editor-advanced.js'));
 const controls=Object.fromEntries(['textTemplate','overlayText','overlayStyle','overlayColor','textAccent373','textOpacity','textSubtitle','overlaySize','textOpacityLabel','textAccentRow373','textStyles373'].map(id=>[id,{value:'',children:[],classList:{toggle(){}}}]));
 const p=c.presets.find(x=>x.id==='outline'),l=layer(c,p);
 Object.assign(c,{controls,E:{base:{}},canvas:fakeCanvas(),advanced:{layers:[l]},selectedLayer:l.id,preview:null,tool:'text',history:[],renderOverlayOnly35(){},advancedBegin(){c.history.push(JSON.stringify(l))},advancedFinish(){},finishText351(){},$:id=>controls[id]});
 vm.runInContext(simple.slice(simple.indexOf('function activeLayer351'),simple.indexOf('function buildTextStyles373')),c);
 c.syncText351(l);assert.equal(controls.textTemplate.value,'outline');c.chooseTextStyle373('punch');assert.equal(l.template,'punch');assert.equal(l.color,'#ffe144');assert.equal(l.text,'Two lines\nSecond');assert.equal(l.id,'original');assert.equal(c.advanced.layers.length,1);
 controls.textAccent373.value='#123456';c.applyTextControls373('textAccent373');assert.equal(l.fill,'#123456');
 controls.overlayColor.value='#abcdef';c.applyTextControls373('overlayColor');assert.equal(l.color,'#abcdef');assert.equal(l.template,'punch');
 l.locked=true;c.chooseTextStyle373('neon');assert.equal(l.template,'punch');l.locked=false;
 const restored=JSON.parse(c.history[0]);c.advanced.layers=[restored];c.syncText351(restored);assert.equal(controls.textTemplate.value,'outline');assert.equal(controls.overlayColor.value,p.color);
 assert.match(simple,/paintLayer35\(c.getContext\('2d'\),c,sample\)/);
 assert.match(simple,/refreshTextLayers373\(\);if\(tool==='text'\|\|tool==='selection'\)syncText351/);
 assert.match(read('assets/js/actions362.js'),/paintLayer35\(ctx,c,l\)/);
});
test('pill has compact rounded corners and an editable fill color',()=>{
 const c=engine(),cv=fakeCanvas(),p=c.presets.find(x=>x.id==='pill'),l=layer(c,p,{text:'NEW',subtitle:'',fill:'#123456'});
 c.paintLayer35(cv.ctx,cv,l);
 const r=cv.ctx.calls.find(x=>x[0]==='roundRect');
 assert.ok(r);assert.ok(r[5]>0&&r[5]<r[4]/2);assert.equal(r[5],l.fontSize*.32);assert.ok(r[3]>r[4]);assert.equal(r[6],'#123456');
});
test('title and subtitle use tight glyph-relative spacing and editor layout shares those baselines',()=>{
 const c=engine(),cv=fakeCanvas(),p=c.presets.find(x=>x.id==='title'),l=layer(c,p,{text:'TITLE',subtitle:'Subtitle'});
 // Fixed font metrics: 70% ascent, 18% descent, and a stable line box.
 cv.ctx.measureText=function(t){const size=Number(this.font.match(/([\d.]+)px/)[1]);return {width:t.length*size*.6,actualBoundingBoxAscent:size*.7,actualBoundingBoxDescent:size*.18,fontBoundingBoxAscent:size*.8,fontBoundingBoxDescent:size*.2}};
 const m=c.textLayout373(cv.ctx,l),gap=m.subtitleY-m.start-m.size*.18-m.subSize*.7;
 assert.ok(Math.abs(gap-m.subSize*.16)<.001);
 const main=c.textInputGeometry374(cv.ctx,l,l.w*cv.width,l.h*cv.height),sub=c.textInputGeometry374(cv.ctx,l,l.w*cv.width,l.h*cv.height,'subtitle');
 const baseline=g=>g.top+(g.step-g.size)/2+g.size*.8;
 assert.ok(Math.abs(baseline(main)-m.start)<.001);assert.ok(Math.abs(baseline(sub)-m.subtitleY)<.001);assert.equal(main.scale,sub.scale);
 c.paintLayer35(cv.ctx,cv,l);const calls=cv.ctx.calls.filter(x=>x[0]==='fillText');assert.equal(calls.length,2);assert.equal(calls[0][3],m.start);assert.equal(calls[1][3],m.subtitleY);
});
test('text handle hit testing prioritizes selected handles; locked and hidden layers behave correctly',()=>{
 const c=engine(),w=1000,h=600,base={id:'a',type:'text',visible:true,x:.5,y:.5,w:.4,h:.2},over={...base,id:'b',x:.7,y:.6};
 const local=(l,n)=>[(n[0]-l.x)*w,(n[1]-l.y)*h],handle=(l,n)=>l&&!l.locked&&Math.abs(n[0]-.7)<.001&&Math.abs(n[1]-.6)<.001?'se':'';
 let hit=c.textHit374([base,over],'a',[.7,.6],local,handle,w,h);assert.equal(hit.layer.id,'a');assert.equal(hit.handle,'se');
 hit=c.textHit374([base,over],'a',[.65,.56],local,handle,w,h);assert.equal(hit.layer.id,'b');assert.equal(hit.handle,'');
 hit=c.textHit374([base,{...over,locked:true}],'a',[.65,.56],local,handle,w,h);assert.equal(hit.layer.locked,true);
 hit=c.textHit374([base,{...over,visible:false}],'a',[.65,.56],local,handle,w,h);assert.equal(hit.layer.id,'a');
 assert.equal(c.textHit374([base],'a',[.05,.05],local,handle,w,h).layer,undefined);
});
test('text resize preserves proportions, fixed opposite handle and rotation',()=>{
 const c=engine(),w=1000,h=800,origin={x:.5,y:.5,w:.3,h:.1,fontSize:64,angle:0};
 for(const angle of [0,30,90,135]){
  const o={...origin,angle},a=angle*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
  const point=(x,y)=>[o.x+(x*co-y*si)/w,o.y+(x*si+y*co)/h];
  for(const [handle,sx,sy] of [['se',1,1],['w',-1,0],['n',0,-1],['ne',1,-1]]){
   const vx=sx*o.w*w,vy=sy*o.h*h,anchor=point(-vx/2,-vy/2),target=point(vx*1.5,vy*1.5);
   const result=c.resizeTextGeometry374(o,handle,target,w,h);
   assert.ok(Math.abs(result.fontSize-128)<.001);assert.ok(Math.abs(result.w-2*o.w)<.001);assert.ok(Math.abs(result.h-2*o.h)<.001);
   const ax=result.x+(-vx*co+vy*si)/w,ay=result.y+(-vx*si-vy*co)/h;
   assert.ok(Math.abs(ax-anchor[0])<.001);assert.ok(Math.abs(ay-anchor[1])<.001);
  }
 }
 assert.equal(c.textHandleCursor374('e',90),'ns-resize');assert.equal(c.textHandleCursor374('nw',90),'nesw-resize');assert.equal(c.textHandleCursor374('se',0),'nwse-resize');
});
test('text tool distinguishes selection, handles, blank placement, and native editing; pan is not intercepted',()=>{
 const c=engine(),canvas={width:1000,height:600,style:{},setPointerCapture(){}},l={id:'one',type:'text',visible:true,x:.5,y:.5,w:.4,h:.2},controls={overlayText:{value:'Title'},textSubtitle:{value:'Subtitle'}};
 let callback,hit={},edits=0;
 Object.assign(c,{canvas,stage:{addEventListener(type,fn){if(type==='pointerdown')callback=fn}},tool:'text',E:{base:{}},smart:{active:false},panActive3611:()=>false,
 advanced:{layers:[l]},selectedLayer:l.id,advancedDrag:null,preview:null,overlayPos:null,$:id=>controls[id],activeLayer351:()=>c.advanced.layers.find(x=>x.id===c.selectedLayer),
 finishText351(){},textPoint374:()=>[.5,.5],hitText374:()=>hit,refreshLayers35(){},renderOverlayOnly35(){},advancedFinish(){},requestPrecision(){},
 precisionOverlayPosition:()=>[.2,.3],canvasCoords:()=>({x:200,y:180}),textLayer35:()=>({id:'new',type:'text'}),sizeText351(){},editText351(){edits++}});
 const start=simple.indexOf('function startTextDrag375');
 vm.runInContext(simple.slice(start,simple.indexOf('// Hover and drag',start)),c);
 const e={target:canvas,button:0,clientX:100,clientY:100,pointerId:1,stopPropagation(){},preventDefault(){}};
 hit={layer:l,handle:'se'};callback(e);assert.equal(c.advancedDrag.type,'resizeLayer');assert.equal(edits,0);
 hit={layer:l,handle:''};callback(e);assert.equal(c.advancedDrag.type,'layer');assert.equal(edits,0);
 hit={layer:{...l,locked:true},handle:''};c.advancedDrag=null;callback(e);assert.equal(c.advancedDrag,null);assert.equal(edits,0);
 hit={};callback(e);assert.equal(c.selectedLayer,'');assert.equal(edits,0);
 callback(e);assert.equal(edits,1);
 c.panActive3611=()=>true;callback(e);assert.equal(edits,1);
 assert.match(simple,/precisionViewport\.append\(surface\)/);assert.match(simple,/text-inplace374/);assert.match(simple,/textFlyout374/);
});
test('in-place edits commit once, Escape restores original, and an empty new layer is removed',()=>{
 const c=engine(),l={id:'one',type:'text',visible:true,text:'Before',subtitle:'',fontSize:64},old={...l};
 let commits=0,removed=0;
 Object.assign(c,{advanced:{layers:[l]},selectedLayer:l.id,pendingHistory:{before:true},inlineText351:null,advancedFinish(){commits++;c.pendingHistory=null},refreshLayers35(){},renderOverlayOnly35(){}});
 vm.runInContext(simple.slice(simple.indexOf('function finishText351'),simple.indexOf('function editText351')),c);
 const start=(layer,isNew=false)=>{c.pendingHistory={before:true};c.inlineText351={input:{remove(){removed++}},layer,isNew,old:{...layer},previousSelection:''}};
 start(l);l.text='After';c.finishText351();assert.equal(commits,1);assert.equal(l.text,'After');
 start(l);l.text='Cancelled';l.fontSize=90;c.finishText351(true);assert.equal(l.text,'After');assert.equal(l.fontSize,64);assert.equal(commits,1);
 start(l);c.finishText351();assert.equal(commits,1);
 const blank={...old,id:'empty',text:''};c.advanced.layers.push(blank);start(blank,true);c.finishText351();assert.equal(c.advanced.layers.length,1);assert.equal(commits,1);assert.equal(removed,4);
});
test('character formatting changes only the selected interval, merges equivalent ranges, and resets cleanly',()=>{
 const c=engine(),l={text:'First big word',subtitle:'Second line',fontSize:40,color:'#ffffff',font:'system-ui',weight:700};
 c.setTextRange375(l,'text',6,9,{scale:2,color:'#ffcc00'});c.setTextRange375(l,'text',7,8,{font:'italic'});
 const runs=JSON.parse(JSON.stringify(l.textRuns));assert.deepEqual(runs,[{start:6,end:7,scale:2,color:'#ffcc00'},{start:7,end:8,scale:2,color:'#ffcc00',font:'italic'},{start:8,end:9,scale:2,color:'#ffcc00'}]);
 c.setTextRange375(l,'text',7,8,{font:undefined});assert.deepEqual(JSON.parse(JSON.stringify(l.textRuns)),[{start:6,end:9,scale:2,color:'#ffcc00'}]);
 c.setTextRange375(l,'subtitle',0,6,{color:'#123456'});assert.equal(l.subtitleRuns[0].end,6);assert.equal(l.textRuns[0].start,6);
 const parts=c.textSegments375(l.textRuns,l.text.length);assert.equal(parts.length,3);assert.equal(parts[0].scale,undefined);assert.equal(parts[2].color,undefined);
 c.setTextRange375(l,'text',6,9,{scale:undefined,color:undefined,font:undefined});assert.equal(l.textRuns,undefined);assert.equal(l.subtitleRuns[0].color,'#123456');
});
test('format ranges survive insertions, replacements, repeated-character deletions and JSON round trips',()=>{
 const c=engine(),l={text:'a BIG end',fontSize:40,textRuns:[{start:2,end:5,scale:2,color:'#ffee00'}]};
 c.updateTextRuns375(l,'text','!a BIG end',{start:0,end:0});assert.equal(l.textRuns[0].start,3);assert.equal(l.textRuns[0].end,6);
 c.updateTextRuns375(l,'text','!a HUGE end',{start:3,end:6});assert.equal(l.textRuns[0].start,3);assert.equal(l.textRuns[0].end,7);
 c.updateTextRuns375(l,'text','!a HU\nGE end',{start:5,end:5});assert.equal(l.textRuns[0].end,8);
 const restored=JSON.parse(JSON.stringify(l));assert.equal(restored.textRuns[0].scale,2);assert.equal(restored.text,'!a HU\nGE end');
 const repeated={text:'aaaa',textRuns:[{start:2,end:3,color:'#112233'}]};
 c.updateTextRuns375(repeated,'text','aaa',{start:2,end:2,type:'deleteContentForward'});assert.equal(repeated.textRuns,undefined);
});
test('mixed-size glyphs share a baseline and only formatted runs receive their color, font and size',()=>{
 const c=engine(),cv=fakeCanvas(),l=layer(c,c.presets.find(p=>p.id==='plain'),{text:'A BIG word',subtitle:'',fontSize:48,textRuns:[{start:2,end:5,scale:2,color:'#ffe144',font:'heavy'}]});
 const m=c.textLayout373(cv.ctx,l),row=m.rows[0];assert.equal(row.segments.length,3);assert.equal(row.segments[0].style.size,48);assert.equal(row.segments[1].style.size,96);assert.equal(row.segments[2].style.size,48);
 c.paintLayer35(cv.ctx,cv,l);const calls=cv.ctx.calls.filter(x=>x[0]==='fillText');assert.deepEqual(calls.map(x=>x[1]),['A ','BIG',' word']);assert.equal(calls[0][3],calls[1][3]);assert.equal(calls[1][3],calls[2][3]);assert.equal(calls[1][4],'#ffe144');assert.equal(calls[0][4],'#ffffff');assert.equal(calls[2][4],'#ffffff');
 const resized=c.resizeTextGeometry374(l,'se',[l.x+l.w*1.5,l.y+l.h*1.5],cv.width,cv.height);const scaled=c.textLayout373(cv.ctx,{...l,...resized});
 assert.ok(Math.abs(scaled.rows[0].segments[1].style.size/scaled.rows[0].segments[0].style.size-2)<.001);
 // The native layer painter handles an exact serialized copy, the same path used by Actions.
 const other=fakeCanvas();c.paintLayer35(other.ctx,other,JSON.parse(JSON.stringify(l)));assert.deepEqual(other.ctx.calls,cv.ctx.calls);
});
test('connected multiline pills use one rounded contour, with no gaps across row widths',()=>{
 const c=engine(),cv=fakeCanvas(),l=layer(c,c.presets.find(p=>p.id==='pill'),{text:'FIRST LINE\nsmall\nTHIRD LINE',subtitle:'',fontSize:48,textRuns:[{start:17,end:27,scale:1.3}]});
 const m=c.textLayout373(cv.ctx,l),rows=c.pillRows375(m);assert.equal(rows.length,3);assert.equal(rows[0].bottom,rows[1].top);assert.equal(rows[1].bottom,rows[2].top);assert.ok(rows[0].width>rows[1].width);
 c.paintLayer35(cv.ctx,cv,l);assert.equal(cv.ctx.calls.filter(x=>x[0]==='fill').length,1);assert.ok(cv.ctx.calls.some(x=>x[0]==='quadraticCurveTo'));assert.ok(cv.ctx.calls.every(x=>x.slice(1).filter(y=>typeof y==='number').every(Number.isFinite)));
});
test('caret hit testing follows mixed-size advances and grapheme boundaries',()=>{
 const c=engine(),cv=fakeCanvas(),l={text:'A BIG word\nHi 👋',fontSize:40,textRuns:[{start:2,end:5,scale:2}]},m=c.textLayout373(cv.ctx,l),row=m.rows[0];
 for(const i of [0,1,2,3,4,5,6,10]){const x=c.textCaretX375(cv.ctx,row,i);assert.equal(c.textIndexAt375(cv.ctx,m.rows,x,(row.top+row.bottom)/2),i)}
 const second=m.rows[1],boundaries=Array.from(c.textGraphemes375(second.text));assert.deepEqual(boundaries,[0,1,2,3,5]);const x=c.textCaretX375(cv.ctx,second,second.end);assert.equal(c.textIndexAt375(cv.ctx,m.rows,x,(second.top+second.bottom)/2),second.end);
});
test('the flyout applies only to a non-empty character range and does not contain layer style or effect controls',()=>{
 const c=engine(),l={text:'one two three',fontSize:40,color:'#ffffff'},input={value:l.text,selectionStart:4,selectionEnd:7,selectionDirection:'forward'};
 Object.assign(c,{inlineText351:{input,layer:l,part:'text',undo:[],redo:[]},sizeText351(){},syncText351(){},renderOverlayOnly35(){},positionTextUI374(){}});
 const a=simple.indexOf('function textSelection375'),b=simple.indexOf('function wordRange375',a);
 vm.runInContext(simple.slice(a,b),c);
 vm.runInContext(simple.slice(simple.indexOf('function applySelectionFormat375'),simple.indexOf('function installTextFlyout374')),c);
 c.applySelectionFormat375({scale:2,color:'#123456'});assert.equal(l.textRuns.length,1);assert.equal(l.textRuns[0].start,4);assert.equal(l.textRuns[0].end,7);assert.equal(l.fontSize,40);assert.equal(l.color,'#ffffff');assert.equal(c.inlineText351.undo.length,1);
 input.selectionEnd=4;c.applySelectionFormat375({color:'#987654'});assert.equal(l.textRuns[0].color,'#123456');assert.equal(c.inlineText351.undo.length,1);
 const fly=simple.slice(simple.indexOf('function installTextFlyout374'),simple.indexOf('function syncFlyout374'));
 assert.doesNotMatch(fly,/flyTextStyle374|flyTextAccent374|chooseTextStyle373/);
 assert.match(simple,/sel\.end>sel\.start/);assert.match(simple,/e\.shiftKey\|\|e\.ctrlKey\|\|e\.metaKey/);
});

test('mixed-size lines use compact optical spacing and tight contour bounds even when base size is unchanged',()=>{
 const c=engine(),cv=fakeCanvas(),l={text:'test\none more',fontSize:120,template:'pill',textRuns:[{start:5,end:13,scale:.4}]};
 cv.ctx.measureText=function(t){const s=Number(this.font.match(/([\d.]+)px/)[1]);return {width:t.length*s*.6,actualBoundingBoxAscent:s*.7,actualBoundingBoxDescent:s*.1,fontBoundingBoxAscent:s*.8,fontBoundingBoxDescent:s*.2}};
 const m=c.textLayout373(cv.ctx,l),[a,b]=m.rows,[p,q]=c.pillRows375(m);
 const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
 near(b.baseline-b.a-a.baseline-a.d,b.maxSize*.22);
 near(p.width,a.width+a.maxSize*.60);near(q.width,b.width+b.maxSize*.60);
 near(a.baseline-a.a-p.top,a.maxSize*.22);near(q.bottom-b.baseline-b.d,b.maxSize*.22);
 near(p.top,-q.bottom);near(m.height,q.bottom-p.top+m.maxSize*.08);
 assert.ok(a.bottom<=b.top);
 const half=c.textLayout373(cv.ctx,{...l,textRuns:[{start:0,end:4,scale:.5},{start:5,end:13,scale:.2}]});
 near(half.width,m.width/2);near(half.height,m.height/2);near(half.contentH,m.contentH/2);
 assert.equal(half.maxSize,60);
});
test('contours merge nearly identical line widths and maintain one continuous fill across both wide and narrow steps',()=>{
 const c=engine(),cv=fakeCanvas(),l={template:'pill',fontSize:60,text:'1234567890\n1234567890\nshort\n1234567890',textRuns:[{start:11,end:21,scale:1.02}]};
 const m=c.textLayout373(cv.ctx,l),rows=c.pillRows375(m);
 assert.equal(rows[0].width,rows[1].width);assert.ok(rows[2].width<rows[1].width);assert.ok(rows[2].width<rows[3].width);
 for(let i=1;i<rows.length;i++)assert.equal(rows[i-1].bottom,rows[i].top);
 c.pillContour375(cv.ctx,rows);assert.equal(cv.ctx.calls.filter(x=>x[0]==='fill').length,1);
 assert.ok(cv.ctx.calls.every(x=>x.slice(1).filter(y=>typeof y==='number').every(Number.isFinite)));
});
test('default type size is based on the image short edge rather than zoom or previous text',()=>{
 const c=engine();
 assert.equal(c.defaultTextSize376(1280,720),58);
 assert.equal(c.defaultTextSize376(1080,1920),86);
 assert.equal(c.defaultTextSize376(1920,1080),86);
 assert.equal(c.defaultTextSize376(4000,3000),240);
 assert.equal(c.defaultTextSize376(20,20),8);
 assert.equal(c.defaultTextSize376(100000,100000),2000);
 assert.equal(c.defaultTextSize376(0,0),64);
 assert.match(simple,/workspaceStart=function\(\).*defaultTextSize376\(E.base.width,E.base.height\)/);
 assert.match(advancedSource,/E.base=c;\$\('overlaySize'\).value=defaultTextSize376\(c.width,c.height\)/);
});
