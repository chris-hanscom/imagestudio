'use strict';
// Workspace-level project menu and persistent, independently scrolling layer dock.
const dockBody352=$('layerDockBody'),dockToggle352=$('layerDockToggle');
let dockExpanded352=false,dockPreviousCount352=0,dockImage352=null;
function setDock352(open){dockExpanded352=open;dockBody352.classList.toggle('hidden',!open);dockToggle352.setAttribute('aria-expanded',String(open));dockToggle352.querySelector('.dock-chevron').textContent=open?'▾':'▴'}
dockToggle352.onclick=()=>setDock352(!dockExpanded352);
const previousRefresh352=refreshLayers35;
refreshLayers35=function(){const list=$('layerList'),scroll=list.scrollTop;previousRefresh352();const count=advanced.layers.length;if(E.im!==dockImage352){dockImage352=E.im;dockPreviousCount352=0;setDock352(false)}if(count&&dockPreviousCount352===0)setDock352(true);dockPreviousCount352=count;$('layerCount').textContent=count;$('layerCount').title=count+' editable overlays';list.scrollTop=scroll;const l=activeLayer351(),i=advanced.layers.indexOf(l);$('dockCopy').disabled=!l||l.locked;$('dockDelete').disabled=!l||l.locked;$('dockUp').disabled=!l||l.locked||i===count-1;$('dockDown').disabled=!l||l.locked||i<=0;$('flattenLayers').disabled=!count;};
function dockAction352(action){const l=activeLayer351();if(!l||l.locked)return;const i=advanced.layers.indexOf(l);if(action==='up'&&i===advanced.layers.length-1||action==='down'&&i===0)return;advancedPush();if(action==='copy'){const a=cloneJSON(l);a.id=uid();a.name=l.name+' copy';a.x=clamp35(a.x+.03);a.y=clamp35(a.y+.03);advanced.layers.push(a);selectedLayer=a.id}else if(action==='delete'){advanced.layers.splice(i,1);selectedLayer=''}else{const n=i+(action==='up'?1:-1);[advanced.layers[i],advanced.layers[n]]=[advanced.layers[n],l]}refreshLayers35();renderEditor()}
for(const [id,action] of [['dockCopy','copy'],['dockDelete','delete'],['dockUp','up'],['dockDown','down']])$(id).onclick=()=>dockAction352(action);
const previousChoose352=chooseTool;chooseTool=function(t){previousChoose352(t==='layers'?'selection':t)};
const menu352=$('projectMenu'),trigger352=$('projectToolbar');
function showProject352(open){menu352.classList.toggle('hidden',!open);trigger352.setAttribute('aria-expanded',String(open))}
trigger352.onclick=()=>showProject352(menu352.classList.contains('hidden'));
$('projectMenuOpen').onclick=()=>{showProject352(false);$('projectOpen').click()};
$('projectMenuSave').onclick=()=>{showProject352(false);finishText351();$('projectSave').click()};
$('projectMenuRecipe').onclick=()=>{showProject352(false);chooseTool('project')};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.project-anchor'))showProject352(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu352.classList.contains('hidden')){e.preventDefault();e.stopImmediatePropagation();showProject352(false);trigger352.focus()}},true);
const closeState352=editorCloseCheckpoint;editorCloseCheckpoint=function(...args){closeState352(...args);updateDirty352()};
function updateDirty352(){$('editorDirtyDot').classList.toggle('hidden',!editorHasUnsavedChanges())}
// Check on actual editing renders and checkpoints, not a polling loop.
const render352=renderEditor;renderEditor=function(...args){const result=render352(...args);updateDirty352();return result};
const overlay352=renderOverlayOnly35;renderOverlayOnly35=function(...args){const result=overlay352(...args);updateDirty352();return result};
