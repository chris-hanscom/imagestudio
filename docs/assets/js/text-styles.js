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
  {id:'editorial',label:'Editorial',font:'serif',color:'#ffffff',fill:'#23344d',sample:'Editorial'},
  {id:'rule',label:'Accent title',font:'bold',color:'#ffffff',fill:'#f4ba46',sample:'TITLE',subtitle:'Subtitle'},
  {id:'title',label:'Title + subtitle',font:'bold',color:'#ffffff',fill:'#23344d',sample:'TITLE',subtitle:'Subtitle'},
  {id:'outline',label:'Bold outline',font:'condensed',color:'#ffffff',fill:'#101015',sample:'BOLD'},
  {id:'punch',label:'Thumbnail pop',font:'heavy',color:'#ffe144',fill:'#121217',sample:'WOW!'},
  {id:'shadow',label:'Drop shadow',font:'heavy',color:'#ffffff',fill:'#111827',sample:'TITLE'},
  {id:'sticker',label:'Sticker',font:'heavy',color:'#e92a47',fill:'#ffffff',sample:'POP!'},
  {id:'pill',label:'Pill',font:'bold',color:'#ffffff',fill:'#2864ce',sample:'NEW\nEVERY DAY'},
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
// Use image pixels, never the displayed zoom or the previous photograph.
function defaultTextSize376(w,h){
  const short=Math.min(Number(w),Number(h));
  return textSize373(Number.isFinite(short)&&short>0?Math.max(8,Math.round(short*.08)):64);
}
// Text ranges are compact UTF-16 intervals. Sizes are relative to the base layer
// size, so project geometry, scaling and Actions preserve typographic hierarchy.
function textRunKey375(part){return part==='subtitle'?'subtitleRuns':'textRuns'}
function textRunStyle375(r){
  const out={};
  if(Number.isFinite(r?.scale)&&r.scale>0)out.scale=Math.max(.004,Math.min(500,r.scale));
  if(typeof r?.color==='string'&&/^#[0-9a-f]{6}$/i.test(r.color))out.color=r.color.toLowerCase();
  if(typeof r?.font==='string'&&Object.hasOwn(TEXT_FONTS373,r.font))out.font=r.font;
  return out;
}
function textRunEqual375(a,b){return a?.scale===b?.scale&&a?.color===b?.color&&a?.font===b?.font}
function normalizeTextRuns375(runs,length){
  if(!Array.isArray(runs))return [];
  const result=[];let end=0;
  for(const r of [...runs].filter(r=>r&&typeof r==='object').sort((a,b)=>a.start-b.start)){
    const a=Math.max(end,0,Math.min(length,Math.trunc(r.start)||0)),b=Math.max(a,Math.min(length,Math.trunc(r.end)||0)),style=textRunStyle375(r);
    if(b<=a||!Object.keys(style).length)continue;
    const last=result.at(-1);if(last&&last.end===a&&textRunEqual375(last,style))last.end=b;
    else result.push({start:a,end:b,...style});end=b;
  }return result;
}
// Complete partition, including unformatted gaps. The caller owns the returned objects.
function textSegments375(runs,length,start=0,end=length){
  const result=[];let p=start;
  for(const r of normalizeTextRuns375(runs,length)){
    const a=Math.max(start,r.start),b=Math.min(end,r.end);if(a>=b)continue;
    if(p<a)result.push({start:p,end:a});result.push({...r,start:a,end:b});p=b;
  }
  if(p<end)result.push({start:p,end});return result;
}
function setTextRange375(l,part,start,end,patch){
  const length=String(l[part]||'').length,key=textRunKey375(part);
  start=Math.max(0,Math.min(length,start));end=Math.max(start,Math.min(length,end));if(end===start)return false;
  const runs=l[key],pieces=[...textSegments375(runs,length,0,start),...textSegments375(runs,length,start,end).map(r=>({...r,...patch})),...textSegments375(runs,length,end,length)];
  const normalized=normalizeTextRuns375(pieces,length);if(normalized.length)l[key]=normalized;else delete l[key];return true;
}
function textSplice375(old,next,selection){
  // Prefer the actual pre-input selection; a prefix/suffix diff handles paste,
  // deletion, native undo and IME replacements when the selection isn't sufficient.
  if(selection){
    const a=selection.start,b=selection.end,insert=next.length-(old.length-(b-a));
    if(insert>=0&&next.slice(0,a)===old.slice(0,a)&&next.slice(a+insert)===old.slice(b))return {start:a,end:b,insert};
    if(a===b&&old.length>next.length){
      const n=old.length-next.length;
      if(selection.type?.includes('Forward')&&next===old.slice(0,a)+old.slice(a+n))return {start:a,end:a+n,insert:0};
      if(a>=n&&next===old.slice(0,a-n)+old.slice(a))return {start:a-n,end:a,insert:0};
      if(next===old.slice(0,a)+old.slice(a+n))return {start:a,end:a+n,insert:0};
    }
  }
  let a=0,b=old.length,c=next.length;while(a<b&&a<c&&old[a]===next[a])a++;
  while(b>a&&c>a&&old[b-1]===next[c-1]){b--;c--}
  return {start:a,end:b,insert:c-a};
}
function updateTextRuns375(l,part,next,selection){
  const old=String(l[part]||''),key=textRunKey375(part);
  if(old===next)return;
  const {start,end,insert}=textSplice375(old,next,selection),delta=insert-(end-start),runs=normalizeTextRuns375(l[key],old.length);
  const inherit=runs.find(r=>r.start<=start&&start<r.end)||runs.find(r=>r.start<start&&start===r.end);
  const pieces=[...textSegments375(runs,old.length,0,start)];
  if(insert&&inherit)pieces.push({start,end:start+insert,...textRunStyle375(inherit)});
  for(const r of textSegments375(runs,old.length,end,old.length))pieces.push({...r,start:r.start+delta,end:r.end+delta});
  l[part]=next;if(runs.length){const normalized=normalizeTextRuns375(pieces,next.length);if(normalized.length)l[key]=normalized;else delete l[key]}
}
function baseTextSize375(l,part){return part==='subtitle'?textSize373(l.fontSize)*.53:textSize373(l.fontSize)}
function resolveTextRun375(l,part,r){
  const base=baseTextSize375(l,part),size=r.scale?textSize373(base*r.scale):base;
  const f=r.font?TEXT_FONTS373[r.font]:{font:l.font||'system-ui',weight:part==='subtitle'?500:l.weight||700,fontStyle:l.fontStyle||'normal'};
  return {...f,size,color:r.color||l.color||'#ffffff'};
}
function textMetrics375(ctx,t,style){
  ctx.font=textFont373(style,style.size);const s=style.size,m=ctx.measureText(t||' '),f=ctx.measureText('Mg');
  const ink=!!t.trim()&&Number.isFinite(m.actualBoundingBoxAscent)&&Number.isFinite(m.actualBoundingBoxDescent)&&(m.actualBoundingBoxAscent>0||m.actualBoundingBoxDescent>0);
  return {width:t?m.width:0,a:ink?Math.max(0,m.actualBoundingBoxAscent):s*.74,d:ink?Math.max(0,m.actualBoundingBoxDescent):s*.19,fa:f.fontBoundingBoxAscent??s*.8,fd:f.fontBoundingBoxDescent??s*.2};
}
function textRows375(ctx,l,part){
  const value=String(l[part]||''),runs=normalizeTextRuns375(l[textRunKey375(part)],value.length);
  let offset=0;
  return value.split('\n').map(t=>{
    const start=offset,end=start+t.length;offset=end+1;
    const chunks=textSegments375(runs,value.length,start,end);
    if(!chunks.length)chunks.push({start,end});
    let x=0,maxSize=0,a=0,d=0,fa=0,fd=0;
    const segments=chunks.map(r=>{
      const style=resolveTextRun375(l,part,r),text=value.slice(r.start,r.end),m=textMetrics375(ctx,text,style),segment={...r,text,style,x,width:m.width};
      x+=m.width;
      if(text.trim()||!t.trim()){maxSize=Math.max(maxSize,style.size);a=Math.max(a,m.a);d=Math.max(d,m.d);fa=Math.max(fa,m.fa);fd=Math.max(fd,m.fd)}
      return segment;
    });
    return {start,end,text:t,segments,width:x,maxSize,a,d,fa,fd,baseline:0,part};
  });
}
// Optical line spacing is measured from visible ink, using the smaller
// adjacent type size. Formatting a line must not leave its old line box behind.
function textGap376(a,b,template,subtitle=false){
  const small=Math.min(a.maxSize,b.maxSize);
  if(template==='caption'||template==='highlight')return .13*(a.maxSize+b.maxSize)+small*.08;
  if(template==='rule'&&subtitle)return a.maxSize*.20+small*.12;
  if(['outline','punch','sticker','neon','hollow'].includes(template))return Math.max(small*.19,(a.maxSize+b.maxSize)*.105+small*.04);
  if(['shadow','retro'].includes(template))return Math.max(small*.19,a.maxSize*.19+small*.07);
  return small*(template==='pill'?.22:subtitle?.16:.19);
}
function textLayout373(ctx,l){
  const size=textSize373(l.fontSize),step=size*1.18,subSize=size*.53,subtitle=String(l.subtitle||'');
  ctx.textBaseline='alphabetic';
  const rows=textRows375(ctx,l,'text'),sub=subtitle?textRows375(ctx,l,'subtitle')[0]:null;
  const first=rows[0],last=rows.at(-1),all=sub?[...rows,sub]:rows;
  for(let i=1;i<all.length;i++){
    const prev=all[i-1],cur=all[i];
    cur.baseline=prev.baseline+prev.d+textGap376(prev,cur,l.template,cur===sub)+cur.a;
  }
  const end=all.at(-1),inkTop=-first.a,inkBottom=end.baseline+end.d;
  const maxSize=Math.max(...all.map(r=>r.maxSize)),pill=l.template==='pill',bars=['caption','highlight'].includes(l.template);
  const pad=pill?.22:bars?.13:0;
  const outerTop=inkTop-first.maxSize*pad,outerBottom=inkBottom+end.maxSize*pad,center=(outerTop+outerBottom)/2;
  for(const r of all){r.baseline-=center;r.left=-r.width/2;r.top=r.baseline-Math.max(r.a,r.fa);r.bottom=r.baseline+Math.max(r.d,r.fd)}
  // Partition the editor hit/selection areas at the space between ink rows,
  // so tightly packed mixed sizes still have independent caret targets.
  for(let i=1;i<all.length;i++){
    const a=all[i-1],b=all[i],boundary=(a.baseline+a.d+b.baseline-b.a)/2;
    a.bottom=Math.min(a.bottom,boundary);b.top=Math.max(b.top,boundary);
  }
  const contentH=inkBottom-inkTop;
  let width=Math.max(1,...all.map(r=>r.width+r.maxSize*.9)),height=contentH+maxSize*.64;
  const m={size,lines:rows.map(r=>r.text),subtitle,subSize,step,widths:rows.map(r=>r.width),subWidth:sub?.width||0,start:first.baseline,subtitleY:sub?.baseline||0,contentH,width,height,rows,sub,all,maxSize};
  if(pill){
    const pills=pillRows375(m);
    m.width=Math.max(...pills.map(p=>p.width))+maxSize*.08;
    m.height=outerBottom-outerTop+maxSize*.08;
  }else if(bars){
    m.width=Math.max(1,...all.map(r=>r.width+r.maxSize*.48))+maxSize*.08;
    m.height=outerBottom-outerTop+maxSize*.08;
  }
  return m;
}
function textScale374(m,ww,hh){return Math.min(1,Math.max(1,ww)/m.width,Math.max(1,hh)/m.height)}
// Keep the original baseline API for uniform and mixed text, used by editor and tests.
function textInputGeometry374(ctx,l,ww,hh,part='text'){
  const m=textLayout373(ctx,l),scale=textScale374(m,ww,hh),sub=part==='subtitle',size=sub?m.subSize:m.size,step=sub?size*1.18:m.step;
  ctx.font=textFont373(l,size,sub?500:l.weight||700);
  const metrics=ctx.measureText('Mg'),a=metrics.fontBoundingBoxAscent??size*.8,d=metrics.fontBoundingBoxDescent??size*.2;
  const rows=sub?(m.sub?[m.sub]:[]):m.rows,baseline=sub?m.subtitleY:m.start;
  const top=rows.length?Math.min(...rows.map(r=>r.top)):baseline-size*.8,bottom=rows.length?Math.max(...rows.map(r=>r.bottom)):baseline+size*.2;
  return {scale,size,step,top:baseline-((step-a-d)/2+a),width:Math.max(size*1.4,...rows.map(r=>r.width))+size*.2,height:step*rows.length,subtitleY:m.subtitleY,rows,layout:m,selectionTop:top,selectionBottom:bottom};
}
// A single contour with rounded convex and concave corners connects all pill lines.
function pillRows375(m){
  const rows=m.all.map(r=>{
    const width=Math.max(r.width,r.maxSize*.32)+r.maxSize*.60;
    return {width,left:-width/2,right:width/2,top:r.baseline-r.a-r.maxSize*.22,bottom:r.baseline+r.d+r.maxSize*.22,size:r.maxSize};
  });
  for(let i=1;i<rows.length;i++){
    const a=m.all[i-1],b=m.all[i],boundary=(a.baseline+a.d+b.baseline-b.a)/2;
    rows[i-1].bottom=boundary;rows[i].top=boundary;
  }
  // Avoid tiny distracting steps: nearly equal lines share one side wall.
  for(let i=0;i<rows.length;){
    let j=i+1,min=rows[i].width,max=min,small=rows[i].size;
    for(;j<rows.length;j++){
      const lo=Math.min(min,rows[j].width),hi=Math.max(max,rows[j].width),s=Math.min(small,rows[j].size);
      if(hi-lo>s*.24)break;
      min=lo;max=hi;small=s;
    }
    for(let k=i;k<j;k++){rows[k].width=max;rows[k].left=-max/2;rows[k].right=max/2}
    i=j;
  }
  return rows;
}
function pillContour375(ctx,rows){
  if(!rows.length)return;
  const first=rows[0],last=rows.at(-1),outer=r=>Math.min(r.size*.32,(r.bottom-r.top)/2,r.width/2);ctx.beginPath();
  if(rows.length===1){ctx.roundRect(first.left,first.top,first.width,first.bottom-first.top,outer(first));ctx.fill();return}
  const points=[{x:first.left,y:first.top,r:outer(first)},{x:first.right,y:first.top,r:outer(first)}];
  for(let i=0;i<rows.length-1;i++){const a=rows[i],b=rows[i+1],r=Math.min(a.size,b.size)*.30;points.push({x:a.right,y:a.bottom,r},{x:b.right,y:a.bottom,r})}
  points.push({x:last.right,y:last.bottom,r:outer(last)},{x:last.left,y:last.bottom,r:outer(last)});
  for(let i=rows.length-1;i>0;i--){const a=rows[i],b=rows[i-1],r=Math.min(a.size,b.size)*.30;points.push({x:a.left,y:a.top,r},{x:b.left,y:a.top,r})}
  // Deduplicate straight edges before rounding; adjacent radii share the available segment.
  let p=points.filter((v,i)=>i===0||v.x!==points[i-1].x||v.y!==points[i-1].y);
  p=p.filter((v,i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];return (v.x-a.x)*(b.y-v.y)!==(v.y-a.y)*(b.x-v.x)});
  for(let i=0;i<p.length;i++){
    const v=p[i],a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],da=Math.hypot(a.x-v.x,a.y-v.y),db=Math.hypot(b.x-v.x,b.y-v.y),r=Math.min(v.r,da/2,db/2);
    const x1=v.x+(a.x-v.x)*r/da,y1=v.y+(a.y-v.y)*r/da,x2=v.x+(b.x-v.x)*r/db,y2=v.y+(b.y-v.y)*r/db;
    if(i===0)ctx.moveTo(x1,y1);else ctx.lineTo(x1,y1);ctx.quadraticCurveTo(v.x,v.y,x2,y2);
  }
  ctx.closePath();ctx.fill();
}
// One renderer for preview, editing, final export and Actions. It draws each
// formatted run on a shared alphabetic baseline and paints effects behind all glyphs.
function paintStyledText373(ctx,l,ww,hh){
  if(!String(l.text||'').trim()&&!String(l.subtitle||'').trim())return true;
  ctx.save();const m=textLayout373(ctx,l),scale=textScale374(m,ww,hh),accent=l.fill||textPreset373(l.template).fill;
  ctx.scale(scale,scale);ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineJoin='round';ctx.lineCap='round';
  if(['lower','boxed','callout'].includes(l.template)){
    ctx.fillStyle=accent;ctx.strokeStyle=l.color||'#ffffff';ctx.lineWidth=Math.max(1,l.stroke||1)/scale;
    ctx.beginPath();
    if(l.template==='callout')ctx.roundRect(-ww/(2*scale),-hh/(2*scale),ww/scale,hh/scale,Math.min(m.size*.3,hh/(4*scale)));
    else ctx.rect(-ww/(2*scale),-hh/(2*scale),ww/scale,hh/scale);
    ctx.fill();if(l.template==='boxed')ctx.stroke();
  }
  if(l.template==='pill'){ctx.fillStyle=accent;pillContour375(ctx,pillRows375(m))}
  if(l.template==='rule'){
    const r=m.rows.at(-1),s=r.maxSize,y=r.baseline+r.d+s*.10,w=Math.max(s*.75,Math.min(r.width,s*2.4)),h=s*.065;
    ctx.fillStyle=accent;ctx.beginPath();ctx.roundRect(-w/2,y,w,h,h/2);ctx.fill();
  }
  for(const r of m.all){
    if(['caption','highlight'].includes(l.template)&&r.text.trim()){
      const px=r.maxSize*.24,height=r.a+r.d+r.maxSize*.26,rad=l.template==='caption'?r.maxSize*.12:r.maxSize*.035;
      ctx.fillStyle=accent;ctx.beginPath();ctx.roundRect(r.left-px,r.baseline+(r.d-r.a)/2-height/2,r.width+2*px,height,rad);ctx.fill();
    }
    const draw=(seg,phase)=>{
      const t=seg.text;if(!t)return;const s=seg.style.size,x=r.left+seg.x+seg.width/2,y=r.baseline,color=seg.style.color;
      ctx.font=textFont373(seg.style,s);ctx.fillStyle=color;ctx.strokeStyle=accent;
      const outline=n=>{ctx.lineWidth=s*n;ctx.strokeText(t,x,y)};
      if(phase==='fill'){if(l.template!=='hollow')ctx.fillText(t,x,y);else{ctx.strokeStyle=color;outline(.055)}return}
      if(l.template==='outline'||l.template==='punch')outline(l.template==='punch'?.19:.16);
      else if(l.template==='shadow'||l.template==='retro'){
        ctx.fillStyle=accent;const depth=l.template==='retro'?6:4;
        for(let i=depth;i>=1;i--){const offset=s*.19*i/depth;ctx.fillText(t,x+offset,y+offset)}
        if(l.template==='retro')outline(.045);
      }else if(l.template==='sticker'){
        ctx.strokeStyle='#242630';ctx.lineWidth=s*.21;ctx.strokeText(t,x+s*.035,y+s*.065);ctx.strokeStyle=accent;outline(.21);
      }else if(l.template==='neon'){ctx.shadowColor=accent;ctx.shadowBlur=s*.25*scale;outline(.12);ctx.shadowBlur=0;outline(.065)}
      else if(l.template==='hollow')outline(.14);
    };
    for(const seg of r.segments)draw(seg,'effect');
    for(const seg of r.segments)draw(seg,'fill');
  }
  ctx.restore();return true;
}
// Exact horizontal caret positions follow measured run advances, not a uniform textarea.
function textCaretX375(ctx,row,index){
  index=Math.max(row.start,Math.min(row.end,index));
  for(const seg of row.segments)if(index<=seg.end){
    ctx.font=textFont373(seg.style,seg.style.size);return row.left+seg.x+(index===seg.end?seg.width:ctx.measureText(seg.text.slice(0,index-seg.start)).width);
  }return row.left+row.width;
}
function textGraphemes375(t){
  if(typeof Intl!=='undefined'&&Intl.Segmenter)return [0,...Array.from(new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(t),s=>s.index+s.segment.length)];
  let pos=0;return [0,...Array.from(t,ch=>pos+=ch.length)];
}
function textIndexAt375(ctx,rows,x,y){
  const distance=r=>Math.max(r.top-y,y-r.bottom,0);
  const row=rows.find(r=>y>=r.top&&y<=r.bottom)||rows.reduce((best,r)=>distance(r)<distance(best)?r:best,rows[0]);if(!row)return 0;
  if(x<=row.left)return row.start;if(x>=row.left+row.width)return row.end;
  const positions=textGraphemes375(row.text);let lo=0,hi=positions.length-1;
  while(lo<hi){const mid=(lo+hi)>>1,a=textCaretX375(ctx,row,row.start+positions[mid]),b=textCaretX375(ctx,row,row.start+positions[mid+1]);if(x<(a+b)/2)hi=mid;else lo=mid+1}
  return row.start+positions[lo];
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
function textPointerAngle377(o,point,w,h){return Math.atan2((point[1]-o.y)*h,(point[0]-o.x)*w)*180/Math.PI}
function rotateTextGeometry377(o,startAngle,point,w,h,snap=false,current=o.angle||0){
  if(Math.hypot((point[0]-o.x)*w,(point[1]-o.y)*h)<1)return current;
  const a=(o.angle||0)+textPointerAngle377(o,point,w,h)-startAngle;
  const angle=snap?Math.round(a/15)*15:a;
  return Math.round((((angle+180)%360+360)%360-180)*10)/10;
}
function textHandleCursor374(handle,angle=0){
  if(handle==='rotate')return 'grab';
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
