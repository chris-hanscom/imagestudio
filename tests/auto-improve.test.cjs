const assert=require('node:assert/strict');const {analyze,apply}=require('../docs/assets/js/auto-improve.js');
const w=96,h=96;function make(fn){let a=new Uint8ClampedArray(w*h*4);for(let y=0;y<h;y++)for(let x=0;x<w;x++)a.set([...fn(x,y),255],(y*w+x)*4);return a}
const cast=make((x,y)=>{let v=70+x;return [v+19,v+5,v-16]});const color=analyze(cast,w,h,true);assert(color.offset[0]<0&&color.offset[2]>0);assert.equal(color.noise,0);assert.equal(color.sharp,0);assert.equal(color.black,0);assert.equal(color.white,255);assert.equal(color.gamma,1);assert.equal(color.saturation,1);const before=cast.slice();apply(cast,w,h,color);let i=48*4;assert(cast[i]-cast[i+2]<before[i]-before[i+2]);const Y=a=>.2126*a[i]+.7152*a[i+1]+.0722*a[i+2];assert(Math.abs(Y(cast)-Y(before))<1.5);const noStrength=before.slice();apply(noStrength,w,h,color,0);assert.deepEqual(noStrength,before);
const faded=make(x=>{let v=65+x;return [v,v,v]});const p=analyze(faded,w,h);assert(p.monochrome);assert(p.black>0&&p.white<255);apply(faded,w,h,p);for(let j=0;j<faded.length;j+=4){assert.equal(faded[j],faded[j+1]);assert.equal(faded[j],faded[j+2]);assert.equal(faded[j+3],255)}
const saturated=make(()=>[200,60,25]);assert.deepEqual(analyze(saturated,w,h,true).offset,[0,0,0]);const neutral=make(()=>[120,120,120]);assert.equal(analyze(neutral,w,h).actions.length,0);const transparent=make(()=>[0,0,0]);transparent.fill(0);assert.equal(analyze(transparent,w,h).actions.length,0);
console.log('Auto Improve tests passed: color cast, luminance, zero strength, monochrome, tonal recovery, saturated scene, uniform and transparent images.');
const {normalize,tone,hasEffect}=require('../docs/assets/js/auto-improve.js');
// Even malformed/legacy plans must obey the selected mode at render time.
const polluted={...color,colorOnly:true,black:40,white:180,gamma:2,saturation:1.5,noise:1,sharp:1};
const clean=before.slice(),dirty=before.slice();apply(clean,w,h,color);apply(dirty,w,h,polluted);assert.deepEqual(clean,dirty);
// Alpha and hidden pixels are not changed; preserve luma throughout the image.
const alpha=before.slice();alpha[3]=0;const alphaBefore=alpha.slice();apply(alpha,w,h,color);assert.deepEqual(alpha.slice(0,4),alphaBefore.slice(0,4));for(let j=0;j<alpha.length;j+=4){assert.equal(alpha[j+3],alphaBefore[j+3]);assert(Math.abs(.2126*(alpha[j]-alphaBefore[j])+.7152*(alpha[j+1]-alphaBefore[j+1])+.0722*(alpha[j+2]-alphaBefore[j+2]))<=1.01)}
const soft=normalize({black:25,white:230,gamma:1,softLevels:true});assert(tone(10,soft)>0);assert(tone(245,soft)<255);assert.equal(tone(0,soft),0);assert.equal(tone(255,soft),255);for(let v=1;v<=255;v++)assert(tone(v,soft)>tone(v-1,soft));
const hard=normalize({black:25,white:230,gamma:1,softLevels:false});assert.equal(tone(10,hard),0);assert.equal(tone(245,hard),255);
// Balanced grayscale gradients are unchanged in color-only mode.
const gray=make(x=>[x+80,x+80,x+80]);assert(!hasEffect(analyze(gray,w,h,true)));
const wellExposed=make(x=>{let v=Math.round(x*255/(w-1));return [v,v,v]});assert(!hasEffect(analyze(wellExposed,w,h,false)));
console.log('Mode isolation, alpha, full-image luma preservation, protected tonal tails, manual Levels and no-change tests passed.');
// New Color & Tone Only mode: conventional color and tonal correction, never spatial processing.
const ct=analyze(before,w,h,'colorTone');assert(ct.colorOnly&&ct.colorTone);assert(ct.black>0||ct.white<255);assert.equal(ct.noise,0);assert.equal(ct.sharp,0);assert(ct.offset.some(v=>v!==0));
const ctClean=before.slice(),ctDirty=before.slice();apply(ctClean,w,h,ct);apply(ctDirty,w,h,{...ct,noise:1,sharp:1});assert.deepEqual(ctClean,ctDirty);
const ctGray=make(x=>{let v=65+x;return [v,v,v]});const ctGrayPlan=analyze(ctGray,w,h,'colorTone');assert(ctGrayPlan.monochrome&&ctGrayPlan.black>0&&ctGrayPlan.white<255);apply(ctGray,w,h,ctGrayPlan);for(let j=0;j<ctGray.length;j+=4){assert.equal(ctGray[j],ctGray[j+1]);assert.equal(ctGray[j],ctGray[j+2]);assert.equal(ctGray[j+3],255)}
assert(!hasEffect(analyze(wellExposed,w,h,'colorTone')));assert(!hasEffect(analyze(transparent,w,h,'colorTone')));assert(!hasEffect(analyze(saturated,w,h,'colorTone')));
// Identical colors must map identically regardless of their surroundings: no spatial filters.
const samples=new Uint8ClampedArray([100,120,90,255,100,120,90,255,0,0,0,255,255,255,255,255,100,120,90,255,0,0,0,0]);const unchanged=samples.slice(20);apply(samples,3,2,{...ct,noise:1,sharp:1});assert.deepEqual(samples.slice(0,4),samples.slice(4,8));assert.deepEqual(samples.slice(0,4),samples.slice(16,20));assert.deepEqual(samples.slice(20),unchanged);
assert.equal(normalize({...ct,noise:1,sharp:1}).noise,0);assert.equal(normalize({...ct,noise:1,sharp:1}).sharp,0);assert.equal(normalize(polluted).black,0);
console.log('Color & Tone Only: tonal recovery, cast correction, monochrome, no-change, transparent pixels, spatial filter exclusion and legacy plan compatibility passed.');
// A dark faded photo with a lifted shadow floor must recover actual black density,
// not just move its black point while counteracting it with excessive gamma.
const darkScan=make((x,y)=>{const t=(y*w+x)/(w*h-1),v=Math.round(t<.1?56+t*100:t<.5?66+(t-.1)*30:t<.9?78+(t-.5)*122.5:t<.99?127+(t-.9)*611:182+(t-.99)*7000);return [Math.min(255,v+7),v,Math.max(0,v-5)]});
function percentile3615(d,f){const h=new Uint32Array(256);for(let i=0;i<d.length;i+=4)h[Math.round(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])]++;let n=0;return h.findIndex(v=>(n+=v)>=Math.ceil(d.length/4*f))}
for(const mode of ['colorTone',false]){const p=analyze(darkScan,w,h,mode),out=darkScan.slice();apply(out,w,h,p);assert(p.black>=45);assert(percentile3615(out,.01)<=32);assert(percentile3615(out,.5)>40);assert(percentile3615(out,.99)>=percentile3615(darkScan,.99)-8);if(mode)assert(!p.noise&&!p.sharp)}
console.log('Dark faded photograph: meaningful shadow recovery, retained midtones and highlights, both modes passed.');
