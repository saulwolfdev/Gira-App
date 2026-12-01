'use strict';
const $=id=>document.getElementById(id), canvas=$('art'), ctx=canvas.getContext('2d');
const templates=[
['Que la noche\nno se corte.','Una nueva forma de seguir la gira.','','Muy pronto'],
['¿Se terminó\nla birra?','La noche todavía tiene mucho por delante.','','Próximamente'],
['Bien fría.','Tu cerveza favorita, en packs.','','Muy pronto'],
['La gira\nsigue.','Packs de 3, 6 o 12.','','Conocé GIRA'],
['Elegí. Pedí.\nSeguí.','Una experiencia simple desde tu celular.','','Próximamente'],
['Se viene\nGIRA.','Delivery nocturno · Zona Norte.','','Muy pronto'],['La noche tiene horario.','Delivery nocturno.','','Consultá disponibilidad'],['GIRA en Zona Norte.','Consultá si llegamos a tu barrio.','','Muy pronto'],['Tu pack favorito.','Consultá disponibilidad de productos.','','GIRA'],['Tres pasos.','Elegí tu pack, indicá tu dirección y confirmá.','','Conocé GIRA'],['Simple y directo.','Consultá los medios de pago disponibles.','','GIRA'],['Que siga la gira.','Guardá este contacto para cuando lo necesites.','','Muy pronto']
];
let product=null, background=null, generation={asset:0,background:0};
const ids=['headline','subtitle','price','cta'];
function preset(){templates[+$('template').value].forEach((v,i)=>$(ids[i]).value=v);draw()}
function wrap(text,max){const lines=[];for(const para of text.split('\n')){let line='';for(const word of para.split(/\s+/)){const next=line?line+' '+word:word;if(ctx.measureText(next).width>max&&line){lines.push(line);line=word}else line=next}lines.push(line)}return lines}
function block(text,x,y,max,size,weight,color,limit){let lines;do{ctx.font=weight+' '+size+'px Roboto, Arial, sans-serif';lines=wrap(text,max);if(lines.length*size*1.1<=limit&&lines.every(l=>ctx.measureText(l).width<=max))break;size-=2}while(size>16);ctx.fillStyle=color;ctx.textBaseline='top';for(const l of lines){ctx.fillText(l,x,y,max);y+=size*1.1}return y}
function cover(img,w,h){const s=Math.max(w/img.width,h/img.height);ctx.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s)}
function draw(){const h=+$('format').value,w=h===630?1200:h===312?820:1080,accent=$('accent').value;canvas.width=w;canvas.height=h;ctx.fillStyle='#080b0b';ctx.fillRect(0,0,w,h);if(background){cover(background,w,h);ctx.fillStyle='#080b0b88';ctx.fillRect(0,0,w,h)}
const g=ctx.createRadialGradient(w*.8,h*.55,0,w*.8,h*.55,w*.75);g.addColorStop(0,accent+Math.round(+$('glow').value*1.3).toString(16).padStart(2,'0'));g.addColorStop(1,accent+'00');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(w*.77,h*.65,440,105,-.55,0,Math.PI*2);ctx.globalAlpha=.4;ctx.stroke();ctx.globalAlpha=1;
if(product){const maxH=h*+$('scale').value/100,s=Math.min(maxH/product.height,w*.85/product.width),pw=product.width*s,ph=product.height*s;ctx.save();ctx.filter='brightness('+$('brightness').value+'%) contrast('+$('contrast').value+'%)';ctx.shadowColor='#0009';ctx.shadowBlur=30;ctx.drawImage(product,w*+$('position').value/100-pw/2,h*.84-ph,pw,ph);ctx.restore()}
if(h<=630){const x=40, max=product?w*.56:w-80;block('GIRA.',x,24,max,h*.16,900,accent,h*.18);const y=block($('headline').value,x,h*.27,max,h*.19,900,'#f7f7f5',h*.36);block($('subtitle').value,x,y+8,max,h*.075,400,'#d7ddd8',h*.17);block($('price').value,x,h*.76,max,h*.09,900,accent,h*.11);block($('cta').value,x,h*.88,max,h*.055,700,'#f7f7f5',h*.07);block('SOLO +18',w-120,h-25,110,16,400,'#a9aeaa',20);return}const compact=product?650:936;const tx=$('layout').value==='right'?w-compact-72:$('layout').value==='center'?(w-compact)/2:72;block('GIRA.',72,64,936,94,900,accent,110);block('DELIVERY NOCTURNO',76,190,936,25,700,'#a9aeaa',40);
const y=block($('headline').value,tx,h*.24,compact,product?110:138,900,'#f7f7f5',h*.35);block($('subtitle').value,tx,y+30,product?480:850,42,400,'#d7ddd8',h*.13);
block($('price').value,tx,h*.73,compact,80,900,accent,h*.1);
ctx.fillStyle=accent;ctx.fillRect(76,h-150,90,6);block($('cta').value,76,h-125,936,42,700,'#f7f7f5',75);block('SOLO PARA MAYORES DE 18 AÑOS',76,h-45,936,20,400,'#a9aeaa',30)}
for(const id of [...ids,'format','accent','scale','position','glow','layout','brightness','contrast'])$(id).addEventListener('input',draw);
$('template').addEventListener('change',preset);
for(const id of ['asset','background'])$(id).addEventListener('change',async e=>{const f=e.target.files[0],v=++generation[id];if(!f)return;try{const img=await createImageBitmap(f);if(v!==generation[id]){img.close();return}if(id==='asset'){product?.close();product=img}else{background?.close();background=img}draw();$('status').textContent='Imagen cargada localmente'}catch{$('status').textContent='No se pudo abrir la imagen'}});
function clear(){generation.asset++;generation.background++;product?.close();background?.close();product=background=null;$('asset').value=$('background').value='';draw()}
$('clear').onclick=clear;$('reset').onclick=()=>{clear();$('accent').value='#caff00';$('scale').value=65;$('position').value=80;$('glow').value=45;preset()};
$('export').onclick=()=>canvas.toBlob(blob=>{if(!blob){$('status').textContent='Error de exportación';return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='gira-'+$('format').value+'-'+Date.now()+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='PNG generado'},'image/png');
preset();
const projectFields=[...ids,'template','format','accent','scale','position','glow','layout','brightness','contrast'];
async function imageData(img){if(!img)return null;const c=document.createElement('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').drawImage(img,0,0);return c.toDataURL('image/png')}
$('save').onclick=async()=>{const data={version:2,fields:Object.fromEntries(projectFields.map(k=>[k,$(k).value])),product:await imageData(product),background:await imageData(background)};const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='gira-project.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('load').onclick=()=>$('project').click();
$('project').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(data.version!==2)throw Error();const decode=async v=>v&&v.startsWith('data:image/png;base64,')?createImageBitmap(await(await fetch(v)).blob()):null;const p=await decode(data.product),b=await decode(data.background);clear();for(const k of projectFields)if(typeof data.fields[k]==='string')$(k).value=data.fields[k];product=p;background=b;draw();$('status').textContent='Proyecto recuperado'}catch{$('status').textContent='Proyecto inválido'}finally{e.target.value=''}};
$('canva').onclick=()=>{window.open('https://www.canva.com/','_blank','noopener');$('export').click();$('status').textContent='Importá el PNG en Canva; la edición por capas permanece en el proyecto GIRA.'};
