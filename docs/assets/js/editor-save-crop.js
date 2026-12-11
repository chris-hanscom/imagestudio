'use strict';
// Keep the default export non-destructive. Overwrite is an explicit, confirmed operation.
function originalFormat368(name){const ext=name.split('.').pop().toLowerCase();return ({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'})[ext]||null}
const saveToggle368=$('saveOptions368'),saveMenu368=$('saveMenu368'),overwriteBtn368=$('overwrite368');
let overwriteBusy368=false;
function closeSaveMenu368(){saveMenu368.classList.add('hidden');saveToggle368.setAttribute('aria-expanded','false')}
saveToggle368.onclick=()=>{
 if(!saveMenu368.classList.contains('hidden')){closeSaveMenu368();return}
 const im=E.im,format=im&&originalFormat368(im.name),allowed=!!(im?.parent&&im?.handle&&format&&!overwriteBusy368);
 overwriteBtn368.disabled=!allowed;
 $('overwriteHint368').textContent=allowed?'Replaces the source file in its original '+format.split('/')[1].toUpperCase()+' format.':!im?.parent||!im?.handle?'Open the source folder with Browse a folder.':'Overwrite supports JPEG, PNG and WebP.';
 saveMenu368.classList.remove('hidden');saveToggle368.setAttribute('aria-expanded','true');overwriteBtn368.focus();
};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.save-split368'))closeSaveMenu368()});
saveMenu368.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSaveMenu368();saveToggle368.focus()}});
$('editorModal').addEventListener('hide.bs.modal',closeSaveMenu368);
async function overwriteOriginal368(){
 const im=E.im,format=im&&originalFormat368(im.name);closeSaveMenu368();
 if(overwriteBusy368||!im?.parent||!im?.handle||!format||!E.base)return;
 if(!window.confirm('Replace “'+im.name+'” with the edited image?\n\nThe original file will be overwritten in '+format.split('/')[1].toUpperCase()+' format. Undo cannot restore the original file on disk.'))return;
 overwriteBusy368=true;saveToggle368.disabled=$('editorSave').disabled=$('editorDownload').disabled=true;
 let writer=null;
 try{
  if(!await folderWritePermission(im.parent))throw Error('Folder write permission was not granted. The original was not changed.');
  if(E.im!==im)throw Error('The open image changed. Please try again.');
  const checkpoint=editorCloseState(),output=currentCanvas(),quality=prefs.quality;
  const blob=await embed362(await canvasBlob(output,format,quality),await metadataFor362(im),output.width,output.height);
  if(blob.type!==format)throw Error('The browser cannot encode the original format.');
  const h=await im.parent.getFileHandle(im.name);if(!await h.isSameEntry(im.handle))throw Error('The source file has been replaced externally. Reopen it before saving.');
  const latest=await h.getFile();if(latest.lastModified!==im.modified||latest.size!==im.size)throw Error('The source file changed externally. Reopen it before saving.');
  if(E.im!==im)throw Error('The open image changed. Please try again.');
  writer=await h.createWritable();await writer.write(blob);await writer.close();writer=null;
  const f=await h.getFile();Object.assign(im,{file:f,size:f.size,modified:f.lastModified,handle:h});
  for(const cache of [urls,thumbnailUrls]){const old=cache.get(im.id);if(old){URL.revokeObjectURL(old);cache.delete(im.id)}}imageCache.delete(im.id);
  renderGallery();renderInspector();editorCloseCheckpoint(checkpoint);toast('Overwrote '+im.name+' in the source folder.');
 }catch(e){if(writer)try{await writer.abort()}catch(_){}toast('Could not overwrite: '+e.message)}finally{overwriteBusy368=false;saveToggle368.disabled=$('editorSave').disabled=$('editorDownload').disabled=false}
}
overwriteBtn368.onclick=overwriteOriginal368;
// The crop controls live outside the scrolling canvas so they stay visible at any zoom.
const cropFloat368=document.createElement('div');cropFloat368.id='cropFloat368';cropFloat368.className='hidden';cropFloat368.setAttribute('role','group');cropFloat368.setAttribute('aria-label','Crop selection actions');cropFloat368.innerHTML='<button class="btn-main" type="button" title="Apply crop"><i class="bi bi-check2"></i> Apply crop</button><button class="btn-darkish" type="button" aria-label="Cancel crop" title="Cancel crop"><i class="bi bi-x-lg"></i></button>';
$('precisionViewport').append(cropFloat368);
cropFloat368.children[0].onclick=()=>{$('cropApply').click();syncCropFloat368()};cropFloat368.children[1].onclick=()=>{$('cropCancel').click();syncCropFloat368()};
function cropPosition368(r,v,c,w,h){
 const left=Math.max(0,c.left-v.left+r.x*c.width/r.canvasWidth),right=Math.min(v.width,c.left-v.left+(r.x+r.w)*c.width/r.canvasWidth),top=Math.max(0,c.top-v.top+r.y*c.height/r.canvasHeight),bottom=Math.min(v.height,c.top-v.top+(r.y+r.h)*c.height/r.canvasHeight);
 if(right<=left||bottom<=top)return null;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(Math.max(lo,hi),n));
 return {x:clamp((left+right-w)/2,6,v.width-w-6),y:clamp(bottom+10+h<=v.height?bottom+8:top-h-8>=6?top-h-8:bottom-h-12,6,v.height-h-6)};
}
function syncCropFloat368(){
 const r=activeCropRect(),c=$('editorCanvas'),v=$('precisionViewport');
 if(!syncCropApplyState3610()||E.drag||cropGripDrag||!$('editorModal').classList.contains('show')){cropFloat368.classList.add('hidden');return}
 cropFloat368.classList.remove('hidden');const pos=cropPosition368({...r,canvasWidth:c.width,canvasHeight:c.height},v.getBoundingClientRect(),c.getBoundingClientRect(),cropFloat368.offsetWidth,cropFloat368.offsetHeight);
 const fallback={x:Math.max(6,(v.clientWidth-cropFloat368.offsetWidth)/2),y:Math.max(6,v.clientHeight-cropFloat368.offsetHeight-12)};const placement=pos||fallback;cropFloat368.style.left=placement.x+'px';cropFloat368.style.top=placement.y+'px';
}
let cropFrame368=0;function requestCropFloat368(){if(!cropFrame368)cropFrame368=requestAnimationFrame(()=>{cropFrame368=0;syncCropFloat368()})}
const oldCropRender368=renderEditor;renderEditor=function(...args){const out=oldCropRender368(...args);requestCropFloat368();return out};
const oldCropZoom368=updateZoom;updateZoom=function(...args){const out=oldCropZoom368(...args);requestCropFloat368();return out};
for(const name of ['pointerdown','pointerup','pointercancel','lostpointercapture'])$('editorCanvas').addEventListener(name,requestCropFloat368);
$('editorCanvasWrap').addEventListener('scroll',requestCropFloat368,{passive:true});new ResizeObserver(requestCropFloat368).observe($('precisionViewport'));
$('editorModal').addEventListener('shown.bs.modal',requestCropFloat368);

// Capture Escape before Bootstrap can dismiss the full-screen editor.
window.addEventListener('keydown',e=>{if(e.defaultPrevented||(typeof panActive3611==='function'&&(panActive3611()||panDrag3611))||tool!=='crop'||!$('editorModal').classList.contains('show')||document.querySelector('.modal.show:not(#editorModal)')||e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)||e.target?.isContentEditable)return;const r=activeCropRect();if(e.key==='Escape'&&(r||smart.busy||E.drag)){e.preventDefault();e.stopImmediatePropagation();$('cropCancel').click()}else if(e.key==='Enter'&&r&&!$('cropApply').disabled&&!e.target?.closest('button,a')){e.preventDefault();e.stopImmediatePropagation();$('cropApply').click()}},true);
