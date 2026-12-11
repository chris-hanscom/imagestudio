'use strict';
const levelTrack361=$('levelsTrack'),levelGrips361=[...levelTrack361.querySelectorAll('[data-level]')];
const levelDefault361=()=>({black:0,white:255,gamma:1});
function levelTarget361(){return advanced.levels||levelDefault361()}
function levelSync361(){const p=levelTarget361(),b=p.black,w=p.white,g=p.gamma,m=b+(w-b)*Math.pow(.5,g);$('levelBlack').value=Math.round(b);$('levelWhite').value=Math.round(w);$('levelGamma').value=+g.toFixed(2);for(const el of levelGrips361){const k=el.dataset.level;el.style.left=(100*(k==='black'?b:k==='white'?w:m)/255)+'%';el.setAttribute('aria-valuemin',k==='gamma'?.1:k==='black'?0:b+1);el.setAttribute('aria-valuemax',k==='gamma'?3:k==='white'?255:w-1);el.setAttribute('aria-valuenow',p[k]);}}
function levelSet361(k,v){if(!E.base||!Number.isFinite(v))return;advancedBegin();const p=(advanced.levels??=levelDefault361());p[k]=k==='black'?Math.round(Math.max(0,Math.min(p.white-1,v))):k==='white'?Math.round(Math.min(255,Math.max(p.black+1,v))):Math.max(.1,Math.min(3,v));advancedCache=null;smartCache=null;levelSync361();scheduleEditorRender()}
function levelPointer361(e,k){const r=levelTrack361.getBoundingClientRect(),x=Math.max(0,Math.min(255,(e.clientX-r.left)/r.width*255)),p=levelTarget361();levelSet361(k,k==='gamma'?Math.log(Math.max(.001,Math.min(.999,(x-p.black)/(p.white-p.black))))/Math.log(.5):x)}
for(const el of levelGrips361){const k=el.dataset.level;el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);levelPointer361(e,k)};el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))levelPointer361(e,k)};el.onpointerup=el.onpointercancel=()=>advancedFinish();el.ondblclick=()=>{levelSet361(k,levelDefault361()[k]);advancedFinish()};el.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const p=levelTarget361(),d=e.key==='ArrowLeft'?-1:1;levelSet361(k,e.key==='Home'?(k==='gamma'?.1:0):e.key==='End'?(k==='gamma'?3:255):p[k]+d*(k==='gamma'?-.05:1));advancedFinish()}}
for(const [k,id] of [['black','levelBlack'],['white','levelWhite'],['gamma','levelGamma']]){$(id).onchange=()=>{levelSet361(k,Number($(id).value));advancedFinish();levelSync361()}}
$('levelsReset').onclick=()=>{levelSet361('black',0);levelSet361('white',255);levelSet361('gamma',1);advancedFinish()};
const levelRefresh361=refreshAdvanced;refreshAdvanced=function(){levelRefresh361();levelSync361()};
// The histogram is the rendered photo, after automatic and manual correction,
// before selection guides, Compare and editable overlays. Never use a stale input snapshot.
let levelsPhoto3615=null,lastHistogramPhoto3615=null;
const levelHistogram361=histogram;histogram=function(src){const photo=levelsPhoto3615||src;if(photo!==lastHistogramPhoto3615){levelHistogram361(photo);lastHistogramPhoto3615=photo}levelSync361()};
levelSync361();
