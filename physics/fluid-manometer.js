/* EVAN · فیزیک: سانتی‌متر جیوه، مانومتر، بارومتر، مانومتر دو مایع، مانومتر سه مایع */
(function(){
const {T,add,lab,std,box,col,arrow,line,f,clamp,glass,liqM,fill,LQ,g,P0,dot}=FL,G='سنجش فشار',PI=Math.PI,hx=c=>'#'+c.toString(16).padStart(6,'0');
const kPa=p=>f(p/1e3,Math.abs(p)<1e4?3:2)+' kPa',view=(d,y,t)=>FL.S.view(d,y,t);
const CMHG=1333.224;
const gasTank=(w,x,y,r,N,txt)=>{add(w,new T.SphereGeometry(r,32,24),glass(0xbfe6ff,.13),x,y,0);const p=FL.pts(w,N,.3,0x9fe8ff);const V=[];for(let i=0;i<N;i++){p.P.set([x+(Math.random()-.5)*r*1.5,y+(Math.random()-.5)*r*1.5,(Math.random()-.5)*r*1.5],i*3);V.push([(Math.random()-.5)*2.4,(Math.random()-.5)*2.4,(Math.random()-.5)*2.4])}p.upd();
 FL.S.ticks.push((t,dt)=>{for(let i=0;i<N;i++){let a=p.P[i*3]-x+V[i][0]*dt,b=p.P[i*3+1]-y+V[i][1]*dt,c=p.P[i*3+2]+V[i][2]*dt;const d=Math.hypot(a,b,c);if(d>r*.85){const n=[a/d,b/d,c/d],q=V[i][0]*n[0]+V[i][1]*n[1]+V[i][2]*n[2];for(let k=0;k<3;k++)V[i][k]-=2*q*n[k];a*=r*.84/d;b*=r*.84/d;c*=r*.84/d}p.P[i*3]=a+x;p.P[i*3+1]=b+y;p.P[i*3+2]=c}p.upd()});
 if(txt)lab(w,txt,x,y+r+.8,0,'#9fe8ff',.7)};
/* ---------- ۱۳) سانتی‌متر جیوه ---------- */
FLUID_TOPICS.push({id:'cmhg',g:G,t:'سانتی‌متر جیوه (cmHg)',
 d:'یکای «سانتی‌متر جیوه» فشار ستون جیوه است: 1 cmHg = ρ_Hg·g·(1 cm) ≈ 1333 Pa. در حالت اول یکاها را تبدیل کنید و در حالت دوم فشار گاز محبوس در لولهٔ کج را بخوانید.',
 c:[{k:'h',l:'فشار (ارتفاع ستون جیوه)',min:0,max:160,val:76,step:1,fmt:v=>v+' cmHg',show:v=>v.m==='u'},{k:'hg',l:'طول ستون جیوهٔ لولهٔ گاز h',min:5,max:30,val:20,step:1,fmt:v=>v+' cm',show:v=>v.m==='g'},{k:'ps',l:'زاویهٔ لوله با افق (دهانه بالا +)',min:-90,max:90,val:90,step:5,fmt:v=>v+'°',show:v=>v.m==='g'}],
 s:[{k:'m',l:'حالت',o:[['u','تبدیل یکاها'],['g','گاز محبوس با ستون جیوه (فشار هوا = 76 cmHg)']],val:'u'}],
 b(w,v){
  if(v.m==='u'){const h=+v.h,sc=.06,P=h*CMHG;
   add(w,new T.CylinderGeometry(3,3,1.4,48,1,true),glass(0xdff3ff,.16),0,-.5,0);fill(w,0,-1.2,.05,2.9,LQ.hg.c,0,.9);
   FL.tube(w,0,0,10.2,.5);add(w,new T.SphereGeometry(.5,24,12,0,2*PI,0,PI/2),glass(),0,10.2,0);fill(w,0,0,h*sc,.43,LQ.hg.c,0,.95);
   FL.ruler(w,-4,0,9.6,.6,2,i=>String(i*10),0);lab(w,'cmHg',-4.2,10.4,0,'#9deaff',.6);line(w,[[-4,76*sc,0],[1,76*sc,0]],0xffb27a,true);lab(w,'۷۶ cmHg = 1 atm',3.4,76*sc+.4,0,'#ffb27a',.55);
   const rows=[['Pa',P,0],['kPa',P/1e3,3],['atm',P/P0,4],['bar',P/1e5,4],['mmHg = torr',h*10,1],['psi',P/6894.757,2],['متر آب (4 °C)',P/9806.65,3]];
   rows.forEach((r,i)=>lab(w,r[0]+' = '+(r[0]==='Pa'?f(r[1],0):f(r[1],r[2])),8,9-i*1.3,0,i===2?'#ffb27a':'#cdd6f6',.75));
   view(27,.12,4.2);
   return`<b>${f(h,0)} cmHg</b> = ${f(h*10,0)} mmHg = <b>${f(P,0)} Pa</b> = ${f(P/P0,3)} atm = ${f(P/1e5,3)} bar<br>رابطه: P = ρ<sub>Hg</sub> g h = 13595×9.807×(${f(h/100,2)} m) ⇒ 1 cmHg ≈ <b>1333.2 Pa</b> (≈ 1.333 kPa)<br>در حل مسئله‌های لوله و گاز، «cmHg» را مستقیم جمع و تفریق می‌کنیم و فقط در پایان به Pa تبدیل می‌کنیم.`}
  const h=+v.hg,ps=+v.ps*PI/180,Pg=76+h*Math.sin(ps),L0=20,La=L0*76/Pg,sc=.1,Lt=70;
  const grp=new T.Group();grp.position.set(0,5,0);grp.rotation.z=ps;w.add(grp);
  const A=add(grp,new T.CylinderGeometry(.5,.5,Lt*sc,32,1,true),glass(),0,0,0);A.rotation.z=PI/2;add(grp,new T.SphereGeometry(.5,24,12,0,2*PI,0,PI/2),glass(),-Lt*sc/2,0,0).rotation.z=PI/2;
  const x0=-Lt*sc/2;const cAir=add(grp,new T.CylinderGeometry(.44,.44,La*sc,32),new T.MeshPhysicalMaterial({color:0x9fe8ff,transparent:true,opacity:.3,depthWrite:false}),x0+La*sc/2,0,0);cAir.rotation.z=PI/2;
  const cHg=add(grp,new T.CylinderGeometry(.44,.44,h*sc,32),liqM(LQ.hg.c,.97),x0+La*sc+h*sc/2,0,0);cHg.rotation.z=PI/2;
  lab(w,'هوای محبوس: L = '+f(La,1)+' cm',-4.6,8.9,0,'#9fe8ff',.65);lab(w,'ستون جیوه h = '+h+' cm',4.6,8.9,0,'#ddd',.65);
  arrow(w,[7.2,8.2,0],[-1,0,0],1.6,0xff9a4d);lab(w,'P₀ = 76 cmHg',8.3,8.9,0,'#ffb27a',.6);
  const ang=Math.round(ps*180/PI);dot(w,0,5,0,0xffffff,.1);
  view(24,.1,5);
  return`زاویهٔ لوله ψ = <b>${ang}°</b> (دهانهٔ لوله ${ang>0?'رو به بالا':ang<0?'رو به پایین':'افقی'}) · فشار هوا 76 cmHg<br>فشار گاز محبوس: P = P₀ + h sinψ = 76 + ${h}×sin(${ang}°) = <b>${f(Pg,1)} cmHg</b> = ${f(Pg*CMHG/1e3,2)} kPa<br>قانون بویل (T ثابت): P·L = ثابت؛ با L₀ = 20 cm در فشار 76 cmHg ⇒ L = 20×76/${f(Pg,1)} = <b>${f(La,1)} cm</b><br>${ang===90?'دهانه بالا: وزن جیوه به فشار گاز می‌افزاید.':ang===-90?'دهانه پایین: گاز فشار کمتری دارد و منبسط می‌شود.':ang===0?'افقی: P = P₀، ستون جیوه نیروی وزنی در راستای لوله ندارد.':'مؤلفهٔ وزن جیوه در راستای لوله = h sinψ.'}`},
 n:'فرض‌ها: دما ثابت، گاز ایده‌آل، قطر لوله یکنواخت و لولهٔ به‌قدر کافی بلند (جیوه بیرون نمی‌ریزد). ۱ cm لوله = ۰٫۱ واحد.',
 th:`<div class="th"><h4>سانتی‌متر جیوه و گاز محبوس</h4><ul><li><b>1 cmHg = ρ g h = 13595×9.807×0.01 ≈ 1333 Pa</b>؛ ‏76 cmHg = 101325 Pa = 1 atm.</li><li>گاز محبوس زیر ستون جیوهٔ ساکن: P<sub>گاز</sub> = P<sub>هوا</sub> ± h sinψ (دهانه بالا +، پایین −).</li><li>در حالت قائم: دهانه بالا P = P₀ + h؛ دهانه پایین P = P₀ − h؛ افقی P = P₀.</li><li>با بویل: P₁L₁ = P₂L₂ برای تبدیل حالت‌ها.</li></ul></div>`});
/* ---------- ۱۴) مانومتر ---------- */
FLUID_TOPICS.push({id:'manometer',g:G,t:'مانومتر',
 d:'مانومتر لولهٔ U حاوی مایع است که فشار گاز را از اختلاف سطح مایع می‌خواند. دو نوع: سر باز (فشار گیج) و سر بسته (فشار مطلق).',
 c:[{k:'P',l:'فشار مطلق گاز',min:30,max:200,val:140,step:5,fmt:v=>v+' kPa'}],
 s:[{k:'t',l:'نوع',o:[['open','سر باز (دهانه رو به هوا)'],['closed','سر بسته (خلأ در بالای شاخه)']],val:'open'},{k:'q',l:'مایع مانومتر',o:FL.LQO(['hg','water','oil','gly']),val:'hg'}],
 b(w,v){const L=LQ[v.q],P=+v.P*1e3,open=v.t==='open',H=10.5,a=2.2,u=FL.U(w,{a,H}),sc=open?5/(100e3/(L.r*g)):6/(200e3/(L.r*g)),dh=(open?P-P0:P)/(L.r*g),D=dh*sc;
  FL.Ubottom(w,u,L.c);const yL=open?4.5-D/2:2.6,yR=open?4.5+D/2:2.6+D;fill(w,-a,0,yL,.39,L.c);fill(w,a,0,yR,.39,L.c);
  add(w,new T.SphereGeometry(.45,24,12,0,2*PI,0,PI/2),glass(),-a,H,0);if(!open)add(w,new T.SphereGeometry(.45,24,12,0,2*PI,0,PI/2),glass(),a,H,0);
  add(w,new T.CylinderGeometry(.22,.22,3.8,16,1,true),glass(),-a-1.9-.0,H-.1,0).rotation.z=PI/2;gasTank(w,-a-5.6,H-.1,1.9,46,'گاز: P = '+f(P/1e3,0)+' kPa');
  line(w,[[-a-1.3,yL,0],[a+1.3,yL,0]],0xff9a4d,true);line(w,[[-a-1.3,yR,0],[a+1.3,yR,0]],0x4dd7ff,true);
  const xr=a+1.6;if(Math.abs(D)>.1){line(w,[[xr,yL,0],[xr,yR,0]],0xffffff);arrow(w,[xr,yL,0],[0,Math.sign(D),0],Math.abs(D)-.04,0xffffff)}lab(w,'Δh = '+(Math.abs(dh)<1?f(dh*100,1)+' cm':f(dh,2)+' m'),xr+2.5,(yL+yR)/2,0,'#fff',.7);
  arrow(w,[-a,yL+1.5,0],[0,-1,0],1.1,0xff9a4d);lab(w,'P',-a-.9,yL+2.1,0,'#ffb27a',.6);
  if(open){arrow(w,[a,yR+1.5,0],[0,-1,0],1.1,0x4dd7ff);lab(w,'P₀',a+.9,yR+2.1,0,'#9fe8ff',.6)}else lab(w,'خلأ',a,H+.8,0,'#d9c8ff',.7);
  view(30,.1,4.8);
  return open?`مانومتر سر باز (${L.n}): گاز در سمت چپ، هوا در سمت راست · P₀ = 101.3 kPa<br>اختلاف سطح: Δh = (P − P₀)/(ρg) = <b>${Math.abs(dh)<1?f(dh*100,1)+' cm':f(dh,2)+' m'}</b> ${dh>=0?'(سطح راست بالاتر: P > P₀)':'(سطح چپ بالاتر: P < P₀)'}<br>فشار گیج = ρgΔh = <b>${kPa(P-P0)}</b> ⇒ P = P₀ + ρgΔh = ${kPa(P)}`:
   `مانومتر سر بسته (${L.n}): بالای شاخهٔ راست خلأ است<br>P = ρgΔh ⇒ Δh = P/(ρg) = <b>${Math.abs(dh)<1?f(dh*100,1)+' cm':f(dh,2)+' m'}</b> — فشار مطلق را مستقیم می‌دهد (بدون نیاز به P₀).<br>اگر مایع مانومتر آب بود، برای 100 kPa ستونی ≈ 10.2 m لازم می‌شد؛ برای همین جیوه به کار می‌رود.`},
 n:'مقیاس ارتفاع‌ها برای هر مایع طوری گرفته شده که در بیشینهٔ فشار تصویر جا بماند؛ ارتفاع واقعی در متن آمده است.',
 th:`<div class="th"><h4>مانومتر لولهٔ U</h4><ul><li><b>سر باز:</b> فشار نقطهٔ هم‌ترازِ دو شاخه برابر است: P = P₀ + ρ g Δh (Δh را از سطح پایین‌تر تا بالاتر می‌گیریم؛ اگر P &lt; P₀ علامت منفی).</li><li><b>سر بسته:</b> P = ρ g Δh (چون فشار بالای شاخهٔ راست ≈ 0).</li><li>مایع سنگین (جیوه) برای فشارهای زیاد؛ مایع سبک (آب، روغن) برای اختلاف فشارهای کوچک و دقت بیشتر.</li></ul></div>`});
/* ---------- ۱۵) بارومتر ---------- */
FLUID_TOPICS.push({id:'barometer',g:G,t:'بارومتر',
 d:'بارومتر فشار هوا را می‌سنجد: بارومتر جیوه‌ای (توریچلی) و بارومتر آنروید. فشار هوای محل را تغییر دهید و هر دو را ببینید.',
 c:[{k:'P',l:'فشار هوا',min:700,max:1050,val:1013,step:1,fmt:v=>v+' hPa'}],
 s:[],
 b(w,v){const P=+v.P,mm=P*100/(13595.1*9.80665)*1e3,sc=.0105,hv=mm*sc,alt=44330*(1-Math.pow(P/1013.25,1/5.255));
  add(w,new T.CylinderGeometry(2.6,2.6,1.4,48,1,true),glass(0xdff3ff,.16),-5.5,-.5,0);fill(w,-5.5,-1.2,.05,2.5,LQ.hg.c,0,.9);
  FL.tube(w,-5.5,0,10,.5);add(w,new T.SphereGeometry(.5,24,12,0,2*PI,0,PI/2),glass(),-5.5,10,0);fill(w,-5.5,0,hv,.43,LQ.hg.c,0,.95);lab(w,'خلأ',-5.5,(hv+10)/2,0,'#d9c8ff',.65);
  FL.ruler(w,-9.6,0,10,.525,2,i=>String(i*50),0);lab(w,'mmHg',-9.5,10.8,0,'#9deaff',.6);line(w,[[-9.6,hv,0],[-5,hv,0]],0xffffff,true);
  const dl=FL.dial(w,4.2,4.8,0,3.6,{min:700,max:1050,major:50,minor:10,unit:'hPa',title:'بارومتر آنروید',zones:[[700,980,'#2a78d6'],[980,1020,'#c9a63a'],[1020,1050,'#3aa86a']]});dl.set(P);
  lab(w,'طوفان/باران',2,8.6,0,'#7fb4ff',.5);lab(w,'تغییر',4.2,9.3,0,'#e7cf6a',.5);lab(w,'صاف',7.1,8.5,0,'#7ee0a1',.5);
  box(w,4.2,.6,0,1,.8,.6,std(0x8a93a8,.8,.3));
  view(30,.1,4.8);
  const wx=P<980?'کم‌فشار: هوای ناپایدار، احتمال ابر و باران':P<1020?'فشار متوسط: هوای متغیر':'پرفشار: هوای پایدار و آسمان صاف';
  return`P = <b>${P} hPa</b> = ${f(P/10,1)} kPa = <b>${f(mm,0)} mmHg</b> = ${f(mm/10,1)} cmHg = ${f(P/1013.25,3)} atm<br>ارتفاع ستون جیوه h = P/(ρg) = <b>${f(mm,0)} mm</b> · ارتفاع تقریبی از سطح دریا (جو استاندارد، ارتفاع‌سنج) ≈ ${f(alt,0)} m<br>${wx}<br>جیوه‌ای: دقیق و مرجع ولی سمی و ثابت؛ آنروید: قابل‌حمل و بدون مایع.`},
 n:'مقیاس: ۱ mmHg = ۰٫۰۱۰۵ واحد. مناطق رنگی آنروید قراردادی‌اند؛ پیش‌بینی هوا به روند تغییر فشار بستگی دارد نه فقط مقدار آن.',
 th:`<div class="th"><h4>بارومتر</h4><ul><li>فشار هوا P = ρ<sub>Hg</sub> g h؛ 1 atm = 101325 Pa = 1013.25 hPa = 760 mmHg.</li><li>با افزایش ارتفاع، فشار تقریباً نمایی کم می‌شود: P ≈ P₀(1 − 2.26×10⁻⁵ z)<sup>5.26</sup>؛ نزدیک سطح دریا حدود ۱ hPa به‌ازای هر ۸ m.</li><li>ارتفاع‌سنج هواپیما یک بارومتر آنروید است که برحسب ارتفاع مدرج شده.</li></ul></div>`});
/* ---------- ۱۶) مانومتر دو مایع ---------- */
const LIGHT=['water','oil','alc'],HEAVY=['hg','gly'];
FLUID_TOPICS.push({id:'manometer-2',g:G,t:'مانومتر دو مایع با چگالی متفاوت',
 d:'در یک شاخه مایع سبک روی مایع سنگین قرار دارد و شاخهٔ دیگر باز است. از اختلاف ارتفاع‌ها فشار گاز را به‌دست می‌آوریم: P = P₀ + ρ₂gh₂ − ρ₁gh₁.',
 c:[{k:'h1',l:'ارتفاع مایع سبک h₁',min:5,max:30,val:20,step:1,fmt:v=>v+' cm'},{k:'h2',l:'اختلاف سطح مایع سنگین h₂',min:-5,max:30,val:12,step:1,fmt:v=>v+' cm'}],
 s:[{k:'q1',l:'مایع سبک (۱)',o:FL.LQO(LIGHT),val:'water'},{k:'q2',l:'مایع سنگین (۲)',o:FL.LQO(HEAVY),val:'hg'}],
 b(w,v){const L1=LQ[v.q1],L2=LQ[v.q2],h1=+v.h1,h2=+v.h2,H=10.5,a=2.2,sc=.1,yi=3.5,u=FL.U(w,{a,H});FL.Ubottom(w,u,L2.c);
  const yT=yi+h1*sc,yR=yi+h2*sc;fill(w,-a,0,yi,.39,L2.c);fill(w,-a,yi,yT,.39,L1.c);fill(w,a,0,yR,.39,L2.c);
  add(w,new T.SphereGeometry(.45,24,12,0,2*PI,0,PI/2),glass(),-a,H,0);add(w,new T.CylinderGeometry(.22,.22,3.8,16,1,true),glass(),-a-1.9,H-.1,0).rotation.z=PI/2;
  const Pg=L2.r*g*h2/100-L1.r*g*h1/100;gasTank(w,-a-5.6,H-.1,1.9,40,'گاز A: P = '+f((P0+Pg)/1e3,1)+' kPa');
  line(w,[[-a-1.4,yi,0],[a+1.4,yi,0]],0xffffff,true);lab(w,'سطح هم‌ترازِ مرز مایع‌ها',0,yi-.8,0,'#fff',.55);
  const dm=(x,ya,yb,tx,c)=>{if(Math.abs(yb-ya)<.08)return;line(w,[[x,ya,0],[x,yb,0]],c);arrow(w,[x,ya,0],[0,Math.sign(yb-ya),0],Math.abs(yb-ya)-.04,c);lab(w,tx,x+(x<0?-1.9:1.9),(ya+yb)/2,0,'#fff',.62)};
  dm(-a-1.1,yi,yT,'h₁='+h1+' cm',0x9deaff);dm(a+1.1,yi,yR,'h₂='+h2+' cm',0xffb27a);
  arrow(w,[-a,yT+1.5,0],[0,-1,0],1.1,0xff9a4d);arrow(w,[a,yR+1.5,0],[0,-1,0],1.1,0x4dd7ff);lab(w,'P₀',a+.9,yR+2.2,0,'#9fe8ff',.6);
  lab(w,L1.n+' ('+L1.r+')',-a-3.4,yi+(yT-yi)*.5,0,hx(L1.c),.6);lab(w,L2.n+' ('+L2.r+')',a+3.5,-1.2,0,hx(L2.c),.6);
  view(30,.1,4.8);
  return`<b>تعادل در سطح مرز مایع‌ها (هم‌تراز در شاخهٔ راست):</b><br>P<sub>A</sub> + ρ₁gh₁ = P₀ + ρ₂gh₂<br>P<sub>A</sub> − P₀ = ρ₂gh₂ − ρ₁gh₁ = ${f(L2.r,0)}×9.8×${f(h2/100,2)} − ${f(L1.r,0)}×9.8×${f(h1/100,2)} = <b>${f(Pg,0)} Pa</b> (${kPa(Pg)} گیج)<br>فشار مطلق گاز: P<sub>A</sub> = P₀ + ... = <b>${kPa(P0+Pg)}</b> ${Pg<0?'— سطح مایع سنگین در شاخهٔ راست پایین‌تر از مرز است (فشار گاز کمتر از جو)':''}`},
 n:'h₂ منفی یعنی سطح شاخهٔ راست پایین‌تر از مرز مایع‌ها. مقیاس ۱ cm = ۰٫۱ واحد. مایع‌ها مخلوط‌نشدنی و ساکن فرض شده‌اند.',
 th:`<div class="th"><h4>روش حل</h4><ol><li>خط افقی را از مرز دو مایع (پایین‌ترین سطح مشترک) رسم کنید؛ فشار دو طرف این خط در مایع سنگین پیوسته برابر است.</li><li>فشار چپ: P<sub>A</sub> + ρ₁ g h₁ (از بالا به پایین ستون سبک، فشار زیاد می‌شود).</li><li>فشار راست: P₀ + ρ₂ g h₂.</li><li>این دو را مساوی بگذارید: <span class="eq">P<sub>A</sub> = P₀ + ρ₂ g h₂ − ρ₁ g h₁</span></li></ol><p>قاعده: «پایین رفتن در مایع = +ρgh و بالا رفتن = −ρgh».</p></div>`});
/* ---------- ۱۷) مانومتر سه مایع ---------- */
FLUID_TOPICS.push({id:'manometer-3',g:G,t:'مانومتر سه مایع متفاوت',
 d:'سه مایع غیرقابل‌امتزاج در یک لولهٔ U: مایع ۱ (چپ، زیر فشار A)، مایع ۲ (سنگین، میانی) و مایع ۳ (راست، باز). با قاعدهٔ «پایین +ρgh، بالا −ρgh» فشار را از نقطه‌ای به نقطهٔ دیگر می‌بریم.',
 c:[{k:'h1',l:'h₁ (ستون مایع ۱)',min:5,max:30,val:15,step:1,fmt:v=>v+' cm'},{k:'h2',l:'h₂ (اختلاف سطح مایع ۲)',min:0,max:20,val:8,step:1,fmt:v=>v+' cm'},{k:'h3',l:'h₃ (ستون مایع ۳)',min:5,max:40,val:25,step:1,fmt:v=>v+' cm'}],
 s:[{k:'q1',l:'مایع ۱ (چپ)',o:FL.LQO(LIGHT),val:'water'},{k:'q2',l:'مایع ۲ (سنگین)',o:FL.LQO(HEAVY),val:'hg'},{k:'q3',l:'مایع ۳ (راست)',o:FL.LQO(LIGHT),val:'oil'}],
 b(w,v){const L1=LQ[v.q1],L2=LQ[v.q2],L3=LQ[v.q3],h1=+v.h1,h2=+v.h2,h3=+v.h3,H=10.5,a=2.2,sc=.1,yL=3,u=FL.U(w,{a,H});FL.Ubottom(w,u,L2.c);
  const yR=yL+h2*sc,y1=yL+h1*sc,y3=yR+h3*sc;fill(w,-a,0,yL,.39,L2.c);fill(w,-a,yL,y1,.39,L1.c);fill(w,a,0,yR,.39,L2.c);fill(w,a,yR,y3,.39,L3.c);
  add(w,new T.SphereGeometry(.45,24,12,0,2*PI,0,PI/2),glass(),-a,H,0);add(w,new T.CylinderGeometry(.22,.22,3.8,16,1,true),glass(),-a-1.9,H-.1,0).rotation.z=PI/2;
  const g1=L1.r*g*h1/100,g2=L2.r*g*h2/100,g3=L3.r*g*h3/100,PA=g2+g3-g1,P2=PA+g1,P3=P2-g2;
  gasTank(w,-a-5.6,H-.1,1.9,40,'مخزن A: P_A = '+f((P0+PA)/1e3,1)+' kPa');
  [[1,y1,-a],[2,yL,-a],[3,yR,a],[4,y3,a]].forEach(([n,y,x])=>{dot(w,x,y,0,0xffd84d,.17);lab(w,String(n),x+(x<0?-.75:.75),y+.4,0,'#ffd88a',.7)});
  line(w,[[-a-1.3,yL,0],[a+1.3,yL,0]],0xffffff,true);line(w,[[-a-1.3,yR,0],[a+1.3,yR,0]],0x4dd7ff,true);
  const dm=(x,ya,yb,tx,c)=>{if(Math.abs(yb-ya)<.08)return;line(w,[[x,ya,0],[x,yb,0]],c);arrow(w,[x,ya,0],[0,Math.sign(yb-ya),0],Math.abs(yb-ya)-.04,c);lab(w,tx,x+(x<0?-1.9:1.9),(ya+yb)/2,0,'#fff',.6)};
  dm(-a-1.1,yL,y1,'h₁',0x9deaff);dm(a+1.1,yL,yR,'h₂',0xffb27a);dm(a+2.5,yR,y3,'h₃',0xb6ff9a);
  lab(w,'۱: '+L1.n,-a-3.6,yL+(y1-yL)/2+.6,0,hx(L1.c),.58);lab(w,'۲: '+L2.n,-a-3.6,.9,0,hx(L2.c),.58);lab(w,'۳: '+L3.n,a+4.2,yR+(y3-yR)/2+.5,0,hx(L3.c),.58);
  arrow(w,[a,y3+1.4,0],[0,-1,0],1.1,0x4dd7ff);lab(w,'P₀',a+.9,y3+2,0,'#9fe8ff',.6);
  view(30,.1,4.8);
  return`<b>مسیر ۱ → ۲ → ۳ → ۴ (نقطهٔ ۴ در تماس با هوا: P₀):</b><br>P₁ = P<sub>A</sub> &nbsp; → &nbsp; P₂ = P<sub>A</sub> + ρ₁gh₁ (پایین‌رفتن در مایع ۱)<br>P₃ = P₂ − ρ₂gh₂ (بالا‌رفتن در مایع ۲ تا هم‌ترازِ مرز راست) &nbsp; → &nbsp; P₄ = P₃ − ρ₃gh₃ = P₀<br>⇒ <b>P<sub>A</sub> − P₀ = ρ₂gh₂ + ρ₃gh₃ − ρ₁gh₁</b> = ${f(g2,0)} + ${f(g3,0)} − ${f(g1,0)} = <b>${f(PA,0)} Pa</b><br>P<sub>A</sub>(گیج) = <b>${kPa(PA)}</b> · P<sub>A</sub>(مطلق) = ${kPa(P0+PA)}`},
 n:'نقطه‌های ۱ تا ۴ برای دنبال‌کردن مسیر فشارند. مقیاس ارتفاع ۱ cm = ۰٫۱ واحد. در مانومتر واقعی چند ستون کوچک را می‌توان پشت هم قرار داد.',
 th:`<div class="th"><h4>قاعدهٔ «پایین +، بالا −»</h4><p>برای عبور از نقطه‌ای به نقطهٔ دیگر در شاره‌های ساکن:</p><ul><li>اگر به‌اندازهٔ h در یک مایع <b>پایین</b> برویم: P ← P + ρ g h</li><li>اگر <b>بالا</b> برویم: P ← P − ρ g h</li><li>نقاط هم‌تراز در همان مایع فشار برابر دارند.</li></ul><p class="eq">P<sub>A</sub> + ρ₁gh₁ − ρ₂gh₂ − ρ₃gh₃ = P₀</p><p>این روش برای هر تعداد مایع (مانومتر چندمایعی) جواب می‌دهد.</p></div>`});
})();
