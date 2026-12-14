'use strict';
const $=id=>document.getElementById(id), $$=s=>[...document.querySelectorAll(s)];
const supported=/\.(png|jpe?g|webp|gif|bmp|avif|svg|heic|heif|tiff?|cr2|cr3|nef|nrw|arw|raf|orf|rw2|pef|dng)$/i;
const STORAGE='ImageStudioFileV2';
const VERSION='3.7.2';const defaults={format:'image/jpeg',quality:.92,thumb:178,smartMargin:20,editorTool:"adjust",appearance:"dark",viewRulers:true,viewGuides:true,viewSnap:true,viewGrid:false};
let prefs={...defaults},catalog={},collections={},images=[],rootHandle=null,active=null,filter='all',selected=new Set(),visible=[],urls=new Map(),folderName='';
let modalSettings,modalEditor,modalBatch,modalDuplicates,toastTimer,saveTimer,libraryId='',dirty=false,saving=false,savePending=false,renderLimit=180;const thumbnailUrls=new Map();
const imageCache=new Map(), MAX_CACHE=150;
const fmtSize=n=>n>=1048576?(n/1048576).toFixed(1)+' MB':n>=1024?(n/1024).toFixed(0)+' KB':n+' B';
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const niceDate=n=>n?new Date(n).toLocaleDateString(): '—';
const uid=()=>Math.random().toString(36).slice(2,10);
function toast(s){$('toast').textContent=s;$('toast').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').style.display='none',4200)}
