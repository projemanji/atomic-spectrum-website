/* EVAN Maquette — مدل‌های سه‌بعدی آموزشی (غیر مهندسی). نسبت‌ها تقریبی و ساده‌شده‌اند. */
(function(){
const T=THREE;
const lathe=(pr,seg=56)=>new T.LatheGeometry(pr.map(p=>new T.Vector2(p[0],p[1])),seg);
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.3,roughness:.5,side:T.DoubleSide},o||{}));
const cyl=(r,y0,y1,c,o)=>{const m=new T.Mesh(lathe([[r,y0],[r,y1]]),M(c,o));return m};
const cap=(r,y0,y1,c,o)=>new T.Mesh(lathe([[0.001,y0],[r,y0],[r,y1],[0.001,y1]]),M(c,o));
function part(id,name,desc,obj,o){return Object.assign({id,name,desc,obj,kind:'shell',color:'#cccccc',explode:[0,0,0],at:new T.Vector3()},o||{})}
const hx=n=>'#'+n.toString(16).padStart(6,'0');

/* ---------- Atlas V 551 ---------- */
function atlas(){
 const P=[],W=0xf4f4f6;
 const core=new T.Group();core.add(cyl(1.9,0,32.5,W));
 P.push(part('core','بوستر هستهٔ مشترک (Common Core Booster)','مرحلهٔ اول با قطر حدود ۳٫۸ متر؛ سوخت نفت‌سفید ممتاز RP-1 و اکسید‌کنندهٔ اکسیژن مایع. بیشتر جرم موشک در لحظهٔ برخاستن همین مرحله است.',core,{explode:[0,-2,0],at:new T.Vector3(0,16,0),color:hx(W)}));
 const bt=new T.Mesh(lathe([[1.9,32.5],[2.7,36]]),M(W));P.push(part('boat','مبدل بدنه (Boattail)','قسمت مخروطی که قطر ۳٫۸ متری هسته را به قطر ۵ متری فیرینگ می‌رساند.',bt,{explode:[0,3,0],at:new T.Vector3(0,34,0)}));
 const fg=new T.Group(),fp=[[2.7,36],[2.7,50],[2.5,54],[1.7,58.5],[.6,61.6],[.001,62]];fg.add(new T.Mesh(lathe(fp),M(W,{transparent:true,opacity:1})));
 P.push(part('fairing','فیرینگ بار مفید ۵ متری (Payload Fairing)','پوستهٔ دوپارچهٔ آیرودینامیکی که ماهواره را در جو محافظت می‌کند و پس از خروج از جو غلیظ باز و رها می‌شود.',fg,{explode:[0,14,0],at:new T.Vector3(0,50,0),sep:true}));
 const sat=new T.Group();sat.add(cap(1.25,48.3,54,0xd4af37,{metalness:.8,roughness:.3}));const sol=new T.Mesh(new T.BoxGeometry(7,.08,1.4),M(0x1c3d8f));sol.position.set(0,52,0);sat.add(sol);
 P.push(part('payload','بار مفید (ماهواره/فضاپیما)','نمونهٔ نمادین ماهواره با آرایه‌های خورشیدی. در هر مأموریت، بار مفید متفاوت است.',sat,{kind:'inner',explode:[0,22,0],at:new T.Vector3(0,51,0),color:'#d4af37'}));
 const pa=cyl(1.4,47.2,48.3,0x777d8c);P.push(part('adapter','آداپتور بار مفید','رابط مکانیکی بین ماهواره و مرحلهٔ فوقانی؛ ماهواره پس از رسیدن به مدار از آن جدا می‌شود.',pa,{kind:'inner',explode:[0,18,0],at:new T.Vector3(0,47.7,0),color:'#777d8c'}));
 const ce=new T.Group();ce.add(cyl(1.52,34.5,47.2,0xaab0bd,{metalness:.7,roughness:.35}));
 P.push(part('centaur','مرحلهٔ فوقانی سنتور (Centaur)','مرحلهٔ دوم با مخازن فولادی نازک؛ هیدروژن و اکسیژن مایع. می‌تواند بیش از یک بار روشن شود و بار مفید را به مدار دقیق برساند.',ce,{kind:'inner',explode:[0,11,0],at:new T.Vector3(0,41,0),color:'#aab0bd'}));
 const lh=cap(1.42,40.6,47,0x9fe1ff,{transparent:true,opacity:.75});P.push(part('lh2','مخزن هیدروژن مایع (سنتور)','مخزن بالایی سنتور؛ هیدروژن بسیار سرد و کم‌چگال، با مخزن اکسیژن دیوارهٔ مشترک دارد.',lh,{kind:'inner',explode:[0,12,0],at:new T.Vector3(0,43.8,0),color:'#9fe1ff'}));
 const lx2=cap(1.42,35.4,40.6,0x6aa6ff,{transparent:true,opacity:.75});P.push(part('lox2','مخزن اکسیژن مایع (سنتور)','مخزن پایینی سنتور.',lx2,{kind:'inner',explode:[0,10,0],at:new T.Vector3(0,38,0),color:'#6aa6ff'}));
 const rl=new T.Mesh(lathe([[.12,34],[.35,33.5],[.75,32.6],[.95,31.9]]),M(0x303540,{metalness:.8}));rl.position.y=2.4;
 P.push(part('rl10','موتور RL10 (سنتور)','موتور سوخت مایع با چرخهٔ انبساطی برای مرحلهٔ بالایی؛ بازدهی بالا در خلأ.',rl,{kind:'inner',explode:[0,8,0],at:new T.Vector3(0,34.2,0),color:'#303540'}));
 const ia=new T.Mesh(lathe([[1.9,32.5],[1.52,34.5]]),M(0xdddddd));P.push(part('interstage','میان‌مرحله','ساختار اتصال مرحلهٔ اول و سنتور؛ هنگام جداسازی مراحل از آن بهره گرفته می‌شود.',ia,{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,33.5,0)}));
 const lx1=cap(1.74,17.5,32.2,0x6aa6ff,{transparent:true,opacity:.6});P.push(part('lox1','مخزن اکسیژن مایع (مرحلهٔ اول)','مخزن بالایی هسته؛ اکسیژن مایع به‌عنوان اکسید‌کننده.',lx1,{kind:'inner',explode:[0,-2,0],at:new T.Vector3(0,25,0),color:'#6aa6ff'}));
 const rp=cap(1.74,2.2,17.3,0xffa94d,{transparent:true,opacity:.6});P.push(part('rp1','مخزن سوخت RP-1','مخزن پایینی هسته؛ نفت‌سفید ممتاز.',rp,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,10,0),color:'#ffa94d'}));
 const en=new T.Group();[-.7,.7].forEach(x=>{const b=new T.Mesh(lathe([[.2,1.6],[.45,.8],[.9,-1.6],[1.0,-2.6]]),M(0x2b2f3a,{metalness:.85,roughness:.35}));b.position.x=x;en.add(b)});
 P.push(part('rd180','موتور RD-180','موتور دو‌محفظه‌ای سوخت مایع (ساخت روسیه) که نیروی اصلی مرحلهٔ اول را تأمین می‌کند.',en,{kind:'inner',explode:[0,-9,0],at:new T.Vector3(0,0,0),color:'#2b2f3a'}));
 const sg=new T.Group();for(let i=0;i<5;i++){const a=i/5*6.283+.314,g=new T.Group();g.add(new T.Mesh(lathe([[.785,1.2],[.785,20.5],[.6,21.8],[.2,23],[.001,23.3]]),M(0xe9e9ee)),new T.Mesh(lathe([[.3,1.2],[.55,.2],[.8,-.8]]),M(0x2b2f3a)));g.position.set(2.72*Math.cos(a),0,2.72*Math.sin(a));sg.add(g)}
 P.push(part('srb','بوسترهای جامد AJ60A (۵ عدد در مدل ۵۵۱)','پنج بوستر سوخت جامد افزایش تراست در ابتدای پرواز؛ پس از سوختن جدا می‌شوند.',sg,{explode:[0,-4,5],radial:true,at:new T.Vector3(2.7,11,0),sep:true,color:'#e9e9ee'}));
 return {id:'atlas5',height:62,plumeY:-2.6,P,cam:[58,40,104],tgt:[0,27,0],eventsTL:[
  [0,'T+0 — احتراق موتورها و برخاستن','plume'],[110,'T+1:50 — جداشدن بوسترهای جامد','sep:srb'],[210,'T+3:30 — رهاسازی فیرینگ','sep:fairing'],[250,'T+4:10 — خاموشی هسته و جداشدن مرحلهٔ اول','sep:core,interstage,boat'],[262,'T+4:22 — روشن‌شدن RL10 سنتور','centaur']],
  tmax:300,accel:1}}

