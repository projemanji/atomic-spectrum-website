/* EVAN · آزمایشگاه شیمی: اسید و باز + کاغذ pH، سلول الکتروشیمیایی، گالوانی، باتری خشک و قلیایی (three.js) */
(function(){
const T=THREE,f=(v,d=2)=>(+v).toFixed(d),F=96485.33212;
const std=(c,m=.5,r=.4,x)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},x));
const gl=(c,o)=>new T.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.05,clearcoat:1,side:T.DoubleSide,depthWrite:false});
const add=(w,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);w.add(o);return o};
const lab=(w,s,x,y,z=0,c='#fff',h=.8)=>{const l=EV.label(s,{h,fs:40,color:c});l.position.set(x,y,z);w.add(l);return l};
const V2=a=>a.map(p=>new T.Vector2(p[0],p[1])),V3=a=>a.map(p=>new T.Vector3(...p));
const spr=(w,col,s)=>{const o=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.scale.set(s,s,1);w.add(o);return o};
const beaker=(w,x,R,h,col,op)=>{add(w,new T.LatheGeometry(V2([[.001,0],[R,0],[R,h],[R-.1,h],[R-.1,.12],[.001,.12]]),56),gl(0xdff3ff,.16),x);return add(w,new T.CylinderGeometry(R-.14,R-.14,h*.72,56),gl(col,op),x,.12+h*.36)};
const base=(w,R)=>add(w,new T.CylinderGeometry(R,R+.2,.3,72),std(0x1b2238,.6,.35),0,-.2);
const ions=(w,n,col,r,cx,R,y0,y1)=>{const m=new T.InstancedMesh(new T.SphereGeometry(r,10,8),std(col,.1,.3,{emissive:col,emissiveIntensity:.3}),n),P=[],o=new T.Object3D();
 for(let i=0;i<n;i++){const a=Math.random()*6.283,q=Math.sqrt(Math.random())*R;P.push([cx+q*Math.cos(a),y0+Math.random()*(y1-y0),q*Math.sin(a),Math.random()*6.28])}w.add(m);
 S.ticks.push((t,dt)=>{P.forEach((p,i)=>{p[3]+=dt*1.6;o.position.set(p[0]+Math.sin(p[3]+i)*.22,p[1]+Math.cos(p[3]*.9+i*2)*.22,p[2]+Math.sin(p[3]*1.1+i)*.22);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true})};
const flow=(w,cu,n,dir,col=0x78b4ff)=>{const a=Array.from({length:n},(_,i)=>({s:spr(w,col,.42),u:i/n}));S.ticks.push((t,dt)=>a.forEach(d=>{d.u=(d.u+dir*dt*.07+1)%1;d.s.position.copy(cu.getPoint(d.u))}))};
const screen=(w,x,y,z,W,H,l1,l2)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=96;const q=cv.getContext('2d');q.fillStyle='#07131f';q.fillRect(0,0,256,96);q.font='700 34px monospace';q.fillStyle='#7dffb0';q.fillText(l1,12,42);q.font='700 22px monospace';q.fillStyle='#9ad7ff';q.fillText(l2||'',12,80);add(w,new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}),x,y,z)};
const sm=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)};

