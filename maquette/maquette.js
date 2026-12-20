/* EVAN Maquette v2 — مدل‌های سه‌بعدی آموزشی (غیر مهندسی). نسبت‌ها تقریبی و ساده‌شده‌اند.
   بهبودها: محیط‌نورپردازی PBR، تکسچر خط‌اتصال/پنل، نازل‌های زنگوله‌ای، اُجیو واقعی، جزئیات رینگ و پیچ. */
(function(){
const T=THREE,SEG=96;
const lathe=(pr,seg=SEG)=>new T.LatheGeometry(pr.map(p=>new T.Vector2(p[0],p[1])),seg);
/* ---- تکسچرهای رویه‌ای ---- */
const _tc={};
function tex(kind,rx,ry){
 const k=kind+'|'+rx+'|'+ry;if(_tc[k])return _tc[k];
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,512,512);
 if(kind==='tank'){ /* بدنهٔ مخزن: درز افقی + درز عمودی + پیچ */
  x.fillStyle='#d9dce4';x.fillRect(0,0,512,5);x.fillStyle='#b9bdc9';x.fillRect(0,5,512,2);
  x.fillStyle='#e3e6ee';for(let i=0;i<512;i+=16){x.beginPath();x.arc(i+8,12,1.6,0,6.3);x.fill()}
  x.fillStyle='#d0d4de';x.fillRect(0,0,3,512);
 }else if(kind==='solar'){ /* سلول‌های خورشیدی */
  x.fillStyle='#1b3a8c';x.fillRect(0,0,512,512);
  const g=x.createLinearGradient(0,0,512,512);g.addColorStop(0,'#2a54c4');g.addColorStop(1,'#12296b');x.fillStyle=g;x.fillRect(0,0,512,512);
  x.strokeStyle='#9fb8ff55';x.lineWidth=2;for(let i=0;i<=512;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.stroke()}
  x.strokeStyle='#c8d6ff33';x.lineWidth=1;for(let i=0;i<=512;i+=16){x.beginPath();x.moveTo(0,i);x.lineTo(512,i);x.stroke()}
  x.strokeStyle='#dfe7ff';x.lineWidth=4;x.strokeRect(2,2,508,508);
 }else if(kind==='foil'){ /* فویل طلایی چروکیده */
  x.fillStyle='#caa24a';x.fillRect(0,0,512,512);
  for(let i=0;i<900;i++){x.fillStyle='rgba('+(200+Math.random()*55|0)+','+(160+Math.random()*60|0)+','+(40+Math.random()*60|0)+',.35)';const w=6+Math.random()*30;x.save();x.translate(Math.random()*512,Math.random()*512);x.rotate(Math.random()*3.14);x.fillRect(0,0,w,2+Math.random()*5);x.restore()}
 }else if(kind==='shield'){ /* سپر ابلیتیو: کاشی‌های شش‌ضلعی/بلوکی */
  x.fillStyle='#4a2f22';x.fillRect(0,0,512,512);x.strokeStyle='#2a1a12';x.lineWidth=3;
  for(let a=0;a<=512;a+=32){x.beginPath();x.moveTo(a,0);x.lineTo(a,512);x.stroke();x.beginPath();x.moveTo(0,a);x.lineTo(512,a);x.stroke()}
  for(let i=0;i<600;i++){x.fillStyle='rgba(255,200,150,'+Math.random()*.08+')';x.fillRect(Math.random()*512,Math.random()*512,10,10)}
 }else if(kind==='brushed'){
  x.fillStyle='#fff';x.fillRect(0,0,512,512);for(let i=0;i<1400;i++){x.strokeStyle='rgba(120,125,140,'+Math.random()*.14+')';x.beginPath();const y=Math.random()*512;x.moveTo(0,y);x.lineTo(512,y);x.stroke()}
 }else if(kind==='cell'){ /* پانل‌های جداکنندهٔ آیرودینامیکی */
  x.fillStyle='#fff';x.fillRect(0,0,512,512);x.fillStyle='#c9ced9';x.fillRect(0,0,512,3);x.fillRect(0,0,3,512);
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=8;t.encoding=T.sRGBEncoding;return _tc[k]=t}
const M=(c,o)=>{o=o||{};const m=new T.MeshStandardMaterial(Object.assign({color:c,metalness:.25,roughness:.42,side:T.DoubleSide,envMapIntensity:1},o));if(m.map&&!o.noTint)m.map.needsUpdate=true;return m};
const lathe_=(pr)=>lathe(pr);
const cyl=(r,y0,y1,c,o)=>{o=Object.assign({},o||{});if(o.panel){const n=Math.max(1,Math.round((y1-y0)/(o.pitch||4)));o.map=tex(o.panel,Math.max(2,Math.round(r*3)),n);delete o.panel;delete o.pitch}return new T.Mesh(lathe([[r,y0],[r,y1]]),M(c,o))};
const cap=(r,y0,y1,c,o)=>new T.Mesh(lathe([[0.001,y0],[r,y0],[r,y1],[0.001,y1]]),M(c,o));
/* پروفایل اُجیو (مخروط دماغه‌ای صاف): شعاع R، طول L، از y0 */
const ogive=(R,y0,L,n=18,rho)=>{rho=rho||(R*R+L*L)/(2*R);const p=[];for(let i=0;i<=n;i++){const x=L*i/n,r=Math.sqrt(Math.max(0,rho*rho-(L-x)*(L-x)))+R-rho;p.push([Math.max(.001,r),y0+x])}return p};
/* پروفایل زنگوله‌ای نازل */
const bell=(rt,re,L,y0,n=14)=>{const p=[];for(let i=0;i<=n;i++){const u=i/n,r=rt+(re-rt)*Math.pow(u,.62);p.push([r,y0-L*u])}return p};
const ring=(r,y,th,c,o)=>{const m=new T.Mesh(new T.TorusGeometry(r,th,10,SEG),M(c,o||{metalness:.5,roughness:.4}));m.rotation.x=Math.PI/2;m.position.y=y;return m};
function part(id,name,desc,obj,o){return Object.assign({id,name,desc,obj,kind:'shell',color:'#cccccc',explode:[0,0,0],at:new T.Vector3()},o||{})}
const hx=n=>'#'+n.toString(16).padStart(6,'0');
/* محیط PBR رویه‌ای (بدون فایل خارجی) */
function envMap(r){const sc=new T.Scene(),g=new T.SphereGeometry(50,32,16),cv=document.createElement('canvas');cv.width=2;cv.height=256;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#9db8ff');gr.addColorStop(.45,'#37456f');gr.addColorStop(.5,'#10131f');gr.addColorStop(1,'#05060c');x.fillStyle=gr;x.fillRect(0,0,2,256);const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;sc.add(new T.Mesh(g,new T.MeshBasicMaterial({map:t,side:T.BackSide})));
 [[30,40,20,3.2],[-35,15,-10,1.4],[0,60,-30,2]].forEach(a=>{const l=new T.Mesh(new T.PlaneGeometry(26,10),new T.MeshBasicMaterial({color:new T.Color(a[3],a[3],a[3]),side:T.DoubleSide}));l.position.set(a[0],a[1],a[2]);l.lookAt(0,0,0);sc.add(l)});
 const p=new T.PMREMGenerator(r),rt=p.fromScene(sc,.02);p.dispose();return rt.texture}

/* ---------- Atlas V 551 ---------- */
function atlas(){
 const P=[],W=0xf2f3f6;
 const core=new T.Group();core.add(cyl(1.9,0,32.5,W,{panel:'tank',pitch:3.6,metalness:.15,roughness:.38}));
 [.4,6,11.7,17.4,23,28.8,32.3].forEach(y=>core.add(ring(1.9,y,.045,0xc7cad4)));
 /* مجرای کابل بیرونی و برچسب خط سیاه */
 const rw=new T.Mesh(new T.BoxGeometry(.18,30,.32),M(0xd8dbe3));rw.position.set(0,16.2,1.97);core.add(rw);
 const sk=cyl(1.905,.0,2.3,0x2e323d,{roughness:.7,metalness:.1});core.add(sk);
 const dome=new T.Mesh(lathe([[.001,.0],[1.7,.0],[1.9,.5]]),M(0x23262f,{metalness:.5,roughness:.6}));core.add(dome);
 P.push(part('core','بوستر هستهٔ مشترک (Common Core Booster)','مرحلهٔ اول با قطر حدود ۳٫۸ متر؛ سوخت نفت‌سفید ممتاز RP-1 و اکسید‌کنندهٔ اکسیژن مایع. بیشتر جرم موشک در لحظهٔ برخاستن همین مرحله است.',core,{explode:[0,-2,0],at:new T.Vector3(0,16,0),color:hx(W)}));
 const bt=new T.Mesh(lathe([[1.9,32.5],[1.98,33.1],[2.2,34],[2.5,35.1],[2.7,36]]),M(W,{map:tex('cell',6,2),metalness:.15,roughness:.4}));
 P.push(part('boat','مبدل بدنه (Boattail)','قسمت مخروطی که قطر ۳٫۸ متری هسته را به قطر ۵ متری فیرینگ می‌رساند.',bt,{explode:[0,3,0],at:new T.Vector3(0,34,0)}));
 const fg=new T.Group(),fp=[[2.7,36],[2.7,50]].concat(ogive(2.7,50,12,16).slice(1));
 const fm=M(W,{transparent:true,opacity:1,map:tex('cell',10,6),metalness:.12,roughness:.35});
 fg.add(new T.Mesh(lathe(fp),fm));
 [0,Math.PI].forEach(a=>{const s=new T.Mesh(new T.BoxGeometry(.05,25.2,.05),M(0x9aa0ae));s.position.set(2.71*Math.cos(a),49,2.71*Math.sin(a));fg.add(s)});
 fg.add(ring(2.7,50,.05,0xaeb4c2));fg.add(ring(2.69,36.4,.05,0xaeb4c2));
 P.push(part('fairing','فیرینگ بار مفید ۵ متری (Payload Fairing)','پوستهٔ دوپارچهٔ آیرودینامیکی که ماهواره را در جو محافظت می‌کند و پس از خروج از جو غلیظ باز و رها می‌شود.',fg,{explode:[0,14,0],at:new T.Vector3(0,50,0),sep:true}));
 const sat=new T.Group();sat.add(cap(1.25,48.3,54,0xd4af37,{metalness:.85,roughness:.28,map:tex('foil',2,2)}));
 [-1,1].forEach(s=>{const sol=new T.Mesh(new T.BoxGeometry(3.4,.08,1.4),M(0xffffff,{map:tex('solar',4,2),metalness:.5,roughness:.3}));sol.position.set(s*3.2,52,0);sat.add(sol);const ar=cyl(.04,0,1.3,0xaaaaaa);ar.rotation.z=Math.PI/2;ar.position.set(s*1.4,52,0);sat.add(ar)});
 const dish=new T.Mesh(lathe([[.001,0],[.25,.04],[.5,.16],[.7,.36]]),M(0xe6e6ea,{metalness:.6}));dish.position.set(0,54,0);sat.add(dish);
 P.push(part('payload','بار مفید (ماهواره/فضاپیما)','نمونهٔ نمادین ماهواره با آرایه‌های خورشیدی. در هر مأموریت، بار مفید متفاوت است.',sat,{kind:'inner',explode:[0,22,0],at:new T.Vector3(0,51,0),color:'#d4af37'}));
 const pa=new T.Group();pa.add(cyl(1.4,47.2,48.3,0x777d8c,{metalness:.7,roughness:.4}),ring(1.4,48.3,.06,0xb7bdca),ring(1.4,47.2,.06,0xb7bdca));
 P.push(part('adapter','آداپتور بار مفید','رابط مکانیکی بین ماهواره و مرحلهٔ فوقانی؛ ماهواره پس از رسیدن به مدار از آن جدا می‌شود.',pa,{kind:'inner',explode:[0,18,0],at:new T.Vector3(0,47.7,0),color:'#777d8c'}));
 const ce=new T.Group();ce.add(cyl(1.52,34.5,47.2,0xaab0bd,{metalness:.85,roughness:.3,map:tex('brushed',4,1)}));[35.2,38,40.6,44,46.8].forEach(y=>ce.add(ring(1.52,y,.035,0x8f95a4,{metalness:.9,roughness:.35})));
 P.push(part('centaur','مرحلهٔ فوقانی سنتور (Centaur)','مرحلهٔ دوم با مخازن فولادی نازک؛ هیدروژن و اکسیژن مایع. می‌تواند بیش از یک بار روشن شود و بار مفید را به مدار دقیق برساند.',ce,{kind:'inner',explode:[0,11,0],at:new T.Vector3(0,41,0),color:'#aab0bd'}));
 const lh=cap(1.42,40.6,47,0x9fe1ff,{transparent:true,opacity:.75,metalness:.1,roughness:.15});P.push(part('lh2','مخزن هیدروژن مایع (سنتور)','مخزن بالایی سنتور؛ هیدروژن بسیار سرد و کم‌چگال، با مخزن اکسیژن دیوارهٔ مشترک دارد.',lh,{kind:'inner',explode:[0,12,0],at:new T.Vector3(0,43.8,0),color:'#9fe1ff'}));
 const lx2=cap(1.42,35.4,40.6,0x6aa6ff,{transparent:true,opacity:.75,metalness:.1,roughness:.15});P.push(part('lox2','مخزن اکسیژن مایع (سنتور)','مخزن پایینی سنتور.',lx2,{kind:'inner',explode:[0,10,0],at:new T.Vector3(0,38,0),color:'#6aa6ff'}));
 const rl=new T.Group();rl.add(new T.Mesh(lathe(bell(.16,.95,2.2,34.4,16)),M(0x3a3f4c,{metalness:.9,roughness:.32})),cyl(.28,34.4,35.2,0x888fa0,{metalness:.9}));rl.position.y=0;
 P.push(part('rl10','موتور RL10 (سنتور)','موتور سوخت مایع با چرخهٔ انبساطی برای مرحلهٔ بالایی؛ بازدهی بالا در خلأ.',rl,{kind:'inner',explode:[0,8,0],at:new T.Vector3(0,34.2,0),color:'#303540'}));
 const ia=new T.Mesh(lathe([[1.9,32.5],[1.82,33],[1.6,34],[1.52,34.5]]),M(0xdddddd,{map:tex('cell',6,1),roughness:.5}));P.push(part('interstage','میان‌مرحله','ساختار اتصال مرحلهٔ اول و سنتور؛ هنگام جداسازی مراحل از آن بهره گرفته می‌شود.',ia,{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,33.5,0)}));
 const lx1=cap(1.74,17.5,32.2,0x6aa6ff,{transparent:true,opacity:.6,metalness:.1,roughness:.2});P.push(part('lox1','مخزن اکسیژن مایع (مرحلهٔ اول)','مخزن بالایی هسته؛ اکسیژن مایع به‌عنوان اکسید‌کننده.',lx1,{kind:'inner',explode:[0,-2,0],at:new T.Vector3(0,25,0),color:'#6aa6ff'}));
 const rp=cap(1.74,2.2,17.3,0xffa94d,{transparent:true,opacity:.6,metalness:.1,roughness:.2});P.push(part('rp1','مخزن سوخت RP-1','مخزن پایینی هسته؛ نفت‌سفید ممتاز.',rp,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,10,0),color:'#ffa94d'}));
 const en=new T.Group();[-.7,.7].forEach(x=>{const g=new T.Group();g.add(new T.Mesh(lathe(bell(.34,1.02,3.6,1.0,16)),M(0x2b2f3a,{metalness:.92,roughness:.3})),new T.Mesh(lathe([[.001,1.0],[.5,1.0],[.5,1.7],[.3,2.1],[.001,2.1]]),M(0x50566a,{metalness:.8,roughness:.35})));g.position.x=x;
  [0,1,2,3].forEach(i=>{const a=i*Math.PI/2,c2=cyl(.05,-2.4,-.4,0x888e9e,{metalness:.9});c2.position.set(.62*Math.cos(a),0,.62*Math.sin(a));g.add(c2)});en.add(g)});
 en.add(new T.Mesh(new T.BoxGeometry(2.8,.28,1.2),M(0x3d4352,{metalness:.8})));en.children[en.children.length-1].position.y=1.6;
 P.push(part('rd180','موتور RD-180','موتور دو‌محفظه‌ای سوخت مایع (ساخت روسیه) که نیروی اصلی مرحلهٔ اول را تأمین می‌کند.',en,{kind:'inner',explode:[0,-9,0],at:new T.Vector3(0,0,0),color:'#2b2f3a'}));
 const sg=new T.Group();for(let i=0;i<5;i++){const a=i/5*6.283+.314,g=new T.Group();
  g.add(new T.Mesh(lathe([[.785,1.2],[.785,20.5]].concat(ogive(.785,20.5,2.9,12).slice(1))),M(0xf0f0f4,{map:tex('cell',4,6),metalness:.12,roughness:.4})),new T.Mesh(lathe(bell(.28,.78,2.0,1.2,12)),M(0x2b2f3a,{metalness:.85,roughness:.35})));
  g.add(ring(.79,10,.03,0xbfc3cf),ring(.79,20.4,.03,0xbfc3cf));
  g.position.set(2.72*Math.cos(a),0,2.72*Math.sin(a));sg.add(g);
  const st=new T.Mesh(new T.BoxGeometry(.14,.14,.9),M(0x8a90a0,{metalness:.8}));st.position.set(2.35*Math.cos(a),19,2.35*Math.sin(a));st.rotation.y=-a;sg.add(st)}
 P.push(part('srb','بوسترهای جامد AJ60A (۵ عدد در مدل ۵۵۱)','پنج بوستر سوخت جامد افزایش تراست در ابتدای پرواز؛ پس از سوختن جدا می‌شوند.',sg,{explode:[0,-4,5],radial:true,sep:true,at:new T.Vector3(2.7,11,0),color:'#e9e9ee'}));
 return {id:'atlas5',height:62,ch:64,cy:31,plumeY:-2.6,P,cam:[58,40,104],tgt:[0,27,0],eventsTL:[
  [0,'T+0 — احتراق موتورها و برخاستن','plume'],[110,'T+1:50 — جداشدن بوسترهای جامد','sep:srb'],[210,'T+3:30 — رهاسازی فیرینگ','sep:fairing'],[250,'T+4:10 — خاموشی هسته و جداشدن مرحلهٔ اول','sep:core,interstage,boat'],[262,'T+4:22 — روشن‌شدن RL10 سنتور','centaur']],
  tmax:300,accel:1}}

