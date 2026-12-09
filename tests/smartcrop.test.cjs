const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../docs/assets/js/smartcrop.js'),'utf8');
const detect=vm.runInNewContext(source.slice(source.indexOf('function findSubjects'),source.indexOf('let smartCache'))+'\nfindSubjects');
const w=384,h=256;
function image(fn){const b=new Uint8Array(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++)b.set(fn(x,y),(y*w+x)*4);return b;}
const flat=[180,180,180,255];assert.equal(detect(image(()=>flat),w,h).length,0);
const box=(x,y,a,b,c,d)=>x>=a&&x<c&&y>=b&&y<d;
let subjects=detect(image((x,y)=>box(x,y,40,70,140,190)?[220,30,20,255]:box(x,y,240,50,330,160)?[20,40,200,255]:flat),w,h);
assert.equal(subjects.length,2);assert(subjects.some(r=>r.x<=40&&r.y<=70&&r.x+r.w>=140&&r.y+r.h>=190));assert(subjects.some(r=>r.x<=240&&r.y<=50&&r.x+r.w>=330&&r.y+r.h>=160));
subjects=detect(image((x,y)=>box(x,y,100,80,280,180)?[220,30,20,255]:flat),w,h);assert.equal(subjects.length,1);assert(subjects[0].w<250);
for(const r of subjects)assert(r.x>=0&&r.y>=0&&r.x+r.w<=w&&r.y+r.h<=h);
assert.equal(detect(new Uint8Array(4),1,1).length,0);
console.log('Smart Crop regression tests passed.');
const resize=vm.runInNewContext(source.slice(source.indexOf('function resizeCropRect'),source.indexOf('function activeCropRect'))+'\nresizeCropRect');
const rect={x:40,y:50,w:100,h:80};
for(const grip of ['nw','n','ne','e','se','s','sw','w','move'])for(const delta of [-1000,-15,0,15,1000]){
 const r=resize(rect,grip,delta,delta,384,256);assert(r.x>=0&&r.y>=0&&r.w>0&&r.h>0&&r.x+r.w<=384&&r.y+r.h<=256);
}
let square=resize({x:50,y:50,w:100,h:100},'se',40,20,384,256,1);assert.equal(square.w,square.h);
let moved=resize(rect,'move',1000,-1000,384,256);assert.equal(moved.x,284);assert.equal(moved.y,0);assert.equal(moved.w,100);assert.equal(moved.h,80);
console.log('Crop grip geometry tests passed.');