/* ───────── ۱) اسید و باز + کاغذ pH ───────── */
const PHC=['#e8212b','#ee3a2a','#f26a21','#f89a1e','#f6d21c','#c5d92b','#6cc24a','#2fb07a','#2aa0a8','#2c7fc0','#3b5bb0','#4b49a8','#5b3f9c','#6d2f8f'];
const phCol=p=>{const u=Math.max(0,Math.min(13,p-1)),i=Math.min(12,Math.floor(u));return new T.Color(PHC[i]).lerp(new T.Color(PHC[i+1]),u-i)};
const wk=(K,c)=>(-K+Math.sqrt(K*K+4*K*c))/2;
const AB={hcl:{n:'HCl',t:'اسید قوی',col:0xe9f2f7,eq:'HCl + H₂O → H₃O⁺ + Cl⁻ (یونش کامل)',ph:c=>-Math.log10(c)},
 acet:{n:'CH₃COOH (سرکه)',t:'اسید ضعیف',col:0xf3efdc,eq:'CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻ ، K<sub>a</sub>=1.8×10⁻⁵',ph:c=>-Math.log10(wk(1.8e-5,c))},
 water:{n:'H₂O (آب خالص)',t:'خنثی',col:0xdff3ff,eq:'2H₂O ⇌ H₃O⁺ + OH⁻ ، K<sub>w</sub>=1.0×10⁻¹⁴ (25 °C)',ph:()=>7},
 bic:{n:'NaHCO₃ (جوش‌شیرین)',t:'نمک آمفوتر، بازی ضعیف',col:0xeef3f6,eq:'HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻ ؛ pH ≈ ½(pK<sub>a1</sub>+pK<sub>a2</sub>) = ½(6.35+10.33) ≈ 8.3',ph:()=>8.34},
 nh3:{n:'NH₃ (آمونیاک)',t:'باز ضعیف',col:0xe3f0ff,eq:'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ ، K<sub>b</sub>=1.8×10⁻⁵',ph:c=>14+Math.log10(wk(1.8e-5,c))},
 naoh:{n:'NaOH (سود)',t:'باز قوی',col:0xe6e9ff,eq:'NaOH → Na⁺ + OH⁻ (تفکیک کامل)',ph:c=>14+Math.log10(c)}};