/* ---------- Orion ---------- */
function orion(){
 const P=[],W=0xf2f2f4;
 const las=new T.Group();
 las.add(new T.Mesh(lathe(ogive(.5,14,6,14)),M(0xf6f6f8,{roughness:.3})),cyl(.16,10,14,0xcfd3dc,{metalness:.8}));
 [0,1,2,3].forEach(i=>{const a=i*Math.PI/2+Math.PI/4,m=cyl(.26,14.3,16.6,0xb24a3a,{roughness:.5});m.position.set(.5*Math.cos(a),0,.5*Math.sin(a));las.add(m);const n=new T.Mesh(lathe(bell(.06,.2,.5,14.3,6)),M(0x23262f,{metalness:.8}));n.position.set(.5*Math.cos(a),0,.5*Math.sin(a));las.add(n)});
 [0,1,2,3].forEach(i=>{const a=i*Math.PI/2,t=cyl(.045,10,14,0xb0b5c3,{metalness:.9});t.position.set(.42*Math.cos(a),0,.42*Math.sin(a));las.add(t)});
 const abm=cyl(.46,10.6,14.1,0xf3f3f6,{roughness:.35});las.add(abm);las.add(ring(.46,12.2,.03,0xcbd0dc));
 P.push(part('las','سیستم فرار اضطراری (LAS)','در صورت بروز مشکل هنگام پرتاب، کپسول خدمه را به‌سرعت از موشک دور می‌کند؛ پس از عبور از مرحلهٔ خطر جدا می‌شود.',las,{explode:[0,10,0],at:new T.Vector3(0,16,0),sep:true,color:'#f6f6f8'}));
 const bpc=new T.Mesh(lathe([[2.5,6.2],[2.46,7],[2.2,9],[1.7,10.6],[1.2,12],[.8,13],[.5,14]]),M(W,{transparent:true,opacity:.92,roughness:.3,map:tex('cell',8,3)}));
 P.push(part('bpc','پوشش محافظ (BPC)','پوسته‌ای که کپسول را هنگام پرتاب از گرما و آوار محافظت می‌کند و همراه LAS جدا می‌شود.',bpc,{explode:[0,8,0],at:new T.Vector3(0,10,0),sep:true}));
 const cmp=[[2.5,3]],r0=2.5;for(let i=1;i<=6;i++){const a=i/6*(Math.PI*.30);cmp.push([r0*Math.cos(a)*.0+r0-.15*(1-Math.cos(a*2.2)),3+.12*Math.sin(a*5)])}
 const cm=new T.Mesh(lathe([[2.5,3],[2.5,3.25],[2.46,3.55],[2.3,3.85],[1.2,5.6],[.9,6.15],[.9,6.3]]),M(0xd9dde6,{metalness:.55,roughness:.35,map:tex('brushed',3,1)}));
 const hatch=new T.Mesh(new T.CylinderGeometry(.3,.3,.04,24),M(0x9aa0ae,{metalness:.8}));hatch.position.set(.95,6.25,0);hatch.rotation.z=Math.PI/2;
 const cmg=new T.Group();cmg.add(cm);
 [-.5,0,.5].forEach(a=>{const w=new T.Mesh(new T.CircleGeometry(.12,16),M(0x0c1020,{metalness:.9,roughness:.08}));w.position.set(1.5*Math.cos(a+1.3),4.8,1.5*Math.sin(a+1.3));w.lookAt(w.position.x*2,4.8+.7,w.position.z*2);cmg.add(w)});
 P.push(part('crew','کپسول خدمه (Crew Module)','محل استقرار فضانوردان با حجم قابل سکونت حدود ۹ متر مکعب؛ در بازگشت تنها بخشی است که به زمین می‌رسد.',cmg,{explode:[0,5,0],at:new T.Vector3(0,4.8,0),color:'#cfd3dc'}));
 const cab=cap(1.5,3.5,5.2,0x6e8fd8,{transparent:true,opacity:.55,roughness:.15,metalness:.1});P.push(part('cabin','محفظهٔ فشرده (کابین)','فضای تحت‌فشار خدمه با صندلی‌ها و کنترل‌ها.',cab,{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,4.3,0),color:'#6e8fd8'}));
 const par=cap(.7,5.6,6.1,0xff8a3d,{roughness:.6});P.push(part('chute','محفظهٔ چترها','چترهای ترمزی و اصلی برای فرود نرم روی دریا.',par,{kind:'inner',explode:[0,7,0],at:new T.Vector3(0,5.9,0),color:'#ff8a3d'}));
 const hs=new T.Mesh(lathe([[2.5,3],[2.42,2.8],[2.2,2.55],[1.5,2.12],[.8,1.99],[.001,1.95]]),M(0xffffff,{map:tex('shield',6,2),roughness:.95,metalness:.05}));P.push(part('shield','سپر حرارتی','سپر ابلیتیو در برابر گرمای بسیار زیاد بازگشت به جو.',hs,{kind:'inner',explode:[0,1.5,0],at:new T.Vector3(0,2.3,0),color:'#5a3b2a'}));
 const sm=new T.Group();sm.add(cyl(2.5,-2,1.95,0xe8eaef,{metalness:.35,roughness:.38,map:tex('cell',8,3)}));
 const band=cyl(2.52,-.9,.5,0xcaa24a,{metalness:.85,roughness:.3,map:tex('foil',3,1)});sm.add(band);sm.add(ring(2.5,1.9,.05,0xaeb4c2),ring(2.5,-1.95,.05,0xaeb4c2));
 [0,1,2,3].forEach(i=>{const a=i*Math.PI/2,pl=new T.Mesh(new T.BoxGeometry(.06,2.6,1.3),M(0xdfe3ea,{metalness:.6}));pl.position.set(2.62*Math.cos(a),.2,2.62*Math.sin(a));pl.rotation.y=-a;sm.add(pl)});
 P.push(part('esm','ماژول خدمات (ESM)','ساخت اروپایی؛ پیشران، برق، کنترل دما، آب و گاز تنفسی را برای کپسول فراهم می‌کند.',sm,{explode:[0,-3,0],at:new T.Vector3(0,-2,0),color:'#b8bcc8'}));
 const tk=new T.Group();[[-1,0],[1,0],[0,1],[0,-1]].forEach(([x,z])=>{const t=cap(.75,-1.6,1.5,0xffe27a,{transparent:true,opacity:.8,metalness:.2,roughness:.2});t.position.set(x*1.15,0,z*1.15);tk.add(t)});
 P.push(part('tanks','مخازن پیشران','مخازن سوخت و اکسید‌کنندهٔ ماژول خدمات.',tk,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,-2,0),color:'#ffe27a'}));
 const eng=new T.Mesh(lathe(bell(.2,.8,1.5,-2,14)),M(0x2b2f3a,{metalness:.9,roughness:.3}));P.push(part('oms','موتور اصلی ESM','موتور برای اصلاح مسیر و ورود/خروج از مدار ماه.',eng,{kind:'inner',explode:[0,-7,0],at:new T.Vector3(0,-2.7,0),color:'#2b2f3a'}));
 const sa=new T.Group();for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,w=new T.Group();const p=new T.Mesh(new T.BoxGeometry(7.2,.05,1.6),M(0xffffff,{map:tex('solar',6,2),metalness:.55,roughness:.28}));p.position.x=5.2;const bm=cyl(.05,0,2,0xa7acb9,{metalness:.9});bm.rotation.z=Math.PI/2;bm.position.x=1.2;w.add(p,bm);w.rotation.y=a;w.position.y=.1;sa.add(w)}
 P.push(part('solar','آرایه‌های خورشیدی','چهار بال خورشیدی که برق فضاپیما را تأمین می‌کنند.',sa,{explode:[0,-1,0],radial:true,at:new T.Vector3(5,.1,0),color:'#1c3d8f'}));
 return {id:'orion',height:30,ch:26,cy:8.5,P,cam:[28,12,38],tgt:[0,7,0],plumeY:-3.4,eventsTL:[[0,'نمای کپسول بر فراز پرتابگر (پرتابگر SLS در مدل نیست)',''],[190,'T+~3:10 — جداشدن LAS و BPC','sep:las,bpc'],[270,'مرحلهٔ ماموریت — بازشدن آرایه‌های خورشیدی','solar'],[310,'روشن‌شدن موتور اصلی ESM','plume'],[345,'پیش از ورود به جو — جداشدن ESM','sep:esm,tanks,oms,solar']],tmax:360,accel:0}}

