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
  {id:'caption',label:'Caption bar',font:'bold',color:'#ffffff',fill:'#111111',sample:'Caption'},
  {id:'highlight',label:'Highlight',font:'heavy',color:'#181818',fill:'#f9df58',sample:'LOOK!'},
  {id:'retro',label:'Retro depth',font:'italic',color:'#fff3cd',fill:'#c45137',sample:'RETRO'},
  {id:'neon',label:'Neon glow',font:'bold',color:'#f4ffff',fill:'#20e1ee',sample:'NEON'},
  {id:'hollow',label:'Outline only',font:'heavy',color:'#ffffff',fill:'#23252b',sample:'OUT'},
  {id:'lower',label:'Lower third',font:'bold',color:'#ffffff',fill:'#23344d',sample:'Name',subtitle:'Subtitle'},
  {id:'boxed',label:'Boxed title',font:'bold',color:'#ffffff',fill:'#23344d',sample:'TITLE'},
  {id:'callout',label:'Callout',font:'bold',color:'#ffffff',fill:'#23344d',sample:'NOTE'}
];
const TEXT_EFFECTS373=new Set(['outline','punch','shadow','sticker','caption','highlight','retro','neon','hollow']);
function textFont373(l,size,weight=l.weight||700){return `${l.fontStyle==='italic'?'italic':'normal'} ${weight} ${size}px ${l.font||'system-ui'}`}
function textFontKey373(l){return Object.keys(TEXT_FONTS373).find(k=>{const f=TEXT_FONTS373[k];return (l.font||'system-ui')===f.font&&(l.weight||700)===f.weight&&(l.fontStyle||'normal')===f.fontStyle})||'bold'}
function textPreset373(id){return TEXT_STYLES373.find(s=>s.id===id)||TEXT_STYLES373[0]}
function textSize373(value){return Math.max(8,Math.min(2000,Number(value)||64))}
function textLayout373(ctx,l){
  const size=textSize373(l.fontSize),lines=String(l.text||' ').split('\n'),subtitle=String(l.subtitle||''),subSize=size*.53,step=size*1.18;
  ctx.font=textFont373(l,size);const widths=lines.map(t=>ctx.measureText(t).width);
  ctx.font=textFont373(l,subSize,500);const subWidth=subtitle?ctx.measureText(subtitle).width:0;
  const contentH=size+(lines.length-1)*step+(subtitle?size*.78:0);
  return {size,lines,subtitle,subSize,step,widths,subWidth,width:Math.max(1,...widths,subWidth)+size*.9,height:contentH+size*.64,contentH};
}
// Coordinates are centered on the layer. Scale the entire effect, not individual
// glyphs, to fit the editable bounds (including stroke and shadow).
function paintStyledText373(ctx,l,ww,hh){
  if(!TEXT_EFFECTS373.has(l.template))return false;
  ctx.save();const m=textLayout373(ctx,l),{size,lines,subtitle,subSize,step,widths,subWidth,contentH}=m;
  const scale=Math.min(1,Math.max(1,ww)/m.width,Math.max(1,hh)/m.height);
  ctx.scale(scale,scale);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.lineCap='round';
  const color=l.color||'#ffffff',accent=l.fill||textPreset373(l.template).fill;
  function line(t,y,s,width,weight){
    ctx.font=textFont373(l,s,weight);ctx.fillStyle=color;ctx.strokeStyle=accent;
    const outline=n=>{ctx.lineWidth=s*n;ctx.strokeText(t,0,y)};
    if(l.template==='caption'||l.template==='highlight'){
      ctx.fillStyle=accent;const px=s*.24,py=s*.11,r=l.template==='caption'?s*.12:s*.035;
      ctx.beginPath();ctx.roundRect(-width/2-px,y-s*.5-py,width+2*px,s+2*py,r);ctx.fill();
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
  const start=-contentH/2+size/2;
  lines.forEach((t,i)=>line(t,start+i*step,size,widths[i],l.weight||700));
  if(subtitle)line(subtitle,start+(lines.length-1)*step+size*.78,subSize,subWidth,500);
  ctx.restore();return true;
}
