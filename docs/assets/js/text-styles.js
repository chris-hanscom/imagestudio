'use strict';
// Small, native Canvas text presets. All properties are serializable layer data.
const TEXT_FONTS373={
  bold:{font:'system-ui',weight:700,fontStyle:'normal'},
  regular:{font:'system-ui',weight:400,fontStyle:'normal'},
  heavy:{font:'"Arial Black", Arial, sans-serif',weight:900,fontStyle:'normal'},
  condensed:{font:'Impact, "Arial Narrow", sans-serif',weight:900,fontStyle:'normal'},
  italic:{font:'system-ui',weight:800,fontStyle:'italic'},
  serif:{font:'Georgia',weight:700,fontStyle:'normal'},
  mono:{font:'monospace',weight:700,fontStyle:'normal'}
};
const TEXT_STYLES373=[
  {id:'plain',label:'Plain text',font:'bold',color:'#ffffff',fill:'#23344d',sample:'Title'},
  {id:'title',label:'Title + subtitle',font:'bold',color:'#ffffff',fill:'#23344d',sample:'TITLE',subtitle:'Subtitle'},
  {id:'outline',label:'Bold outline',font:'condensed',color:'#ffffff',fill:'#101015',sample:'BOLD'},
  {id:'punch',label:'Thumbnail pop',font:'heavy',color:'#ffe144',fill:'#121217',sample:'WOW!'},
  {id:'shadow',label:'Drop shadow',font:'heavy',color:'#ffffff',fill:'#111827',sample:'TITLE'},
  {id:'sticker',label:'Sticker',font:'heavy',color:'#e92a47',fill:'#ffffff',sample:'POP!'},
  {id:'pill',label:'Pill',font:'bold',color:'#ffffff',fill:'#2864ce',sample:'NEW'},
  {id:'caption',label:'Caption bar',font:'bold',color:'#ffffff',fill:'#111111',sample:'Caption'},
  {id:'highlight',label:'Highlight',font:'heavy',color:'#181818',fill:'#f9df58',sample:'LOOK!'},
  {id:'retro',label:'Retro depth',font:'italic',color:'#fff3cd',fill:'#c45137',sample:'RETRO'},
  {id:'neon',label:'Neon glow',font:'bold',color:'#f4ffff',fill:'#20e1ee',sample:'NEON'},
  {id:'hollow',label:'Outline only',font:'heavy',color:'#ffffff',fill:'#23252b',sample:'OUT'},
  {id:'lower',label:'Lower third',font:'bold',color:'#ffffff',fill:'#23344d',sample:'Name',subtitle:'Subtitle'},
  {id:'boxed',label:'Boxed title',font:'bold',color:'#ffffff',fill:'#23344d',sample:'TITLE'},
  {id:'callout',label:'Callout',font:'bold',color:'#ffffff',fill:'#23344d',sample:'NOTE'}
];
const TEXT_EFFECTS373=new Set(['outline','punch','shadow','sticker','caption','highlight','retro','neon','hollow','pill']);
function textFont373(l,size,weight=l.weight||700){return `${l.fontStyle==='italic'?'italic':'normal'} ${weight} ${size}px ${l.font||'system-ui'}`}
function textFontKey373(l){return Object.keys(TEXT_FONTS373).find(k=>{const f=TEXT_FONTS373[k];return (l.font||'system-ui')===f.font&&(l.weight||700)===f.weight&&(l.fontStyle||'normal')===f.fontStyle})||'bold'}
function textPreset373(id){return TEXT_STYLES373.find(s=>s.id===id)||TEXT_STYLES373[0]}
function textSize373(value){return Math.max(8,Math.min(2000,Number(value)||64))}
function textLayout373(ctx,l){
  const size=textSize373(l.fontSize),lines=String(l.text||' ').split('\n'),subtitle=String(l.subtitle||''),subSize=size*.53,step=size*1.18;
  // Alphabetic baseline gives a stable relationship to the native in-place input's line box.
  ctx.textBaseline='alphabetic';ctx.font=textFont373(l,size);
  const metrics=lines.map(t=>ctx.measureText(t||' ')),widths=metrics.map(m=>m.width);
  const ascent=(m,s)=>Number.isFinite(m.actualBoundingBoxAscent)&&m.actualBoundingBoxAscent>0?m.actualBoundingBoxAscent:s*.74;
  const descent=(m,s)=>Number.isFinite(m.actualBoundingBoxDescent)?Math.max(0,m.actualBoundingBoxDescent):s*.19;
  const firstA=ascent(metrics[0],size),lastD=descent(metrics.at(-1),size);
  ctx.font=textFont373(l,subSize,500);const subMetric=subtitle?ctx.measureText(subtitle):null,subWidth=subMetric?subMetric.width:0;
  const last=(lines.length-1)*step,boxed=['pill','caption','highlight'].includes(l.template);
  // Tight visual title/subtitle gap, with extra room only when each line has a filled badge.
  const subBaseline=last+lastD+(boxed?size*.36:size*.10)+(subMetric?ascent(subMetric,subSize):0);
  const bottom=subtitle?subBaseline+descent(subMetric,subSize):last+lastD;
  const center=(bottom-firstA)/2,start=-center,subtitleY=subBaseline-center,contentH=bottom+firstA;
  return {size,lines,subtitle,subSize,step,widths,subWidth,start,subtitleY,contentH,
    width:Math.max(1,...widths,subWidth)+size*(boxed?1.05:.9),height:Math.max(size,contentH)+size*.64};
}
function textScale374(m,ww,hh){return Math.min(1,Math.max(1,ww)/m.width,Math.max(1,hh)/m.height)}
// Font metrics also position the native caret overlay without drawing another copy of the text.
function textInputGeometry374(ctx,l,ww,hh,part='text'){
  const m=textLayout373(ctx,l),scale=textScale374(m,ww,hh),sub=part==='subtitle',size=sub?m.subSize:m.size,step=sub?size*1.18:m.step;
  ctx.font=textFont373(l,size,sub?500:l.weight||700);
  const metrics=ctx.measureText('Mg'),a=metrics.fontBoundingBoxAscent??size*.8,d=metrics.fontBoundingBoxDescent??size*.2;
  const baselineFromTop=(step-a-d)/2+a;
  const lines=sub?[m.subtitle]:m.lines,baseline=sub?m.subtitleY:m.start;
  return {scale,size,step,top:baseline-baselineFromTop,width:Math.max(size*(sub?2:1.4),...(sub?[m.subWidth]:m.widths))+size*.2,height:step*lines.length,subtitleY:m.subtitleY};
}
// Coordinates are centered on the layer. Scale the entire effect, not individual
// glyphs, to fit the editable bounds (including stroke and shadow).
function paintStyledText373(ctx,l,ww,hh){
  if(!String(l.text||'').trim()&&!String(l.subtitle||'').trim())return true;
  ctx.save();const m=textLayout373(ctx,l),{size,lines,subtitle,subSize,step,widths,subWidth,start,subtitleY}=m;
  const scale=textScale374(m,ww,hh);
  ctx.scale(scale,scale);ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineJoin='round';ctx.lineCap='round';
  const color=l.color||'#ffffff',accent=l.fill||textPreset373(l.template).fill;
  if(['lower','boxed','callout'].includes(l.template)){
    ctx.fillStyle=accent;ctx.strokeStyle=color;ctx.lineWidth=Math.max(1,l.stroke||1)/scale;
    ctx.beginPath();ctx.rect(-ww/(2*scale),-hh/(2*scale),ww/scale,hh/scale);ctx.fill();if(l.template==='boxed')ctx.stroke();
  }
  function line(t,y,s,width,weight){
    ctx.font=textFont373(l,s,weight);ctx.fillStyle=color;ctx.strokeStyle=accent;
    const outline=n=>{ctx.lineWidth=s*n;ctx.strokeText(t,0,y)};
    if(['caption','highlight','pill'].includes(l.template)){
      if(t.trim()){
        const tm=ctx.measureText(t),a=tm.actualBoundingBoxAscent||s*.74,d=tm.actualBoundingBoxDescent??s*.19;
        ctx.fillStyle=accent;const px=s*(l.template==='pill'?.48:.24),height=Math.max(s*1.12,a+d+s*.24),r=l.template==='pill'?height/2:l.template==='caption'?s*.12:s*.035;
        ctx.beginPath();ctx.roundRect(-width/2-px,y+(d-a)/2-height/2,width+2*px,height,r);ctx.fill();
      }
    }else if(l.template==='outline'||l.template==='punch'){outline(l.template==='punch'?.19:.16)}
    else if(l.template==='shadow'||l.template==='retro'){
      ctx.fillStyle=accent;const depth=l.template==='retro'?6:4;
      for(let i=depth;i>=1;i--){const offset=s*.19*i/depth;ctx.fillText(t,offset,y+offset)}
      if(l.template==='retro')outline(.045);
    }else if(l.template==='sticker'){
      ctx.fillStyle='#242630';ctx.strokeStyle='#242630';ctx.lineWidth=s*.21;ctx.strokeText(t,s*.035,y+s*.065);
      ctx.strokeStyle=accent;outline(.21);
    }else if(l.template==='neon'){
      ctx.shadowColor=accent;ctx.shadowBlur=s*.25*scale;ctx.strokeStyle=accent;outline(.12);ctx.shadowBlur=0;outline(.065);
    }else if(l.template==='hollow'){
      ctx.strokeStyle=accent;outline(.14);ctx.strokeStyle=color;outline(.055);return;
    }
    ctx.fillStyle=color;ctx.fillText(t,0,y);
  }
  lines.forEach((t,i)=>line(t,start+i*step,size,widths[i],l.weight||700));
  if(subtitle)line(subtitle,subtitleY,subSize,subWidth,500);
  ctx.restore();return true;
}

