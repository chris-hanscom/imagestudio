'use strict';
/* Adaptive photo correction: no models, network requests or external dependencies. */
const AutoImprove = (()=>{
 const clamp=(x,a=0,b=255)=>Math.min(b,Math.max(a,x));
 const lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
 function analyze(d,w,h,colorOnly=false){
  const hist=new Uint32Array(256),tiles=Array.from({length:16},()=>({n:0,r:0,g:0,b:0}));let count=0,gray=0,sat=0,flat=0,noise=0,edges=0,edgeTotal=0;
  const y=new Float32Array(w*h);for(let p=0;p<y.length;p++){const i=p*4;y[p]=lum(d[i],d[i+1],d[i+2]);if(d[i+3]<250)continue;const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b),v=y[p],ch=mx-mn;hist[Math.round(v)]++;count++;sat+=ch;if(ch<=5)gray++;
   // Only use plausible neutral patches, not the average hue of a colorful scene.
   if(v>50&&v<235&&mn>30&&ch<Math.min(65,v*.4)){const t=tiles[Math.min(3,Math.floor(p%w*4/w))+4*Math.min(3,Math.floor(Math.floor(p/w)*4/h))];t.n++;t.r+=r-v;t.g+=g-v;t.b+=b-v;}
  }
  if(!count)return {offset:[0,0,0],black:0,white:255,gamma:1,saturation:1,noise:0,sharp:0,monochrome:false,actions:[]};
  const q=f=>{let s=0;for(let i=0;i<256;i++){s+=hist[i];if(s>=Math.max(1,count*f))return i}return 255};
  const lo=q(.005),hi=q(.995),med=q(.5),span=hi-lo,monochrome=gray/count>.97;
  const valid=tiles.filter(t=>t.n>=Math.max(8,count*.006)),median=a=>{a.sort((a,b)=>a-b);return a[Math.floor(a.length/2)]||0};
  let offset=[0,0,0];if(!monochrome&&valid.length>=4&&valid.reduce((n,t)=>n+t.n,0)>count*.12){const keys=['r','g','b'];const m=keys.map(k=>median(valid.map(t=>t[k]/t.n)));const agreement=valid.filter(t=>keys.every((k,j)=>Math.abs(t[k]/t.n-m[j])<9)).length/valid.length;if(agreement>=.65&&Math.max(...m)-Math.min(...m)>5)offset=m.map(v=>clamp(-v*.75,-22,22));}
  // Avoid aggressively stretching deliberately low-key/high-key or nearly uniform photographs.
  const black=!colorOnly&&span>35&&lo>8&&med>45?Math.min(35,(lo-3)*.65):0;
  const white=!colorOnly&&span>35&&hi<245&&med<210?255-Math.min(42,(252-hi)*.65):255;
  const gamma=!colorOnly&&span>45&&med<85&&hi>110?1+Math.min(.23,(85-med)/240):1;
  const saturation=!colorOnly&&!monochrome&&span<180&&sat/count>9&&sat/count<38?1.06:1;
  if(!colorOnly){for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){const p=yy*w+xx;if(d[p*4+3]<250||[p-1,p+1,p-w,p+w].some(k=>d[k*4+3]<250))continue;const a=y[p-1],b=y[p+1],c=y[p-w],e=y[p+w],v=y[p],range=Math.max(a,b,c,e)-Math.min(a,b,c,e),res=Math.abs(v-(a+b+c+e)/4);if(range<14){flat++;noise+=Math.min(20,res)}if(range>18){edges++;edgeTotal+=range}}}
  const ns=flat>count*.12?noise/flat:0;const denoise=!colorOnly&&ns>3.3?Math.min(.45,(ns-2.5)*.07):0;
  const sharp=!colorOnly&&edges>count*.025&&edgeTotal/edges<48&&ns<5?.20:0;
  const actions=[];if(offset.some(v=>Math.abs(v)>2))actions.push('Color cast reduced');if(black||white!==255)actions.push('Tonal range recovered');if(gamma!==1)actions.push('Midtones brightened');if(saturation!==1)actions.push('Faded color gently enhanced');if(denoise)actions.push('Noise reduced');if(sharp)actions.push('Fine detail sharpened');
  return {offset,black,white,gamma,saturation,noise:denoise,sharp,monochrome,actions,metrics:{noise:ns,edgeDensity:edges/count,edgeContrast:edges?edgeTotal/edges:0,span,median:med}};
 }
 function apply(d,w,h,p,strength=100){const s=clamp(strength,0,100)/100;if(!s||!p||!p.actions.length)return;const off=p.offset;const table=new Float32Array(256);for(let i=0;i<256;i++){const t=clamp((i-p.black)/(p.white-p.black),0,1);table[i]=255*Math.pow(t,1/p.gamma)}
  // Color correction uses a luminance-preserving chroma shift, tapered near black/white.
  // Levels operate on luminance, and gamut compression preserves hue instead of clipping channels independently.
  for(let i=0;i<d.length;i+=4){if(!d[i+3])continue;const r=d[i],g=d[i+1],b=d[i+2],v=lum(r,g,b),taper=Math.min(1,v/40,(255-v)/40),target=p.black===0&&p.white===255&&p.gamma===1?v:table[Math.round(v)],dr=(r-v+off[0]*taper)*p.saturation,dg=(g-v+off[1]*taper)*p.saturation,db=(b-v+off[2]*taper)*p.saturation;const bias=lum(dr,dg,db),a=dr-bias,c=dg-bias,e=db-bias;const max=Math.max(a,c,e,0),min=Math.min(a,c,e,0),k=Math.min(1,max?(255-target)/max:1,min?target/-min:1);d[i]=r+s*(target+a*k-r);d[i+1]=g+s*(target+c*k-g);d[i+2]=b+s*(target+e*k-b);}
  if(!(p.noise||p.sharp))return;
  const src=new Uint8ClampedArray(d);for(let yy=1;yy<h-1;yy++)for(let xx=1;xx<w-1;xx++){const i=(yy*w+xx)*4;if(src[i+3]<250)continue;const v=lum(src[i],src[i+1],src[i+2]);let sum=0,n=0,near=0,nn=0;for(const j of [i-4,i+4,i-w*4,i+w*4]){if(src[j+3]<250)continue;const l=lum(src[j],src[j+1],src[j+2]);sum+=l;n++;if(Math.abs(l-v)<22){near+=l;nn++}}if(!n)continue;let delta=(nn? (near/nn-v)*p.noise:0)+clamp((v-sum/n)*p.sharp,-8,8);delta*=s;const lower=-Math.min(src[i],src[i+1],src[i+2]),upper=255-Math.max(src[i],src[i+1],src[i+2]);delta=clamp(delta,lower,upper);for(let k=0;k<3;k++)d[i+k]=src[i+k]+delta;}
 }
 return {analyze,apply};
})();
if(typeof module!=='undefined')module.exports=AutoImprove;