const ACID={id:'acid-base',t:'اسید و باز · کاغذ pH',d:'انواع اسید و باز (قوی، ضعیف، خنثی، آمفوتر) را انتخاب کنید و غلظت را تغییر دهید. با دکمهٔ «پخش کردن»، نوار کاغذ pH وارد ظرف می‌شود، رنگ می‌گیرد، بیرون می‌آید و دوربین روی آن زوم می‌کند تا رنگ آن را با مقیاس استاندارد مقایسه کنید. ذره‌های قرمز H₃O⁺ و آبی OH⁻ هستند.',
 c:[{k:'e',l:'غلظت',min:-3,max:0,val:-1,step:.1,fmt:v=>f(Math.pow(10,v),3)+' M'}],
 s:[{k:'x',l:'ماده',o:Object.keys(AB).map(k=>[k,AB[k].n+' · '+AB[k].t]),val:'hcl'}],
 bt:[{k:'go',l:'▶ پخش کردن کاغذ pH در ظرف'}],
 b(w,v){const A=AB[v.x],wb=v.x==='water'||v.x==='bic',c=Math.pow(10,+v.e),pH=Math.max(-.3,Math.min(14.3,A.ph(c))),go=v.go,LT=.12+6*.72;v.go=0;S.ctl.autoRotate=false;
  base(w,6.5);beaker(w,0,3.3,6,A.col,.35);
  const nH=Math.round(6+54*Math.max(0,(7.6-pH)/7.6)),nO=Math.round(6+54*Math.max(0,(pH-6.4)/7.6));
  ions(w,nH,0xff5a5a,.14,0,2.9,.5,4.1);ions(w,nO,0x5aa8ff,.14,0,2.9,.5,4.1);
  lab(w,'H₃O⁺',-5.2,3.6,0,'#ff8a8a',.8);lab(w,'OH⁻',-5.2,2.7,0,'#8ac0ff',.8);lab(w,A.n+(wb?'':' · '+f(c,3)+' M'),0,-1.5,0,'#fff',.9);
  /* مقیاس رنگی */
  const cv=document.createElement('canvas');cv.width=200;cv.height=560;const q=cv.getContext('2d');q.font='700 26px sans-serif';PHC.forEach((h,i)=>{q.fillStyle=h;q.fillRect(0,i*40,200,38);q.fillStyle=i>=3&&i<=7?'#112':'#fff';q.fillText('pH '+(i+1),14,i*40+28)});
  add(w,new T.PlaneGeometry(1.8,8.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}),7.6,3.2,0);lab(w,'مقیاس رنگی کاغذ جهانی',7.6,8.2,0,'#cfe0ff',.6);
  const idx=Math.max(0,Math.min(13,Math.round(pH)-1)),yy=7.1-.6*idx,fin=new T.Group();fin.visible=false;w.add(fin);
  const fr=new T.Line(new T.BufferGeometry().setFromPoints(V3([[-.95,.3,.05],[.95,.3,.05],[.95,-.3,.05],[-.95,-.3,.05],[-.95,.3,.05]])),new T.LineBasicMaterial({color:0xffffff}));fr.position.set(7.6,yy,0);fin.add(fr);
  lab(fin,'◀ هم‌رنگ',10,yy,.1,'#fff',.7);lab(fin,'pH = '+f(pH,2),5,7.3,.6,'#ffe08a',1.1);
  /* کاغذ */
  const pc=document.createElement('canvas');pc.width=64;pc.height=384;const r=pc.getContext('2d');r.fillStyle='#efe4b4';r.fillRect(0,0,64,384);for(let i=0;i<700;i++){r.fillStyle='rgba(120,100,60,'+Math.random()*.14+')';r.fillRect(Math.random()*64,Math.random()*384,1+Math.random()*7,1)}
  const pg=new T.Group();w.add(pg);add(pg,new T.BoxGeometry(.6,4.8,.04),std(0xffffff,0,.9,{map:new T.CanvasTexture(pc)}));add(pg,new T.BoxGeometry(.9,.5,.2),std(0x444b66,.6,.4),0,2.55);
  const wet=add(pg,new T.BoxGeometry(.62,1,.05),std(0xefe4b4,0,.85));wet.visible=false;lab(pg,'نوار pH',-1.6,2.55,.2,'#cfe0ff',.55);
  const cream=new T.Color(0xefe4b4),col=phCol(pH),C0=new T.Vector3(0,12.2,22),G0=new T.Vector3(0,3.8,0),C1=new T.Vector3(5.9,4.4,11.8),G1=new T.Vector3(5.9,4.1,0);
  pg.position.set(0,9.6,0);let tt=-1,hw=0,done=false;
  if(go){tt=0;S.cam.position.copy(C0);S.ctl.target.copy(G0);S.ctl.update()}else S.view(22,.38,3.8);
  S.ticks.push((t,dt)=>{if(tt<0){pg.position.y=9.6+Math.sin(t*2)*.12;return}tt+=dt;
   let x=0,y=9.6;if(tt<2)y=9.6-6.6*sm(tt/2);else if(tt<4)y=3;else if(tt<5.2)y=3+6*sm((tt-4)/1.2);else if(tt<6.2){y=9;x=5*sm(tt-5.2)}else{x=5;y=9-5*sm((tt-6.2))}
   pg.position.set(x,y,x*.12);hw=Math.max(hw,Math.min(4.8,Math.max(0,LT-(y-2.4))));if(hw>.05){wet.visible=true;wet.scale.y=hw;wet.position.y=-2.4+hw/2;wet.material.color.copy(cream).lerp(col,sm((tt-1.2)/2))}
   const u=sm((tt-7.2)/2.5);if(u>0&&u<=1){S.cam.position.lerpVectors(C0,C1,u);S.ctl.target.lerpVectors(G0,G1,u)}
   if(tt>9.7&&!done){done=true;fin.visible=true;document.getElementById('rd').innerHTML=res()}});
  const H=Math.pow(10,-pH),pre=`<b>${A.n}</b> · ${A.t}${wb?'':' · غلظت '+f(c,3)+' mol/L'}<br>${A.eq}<br>دکمهٔ «پخش کردن کاغذ pH در ظرف» را بزنید تا کاغذ وارد محلول شود و pH نمایش داده شود.`;
  function res(){const al=v.x==='acet'?100*H/c:v.x==='nh3'?100*Math.pow(10,pH-14)/c:null;
   return `<b>${A.n}</b> · ${A.t}${wb?'':' · '+f(c,3)+' mol/L'}<br>${A.eq}<br><b>pH = ${f(pH,2)}</b> · pOH = ${f(14-pH,2)} · [H₃O⁺] = ${H.toExponential(2)} mol/L · [OH⁻] = ${Math.pow(10,pH-14).toExponential(2)} mol/L${al?' · درجهٔ یونش α ≈ '+f(al,2)+'%':''}<br>رنگ کاغذ با خانهٔ <b>pH ≈ ${idx+1}</b> مقیاس هم‌خوان است (کاغذ جهانی فقط تا حدود ±۰٫۵ تا ۱ واحد دقت دارد؛ عدد دقیق از محاسبه یا pH‌متر می‌آید)${pH<1||pH>14?'<br>⚠ pH بیرون از بازهٔ ۱ تا ۱۴ کاغذ است؛ رنگ به انتهای مقیاس چسبیده است.':''}`}
  return pre},
 n:'pH = −log[H₃O⁺] و pH + pOH = 14 (25 °C). برای اسید/باز قوی pH از غلظت مستقیم و برای ضعیف از ثابت تعادل (معادلهٔ درجه دو) محاسبه می‌شود؛ از فعالیت یون‌ها صرف‌نظر شده و غلظت‌های بسیار بالا یا پایین دقیق نیستند. تعداد و رنگ ذره‌ها نمادین است. رنگ‌های کاغذ جهانی تقریبی‌اند و بسته به ساخت کاغذ متفاوت‌اند.'};