// Proportional text resize around the opposite handle, in image-pixel coordinates.
function resizeTextGeometry374(o,handle,point,w,h){
  const a=(o.angle||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
  const dx=(point[0]-o.x)*w,dy=(point[1]-o.y)*h,px=dx*co+dy*si,py=-dx*si+dy*co;
  const ow=Math.max(1,o.w*w),oh=Math.max(1,o.h*h),sx=handle.includes('e')?1:handle.includes('w')?-1:0,sy=handle.includes('s')?1:handle.includes('n')?-1:0;
  const vx=sx*ow,vy=sy*oh,ax=-vx/2,ay=-vy/2;
  const raw=((px-ax)*vx+(py-ay)*vy)/(vx*vx+vy*vy||1),size=textSize373(o.fontSize);
  const k=Math.max(8/size,Math.min(2000/size,raw));
  const cx=ax+vx*k/2,cy=ay+vy*k/2;
  return {x:o.x+(cx*co-cy*si)/w,y:o.y+(cx*si+cy*co)/h,w:ow*k/w,h:oh*k/h,fontSize:size*k};
}
function textHandleCursor374(handle,angle=0){
  const dirs={e:0,se:45,s:90,sw:135,w:180,nw:225,n:270,ne:315};
  if(!Object.hasOwn(dirs,handle))return 'default';
  return ['ew-resize','nwse-resize','ns-resize','nesw-resize'][((Math.round((dirs[handle]+angle)/45)%4)+4)%4];
}
function textHit374(layers,selected,n,local,handle,w,h){
  const chosen=layers.find(l=>l.id===selected&&l.type==='text'&&l.visible);
  const grip=handle(chosen,n);
  if(grip)return {layer:chosen,handle:grip};
  const layer=[...layers].reverse().find(l=>{
    if(l.type!=='text'||!l.visible)return false;
    const [x,y]=local(l,n);return Math.abs(x)<=l.w*w/2&&Math.abs(y)<=l.h*h/2;
  });
  return {layer,handle:''};
}
