'use strict';
// Direct manipulation UI, independent of the photo renderer.
let inlineText351=null;
function activeLayer351(){return advanced.layers.find(l=>l.id===selectedLayer)}
function syncTextControls373(){
  const l=activeLayer351(),locked=l?.type==='text'&&l.locked;
  const style=$('textTemplate').value,smartButton=$('smartText377');
  if(smartButton)smartButton.disabled=!l||l.type!=='text'||!l.visible||!!locked||!String((l.text||'')+(l.subtitle||'')).trim()||smartButton.dataset?.busy==='true';
  $('textAccentRow373').classList.toggle('hidden',['plain','title','editorial'].includes(style));
  $('textOpacityLabel').textContent=$('textOpacity').value+'%';
  for(const id of ['overlaySize','overlayColor','overlayStyle','textAccent373','textOpacity','textSubtitle'])$(id).disabled=!!locked;
  for(const btn of $('textStyles373').children){if(!btn.dataset?.textStyle)continue;btn.setAttribute('aria-pressed',String(btn.dataset.textStyle===style));btn.disabled=!!locked}
  if(typeof syncFlyout374==='function')syncFlyout374();
}
function syncText351(l){
  if(l?.type==='text'){
    const preset=textPreset373(l.template);
    for(const [id,v] of Object.entries({overlayText:l.text,textSubtitle:l.subtitle||'',textTemplate:preset.id,overlaySize:Math.round(l.fontSize||64),overlayColor:l.color||'#ffffff',textAccent373:l.fill||preset.fill,textOpacity:l.opacity??100,overlayStyle:textFontKey373(l)}))$(id).value=v;
  }
  syncTextControls373();
}
function sizeText351(l){
  const ctx=canvas.getContext('2d');ctx.save();const m=textLayout373(ctx,l);ctx.restore();
  l.w=Math.min(.96,Math.max(.035,m.width/canvas.width));l.h=Math.max(.025,m.height/canvas.height);
}
function applyTextControls373(id){
  syncTextControls373();const l=activeLayer351();if(!E.base||!l||l.type!=='text'||l.locked)return;
  advancedBegin();preview=null;
  if(id==='preset'){
    Object.assign(l,{template:$('textTemplate').value,color:$('overlayColor').value,fill:$('textAccent373').value,...TEXT_FONTS373[$('overlayStyle').value]});
  }else if(id==='overlayStyle'){Object.assign(l,TEXT_FONTS373[$('overlayStyle').value])}
  else if(id==='overlaySize')l.fontSize=textSize373($('overlaySize').value);
  else if(id==='overlayColor')l.color=$('overlayColor').value;
  else if(id==='textAccent373')l.fill=$('textAccent373').value;
  else if(id==='textOpacity')l.opacity=+$('textOpacity').value;
  else if(id==='textSubtitle')updateTextRuns375(l,'subtitle',$('textSubtitle').value);
  if(['preset','overlayStyle','overlaySize','textSubtitle'].includes(id))sizeText351(l);
  renderOverlayOnly35();if(typeof positionTextUI374==='function')positionTextUI374();
}
function chooseTextStyle373(id){
  const l=activeLayer351();if(l?.type==='text'&&l.locked)return;
  finishText351();const p=textPreset373(id);
  $('textTemplate').value=p.id;$('overlayStyle').value=p.font;$('overlayColor').value=p.color;$('textAccent373').value=p.fill;
  applyTextControls373('preset');advancedFinish();
}
function buildTextStyles373(){
  const select=$('textTemplate'),gallery=$('textStyles373');select.replaceChildren();
  const groups=[['Titles',['plain','title','editorial','rule','lower','boxed']],['Captions & labels',['pill','caption','highlight','callout']],['Bold & expressive',['outline','punch','shadow','sticker','retro','neon','hollow']]];
  for(const [name,ids] of groups){
    const heading=document.createElement('div');heading.className='text-gallery-group375';heading.textContent=name;gallery.append(heading);
    for(const id of ids){const p=textPreset373(id);
    const option=document.createElement('option');option.value=p.id;option.textContent=p.label;select.append(option);
    const b=document.createElement('button');b.type='button';b.className='text-style-choice373';b.dataset.textStyle=p.id;b.title=p.label;
    const c=document.createElement('canvas');c.width=210;c.height=100;c.setAttribute('aria-hidden','true');
    const sample={type:'text',visible:true,opacity:100,x:.5,y:.5,w:.91,h:.84,fontSize:39,text:p.sample,subtitle:p.subtitle||'',template:p.id,color:p.color,fill:p.fill,stroke:2,...TEXT_FONTS373[p.font]};
    paintLayer35(c.getContext('2d'),c,sample);
    const label=document.createElement('span');label.textContent=p.label;b.append(c,label);b.onclick=()=>chooseTextStyle373(p.id);gallery.append(b);
    }
  }
  syncTextControls373();
}
buildTextStyles373();
async function applySmartText377(){
  const button=$('smartText377');
  if(button.dataset.busy==='true'||!E.base||E.crop||smart.active||precisionCompare||advancedDrag)return;
  finishText351();advancedFinish();
  const l=activeLayer351();
  if(l?.type!=='text'||l.locked||!l.visible||!String((l.text||'')+(l.subtitle||'')).trim())return;
  const base=E.base,before=JSON.stringify(l);let applied=false;button.dataset.busy='true';button.disabled=true;button.innerHTML='<i class="bi bi-stars" aria-hidden="true"></i> Analyzing…';
  try{
    await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
    if(base!==E.base||activeLayer351()!==l||JSON.stringify(l)!==before||!$('editorModal').classList.contains('show')||E.crop||smart.active||advancedDrag)return;
    const photo=cachedPhoto35(),input=scaled(photo,256),ctx=input.getContext('2d',{willReadFrequently:true}),data=ctx.getImageData(0,0,input.width,input.height).data;
    const W=photo.width,H=photo.height,obstacles=advanced.layers.filter(a=>a!==l&&a.visible&&!['frame','draw'].includes(a.type)).map(a=>({...smartTextBox377(a,W,H),weight:1.35}));
    try{
      const found=smartCache?.image===base?smartCache.found.map(o=>({x:o.x/W,y:o.y/H,w:o.w/W,h:o.h/H})):findSubjects(data,input.width,input.height).map(o=>({x:o.x/input.width,y:o.y/input.height,w:o.w/input.width,h:o.h/input.height}));
      for(const o of found)if(o.w*o.h<.80)obstacles.push({x:o.x+o.w/2,y:o.y+o.h/2,w:o.w,h:o.h,weight:.85});
    }catch(_){/* Contrast and composition analysis still work without subject proposals. */}
    const result=smartTextOptimize377(canvas.getContext('2d'),l,smartTextRaster377(data,input.width,input.height),W,H,obstacles);
    if(!result||JSON.stringify(result)===before){toast('Text already looks good.');return}
    advancedBegin();Object.assign(l,result);applied=true;preview=null;advancedFinish();refreshLayers35();renderOverlayOnly35();toast('Smart Text applied. Undo to restore your design.');
  }catch(err){console.warn('Smart Text:',err);toast(applied?'Smart Text applied, but the preview could not refresh. Undo to restore your design.':'Smart Text could not analyze this image. Your text is unchanged.')}
  finally{delete button.dataset.busy;button.innerHTML='<i class="bi bi-stars" aria-hidden="true"></i> Smart Text';syncTextControls373()}
}
$('smartText377').onclick=applySmartText377;
// Undo/redo, project loading and layer selection must also update the preset controls.
const refreshTextLayers373=refreshLayers35;refreshLayers35=function(){refreshTextLayers373();if(tool==='text'||tool==='selection')syncText351(activeLayer351());requestPrecision()};
// The canvas remains the visible renderer while a transparent native input supplies the
// caret, selection, keyboard, clipboard and IME support at the actual text position.
function finishText351(cancel=false){
  if(!inlineText351)return;
  const {input,layer,isNew,old,previousSelection,surface}=inlineText351;inlineText351=null;if(surface)surface.remove();else input.remove();
  if(cancel||(isNew&&!String(layer.text||'').trim()&&!String(layer.subtitle||'').trim())){
    if(isNew){advanced.layers=advanced.layers.filter(l=>l!==layer);selectedLayer=previousSelection}
    else {if(!Object.hasOwn(old,'textRuns'))delete layer.textRuns;if(!Object.hasOwn(old,'subtitleRuns'))delete layer.subtitleRuns;Object.assign(layer,old);}
    pendingHistory=null;
  }else if(!isNew&&JSON.stringify(layer)===JSON.stringify(old))pendingHistory=null;
  else advancedFinish();
  refreshLayers35();renderOverlayOnly35();
}
function textSelection375(state=inlineText351){
  if(!state)return {start:0,end:0,direction:'none'};
  const input=state.input;return {start:input.selectionStart,end:input.selectionEnd,direction:input.selectionDirection};
}
function setSelection375(state,start,end=start,direction='none'){
  state.input.setSelectionRange(start,end,direction);syncFlyout374();positionTextUI374();
}
function editSnapshot375(state){
  return {value:state.input.value,runs:JSON.parse(JSON.stringify(state.layer[textRunKey375(state.part)]||[])),name:state.layer.name,selection:textSelection375(state)};
}
function pushEditUndo375(state){
  state.undo.push(editSnapshot375(state));if(state.undo.length>80)state.undo.shift();state.redo=[];
}
function restoreEdit375(state,redo=false){
  const from=redo?state.redo:state.undo,to=redo?state.undo:state.redo;if(!from.length)return;
  to.push(editSnapshot375(state));const snap=from.pop(),l=state.layer,key=textRunKey375(state.part);
  l[state.part]=state.input.value=snap.value;if(snap.runs.length)l[key]=snap.runs;else delete l[key];l.name=snap.name;
  sizeText351(l);syncText351(l);renderOverlayOnly35();setSelection375(state,snap.selection.start,snap.selection.end,snap.selection.direction);
}
function wordRange375(value,index){
  if(!value.length)return [0,0];index=Math.max(0,Math.min(value.length-1,index));
  if(typeof Intl!=='undefined'&&Intl.Segmenter){
    const seg=new Intl.Segmenter(undefined,{granularity:'word'}).segment(value).containing(index);if(seg)return [seg.index,seg.index+seg.segment.length];
  }
  let a=index,b=index+1;while(a>0&&!/\s/.test(value[a-1]))a--;while(b<value.length&&!/\s/.test(value[b]))b++;return [a,b];
}
function textEditorGeometry375(state){
  const ctx=canvas.getContext('2d');ctx.save();const g=textInputGeometry374(ctx,state.layer,state.layer.w*canvas.width,state.layer.h*canvas.height,state.part);ctx.restore();return g;
}
function editorIndex375(state,event){
  const r=precisionRect(),v=precisionViewport.getBoundingClientRect(),l=state.layer,g=state.geometry||textEditorGeometry375(state),z=Math.min(r.sx,r.sy)*g.scale;
  const dx=event.clientX-v.left-r.x-l.x*r.w,dy=event.clientY-v.top-r.y-l.y*r.h,a=-(l.angle||0)*Math.PI/180;
  const ctx=canvas.getContext('2d');ctx.save();const index=textIndexAt375(ctx,g.rows,(dx*Math.cos(a)-dy*Math.sin(a))/z,(dx*Math.sin(a)+dy*Math.cos(a))/z);ctx.restore();return index;
}
function editText351(l,isNew=false,part='text',point=null){
  finishText351();if(l.locked||!l.visible)return;
  if(tool!=='text')chooseTool('text');
  advancedFinish();advancedBegin();const previousSelection=selectedLayer;
  if(isNew)advanced.layers.push(l);selectedLayer=l.id;syncText351(l);
  const input=document.createElement('textarea'),surface=document.createElement('div'),marks=document.createElement('div'),placeholder=document.createElement('span');
  surface.className='rich-text-surface375';marks.className='rich-text-marks375';placeholder.className='rich-text-placeholder375';placeholder.textContent='Type';placeholder.setAttribute('aria-hidden','true');
  input.className='inline-text-editor text-inplace374 rich-text-input375';input.rows=1;input.wrap='off';
  input.setAttribute('aria-label',part==='subtitle'?'Edit subtitle on image':'Edit text on image');input.value=l[part]||'';
  surface.append(marks,placeholder,input);precisionViewport.append(surface);
  const state=inlineText351={input,surface,marks,placeholder,layer:l,isNew,old:JSON.parse(JSON.stringify(l)),previousSelection,part,undo:[],redo:[],before:null,drag:null,flyout:false};
  input.onbeforeinput=e=>{
    state.before={...textSelection375(state),type:e.inputType};
    if(e.inputType==='historyUndo'||e.inputType==='historyRedo'){if(e.cancelable){e.preventDefault();restoreEdit375(state,e.inputType==='historyRedo')}return}
    pushEditUndo375(state);
  };
  input.oninput=()=>{
    if(part==='subtitle'&&input.value.includes('\n'))input.value=input.value.replace(/\n/g,' ');
    updateTextRuns375(l,part,input.value,state.before);state.before=null;if(part==='text')l.name=l.text.slice(0,40)||'Text';
    sizeText351(l);syncText351(l);renderOverlayOnly35();positionTextUI374();
  };
  input.onkeydown=e=>{
    e.stopPropagation();if(e.isComposing)return;
    if((e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){e.preventDefault();restoreEdit375(state,e.shiftKey||e.key.toLowerCase()==='y');return}
    if(['ArrowUp','ArrowDown'].includes(e.key)&&part==='text'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      const sel=textSelection375(state),focus=sel.direction==='backward'?sel.start:sel.end,g=textEditorGeometry375(state),row=g.rows.findIndex(r=>focus>=r.start&&focus<=r.end),target=g.rows[row+(e.key==='ArrowUp'?-1:1)];
      if(row>=0&&target){e.preventDefault();const ctx=canvas.getContext('2d');ctx.save();const x=state.preferredX??textCaretX375(ctx,g.rows[row],focus);state.preferredX=x;const i=textIndexAt375(ctx,[target],x,(target.top+target.bottom)/2);ctx.restore();const anchor=e.shiftKey?(sel.direction==='backward'?sel.end:sel.start):i;setSelection375(state,Math.min(anchor,i),Math.max(anchor,i),i<anchor?'backward':'forward')}
      else e.preventDefault();return;
    }
    state.preferredX=null;
    if(e.key==='Escape'){e.preventDefault();finishText351(true)}
    else if(e.key==='Enter'){
      e.preventDefault();
      if(part!=='subtitle'&&(e.shiftKey||e.ctrlKey||e.metaKey)){
        const sel=textSelection375(state);pushEditUndo375(state);input.setRangeText('\n',sel.start,sel.end,'end');state.before=sel;input.oninput();
      }else finishText351();
    }
  };
  input.onselect=input.onkeyup=()=>{if(inlineText351===state){syncFlyout374();positionTextUI374()}};
  input.onblur=e=>{if(inlineText351!==state)return;const bar=$('textFlyout374');if(state.flyout||bar?.contains(e.relatedTarget)||!e.relatedTarget)return;finishText351()};
  surface.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;e.stopPropagation();e.preventDefault();state.flyout=false;input.focus({preventScroll:true});
    state.preferredX=null;const i=editorIndex375(state,e),old=textSelection375(state),anchor=e.shiftKey?(old.direction==='backward'?old.end:old.start):i;
    if(e.detail>=2){const [a,b]=wordRange375(input.value,i);setSelection375(state,a,b);return}
    state.drag={id:e.pointerId,anchor};surface.setPointerCapture(e.pointerId);setSelection375(state,Math.min(anchor,i),Math.max(anchor,i),i<anchor?'backward':'forward');
  });
  surface.addEventListener('pointermove',e=>{
    if(state.drag?.id!==e.pointerId)return;const i=editorIndex375(state,e),a=state.drag.anchor;setSelection375(state,Math.min(a,i),Math.max(a,i),i<a?'backward':'forward');
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,e=>{if(state.drag?.id===e.pointerId){state.drag=null;syncFlyout374();positionTextUI374()}});
  surface.addEventListener('dblclick',e=>{e.preventDefault();const [a,b]=wordRange375(input.value,editorIndex375(state,e));setSelection375(state,a,b)});
  refreshLayers35();renderOverlayOnly35();positionTextUI374();input.focus({preventScroll:true});
  if(!isNew){
    if(point){const ctx=canvas.getContext('2d'),g=textEditorGeometry375(state),loc=layerLocal35(l,point);ctx.save();const i=textIndexAt375(ctx,g.rows,loc[0]/g.scale,loc[1]/g.scale);ctx.restore();const [a,b]=wordRange375(input.value,i);setSelection375(state,a,b)}
    else setSelection375(state,0,input.value.length);
  }
}
const choose351=chooseTool;chooseTool=function(t){
  if(inlineText351)finishText351();if(t==='masks')t='selection';choose351(t);
  canvas.style.cursor=t==='text'?'text':t==='selection'?'default':(t==='retouch'||(t==='crop'&&E.crop))?'crosshair':'';
  if(t==='text'||t==='selection')syncText351(activeLayer351());requestPrecision();
};
$('projectToolbar').onclick=()=>chooseTool('project');
function textPoint374(e){const p=canvasCoords(e);return [p.x/canvas.width,p.y/canvas.height]}
function hitText374(n){return textHit374(advanced.layers,selectedLayer,n,layerLocal35,layerHandle35,canvas.width,canvas.height)}
function textEditPart374(l,n){
  if(!l.subtitle)return 'text';const ctx=canvas.getContext('2d');ctx.save();
  const m=textLayout373(ctx,l),scale=textScale374(m,l.w*canvas.width,l.h*canvas.height);ctx.restore();
  const last=m.rows.at(-1),boundary=(last.baseline+last.d+m.sub.baseline-m.sub.a)/2;
  return layerLocal35(l,n)[1]>boundary*scale?'subtitle':'text';
}
function startTextDrag375(layer,handle,e,n){
  if(layer.locked)return;
  advancedFinish();canvas.setPointerCapture(e.pointerId);
  advancedDrag={type:handle==='rotate'?'rotateLayer':handle?'resizeLayer':'layer',layer,handle,origin:{...layer},dx:n[0]-layer.x,dy:n[1]-layer.y,textInteraction:true,clientX:e.clientX,clientY:e.clientY,moved:false,...(handle==='rotate'?{startAngle:textPointerAngle377(layer,n,canvas.width,canvas.height),rotationSide:Number(e.currentTarget?.dataset?.direction)||-1,pointerId:e.pointerId}:{})};
  canvas.style.cursor=handle&&handle!=='rotate'?textHandleCursor374(handle,layer.angle):'grabbing';requestPrecision();
}
// Selected handles win the hit test, then existing text, then deselection, then placement.
stage.addEventListener('pointerdown',e=>{
  if(e.target!==canvas||e.button!==0||tool!=='text'||!E.base||E.crop||smart.active||panActive3611())return;
  e.stopPropagation();e.preventDefault();finishText351();preview=null;
  const n=textPoint374(e),{layer,handle}=hitText374(n);
  if(layer){
    selectedLayer=layer.id;refreshLayers35();renderOverlayOnly35();
    startTextDrag375(layer,handle,e,n);return;
  }
  if(activeLayer351()){selectedLayer='';$('overlayText').value='';$('textSubtitle').value='';refreshLayers35();renderOverlayOnly35();return}
  const pos=precisionOverlayPosition(canvasCoords(e));overlayPos=pos;$('overlayText').value='';$('textSubtitle').value='';
  const l=textLayer35();overlayPos=null;l.x=pos[0];l.y=pos[1];l.text='';l.name='Text';sizeText351(l);editText351(l,true);
},true);
// Hover and drag cursors describe the operation, including rotation-aware resize handles.
function updateTextCursor374(e){
  if(!E.base||!['text','selection'].includes(tool)||E.crop||smart.active||panActive3611())return;
  if(advancedDrag){const d=advancedDrag;if(d.layer?.type==='text')canvas.style.cursor=d.type==='resizeLayer'?textHandleCursor374(d.handle,d.origin?.angle):'grabbing';return}
  const {layer,handle}=hitText374(textPoint374(e));
  if(handle)canvas.style.cursor=textHandleCursor374(handle,layer.angle);
  else if(layer)canvas.style.cursor=layer.locked?'not-allowed':'move';
  else canvas.style.cursor=tool==='text'?(activeLayer351()?'default':'text'):'default';
}
canvas.addEventListener('pointermove',updateTextCursor374,true);
canvas.addEventListener('pointerup',e=>{if(['text','selection'].includes(tool))requestAnimationFrame(()=>updateTextCursor374(e))},true);
canvas.addEventListener('dblclick',e=>{
  if(!['selection','text'].includes(tool)||E.crop||smart.active||panActive3611())return;
  const n=textPoint374(e),{layer,handle}=hitText374(n);if(!layer||layer.locked||handle)return;
  e.preventDefault();e.stopImmediatePropagation();selectedLayer=layer.id;if(tool!=='text')chooseTool('text');editText351(layer,false,textEditPart374(layer,n),n);
},true);
for(const id of ['overlaySize','overlayColor','overlayStyle','textAccent373','textOpacity','textSubtitle']){
  $(id).oninput=()=>applyTextControls373(id);
  $(id).onchange=()=>{if(id==='overlaySize')$(id).value=textSize373($(id).value);advancedFinish()};
}
$('textTemplate').onchange=null;
document.addEventListener('keydown',e=>{if(!$('editorModal').classList.contains('show')||e.ctrlKey||e.metaKey||e.altKey||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable)return;if(['text','selection'].includes(tool)&&['Enter','F2'].includes(e.key)){const l=activeLayer351();if(l?.type==='text'&&!l.locked&&l.visible){e.preventDefault();editText351(l);return}}if(e.key==='Escape'&&tool==='text'&&activeLayer351()){e.preventDefault();selectedLayer='';$('textSubtitle').value='';refreshLayers35();renderOverlayOnly35();return}if(e.key.toLowerCase()==='v'){e.preventDefault();chooseTool('selection')}if((e.key==='Delete'||e.key==='Backspace')&&['selection','elements','layers','text'].includes(tool)){const l=activeLayer351();if(l&&!l.locked){e.preventDefault();advancedPush();advanced.layers=advanced.layers.filter(x=>x!==l);selectedLayer='';refreshLayers35();renderEditor()}}});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&advancedDrag?.type==='rotateLayer'){
    e.preventDefault();e.stopImmediatePropagation();const d=advancedDrag;advancedDrag=null;d.layer.angle=d.origin.angle;pendingHistory=null;
    if(canvas.hasPointerCapture(d.pointerId))canvas.releasePointerCapture(d.pointerId);
    canvas.style.cursor='default';refreshLayers35();renderOverlayOnly35();return;
  }
  if(e.key!=='Escape'||tool!=='text'||!activeLayer351()||inlineText351||panActive3611()||!$('editorModal').classList.contains('show')||document.querySelector('.modal.show:not(#editorModal),dialog[open]')||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;
  e.preventDefault();e.stopImmediatePropagation();selectedLayer='';$('textSubtitle').value='';refreshLayers35();renderOverlayOnly35();
},true);
// Cursor anchor stays fixed across zoom steps, including when image is smaller than viewport.
stage.addEventListener('wheel',e=>{if(!E.base)return;e.preventDefault();const r=canvas.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;editorZoom=Math.max(.025,Math.min(8,(editorZoom||r.width/canvas.width)*Math.exp(-Math.max(-160,Math.min(160,e.deltaY))*.0025)));stage.style.padding=`${stage.clientHeight/2}px ${stage.clientWidth/2}px`;updateZoom();const next=canvas.getBoundingClientRect();stage.scrollLeft+=next.left+u*next.width-e.clientX;stage.scrollTop+=next.top+v*next.height-e.clientY;requestPrecision()},{passive:false});
$('retouchMode').value='blur';$('retouchHint').textContent='Click or drag to obscure details. Undo removes the last stroke.';$('retouchMode').onchange=()=>{$('retouchHint').textContent='Click or drag to obscure details. Undo removes the last stroke.'};

