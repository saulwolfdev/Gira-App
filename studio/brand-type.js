// Independent brand renderer. The commercial canvas stays unchanged.
export const brandFields = ["brand-code","brand-font","brand-weight","brand-bg","brand-fg","brand-muted","brand-type","brand-symbol","brand-size","brand-space","brand-leading","brand-symbol-opacity"];
export function renderBrand(canvas, v, layers, capture, width, height) {
  canvas.width=width; canvas.height=height;
  const ctx=canvas.getContext("2d"), u=Math.min(width,height), cx=width/2, cy=height/2;
  const bg=v("brand-bg"), fg=v("brand-fg"), accent=v("accent"), font=v("brand-font"), weight=v("brand-weight");
  const muted=v("brand-muted") || fg;
  const mode=v("brand-type"), symbol=v("brand-symbol"), alpha=Number(v("brand-symbol-opacity"))/100;
  const margin=Math.max(u*.065, width*.04), span=width-2*margin;
  const scale=Number(v("brand-size"))/100, tracking=Number(v("brand-space"))*u/300, leading=Number(v("brand-leading"))/100;
  function rect(name,x,y,w,h,color) {
    ctx.fillStyle=color; ctx.fillRect(x,y,w,h);
    layers?.push({kind:"fill",name,x,y,width:w,height:h,color});
  }
  function measure(content,w,h,size,align="left",bold=weight,spacing=tracking) {
    ctx.textBaseline="top"; ctx.textAlign=align;
    ctx.letterSpacing=spacing+"px";
    const family='"'+font+'", Arial, sans-serif';
    size=Math.max(8,Math.min(size,h*.88));
    do {ctx.font=bold+" "+size+"px "+family; if(ctx.measureText(content).width<=w)break; size-=1;}while(size>8);
    const metrics=ctx.measureText(content);
    return {size,family,top:-(metrics.actualBoundingBoxAscent ?? 0),bottom:metrics.actualBoundingBoxDescent ?? size};
  }
  function text(name,content,x,y,w,h,size,color,align="left",bold=weight,outline=false,spacing=tracking) {
    if(!content)return;
    const measured=measure(content,w,h,size,align,bold,spacing);
    size=measured.size; const family=measured.family;
    const anchor=x+(align==="center"?w/2:align==="right"?w:0);
    ctx.fillStyle=color; ctx.strokeStyle=color; ctx.lineWidth=Math.max(1,u*.003);
    if(outline)ctx.strokeText(content,anchor,y,w);else ctx.fillText(content,anchor,y,w);
    layers?.push({kind:"text",name,x,y,width:w,height:h,size,weight:bold,color,font:family,align,lines:[content],outline,tracking:spacing});
    ctx.letterSpacing="0px";
  }
  rect("Fondo",0,0,width,height,bg);
  // Artwork is a distinct transparent layer; the symbol can be switched or recolored in Studio.
  if(symbol!=="none" && symbol!=="line") {
    const surface=document.createElement("canvas");surface.width=width;surface.height=height;
    const g=surface.getContext("2d");g.strokeStyle=accent;g.lineWidth=Math.max(1,u*.004);g.globalAlpha=alpha;
    const circle=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke();};
    const line=(points)=>{g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
    if(symbol==="radar"){[.16,.26,.37].forEach(r=>circle(cx,cy,u*r));line([[cx,cy-u*.4],[cx,cy+u*.4]]);line([[cx-u*.4,cy],[cx+u*.4,cy]]);}
    if(symbol==="nodes"){for(let i=0;i<5;i++)circle(cx+(i-2)*u*.145,cy+u*.24,u*.043);line([[cx-u*.29,cy+u*.24],[cx+u*.29,cy+u*.24]]);}
    if(symbol==="wave")line([[-.45,0],[-.3,0],[-.24,-.09],[-.17,.13],[-.1,-.26],[0,.28],[.09,-.17],[.17,.1],[.25,-.07],[.32,0],[.45,0]].map(([x,y])=>[cx+x*u,cy+y*u]));
    if(symbol==="trace")for(let i=0;i<3;i++)line([[cx+u*(.13+i*.055),cy+u*.36],[cx+u*(.32+i*.055),cy-u*.36]]);
    ctx.drawImage(surface,0,0);if(layers)capture(surface,"Recurso gráfico",true);
  }
  const small=u*.038;
  text("Marca",v("brand-name"),margin,height*.06,span*.45,u*.075,u*.055,accent,"left","900",false,0);
  text("Código",v("brand-code"),margin,height*.06,span,u*.07,small,muted,"right","500",false,0);
  let lines=v("headline").split("\n").map(s=>s.trim()).filter(Boolean).slice(0,12);
  if(mode==="repeat"&&lines.length===1)lines=Array(3).fill(lines[0]);
  // Lay out measured ink boxes, not arbitrary canvas baselines.
  const region=height*.58, centerY=height*.49;
  const align=mode==="split"||mode==="repeat"?"left":"center";
  const n=Math.max(1,lines.length), split=Math.ceil(n/2);
  const divider=symbol==="line" && lines.length>1;
  const gap=Math.min(region/(n*3),Math.max(u*.018,u*.047*leading));
  const dividerGap=divider?Math.min(region/(n*2),Math.max(gap,u*.045)):gap;
  const gaps=lines.slice(1).map((_,i)=>divider&&i===split-1?dividerGap:gap);
  const available=Math.max(8,region-gaps.reduce((s,v)=>s+v,0));
  const maxSize=Math.max(8,(available-(mode==="clock"?u*.035:0))/n);
  const rows=lines.map((line,i)=>{
    const desired=u*(mode==="clock"?(i===0?.22:i===1?.075:.063):.17)*scale;
    const block=mode==="clock"&&i===1;
    const metrics=measure(line,span*(block?.92:1),region,Math.min(desired,maxSize),align,weight);
    const ink=Math.max(1,metrics.bottom-metrics.top);
    return {line,metrics,block,ink,height:ink+(block?u*.035:0)};
  });
  const total=rows.reduce((s,r)=>s+r.height,0)+gaps.reduce((s,v)=>s+v,0);
  let cursor=centerY-total/2-(symbol==="nodes"?u*.055:0);
  rows.forEach((r,i)=>{
    const {line,metrics,block,ink}=r;
    const y=cursor+(r.height-ink)/2-metrics.top;
    if(block)rect("Bloque de estado",margin,cursor,span,r.height,accent);
    const color=block?bg:mode==="split"&&i>=split?accent:i===lines.length-1&&mode==="center"?accent:fg;
    text("Titular "+(i+1),line,margin,y,span,region,metrics.size,color,align,weight,mode==="repeat"&&i%2===1);
    cursor+=r.height;
    if(divider&&i===split-1){
      const thickness=Math.max(1,u*.0015);
      const blend=(a,b)=>"#"+[1,3,5].map(k=>Math.round(parseInt(a.slice(k,k+2),16)*(1-alpha)+parseInt(b.slice(k,k+2),16)*alpha).toString(16).padStart(2,"0")).join("");
      rect("Divisor",margin,cursor+gaps[i]/2-thickness/2,span,thickness,blend(bg,muted));
    }
    cursor+=gaps[i]||0;
  });
  if(symbol==="line"&&!divider)rect("Divisor",margin,centerY+total/2+gap,span,Math.max(1,u*.0015),muted);
  text("Bajada",v("subtitle"),margin,height*.85,span,height*.055,small,muted,"left","500",false,0);
  text("Pie",v("cta"),margin,height*.90,span,height*.04,u*.030,fg,"left","700",false,0);
  text("Edad","SOLO +18 · CONSUMO RESPONSABLE",margin,height*.95,span,height*.035,u*.019,muted,"left","400",false,0);
}