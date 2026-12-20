/* EVAN · فیزیک: نیروهای بین مولکولی، مویینگی، کشش سطحی، دگرچسبی، همچسبی */
(function(){
const {T,add,lab,std,box,col,arrow,line,f,clamp,glass,liqM,fill,LQ,g}=FL,G='خواص مولکولی مایعات',PI=Math.PI;
const cyl=(w,a,b,r,c)=>{const d=b.clone().sub(a),L=d.length(),m=add(w,new T.CylinderGeometry(r,r,L,10),std(c,.2,.5));m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
const sph=(w,p,r,c)=>add(w,new T.SphereGeometry(r,24,16),std(c,.1,.4),p.x,p.y,p.z);
const water=(w,O,d1,d2,s)=>{sph(w,O,.55*s,0xff4d4d);[d1,d2].forEach(d=>{const H=O.clone().addScaledVector(d.clone().normalize(),.96*s);sph(w,H,.3*s,0xf4f6ff);cyl(w,O,H,.07*s,0xcfd6ee)})};
/* ---------- ۱) نیروهای بین مولکولی ---------- */
const SG=3.40,EP=0.01034,EVJ=1.602176634e-19,Dby=3.33564e-30,K4=1.11265e-10;
const Ulj=r=>4*EP*(Math.pow(SG/r,12)-Math.pow(SG/r,6)),Flj=r=>24*EP/r*(2*Math.pow(SG/r,12)-Math.pow(SG/r,6));
const plot=(w,fn,rmin,rmax,ys,xl,yl,mark)=>{const X=r=>(r-6.5)*2.2,pts=[];for(let r=rmin;r<=rmax+1e-9;r+=.05){const y=fn(r)*ys;if(y<=7&&y>=-6)pts.push([X(r),y,0])}
 line(w,pts,0xffc15a);line(w,[[-8.5,0,0],[8.8,0,0]],0x8890b8);line(w,[[-8.2,-6,0],[-8.2,7.5,0]],0x8890b8);
 [4,6,8,10].forEach(r=>{line(w,[[X(r),0,0],[X(r),-.3,0]],0x8890b8);lab(w,r+' Å',X(r),-.9,0,'#aab4dd',.55)});lab(w,xl,7.2,.9,0,'#9deaff',.6);lab(w,yl,-8.2,8.1,0,'#9deaff',.6);
 if(mark){const y=clamp(fn(mark)*ys,-6,7),m=add(w,new T.SphereGeometry(.28,16,12),new T.MeshBasicMaterial({color:0xffffff,depthTest:false}),X(mark),y,0);m.renderOrder=11;line(w,[[X(mark),0,0],[X(mark),y,0]],0xffffff,true)}return X};
const th1=`<div class="th"><h4>انواع نیروی بین مولکولی</h4><p>مولکول‌ها با هم نیروی الکتریکی ضعیف‌تری از پیوند شیمیایی دارند که دمای جوش، گران‌روی، کشش سطحی و حالت ماده را تعیین می‌کند:</p><ul><li><b>وان‌دروالس (لاندون/پراکندگی):</b> در همهٔ مولکول‌ها از دوقطبی‌های لحظه‌ای؛ با اندازهٔ ابر الکترونی (جرم مولی) زیاد می‌شود. U ∝ −1/r⁶</li><li><b>دوقطبی–دوقطبی:</b> میان مولکول‌های قطبی (مثل HCl). U ∝ −1/r³ (هم‌راستا) یا ∝ −1/(kT·r⁶) (میانگین چرخشی)</li><li><b>پیوند هیدروژنی:</b> H متصل به F، O یا N با اتم الکترونگاتیو مولکول مجاور؛ قوی‌ترین نیروی بین‌مولکولی (≈ ۱۰–۴۰ kJ/mol)</li></ul><p><b>مدل لنارد–جونز:</b> U(r) = 4ε[(σ/r)¹² − (σ/r)⁶] ، F = −dU/dr = (24ε/r)[2(σ/r)¹² − (σ/r)⁶]. کمینهٔ انرژی در r = 2<sup>1/6</sup>σ ≈ 1.12σ با U = −ε. جملهٔ ۱/r¹² دافعهٔ ناشی از اصل طرد پائولی و جملهٔ ۱/r⁶ جاذبهٔ وان‌دروالس است.</p></div>`;
FLUID_TOPICS.push({id:'intermolecular',g:G,t:'نیروهای بین مولکولی',
 d:'نیروهای جاذبه و دافعه میان مولکول‌ها؛ سه نوع: وان‌دروالس، دوقطبی–دوقطبی و پیوند هیدروژنی. فاصله را تغییر دهید و نیرو و انرژی را ببینید.',
 c:[{k:'r',l:'فاصلهٔ مرکز دو مولکول r',min:3,max:10,val:4.2,step:.05,fmt:v=>f(v,2)+' Å',show:v=>v.m!=='hb'},{k:'n',l:'تعداد پیوند هیدروژنی مولکول مرکزی',min:1,max:4,val:4,fmt:v=>v,show:v=>v.m==='hb'}],
 s:[{k:'m',l:'نوع برهم‌کنش',o:[['lj','وان‌دروالس / لاندون (دو اتم آرگون)'],['dd','دوقطبی–دوقطبی (دو مولکول HCl)'],['hb','پیوند هیدروژنی (آب)']],val:'lj'}],
 b(w,v){const r=+v.r;
  if(v.m==='lj'){const U=Ulj(r)*1e3,Fp=Flj(r)*1602.18,x=r/2;
   [-1,1].forEach(s=>{const m=add(w,new T.SphereGeometry(SG/2,32,24),std(0x7fb0ff,.1,.35),s*x,11,0);m.material.transparent=true;m.material.opacity=.9});
   const att=Fp<0,len=Math.min(3.4,.9+Math.log10(1+Math.abs(Fp))*1.1),cc=att?0x6dffb0:0xff6a6a;
   [-1,1].forEach(s=>arrow(w,[s*(x+SG/2+(att?len+.3:.3)),11,0],[att?-s:s,0,0],len,cc));
   lab(w,(att?'جاذبه':'دافعه')+' · |F| = '+f(Math.abs(Fp),Math.abs(Fp)<10?2:1)+' pN',0,14.3,0,att?'#8dffc4':'#ff9a9a',.8);
   line(w,[[-x,9,0],[x,9,0]],0xffffff,false);lab(w,'r = '+f(r,2)+' Å',0,8.3,0,'#ffffff',.6);
   plot(w,r2=>Ulj(r2)*1e3,3.3,10,.28,'r','U (meV)',0,r);
   const rm=Math.pow(2,1/6)*SG;lab(w,'کمینه: r≈'+f(rm,2)+' Å',(rm-6.5)*2.2+1.5,-4.2,0,'#6dffb0',.55);
   S_view(30,.12,4.5);
   return`<b>آرگون (Ar–Ar)</b> · σ = 3.40 Å · ε = 10.34 meV<br>r = <b>${f(r,2)} Å</b> · U = <b>${f(U,2)} meV</b> = ${f(U*1e-3*96.485,3)} kJ/mol · F = <b>${f(Fp,Math.abs(Fp)<10?2:1)} pN</b> (${att?'جاذبه':'دافعه'})<br>${r<SG?'r < σ: دافعهٔ شدید (ابرهای الکترونی هم‌پوشانی دارند).':Math.abs(r-rm)<.12?'نزدیک r<sub>min</sub>: برآیند نیرو ≈ ۰ و انرژی کمینه (فاصلهٔ تعادلی).':r>rm?'r > r<sub>min</sub>: جاذبه غالب است و با دور شدن به‌سرعت (∝1/r⁷) کم می‌شود.':'σ < r < r<sub>min</sub>: دافعه هنوز بر جاذبه غالب است.'}`}
  if(v.m==='dd'){const p=1.08*Dby,U=-2*p*p/(K4*Math.pow(r*1e-10,3))/EVJ*1e3,kT=1.380649e-23*298.15,Uk=-(2/3)*Math.pow(p,4)/(K4*K4*kT*Math.pow(r*1e-10,6))/EVJ*1e3,x=r/2;
   [-1,1].forEach(s=>{const c=s*x;sph(w,new T.Vector3(c-.63,11,0),.95,0x5bd96a);sph(w,new T.Vector3(c+.64,11,0),.45,0xf4f6ff);cyl(w,new T.Vector3(c-.63,11,0).setZ(0).setX(c-.63),new T.Vector3(c+.64,11,0),.08,0xcfd6ee);
    lab(w,'δ−',c-.63,12.7,0,'#ffb0b0',.7);lab(w,'δ+',c+.64,12.7,0,'#9fd0ff',.7);arrow(w,[c-.9,9.4,0],[1,0,0],1.8,0xffc15a)});
   lab(w,'دوقطبی (p = 1.08 D)',0,14.4,0,'#ffd88a',.7);
   arrow(w,[x-.9,11,0],[1,0,0],.01,0);
   plot(w,r2=>-2*Math.pow(1.08*Dby,2)/(K4*Math.pow(r2*1e-10,3))/EVJ*1e3,3,10,.1,'r','U (meV)',0,r);
   S_view(30,.12,4.5);
   return`<b>HCl···HCl (آرایش سر به دم)</b> · p = 1.08 D<br>r = <b>${f(r,2)} Å</b> · انرژی هم‌راستا: U = −2p²/(4πε₀r³) = <b>${f(U,1)} meV</b> = ${f(U*1e-3*96.485,2)} kJ/mol<br>میانگین چرخشی در ۲۹۸ K (کیسوم): U = −(2/3)p⁴/[(4πε₀)²kT r⁶] = <b>${f(Uk,2)} meV</b> — مولکول‌ها در گاز و مایع تصادفی جهت‌گیری می‌کنند، پس اثر خالص بسیار کمتر از حالت هم‌راستاست.`}
  /* پیوند هیدروژنی: مولکول آب مرکزی با تا ۴ همسایه (چهاروجهی) */
  const n=+v.n,s=2.2,D=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(a=>new T.Vector3(...a).normalize()),O=new T.Vector3(0,0,0);
  water(w,O,D[0],D[1],s);
  for(let k=0;k<n;k++){const d=D[k],P=d.clone().multiplyScalar(2.8*s),u=new T.Vector3().crossVectors(d,new T.Vector3(0,1,.3)).normalize();
   if(k<2){water(w,P,d.clone().multiplyScalar(.6122).addScaledVector(u,.7907),d.clone().multiplyScalar(.6122).addScaledVector(u,-.7907),s);line(w,[d.clone().multiplyScalar(.96*s).toArray(),P.clone().addScaledVector(d,-.55*s).toArray()],0x7defff,true)}
   else{water(w,P,d.clone().negate(),d.clone().multiplyScalar(.25).addScaledVector(u,.968),s);line(w,[P.clone().addScaledVector(d,-.96*s).toArray(),O.clone().addScaledVector(d,.55*s).toArray()],0x7defff,true)}}
  lab(w,'δ−',0,-1.4*s,0,'#ffb0b0',.8);lab(w,'پیوند هیدروژنی: O–H···O ≈ 2.8 Å',0,7.6,0,'#7defff',.75);
  lab(w,'خط‌چین فیروزه‌ای = پیوند هیدروژنی',0,-8,0,'#7defff',.6);
  S_view(21,.28,0);
  return`مولکول آب مرکزی با <b>${n}</b> پیوند هیدروژنی (حداکثر ۴ در یخ و ≈ ۳٫۴ در آب مایع)<br>انرژی هر پیوند هیدروژنی ≈ 20 kJ/mol → کل ≈ <b>${n*20} kJ/mol</b>، در حالی که پیوند کووالانسی O–H ≈ 464 kJ/mol است. فاصلهٔ O···O ≈ 2.8 Å و زاویهٔ H–O–H ≈ 104.5°.<br>این پیوندها دلیل دمای جوش بالای آب (100 °C در برابر H₂S با −60 °C)، کشش سطحی زیاد و کم‌چگال‌تر بودن یخ‌اند.`},
 n:'پارامترهای آرگون (σ، ε) از دادهٔ آموزشیِ مدل لنارد–جونز‌اند؛ محاسبهٔ دوقطبی فقط برای آرایش هم‌راستا و مرتبهٔ بزرگی است. اندازه‌های اتم‌ها در تصویر نمادین‌اند.',th:th1});
function S_view(d,y,ty){FL.S.view(d,y,ty)}
/* ---------- ۲) مویینگی ---------- */
const CAP={water:{n:'آب – شیشه',g:.0728,th:0,r:1000,c:0x39a0ff},hg:{n:'جیوه – شیشه',g:.485,th:140,r:13600,c:0xc7ced9},alc:{n:'اتانول – شیشه',g:.0223,th:0,r:790,c:0xff8fc8}};
FLUID_TOPICS.push({id:'capillarity',g:G,t:'مویینگی',
 d:'بالا رفتن (یا پایین رفتن) مایع در لوله‌های باریک. سه لوله با شعاع‌های r، 2r و 3r را ببینید؛ هرچه لوله باریک‌تر، اثر بزرگ‌تر.',
 c:[{k:'r',l:'کوچک‌ترین شعاع لوله r',min:.2,max:1.5,val:.5,step:.05,fmt:v=>f(v,2)+' mm'}],
 s:[{k:'q',l:'مایع و جنس لوله',o:Object.keys(CAP).map(k=>[k,CAP[k].n]),val:'water'}],
 b(w,v){const L=CAP[v.q],r0=+v.r,sv=.09,R=[r0,2*r0,3*r0],X=[-4.6,0,4.6];
  box(w,0,-1.5,0,15,3.4,6,glass(0xdff3ff,.12));box(w,0,-1.55,0,14.6,3.1,5.6,liqM(L.c,.55));
  R.forEach((rm,i)=>{const rv=.2+.19*rm,h=2*L.g*Math.cos(L.th*PI/180)/(L.r*g*rm*1e-3)*1e3,hv=h*sv,x=X[i],ib=rv*.86;
   FL.tube(w,x,-2.8,9.6,rv);fill(w,x,-2.8,hv,ib,L.c,0,.85);
   const concave=L.th<90,d=Math.min(.7*rv,.9*rv*Math.abs(Math.cos(L.th*PI/180))+.05),pr=[];for(let k=0;k<=12;k++){const xx=ib*k/12;pr.push(new T.Vector2(xx,(concave?1:-1)*d*Math.pow(k/12,2)))}
   const mm=add(w,new T.LatheGeometry(pr,40),liqM(L.c,.95),x,hv,0);if(!concave)mm.position.y+=0;
   lab(w,'r = '+f(rm,2)+' mm',x,10.4,0,'#ffe08a',.7);lab(w,'h = '+(h>=0?'+':'')+f(h,1)+' mm',x,9.5+.0,0,h>=0?'#8dffc4':'#ff9a9a',.7);
   if(Math.abs(h)>1)line(w,[[x+rv+.3,0,0],[x+rv+.3,hv,0]],0xffffff,true)});
  line(w,[[-7.5,0,0],[7.5,0,0]],0xffffff,true);lab(w,'سطح آزاد مایع در ظرف',5.2,.55,3.2,'#ffffff',.55);
  FL.ruler(w,-8.8,0,9,.9,2,i=>i*10+' mm',0);FL.ruler(w,-8.8,-2.7,0,.9,1,i=>String(-30+i*10),0);
  S_view(27,.16,3.5);
  const row=R.map(rm=>{const h=2*L.g*Math.cos(L.th*PI/180)/(L.r*g*rm*1e-3)*1e3;return`r = ${f(rm,2)} mm → h = <b>${h>=0?'+':''}${f(h,1)} mm</b>`}).join(' &nbsp;|&nbsp; ');
  return`<b>${L.n}</b> · γ = ${f(L.g*1e3,1)} mN/m · θ = ${L.th}° · ρ = ${L.r} kg/m³<br>${row}<br>${L.th<90?'مایع ترکنندهٔ دیواره است: سطح مقعر و مایع بالا می‌رود (دگرچسبی > همچسبی).':'مایع ترکنندهٔ دیواره نیست: سطح محدب و مایع پایین می‌رود (همچسبی > دگرچسبی).'}`},
 n:'ارتفاع‌ها با مقیاس ۱ mm = ۰٫۰۹ واحد رسم شده‌اند ولی شعاع لوله‌ها برای دیدن‌پذیری بزرگ‌نمایی دارد. زاویهٔ تماس آب–شیشهٔ تمیز ≈ ۰ و جیوه–شیشه ≈ ۱۴۰° است.',
 th:`<div class="th"><h4>قانون ژورن</h4><p>مایع در لولهٔ باریک تا جایی بالا می‌رود که نیروی کشش سطحیِ عمودی (حول محیط لوله) با وزن ستون مایع برابر شود:</p><p class="eq">2πrγ cosθ = ρ g (πr²h) ⇒ <b>h = 2γ cosθ / (ρ g r)</b></p><ul><li>h با شعاع <b>وارونه</b> متناسب است: نصف‌شدن شعاع، دو برابر شدن ارتفاع.</li><li>θ &lt; 90° (آب–شیشه): cosθ &gt; 0 → بالا رفتن؛ θ &gt; 90° (جیوه–شیشه): cosθ &lt; 0 → پایین رفتن.</li><li>کاربرد: بالا رفتن آب در خاک و ریشهٔ گیاه، جذب نفت در فتیله، دستمال کاغذی.</li></ul><p>مثال: آب در لولهٔ r = 0.5 mm → h = 2×0.0728/(1000×9.8×5×10⁻⁴) ≈ 29.7 mm.</p></div>`});
/* ---------- ۳) کشش سطحی ---------- */
const GM={water:['آب (20 °C)',.0728,0xaee4ff],soap:['آب صابون',.025,0xffa7e8],alc:['اتانول',.0223,0xff8fc8],hg:['جیوه',.485,0xc7ced9]};
FLUID_TOPICS.push({id:'surface-tension',g:G,t:'کشش سطحی',
 d:'مولکول‌های سطح مایع فقط از یک طرف همسایه دارند و به درون کشیده می‌شوند؛ سطح مثل پردهٔ کشسان رفتار می‌کند. سه مدل: مولکول‌ها، قاب سیمی با لایهٔ صابون و سوزن شناور.',
 c:[{k:'L',l:'طول میله / سوزن',min:2,max:12,val:6,step:.5,fmt:v=>f(v,1)+' cm',show:v=>v.m==='frame'||v.m==='float'},{k:'dx',l:'جابه‌جایی میله Δx',min:0,max:8,val:2,step:.5,fmt:v=>f(v,1)+' cm',show:v=>v.m==='frame'},{k:'rn',l:'شعاع سوزن فولادی',min:.2,max:1.3,val:.5,step:.05,fmt:v=>f(v,2)+' mm',show:v=>v.m==='float'}],
 s:[{k:'m',l:'مدل',o:[['mol','مولکول‌های سطح و درون مایع'],['frame','قاب سیمی با لایهٔ صابون (F = 2γL)'],['float','سوزن فولادی روی آب']],val:'mol'},{k:'q',l:'مایع',o:Object.keys(GM).map(k=>[k,GM[k][0]+' — γ = '+GM[k][1]*1e3+' mN/m']),val:'water'}],
 b(w,v){const [nm,ga,cc]=GM[v.q];
  if(v.m==='mol'){const pts=[],rows=7,cols=11,m=new T.InstancedMesh(new T.SphereGeometry(.42,16,12),std(0x6fb6ff,.1,.35),rows*cols),o=new T.Object3D();
   for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=(i-(cols-1)/2)*1.0+(j%2?.5:0),y=2-j*.88;pts.push([x,y,Math.random()*6])}
   w.add(m);const hl=(x,y)=>{const mm=sph(w,new T.Vector3(x,y,0),.5,0xffd84d);return mm};
   FL.S.ticks.push((t)=>{pts.forEach((p,i)=>{o.position.set(p[0]+Math.sin(t*3+p[2])*.07,p[1]+Math.cos(t*2.7+p[2]*1.3)*.07,0);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true});
   const gas=FL.pts(w,34,.35,0xaab4dd);for(let i=0;i<34;i++)gas.P.set([(Math.random()-.5)*11,3+Math.random()*3.5,(Math.random()-.5)*1],i*3);gas.upd();
   hl(0,.24);hl(2,2);
   /* درون: نیروهای متقارن؛ سطح: برآیند رو به درون */
   [[1,0],[-1,0],[.5,.88],[-.5,.88],[.5,-.88],[-.5,-.88]].forEach(a=>arrow(w,[0,.24,.6],[a[0],a[1],0],1.15,0x8fa0c8));
   [[1,0],[-1,0],[.5,-.88],[-.5,-.88]].forEach(a=>arrow(w,[2,2,.6],[a[0],a[1],0],1.0,0x8fa0c8));
   arrow(w,[2,2,.9],[0,-1,0],2.3,0xff5577);
   lab(w,'مولکول درون: برآیند ≈ ۰',0,-3.4,.6,'#ffe08a',.65);lab(w,'مولکول سطح: برآیند رو به درون',3.2,3.3,.6,'#ff9aae',.65);lab(w,'هوا (چگالی کم)',-3.6,4.4,0,'#aab4dd',.6);
   FL.S.view(14,.12,.4);
   return`<b>${nm}</b> · کشش سطحی γ = ${f(ga*1e3,1)} mN/m = ${f(ga,4)} N/m (= J/m²)<br>مولکول درون مایع از همهٔ جهت‌ها به‌طور متقارن کشیده می‌شود و برآیند صفر است؛ مولکول سطح از بالا (هوا) تقریباً نیرویی ندارد و برآیند رو به درون است. برای ساختن سطح بیشتر باید کار انجام شود: W = γ ΔA — به همین دلیل مایع می‌خواهد کمترین سطح (کره) را داشته باشد.`}
  if(v.m==='frame'){const Lc=+v.L,dx=+v.dx,F=2*ga*Lc/100,Wd=Lc*.8,yt=7,h0=3.5,yr=yt-(h0+dx)*.8,wr=std(0xd0d4e0,.8,.3);
   [-Wd/2,Wd/2].forEach(x=>col(w,x,yt-14.5,yt,.07,wr));box(w,0,yt,0,Wd+.3,.15,.15,wr);
   const fm=new T.Mesh(new T.PlaneGeometry(Wd,yt-yr),new T.MeshPhysicalMaterial({color:cc,transparent:true,opacity:.35,side:T.DoubleSide,roughness:.1,clearcoat:1,iridescence:1,depthWrite:false}));fm.position.set(0,(yt+yr)/2,0);w.add(fm);
   add(w,new T.CylinderGeometry(.11,.11,Wd+.2,16),std(0xffb84d,.7,.3),0,yr,0).rotation.z=PI/2;
   arrow(w,[0,yr,.4],[0,1,0],Math.min(4,1+F*400),0xff5577);const mg=F/g*1e3;
   arrow(w,[Wd/2+.6,yr-.1,.4],[0,-1,0],Math.min(4,1+F*400),0xffe08a);
   lab(w,'F = 2γL = '+f(F*1e3,2)+' mN',Wd/2+3.2,yr+1.1,0,'#ff9aae',.65);lab(w,'(دو سطح لایه → ضریب ۲)',Wd/2+3.2,yr+.2,0,'#cfd6f3',.5);
   if(dx>0){line(w,[[-Wd/2-.8,yt-h0*.8,0],[-Wd/2-.8,yr,0]],0xffffff,true);lab(w,'Δx = '+f(dx,1)+' cm',-Wd/2-2.7,(yt-h0*.8+yr)/2,0,'#fff',.6)}
   lab(w,'L = '+f(Lc,1)+' cm',0,yt+1,0,'#9deaff',.7);
   FL.S.view(20,.1,yt-4);
   const E=2*ga*(Lc/100)*(dx/100);
   return`<b>${nm}</b>: γ = ${f(ga*1e3,1)} mN/m · L = ${f(Lc,1)} cm<br>نیروی کشش لایه روی میله: F = 2γL = <b>${f(F*1e3,2)} mN</b> (جرم معادل برای نگه‌داشتن: ${f(mg,2)} g)<br>برای کشیدن میله به اندازهٔ Δx = ${f(dx,1)} cm: ΔA = 2LΔx = ${f(2*Lc*dx,1)} cm² → کار = γΔA = <b>${f(E*1e3,3)} mJ</b>`}
  /* سوزن روی آب */
  const Lc=+v.L,rn=+v.rn,Wn=7800*PI*rn*rn*1e-6*(Lc/100)*g,Fm=2*ga*(Lc/100),ratio=Wn/Fm,hgm=v.q==='hg',sink=ratio>1&&!hgm,dip=hgm?.15:sink?0:1.7*Math.min(1,ratio),sy=sink?-3.7:-dip+.35;
  const geo=new T.PlaneGeometry(22,8,160,4),ps=geo.attributes.position;for(let i=0;i<ps.count;i++){const x=ps.getX(i);ps.setZ(i,-dip*Math.exp(-x*x/(2*1.1*1.1)))}geo.computeVertexNormals();
  const sf=add(w,geo,new T.MeshPhysicalMaterial({color:cc,transparent:true,opacity:.6,side:T.DoubleSide,roughness:.08,clearcoat:1,depthWrite:false}));sf.rotation.x=-PI/2;
  box(w,0,-2.6,0,22,5.2,8,liqM(cc,.28));
  const nd=add(w,new T.CylinderGeometry(.35+rn*.25,.35+rn*.25,7.4,24),std(0xa8afc0,.9,.25),0,sy,0);nd.rotation.x=PI/2;
  if(!sink&&!hgm){arrow(w,[-1.1,-dip+.55,3.4],[-.4,1,0],2.2,0xff5577);arrow(w,[1.1,-dip+.55,3.4],[.4,1,0],2.2,0xff5577)}
  arrow(w,[0,sy,4.3],[0,-1,0],Math.min(3.5,.8+ratio*2.2),0xffe08a);lab(w,'وزن mg',2.2,sy-1.1,4.3,'#ffe08a',.6);lab(w,'کشش سطحی',-3.6,sy+1.6,4.3,'#ff9aae',.6);
  FL.S.view(16,.2,-1);
  return`سوزن فولادی (ρ = 7800 kg/m³): L = ${f(Lc,1)} cm، r = ${f(rn,2)} mm<br>وزن = <b>${f(Wn*1e3,2)} mN</b> · بیشینهٔ نیروی کشش سطحی (≈ 2γL، حالت θ→0) = <b>${f(Fm*1e3,2)} mN</b> · نسبت = ${f(ratio,2)}<br>${hgm?'روی جیوه سوزن به‌علت شناوری (ρ جیوه > ρ سوزن) شناور می‌ماند، نه به‌علت کشش سطحی.':sink?'<b>سوزن فرو می‌رود:</b> وزن از بیشینهٔ نیروی کشش سطحی بیشتر است. (شعاع بحرانی فولاد روی آب ≈ 0.78 mm)':'<b>شناور می‌ماند:</b> سطح آب فرو می‌رود و نیروی کشش سطحیِ رو به بالا وزن را خنثی می‌کند.'}`},
 n:'در مدل سوزن، اثر شناوری ناشی از جابه‌جایی آب ناچیز در نظر گرفته شده و زاویهٔ تماس ≈ ۰ است؛ فروفتگی سطح برای دیدن‌پذیری بزرگ‌نمایی دارد.',
 th:`<div class="th"><h4>تعریف کشش سطحی</h4><p><b>γ = F / ℓ</b> (نیرو بر واحد طول خطِ مرزی، N/m) یا <b>γ = ΔE / ΔA</b> (انرژی سطحی بر واحد سطح، J/m²).</p><ul><li>قاب سیمی: لایه دو سطح (بالا و پایین) دارد، پس <b>F = 2γL</b> و کار افزایش سطح <b>W = γΔA = 2γLΔx</b>.</li><li>سوزن: شرط شناوری ≈ <b>mg ≤ 2γL</b>.</li><li>قطرهٔ کروی: فشار اضافهٔ درونی (لاپلاس) <b>ΔP = 2γ/R</b>، و حباب صابون با دو سطح <b>ΔP = 4γ/R</b>.</li><li>با افزایش دما γ کم می‌شود (آب: ≈ 75.6 mN/m در 0 °C و ≈ 58.9 mN/m در 100 °C). صابون γ را کم می‌کند.</li></ul></div>`});
/* ---------- ۴) دگرچسبی ---------- */
const ADH={wg:['آب روی شیشهٔ تمیز',.0728,15,0x39a0ff],wp:['آب روی پارافین (موم)',.0728,105,0x39a0ff],wt:['آب روی تفلون',.0728,114,0x39a0ff],hg:['جیوه روی شیشه',.485,140,0xc7ced9],ag:['اتانول روی شیشه',.0223,10,0xff8fc8]};
FLUID_TOPICS.push({id:'adhesion',g:G,t:'دگرچسبی (چسبندگی)',
 d:'نیروی جاذبه بین مولکول‌های مایع و مولکول‌های سطح جامد (غیرهمجنس). نسبت آن به همچسبی، شکل قطره و زاویهٔ تماس را تعیین می‌کند.',
 c:[{k:'V',l:'حجم قطره',min:5,max:40,val:15,step:1,fmt:v=>v+' μL'}],
 s:[{k:'q',l:'جفت مایع و جامد',o:Object.keys(ADH).map(k=>[k,ADH[k][0]]),val:'wg'}],
 b(w,v){const [nm,ga,th,cc]=ADH[v.q],V=+v.V,t=th*PI/180,ct=Math.cos(t),k=(2-3*ct+ct*ct*ct)/3,R=Math.cbrt(V/(PI*k)),a=R*Math.sin(t),H=R*(1-ct),s=1.2;
  box(w,0,-.4,0,Math.max(28,a*2*s+8),.8,16,std(th>90?0xd9c27a:0x9fb5c8,.1,.6,{transparent:true,opacity:.85}));
  const m=liqM(cc,.9),cap=add(w,new T.SphereGeometry(R*s,64,40,0,2*PI,0,t),m,0,-R*ct*s,0);add(w,new T.CircleGeometry(a*s,48),m,0,.01,0).rotation.x=-PI/2;
  /* نیروهای خط تماس سه‌فازی (برش جانبی در راست قطره) */
  const px=a*s,gx=3.2;lab(w,'γ_SV',px+gx+.9,.9,0,'#8dffc4',.6);lab(w,'γ_SL',px-gx*.8,-1.3,0,'#9fd0ff',.6);lab(w,'γ_LV',px-1.2+(th>90?3:0),Math.max(2.2,H*s*.55)+1.2,0,'#ffb0b0',.6);
  arrow(w,[px,.15,.2],[1,0,0],gx,0x8dffc4);arrow(w,[px,.15,.2],[-1,0,0],gx*Math.abs(ct)*.9+.4,0x9fd0ff);
  const tx=-Math.cos(t),ty=Math.sin(t);arrow(w,[px,.15,.2],[tx,ty,0],gx,0xff8c9c);
  line(w,[[px,.15,.2],[px+gx*.7,.15,.2]],0xffffff,true);lab(w,'θ = '+th+'°',px+gx*.95+(th>90?.2:1.2),.0+1.5,0,'#ffe08a',.75);
  FL.S.view(18+px*.8,.12,1.4);
  const wa=ga*(1+ct),wc=2*ga;
  return`<b>${nm}</b> · γ<sub>LV</sub> = ${f(ga*1e3,1)} mN/m · زاویهٔ تماس θ = <b>${th}°</b><br>قطره: حجم ${V} μL → شعاع پایه ≈ ${f(a,2)} mm، ارتفاع ≈ ${f(H,2)} mm<br>کار دگرچسبی W<sub>a</sub> = γ(1 + cosθ) = <b>${f(wa*1e3,1)} mN/m</b> · کار همچسبی W<sub>c</sub> = 2γ = ${f(wc*1e3,1)} mN/m · نسبت W<sub>a</sub>/W<sub>c</sub> = <b>${f(wa/wc,2)}</b><br>${th<90?'دگرچسبی نسبتاً بزرگ‌تر: مایع «تر می‌کند» (آب‌دوست) و روی سطح پخش می‌شود.':'همچسبی غالب: مایع «تر نمی‌کند» (آب‌گریز) و قطرهٔ گرد می‌ماند.'}`},
 n:'شکل قطره برای حجم‌های کوچک (کروی‌-کلاهک) با تقریب ثابت‌بودن انحنا رسم شده و از اثر وزن صرف‌نظر شده است. زاویه‌های تماس مقادیر آموزشی تقریبی‌اند.',
 th:`<div class="th"><h4>معادلهٔ یانگ و کار چسبندگی</h4><p class="eq">γ<sub>SV</sub> = γ<sub>SL</sub> + γ<sub>LV</sub> cosθ</p><p>از رابطهٔ یانگ–دوپره: <b>W<sub>a</sub> = γ<sub>LV</sub>(1 + cosθ)</b> (کار جداکردن مایع از جامد) و <b>W<sub>c</sub> = 2γ<sub>LV</sub></b> (کار جداکردن مایع از خودش).</p><ul><li>θ &lt; 90°: W<sub>a</sub> &gt; W<sub>c</sub>/2 → مایع ترکننده؛ θ ≈ 0: ترکنندگی کامل.</li><li>θ &gt; 90°: مایع ترنکننده؛ θ &gt; 150°: ابرآب‌گریز (برگ نیلوفر آبی).</li><li>ضریب پخش: S = W<sub>a</sub> − W<sub>c</sub>؛ اگر S ≥ 0 مایع کاملاً پخش می‌شود.</li><li>پیامد: مویینگی، چسبیدن رنگ به دیوار، و شیشه‌پاک‌کن.</li></ul></div>`});
/* ---------- ۵) همچسبی ---------- */
FLUID_TOPICS.push({id:'cohesion',g:G,t:'همچسبی (چسبندگیِ درونی)',
 d:'نیروی جاذبه بین مولکول‌های همجنس درون مایع. در درون مایع برآیند صفر است ولی روی سطح رو به درون می‌شود و مایع را به‌صورت قطره درمی‌آورد.',
 c:[{k:'T',l:'دما (جنبش مولکول‌ها)',min:0,max:100,val:20,step:5,fmt:v=>v+' °C'}],
 s:[{k:'q',l:'مایع',o:Object.keys(GM).map(k=>[k,GM[k][0]]),val:'water'}],
 b(w,v){const [nm,ga0,cc]=GM[v.q],T0=+v.T,ga=v.q==='water'?.07564-1.477e-4*T0:ga0,rho=v.q==='hg'?13534:v.q==='alc'?789:1000,lc=Math.sqrt(ga/(rho*g))*1e3,N=5,sp=1.5,pts=[],m=new T.InstancedMesh(new T.SphereGeometry(.4,14,10),std(cc,.1,.35),N*N*N),o=new T.Object3D();
  const amp=.04+T0/100*.2;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let k=0;k<N;k++)pts.push([(i-2)*sp,(j-2)*sp,(k-2)*sp,Math.random()*6]);w.add(m);
  FL.S.ticks.push(t=>{pts.forEach((p,i)=>{o.position.set(p[0]+Math.sin(t*3+p[3])*amp,p[1]+Math.cos(t*2.6+p[3]*1.7)*amp,p[2]+Math.sin(t*3.3+p[3]*.6)*amp);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true});
  m.material.transparent=true;m.material.opacity=.75;
  sph(w,new T.Vector3(0,0,0),.55,0xffd84d);sph(w,new T.Vector3(0,2*sp,0),.55,0xff7a9a);
  [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(a=>arrow(w,[0,0,0],a,1.1,0xffd84d));
  [[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]].forEach(a=>arrow(w,[0,2*sp,0],a,1.0,0xaab4dd));arrow(w,[0,2*sp,0],[0,-1,0],2.2,0xff5577);
  lab(w,'درون مایع: برآیند همچسبی = ۰',6.8,0,0,'#ffe08a',.65);lab(w,'مولکول سطح: برآیند رو به درون',6.8,3.2,0,'#ff9aae',.65);
  FL.S.view(19,.3,.6);
  return`<b>${nm}</b> · γ = ${f(ga*1e3,1)} mN/m (در ${v.q==='water'?T0+' °C':'دمای اتاق'}) · کار همچسبی W<sub>c</sub> = 2γ = <b>${f(2*ga*1e3,1)} mN/m</b><br>طول مویینگی λ<sub>c</sub> = √(γ/ρg) = <b>${f(lc,2)} mm</b>: قطره‌های کوچک‌تر از چند میلی‌متر تقریباً کروی‌اند و بزرگ‌تر از آن وزنشان قطره را تخت می‌کند.<br>مایعی با همچسبی بزرگ‌تر (مثل جیوه) سطح را کمینه می‌کند و روی سطوح قطرهٔ گرد می‌سازد؛ با گرم‌شدن، جنبش مولکول‌ها زیاد و کشش سطحیِ آب کم می‌شود.`},
 n:'تصویر ۱۲۵ مولکول را در یک شبکهٔ مکعبی نمایش می‌دهد؛ مایع واقعی ساختار نامنظم دارد. فلش‌ها نمایشی‌اند و اندازهٔ واقعی نیرو را نشان نمی‌دهند.',
 th:`<div class="th"><h4>همچسبی و پیامدها</h4><ul><li><b>کار همچسبی:</b> W<sub>c</sub> = 2γ (کار جداکردن دو نیمهٔ ستون مایع).</li><li><b>مقایسه با دگرچسبی:</b> اگر W<sub>a</sub> &lt; W<sub>c</sub>/2 ⇒ θ &gt; 90° (جیوه روی شیشه)؛ اگر W<sub>a</sub> &gt; W<sub>c</sub>/2 ⇒ θ &lt; 90° (آب روی شیشه).</li><li><b>طول مویینگی:</b> λ<sub>c</sub> = √(γ/(ρg)) (آب ≈ 2.7 mm، جیوه ≈ 1.9 mm).</li><li>کشش درخت‌ها: همچسبیِ آب در آوند چوبی ستونی تا بیش از ۱۰۰ m را بدون گسیختگی نگه می‌دارد.</li></ul></div>`});
})();