for(const id of ['editZoomFit','editZoomActual']){const prior=$(id).onclick;$(id).onclick=()=>{stage.style.padding='';prior();stage.scrollLeft=Math.max(0,(stage.scrollWidth-stage.clientWidth)/2);stage.scrollTop=Math.max(0,(stage.scrollHeight-stage.clientHeight)/2)}}
const oldStart351=workspaceStart;workspaceStart=function(){stage.style.padding='';if(E.base)$('overlaySize').value=defaultTextSize376(E.base.width,E.base.height);oldStart351()};

// The flyout formats only a non-empty character selection. Presets and
// effect/background settings remain in the whole-layer sidebar.
function applySelectionFormat375(patch,record=true){
  const state=inlineText351;if(!state||state.layer.locked)return;
  const sel=textSelection375(state);if(sel.start===sel.end)return;
  const before=JSON.stringify(state.layer[textRunKey375(state.part)]||[]),snap=editSnapshot375(state);setTextRange375(state.layer,state.part,sel.start,sel.end,patch);if(before===JSON.stringify(state.layer[textRunKey375(state.part)]||[]))return;
  if(record){state.undo.push(snap);if(state.undo.length>80)state.undo.shift();state.redo=[]}
  sizeText351(state.layer);syncText351(state.layer);renderOverlayOnly35();positionTextUI374();
}
function installTextFlyout374(){
  const bar=document.createElement('div');bar.id='textFlyout374';bar.className='text-flyout374 hidden';bar.setAttribute('role','group');bar.setAttribute('aria-label','Format selected characters');
  bar.innerHTML='<label class="fly-size374" title="Selected text size in image pixels"><span>px</span><input type="number" min="8" max="2000" id="flyTextSize374" aria-label="Selected text size"></label><input type="color" id="flyTextColor374" title="Selected text color" aria-label="Selected text color"><select id="flyTextFont374" aria-label="Selected text font" title="Selected text font"></select><button type="button" id="flyTextReset375" title="Reset selected character formatting" aria-label="Reset selected character formatting"><i class="bi bi-eraser"></i></button>';
  precisionViewport.append(bar);
  const font=$('flyTextFont374');const mixed=document.createElement('option');mixed.value='';mixed.textContent='Mixed font';mixed.disabled=true;font.append(mixed);const base=document.createElement('option');base.value='__base';base.textContent='Layer font';font.append(base);
  for(const o of $('overlayStyle').options){const opt=document.createElement('option');opt.value=o.value;opt.textContent=o.textContent;font.append(opt)}
  bar.addEventListener('pointerdown',()=>{if(inlineText351)inlineText351.flyout=true});
  bar.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();inlineText351?.input.focus({preventScroll:true})}});
  const size=$('flyTextSize374');
  let sizeRecorded=false,colorRecorded=false;
  size.onfocus=()=>{sizeRecorded=false};
  size.oninput=()=>{const state=inlineText351,value=Number(size.value);if(!state||!size.value||!Number.isFinite(value)||value<8||value>2000)return;const n=state.undo.length;applySelectionFormat375({scale:value/baseTextSize375(state.layer,state.part)},!sizeRecorded);if(state.undo.length!==n)sizeRecorded=true};
  size.onchange=()=>{sizeRecorded=false;if(inlineText351)syncFlyout374()};
  size.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();size.blur();inlineText351?.input.focus({preventScroll:true})}});
  const color=$('flyTextColor374');color.onfocus=()=>{colorRecorded=false};color.oninput=()=>{const state=inlineText351;if(!state)return;const n=state.undo.length;applySelectionFormat375({color:color.value},!colorRecorded);if(state.undo.length!==n)colorRecorded=true};color.onchange=()=>{colorRecorded=false};
  font.onchange=()=>{if(font.value)applySelectionFormat375({font:font.value==='__base'?undefined:font.value})};
  $('flyTextReset375').onclick=()=>{applySelectionFormat375({scale:undefined,color:undefined,font:undefined});inlineText351?.input.focus({preventScroll:true})};
}
function syncFlyout374(){
  const bar=$('textFlyout374'),state=inlineText351;if(!bar||!state)return;
  const sel=textSelection375(state);if(sel.start===sel.end)return;
  const {layer:l,part}=state,runs=textSegments375(l[textRunKey375(part)],String(l[part]||'').length,sel.start,sel.end),styles=runs.map(r=>resolveTextRun375(l,part,r));
  if(!styles.length)return;
  const sizes=styles.map(r=>Math.round(r.size)),colors=styles.map(r=>r.color),fonts=runs.map(r=>r.font||'__base'),same=a=>a.every(v=>v===a[0]);
  const size=$('flyTextSize374'),color=$('flyTextColor374'),font=$('flyTextFont374');
  if(document.activeElement!==size){size.value=same(sizes)?sizes[0]:'';size.placeholder=same(sizes)?'':'Mixed'}
  if(document.activeElement!==color){color.value=colors[0];color.title=same(colors)?'Selected text color':'Mixed colors; choose a new color for the selection';color.dataset.mixed=String(!same(colors))}
  if(document.activeElement!==font)font.value=same(fonts)?fonts[0]:'';
}
function installTextGrips375(){
  const root=document.createElement('div');root.id='textGrips375';root.className='text-grips375 hidden';root.setAttribute('aria-hidden','true');
  const stem=document.createElement('div');stem.className='text-rotation-stem377';root.append(stem);
  for(const handle of ['nw','n','ne','w','e','sw','s','se','rotate']){
    const grip=document.createElement('div');grip.className='text-grip375';grip.dataset.handle=handle;
    if(handle==='rotate'){grip.classList.add('text-rotation-grip377');grip.title='Rotate text (hold Shift to snap to 15°)';grip.innerHTML='<i class="bi bi-arrow-clockwise" aria-hidden="true"></i>'}
    grip.onpointerdown=e=>{if(e.button!==0||panActive3611()||advancedDrag)return;e.stopPropagation();e.preventDefault();finishText351();const layer=activeLayer351();if(layer?.type==='text'&&!layer.locked){const p=handle==='rotate'?rawPrecisionPoint(e):null;startTextDrag375(layer,handle,e,p?[p.x/canvas.width,p.y/canvas.height]:textPoint374(e))}};root.append(grip);
  }precisionViewport.append(root);
}
function positionTextGrips375(r,l){
  const root=$('textGrips375');if(!root)return;
  const show=l?.type==='text'&&l.visible&&!l.locked&&['text','selection'].includes(tool)&&!E.crop&&!smart.active&&!precisionCompare&&!panActive3611();
  root.classList.toggle('hidden',!show);if(!show)return;
  const a=(l.angle||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),cx=r.x+l.x*r.w,cy=r.y+l.y*r.h,hw=l.w*r.w/2,hh=l.h*r.h/2;
  const size=Math.max(5,Math.min(18,Math.min(hw,hh)*.9));
  const stem=root.firstElementChild,rotate=root.querySelector('[data-handle="rotate"]'),offset=29;
  const gripPoint=dir=>({x:cx-dir*(hh+offset)*si,y:cy+dir*(hh+offset)*co});
  const inside=p=>p.x>=12&&p.x<=r.vw-12&&p.y>=12&&p.y<=r.vh-12;
  const dir=advancedDrag?.type==='rotateLayer'?advancedDrag.rotationSide:inside(gripPoint(-1))?-1:inside(gripPoint(1))?1:-1,p=gripPoint(dir),showRotation=!inlineText351;
  rotate.dataset.direction=String(dir);
  stem.classList.toggle('hidden',!showRotation);rotate.classList.toggle('hidden',!showRotation);
  Object.assign(stem.style,{left:cx-dir*hh*si+'px',top:cy+dir*hh*co+'px',height:offset+'px',transform:'rotate('+((l.angle||0)+(dir===-1?180:0))+'deg)'});
  Object.assign(rotate.style,{left:p.x+'px',top:p.y+'px',width:'22px',height:'22px',cursor:advancedDrag?.type==='rotateLayer'?'grabbing':'grab'});
  for(const grip of root.children){
    const h=grip.dataset.handle;if(!h||h==='rotate')continue;
    const x=h.includes('w')?-hw:h.includes('e')?hw:0,y=h.includes('n')?-hh:h.includes('s')?hh:0;
    Object.assign(grip.style,{left:cx+x*co-y*si+'px',top:cy+x*si+y*co+'px',width:size+'px',height:size+'px',cursor:textHandleCursor374(h,l.angle)});
  }
}
function positionRichEditor375(state,r){
  const l=state.layer,g=state.geometry=textEditorGeometry375(state),z=Math.min(r.sx,r.sy)*g.scale,a=(l.angle||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
  const cx=r.x+l.x*r.w,cy=r.y+l.y*r.h,rows=g.rows;
  if(!rows.length)return;
  const localSize=Math.max(...rows.map(r=>r.maxSize)),width=Math.max(localSize*(state.input.value?1.2:2.65),...rows.map(r=>r.width))+localSize*.12,top=g.selectionTop-localSize*.035,bottom=g.selectionBottom+localSize*.035,mid=(top+bottom)/2;
  Object.assign(state.surface.style,{left:cx-si*mid*z+'px',top:cy+co*mid*z+'px',width:Math.max(4,width*z)+'px',height:Math.max(4,(bottom-top)*z)+'px',transform:'translate(-50%,-50%) rotate('+(l.angle||0)+'deg)'});
  state.placeholder.classList.toggle('hidden',!!state.input.value);state.placeholder.style.font=textFont373(l,Math.max(3,g.size*z));
  const sel=textSelection375(state),ctx=canvas.getContext('2d');ctx.save();
  const fragment=document.createDocumentFragment();
  const mark=(x,y,w,h,caret=false)=>{
    const el=document.createElement('span');el.className=caret?'rich-caret375':'rich-selection375';Object.assign(el.style,{left:(x+width/2)*z+'px',top:(y-top)*z+'px',width:Math.max(caret?1.5:2,w*z)+'px',height:Math.max(2,h*z)+'px'});fragment.append(el);
    if(caret){state.input.style.left=(x+width/2)*z+'px';state.input.style.top=(y-top)*z+'px'}
  };
  if(sel.start===sel.end){
    const row=rows.find(r=>sel.start>=r.start&&sel.start<=r.end)||rows.at(-1),x=textCaretX375(ctx,row,sel.start);
    mark(x,row.top,0,row.bottom-row.top,true);
  }else{
    for(const row of rows){const a=Math.max(sel.start,row.start),b=Math.min(sel.end,row.end);if(a<b||sel.start<=row.end&&sel.end>row.end){
      const x=textCaretX375(ctx,row,a),end=textCaretX375(ctx,row,Math.max(a,b)),newline=sel.end>row.end?Math.max(2,row.maxSize*.10):0;
      mark(x,row.top,end-x+newline,row.bottom-row.top);
    }}
  }
  ctx.restore();state.marks.replaceChildren(fragment);
  state.input.style.fontSize=Math.max(12,g.size*z)+'px';
}
function positionTextUI374(){
  if(!E.base)return;const r=precisionRect();if(!r.sx||!r.sy)return;
  const state=inlineText351,l=activeLayer351(),bar=$('textFlyout374');
  if(state)positionRichEditor375(state,r);
  positionTextGrips375(r,l);
  if(!bar)return;
  const sel=textSelection375(state),show=state&&sel.end>sel.start&&!state.drag&&l?.type==='text'&&l.visible&&!l.locked&&!E.crop&&!smart.active&&!advancedDrag&&!precisionCompare&&!panActive3611();
  bar.classList.toggle('hidden',!show);if(!show)return;
  const a=(l.angle||0)*Math.PI/180,hw=l.w*r.w/2,hh=l.h*r.h/2,extentY=Math.abs(Math.sin(a))*hw+Math.abs(Math.cos(a))*hh,extentX=Math.abs(Math.cos(a))*hw+Math.abs(Math.sin(a))*hh;
  const cx=r.x+l.x*r.w,cy=r.y+l.y*r.h;
  if(cx+extentX<0||cx-extentX>r.vw||cy+extentY<0||cy-extentY>r.vh){bar.classList.add('hidden');return}
  bar.style.maxWidth=Math.max(80,r.vw-12)+'px';
  const bw=bar.offsetWidth,bh=bar.offsetHeight,above=cy-extentY-bh-12,below=cy+extentY+12;
  const top=above>=6?above:below+bh<=r.vh-6?below:Math.max(6,Math.min(r.vh-bh-6,above));
  bar.style.left=Math.max(6,Math.min(r.vw-bw-6,cx-bw/2))+'px';bar.style.top=top+'px';
}
installTextFlyout374();installTextGrips375();
document.addEventListener('pointerdown',e=>{
  const state=inlineText351;if(!state)return;
  if(state.surface.contains(e.target)||$('textFlyout374').contains(e.target))return;
  finishText351();
},true);
document.addEventListener('focusin',e=>{
  const state=inlineText351;if(!state)return;
  if(state.surface.contains(e.target))state.flyout=false;
  else if($('textFlyout374').contains(e.target))state.flyout=true;
  else finishText351();
});
const drawTextPrecision374=drawPrecision;drawPrecision=function(){drawTextPrecision374();positionTextUI374()};
$('editorModal').addEventListener('hidden.bs.modal',()=>{if(inlineText351){const state=inlineText351;inlineText351=null;state.surface.remove()}$('textFlyout374').classList.add('hidden');$('textGrips375').classList.add('hidden')});
