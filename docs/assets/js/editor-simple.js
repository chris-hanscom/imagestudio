'use strict';
// Direct manipulation UI, independent of the photo renderer.
let inlineText351=null;
function activeLayer351(){return advanced.layers.find(l=>l.id===selectedLayer)}
function syncTextControls373(){
  const l=activeLayer351(),locked=l?.type==='text'&&l.locked;
  const style=$('textTemplate').value;
  $('textAccentRow373').classList.toggle('hidden',style==='plain'||style==='title');
  $('textOpacityLabel').textContent=$('textOpacity').value+'%';
  for(const id of ['overlaySize','overlayColor','overlayStyle','textAccent373','textOpacity','textSubtitle'])$(id).disabled=!!locked;
  for(const btn of $('textStyles373').children){btn.setAttribute('aria-pressed',String(btn.dataset.textStyle===style));btn.disabled=!!locked}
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
  else if(id==='textSubtitle')l.subtitle=$('textSubtitle').value;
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
  for(const p of TEXT_STYLES373){
    const option=document.createElement('option');option.value=p.id;option.textContent=p.label;select.append(option);
    const b=document.createElement('button');b.type='button';b.className='text-style-choice373';b.dataset.textStyle=p.id;b.title=p.label;
    const c=document.createElement('canvas');c.width=210;c.height=100;c.setAttribute('aria-hidden','true');
    const sample={type:'text',visible:true,opacity:100,x:.5,y:.5,w:.91,h:.84,fontSize:39,text:p.sample,subtitle:p.subtitle||'',template:p.id,color:p.color,fill:p.fill,stroke:2,...TEXT_FONTS373[p.font]};
    paintLayer35(c.getContext('2d'),c,sample);
    const label=document.createElement('span');label.textContent=p.label;b.append(c,label);b.onclick=()=>chooseTextStyle373(p.id);gallery.append(b);
  }
  syncTextControls373();
}
buildTextStyles373();
// Undo/redo, project loading and layer selection must also update the preset controls.
const refreshTextLayers373=refreshLayers35;refreshLayers35=function(){refreshTextLayers373();if(tool==='text'||tool==='selection')syncText351(activeLayer351());requestPrecision()};
// The canvas remains the visible renderer while a transparent native input supplies the
// caret, selection, keyboard, clipboard and IME support at the actual text position.
function finishText351(cancel=false){
  if(!inlineText351)return;
  const {input,layer,isNew,old,previousSelection}=inlineText351;inlineText351=null;input.remove();
  if(cancel||(isNew&&!String(layer.text||'').trim()&&!String(layer.subtitle||'').trim())){
    if(isNew){advanced.layers=advanced.layers.filter(l=>l!==layer);selectedLayer=previousSelection}
    else Object.assign(layer,old);
    pendingHistory=null;
  }else if(!isNew&&JSON.stringify(layer)===JSON.stringify(old))pendingHistory=null;
  else advancedFinish();
  refreshLayers35();renderOverlayOnly35();
}
function editText351(l,isNew=false,part='text'){
  finishText351();if(l.locked||!l.visible)return;
  if(tool!=='text')chooseTool('text');
  advancedFinish();advancedBegin();const previousSelection=selectedLayer;
  if(isNew)advanced.layers.push(l);selectedLayer=l.id;syncText351(l);
  const input=document.createElement('textarea');input.className='inline-text-editor text-inplace374';input.rows=1;input.wrap='off';
  input.setAttribute('aria-label',part==='subtitle'?'Edit subtitle on image':'Edit text on image');
  input.placeholder=part==='subtitle'?'Subtitle':'Type';input.value=l[part]||'';
  precisionViewport.append(input);
  inlineText351={input,layer:l,isNew,old:{...l},previousSelection,part};
  input.oninput=()=>{
    if(part==='subtitle'&&input.value.includes('\n'))input.value=input.value.replace(/\n/g,' ');
    l[part]=input.value;if(part==='text')l.name=l.text.slice(0,40)||'Text';
    sizeText351(l);syncText351(l);renderOverlayOnly35();positionTextUI374();
  };
  input.onkeydown=e=>{
    e.stopPropagation();if(e.isComposing)return;
    if(e.key==='Escape'){e.preventDefault();finishText351(true)}
    else if(e.key==='Enter'&&(!e.shiftKey||part==='subtitle')){e.preventDefault();finishText351()}
  };
  input.onblur=()=>finishText351();
  refreshLayers35();renderOverlayOnly35();positionTextUI374();input.focus({preventScroll:true});if(!isNew)input.select();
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
  return layerLocal35(l,n)[1]>(m.start+(m.lines.length-1)*m.step+m.subtitleY)/2*scale?'subtitle':'text';
}
// Selected handles win the hit test, then existing text, then deselection, then placement.
stage.addEventListener('pointerdown',e=>{
  if(e.target!==canvas||e.button!==0||tool!=='text'||!E.base||E.crop||smart.active||panActive3611())return;
  e.stopPropagation();e.preventDefault();finishText351();preview=null;
  const n=textPoint374(e),{layer,handle}=hitText374(n);
  if(layer){
    selectedLayer=layer.id;refreshLayers35();renderOverlayOnly35();
    if(layer.locked)return;
    advancedFinish();canvas.setPointerCapture(e.pointerId);
    advancedDrag={type:handle?'resizeLayer':'layer',layer,handle,origin:{...layer},dx:n[0]-layer.x,dy:n[1]-layer.y,textInteraction:true,clientX:e.clientX,clientY:e.clientY,moved:false};
    canvas.style.cursor=handle?textHandleCursor374(handle,layer.angle):'grabbing';requestPrecision();return;
  }
  if(activeLayer351()){selectedLayer='';$('overlayText').value='';$('textSubtitle').value='';refreshLayers35();renderOverlayOnly35();return}
  const pos=precisionOverlayPosition(canvasCoords(e));overlayPos=pos;$('overlayText').value='';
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
  e.preventDefault();e.stopImmediatePropagation();selectedLayer=layer.id;if(tool!=='text')chooseTool('text');editText351(layer,false,textEditPart374(layer,n));
},true);
for(const id of ['overlaySize','overlayColor','overlayStyle','textAccent373','textOpacity','textSubtitle']){
  $(id).oninput=()=>applyTextControls373(id);
  $(id).onchange=()=>{if(id==='overlaySize')$(id).value=textSize373($(id).value);advancedFinish()};
}
$('textTemplate').onchange=null;
document.addEventListener('keydown',e=>{if(!$('editorModal').classList.contains('show')||e.ctrlKey||e.metaKey||e.altKey||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable)return;if(['text','selection'].includes(tool)&&['Enter','F2'].includes(e.key)){const l=activeLayer351();if(l?.type==='text'&&!l.locked&&l.visible){e.preventDefault();editText351(l);return}}if(e.key==='Escape'&&tool==='text'&&activeLayer351()){e.preventDefault();selectedLayer='';$('textSubtitle').value='';refreshLayers35();renderOverlayOnly35();return}if(e.key.toLowerCase()==='v'){e.preventDefault();chooseTool('selection')}if((e.key==='Delete'||e.key==='Backspace')&&['selection','elements','layers','text'].includes(tool)){const l=activeLayer351();if(l&&!l.locked){e.preventDefault();advancedPush();advanced.layers=advanced.layers.filter(x=>x!==l);selectedLayer='';refreshLayers35();renderEditor()}}});
window.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||tool!=='text'||!activeLayer351()||inlineText351||panActive3611()||!$('editorModal').classList.contains('show')||document.querySelector('.modal.show:not(#editorModal),dialog[open]')||['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName))return;
  e.preventDefault();e.stopImmediatePropagation();selectedLayer='';$('textSubtitle').value='';refreshLayers35();renderOverlayOnly35();
},true);
// Cursor anchor stays fixed across zoom steps, including when image is smaller than viewport.
stage.addEventListener('wheel',e=>{if(!E.base)return;e.preventDefault();const r=canvas.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;editorZoom=Math.max(.025,Math.min(8,(editorZoom||r.width/canvas.width)*Math.exp(-Math.max(-160,Math.min(160,e.deltaY))*.0025)));stage.style.padding=`${stage.clientHeight/2}px ${stage.clientWidth/2}px`;updateZoom();const next=canvas.getBoundingClientRect();stage.scrollLeft+=next.left+u*next.width-e.clientX;stage.scrollTop+=next.top+v*next.height-e.clientY;requestPrecision()},{passive:false});
$('retouchMode').value='blur';$('retouchHint').textContent='Click or drag to obscure details. Undo removes the last stroke.';$('retouchMode').onchange=()=>{$('retouchHint').textContent='Click or drag to obscure details. Undo removes the last stroke.'};

