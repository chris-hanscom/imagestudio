'use strict';
// Bounded, local image analysis. No model downloads, network calls or photo edits.
const smartTextClamp377=(v,a,b)=>Math.max(a,Math.min(b,v));
const smartTextLinear377=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
const smartTextLum377=(r,g,b)=>.2126*smartTextLinear377(r)+.7152*smartTextLinear377(g)+.0722*smartTextLinear377(b);
function smartTextColor377(hex){
  if(!/^#[0-9a-f]{6}$/i.test(hex||''))return 1;
  return smartTextLum377(...[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
}
const smartTextContrast377=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
function smartTextRaster377(data,w,h){
  const lum=new Float32Array(w*h),edge=new Float32Array(w*h),palette=new Float64Array(12*4);
  for(let i=0;i<lum.length;i++){
    const j=i*4,alpha=data[j+3]/255;
    // Unknown transparent pixels are conservatively treated as mid-gray.
    const red=data[j],green=data[j+1],blue=data[j+2];
    lum[i]=smartTextLum377(red,green,blue)*alpha+.18*(1-alpha);
    const hi=Math.max(red,green,blue),lo=Math.min(red,green,blue),chroma=hi-lo;
    if(alpha>.8&&chroma>24&&hi>48){
      const hue=((hi===red?(green-blue)/chroma:hi===green?2+(blue-red)/chroma:4+(red-green)/chroma)+6)%6;
      const k=Math.floor(hue*2)*4,weight=chroma/255;
      palette[k]+=weight;palette[k+1]+=red*weight;palette[k+2]+=green*weight;palette[k+3]+=blue*weight;
    }
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,l=lum[i];
    edge[i]=((x?Math.abs(l-lum[i-1]):0)+(x+1<w?Math.abs(l-lum[i+1]):0)+(y?Math.abs(l-lum[i-w]):0)+(y+1<h?Math.abs(l-lum[i+w]):0))/4;
  }
  let k=0;for(let i=4;i<palette.length;i+=4)if(palette[i]>palette[k])k=i;
  const accent=palette[k]>0?[1,2,3].map(i=>palette[k+i]/palette[k]):null;
  return {w,h,lum,edge,accent};
}
function smartTextBox377(l,W,H){
  const a=(l.angle||0)*Math.PI/180,c=Math.abs(Math.cos(a)),s=Math.abs(Math.sin(a));
  return {x:l.x,y:l.y,w:l.w*c+l.h*H/W*s,h:l.h*c+l.w*W/H*s};
}
function smartTextOverlap377(a,b){
  const w=Math.max(0,Math.min(a.x+a.w/2,b.x+b.w/2)-Math.max(a.x-a.w/2,b.x-b.w/2));
  const h=Math.max(0,Math.min(a.y+a.h/2,b.y+b.h/2)-Math.max(a.y-a.h/2,b.y-b.h/2));
  return w*h/Math.max(1e-9,a.w*a.h);
}
function smartTextRegion377(r,box){
  const x0=smartTextClamp377(Math.floor((box.x-box.w/2)*r.w),0,r.w-1),x1=smartTextClamp377(Math.ceil((box.x+box.w/2)*r.w),x0+1,r.w);
  const y0=smartTextClamp377(Math.floor((box.y-box.h/2)*r.h),0,r.h-1),y1=smartTextClamp377(Math.ceil((box.y+box.h/2)*r.h),y0+1,r.h);
  const sx=Math.max(1,Math.floor((x1-x0)/24)),sy=Math.max(1,Math.floor((y1-y0)/18)),values=[];let edge=0,sum=0,sq=0;
  for(let y=y0;y<y1;y+=sy)for(let x=x0;x<x1;x+=sx){const i=y*r.w+x,v=r.lum[i];values.push(v);edge+=r.edge[i];sum+=v;sq+=v*v}
  const n=values.length,mean=sum/n,detail=Math.min(1,(edge/n)*3.0+Math.sqrt(Math.max(0,sq/n-mean*mean))*1.3);
  return {values,detail};
}
function smartTextReadability377(color,values){
  const l=smartTextColor377(color),ratios=values.map(v=>smartTextContrast377(l,v)).sort((a,b)=>a-b);
  return {low:ratios[Math.floor((ratios.length-1)*.12)]||1,median:ratios[Math.floor((ratios.length-1)*.5)]||1};
}
function smartTextBestColor377(color,values){
  const original=smartTextReadability377(color,values);
  if(original.low>=4.5&&/^#[0-9a-f]{6}$/i.test(color||''))return {color,...original};
  return [...new Set([color,'#ffffff','#111827'].filter(c=>/^#[0-9a-f]{6}$/i.test(c||'')))].map(c=>({color:c,...smartTextReadability377(c,values)})).sort((a,b)=>(b.low+.12*b.median)-(a.low+.12*a.median))[0];
}
const smartTextBacked377=new Set(['pill','caption','highlight','boxed','lower','callout']);
const smartTextOutlined377=new Set(['outline','punch','sticker','hollow','neon']);
// Preserve custom colors where they still contrast; only replace unreadable runs.
// Font families, relative sizes, content, layer ID and rotation never change.
function smartTextAccent377(rgb,light){
  if(!rgb)return light?'#ffffff':'#111827';
  // A muted tint/shade of the dominant image hue, not an arbitrary saturated color.
  const neutral=light?255:0,mix=light?.14:.28;
  return '#'+rgb.map(v=>Math.round(v*mix+neutral*(1-mix)).toString(16).padStart(2,'0')).join('');
}
function smartTextColors377(layer,region,template,accent,changed=false){
  let l={...layer,template},values=region.values;
  const backed=smartTextBacked377.has(template),outlined=smartTextOutlined377.has(template);
  if(backed||outlined){
    const current=smartTextColor377(l.color),fill=smartTextColor377(l.fill);
    if(changed||smartTextContrast377(current,fill)<4.5){
      const tint=smartTextAccent377(accent,current<.35);
      l.fill=smartTextContrast377(current,smartTextColor377(tint))>=4.5?tint:current>.35?'#111827':'#ffffff';
    }
    if(backed)values=[smartTextColor377(l.fill)];
  }
  const memo=new Map(),choose=color=>{if(!memo.has(color))memo.set(color,smartTextBestColor377(color,values));return memo.get(color)};
  const primary=choose(l.color);l.color=primary.color;
  if(outlined&&smartTextContrast377(smartTextColor377(l.color),smartTextColor377(l.fill))<4.5)l.fill=smartTextColor377(l.color)>.35?'#111827':'#ffffff';
  let score=primary.low;
  for(const key of ['textRuns','subtitleRuns'])if(Array.isArray(l[key])){
    l[key]=l[key].map(r=>{if(!r.color)return {...r};const c=choose(r.color);score=Math.min(score,c.low);return {...r,color:c.color}});
  }
  return {layer:l,contrast:score};
}
// A finite search over size, position and style. Measure with the very same
// Canvas layout used by export, including mixed-size ranges and pill padding.
function smartTextOptimize377(ctx,layer,raster,W,H,obstacles=[]){
  if(!String(layer.text||'').trim()&&!String(layer.subtitle||'').trim())return null;
  const orig=textSize373(layer.fontSize),short=Math.min(W,H),target=smartTextClamp377(orig,Math.max(8,short*.045),Math.max(8,short*.14));
  const styles=[...new Set([layer.template||'plain',...(smartTextBacked377.has(layer.template)?[]:['pill'])])];
  let best=null;
  ctx.save();
  try{
    for(const template of styles){
      for(const size of [...new Set([orig,target,Math.max(8,Math.min(orig,target)*.82),Math.max(8,Math.min(orig,target)*.64)])]){
        let l={...layer,template,fontSize:textSize373(size)},m=textLayout373(ctx,l);
        l.w=m.width/W;l.h=m.height/H;let box=smartTextBox377(l,W,H);
        const fit=Math.min(1,.92/box.w,.88/box.h);
        if(fit<1){l.fontSize=textSize373(l.fontSize*fit);m=textLayout373(ctx,l);l.w=m.width/W;l.h=m.height/H;box=smartTextBox377(l,W,H)}
        if(box.w>1||box.h>1){const factor=Math.min(.96/box.w,.94/box.h);l.w*=factor;l.h*=factor;box=smartTextBox377(l,W,H)}
        const xmin=box.w/2+Math.min(.035,(1-box.w)/2),xmax=1-xmin,ymin=box.h/2+Math.min(.04,(1-box.h)/2),ymax=1-ymin;
        const clampX=x=>smartTextClamp377(x,xmin,xmax),clampY=y=>smartTextClamp377(y,ymin,ymax);
        const xs=[...new Set([clampX(layer.x),xmin,xmax,.5,clampX(.32),clampX(.68)])],ys=[...new Set([clampY(layer.y),ymin,ymax,.5,clampY(.28),clampY(.72)])];
        for(const x of xs)for(const y of ys){
          const rect={...box,x,y},region=smartTextRegion377(raster,rect),candidate=smartTextColors377(l,region,template,raster.accent,template!==layer.template),c=candidate.layer;
          const backed=smartTextBacked377.has(template),outlined=smartTextOutlined377.has(template);
          const avoidance=obstacles.reduce((v,o)=>Math.max(v,smartTextOverlap377(rect,o)*(o.weight||1)),0);
          const distance=Math.hypot(x-layer.x,y-layer.y),change=template===layer.template?0:.18;
          const sizePenalty=Math.abs(Math.log(Math.max(1,c.fontSize)/Math.max(1,target)))*.16;
          const contrast=Math.min(1,candidate.contrast/4.5),unreadable=Math.max(0,1-contrast);
          // Prefer staying put on a clean region. Backgrounds solve difficult
          // contrast, but are not a substitute for avoiding an important subject.
          const score=contrast-.75*unreadable-region.detail*(backed?.24:outlined?.48:.74)-avoidance*.95-distance*.28-change-sizePenalty;
          if(!best||score>best.score+1e-8)best={score,layer:{...c,x,y,opacity:Math.max(backed?100:95,c.opacity??100)}};
        }
      }
    }
  }finally{ctx.restore()}
  return best?.layer||null;
}