/* ───────── ۲) سلول‌های الکتروشیمیایی (دو نیم‌سلول) ───────── */
const MET={Zn:{z:2,E:-.76,c:0x9aa3b2,i:0xdfefff,s:'Zn²⁺'},Cu:{z:2,E:.34,c:0xc2743a,i:0x3b8fe0,s:'Cu²⁺'},Ag:{z:1,E:.80,c:0xdde2ea,i:0xe9eef5,s:'Ag⁺'},Fe:{z:2,E:-.44,c:0x6e7480,i:0xb9e6c0,s:'Fe²⁺'},Mg:{z:2,E:-2.37,c:0xc9ced6,i:0xeaf2f8,s:'Mg²⁺'},Ni:{z:2,E:-.25,c:0xaab3b8,i:0x6cc59a,s:'Ni²⁺'},Pb:{z:2,E:-.13,c:0x6b7080,i:0xeef0f5,s:'Pb²⁺'}};
const gcd=(a,b)=>b?gcd(b,a%b):a,cn=c=>Math.max(4,Math.round(10+7*Math.log10(c)));
function cell(w,o){const A=MET[o.a],K=MET[o.k],rev=!!o.rev,H=5.5,ca=o.ca||1,cc=o.cc||1;
 base(w,10.5);beaker(w,-5,3,H,A.i,.38);beaker(w,5,3,H,K.i,.38);
 const el=(x,M)=>add(w,new T.BoxGeometry(1.4,6,.32),std(M.c,.9,.3),x,3.2),ea=el(-5,A),ek=el(5,K);
 [[-5,ca],[5,cc]].forEach(([x,c])=>{ions(w,cn(c),0xffa14a,.15,x,2.5,.6,3.8);ions(w,cn(c),0x6ad48a,.15,x,2.5,.6,3.8)});
 /* پل نمکی */
 const br=new T.CatmullRomCurve3(V3([[-2.7,2.2,0],[-2.7,6,0],[-1.8,7.2,0],[0,7.5,0],[1.8,7.2,0],[2.7,6,0],[2.7,2.2,0]]));
 add(w,new T.TubeGeometry(br,60,.42,12),gl(0xeaf4ff,.35));add(w,new T.TubeGeometry(br,60,.32,10),std(0xe9dfc0,0,.8,{transparent:true,opacity:.9}));
 [-2.7,2.7].forEach(x=>add(w,new T.SphereGeometry(.42,12,10),std(0xffffff,0,1),x,2.1));
 const bp=[];for(let i=0;i<6;i++){bp.push({s:spr(w,0xc89bff,.7),u:i/6,d:rev?-1:1},{s:spr(w,0xffe27a,.7),u:i/6+.08,d:rev?1:-1})}
 S.ticks.push((t,dt)=>bp.forEach(b=>{b.u=(b.u+b.d*dt*.1+1)%1;b.s.position.copy(br.getPoint(b.u))}));
 /* سیم و ولت‌سنج / منبع */
 const wc=new T.CatmullRomCurve3(V3([[-5,6.2,0],[-5,8.6,0],[-3,9.4,0],[-1.7,9.5,0],[1.7,9.5,0],[3,9.4,0],[5,8.6,0],[5,6.2,0]]));
 add(w,new T.TubeGeometry(wc,100,.07,8),std(0xd08a4a,.7,.3));
 add(w,new T.BoxGeometry(3.4,2.1,.8),std(rev?0x2b4a3a:0x232a44,.5,.4),0,9.5,0);
 screen(w,0,9.5,.42,3,1.7,rev?'DC':'E = '+f(o.E,2)+' V',rev?'U > '+f(Math.abs(K.E-A.E),2)+' V':o.a+' (−)  '+o.k+' (+)');
 lab(w,rev?'منبع تغذیهٔ DC':'ولت‌سنج',0,11.1,0,'#9ad7ff',.8);
 flow(w,wc,14,rev?-1:1);lab(w,'جهت حرکت e⁻ '+(rev?'←':'→'),0,12.1,0,'#9cc8ff',.7);
 /* برچسب‌ها */
 const sg=rev?['−','+']:['−','+'];lab(w,sg[0],-5,6.9,.3,'#ff8a8a',1);lab(w,sg[1],5,6.9,.3,'#8ad0ff',1);
 lab(w,rev?'کاتد (−) · کاهش':'آند (−) · اکسایش',-5,-1.5,0,'#ffb4b4',.85);lab(w,rev?'آند (+) · اکسایش':'کاتد (+) · کاهش',5,-1.5,0,'#a9d6ff',.85);
 lab(w,`الکترود ${o.a} در محلول ${A.s}`,-5,-2.6,0,'#fff',.7);lab(w,`الکترود ${o.k} در محلول ${K.s}`,5,-2.6,0,'#fff',.7);
 lab(w,'پل نمکی (KNO₃)',0,5.6,0,'#ffe9a8',.65);lab(w,(rev?'K⁺ ←':'K⁺ →'),0,4.6,0,'#c89bff',.65);lab(w,(rev?'→ '+(o.an||'NO₃⁻'):'← '+(o.an||'NO₃⁻')),0,3.7,0,'#ffe27a',.65);
 lab(w,'● کاتیون',-9.6,4,0,'#ffa14a',.65);lab(w,'● آنیون',-9.6,3.1,0,'#6ad48a',.65);
 S.ticks.push(t=>{const u=(t%12)/12,s=1-.4*u,g=1+.5*u;ea.scale.set(rev?g:s,1,rev?g:s);ek.scale.set(rev?s:g,1,rev?s:g)});
 S.ctl.autoRotate=false;S.cam.position.set(1,8.5,25);S.ctl.target.set(0,5.4,0);S.ctl.update()}
