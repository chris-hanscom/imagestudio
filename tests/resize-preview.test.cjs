const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../docs/assets/js/editor-interaction3611.js'),'utf8');
const ctx=vm.createContext({});vm.runInContext(src.slice(src.indexOf('function fitResize3611'),src.indexOf('function resizePresets3611')),ctx);
for(const [w,h] of [[882,768],[768,882],[1000,1000],[4000,1000],[1000,4000]]){
 const {sizes,maxW,maxH}=ctx.resizePreviewGeometry3612(w,h);assert.equal(sizes.length,6);
 let previous=0;for(const {size:[x,y]} of sizes){assert.ok(x<=maxW&&y<=maxH);assert.ok(x*y>previous);previous=x*y;assert.ok(Math.abs(x-y*w/h)<=Math.max(1,w/h));}
 assert.equal(maxW,Math.max(...sizes.map(p=>p.size[0])));assert.equal(maxH,Math.max(...sizes.map(p=>p.size[1])));
}
console.log('Shared resize preview geometry passed');