/* ---------- PAC-3 MSE / THAAD (نمایی ساده‌شده و غیرمهندسی) ---------- */
function interceptor(kind){
 const P=[],W=0xdfe3ea,L=kind==='pac3'?13:15;
 const prof=kind==='pac3'?[[.001,12],[.38,11.4],[.55,9],[.58,0]]:[[.001,15],[.5,14],[.62,11.5],[.9,9],[.95,0]];
 const sm=pr=>{const p=[];for(let i=0;i<pr.length-1;i++){for(let k=0;k<6;k++){const u=k/6;p.push([pr[i][0]+(pr[i+1][0]-pr[i][0])*u,pr[i][1]+(pr[i+1][1]-pr[i][1])*u])}}p.push(pr[pr.length-1]);return p};
 const body=new T.Mesh(lathe(sm(prof)),M(W,{transparent:true,opacity:1,metalness:.45,roughness:.32,map:tex('brushed',3,2)}));
 P.push(part('skin','پوستهٔ ساختاری','بدنهٔ بیرونی با نسبت‌های نمادین (بدون ابعاد واقعی).',body,{explode:[0,0,0],at:new T.Vector3(0,6,.5),color:hx(W)}));
 const seeker=new T.Mesh(lathe([[.001,12],[.3,11.55],[.3,10.9],[.001,10.9]]),M(0x3a9fd8,{emissive:0x0a2a40,metalness:.3,roughness:.2}));
 P.push(part('seeker',kind==='pac3'?'جستجوگر رادار (Seeker)':'جستجوگر فروسرخ (Seeker)','حسگر انتهایی/جلویی که هدف را برای هدایت نهایی ردیابی می‌کند.',seeker,{kind:'inner',explode:[0,4,0],at:new T.Vector3(0,11.4,0),color:'#3a9fd8'}));
 const gc=cap(.5,9.3,10.8,0xffd46b,{metalness:.4,roughness:.35});P.push(part('guid','رایانهٔ پرواز و هدایت','پردازش داده‌های حسگر و فرمان‌دهی به عملگرها.',gc,{kind:'inner',explode:[0,3,0],at:new T.Vector3(0,10,0),color:'#ffd46b'}));
 const ac=new T.Group();const y0=kind==='pac3'?8.4:8.8;for(let i=0;i<24;i++){const a=i/24*6.283,s=new T.Mesh(new T.SphereGeometry(.05,10,8),M(0xff6a6a,{emissive:0x550000}));s.position.set(.5*Math.cos(a),y0,.5*Math.sin(a));ac.add(s)}
 P.push(part('acs',kind==='pac3'?'موتورک‌های کنترل وضعیت (ACM)':'سامانهٔ تغییر مسیر/وضعیت','ردیف‌های موتورک کوچک برای اصلاح سریع مسیر در مرحلهٔ نهایی.',ac,{kind:'inner',explode:[0,2,0],at:new T.Vector3(0,y0,.5),color:'#ff6a6a'}));
 const mo=cap(kind==='pac3'?.48:.8,.8,kind==='pac3'?8:8.3,0x9b6bff,{transparent:true,opacity:.75,metalness:.2,roughness:.25});P.push(part('motor','موتور جامد','بخش اصلی پیشران؛ مرحلهٔ شتاب‌دهندهٔ پرتاب (مشخصات داخلی نمایش داده نمی‌شود).',mo,{kind:'inner',explode:[0,-1,0],at:new T.Vector3(0,4.5,0),color:'#9b6bff'}));
 const fins=new T.Group();for(let i=0;i<4;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.9,.5);sh.lineTo(.9,1.5);sh.lineTo(0,1.7);sh.lineTo(0,0);const f=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),M(0x8d94a5,{metalness:.7,roughness:.4}));f.position.set(.58,.2,-.025);const g=new T.Group();g.add(f);g.rotation.y=i*Math.PI/2+Math.PI/4;fins.add(g)}
 P.push(part('fins','سطوح کنترل (باله‌ها)','باله‌های انتهایی برای پایداری و فرمان در جو.',fins,{explode:[0,-3,2],radial:true,at:new T.Vector3(1,1,0),color:'#8d94a5'}));
 if(kind==='thaad'){const fl=new T.Mesh(lathe([[.95,.1],[1.2,-.2],[1.5,-.6],[1.7,-.9]]),M(0xb9bfce,{metalness:.6,roughness:.4}));P.push(part('flare','دامنهٔ پایدارساز (Flare)','دامنهٔ مخروطی انتهایی برای پایداری آیرودینامیکی.',fl,{explode:[0,-5,0],at:new T.Vector3(0,-.4,0),color:'#b9bfce'}))}
 return {id:kind,height:L,ch:L+2,cy:L/2-.5,plumeY:0,P,cam:[10,7,18],tgt:[0,L/2-1,0],eventsTL:kind==='thaad'?[[0,'T+0 — پرتاب عمودی','plume'],[60,'پایان کار موتور و جداشدن بوستر','sep:motor,fins,flare'],[90,'مرحلهٔ بدون پیشران (Coast)','']]:[[0,'T+0 — پرتاب عمودی','plume'],[60,'پایان کار موتور','']],tmax:120,accel:0}}