const OVER={id:'electrochemical-cell',t:'سلول الکتروشیمیایی (کامل)',d:'سلول الکتروشیمیایی دستگاهی است که انرژی شیمیایی و الکتریکی را به هم تبدیل می‌کند. اجزا: دو الکترود (آند و کاتد)، الکترولیت هر نیم‌سلول، پل نمکی و مدار بیرونی. با کلید «نوع سلول» همین دستگاه را یک بار به‌صورت گالوانی (تولید جریان) و یک بار الکترولیتی (مصرف جریان) ببینید.',
 c:[],s:[{k:'m',l:'نوع سلول',o:[['g','گالوانی (خودبه‌خودی)'],['e','الکترولیتی (با منبع DC)']],val:'g'}],
 b(w,v){const rev=v.m==='e';cell(w,{a:'Zn',k:'Cu',rev,E:1.10,an:'SO₄²⁻'});
  return `<b>اجزا:</b> ① آند: الکترودی که اکسایش در آن رخ می‌دهد ② کاتد: محل کاهش ③ الکترولیت هر نیم‌سلول (ZnSO₄ و CuSO₄) ④ پل نمکی: بستن مدار و حفظ خنثایی بار ⑤ مدار بیرونی: سیم و ${rev?'منبع DC':'ولت‌سنج'}<br>`+(rev?
   `<b>الکترولیتی:</b> منبع با ولتاژ بیشتر از 1.10 V واکنش را وارونه می‌کند. کاتد (Zn، −): Zn²⁺ + 2e⁻ → Zn · آند (Cu، +): Cu → Cu²⁺ + 2e⁻ · ΔG>0 (غیرخودبه‌خودی)`:
   `<b>گالوانی:</b> آند (Zn، −): Zn → Zn²⁺ + 2e⁻ (E°=−0.76 V) · کاتد (Cu، +): Cu²⁺ + 2e⁻ → Cu (E°=+0.34 V) · E°<sub>cell</sub> = 0.34 − (−0.76) = <b>1.10 V</b> · ΔG° = −nFE° ≈ −212 kJ`)+
   `<br>در هر دو نوع: اکسایش در آند، کاهش در کاتد، e⁻ در سیم از آند به کاتد و یون‌ها در پل و محلول حرکت می‌کنند. تفاوت علامت قطب‌ها: گالوانی آند (−)، الکترولیتی آند (+).`},
 n:'آند و کاتد را با نوع واکنش تعریف کنید (اکسایش/کاهش) نه با علامت. روی الکترود کاهنده جرم زیاد و روی الکترود اکسنده کم می‌شود (در تصویر، اغراق‌شده و تندشده). کاتیون‌ها (نارنجی) و آنیون‌ها (سبز) نمادین‌اند؛ در پل نمکی K⁺ به سوی کاتد و آنیون به سوی آند می‌رود.'};
