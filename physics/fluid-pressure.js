/* EVAN · فیزیک: فشار در مایعات — عمق، اختلاف فشار، ظرف، لولهٔ U، توریچلی، فشار پیمانه‌ای، فشارسنج‌ها */
(function(){
const {T,add,lab,std,box,col,arrow,line,f,clamp,glass,liqM,fill,LQ,LQO,g,P0,dot}=FL,G='فشار در شاره‌های ساکن',PI=Math.PI;
const kPa=p=>f(p/1e3,p<1e4?3:2)+' kPa',atm=p=>f(p/P0,3)+' atm';
const view=(d,y,t)=>FL.S.view(d,y,t);
/* مخزن شیشه‌ای: عرض x، عمق z، ارتفاع ht؛ مایع تا level */
const tank=(w,wd,dp,ht,level,c,o=.55)=>{box(w,0,ht/2,0,wd,ht,dp,glass(0xdff3ff,.1));box(w,0,level/2,0,wd-.1,level,dp-.1,liqM(c,o));box(w,0,-.25,0,wd+1.6,.5,dp+1.2,std(0x1b2238,.5,.4))};
/* ---------- ۶) فشار در عمق مایع ---------- */
FLUID_TOPICS.push({id:'depth-pressure',g:G,t:'فشار در عمق مایع',
 d:'فشار مایع ساکن با عمق زیاد می‌شود: P = P₀ + ρgh. یک حسگر مکعبی را در عمق ببرید؛ فشار در همهٔ جهت‌ها یکسان است.',
 c:[{k:'h',l:'عمق حسگر h',min:0,max:20,val:8,step:.1,fmt:v=>f(v,1)+' m'}],
 s:[{k:'q',l:'مایع',o:FL.LQO(),val:'water'},{k:'a',l:'فشار هوا',o:[['y','با فشار هوا (مطلق)'],['n','فقط فشار مایع (پیمانه‌ای)']],val:'y'}],
 b(w,v){const L=LQ[v.q],h=+v.h,sc=.5,ht=11,ys=10,rho=L.r,Pg=rho*g*h,Pa=v.a==='y'?P0:0,P=Pa+Pg,Pmax=Pa+rho*g*20;
  tank(w,12,8,ht,ys,L.c);
  const y=ys-h*sc;box(w,0,y,0,.9,.9,.9,std(0xffd84d,.3,.4));
  [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(d=>arrow(w,[d[0]*.45,y+d[1]*.45,d[2]*.45],d,.5+2.4*P/Pmax,0xff9a4d));
  for(let d=1;d<=19;d+=2){const yy=ys-d*sc,len=3.8*rho*g*d/(rho*g*20);arrow(w,[6.05,yy,0],[1,0,0],len+.05,0x6dd7ff)}
  line(w,[[6.05,ys,0],[6.05+3.8*19/20,ys-19*sc,0]],0x6dd7ff,true);lab(w,'فشار ∝ عمق',9.4,ys-6.5,0,'#6dd7ff',.65);
  for(let d=0;d<=20;d+=2){const yy=ys-d*sc;line(w,[[-6.4,yy,0],[-6,yy,0]],0xaab4dd);lab(w,d+' m',-7.5,yy,0,'#cdd6f6',.55)}
  line(w,[[-6.2,ys,0],[6.2,ys,0]],0xffffff,true);lab(w,'سطح مایع'+(v.a==='y'?' (P₀ = 101.3 kPa)':''),3.2,ys+.55,0,'#fff',.6);
  view(32,.15,5.2);
  return`<b>${L.n}</b> (ρ = ${rho} kg/m³) · عمق h = <b>${f(h,1)} m</b><br>فشار پیمانه‌ای ρgh = <b>${kPa(Pg)}</b> = ${atm(Pg)}${v.a==='y'?`<br>فشار مطلق P = P₀ + ρgh = <b>${kPa(P)}</b> = ${atm(P)}`:''}<br>${v.q==='water'?'هر ≈ 10.3 m آب، یک atm به فشار می‌افزاید.':''}<span class="mut"> نیروی فشار بر هر سطحی عمود بر آن سطح است (F = PA).</span>`},
 n:'مقیاس: ۱ m عمق = ۰٫۵ واحد. طول فلش‌ها متناسب با فشار است و در مایعات مختلف نسبت به فشار بیشینهٔ همان مایع (در عمق ۲۰ m) سنجیده می‌شود.',
 th:`<div class="th"><h4>فشار هیدروستاتیکی</h4><p class="eq">P = P₀ + ρ g h</p><ul><li>فشار فقط به <b>عمق</b>، چگالی مایع و g بستگی دارد؛ به شکل ظرف و مقدار مایع وابسته نیست.</li><li>در یک مایع ساکن، فشار در <b>همهٔ جهت‌ها</b> (بالا، پایین، پهلو) در یک نقطه برابر است.</li><li>نقاط هم‌تراز در یک مایع پیوسته و ساکن، فشار برابر دارند.</li><li>نیروی وارد بر دیواره: F = P·A (با فشار متوسط روی دیوارهٔ قائم: ρgh̄·A).</li></ul></div>`});
/* ---------- ۷) اختلاف فشار دو نقطه ---------- */
FLUID_TOPICS.push({id:'pressure-difference',g:G,t:'اختلاف فشار دو نقطه (۳ مدل)',
 d:'اختلاف فشار دو نقطه در مایع ساکن فقط به اختلاف ارتفاع قائم آن‌ها بستگی دارد: ΔP = ρgΔh. سه مدل: روی یک قائم، جای متفاوت در ظرف، و دو مایع لایه‌ای.',
 c:[{k:'a',l:'عمق نقطهٔ A',min:1,max:15,val:4,step:.5,fmt:v=>f(v,1)+' m'},{k:'b',l:'عمق نقطهٔ B',min:1,max:15,val:11,step:.5,fmt:v=>f(v,1)+' m'}],
 s:[{k:'m',l:'مدل',o:[['vert','۱) دو نقطه روی یک خط قائم'],['side','۲) دو نقطه در جای متفاوت (افقی و قائم)'],['lay','۳) دو مایع غیرقابل‌امتزاج (لایه‌ای)']],val:'vert'},{k:'q',l:'مایع (بالایی)',o:FL.LQO(['water','sea','oil','alc','gly']),val:'water'},{k:'q2',l:'مایع پایینی (مدل ۳)',o:FL.LQO(['water','sea','gly','hg']),val:'hg',show:v=>v.m==='lay'}],
 b(w,v){let L1=LQ[v.q],L2=LQ[v.q2],sw='';const dA=+v.a,dB=+v.b,sc=.6,ys=9.6,t1=6;
  if(v.m==='lay'&&L2.r<=L1.r){const tmp=L1;L1=L2;L2=tmp;sw='<br><span class="mut">چون مایع سبک‌تر باید بالا باشد، دو مایع جابه‌جا شدند.</span>'}
  const Pd=d=>v.m==='lay'?L1.r*g*Math.min(d,t1)+L2.r*g*Math.max(0,d-t1):L1.r*g*d,
   PA=Pd(dA),PB=Pd(dB);
  box(w,0,ys/2+.5,0,13,ys+1,6,glass(0xdff3ff,.1));box(w,0,-.25,0,14.6,.5,7.2,std(0x1b2238,.5,.4));
  if(v.m==='lay'){const yi=ys-t1*sc;box(w,0,yi/2,0,12.9,yi,5.9,liqM(L2.c,.6));box(w,0,(yi+ys)/2,0,12.9,ys-yi,5.9,liqM(L1.c,.55));line(w,[[-6.4,yi,3],[6.4,yi,3]],0xffffff,true);lab(w,'مرز دو مایع ('+t1+' m)',-3.6,yi+.45,3.2,'#fff',.55)}
  else box(w,0,ys/2,0,12.9,ys,5.9,liqM(L1.c,.55));
  const yA=ys-dA*sc,yB=ys-dB*sc,xA=v.m==='side'?-3.6:0,xB=v.m==='side'?3.6:0;
  dot(w,xA,yA,0,0xff5577,.32);dot(w,xB,yB,0,0x4dd7ff,.32);lab(w,'A',xA-.9,yA,0,'#ff9aae',.9);lab(w,'B',xB+.9,yB,0,'#9fe8ff',.9);
  const PM=Pd(15);arrow(w,[xA+.4,yA,0],[1,0,0],.6+2.6*PA/PM,0xff9a4d);arrow(w,[xB+.4,yB,0],[1,0,0],.6+2.6*PB/PM,0xff9a4d);
  [yA,yB].forEach((y,i)=>line(w,[[-6.4,y,0],[(i?xB:xA),y,0]],i?0x4dd7ff:0xff5577,true));
  const xr=7.6;line(w,[[xr,yA,0],[xr,yB,0]],0xffffff);arrow(w,[xr,yA,0],[0,Math.sign(yB-yA)||1,0],Math.abs(yB-yA)-.05,0xffffff);
  lab(w,'Δh = '+f(Math.abs(dB-dA),1)+' m',xr+2.3,(yA+yB)/2,0,'#fff',.7);
  if(v.m==='side'){line(w,[[xA,yA,0],[xB,yA,0]],0xaab4dd,true);line(w,[[xB,yA,0],[xB,yB,0]],0xaab4dd,true);lab(w,'Δx (بی‌اثر)',0,yA+.5,0,'#aab4dd',.55)}
  for(let d=0;d<=15;d+=3){const yy=ys-d*sc;line(w,[[-6.9,yy,0],[-6.5,yy,0]],0xaab4dd);lab(w,d+' m',-7.9,yy,0,'#cdd6f6',.55)}
  view(34,.14,5);
  const dP=PB-PA;
  return`<b>نقطهٔ A:</b> عمق ${f(dA,1)} m → P<sub>A</sub> = ${v.m==='lay'?'':'ρgh = '}${kPa(PA)} (پیمانه‌ای) &nbsp; <b>نقطهٔ B:</b> عمق ${f(dB,1)} m → P<sub>B</sub> = ${kPa(PB)}<br>اختلاف فشار: <b>P<sub>B</sub> − P<sub>A</sub> = ${kPa(dP)}</b> = ${atm(Math.abs(dP))}${v.m==='lay'?`<br>مایع بالایی (${L1.n}, ${L1.r}) تا عمق ${t1} m و مایع پایینی (${L2.n}, ${L2.r}): ΔP = ρ₁g·Δh₁ + ρ₂g·Δh₂`:`<br>ΔP = ρgΔh = ${L1.r}×9.8×${f(dB-dA,1)} = <b>${f(L1.r*g*(dB-dA),0)} Pa</b>${v.m==='side'?' — جابه‌جایی افقی هیچ اثری ندارد.':''}`}${sw}`},
 n:'این اختلاف فشار پیمانه‌ای و مطلق یکسان است (P₀ حذف می‌شود). مقیاس ۱ m = ۰٫۶ واحد.',
 th:`<div class="th"><h4>سه مدل برای محاسبهٔ ΔP</h4><ul><li><b>مدل ۱ — روی یک قائم:</b> ΔP = ρ g (h<sub>B</sub> − h<sub>A</sub>).</li><li><b>مدل ۲ — جای متفاوت:</b> اگر دو نقطه در یک مایع پیوسته باشند، مسیر یا فاصلهٔ افقی مهم نیست؛ فقط اختلاف ارتفاع: ΔP = ρ g Δh.</li><li><b>مدل ۳ — دو مایع:</b> فشار را لایه‌به‌لایه جمع می‌کنیم:<br><span class="eq">P = P₀ + ρ₁ g h₁ + ρ₂ g (h − h₁)</span> (برای نقطه‌ای در مایع دوم).</li></ul><p>ΔP = ρ g Δh بنیان مانومترها و فشارسنج‌های مایعی است.</p></div>`});
/* ---------- ۸) فشار سه نقطه در یک ظرف ---------- */
const VES={cyl:['استوانه',y=>2.5],narrow:['باریک‌شونده رو به بالا',y=>2.5-1.3*y],wide:['گشادشونده رو به بالا',y=>2.5+1.4*y],bulge:['برآمده',y=>2.5+1.2*Math.sin(PI*y)]};
FLUID_TOPICS.push({id:'vessel-points',g:G,t:'فشار سه نقطه در یک ظرف',
 d:'فشار نقطه‌های مختلف در ظرفی با شکل دلخواه: نقاط هم‌تراز فشار برابر دارند، فشار ته ظرف به شکل ظرف بستگی ندارد (پارادوکس هیدروستاتیکی).',
 c:[{k:'H',l:'ارتفاع مایع H',min:2,max:10,val:8,step:.5,fmt:v=>f(v,1)+' m'}],
 s:[{k:'s',l:'شکل ظرف',o:Object.keys(VES).map(k=>[k,VES[k][0]]),val:'narrow'},{k:'q',l:'مایع',o:FL.LQO(['water','sea','oil','gly','hg']),val:'water'}],
 b(w,v){const H=+v.H,L=LQ[v.q],rf=VES[v.s][1],sc=.7,Hm=10,pr=[],pl=[];
  for(let y=0;y<=Hm+1e-9;y+=.25)pr.push(new T.Vector2(rf(y/Hm)*sc,y*sc));
  for(let y=0;y<=H+1e-9;y+=.25)pl.push(new T.Vector2(Math.max(.001,rf(y/Hm)*sc-.05),y*sc));pl.push(new T.Vector2(.001,H*sc));
  add(w,new T.LatheGeometry(pr,48),glass(0xdff3ff,.14));add(w,new T.LatheGeometry(pl.map(p=>new T.Vector2(p.x,p.y+.02)),48),liqM(L.c,.55));
  add(w,new T.CylinderGeometry(2.5*sc+.5,2.5*sc+.7,.4,48),std(0x1b2238,.5,.4),0,-.2,0);
  const ys=H*sc,R=y=>rf(y/Hm)*sc-.35,pts=[['A',.25*H,-1],['B',.6*H,-1],["B′",.6*H,1],['C',H-.05,0]];
  line(w,[[-4.5,ys,0],[4.5,ys,0]],0xffffff,true);
  const res=pts.map(([n,d,s])=>{const y=ys-d*sc,x=s*R(Math.max(0,(H-d)))*1,P=L.r*g*d;const yc=Math.max(.2,y);dot(w,x,n==='C'?.25:yc,0,n==='A'?0xff5577:n==='C'?0xffd84d:0x4dd7ff,.2);
   lab(w,n,x+(s>=0?.6:-.6)*1.2,n==='C'?.9:yc+.5,0,'#fff',.75);arrow(w,[x,n==='C'?.25:yc,0],[s===0?0:s,s===0?-1:0,0],.4+2.2*P/(L.r*g*10),0xff9a4d);return[n,d,P]});
  line(w,[[-4.6,ys-.6*H*sc,0],[4.6,ys-.6*H*sc,0]],0x4dd7ff,true);
  view(30,.12,5);
  let V=0;for(let y=0;y<H;y+=.01)V+=PI*Math.pow(rf((y+.005)/Hm),2)*.01;const Ab=PI*2.5*2.5,Wt=L.r*g*V,Fb=L.r*g*H*Ab;
  return res.map(([n,d,P])=>`<b>${n}</b>: عمق ${f(d,2)} m → P = ρgh = ${kPa(P)}`).join('<br>')+`<br>B و B′ هم‌ترازند ⇒ فشارشان برابر است (روی دیوارهٔ چپ و راست).<br>نیروی فشار روی کف: F = ρgHA = <b>${f(Fb/1e3,1)} kN</b> · وزن مایع: W = ρgV = <b>${f(Wt/1e3,1)} kN</b> ${Math.abs(Fb-Wt)/Fb<.02?'(برابر)':Fb>Wt?'(F > W: بقیه را دیواره‌های مایل‌شده تأمین می‌کنند)':'(F < W: بقیه را دیواره‌ها تحمل می‌کنند)'}`},
 n:'شعاع کف در همهٔ ظرف‌ها یکسان (۲٫۵ m) است؛ پس فشار و نیروی کف برای ارتفاع یکسان یکی است، هرچند وزن مایع فرق می‌کند.',
 th:`<div class="th"><h4>پارادوکس هیدروستاتیکی</h4><p>فشار در ته ظرف فقط <b>P = ρ g H</b> است و به شکل ظرف بستگی ندارد؛ پس نیروی کف <b>F = ρ g H A</b> است، حتی اگر وزن مایع کمتر یا بیشتر از F باشد. تفاوت را دیواره‌های مایل ظرف جبران می‌کنند (نیروی عمودی دیواره مؤلفهٔ قائم دارد).</p><ul><li>نقاط هم‌تراز → فشار برابر (B و B′).</li><li>فشار با عمق به‌طور خطی زیاد می‌شود (A &lt; B &lt; C).</li></ul></div>`});
/* ---------- ۹) لولهٔ U ---------- */
FLUID_TOPICS.push({id:'u-tube',g:G,t:'لولهٔ U شکل',
 d:'در لولهٔ U با یک مایع، سطح مایع در دو شاخه هم‌تراز است (حتی با قطر متفاوت). با دو مایع مخلوط‌نشدنی، ارتفاع‌ها وارونهٔ چگالی‌ها هستند: ρ₁h₁ = ρ₂h₂.',
 c:[{k:'h1',l:'ارتفاع ستون مایع سبک h₁',min:2,max:20,val:12,step:.5,fmt:v=>f(v,1)+' cm',show:v=>v.m==='two'},{k:'wr',l:'نسبت قطر شاخهٔ راست به چپ',min:1,max:3,val:2,step:.25,fmt:v=>f(v,2),show:v=>v.m==='one'}],
 s:[{k:'m',l:'حالت',o:[['one','یک مایع (شاخه‌های نابرابر)'],['two','دو مایع مخلوط‌نشدنی']],val:'two'},{k:'q1',l:'مایع سبک (شاخهٔ چپ)',o:FL.LQO(['oil','alc','water']),val:'oil',show:v=>v.m==='two'},{k:'q2',l:'مایع سنگین (پایه)',o:FL.LQO(['water','gly','hg']),val:'water'}],
 b(w,v){const H=11,a=2.2,yi=3.8,sc=.25;
  if(v.m==='one'){const L=LQ[v.q2],wr=+v.wr,u=FL.U(w,{a,rL:.5,rR:.5*wr,H});FL.Ubottom(w,u,L.c);const y=yi+2;fill(w,-a,0,y,.43,L.c);fill(w,a,0,y,.5*wr*.86,L.c);
   line(w,[[-a-1.6,y,0],[a+1.6+.5*wr,y,0]],0xffffff,true);lab(w,'سطح‌ها هم‌ترازند',0,y+1.3,0,'#fff',.7);lab(w,'قطر ×'+f(wr,2),a,H+.6,0,'#9deaff',.6);
   [-a,a].forEach(x=>arrow(w,[x,y+1.4,0],[0,-1,0],.9,0xff9a4d));lab(w,'P₀',0,H+.6,0,'#ffb27a',.6);
   view(26,.12,5.2);
   return`<b>${L.n}</b> در لولهٔ U با شاخه‌های نابرابر: فشار در دو نقطهٔ هم‌ترازِ یک مایع پیوسته برابر است: P₀ + ρgh<sub>چپ</sub> = P₀ + ρgh<sub>راست</sub> ⇒ h<sub>چپ</sub> = h<sub>راست</sub><br>قطر لوله در ارتفاع ستون بی‌اثر است (فقط حجم مایع عوض می‌شود).`}
  let L1=LQ[v.q1],L2=LQ[v.q2],sw='';if(L2.r<=L1.r){const tmp=L1;L1=L2;L2=tmp;sw='<br><span class="mut">مایع سنگین‌تر باید پایین باشد؛ دو مایع جابه‌جا شدند.</span>'}
  const h1=+v.h1,h2=L1.r*h1/L2.r,u=FL.U(w,{a,H});FL.Ubottom(w,u,L2.c);
  const y1=yi+h1*sc,y2=yi+h2*sc;fill(w,-a,0,yi,.39,L2.c);fill(w,-a,yi,y1,.39,L1.c);fill(w,a,0,y2,.39,L2.c);
  line(w,[[-a-1.8,yi,0],[a+1.8,yi,0]],0xffffff,true);lab(w,'سطح هم‌فشار (مرز مایع‌ها)',0,yi-.8,0,'#fff',.6);
  const dm=(x,ya,yb,tx)=>{line(w,[[x,ya,0],[x,yb,0]],0x9deaff);arrow(w,[x,ya,0],[0,1,0],yb-ya-.03,0x9deaff);lab(w,tx,x+(x<0?-2.4:2.4),(ya+yb)/2,0,'#9deaff',.65)};
  if(y1-yi>.05)dm(-a-.9,yi,y1,'h₁='+f(h1,1)+' cm');if(y2-yi>.05)dm(a+.9,yi,y2,'h₂='+f(h2,2)+' cm');
  arrow(w,[-a,y1+1.2,0],[0,-1,0],.9,0xff9a4d);arrow(w,[a,y2+1.2,0],[0,-1,0],.9,0xff9a4d);lab(w,'P₀',0,H+.5,0,'#ffb27a',.6);
  lab(w,L1.n,-a-3.5,yi+(y1-yi)/2+.1,0,'#'+L1.c.toString(16).padStart(6,'0'),.6);lab(w,L2.n,a+3.5,-1.2,0,'#'+L2.c.toString(16).padStart(6,'0'),.6);
  view(26,.12,5.2);
  return`مایع سبک: <b>${L1.n}</b> (ρ₁ = ${L1.r}) · مایع سنگین: <b>${L2.n}</b> (ρ₂ = ${L2.r} kg/m³)<br>در سطح مرز مایع‌ها فشار دو شاخه برابر است: P₀ + ρ₁gh₁ = P₀ + ρ₂gh₂<br>h₂ = ρ₁h₁/ρ₂ = ${L1.r}×${f(h1,1)}/${L2.r} = <b>${f(h2,2)} cm</b> · نسبت ارتفاع‌ها h₁/h₂ = ρ₂/ρ₁ = ${f(L2.r/L1.r,2)}${sw}`},
 n:'مقیاس ارتفاع‌ها: ۱ cm = ۰٫۲۵ واحد. در لولهٔ واقعی با قطر کم، مویینگی کمی خطا می‌دهد.',
 th:`<div class="th"><h4>تعادل در لولهٔ U</h4><ul><li>یک مایع: <b>h₁ = h₂</b> (فشار نقاط هم‌تراز برابر).</li><li>دو مایع: خط افقی را از مرز مایع‌ها در شاخهٔ چپ عبور می‌دهیم؛ نقطهٔ هم‌ترازش در شاخهٔ راست در مایع سنگین است:<br><span class="eq">ρ₁ g h₁ = ρ₂ g h₂ ⇒ h₁/h₂ = ρ₂/ρ₁</span></li><li>کاربرد: سنجش چگالی مایع مجهول با یک مایع مرجع.</li></ul></div>`});
/* ---------- ۱۰) آزمایش توریچلی ---------- */
FLUID_TOPICS.push({id:'torricelli',g:G,t:'آزمایش توریچلی',
 d:'لولهٔ پر از جیوه را وارونه در ظرف جیوه می‌گذاریم؛ ستون تا ارتفاع ≈ 76 cm پایین می‌آید و بالای آن خلأ می‌ماند. ارتفاع ستون فشار هوا را اندازه می‌گیرد.',
 c:[{k:'alt',l:'ارتفاع از سطح دریا',min:0,max:9000,val:0,step:100,fmt:v=>v+' m'},{k:'tilt',l:'کج‌کردن لوله',min:0,max:75,val:0,step:5,fmt:v=>v+'°'}],
 s:[{k:'q',l:'مایع',o:FL.LQO(['hg','water','oil']),val:'hg'}],
 b(w,v){const L=LQ[v.q],alt=+v.alt,phi=+v.tilt*PI/180,P=P0*Math.pow(1-2.25577e-5*alt,5.25588),h=P/(L.r*g),hs=P0/(L.r*g),s=7/hs,hv=h*s,Lt=10.5;
  const dish=add(w,new T.CylinderGeometry(3.6,3.6,1.5,48,1,true),glass(0xdff3ff,.16),0,-.45,0);add(w,new T.CylinderGeometry(3.6,3.6,.12,48),std(0x1b2238,.6,.3),0,-1.2,0);
  fill(w,0,-1.2,0,3.5,L.c,0,.9);
  const piv=new T.Group();piv.position.set(0,-.9,0);piv.rotation.z=-phi;w.add(piv);
  const lc=Math.min(Lt,(hv+.9)/Math.cos(phi)),full=lc>=Lt-1e-6;
  add(piv,new T.CylinderGeometry(.5,.5,Lt,32,1,true),glass(),0,Lt/2,0);add(piv,new T.SphereGeometry(.5,24,12,0,2*PI,0,PI/2),glass(),0,Lt,0);
  add(piv,new T.CylinderGeometry(.43,.43,lc,32),liqM(L.c,.9),0,lc/2,0);
  if(!full)lab(w,'خلأ (توریچلی)',3.2*Math.sin(phi)+Math.sin(phi)*(Lt+lc)/2+2.8,(Lt+lc)/2*Math.cos(phi)-.9,0,'#d9c8ff',.7);
  [-2.5,-1.2,1.2,2.5].forEach(x=>arrow(w,[x,2.2,0],[0,-1,0],1.4,0xff9a4d));lab(w,'P₀',4.2,1.8,0,'#ffb27a',.8);
  const xm=6.3;line(w,[[xm-.4,0,0],[xm+.4,0,0]],0xffffff);line(w,[[xm-.4,hv,0],[xm+.4,hv,0]],0xffffff);line(w,[[xm,0,0],[xm,hv,0]],0xffffff,true);
  line(w,[[-3.8,0,0],[xm,0,0]],0xffffff,true);if(!full)line(w,[[-3.8,hv,0],[xm,hv,0]],0xffffff,true);
  lab(w,'h = '+(L.r>5000?f(h*100,1)+' cm':f(h,2)+' m'),xm+2.7,hv/2,0,'#fff',.75);
  view(25,.15,4);
  return`<b>${L.n}</b> · ρ = ${L.r} kg/m³ · ارتفاع ${alt} m → P₀ ≈ <b>${f(P/1e3,2)} kPa</b> = ${f(P/133.322,0)} mmHg<br>ارتفاع قائم ستون: h = P₀/(ρg) = <b>${L.r>5000?f(h*100,1)+' cm':f(h,2)+' m'}</b>${L.r>5000?'':' (برای همین توریچلی جیوه را برگزید: ستون آب بیش از 10 m می‌شد)'}<br>${full?'لوله به‌علت کج‌شدن زیاد پر است؛ ستون قائم کمتر از h.':v.tilt>0?`با کج‌کردن لوله، <b>طول</b> ستون ${f(hv>0?(h/Math.cos(phi)*100):0,1)} cm${L.r>5000?'':''} می‌شود ولی <b>ارتفاع قائم</b> تغییر نمی‌کند.`:'خلأ بالای ستون تقریباً کامل است (فشار بخار جیوه ≈ 0.16 Pa).'}`},
 n:'ارتفاع‌ها برای هر مایع طوری مقیاس شده‌اند که ستونِ سطح دریا ۷ واحد باشد. در آب، فشار بخار آب (≈ 2.3 kPa در 20 °C) باید به حساب بیاید و h کمی کمتر از 10.3 m می‌شود.',
 th:`<div class="th"><h4>اندازه‌گیری فشار هوا</h4><p>فشار در سطح جیوهٔ ظرف (هم‌تراز با پایهٔ ستون) برابر P₀ است و باید با فشار ستون جیوه برابر باشد (بالای ستون خلأ است):</p><p class="eq">P₀ = ρ<sub>Hg</sub> g h ⇒ h = P₀/(ρ g) = 101325/(13600×9.8) ≈ 0.76 m</p><ul><li>اگر لوله را کج یا پهن‌تر کنیم، <b>ارتفاع قائم</b> همان می‌ماند.</li><li>با رفتن به ارتفاع بالاتر P₀ کم و h کم می‌شود.</li><li>«۷۶ cmHg» تقریباً معادل یک اتمسفر استاندارد است.</li></ul></div>`});
/* ---------- ۱۱) فشار پیمانه‌ای ---------- */
FLUID_TOPICS.push({id:'gauge-pressure',g:G,t:'فشار پیمانه‌ای',
 d:'فشار پیمانه‌ای (گیج) اختلاف فشار مطلق با فشار هوای بیرون است: P_g = P − P₀. فشارسنج‌های متداول (مثل لاستیک) همین را می‌خوانند.',
 c:[{k:'P',l:'فشار مطلق گاز P',min:20,max:400,val:250,step:5,fmt:v=>v+' kPa'}],
 s:[{k:'a',l:'محل (فشار هوا)',o:[['sea','سطح دریا — 101.3 kPa'],['thr','تهران ≈ 1190 m — 88 kPa'],['dam','قلهٔ دماوند ≈ 5610 m — 50 kPa']],val:'sea'}],
 b(w,v){const Pa={sea:101.3,thr:88,dam:50}[v.a],P=+v.P,Pg=P-Pa,N=clamp(Math.round(P/400*150),6,150);
  const tk=add(w,new T.SphereGeometry(3,40,28),glass(0xbfe6ff,.14),-6,3.2,0);
  const gp=FL.pts(w,N,.4,0x9fe8ff),vel=[];for(let i=0;i<N;i++){const p=[Math.random()-.5,Math.random()-.5,Math.random()-.5].map(x=>x*4);gp.P.set([-6+p[0]*1.2,3.2+p[1]*1.2,p[2]*1.2],i*3);vel.push([(Math.random()-.5)*3,(Math.random()-.5)*3,(Math.random()-.5)*3])}gp.upd();
  FL.S.ticks.push((t,dt)=>{for(let i=0;i<N;i++){let x=gp.P[i*3]+6,y=gp.P[i*3+1]-3.2,z=gp.P[i*3+2];x+=vel[i][0]*dt;y+=vel[i][1]*dt;z+=vel[i][2]*dt;const r=Math.hypot(x,y,z);if(r>2.7){const nx=x/r,ny=y/r,nz=z/r,d=vel[i][0]*nx+vel[i][1]*ny+vel[i][2]*nz;vel[i][0]-=2*d*nx;vel[i][1]-=2*d*ny;vel[i][2]-=2*d*nz;x*=2.65/r;y*=2.65/r;z*=2.65/r}gp.P[i*3]=x-6;gp.P[i*3+1]=y+3.2;gp.P[i*3+2]=z}gp.upd()});
  add(w,new T.CylinderGeometry(.22,.22,7.6,16),std(0x9aa3b8,.8,.3),-.5,3.2,0).rotation.z=PI/2;
  const dl=FL.dial(w,5.5,3.2,0,3,{min:-100,max:300,major:100,minor:20,unit:'kPa (گیج)',title:'فشارسنج',zones:[[-100,0,'#2a78d6']]});dl.set(Pg);
  const bx=-13,sc=1/50,yb=-2.5,bar=(x,y0,y1,c,t)=>{box(w,x,(y0+y1)/2+yb,0,1.5,Math.abs(y1-y0),1,std(c,.1,.5));lab(w,t,x,Math.max(y0,y1)+yb+.6,0,'#fff',.55)};
  line(w,[[bx-1.2,yb,0],[bx+5,yb,0]],0x8890b8);
  bar(bx,0,Pa*sc,0x7d869f,'P₀ '+f(Pa,1));bar(bx+2.2,0,P*sc,0x4dd7ff,'P مطلق '+P);
  if(Pg>=0)bar(bx+4.4,Pa*sc,P*sc,0xff5577,'P_g +'+f(Pg,1));else bar(bx+4.4,P*sc,Pa*sc,0x2a78d6,'P_g '+f(Pg,1));
  line(w,[[bx-1.2,Pa*sc+yb,0],[bx+5,Pa*sc+yb,0]],0xffffff,true);
  view(30,.1,3);
  return`P<sub>مطلق</sub> = <b>${P} kPa</b> · P<sub>هوا</sub> = ${Pa} kPa ⇒ <b>P<sub>پیمانه‌ای</sub> = P − P₀ = ${f(Pg,1)} kPa</b> ${Pg<0?'(منفی: خلأ نسبی؛ فشار از هوای بیرون کمتر است)':Pg===0?'(برابر هوا)':''}<br>${f(Pg/6.894757,1)} psi (گیج) · ${f(Pg/100,2)} bar · ${f(Pg/1.333224,0)} mmHg<br>${v.a!=='sea'?'فشارسنج گیج با تغییر ارتفاع، P₀ و در نتیجه عدد خوانده‌شده را (برای همان P مطلق) تغییر می‌دهد.':'لاستیک با «۲۵۰ kPa گیج» در سطح دریا ≈ 351 kPa مطلق دارد.'}`},
 n:'عقربه با کمی تأخیر به مقدار می‌رسد. ذرات گاز نمادین‌اند؛ تعداد آن‌ها متناسب با فشار مطلق در دمای ثابت گرفته شده است.',
 th:`<div class="th"><h4>مطلق، پیمانه‌ای و خلأ</h4><p class="eq">P<sub>گیج</sub> = P<sub>مطلق</sub> − P<sub>جو</sub></p><ul><li>P<sub>مطلق</sub> ≥ 0 و P<sub>گیج</sub> ≥ −P<sub>جو</sub>.</li><li>فشار منفی گیج یعنی «خلأ نسبی».</li><li>فشارسنج لاستیک، دستگاه پمپ و بیشتر گیج‌های صنعتی P<sub>گیج</sub> را می‌خوانند.</li></ul></div>`});
/* ---------- ۱۲) فشارسنج‌ها ---------- */
FLUID_TOPICS.push({id:'pressure-gauges',g:G,t:'فشارسنج‌ها',
 d:'سه نوع فشارسنج فلزی/الکتریکی: لولهٔ بوردون، آنروید (کپسول خلأ) و حسگر دیافراگمی با کرنش‌سنج.',
 c:[{k:'p',l:'فشار پیمانه‌ای',min:0,max:1000,val:600,step:10,fmt:v=>v+' kPa'}],
 s:[{k:'m',l:'نوع فشارسنج',o:[['bo','لولهٔ بوردون'],['an','آنروید (کپسول‌های خلأشده)'],['pz','حسگر دیافراگمی (پیزوالکتریک/کرنش‌سنج)']],val:'bo'}],
 b(w,v){const p=+v.p,p01=p/1000;
  if(v.m==='bo'){const dl=FL.dial(w,0,0,-.5,3.6,{min:0,max:1000,major:200,minor:50,unit:'kPa',title:'بوردون'});dl.set(p);const sw=(300-30*p01)*PI/180,Rb=1.9,pts=[];
   for(let i=0;i<=40;i++){const a=-PI/2+sw*i/40;pts.push(new T.Vector3(Rb*Math.cos(a),Rb*Math.sin(a)+.2,.1))}
   const tb=add(w,new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.2,14,false),std(0xd9a84a,.85,.3));tb.scale.z=.7;
   const e=pts[40];add(w,new T.SphereGeometry(.28,16,12),std(0xb7b7c7,.9,.3),e.x,e.y,.1);line(w,[[e.x,e.y,.2],[0,0,.2]],0xffffff,true);
   box(w,0,-2.15,0,.9,.8,.6,std(0x8a93a8,.9,.3));lab(w,'ورودی فشار',0,-3.1,0,'#cfd6f3',.6);arrow(w,[0,-4.4,0],[0,1,0],1.1,0xff9a4d);
   lab(w,'لولهٔ فلزی خمیدهٔ تخت',-4.8,1.6,0,'#ffd88a',.6);lab(w,'انتهای آزاد (اهرم‌بندی به عقربه)',e.x+3.2,e.y-1.4,0,'#ffd88a',.55);
   view(16,.04,0);return`<b>لولهٔ بوردون:</b> فشار داخلی مقطع بیضوی لوله را گردتر و لوله را «صاف‌تر» می‌کند؛ انتهای آزاد حرکت می‌کند و از راه اهرم و چرخ‌دنده عقربه را می‌چرخاند.<br>فشار = <b>${p} kPa</b> (${f(p/100,1)} bar · ${f(p/6.894757,0)} psi) · چرخش عقربه ≈ ${f(270*p01,0)}°<br>کاربرد: دیگ بخار، کپسول گاز، پمپ‌ها (اندازه‌گیری فشارهای بالا).`}
  if(v.m==='an'){FL.aneroid(w,-3.6,1.2,0,p01);const dl=FL.dial(w,3.4,2.2,0,2.8,{min:0,max:1000,major:200,minor:50,unit:'kPa',title:'آنروید'});dl.set(p);line(w,[[-1.4,1.2+1.1,.1],[.6,2.2,.1]],0xd8a24a);
   view(17,.06,1.6);return`<b>آنروید:</b> کپسول‌های فلزی موجدار و خلأشده زیر اثر فشار بیرونی جمع می‌شوند (و هنگام کاهش فشار باز می‌شوند)؛ این جابه‌جایی کوچک با اهرم و چرخ‌دنده بزرگ می‌شود.<br>فشار = <b>${p} kPa</b> · ضخامت کپسول‌ها ≈ ${f(100*(1-.45*p01),0)}٪ حالت بدون فشار<br>کاربرد: بارومتر و ارتفاع‌سنج هواپیما (بدون مایع، قابل حمل).`}
  /* دیافراگم */
  const R=2.6,dl=.9*p01*1.2,pr=[];for(let i=0;i<=24;i++){const x=R*i/24;pr.push(new T.Vector2(x,dl*Math.pow(1-Math.pow(x/R,2),2)))}
  add(w,new T.TorusGeometry(R+.15,.22,12,48),std(0x8a93a8,.9,.3),0,0,0).rotation.x=PI/2;add(w,new T.LatheGeometry(pr,48),std(0xc4ccdc,.9,.25,{side:T.DoubleSide}),0,0,0);
  add(w,new T.CylinderGeometry(R+.3,R+.3,1.4,48,1,true),glass(0xdff3ff,.1),0,-.8,0);
  [[0,0,0xff5577],[R*.55,0,0x4dd7ff],[-R*.55,0,0x4dd7ff],[0,0,0xff5577]].forEach(([x,z,c],i)=>{if(i<3)box(w,x,dl*Math.pow(1-Math.pow(Math.abs(x)/R,2),2)+.06,0,.7,.05,.35,std(c,.2,.4))});
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)if(i*i+j*j<=5)arrow(w,[i*.9,-2.2,j*.9],[0,1,0],.5+1.4*p01,0xff9a4d);
  const lv=FL.live(w,0,6.4,0,.9,'#9deaff');lv.set('V_out = '+f(10*p01,2)+' mV');lab(w,'کرنش‌سنج‌ها (R₁..R₄ در پل وتستون)',0,3.6,0,'#ffd88a',.6);lab(w,'دیافراگم',-5,1.4,0,'#cfd6f3',.6);
  view(15,.4,.5);return`<b>حسگر دیافراگمی:</b> فشار دیافراگم نازک را خم می‌کند؛ کرنش‌سنج‌ها (وسط کشیده، لبه فشرده) مقاومتشان را تغییر می‌دهند و پل وتستون ولتاژ می‌دهد.<br>فشار = <b>${p} kPa</b> · خیز مرکز ≈ ${f(p01*.1,2)} mm (نمایشی) · V<sub>out</sub> ≈ <b>${f(10*p01,2)} mV</b> (حساسیت فرضی 2 mV/V با تغذیهٔ 5 V در تمام‌مقیاس 1000 kPa)<br>کاربرد: حسگرهای خودرو، گوشی‌های هوشمند، پزشکی.`},
 n:'تمام تغییرات شکل برای دیده‌شدن بزرگ‌نمایی شده‌اند؛ مقادیر ولتاژ تقریبی و آموزشی‌اند.',
 th:`<div class="th"><h4>مقایسه</h4><ul><li><b>بوردون:</b> سازهٔ فلزی، فشار بالا، مناسب برای گاز و مایع.</li><li><b>آنروید:</b> مرجع خلأ دارد، فشار مطلق/جوّ را می‌سنجد (بارومتر).</li><li><b>دیافراگمی:</b> خروجی الکتریکی، مناسب ثبت دیجیتال.</li><li>برخلاف مانومتر مایعی، این‌ها را می‌توان کالیبره و حمل کرد.</li></ul></div>`});
})();