/* ---------- Sputnik 1 (PS-1) — مقیاس مدل: هر واحد ≈ ۱۰ سانتی‌متر ---------- */
function sputnik(){
 const P=[],R=2.9,cy=28,AL=0xe4e8ef,pol={metalness:1,roughness:.1,envMapIntensity:1.4};
 const hemi=(top)=>{const g=new T.Group();const m=new T.Mesh(new T.SphereGeometry(R,96,48,0,Math.PI*2,top?0:Math.PI/2,Math.PI/2),M(AL,pol));m.position.y=cy;g.add(m);return g};
 P.push(part('hemi_top','نیم‌کرهٔ بالایی (پوستهٔ آلیاژ آلومینیوم)','پوستهٔ صیقلی کره، به قطر ۵۸ سانتی‌متر در مقیاس واقعی. دو نیم‌کره با پیچ به هم بسته می‌شدند و داخل آن با نیتروژن تحت‌فشار پر بود.',hemi(true),{explode:[0,7,0],at:new T.Vector3(0,cy+1.5,0),color:'#e4e8ef'}));
 P.push(part('hemi_bot','نیم‌کرهٔ پایینی (پوستهٔ آلیاژ آلومینیوم)','نیم‌کرهٔ دوم که آنتن‌ها روی لبهٔ آن نصب بودند.',hemi(false),{explode:[0,-4,0],at:new T.Vector3(0,cy-1.5,0),color:'#e4e8ef'}));
 const sm=new T.Group();sm.add((()=>{const t=new T.Mesh(new T.TorusGeometry(R+.01,.04,10,96),M(0x9aa1b0,{metalness:.9,roughness:.3}));t.rotation.x=Math.PI/2;t.position.y=cy;return t})());
 for(let i=0;i<36;i++){const a=i/36*Math.PI*2,b=new T.Mesh(new T.SphereGeometry(.075,12,8),M(0xb9bfcc,{metalness:.95,roughness:.2}));b.position.set((R+.03)*Math.cos(a),cy,(R+.03)*Math.sin(a));sm.add(b)}
 P.push(part('seam','درز و پیچ‌های اتصال','در مدل نمادین، ۳۶ پیچ دو نیم‌کره را به هم می‌بندد و درز با واشر آب‌بندی می‌شد تا نیتروژن درون ماهواره نشت نکند.',sm,{explode:[0,2,0],at:new T.Vector3(R,cy,0),color:'#9aa1b0'}));
 const an=new T.Group();for(let i=0;i<4;i++){const az=i*Math.PI/2+Math.PI/4,L=i%2?29:24,g=new T.Group();g.rotation.y=az;g.position.y=cy-.8;
  const rg=new T.CylinderGeometry(.06,.045,L,10);rg.translate(0,-L/2,0);const rod=new T.Mesh(rg,M(0xcfd4de,{metalness:.9,roughness:.2}));rod.rotation.z=.61;rod.position.x=2.78;g.add(rod);
  const base=new T.Mesh(new T.SphereGeometry(.17,16,12),M(0x8f96a6,{metalness:.9,roughness:.3}));base.position.x=2.78;g.add(base);an.add(g)}
 P.push(part('ant','آنتن‌های شلاقی (۴ عدد)','دو آنتن به طول حدود ۲٫۴ متر و دو آنتن به طول حدود ۲٫۹ متر؛ پس از جداشدن از موشک باز می‌شدند و سیگنال رادیویی را در همهٔ جهت‌ها پخش می‌کردند.',an,{explode:[0,-5,0],radial:true,at:new T.Vector3(3.5,cy-5,0),color:'#cfd4de'}));
 const bt=new T.Group();[[0,-1.2,.9],[.85,-1.2,-.55],[-.85,-1.2,-.55]].forEach(p=>{const b=new T.Mesh(new T.BoxGeometry(1.3,.9,1.3),M(0xb7bdc9,{metalness:.7,roughness:.35}));b.position.set(p[0],cy+p[1],p[2]);bt.add(b);const t=new T.Mesh(new T.BoxGeometry(.2,.1,.2),M(0xd34a3a));t.position.set(p[0],cy+p[1]+.5,p[2]);bt.add(t)});
 P.push(part('batt','باتری‌های نقره–روی','سه بستهٔ باتری نقره–روی که حدود ۵۱ کیلوگرم از جرم ماهواره را تشکیل می‌دادند و فرستنده را حدود سه هفته روشن نگه داشتند.',bt,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,cy-1.2,0),color:'#b7bdc9'}));
 const tx=new T.Group();const bx=new T.Mesh(new T.BoxGeometry(1.7,.9,1.7),M(0x2f6b4b,{roughness:.6,metalness:.2}));bx.position.y=cy+.2;tx.add(bx);[-.55,.55].forEach(x=>{const c=new T.Mesh(new T.CylinderGeometry(.14,.14,.5,14),M(0xd4af37,{metalness:.8,roughness:.3}));c.position.set(x,cy+.9,0);tx.add(c)});
 P.push(part('tx','فرستندهٔ رادیویی','فرستنده روی دو بسامد حدود ۲۰٫۰۰۵ و ۴۰٫۰۰۲ مگاهرتز بوق‌های کوتاه پخش می‌کرد؛ رادیوآماتورها در سراسر جهان آن را شنیدند.',tx,{kind:'inner',explode:[0,2.5,0],at:new T.Vector3(0,cy+.3,0),color:'#2f6b4b'}));
 const fn=new T.Group();const hub=new T.Mesh(new T.CylinderGeometry(.18,.18,.25,16),M(0x555b6a,{metalness:.8}));hub.position.y=cy+1.75;fn.add(hub);for(let i=0;i<5;i++){const b=new T.Mesh(new T.BoxGeometry(.9,.03,.22),M(0x8d94a5,{metalness:.8}));b.position.set(0,cy+1.75,0);b.rotation.y=i*Math.PI*2/5;b.translateX(.5);fn.add(b)}
 P.push(part('fan','فن و سنسور دمایی','فن گازِ درون پوسته را به گردش درمی‌آورد و با سنسور دمایی، دمای داخلی ماهواره را در محدودهٔ مجاز نگه می‌داشت.',fn,{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,cy+1.75,0),color:'#8d94a5'}));
 return {id:'sputnik',height:34,ch:36,cy:16.5,plumeY:0,P,cam:[30,22,56],tgt:[0,17,0],eventsTL:[[0,'T+0 — جداشدن از موشک R-7 و ورود به مدار',''],[20,'بازشدن آنتن‌های شلاقی','ant'],[45,'آغاز بوق‌های رادیویی (۲۰٫۰۰۵ و ۴۰٫۰۰۲ مگاهرتز)','beep'],[100,'دوران حدود ۹۶ دقیقه‌ای دور زمین ادامه دارد','']],tmax:120,accel:0}}