for(const id of ['editZoomFit','editZoomActual']){const prior=$(id).onclick;$(id).onclick=()=>{stage.style.padding='';prior();stage.scrollLeft=Math.max(0,(stage.scrollWidth-stage.clientWidth)/2);stage.scrollTop=Math.max(0,(stage.scrollHeight-stage.clientHeight)/2)}}
const oldStart351=workspaceStart;workspaceStart=function(){stage.style.padding='';oldStart351()};

// Small selection-aware formatting bar. It uses the same layer setters as the sidebar
// and is never included in the image or project.
function installTextFlyout374(){
  const bar=document.createElement('div');bar.id='textFlyout374';bar.className='text-flyout374 hidden';bar.setAttribute('role','group');bar.setAttribute('aria-label','Selected text formatting');
  bar.innerHTML='<button type="button" id="flyTextEdit374" title="Edit text (F2)" aria-label="Edit text"><i class="bi bi-pencil"></i></button><label class="fly-size374" title="Font size in pixels"><span>px</span><input type="number" min="8" max="2000" id="flyTextSize374" aria-label="Font size in pixels"></label><input type="color" id="flyTextColor374" title="Text color" aria-label="Text color"><input type="color" id="flyTextAccent374" title="Effect color" aria-label="Effect color"><select id="flyTextFont374" aria-label="Font style" title="Font style"></select><select id="flyTextStyle374" aria-label="Text preset" title="Text preset"></select>';
  precisionViewport.append(bar);
  for(const id of ['overlayStyle','textTemplate']){
    const target=$(id==='overlayStyle'?'flyTextFont374':'flyTextStyle374');
    for(const o of $(id).options){const opt=document.createElement('option');opt.value=o.value;opt.textContent=o.textContent;target.append(opt)}
  }
  $('flyTextEdit374').onclick=()=>{const l=activeLayer351();if(l?.type==='text'&&!l.locked)editText351(l)};
  for(const [fly,side] of [['flyTextSize374','overlaySize'],['flyTextColor374','overlayColor'],['flyTextAccent374','textAccent373'],['flyTextFont374','overlayStyle']]){
    $(fly).oninput=()=>{$(side).value=$(fly).value;applyTextControls373(side)};
    $(fly).onchange=()=>{if(side==='overlaySize'){$(fly).value=$(side).value=textSize373($(fly).value)}advancedFinish()};
  }
  $('flyTextStyle374').onchange=()=>chooseTextStyle373($('flyTextStyle374').value);
}
function syncFlyout374(){
  const bar=$('textFlyout374');if(!bar)return;
  for(const [fly,side] of [['flyTextSize374','overlaySize'],['flyTextColor374','overlayColor'],['flyTextAccent374','textAccent373'],['flyTextFont374','overlayStyle'],['flyTextStyle374','textTemplate']]){
    if(document.activeElement!==$(fly))$(fly).value=$(side).value;
    $(fly).disabled=!!$(side).disabled;
  }
  const l=activeLayer351();$('flyTextEdit374').disabled=!!l?.locked;
  $('flyTextAccent374').classList.toggle('hidden',$('textAccentRow373').classList.contains('hidden'));
}
function positionTextUI374(){
  if(!E.base)return;const r=precisionRect();if(!r.sx||!r.sy)return;
  if(inlineText351){
    const {layer:l,input,part}=inlineText351;
    const ctx=canvas.getContext('2d');ctx.save();const m=textInputGeometry374(ctx,l,l.w*canvas.width,l.h*canvas.height,part);ctx.restore();
    const z=Math.min(r.sx,r.sy)*m.scale,angle=(l.angle||0)*Math.PI/180,off=(m.top+m.height/2)*m.scale;
    const cx=r.x+l.x*r.w-Math.sin(angle)*off*r.sx,cy=r.y+l.y*r.h+Math.cos(angle)*off*r.sy;
    const width=(input.value?m.width:Math.max(m.width,m.size*2.5))*z;
    Object.assign(input.style,{left:cx+'px',top:cy+'px',width:Math.max(4,width+2)+'px',height:Math.max(2,m.height*z+1)+'px',
      font:textFont373(l,Math.max(.5,m.size*z),part==='subtitle'?500:l.weight||700),lineHeight:Math.max(.6,m.step*z)+'px',transform:'translate(-50%,-50%) rotate('+(l.angle||0)+'deg)'});
  }
  const bar=$('textFlyout374'),l=activeLayer351();
  if(!bar)return;
  const show=l?.type==='text'&&l.visible&&!l.locked&&['selection','text'].includes(tool)&&!E.crop&&!smart.active&&!advancedDrag&&!precisionCompare&&!panActive3611();
  bar.classList.toggle('hidden',!show);if(!show)return;
  const a=(l.angle||0)*Math.PI/180,hw=l.w*r.w/2,hh=l.h*r.h/2,extentY=Math.abs(Math.sin(a))*hw+Math.abs(Math.cos(a))*hh,extentX=Math.abs(Math.cos(a))*hw+Math.abs(Math.sin(a))*hh;
  const cx=r.x+l.x*r.w,cy=r.y+l.y*r.h;
  if(cx+extentX<0||cx-extentX>r.vw||cy+extentY<0||cy-extentY>r.vh){bar.classList.add('hidden');return}
  bar.style.maxWidth=Math.max(80,r.vw-12)+'px';
  const bw=bar.offsetWidth,bh=bar.offsetHeight,above=cy-extentY-bh-12,below=cy+extentY+12;
  const top=above>=6?above:below+bh<=r.vh-6?below:Math.max(6,Math.min(r.vh-bh-6,above));
  bar.style.left=Math.max(6,Math.min(r.vw-bw-6,cx-bw/2))+'px';bar.style.top=top+'px';
}
installTextFlyout374();syncFlyout374();
const drawTextPrecision374=drawPrecision;drawPrecision=function(){drawTextPrecision374();positionTextUI374()};
$('editorModal').addEventListener('hidden.bs.modal',()=>{if(inlineText351){inlineText351.input.remove();inlineText351=null}$('textFlyout374').classList.add('hidden')});