const GALV={id:'galvanic-cell',t:'سلول گالوانی (ولتا)',d:'دو فلز دلخواه را انتخاب کنید؛ فلز با E° کمتر خودکار آند می‌شود. غلظت هر نیم‌سلول را تغییر دهید و تغییر emf را با معادلهٔ نرنست ببینید. الکترون‌ها از آند به کاتد می‌روند و جرم آند کم و جرم کاتد زیاد می‌شود.',
 c:[{k:'ca',l:'غلظت محلول آند',min:-2,max:.5,val:0,step:.1,fmt:v=>f(Math.pow(10,v),3)+' M'},{k:'cc',l:'غلظت محلول کاتد',min:-2,max:.5,val:0,step:.1,fmt:v=>f(Math.pow(10,v),3)+' M'}],
 s:[{k:'a',l:'فلز اول',o:Object.keys(MET).map(k=>[k,k]),val:'Zn'},{k:'k',l:'فلز دوم',o:Object.keys(MET).map(k=>[k,k]),val:'Cu'}],
 b(w,v){let a=v.a,k=v.k;if(MET[a].E>MET[k].E)[a,k]=[k,a];const A=MET[a],K=MET[k],n=A.z*K.z/gcd(A.z,K.z),ma=n/A.z,mk=n/K.z,ca=Math.pow(10,+v.ca),cc=Math.pow(10,+v.cc),E0=K.E-A.E,Q=Math.pow(ca,ma)/Math.pow(cc,mk),E=E0-.05916/n*Math.log10(Q),q=x=>x>1?x:'';
  cell(w,{a,k,ca,cc,E});
  return `<b>آند (−، اکسایش):</b> ${a} → ${A.s} + ${A.z}e⁻ · E°=${f(A.E)} V<br><b>کاتد (+، کاهش):</b> ${K.s} + ${K.z}e⁻ → ${k} · E°=${f(K.E)} V<br><b>کلی:</b> ${q(ma)}${a} + ${q(mk)}${K.s} → ${q(ma)}${A.s} + ${q(mk)}${k} (n=${n})<br>نمادگذاری: ${a}(s) | ${A.s}(aq) ‖ ${K.s}(aq) | ${k}(s)<br>E°<sub>cell</sub> = E°<sub>کاتد</sub> − E°<sub>آند</sub> = <b>${f(E0)} V</b> · ΔG° = −nFE° = <b>${f(-n*F*E0/1000,1)} kJ</b><br>نرنست (25 °C): E = E° − (0.05916/n)·log Q ، Q=${Q.toExponential(2)} → <b>E = ${f(E,3)} V</b>${E<0?' (منفی: جهت واقعی جریان عکس است)':''}`},
 n:'پتانسیل‌های کاهشی استاندارد در 25 °C و 1 mol/L (Zn −0.76، Fe −0.44، Ni −0.25، Pb −0.13، Cu +0.34، Ag +0.80، Mg −2.37 V). Mg با آب واکنش می‌دهد و در عمل چنین سلولی آبی نیست؛ برای مقایسهٔ نظری آمده است. غلظت به‌جای فعالیت به‌کار رفته است.'};

/* ───────── ۳) باتری خشک (روی–کربن) و قلیایی: مقطع ───────── */
function ring(w,r0,r1,y0,y1,col,met=.3){const m=std(col,met,.5,{side:T.DoubleSide}),a=Math.max(r0,.001),d=r1-r0,h=y1-y0;
 add(w,new T.LatheGeometry(V2([[a,y0],[r1,y0],[r1,y1],[a,y1],[a,y0]]),64,Math.PI/2,Math.PI),m);[-1,1].forEach(q=>add(w,new T.PlaneGeometry(d,h),m,q*(r0+r1)/2,(y0+y1)/2,0))}
