/* EVAN · فیزیک: شناوری، برنولی، آهنگ شارش، معادلهٔ پیوستگی، اصل برنولی کیفی */
(function(){
const {T,add,lab,std,box,col,arrow,line,f,clamp,glass,liqM,fill,LQ,g,P0,dot}=FL,G='شاره‌های در حرکت و شناوری',PI=Math.PI,view=(d,y,t)=>FL.S.view(d,y,t);
const kPa=p=>f(p/1e3,Math.abs(p)<1e4?2:1)+' kPa',sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
/* ---------- لولهٔ جریان با ذرات ---------- */
function flowTube(w,o){const rv=u=>o.dfn(u)/2*.18,path=FL.path(o.ctrl,rv);FL.pipeMesh(w,path,glass(0xdff3ff,.14),28);
 const vAt=u=>o.Q/(PI*Math.pow(o.dfn(u)/200,2)),N=o.N||120,pt=FL.pts(w,N,.3,0xffffff),st=[];let vmin=1e9,vmax=0;for(let i=0;i<=40;i++){const v=vAt(i/40);vmin=Math.min(vmin,v);vmax=Math.max(vmax,v)}
 for(let i=0;i<N;i++)st.push({u:Math.random(),rr:Math.sqrt(Math.random())*.8,ph:Math.random()*6.283});
 const c1=new T.Color(0x3a8bff),c2=new T.Color(0xff5a3a),cc=new T.Color();
 FL.S.ticks.push((t,dt)=>{st.forEach((s,i)=>{const v=vAt(s.u);s.u+=v*o.vs*dt/path.L;if(s.u>1)s.u-=1;const p=path.at(s.u),r=p.r*s.rr,c=Math.cos(s.ph),sn=Math.sin(s.ph);
  pt.P.set([p.x+r*c*p.nx,p.y+r*c*p.ny,r*sn],i*3);cc.copy(c1).lerp(c2,vmax>vmin?(v-vmin)/(vmax-vmin):.5);pt.C.set([cc.r,cc.g,cc.b],i*3)});pt.upd()});
 return{path,vAt,rv}}
/* ---------- ۱۸) شناوری ---------- */
FLUID_TOPICS.push({id:'buoyancy',g:G,t:'شناوری (اصل ارشمیدس)',
 d:'نیروی بالاسوی شاره بر جسم فرورفته برابر وزن شارهٔ جابه‌جاشده است: F_b = ρ_l g V_فرورفته. چگالی جسم را تغییر دهید تا شناور، معلق یا غرق شود.',
 c:[{k:'rho',l:'چگالی جسم ρ',min:100,max:8000,val:600,step:50,fmt:v=>v+' kg/m³'}],
 s:[{k:'sh',l:'شکل جسم (حجم 1 لیتر)',o:[['cu','مکعب'],['sp','کره'],['cy','استوانهٔ قائم']],val:'cu'},{k:'q',l:'مایع',o:FL.LQO(),val:'water'}],
 b(w,v){const L=LQ[v.q],rho=+v.rho,fr=rho/L.r,V=1e-3,ys=6,sink=fr>1.005,neu=Math.abs(fr-1)<=.005,sh=v.sh;
  box(w,0,4.6,0,13,9.2,8,glass(0xdff3ff,.1));box(w,0,ys/2,0,12.8,ys,7.8,liqM(L.c,.5));box(w,0,-.25,0,14.4,.5,9.4,std(0x1b2238,.5,.4));
  let hgt,r=1.86,bd,body;const mat=std(0xe8b86a,.2,.5);
  if(sh==='cu'){hgt=3;bd=Math.min(1,fr)*3;body=new T.BoxGeometry(3,3,3)}
  else if(sh==='sp'){hgt=2*r;let lo=0,hi=2;const ff=d=>d*d*(3-d)/4,F=Math.min(1,fr);for(let i=0;i<40;i++){const m=(lo+hi)/2;if(ff(m)<F)lo=m;else hi=m}bd=lo*r;body=new T.SphereGeometry(r,40,28)}
  else{hgt=3;bd=Math.min(1,fr)*3;body=new T.CylinderGeometry(1.69,1.69,3,40)}
  const yb=sink?.05:neu?2.4:ys-bd,yc=yb+hgt/2,ob=add(w,body,mat,0,yc,0);
  const Fb=L.r*V*Math.min(1,fr)*g*(sink||neu?1/Math.min(1,fr):1)*(sink||neu?Math.min(1,fr):1),W=rho*V*g,Fbu=L.r*g*V*Math.min(1,fr),N=Math.max(0,W-Fbu),M=Math.max(W,Fbu,1e-9),sc=3.4/M;
  const base=yc;FL.S.ticks.push((t)=>{ob.position.y=base+(sink?0:Math.sin(t*2.2)*.05)});
  const yB=ys-Math.min(bd,hgt)/2*(sink||neu?hgt/Math.max(bd,1e-6):1);const cb=sink||neu?yc:ys-bd/2;
  arrow(w,[-.9,yc,2],[0,-1,0],Math.max(.4,W*sc),0xffe08a);arrow(w,[.9,cb,2],[0,1,0],Math.max(.4,Fbu*sc),0x6dd7ff);if(N>.05)arrow(w,[2,.05,2],[0,1,0],Math.max(.3,N*sc),0xb6ff9a);
  lab(w,'mg = '+f(W,1)+' N',-4.4,yc-.8,2,'#ffe08a',.65);lab(w,'F_b = '+f(Fbu,1)+' N',4.4,cb+.5,2,'#9fe8ff',.65);if(N>.05)lab(w,'N = '+f(N,1)+' N',4,.9,2,'#b6ff9a',.6);
  line(w,[[-6.4,ys,0],[6.4,ys,0]],0xffffff,true);view(27,.14,4.2);
  const state=sink?'غرق می‌شود و روی کف قرار می‌گیرد':neu?'معلق (چگالی برابر) در هر عمقی می‌ماند':'شناور روی سطح';
  return`جسم: ρ = <b>${rho}</b> kg/m³، جرم = ${f(rho*V,2)} kg · مایع: ${L.n} (${L.r} kg/m³)<br>ρ/ρ<sub>l</sub> = <b>${f(fr,3)}</b> ⇒ <b>${state}</b>${!sink&&!neu?` — ${f(fr*100,1)}٪ حجم جسم زیر سطح است`:''}<br>F<sub>b</sub> = ρ<sub>l</sub> g V<sub>فرورفته</sub> = ${L.r}×9.8×${f(V*Math.min(1,fr)*1e3,3)} L = <b>${f(Fbu,2)} N</b> · وزن = ${f(W,2)} N<br>${sink?`وزن ظاهری در مایع (نیروسنج) = W − F<sub>b</sub> = <b>${f(N,2)} N</b>`:'در تعادل: F<sub>b</sub> = mg، پس وزن ظاهری صفر است.'}${L.r===1025?' · کوه یخ (ρ≈917) ≈ 89٪ زیر آب است.':''}`},
 n:'تراز مایع برای سادگی ثابت گرفته شده است. حجم جسم 1 L (مکعب با ضلع ≈ 10 cm) و برای دیده‌شدن در صحنه بزرگ‌نمایی دارد؛ فلش‌ها متناسب با نیروها هستند.',
 th:`<div class="th"><h4>اصل ارشمیدس</h4><p class="eq">F<sub>b</sub> = ρ<sub>شاره</sub> · g · V<sub>جابه‌جاشده</sub></p><ul><li>شناور: ρ<sub>جسم</sub> &lt; ρ<sub>مایع</sub>؛ کسر فرورفته = ρ<sub>جسم</sub>/ρ<sub>مایع</sub>.</li><li>معلق: ρ<sub>جسم</sub> = ρ<sub>مایع</sub>؛ غرق: ρ<sub>جسم</sub> &gt; ρ<sub>مایع</sub>.</li><li>وزن ظاهری جسم غوطه‌ور: W<sub>app</sub> = W − F<sub>b</sub>.</li><li>منشأ فیزیکی: فشار در زیر جسم بیشتر از بالای آن است (ΔP = ρgh) و برآیند فشارها رو به بالاست.</li></ul></div>`});
/* ---------- ۱۹) برنولی ---------- */
FLUID_TOPICS.push({id:'bernoulli',g:G,t:'معادلهٔ برنولی',
 d:'در شارهٔ آرمانی و پایا: P + ½ρv² + ρgh = ثابت. هنگام باریک‌شدن لوله سرعت زیاد و فشار کم می‌شود؛ بالا بردن لوله هم فشار را کم می‌کند. پیزومترها فشار را نشان می‌دهند.',
 c:[{k:'P1',l:'فشار گیج در مقطع ۱',min:20,max:120,val:80,step:5,fmt:v=>v+' kPa'},{k:'Q',l:'آهنگ شارش Q',min:2,max:20,val:10,step:.5,fmt:v=>v+' L/s'},{k:'d2',l:'قطر مقطع ۲ (قطر مقطع ۱ = 10 cm)',min:4,max:10,val:6,step:.5,fmt:v=>v+' cm'},{k:'dz',l:'ارتفاع مقطع ۲ از مقطع ۱',min:0,max:2.5,val:1,step:.1,fmt:v=>f(v,1)+' m'}],
 s:[],
 b(w,v){const P1=+v.P1*1e3,Q=+v.Q/1e3,d1=10,d2=+v.d2,dz=+v.dz,rho=1000,hs=.45,dzv=dz*hs,dfn=u=>d1+(d2-d1)*sm((u-.3)/.4);
  const ft=flowTube(w,{ctrl:[[-11,0],[-6,0],[0,dzv/2],[6,dzv],[11,dzv]],dfn,Q,vs:1.8,N:130});
  const A1=PI*Math.pow(d1/200,2),A2=PI*Math.pow(d2/200,2),v1=Q/A1,v2=Q/A2,P2=P1+.5*rho*(v1*v1-v2*v2)-rho*g*dz,hp1=P1/(rho*g),hp2=P2/(rho*g),EG=hp1+v1*v1/(2*g);
  [[.12,0,hp1,'۱'],[.88,dz,hp2,'۲']].forEach(([u,z,hp,n])=>{const p=ft.path.at(u),yc=p.y,xc=p.x,top=yc+Math.min(10,Math.max(.5,hp*hs+1.5));
   FL.tube(w,xc,yc+p.r*.6,top,.16);const lv=yc+hp*hs;if(hp>0)fill(w,xc,yc,Math.min(lv,top),.13,0x39a0ff,0,.9);dot(w,xc,lv,0,0xffffff,.2);
   line(w,[[xc,lv,0],[xc,EG*hs,0]],0xffd84d,true);lab(w,'v²/2g = '+f((n==='۱'?v1:v2)**2/(2*g),2)+' m',xc+2.4,(lv+EG*hs)/2,0,'#ffd88a',.55);
   lab(w,'P/ρg = '+f(hp,2)+' m',xc,lv-.7,0,'#9fe8ff',.55);lab(w,'مقطع '+n,xc,yc-p.r-1.1,0,'#fff',.7)});
  line(w,[[-11.5,EG*hs,0],[11.5,EG*hs,0]],0xffd84d,true);lab(w,'خط انرژی کل: z + P/ρg + v²/2g',-5.6,EG*hs+.6,0,'#ffd88a',.6);
  view(32,.1,5.5);const cav=P2+P0<2300;
  return`مقطع ۱: d = 10 cm · A = ${f(A1*1e4,1)} cm² · v₁ = Q/A₁ = <b>${f(v1,2)} m/s</b> · P₁ = ${kPa(P1)} (گیج)<br>مقطع ۲: d = ${d2} cm · A = ${f(A2*1e4,1)} cm² · v₂ = <b>${f(v2,2)} m/s</b> · ارتفاع +${f(dz,1)} m<br>P₂ = P₁ + ½ρ(v₁² − v₂²) − ρg(z₂ − z₁) = <b>${kPa(P2)}</b> (گیج) = ${kPa(P2+P0)} مطلق${P2<0?'<br><span class="mut">فشار گیج منفی است؛ در پیزومتر باز هوا وارد می‌شود و ستونی دیده نمی‌شود.</span>':''}${cav?'<br><b>هشدار:</b> فشار مطلق زیر فشار بخار آب است ⇒ کاویتاسیون (حباب‌زایی).':''}`},
 n:'مقیاس بار (head): ۱ m = ۰٫۴۵ واحد. فرض‌ها: شارهٔ تراکم‌ناپذیر، بدون گرانروی، جریان پایا، امتداد یک خط جریان؛ ذرات رنگی: آبی کند، قرمز تند.',
 th:`<div class="th"><h4>معادلهٔ برنولی</h4><p class="eq">P + ½ρv² + ρ g h = ثابت</p><p>از بقای انرژی (قضیهٔ کار–انرژی) برای یک بستهٔ شاره روی خط جریان. جمله‌ها: فشار، انرژی جنبشی و پتانسیل در واحد حجم.</p><ul><li>با معادلهٔ پیوستگی A₁v₁ = A₂v₂ ترکیب می‌شود.</li><li>ترازهای هم‌ارتفاع: P₁ − P₂ = ½ρ(v₂² − v₁²).</li><li>خروج آزاد از مخزن (توریچلی): v = √(2gh).</li><li>برحسب ارتفاع: z + P/ρg + v²/2g = ثابت (خط انرژی افقی).</li></ul></div>`});
/* ---------- ۲۰) آهنگ شارش ---------- */
FLUID_TOPICS.push({id:'flow-rate',g:G,t:'آهنگ شارش (دبی)',
 d:'آهنگ شارش حجمی Q = ΔV/Δt = A·v است: حجمی که در هر ثانیه از مقطع لوله می‌گذرد. مایع در استوانهٔ مدرج ۱۰ لیتری جمع می‌شود (زمان تندشده).',
 c:[{k:'d',l:'قطر لوله d',min:2,max:10,val:4,step:.5,fmt:v=>v+' cm'},{k:'v',l:'سرعت شاره v',min:.5,max:4,val:2,step:.1,fmt:v=>f(v,1)+' m/s'}],
 s:[],
 b(w,v){const d=+v.d,vv=+v.v,A=PI*Math.pow(d/200,2),Q=A*vv,QL=Q*1e3,Tf=10/QL,rv=d/2*.2,yp=7,ys=-3,Hc=6,Rc=2;
  add(w,new T.CylinderGeometry(rv,rv,14,32,1,true),glass(),-8,yp,0).rotation.z=PI/2;add(w,new T.CylinderGeometry(rv*.88,rv*.88,14,32),liqM(0x39a0ff,.45),-8,yp,0).rotation.z=PI/2;
  const slug=add(w,new T.CylinderGeometry(rv*.9,rv*.9,1,24),new T.MeshBasicMaterial({color:0xffd84d,transparent:true,opacity:.6,depthTest:false}),-12,yp,0);slug.rotation.z=PI/2;slug.renderOrder=8;const sl=Math.max(.4,vv*1.2);slug.scale.y=sl;
  add(w,new T.CylinderGeometry(Rc,Rc,Hc,40,1,true),glass(0xdff3ff,.16),0,ys+Hc/2,0);add(w,new T.CylinderGeometry(Rc,Rc,.1,40),std(0x1b2238,.6,.3),0,ys,0);
  for(let i=0;i<=10;i++){const y=ys+i/10*Hc;line(w,[[Rc,y,0],[Rc+(i%2?.3:.55),y,0]],0xaab4dd);if(i%2===0)lab(w,i+' L',Rc+1.7,y,0,'#cdd6f6',.5)}
  const wat=add(w,new T.CylinderGeometry(Rc-.1,Rc-.1,1,40),liqM(0x39a0ff,.8),0,ys,0),str=add(w,new T.CylinderGeometry(rv*.75,rv*.75,1,16),liqM(0x39a0ff,.8),0,yp,0);
  const lv=FL.live(w,-2,10.2,0,1,'#9deaff'),pt=FL.pts(w,40,.3,0xaee4ff),pp=[];for(let i=0;i<40;i++)pp.push({x:-15+Math.random()*14,r:Math.random()*.8,ph:Math.random()*6.28});
  const Tr=6;FL.S.ticks.push((t,dt)=>{const ph=t%(Tr+1.5),tsim=Math.min(ph,Tr)/Tr*Tf,fr=Math.min(1,tsim/Tf),h=Math.max(.001,fr*Hc);wat.scale.y=h;wat.position.y=ys+h/2;
   const top=ys+h,len=Math.max(.01,yp-top);str.scale.y=len;str.position.y=top+len/2;
   const px=-15+((t*vv*1.2)%(14-sl));slug.position.x=px+sl/2;
   pp.forEach((p,i)=>{p.x+=vv*1.2*dt;if(p.x>0)p.x=-15;pt.P.set([p.x,yp+rv*.7*p.r*Math.cos(p.ph),rv*.7*p.r*Math.sin(p.ph)],i*3)});pt.upd();
   lv.set('t = '+f(tsim,1)+' s · V = '+f(fr*10,2)+' L'+(Tf>Tr?' (×'+f(Tf/Tr,1)+' سریع‌تر)':Tf<Tr?' (×'+f(Tr/Tf,1)+' کندتر)':''))});
  lab(w,'سرعت v = '+f(vv,1)+' m/s',-8,yp+rv+1.2,0,'#fff',.65);lab(w,'ستون زردرنگ = حجم شارش‌شده در ۱ s (طول = v×۱ s)',-8,yp-rv-1,0,'#ffe08a',.6);
  arrow(w,[-14.5,yp+rv+.5,0],[1,0,0],2,0x9deaff);view(34,.14,3.2);
  return`d = ${d} cm ⇒ A = πd²/4 = <b>${f(A*1e4,2)} cm²</b> · v = ${f(vv,1)} m/s<br>Q = A·v = <b>${f(QL,3)} L/s</b> = ${f(Q,6)} m³/s = ${f(QL*60,1)} L/min · آهنگ شارش جرمی (آب) ṁ = ρQ = <b>${f(QL,3)} kg/s</b><br>زمان پر شدن ظرف ۱۰ لیتری: t = V/Q = <b>${f(Tf,1)} s</b>`},
 n:'زمان نمایش‌داده‌شده زمان واقعی آزمایش است و برای تماشا تند یا کند شده است؛ طول ستون زرد با مقیاس ۱ m = ۱٫۲ واحد رسم شده است.',
 th:`<div class="th"><h4>دبی حجمی و جرمی</h4><p class="eq">Q = ΔV/Δt = A v &nbsp;،&nbsp; ṁ = ρ Q</p><ul><li>یکاها: m³/s؛ ‏1 m³/s = 1000 L/s.</li><li>راه آزمایشی: ظرف مدرج + کرونومتر: Q = V/t.</li><li>برای لولهٔ دایره‌ای: Q = (π d²/4) v.</li><li>برای شارهٔ تراکم‌ناپذیر Q در طول لولهٔ بدون نشتی ثابت است (معادلهٔ پیوستگی).</li></ul></div>`});
/* ---------- ۲۱) معادلهٔ پیوستگی ---------- */
FLUID_TOPICS.push({id:'continuity',g:G,t:'معادلهٔ پیوستگی',
 d:'در شارهٔ تراکم‌ناپذیر، آهنگ شارش در همهٔ مقطع‌ها یکی است: A₁v₁ = A₂v₂ = A₃v₃. هرجا لوله باریک‌تر باشد، سرعت بیشتر است (ذرات تندتر، قرمزتر).',
 c:[{k:'d1',l:'قطر مقطع ۱',min:3,max:12,val:10,step:.5,fmt:v=>v+' cm'},{k:'d2',l:'قطر مقطع ۲',min:2,max:12,val:5,step:.5,fmt:v=>v+' cm'},{k:'d3',l:'قطر مقطع ۳',min:3,max:12,val:8,step:.5,fmt:v=>v+' cm'},{k:'v1',l:'سرعت در مقطع ۱',min:.2,max:3,val:1,step:.1,fmt:v=>f(v,1)+' m/s'}],
 s:[],
 b(w,v){const d=[+v.d1,+v.d2,+v.d3],v1=+v.v1,A=d.map(x=>PI*Math.pow(x/200,2)),Q=A[0]*v1,vs=A.map(a=>Q/a),dfn=u=>d[0]+(d[1]-d[0])*sm((u-.2)/.12)+(d[2]-d[1])*sm((u-.62)/.12);
  const ft=flowTube(w,{ctrl:[[-11,0],[0,0],[11,0]],dfn,Q,vs:1.6,N:150});
  [.1,.45,.88].forEach((u,i)=>{const p=ft.path.at(u),r=p.r;const dc=add(w,new T.CircleGeometry(r,40),new T.MeshBasicMaterial({color:0xffb84d,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false}),p.x,0,0);dc.rotation.y=PI/2;
   add(w,new T.TorusGeometry(r,.04,8,40),new T.MeshBasicMaterial({color:0xffb84d}),p.x,0,0).rotation.y=PI/2;
   lab(w,'مقطع '+(i+1),p.x,-ft.rv(u)-1.3,0,'#fff',.7);lab(w,'A = '+f(A[i]*1e4,1)+' cm²',p.x,-ft.rv(u)-2.2,0,'#ffd88a',.55);lab(w,'v = '+f(vs[i],2)+' m/s',p.x,-ft.rv(u)-3.1,0,'#9fe8ff',.6);
   arrow(w,[p.x-Math.min(2.2,vs[i]*.35),r+1.2,0],[1,0,0],Math.min(4.4,vs[i]*.7)+.2,0xff9a6a)});
  view(32,.08,-.5);
  return`<b>Q = A₁v₁ = ${f(A[0]*1e4,1)} cm² × ${f(v1,2)} m/s = ${f(Q*1e3,3)} L/s</b> (ثابت در سراسر لوله)<br>v₂ = v₁(d₁/d₂)² = ${f(v1,2)}×(${d[0]}/${d[1]})² = <b>${f(vs[1],2)} m/s</b> · v₃ = ${f(vs[2],2)} m/s<br>سرعت با <b>مربع قطر</b> وارونه می‌شود: نصف‌شدن قطر ⇒ چهار برابر شدن سرعت.${vs[1]>vs[0]?'<br>مقطع ۲ باریک‌تر است ⇒ شارش تندتر (و طبق برنولی فشار کمتر).':''}`},
 n:'ذرات در مقطع‌های باریک تندتر می‌روند ولی تعداد ذرات عبوری در ثانیه از هر مقطع یکی است. جریان آرام و تراکم‌ناپذیر فرض شده؛ ۱ m/s = ۱٫۶ واحد بر ثانیه.',
 th:`<div class="th"><h4>پیوستگی</h4><p class="eq">A₁ v₁ = A₂ v₂ &nbsp;(ρ ثابت) &nbsp; ⇒ &nbsp; v ∝ 1/A ∝ 1/d²</p><ul><li>بقای جرم: جرم ورودی در Δt برابر جرم خروجی است: ρA₁v₁Δt = ρA₂v₂Δt.</li><li>مثال: شیلنگ با انگشت نیمه‌بسته؛ آب تندتر خارج می‌شود.</li><li>در شاخه‌ها: Q ورودی = مجموع Q خروجی‌ها.</li></ul></div>`});
/* ---------- ۲۲) اصل برنولی کیفی ---------- */
FLUID_TOPICS.push({id:'bernoulli-qual',g:G,t:'اصل برنولی (کیفی)',
 d:'هرجا تندی شاره بیشتر باشد، فشار آن کمتر است. سه نمونه: جریان اطراف جسم (بال/توپ چرخان)، دو ورق کاغذ آویزان، و افشانه (اتمایزر).',
 c:[{k:'U',l:'تندی هوا',min:5,max:40,val:20,step:1,fmt:v=>v+' m/s'},{k:'gm',l:'گردش (چرخش جسم)',min:0,max:.9,val:.4,step:.05,fmt:v=>f(v,2),show:v=>v.m==='wing'}],
 s:[{k:'m',l:'نمونه',o:[['wing','جریان اطراف جسم گرد: نیروی بالابر'],['sheet','دو ورق کاغذ آویزان'],['atom','افشانه / اتمایزر']],val:'wing'},{k:'q',l:'مایع افشانه',o:FL.LQO(['water','oil','alc']),val:'water',show:v=>v.m==='atom'}],
 b(w,v){const U=+v.U,rhoa=1.2,dP=.5*rhoa*U*U;
  if(v.m==='wing'){const R=1.6,gm=+v.gm,Us=3,Gm=2*Us*R*gm,N=300;
   add(w,new T.CylinderGeometry(R,R,3.2,48),std(0xb7c0d6,.5,.4),0,0,0).rotation.x=PI/2;
   const pt=FL.pts(w,N,.28,0xffffff),P=[];const spawn=p=>{p.x=-12;p.y=(Math.random()-.5)*11;p.z=(Math.random()-.5)*2.6};for(let i=0;i<N;i++){const p={};spawn(p);p.x=-12+Math.random()*24;P.push(p)}
   const vel=(x,y)=>{const r2=x*x+y*y,r4=r2*r2;return[Us*(1-R*R*(x*x-y*y)/r4)+Gm*y/r2,-Us*R*R*2*x*y/r4-Gm*x/r2]};
   const cA=new T.Color(0x3a7bff),cB=new T.Color(0xffe27a),cC=new T.Color(0xff4d4d),cc=new T.Color();
   FL.S.ticks.push((t,dt)=>{P.forEach((p,i)=>{const k1=vel(p.x,p.y),k2=vel(p.x+k1[0]*dt*.5,p.y+k1[1]*dt*.5);p.x+=k2[0]*dt;p.y+=k2[1]*dt;const r=Math.hypot(p.x,p.y);if(r<R){p.x*=(R+.05)/r;p.y*=(R+.05)/r}
    if(p.x>12.5||Math.abs(p.y)>6.5)spawn(p);const q=vel(p.x,p.y),sp=Math.hypot(q[0],q[1])/Us,cp=1-sp*sp;const a=clamp((cp+2)/3,0,1);cc.copy(cA).lerp(a<.5?cB:cC,a<.5?a*2:(a-.5)*2);if(a<.5)cc.copy(cA).lerp(cB,a*2);else cc.copy(cB).lerp(cC,(a-.5)*2);
    pt.P.set([p.x,p.y,p.z],i*3);pt.C.set([cc.r,cc.g,cc.b],i*3)});pt.upd()});
   for(let a=0;a<360;a+=20){const th=a*PI/180,s=Math.sin(th),cp=1-4*Math.pow(s+gm,2),dp=.5*rhoa*U*U*cp,len=clamp(Math.abs(cp)*.5,.15,2.6),nx=Math.cos(th),ny=Math.sin(th);
    if(cp>=0)arrow(w,[nx*(R+len),ny*(R+len),1.8],[-nx,-ny,0],len,0xff6a6a);else arrow(w,[nx*R,ny*R,1.8],[nx,ny,0],len,0x5aa8ff)}
   arrow(w,[0,R+3.2,1.8],[0,1,0],1.0+gm*3,0xb6ff9a);lab(w,'نیروی بالابر',0,R+5.4,0,'#b6ff9a',.7);lab(w,'سرعت بیشتر ⇒ فشار کمتر (مکش، آبی)',0,R+4.4,0,'#9fd0ff',.55);lab(w,'سرعت کمتر ⇒ فشار بیشتر',0,-R-2.4,0,'#ff9a9a',.55);lab(w,'U →',-9,5.2,0,'#fff',.8);
   view(26,.05,0);const Lift=4*PI*rhoa*U*U*.5*gm;
   return`جریان آرمانی اطراف استوانه‌ای (مقطع بال/توپ) با شعاع 0.5 m و گردش Γ؛ تندی در بالا = 2U(1+${f(gm,2)}) = <b>${f(2*U*(1+gm),1)} m/s</b>، پایین = 2U(1−${f(gm,2)}) = <b>${f(2*U*(1-gm),1)} m/s</b><br>اختلاف فشار روی قله و کف: ΔP = ½ρ(v<sub>بالا</sub>² − v<sub>پایین</sub>²) ≈ <b>${f(.5*rhoa*(Math.pow(2*U*(1+gm),2)-Math.pow(2*U*(1-gm),2)),0)} Pa</b><br>نیروی بالابر در واحد طول (کوتا–ژوکوفسکی): L′ = ρUΓ ≈ <b>${f(Lift,0)} N/m</b>${gm===0?'<br>بدون گردش نیروی بالابر ندارد (تقارن بالا/پایین).':''}<br><span class="mut">ذرات: آبی = فشار کم، قرمز = فشار زیاد.</span>`}
  if(v.m==='sheet'){const dPm=dP,th=Math.min(24,dPm*.045)*PI/180,py=7.5,Hh=7,x0=1.5,sw=add(w,new T.BoxGeometry(5,.2,.2),std(0x888ea4),0,py+.1,0);
   [-1,1].forEach(s=>{const pv=new T.Group();pv.position.set(s*x0,py,0);pv.rotation.z=s*th;w.add(pv);add(pv,new T.BoxGeometry(.07,Hh,4),new T.MeshStandardMaterial({color:0xf4f1e6,roughness:.7,side:T.DoubleSide}),0,-Hh/2,0)});
   const pt=FL.pts(w,70,.3,0x9fd0ff),P=[];for(let i=0;i<70;i++)P.push({y:Math.random()*8-.5,x:(Math.random()-.5)*2,z:(Math.random()-.5)*3});
   FL.S.ticks.push((t,dt)=>{P.forEach((p,i)=>{p.y-=U*.12*dt*3;if(p.y<-.5)p.y=py;const xs=Math.max(.1,x0-Math.tan(th)*(py-p.y)-.1);pt.P.set([p.x*xs*.9,p.y,p.z],i*3)});pt.upd()});
   const out=2.2,inn=2.2*(1-Math.min(.85,dPm/700));[-1,1].forEach(s=>{arrow(w,[s*(x0+3.4),3.3,0],[-s,0,0],out,0xff9a4d);if(inn>.1)arrow(w,[s*(x0-.4),3.3,0],[s,0,0],inn,0x4dd7ff)});
   arrow(w,[0,py+3,0],[0,-1,0],1.4,0x9fd0ff);lab(w,'هوای دمیده‌شده',0,py+4.1,0,'#9fd0ff',.65);lab(w,'P₀ (هوای ساکن بیرون)',6.8,3.9,0,'#ffb27a',.55);lab(w,'P کمتر (بین ورق‌ها)',0,-1.3,0,'#9fe8ff',.6);
   view(23,.05,3.8);
   return`تندی هوا بین ورق‌ها v = <b>${U} m/s</b> ⇒ ΔP = P₀ − P = ½ρ<sub>هوا</sub>v² = ½×1.2×${U}² = <b>${f(dPm,0)} Pa</b><br>فشار بیرونیِ بیشتر ورق‌ها را به‌هم نزدیک می‌کند (نه از هم دور!). این اختلاف فشار ≈ ${f(dPm/P0*100,2)}٪ جو است.<br><span class="mut">برای دیده‌شدن، فلش‌ها و زاویهٔ ورق‌ها اغراق‌شده‌اند.</span>`}
  const L=LQ[v.q],dh=dP/(L.r*g)*100,ht=12,sc=.5,ys=0.0;
  add(w,new T.CylinderGeometry(2.6,2.6,3.4,40,1,true),glass(0xdff3ff,.16),0,-2.2,0);fill(w,0,-3.9,-.7,2.5,L.c,0,.8);
  FL.tube(w,0,-3,ht*sc+.6,.3);const lvl=Math.min(dh,ht)*sc,spray=dh>=ht;fill(w,0,-3,-.7+lvl,.25,L.c,0,.95);
  add(w,new T.CylinderGeometry(.35,.35,4,20,1,true),glass(),-5.5,ht*sc+1.2,0).rotation.z=PI/2;box(w,-8,ht*sc+1.2,0,1,1,1,std(0x666a80));
  const pt=FL.pts(w,50,.35,0xaaccff),P=[];for(let i=0;i<50;i++)P.push({x:-7+Math.random()*13,ph:Math.random()});const dr=FL.pts(w,24,.3,L.c),D=[];for(let i=0;i<24;i++)D.push({t:Math.random()*2,vx:1+Math.random()*3,vy:1+Math.random()*2});
  FL.S.ticks.push((t,dt)=>{P.forEach((p,i)=>{p.x+=U*.1*dt*3;if(p.x>6)p.x=-7;pt.P.set([p.x,ht*sc+1.2+Math.sin(p.ph*6+t)*.12,0],i*3)});pt.upd();
   D.forEach((p,i)=>{if(spray){p.t+=dt;if(p.t>2)p.t=0;dr.P.set([p.vx*p.t*.8,ht*sc+.6+p.vy*p.t-1.2*p.t*p.t,0],i*3)}else dr.P.set([0,-40,0],i*3)});dr.upd()});
  line(w,[[-6,-.7,0],[6,-.7,0]],0xffffff,true);lab(w,'سطح مایع در ظرف',4.5,-1.15,0,'#fff',.55);
  if(!spray&&dh>.2){line(w,[[1.4,-.7,0],[1.4,-.7+lvl,0]],0xffffff);lab(w,'Δh = '+f(dh,1)+' cm',3.7,-.7+lvl/2,0,'#fff',.6)}
  arrow(w,[3,ht*sc+2,0],[0,-1,0],1.0,0xff9a4d);lab(w,'P₀ (ظرف)',4.2,ht*sc+2.4,0,'#ffb27a',.5);lab(w,'P کم (بالای لوله)',-3.6,ht*sc+2.4,0,'#9fe8ff',.55);lab(w,'هوای پرسرعت →',-3,ht*sc+3.4,0,'#9fd0ff',.6);
  view(24,.08,3);
  return`تندی هوای عبوری از بالای لوله v = <b>${U} m/s</b> ⇒ فشار آنجا P₀ − ½ρ<sub>هوا</sub>v² (کاهش <b>${f(dP,0)} Pa</b>)<br>مایع (${L.n}) تا ارتفاع Δh = ΔP/(ρ<sub>l</sub>g) = ${f(dP,0)}/(${L.r}×9.8) = <b>${f(dh,1)} cm</b> بالا می‌رود${spray?' — به بالای لوله می‌رسد و هوای پرسرعت آن را قطره‌قطره می‌پاشد (افشانه)':' (برای افشانه‌شدن باید Δh ≥ '+ht+' cm شود؛ تندی را بیشتر کنید)'}.<br>کاربرد: اسپری، کاربوراتور، پمپ ونتوری.`},
 n:'مدل کیفی/تقریبی است: مقدار ΔP کوچک نسبت به P₀ است، پس شکل‌ها اغراق‌شده‌اند. در نمونهٔ بال، جریان آرمانی (بدون لزجت) است؛ واقعیت شامل لایهٔ مرزی و جدایش جریان است.',
 th:`<div class="th"><h4>اصل برنولی به‌زبان ساده</h4><p>برای جریان پایا و آرمانی در امتداد یک خط جریان، افزایش تندی با کاهش فشار همراه است (و برعکس): P + ½ρv² = ثابت (در یک تراز).</p><ul><li><b>بال و توپ چرخان:</b> جسم جریان هوا را خم می‌کند (گردش) ⇒ تندی بالا بیشتر، فشار کمتر ⇒ نیروی خالص رو به بالا. «اثر ماگنوس» پایهٔ پیچ توپ است.</li><li><b>دو ورق:</b> هوای تند بین ورق‌ها فشار را کم می‌کند و فشار جو بیرون ورق‌ها را می‌راند.</li><li><b>افشانه:</b> فشار کم بالای لوله مایع را بالا می‌کشد: Δh = ½ρ<sub>هوا</sub>v²/(ρ<sub>مایع</sub>g).</li></ul><p class="mut">برداشت غلط رایج: «هوا باید هم‌زمان به لبهٔ فرار برسد» (برابری زمان عبور) درست نیست؛ توضیح صحیح، گردش و خمیدگی جریان است. قانون نیوتن و برنولی توصیف‌های سازگار از یک پدیده‌اند.</p></div>`});
})();