const CATALOG={
 sputnik:{id:'sputnik',name:'اسپوتنیک ۱ (Sputnik 1)',en:'USSR — Sputnik 1 (PS-1)',type:'ماهوارهٔ مصنوعی',build:sputnik,
  info:'نخستین ماهوارهٔ مصنوعی زمین؛ ۴ اکتبر ۱۹۵۷ با موشک R-7 از بایکونور پرتاب شد. کره‌ای آلومینیومی صیقلی به قطر حدود ۵۸ سانتی‌متر و جرم حدود ۸۳٫۶ کیلوگرم با چهار آنتن شلاقی؛ حدود سه هفته سیگنال فرستاد و در ژانویهٔ ۱۹۵۸ در جو سوخت.',real:null},
 atlas5:{id:'atlas5',name:'Atlas V 551',en:'ULA Atlas V (Lockheed Martin heritage)',type:'پرتابگر فضایی',build:atlas,
  info:'خانوادهٔ Atlas توسط لاکهید مارتین توسعه یافت و اکنون Atlas V را ULA (سرمایه‌گذاری مشترک لاکهید مارتین و بوئینگ) پرتاب می‌کند. پیکربندی ۵۵۱ یعنی فیرینگ ۵ متری، پنج بوستر جامد و یک موتور سنتور.',
  real:58.3},
 orion:{id:'orion',name:'Orion',en:'Lockheed Martin — Orion Spacecraft',type:'فضاپیمای خدمه‌دار',build:orion,
  info:'فضاپیمای خدمه‌دار ناسا که لاکهید مارتین پیمانکار اصلی آن است؛ ماژول خدمات آن را اروپا (ESA/ایرباس) می‌سازد. در پرتاب بر فراز موشک SLS قرار می‌گیرد.',real:null},
 pac3:{id:'pac3',name:'PAC-3 MSE',en:'Lockheed Martin PAC-3 MSE',type:'رهگیر دفاعی (نمای عمومی)',build:()=>interceptor('pac3'),
  info:'رهگیر دفاع هوایی با روش «برخورد مستقیم». این صفحه فقط ساختار عمومی و غیرمهندسی را نشان می‌دهد؛ ابعاد دقیق، مواد و جزئیات ساخت نمایش داده نمی‌شود.',real:null},
 thaad:{id:'thaad',name:'THAAD Interceptor',en:'Lockheed Martin THAAD',type:'رهگیر دفاعی (نمای عمومی)',build:()=>interceptor('thaad'),
  info:'رهگیر سامانهٔ دفاع موشکی ارتفاع بالا؛ در مدل نمادین بوستر و بخش رهگیری با نسبت‌های تقریبی نشان داده می‌شود. مشخصات فنی و ساخت ارائه نمی‌شود.',real:null}
};