function rod(w,r,y0,y1,col){const m=std(col,.8,.3,{side:T.DoubleSide});add(w,new T.CylinderGeometry(r,r,y1-y0,40,1,false,Math.PI/2,Math.PI),m,0,(y0+y1)/2);add(w,new T.PlaneGeometry(2*r,y1-y0),m,0,(y0+y1)/2,0)}
function pointer(w,txt,px,py,lx,col){const l=lab(w,txt,0,py,.8,col,.74);l.position.x=lx-l.scale.x/2;
 w.add(new T.Line(new T.BufferGeometry().setFromPoints(V3([[px,py,.03],[lx+.1,py,.03]])),new T.LineBasicMaterial({color:new T.Color(col),depthTest:false,transparent:true,opacity:.85})));add(w,new T.SphereGeometry(.09,8,6),new T.MeshBasicMaterial({color:new T.Color(col),depthTest:false}),px,py,.04)}
function battery(w,sp){const R=2.2,top=sp.top,lx=-(R+1.3);
 sp.L.forEach(l=>{ring(w,l[1],l[2],l[3],l[4],l[5],l[6]||.3);pointer(w,l[0],-(l[1]+l[2])/2,l[7],lx,l[8])});
 (sp.X||[]).forEach(x=>ring(w,...x));
 sp.C.forEach(c=>rod(w,c[0],c[1],c[2],c[3]));
 sp.P.forEach(p=>pointer(w,p[0],p[1],p[2],lx,p[3]));
 lab(w,'درپوش (+)',3.5,top+.2,0,'#ff9d9d',.9);lab(w,'کف (−)',3.2,.3,0,'#a9d6ff',.9);
 const cu=new T.CatmullRomCurve3(V3([[0,-.05,0],[0,-1.3,0],[7,-1.3,0],[7,top+1.3,0],[0,top+1.3,0],[0,top+.02,0]]));
 add(w,new T.TubeGeometry(cu,120,.07,8),std(0xd08a4a,.7,.3));
 add(w,new T.SphereGeometry(.8,24,18),std(0xfff1a8,0,.2,{emissive:0xffc94a,emissiveIntensity:.9,transparent:true,opacity:.9}),7,top/2);spr(w,0xffd36a,4).position.set(7,top/2,0);lab(w,'لامپ (بار)',7,top/2-1.5,0,'#ffe9a8',.75);
 flow(w,cu,14,1);lab(w,'e⁻ از قطب (−) به (+)',3.5,-2.7,0,'#9cc8ff',.7);
 S.ctl.autoRotate=false;S.cam.position.set(-2.5,5,18);S.ctl.target.set(-1.8,3.9,0);S.ctl.update()}
const DRY={id:'dry-cell',t:'باتری خشک (روی–کربن)',d:'باتری لکلانشه: پوستهٔ روی آند است و میلهٔ گرافیت (در مخلوط MnO₂) جمع‌کنندهٔ جریان کاتد. مقطع باتری با برچسب همهٔ اجزا نمایش داده شده؛ الکترون‌ها از کف (−) از طریق لامپ به درپوش (+) می‌روند.',c:[],
 b(w){battery(w,{top:7.9,
  L:[['روکش بیرونی (فولاد/عایق)',2.12,2.2,.2,7.1,0x2f3b66,.3,1.1,'#9db4ff'],['پوستهٔ روی Zn · آند (−)',1.95,2.12,.2,7.1,0x9aa3b2,.5,2.3,'#e1e5ee'],['خمیر NH₄Cl + ZnCl₂ و کاغذ جداکننده',1.8,1.95,.2,7.1,0xe3d8b0,.1,3.5,'#f3e9c0'],['مخلوط MnO₂ + کربن · کاتد',.45,1.8,.2,7.1,0x1c1c22,.2,4.7,'#c8c8ff']],
  X:[[0,2.12,0,.2,0x9aa3b2,.5],[.45,1.95,7.1,7.5,0x6b4a2f,.1]],C:[[.45,.7,7.5,0x3b3f4a],[.62,7.5,8,0xd9a441]],
  P:[['میلهٔ گرافیت (جمع‌کنندهٔ جریان)',-.22,5.9,'#c0c6d6'],['درزگیر (قیر/پلاستیک)',-1.2,7.3,'#d9b48f']]});
  return `<b>آند (−):</b> Zn(s) → Zn²⁺(aq) + 2e⁻<br><b>کاتد (+):</b> 2MnO₂(s) + 2NH₄⁺(aq) + 2e⁻ → Mn₂O₃(s) + 2NH₃(aq) + H₂O(l) (MnO₂ نقش دِپولاریزر دارد)<br><b>کلی:</b> Zn + 2MnO₂ + 2NH₄⁺ → Zn²⁺ + Mn₂O₃ + 2NH₃ + H₂O · emf ≈ <b>1.5 V</b><br>گرافیت وارد واکنش نمی‌شود و فقط جریان را به MnO₂ می‌رساند. NH₃ با Zn²⁺ کمپلکس می‌دهد تا گاز جمع نشود. اولیه است: قابل شارژ نیست.`},
 n:'«خشک» یعنی الکترولیت به‌صورت خمیر است نه مایع آزاد. ابعاد و ضخامت لایه‌ها نمادین‌اند و ساختار واقعی باتری‌ها بسته به سازنده فرق می‌کند. 1.5 V ولتاژ مدار باز تقریبی سلول نو است و با مصرف کم می‌شود.'};