/* ---------- Orion ---------- */
function orion(){
 const P=[],W=0xf2f2f4;
 const las=new T.Group();las.add(new T.Mesh(lathe([[.5,14],[.5,17],[.001,20]]),M(0xf6f6f8)),cyl(.16,10,14,0xcfd3dc));[0,2.1,4.2].forEach(a=>{const m=cyl(.28,14.3,16.6,0xaa4a3a);m.position.set(.5*Math.cos(a),0,.5*Math.sin(a));las.add(m)});
 P.push(part('las','سیستم فرار اضطراری (LAS)','در صورت بروز مشکل هنگام پرتاب، کپسول خدمه را به‌سرعت از موشک دور می‌کند؛ پس از عبور از مرحلهٔ خطر جدا می‌شود.',las,{explode:[0,10,0],at:new T.Vector3(0,16,0),sep:true,color:'#f6f6f8'}));
 const bpc=new T.Mesh(lathe([[2.5,6.2],[2.2,9],[1.2,12],[.5,14]]),M(W,{transparent:true,opacity:.9}));P.push(part('bpc','پوشش محافظ (BPC)','پوسته‌ای که کپسول را هنگام پرتاب از گرما و آوار محافظت می‌کند و همراه LAS جدا می‌شود.',bpc,{explode:[0,8,0],at:new T.Vector3(0,10,0),sep:true}));
 const cm=new T.Mesh(lathe([[2.5,3],[2.5,3.1],[.9,6.2],[.9,6.3]]),M(0xcfd3dc,{metalness:.5}));P.push(part('crew','کپسول خدمه (Crew Module)','محل استقرار فضانوردان با حجم قابل سکونت حدود ۹ متر مکعب؛ در بازگشت تنها بخشی است که به زمین می‌رسد.',cm,{explode:[0,5,0],at:new T.Vector3(0,4.8,0),color:'#cfd3dc'}));
 const cab=cap(1.5,3.5,5.2,0x6e8fd8,{transparent:true,opacity:.55});P.push(part('cabin','محفظهٔ فشرده (کابین)','فضای تحت‌فشار خدمه با صندلی‌ها و کنترل‌ها.',cab,{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,4.3,0),color:'#6e8fd8'}));
 const par=cap(.7,5.6,6.1,0xff8a3d);P.push(part('chute','محفظهٔ چترها','چترهای ترمزی و اصلی برای فرود نرم روی دریا.',par,{kind:'inner',explode:[0,7,0],at:new T.Vector3(0,5.9,0),color:'#ff8a3d'}));
 const hs=new T.Mesh(lathe([[2.5,3],[2.3,2.55],[1.5,2.1],[.001,1.95]]),M(0x5a3b2a,{roughness:.9}));P.push(part('shield','سپر حرارتی','سپر ابلیتیو در برابر گرمای بسیار زیاد بازگشت به جو.',hs,{kind:'inner',explode:[0,1.5,0],at:new T.Vector3(0,2.3,0),color:'#5a3b2a'}));
 const sm=new T.Group();sm.add(cyl(2.5,-2,1.95,0xb8bcc8,{metalness:.6}));
 P.push(part('esm','ماژول خدمات (ESM)','ساخت اروپایی؛ پیشران، برق، کنترل دما، آب و گاز تنفسی را برای کپسول فراهم می‌کند.',sm,{explode:[0,-3,0],at:new T.Vector3(0,-2,0),color:'#b8bcc8'}));
 const tk=new T.Group();[[-1,0],[1,0],[0,1],[0,-1]].forEach(([x,z])=>{const t=cap(.75,-1.6,1.5,0xffe27a,{transparent:true,opacity:.8});t.position.set(x*1.15,0,z*1.15);tk.add(t)});
 P.push(part('tanks','مخازن پیشران','مخازن سوخت و اکسید‌کنندهٔ ماژول خدمات.',tk,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,-2,0),color:'#ffe27a'}));
 const eng=new T.Mesh(lathe([[.15,-2],[.3,-2.4],[.65,-3.4]]),M(0x2b2f3a,{metalness:.85}));P.push(part('oms','موتور اصلی ESM','موتور برای اصلاح مسیر و ورود/خروج از مدار ماه.',eng,{kind:'inner',explode:[0,-7,0],at:new T.Vector3(0,-2.7,0),color:'#2b2f3a'}));
 const sa=new T.Group();for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4,w=new T.Group();const p=new T.Mesh(new T.BoxGeometry(7.2,.05,1.6),M(0x1c3d8f,{metalness:.6}));p.position.x=5.2;w.add(p);w.rotation.y=a;w.position.y=.1;sa.add(w)}
 P.push(part('solar','آرایه‌های خورشیدی','چهار بال خورشیدی که برق فضاپیما را تأمین می‌کنند.',sa,{explode:[0,-1,0],radial:true,at:new T.Vector3(5,.1,0),color:'#1c3d8f'}));
 return {id:'orion',height:30,P,cam:[28,12,38],tgt:[0,7,0],plumeY:-3.4,eventsTL:[[0,'نمای کپسول بر فراز پرتابگر (پرتابگر SLS در مدل نیست)',''],[190,'T+~3:10 — جداشدن LAS و BPC','sep:las,bpc'],[270,'مرحلهٔ ماموریت — بازشدن آرایه‌های خورشیدی','solar'],[310,'روشن‌شدن موتور اصلی ESM','plume'],[345,'پیش از ورود به جو — جداشدن ESM','sep:esm,tanks,oms,solar']],tmax:360,accel:0}}