window.MAQ={T,CATALOG,hx,label(txt,o){o=o||{};const c=document.createElement('canvas'),x=c.getContext('2d'),fs=o.fs||44;x.font='700 '+fs+'px Vazirmatn,Tahoma,sans-serif';const w=Math.ceil(x.measureText(txt).width)+20;c.width=w;c.height=fs+18;x.font='700 '+fs+'px Vazirmatn,Tahoma,sans-serif';x.fillStyle='#0b1024cc';x.fillRect(0,0,w,c.height);x.strokeStyle='#8ea0ff';x.strokeRect(1,1,w-2,c.height-2);x.fillStyle=o.color||'#fff';x.textBaseline='middle';x.fillText(txt,10,c.height/2+2);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));const h=o.h||2;s.scale.set(h*w/c.height,h,1);s.renderOrder=10;return s},
 stage(box,o){o=o||{};let r;try{r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){box.innerHTML='<div style="padding:18px;text-align:center;color:#9aa6cf;font:13px/2 Vazirmatn,Tahoma,sans-serif">مرورگر شما WebGL را اجرا نمی‌کند. شتاب سخت‌افزاری (Hardware acceleration) را در تنظیمات مرورگر روشن کنید.</div>';throw e}r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.localClippingEnabled=true;r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;if(o.shadows){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}box.appendChild(r.domElement);
  const sc=new T.Scene();sc.background=new T.Color(0x060814);sc.environment=envMap(r);
  const cam=new T.PerspectiveCamera(40,1,.1,3000);const ctl=new T.OrbitControls(cam,r.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;
  sc.add(new T.HemisphereLight(0xaec4ff,0x1a1d2e,.55));const d=new T.DirectionalLight(0xfff3e0,2.3);d.position.set(40,70,45);if(o.shadows){d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera;c.left=-90;c.right=90;c.top=90;c.bottom=-90;c.near=1;c.far=300;d.shadow.bias=-.0004;d.shadow.normalBias=.06}sc.add(d);const rim=new T.DirectionalLight(0x7f9bff,1.2);rim.position.set(-40,25,-50);sc.add(rim);
  /* ستاره‌ها */
  const sp=new Float32Array(900*3);for(let i=0;i<900;i++){const u=Math.random()*6.283,v=Math.acos(2*Math.random()-1),R=1500;sp[i*3]=R*Math.sin(v)*Math.cos(u);sp[i*3+1]=Math.abs(R*Math.cos(v))*.8+20;sp[i*3+2]=R*Math.sin(v)*Math.sin(u)}
  const sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(sp,3));const stars=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,transparent:true,opacity:.7,depthWrite:false}));sc.add(stars);
  const S={sc,cam,ctl,r,ticks:[],shadows:!!o.shadows};const rs=()=>{const w=box.clientWidth||300,h=box.clientHeight||300;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(rs).observe(box);rs();
  const ck=new T.Clock();r.setAnimationLoop(()=>{const dt=Math.min(ck.getDelta(),.05);S.ticks.forEach(f=>f(ck.elapsedTime,dt));ctl.update();stars.position.copy(cam.position);r.render(sc,cam)});return S}
};
})();
