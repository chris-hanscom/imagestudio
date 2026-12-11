'use strict';
/* Conservative automatic correction for rendered sRGB photographs. No scene-average gray-world assumption. */
const AutoImprove = (()=>{
 const clamp=(x,a=0,b=255)=>Math.min(b,Math.max(a,x));
 const lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
 const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 const median=a=>{const s=[...a].sort((a,b)=>a-b),n=s.length;return n?(s[(n-1)>>1]+s[n>>1])/2:0};
 const neutralPlan=(colorOnly=false)=>({version:2,colorOnly,offset:[0,0,0],slope:[0,0,0],black:0,white:255,gamma:1,saturation:1,noise:0,sharp:0,monochrome:false,softLevels:!colorOnly,actions:[]});
 // Centralize mode restrictions; also sanitize plans loaded from older projects.
 function normalize(p,colorOnly=p?.colorOnly===true){const n={...neutralPlan(colorOnly),...p,colorOnly};const num=(v,d,a,b)=>Number.isFinite(v)?clamp(v,a,b):d;n.offset=[0,1,2].map(k=>num(p?.offset?.[k],0,-60,60));n.slope=[0,1,2].map(k=>num(p?.slope?.[k],0,-.35,.35));n.black=num(n.black,0,0,254);n.white=num(n.white,255,n.black+1,255);n.gamma=num(n.gamma,1,.1,3);n.saturation=num(n.saturation,1,0,2);n.noise=num(n.noise,0,0,1);n.sharp=num(n.sharp,0,0,1);n.bandOffsets=[0,1,2].map(j=>[0,1,2].map(k=>num(p?.bandOffsets?.[j]?.[k],0,-12,12)));n.curve=Array.isArray(p?.curve)&&p.curve.length===256&&p.curve.every((v,i,a)=>Number.isFinite(v)&&v>=0&&v<=255&&(!i||v>=a[i-1]))?p.curve.slice():null;if(n.monochrome){n.bandOffsets=[[0,0,0],[0,0,0],[0,0,0]];n.offset=[0,0,0];n.slope=[0,0,0];n.saturation=1}if(colorOnly){if(n.colorTone===true)Object.assign(n,{noise:0,sharp:0,softLevels:true});else Object.assign(n,{black:0,white:255,gamma:1,saturation:1,noise:0,sharp:0,softLevels:false,curve:null})}return n}
 function hasEffect(p){return !!p&&(p.bandOffsets?.some(a=>a.some(v=>Math.abs(v)>.05))||p.offset.some(v=>Math.abs(v)>.05)||p.slope.some(v=>Math.abs(v)>.0005)||p.curve?.some((v,i)=>Math.abs(v-i)>.05)||p.black!==0||p.white!==255||p.gamma!==1||p.saturation!==1||p.noise>0||p.sharp>0)}
 function describe(p){const a=[];if(p.bandOffsets?.some(a=>a.some(v=>Math.abs(v)>.05))||p.offset.some(v=>Math.abs(v)>.05)||p.slope.some(v=>Math.abs(v)>.0005))a.push('Color balance corrected');if(p.black||p.white!==255||p.curve)a.push('Tonal range recovered');if(p.gamma!==1)a.push(p.gamma>1?'Midtones brightened':'Midtones darkened');if(p.saturation!==1)a.push('Muted color gently enhanced');if(p.noise)a.push('Noise reduced');if(p.sharp)a.push('Fine detail sharpened');return a}
 function analyzeBase(d,w,h,mode=false){
  const colorTone=mode==='colorTone',colorOnly=mode===true||colorTone;
  const p={...neutralPlan(colorOnly),colorTone,softLevels:!colorOnly||colorTone},hist=new Uint32Array(256),tiles=Array.from({length:16},()=>({n:0,v:0,c:[0,0,0],bins:Array.from({length:4},()=>({n:0,v:0,c:[0,0,0]}))}));
  let count=0,gray=0,sat=0,highChroma=0,neutralPixels=0,clipped=0,flat=0,noise=0,edges=0,edgeTotal=0;const y=new Float32Array(w*h);
  for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],v=lum(r,g,b),pixel=i/4;y[pixel]=v;if(d[i+3]<250)continue;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),ch=mx-mn;hist[Math.round(v)]++;count++;sat+=ch;if(ch<=5)gray++;if(ch>55)highChroma++;if(mn<3||mx>252)clipped++;
   // Opaque, unclipped, plausible neutrals across multiple regions and brightness bands.
   if(v>=48&&v<=229&&mn>=25&&mx<=245&&ch<Math.min(66,12+v*.33)){
    const t=tiles[Math.min(3,Math.floor(pixel%w*4/w))+4*Math.min(3,Math.floor(Math.floor(pixel/w)*4/h))],bin=t.bins[Math.min(3,Math.floor((v-48)/46))],chroma=[r-v,g-v,b-v];for(const a of [t,bin]){a.n++;a.v+=v;for(let k=0;k<3;k++)a.c[k]+=chroma[k]}neutralPixels++;
   }
  }
  if(!count)return p;
  const q=f=>{let s=0;for(let i=0;i<256;i++){s+=hist[i];if(s>=Math.max(1,Math.ceil(count*f)))return i}return 255};
  const lo=q(.002),hi=q(.998),med=q(.5),span=hi-lo,q10=q(.1),q90=q(.9);p.monochrome=gray/count>.985;
  const valid=tiles.filter(t=>t.n>=Math.max(8,count*.004)).map(t=>({v:t.v/t.n,c:t.c.map(c=>c/t.n),bins:t.bins.filter(b=>b.n>=Math.max(5,t.n*.08)).map(b=>({v:b.v/b.n,c:b.c.map(c=>c/b.n)}))}));
  if(!p.monochrome&&valid.length>=4&&neutralPixels/count>=.10){
   const center=[0,1,2].map(k=>median(valid.map(t=>t.c[k]))),anchor=median(valid.map(t=>t.v)),spread=Math.max(...center)-Math.min(...center);
   const consistent=valid.filter(t=>t.c.every((c,k)=>Math.abs(c-center[k])<=Math.max(7,Math.abs(center[k])*.50)));
   // Avoid global color shifts based on a single flat colored object or a strongly colored scene.
   const bins=consistent.flatMap(t=>t.bins),range=bins.length?Math.max(...bins.map(t=>t.v))-Math.min(...bins.map(t=>t.v)):0;
   const confidence=consistent.length/valid.length,neutralShare=neutralPixels/count;
   if(confidence>=.70&&spread>5&&range>=26&&q90-q10>=22){
    const strength=.87*smooth(5,13,spread)*(.65+.35*smooth(.1,.4,neutralShare))*(1-.35*smooth(.35,.85,highChroma/count));
    // Robust chroma-vs-brightness fit: a cast can be approximately additive (faded scan)
    // or proportional to brightness (illumination). Fit only if supported across tones.
    const slopes=[0,1,2].map(k=>{const pairs=[];for(let i=0;i<bins.length;i++)for(let j=i+1;j<bins.length;j++){const delta=bins[j].v-bins[i].v;if(Math.abs(delta)>=28)pairs.push((bins[j].c[k]-bins[i].c[k])/delta)}return clamp(median(pairs),-.25,.25)});
    const fitted=[0,1,2].map(k=>median(bins.map(t=>t.c[k]-slopes[k]*(t.v-anchor))));
    // Keep the fitted correction centered on the regional consensus, with a conservative limit.
    p.offset=fitted.map((v,k)=>clamp(-clamp(v,center[k]-7,center[k]+7)*strength,-27,27));p.slope=slopes.map(v=>-v*strength);p.anchor=anchor;
    if(Math.max(...p.offset)-Math.min(...p.offset)<2){p.offset=[0,0,0];p.slope=[0,0,0]}else {p.bandOffsets=[70,128,195].map(target=>{const groups=consistent.map(t=>t.bins.filter(b=>Math.abs(b.v-target)<39)).filter(b=>b.length).map(bs=>[0,1,2].map(k=>median(bs.map(b=>b.c[k]+p.offset[k]+p.slope[k]*(b.v-anchor)))));if(groups.length<4)return [0,0,0];const center=[0,1,2].map(k=>median(groups.map(g=>g[k])));return groups.filter(g=>g.every((v,k)=>Math.abs(v-center[k])<7)).length/groups.length>=.75?center.map(v=>clamp(-v*.35,-8,8)):[0,0,0]})}
   }
  }
  if(!colorOnly||colorTone){
   // Robust tails plus a soft toe/shoulder keep non-clipped extremes recoverable.
   // A lifted shadow floor in a faded scan needs a stronger black-point recovery.
   // Percentiles exclude isolated dark pixels; the soft toe preserves those pixels.
   const lifted=span>55&&lo>=24&&q(.01)>=lo&&med>lo+9;
   p.black=span>35&&lo>8&&med>45?(lifted?Math.min(72,q(.01)-2,med-12):Math.min(30,(lo-3)*.62)):0;
   p.white=span>35&&hi<245&&med<210?255-Math.min(36,(252-hi)*.62):255;
   p.gamma=span>55&&med<85&&hi>145&&q90>115?1+Math.min(.23,(85-med)/200):span>55&&med>180&&lo<100&&q10<140?1-Math.min(.16,(med-180)/300):1;
   // Preserve the mood of a dark photograph while restoring actual black density.
   // Solve gamma against both the median and the low tail; full median compensation
   // would lift the restored shadows back into gray. Keep a small protected toe.
   if(lifted&&p.black>0){
    const toe=Math.min(12,p.black*.48),shoulder=Math.min(12,(255-p.white)*.48),range=255-toe-shoulder;
    const solve=(input,output)=>Math.log(clamp((input-p.black)/(p.white-p.black),.001,.999))/Math.log(clamp((output-toe)/range,.01,.99));
    const target=med<115?med*.80:med*.92;
    const shadow=q(.01),shadowTarget=Math.min(28,Math.max(18,shadow*.43));
    p.gamma=clamp(Math.min(solve(med,target),shadow>p.black?solve(shadow,shadowTarget):3),.85,1.65);
   }
   p.saturation=!p.monochrome&&span<180&&sat/count>9&&sat/count<38&&highChroma/count<.12?1.045:1;
   if(!colorOnly){for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){const i=yy*w+xx;if(d[i*4+3]<250||d[(i-1)*4+3]<250||d[(i+1)*4+3]<250||d[(i-w)*4+3]<250||d[(i+w)*4+3]<250)continue;const a=y[i-1],b=y[i+1],c=y[i-w],e=y[i+w],v=y[i],range=Math.max(a,b,c,e)-Math.min(a,b,c,e),res=Math.abs(v-(a+b+c+e)/4);if(range<14){flat++;noise+=Math.min(20,res)}if(range>18){edges++;edgeTotal+=range}}
   const ns=flat>count*.12?noise/flat:0;p.noise=ns>3.3?Math.min(.40,(ns-2.5)*.07):0;p.sharp=edges>count*.025&&edgeTotal/edges<48&&ns<3.3?.16:0;p.metrics={noise:ns,edgeDensity:edges/count,edgeContrast:edges?edgeTotal/edges:0,span,median:med,clipped:clipped/count};}
  }
  p.actions=describe(p);return p;
 }
 // Map the main tonal range while reserving a small output range for the tails.
 // Manual Levels retain conventional hard black/white point behavior.
 function tone(v,p){if(!p.black&&p.white===255&&p.gamma===1)return v;const b=p.black,w=p.white,g=p.gamma;if(!p.softLevels)return 255*Math.pow(clamp((v-b)/(w-b),0,1),1/g);const toe=b>0?Math.min(12,b*.48):0,shoulder=w<255?Math.min(12,(255-w)*.48):0;if(v<b)return toe*v/b;if(v>w)return 255-shoulder*(255-v)/(255-w);return toe+(255-toe-shoulder)*Math.pow(clamp((v-b)/(w-b),0,1),1/g)}
 function apply(d,w,h,raw,strength=100){const s=clamp(Number.isFinite(+strength)?+strength:100,0,100)/100;if(!s||!raw)return;const p=normalize(raw);if(!hasEffect(p))return;const off=p.offset,sl=p.slope,bands=p.bandOffsets,bandEffect=bands.some(a=>a.some(Boolean)),anchor=Number.isFinite(p.anchor)?p.anchor:128,cast=bandEffect||off.some(v=>v!==0)||sl.some(v=>v!==0),tonal=!!p.curve||p.black!==0||p.white!==255||p.gamma!==1,table=new Float32Array(256);for(let i=0;i<256;i++)table[i]=p.curve?p.curve[i]:tone(i,p);
  // Preserve display-referred luma (Rec.709 weights) for color-only. Scale the
  // chroma vector as a whole to fit gamut; avoid independent channel clipping.
  // Saturated subjects and near-black/white pixels receive less correction.
  if(cast||tonal||p.saturation!==1)for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],v=lum(r,g,b),ch=Math.max(r,g,b)-Math.min(r,g,b),taper=raw.version>=2?smooth(4,48,v)*(1-smooth(205,254,v))*(1-.75*smooth(45,145,ch)):Math.min(1,v/40,(255-v)/40),j=Math.floor(v),target=tonal?table[j]+(table[Math.min(255,j+1)]-table[j])*(v-j):v,vibrance=1+(p.saturation-1)*(1-smooth(38,100,ch));const skin=raw.version>=3&&r>g&&g>b&&r-g<65&&g-b<45&&r-b>12&&v>65&&v<225?0.65:1,bc=(k)=>bandEffect?(v<128?bands[0][k]+(bands[1][k]-bands[0][k])*smooth(70,128,v):bands[1][k]+(bands[2][k]-bands[1][k])*smooth(128,195,v)):0,dr=(r-v+clamp(off[0]+sl[0]*(v-anchor)+bc(0),-35,35)*taper*skin)*vibrance,dg=(g-v+clamp(off[1]+sl[1]*(v-anchor)+bc(1),-35,35)*taper*skin)*vibrance,db=(b-v+clamp(off[2]+sl[2]*(v-anchor)+bc(2),-35,35)*taper*skin)*vibrance,bias=lum(dr,dg,db),a=dr-bias,c=dg-bias,e=db-bias,max=Math.max(a,c,e,0),min=Math.min(a,c,e,0),k=Math.min(1,max?(255-target)/max:1,min?target/-min:1);d[i]=r+s*(target+a*k-r);d[i+1]=g+s*(target+c*k-g);d[i+2]=b+s*(target+e*k-b)}
  if(!(p.noise||p.sharp))return;const src=new Uint8ClampedArray(d);
  for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){const i=(yy*w+xx)*4;if(src[i+3]<250)continue;const v=lum(src[i],src[i+1],src[i+2]);let sum=0,n=0,near=0,nn=0;for(const j of [i-4,i+4,i-w*4,i+w*4]){if(src[j+3]<250)continue;const l=lum(src[j],src[j+1],src[j+2]);sum+=l;n++;if(Math.abs(l-v)<22){near+=l;nn++}}if(!n)continue;const detail=v-sum/n;let delta=(nn?(near/nn-v)*p.noise:0)+clamp(detail*p.sharp,-6,6)*smooth(2,8,Math.abs(detail));delta*=s;delta=clamp(delta,-Math.min(src[i],src[i+1],src[i+2]),255-Math.max(src[i],src[i+1],src[i+2]));for(let k=0;k<3;k++)d[i+k]=src[i+k]+delta;}
 }
 // Candidate validation uses actual rendered pixels, not just parameter estimates.
 function stats(d){const h=new Uint32Array(256);let n=0,clip=0,near=0,ch=0,neutral=0;for(let i=0;i<d.length;i+=4){if(d[i+3]<250)continue;const r=d[i],g=d[i+1],b=d[i+2],v=lum(r,g,b),c=Math.max(r,g,b)-Math.min(r,g,b);h[Math.round(v)]++;n++;if(Math.min(r,g,b)<=1||Math.max(r,g,b)>=254)clip++;if(c<35&&v>48&&v<215){near++;neutral+=c}ch+=c}const q=f=>{let a=0;for(let i=0;i<256;i++){a+=h[i];if(a>=Math.max(1,n*f))return i}return 0};return {n,lo:q(.01),hi:q(.99),mid:q(.5),q10:q(.1),q90:q(.9),clip:clip/Math.max(1,n),ch:ch/Math.max(1,n),neutral:neutral/Math.max(1,near)}}
 // Monotone, smoothly interpolated curve with bounded slopes, derived from the
 // proposed Levels mapping. Blend near the toe and shoulder to retain gradation.
 function adaptiveCurve(p){const a=Array.from({length:256},(_,i)=>tone(i,p));for(let pass=0;pass<3;pass++){const b=a.slice();for(let i=1;i<255;i++)a[i]=(b[i-1]+2*b[i]+b[i+1])/4}return a}
 function analyze(d,w,h,mode=false){const base=analyzeBase(d,w,h,mode);if(mode===true||!hasEffect(base))return base;const sample=[];const stride=Math.max(1,Math.ceil(d.length/4/24000));for(let i=0;i<d.length;i+=4*stride)sample.push(d[i],d[i+1],d[i+2],d[i+3]);const src=new Uint8ClampedArray(sample),orig=stats(src);if(!orig.n)return base;
  const faded=base.black>=24&&orig.lo>=24, dark=orig.mid<65&&!faded, bright=orig.mid>185;const targetLo=faded?Math.min(28,orig.lo*.46):Math.max(5,orig.lo-base.black*.65),targetHi=base.white<255?Math.min(250,orig.hi+(255-base.white)*.55):orig.hi,targetMid=faded?orig.mid*.85:dark||bright?orig.mid:tone(orig.mid,base);
  const score=(v,p)=>{const clipping=Math.max(0,v.clip-orig.clip-.004),loss=Math.max(0,(orig.q90-orig.q10)-(v.q90-v.q10));return Math.abs(v.lo-targetLo)*.75+Math.abs(v.hi-targetHi)*.25+Math.abs(v.mid-targetMid)*.8+clipping*800+loss*.4+Math.max(0,v.ch-orig.ch-8)*1.5+Math.max(0,orig.ch-v.ch-8)*.7+(base.offset.some(Boolean)?v.neutral*.15:0)+(p?Math.abs(p.black-base.black)*.03:0)};
  // The identity candidate preserves a photograph when no alternative is safer.
  // Retain independent detail decisions; only score global color and tone here.
  let best={...neutralPlan(base.colorOnly),colorTone:base.colorTone,monochrome:base.monochrome,metrics:base.metrics,noise:base.noise,sharp:base.sharp},bestScore=score(orig,null)+.35;
  for(const factor of [.65,1,1.15]){const p={...base,version:3,black:clamp(base.black*factor,0,254),white:clamp(255-(255-base.white)*factor,base.black*factor+1,255),gamma:clamp(1+(base.gamma-1)*factor,.1,3),offset:base.offset.map(v=>v*factor),slope:base.slope.map(v=>v*factor),bandOffsets:base.bandOffsets?.map(a=>a.map(v=>v*factor)),saturation:1+(base.saturation-1)*factor};for(const curved of [false,true]){if(curved&&!(p.black||p.white!==255||p.gamma!==1))continue;const candidate={...p,curve:curved?adaptiveCurve(p):null},out=src.slice();apply(out,src.length/4,1,{...candidate,noise:0,sharp:0});const v=stats(out),cost=score(v,p);if(cost<bestScore){best=candidate;bestScore=cost}}}
  best.actions=describe(best);return best;
 }
 return {analyze,apply,normalize,hasEffect,describe,tone};
})();
if(typeof module!=='undefined')module.exports=AutoImprove;
