const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../docs',f),'utf8');
const source=read('assets/js/text-styles.js'),advancedSource=read('assets/js/editor-advanced.js'),simple=read('assets/js/editor-simple.js');
function fakeCanvas(){
 const calls=[],ctx={calls,font:'',save(){calls.push(['save'])},restore(){calls.push(['restore'])},measureText(t){return {width:String(t).length*(parseFloat(this.font.match(/(\d+(?:\.\d+)?)px/)?.[1])||20)*.61}}};
 for(const method of ['scale','translate','rotate','beginPath','roundRect','rect','fill','stroke','fillText','strokeText','drawImage'])ctx[method]=(...args)=>calls.push([method,...args,ctx.fillStyle,ctx.strokeStyle]);
 return {width:1280,height:720,getContext:()=>ctx,ctx};
}
function engine(){
 const c=vm.createContext({document:{createElement:()=>fakeCanvas()}});
 vm.runInContext(source+'\nthis.presets=TEXT_STYLES373;this.fonts=TEXT_FONTS373;this.effects=TEXT_EFFECTS373;',c);
 vm.runInContext('const clamp35=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));'+advancedSource.slice(advancedSource.indexOf('function paintLayer35'),advancedSource.indexOf('const layerImageCache35')),c);
 return c;
}
const layer=(c,p,extras={})=>({id:'original',type:'text',visible:true,x:.5,y:.5,w:.9,h:.65,opacity:100,template:p.id,text:'Two lines\nSecond',subtitle:'Subtitle',fontSize:72,color:p.color,fill:p.fill,...c.fonts[p.font],...extras});
test('all 14 unique presets use a known font and render through the layer painter',()=>{
 const c=engine();assert.equal(c.presets.length,14);assert.equal(new Set(c.presets.map(p=>p.id)).size,14);assert.equal(c.effects.size,9);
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
 assert.match(simple,/refreshTextLayers373\(\);if\(tool==='text'\)syncText351/);
 assert.match(read('assets/js/actions362.js'),/paintLayer35\(ctx,c,l\)/);
});