const ALK={id:'alkaline-battery',t:'باتری قلیایی (روی–MnO₂)',d:'باتری قلیایی ساختاری وارونهٔ باتری خشک دارد: روی به‌صورت پودر/ژل در مرکز (آند)، MnO₂ در حلقهٔ بیرونی (کاتد)، الکترولیت KOH و یک میلهٔ برنجی جمع‌کنندهٔ جریان. مقطع همراه با برچسب اجزا نمایش داده شده است.',c:[],
 b(w){battery(w,{top:7.55,
  L:[['پوستهٔ فولادی (+)',2.05,2.2,.6,7.2,0xaeb6c6,.8,1.5,'#d7dbe6'],['کاتد: MnO₂ فشرده + گرافیت',1.45,2.05,.6,7,0x1d1b22,.2,2.7,'#c8c8ff'],['جداکننده آغشته به KOH',1.3,1.45,.6,7,0xeadfb8,.1,3.8,'#f3e9c0'],['آند: پودر Zn + ژل KOH',.3,1.3,.6,7,0xa9b0bd,.4,4.9,'#e1e5ee']],
  X:[[0,1.95,0,.25,0x9aa3b2,.6],[.3,2.05,.25,.6,0x2c2f3a,.1],[0,2.2,7,7.2,0xaeb6c6,.8]],C:[[.3,.25,6.9,0xd9a441],[.55,7.2,7.55,0xaeb6c6]],
  P:[['میلهٔ برنجی (جمع‌کنندهٔ جریان −)',-.15,6.1,'#ffd98a'],['واشر پلاستیکی آب‌بند',-1.2,.45,'#bfc3d4']]});
  return `<b>آند (−):</b> Zn(s) + 2OH⁻(aq) → ZnO(s) + H₂O(l) + 2e⁻<br><b>کاتد (+):</b> 2MnO₂(s) + H₂O(l) + 2e⁻ → Mn₂O₃(s) + 2OH⁻(aq)<br><b>کلی:</b> Zn + 2MnO₂ → ZnO + Mn₂O₃ · emf ≈ <b>1.5 V</b><br>الکترولیت قلیایی (KOH) رساناتر است و پودر روی سطح بزرگ‌تری دارد؛ ظرفیت و توان در جریان‌های بالا بیشتر از باتری روی–کربن است. یون OH⁻ در واکنش‌ها مصرف و تولید می‌شود، پس غلظت KOH تقریباً ثابت می‌ماند. اولیه (غیرقابل شارژ) است.`},
 n:'در باتری قلیایی ظرف فولادی قطب مثبت و درپوش کف قطب منفی است (برعکس باتری روی–کربن که پوستهٔ روی آند است). ابعاد و جزئیات واقعی به سازنده بستگی دارد و تصویر نمادین است. نیمه‌واکنش‌ها ساده‌شده‌اند (در عمل Zn(OH)₄²⁻ هم تشکیل می‌شود).'};
window.CHEM_TOPICS=[ACID,OVER,GALV,DRY,ALK];
})();