/* ---------- PAC-3 MSE (نمایی ساده‌شده و غیرمهندسی) ---------- */
function interceptor(kind){
 const P=[],W=0xdfe3ea,L=kind==='pac3'?13:15;
 const prof=kind==='pac3'?[[.001,12],[.38,11.4],[.55,9],[.58,0]]:[[.001,15],[.5,14],[.62,11.5],[.9,9],[.95,0]];
 const body=new T.Mesh(lathe(prof),M(W,{transparent:true,opacity:1}));
 P.push(part('skin','پوستهٔ ساختاری','بدنهٔ بیرونی با نسبت‌های نمادین (بدون ابعاد واقعی).',body,{explode:[0,0,0],at:new T.Vector3(0,6,.5),color:hx(W)}));
 const seeker=new T.Mesh(lathe([[.001,12],[.3,11.55],[.3,10.9],[.001,10.9]]),M(0x3a9fd8,{emissive:0x0a2a40}));
 P.push(part('seeker',kind==='pac3'?'جستجوگر رادار (Seeker)':'جستجوگر فروسرخ (Seeker)','حسگر انتهایی/جلویی که هدف را برای هدایت نهایی ردیابی می‌کند.',seeker,{kind:'inner',explode:[0,4,0],at:new T.Vector3(0,11.4,0),color:'#3a9fd8'}));
 const gc=cap(.5,9.3,10.8,0xffd46b);P.push(part('guid','رایانهٔ پرواز و هدایت','پردازش داده‌های حسگر و فرمان‌دهی به عملگرها.',gc,{kind:'inner',explode:[0,3,0],at:new T.Vector3(0,10,0),color:'#ffd46b'}));
 const ac=new T.Group();const y0=kind==='pac3'?8.4:8.8;for(let i=0;i<24;i++){const a=i/24*6.283,s=new T.Mesh(new T.SphereGeometry(.05,8,6),M(0xff6a6a,{emissive:0x550000}));s.position.set(.5*Math.cos(a),y0,.5*Math.sin(a));ac.add(s)}
 P.push(part('acs',kind==='pac3'?'موتورک‌های کنترل وضعیت (ACM)':'سامانهٔ تغییر مسیر/وضعیت','ردیف‌های موتورک کوچک برای اصلاح سریع مسیر در مرحلهٔ نهایی.',ac,{kind:'inner',explode:[0,2,0],at:new T.Vector3(0,y0,.5),color:'#ff6a6a'}));
 const mo=cap(kind==='pac3'?.48:.8,.8,kind==='pac3'?8:8.3,0x9b6bff,{transparent:true,opacity:.75});P.push(part('motor','موتور جامد','بخش اصلی پیشران؛ مرحلهٔ شتاب‌دهندهٔ پرتاب (مشخصات داخلی نمایش داده نمی‌شود).',mo,{kind:'inner',explode:[0,-1,0],at:new T.Vector3(0,4.5,0),color:'#9b6bff'}));
 const fins=new T.Group();for(let i=0;i<4;i++){const f=new T.Mesh(new T.BoxGeometry(.04,1.5,1.2),M(0x8d94a5));f.position.set(.58+.4,.9,0);const g=new T.Group();g.add(f);g.rotation.y=i*Math.PI/2+Math.PI/4;fins.add(g)}
 P.push(part('fins','سطوح کنترل (باله‌ها)','باله‌های انتهایی برای پایداری و فرمان در جو.',fins,{explode:[0,-3,2],radial:true,at:new T.Vector3(1,1,0),color:'#8d94a5'}));
 if(kind==='thaad'){const fl=new T.Mesh(lathe([[.95,.1],[1.7,-.9]]),M(0xb9bfce));P.push(part('flare','دامنهٔ پایدارساز (Flare)','دامنهٔ مخروطی انتهایی برای پایداری آیرودینامیکی.',fl,{explode:[0,-5,0],at:new T.Vector3(0,-.4,0),color:'#b9bfce'}))}
 return {id:kind,height:L,plumeY:0,P,cam:[10,7,18],tgt:[0,L/2-1,0],eventsTL:kind==='thaad'?[[0,'T+0 — پرتاب عمودی','plume'],[60,'پایان کار موتور و جداشدن بوستر','sep:motor,fins,flare'],[90,'مرحلهٔ بدون پیشران (Coast)','']]:[[0,'T+0 — پرتاب عمودی','plume'],[60,'پایان کار موتور','']],tmax:120,accel:0}}

const CATALOG={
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
 stage(box,o){o=o||{};const r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.localClippingEnabled=true;box.appendChild(r.domElement);const sc=new T.Scene();sc.background=new T.Color(0x060814);const cam=new T.PerspectiveCamera(42,1,.1,2000);const ctl=new T.OrbitControls(cam,r.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;
  sc.add(new T.AmbientLight(0xffffff,.65));const d=new T.DirectionalLight(0xffffff,1.1);d.position.set(30,60,40);sc.add(d);const p=new T.PointLight(0x8fa6ff,.8);p.position.set(-30,10,-20);sc.add(p);
  const S={sc,cam,ctl,r,ticks:[]};const rs=()=>{const w=box.clientWidth||300,h=box.clientHeight||300;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(rs).observe(box);rs();
  const ck=new T.Clock();r.setAnimationLoop(()=>{const dt=Math.min(ck.getDelta(),.05);S.ticks.forEach(f=>f(ck.elapsedTime,dt));ctl.update();r.render(sc,cam)});return S}
};
})();
