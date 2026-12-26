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
}
function syncText351(l){
  if(l?.type==='text'){
    const preset=textPreset373(l.template);
    for(const [id,v] of Object.entries({overlayText:l.text,textSubtitle:l.subtitle||'',textTemplate:preset.id,overlaySize:l.fontSize||64,overlayColor:l.color||'#ffffff',textAccent373:l.fill||preset.fill,textOpacity:l.opacity??100,overlayStyle:textFontKey373(l)}))$(id).value=v;
  }
  syncTextControls373();
}
function sizeText351(l){
  const ctx=canvas.getContext('2d'),size=textSize373(l.fontSize);ctx.save();
  if(TEXT_EFFECTS373.has(l.template)){
    const m=textLayout373(ctx,l);l.w=Math.min(.96,Math.max(.035,m.width/canvas.width));l.h=Math.max(.025,m.height/canvas.height);
  }else{
    ctx.font=textFont373(l,size);const lines=String(l.text||' ').split('\n'),widths=lines.map(t=>ctx.measureText(t).width);
    ctx.font=textFont373(l,size*.52,400);if(l.subtitle)widths.push(ctx.measureText(l.subtitle).width);
    l.w=Math.min(.96,Math.max(.035,(Math.max(...widths)+size*.5)/canvas.width));l.h=Math.max(.025,(size*(lines.length*1.2+(l.subtitle?1:0)+.3))/canvas.height);
  }
  ctx.restore()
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
  renderOverlayOnly35();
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
const refreshTextLayers373=refreshLayers35;refreshLayers35=function(){refreshTextLayers373();if(tool==='text')syncText351(activeLayer351())};
function finishText351(cancel=false){if(!inlineText351)return;const {input,layer,isNew,old}=inlineText351;inlineText351=null;input.remove();if(cancel){if(isNew){advanced.layers=advanced.layers.filter(l=>l!==layer);selectedLayer=''}else Object.assign(layer,old);pendingHistory=null}else if(!layer.text.trim()&&isNew){advanced.layers=advanced.layers.filter(l=>l!==layer);selectedLayer='';pendingHistory=null}else advancedFinish();refreshLayers35();renderOverlayOnly35()}
function editText351(l,isNew=false){finishText351();if(l.locked)return;advancedBegin();if(isNew){advanced.layers.push(l);selectedLayer=l.id}syncText351(l);const r=canvas.getBoundingClientRect(),input=document.createElement('textarea');input.className='inline-text-editor';input.rows=1;input.placeholder='Type here…';input.value=l.text;input.style.left=Math.max(0,Math.min(innerWidth-130,r.left+l.x*r.width-35))+'px';input.style.top=Math.max(0,Math.min(innerHeight-50,r.top+l.y*r.height-15))+'px';input.style.fontSize=Math.max(16,Math.min(42,l.fontSize*r.width/canvas.width))+'px';$('editorModal').append(input);inlineText351={input,layer:l,isNew,old:{...l}};input.oninput=()=>{l.text=input.value;l.name=l.text.slice(0,40)||'Text';sizeText351(l);syncText351(l);renderOverlayOnly35();input.rows=Math.min(5,input.value.split('\n').length)};input.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();finishText351(true)}else if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();finishText351()}};input.onblur=()=>finishText351();input.focus();input.select();renderOverlayOnly35()}
const choose351=chooseTool;chooseTool=function(t){if(inlineText351)finishText351();if(t==='masks')t='selection';choose351(t);canvas.style.cursor=t==='text'?'text':t==='selection'?'default':(t==='retouch'||(t==='crop'&&E.crop))?'crosshair':'';if(t==='text')syncText351(activeLayer351())};
$('projectToolbar').onclick=()=>chooseTool('project');
// Capture above existing canvas handlers to allow immediate text placement.
stage.addEventListener('pointerdown',e=>{if(e.target!==canvas||e.button!==0||tool!=='text'||E.crop||smart.active)return;e.stopPropagation();e.preventDefault();finishText351();preview=null;const p=canvasCoords(e),n=precisionOverlayPosition(p),hit=[...advanced.layers].reverse().find(l=>{if(l.type!=='text'||!l.visible||l.locked)return false;const [x,y]=layerLocal35(l,n);return Math.abs(x)<=l.w*canvas.width/2&&Math.abs(y)<=l.h*canvas.height/2});if(hit){selectedLayer=hit.id;editText351(hit);return}overlayPos=n;$('overlayText').value='';const l=textLayer35();overlayPos=null;l.x=n[0];l.y=n[1];l.text='';l.name='Text';sizeText351(l);editText351(l,true)},true);
for(const id of ['overlaySize','overlayColor','overlayStyle','textAccent373','textOpacity','textSubtitle']){
  $(id).oninput=()=>applyTextControls373(id);
  $(id).onchange=()=>{if(id==='overlaySize')$(id).value=textSize373($(id).value);advancedFinish()};
}
$('textTemplate').onchange=null;
canvas.addEventListener('dblclick',e=>{if(tool!=='selection')return;const l=activeLayer351();if(l?.type==='text'&&!l.locked){e.preventDefault();chooseTool('text');editText351(l)} });
document.addEventListener('keydown',e=>{if(!$('editorModal').classList.contains('show')||e.ctrlKey||e.metaKey||e.altKey||['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)||e.target.isContentEditable)return;if(e.key.toLowerCase()==='v'){e.preventDefault();chooseTool('selection')}if((e.key==='Delete'||e.key==='Backspace')&&['selection','elements','layers','text'].includes(tool)){const l=activeLayer351();if(l&&!l.locked){e.preventDefault();advancedPush();advanced.layers=advanced.layers.filter(x=>x!==l);selectedLayer='';refreshLayers35();renderEditor()}}});
// Cursor anchor stays fixed across zoom steps, including when image is smaller than viewport.
stage.addEventListener('wheel',e=>{if(!E.base)return;e.preventDefault();const r=canvas.getBoundingClientRect(),u=(e.clientX-r.left)/r.width,v=(e.clientY-r.top)/r.height;editorZoom=Math.max(.025,Math.min(8,(editorZoom||r.width/canvas.width)*Math.exp(-Math.max(-160,Math.min(160,e.deltaY))*.0025)));stage.style.padding=`${stage.clientHeight/2}px ${stage.clientWidth/2}px`;updateZoom();const next=canvas.getBoundingClientRect();stage.scrollLeft+=next.left+u*next.width-e.clientX;stage.scrollTop+=next.top+v*next.height-e.clientY;requestPrecision()},{passive:false});
$('retouchMode').value='blur';$('retouchHint').textContent='Click or drag to obscure details. Undo removes the last stroke.';$('retouchMode').onchange=()=>{$('retouchHint').textContent='Click or drag to obscure details. Undo removes the last stroke.'};

for(const id of ['editZoomFit','editZoomActual']){const prior=$(id).onclick;$(id).onclick=()=>{stage.style.padding='';prior();stage.scrollLeft=Math.max(0,(stage.scrollWidth-stage.clientWidth)/2);stage.scrollTop=Math.max(0,(stage.scrollHeight-stage.clientHeight)/2)}}
const oldStart351=workspaceStart;workspaceStart=function(){stage.style.padding='';oldStart351()};
