/* EVAN · هیدروکربن‌ها: آلکان، آلکن، آلکین — مدل سه‌بعدی گلوله‌ـ‌میله / فضاپرکن + رسم فرمول ساختاری */
(function(){
const T=THREE,f=(v,d=2)=>(+v).toFixed(d),SB='₀₁₂₃₄₅₆₇₈₉',sb=n=>String(n).replace(/\d/g,d=>SB[d]),SC=1.3;
const NM=['','مت','ات','پروپ','بوت','پنت','هگز','هپت','اکت','نون','دک'],ISO=[0,1,1,1,2,3,5,9,18,35,75];
const TH={1:109.5,2:120,3:180},BL={1:1.54,2:1.34,3:1.20},R=Math.PI/180;
function mol(n,o,p){
 const ord=Array(Math.max(0,n-1)).fill(1);if(o>1)ord[p-1]=o;
 const hyb=i=>Math.max(ord[i-1]||1,ord[i]||1),C=[new T.Vector3()];
 let ph=n>=3?-(180-TH[hyb(1)])*R/2:0,s=1;
 for(let j=0;j<n-1;j++){if(j>0){const t=(180-TH[hyb(j)])*R;if(t>0){ph+=s*t;s=-s}}
  C.push(C[j].clone().add(new T.Vector3(Math.cos(ph),Math.sin(ph),0).multiplyScalar(BL[ord[j]])))}
 const z=new T.Vector3(0,0,1),H=[],hc=[];
 C.forEach((c,i)=>{const nb=[];if(i>0)nb.push(C[i-1].clone().sub(c).normalize());if(i<n-1)nb.push(C[i+1].clone().sub(c).normalize());
  const m=hyb(i),h=4-(ord[i-1]||0)-(ord[i]||0),len=m==1?1.09:m==2?1.08:1.06;let d=[];hc.push(h);
  if(!nb.length)d=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(a=>new T.Vector3(...a).normalize());
  else if(nb.length==2){const b=nb[0].clone().add(nb[1]).negate().normalize(),a=54.5*R,c1=b.clone().multiplyScalar(Math.cos(a));
   if(h==2)d=[c1.clone().addScaledVector(z,Math.sin(a)),c1.clone().addScaledVector(z,-Math.sin(a))];else if(h==1)d=[b]}
  else{const u=nb[0],e2=new T.Vector3(-u.y,u.x,0);
   if(m==1)d=[0,120,240].map(g=>u.clone().multiplyScalar(-.334).addScaledVector(z,.943*Math.cos(g*R)).addScaledVector(e2,.943*Math.sin(g*R)));
   else if(m==2)d=[1,-1].map(q=>u.clone().multiplyScalar(-.5).addScaledVector(e2,q*.866));else d=[u.clone().negate()]}
  d.forEach(v=>H.push(c.clone().addScaledVector(v,len)))});
 const all=C.concat(H),ct=all.reduce((a,v)=>a.add(v),new T.Vector3()).divideScalar(all.length);
 return{C:C.map(v=>v.sub(ct).multiplyScalar(SC)),H:H.map(v=>v.sub(ct).multiplyScalar(SC)),ord,hc}}
function drawing(n,ord,hc){const W=Math.max(320,n*76+70),Hh=230,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const q=cv.getContext('2d');
 q.font='700 30px sans-serif';q.textAlign='center';q.textBaseline='middle';q.lineCap='round';q.lineWidth=3;
 const X=i=>W/2+(i-(n-1)/2)*76,Y=115,ln=(a,b,c,d,col)=>{q.strokeStyle=col;q.beginPath();q.moveTo(a,b);q.lineTo(c,d);q.stroke()};
 for(let i=0;i<n-1;i++)for(let k=0;k<ord[i];k++){const dy=(k-(ord[i]-1)/2)*9;ln(X(i)+18,Y+dy,X(i+1)-18,Y+dy,ord[i]>1?'#ffb84d':'#cfe0ff')}
 for(let i=0;i<n;i++){q.fillStyle='#fff';q.fillText('C',X(i),Y);const h=hc[i],a=n==1?['l','r','u','d']:i==0?(h==3?['l','u','d']:h==2?['u','d']:['l']):i==n-1?(h==3?['r','u','d']:h==2?['u','d']:['r']):h==2?['u','d']:h==1?['u']:[];
  a.forEach(s=>{const dx=s=='l'?-1:s=='r'?1:0,dy=s=='u'?-1:s=='d'?1:0;ln(X(i)+dx*18,Y+dy*18,X(i)+dx*52,Y+dy*52,'#8fa6e8');q.fillStyle='#9fb4ff';q.fillText('H',X(i)+dx*66,Y+dy*68)})}
 return[cv,W/Hh]}
const cyl=(w,a,b,r,col,off)=>{const d=b.clone().sub(a),L=d.length(),m=new T.Mesh(new T.CylinderGeometry(r,r,L,12),new T.MeshStandardMaterial({color:col,metalness:.3,roughness:.4}));
 m.position.copy(a).add(b).multiplyScalar(.5).add(off);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());w.add(m)};
const KIND={ane:{id:'alkanes',t:'آلکان‌ها (CₙH₂ₙ₊₂)',o:1,suf:'ان',min:1,d:'هیدروکربن‌های سیرشده: فقط پیوند ساده C–C و C–H. هر کربن sp³ با آرایش چهاروجهی و زاویهٔ ≈ 109.5° است. تعداد کربن (۱ تا ۱۰) و حالت نمایش را تغییر دهید؛ فرمول ساختاری تخت زیر مدل رسم می‌شود.',
  nt:'آلکان‌ها واکنش‌پذیری کمی دارند؛ مهم‌ترین واکنش‌هایشان سوختن و جانشینی رادیکالی با هالوژن‌هاست. این مدل فقط ایزومر راست‌زنجیر است.'},
 ene:{id:'alkenes',t:'آلکن‌ها (CₙH₂ₙ)',o:2,suf:'ن',min:2,d:'هیدروکربن‌های سیرنشده با یک پیوند دوگانهٔ C=C (یک σ و یک π). کربن‌های دوگانه sp² هستند، زاویه‌ها ≈ 120° و اتم‌های اطراف پیوند دوگانه هم‌صفحه‌اند. پیوند دوگانه نارنجی نشان داده شده است.',
  nt:'پیوند π آلکن‌ها را به واکنش‌های افزایشی (مثل H₂، Br₂، HX) مستعد می‌کند. برای n≥4 ایزومر مکانی (جایگاه پیوند) و فضایی (cis/trans) داریم؛ این مدل شکل trans/E را (با زنجیرهٔ زیگزاگ) نشان می‌دهد.'},
 yne:{id:'alkynes',t:'آلکین‌ها (CₙH₂ₙ₋₂)',o:3,suf:'ین',min:2,d:'هیدروکربن‌های سیرنشده با یک پیوند سه‌گانهٔ C≡C (یک σ و دو π). کربن‌های سه‌گانه sp هستند و ساختار اطراف پیوند خطی (180°) است. پیوند سه‌گانه نارنجی نشان داده شده است.',
  nt:'آلکین‌ها به‌ترتیب دو مرحله افزایش می‌دهند. در آلکین‌های انتهایی (مانند اتین) هیدروژن متصل به کربن sp نسبتاً اسیدی‌تر است. اتین (استیلن) در جوشکاری اکسی‌استیلن مصرف می‌شود.'}};
function topic(K){const k=KIND[K];return{id:k.id,t:k.t,d:k.d,
 c:[{k:'n',l:'تعداد کربن',min:k.min,max:10,val:k.min==1?4:4},...(K=='ane'?[]:[{k:'p',l:'جایگاه پیوند چندگانه',min:1,max:5,val:1}])],
 s:[{k:'m',l:'حالت نمایش',o:[['bs','گلوله و میله'],['sf','فضاپرکن (اندازهٔ واقعی ابر الکترونی)']],val:'bs'}],
 b(w,v){const n=+v.n,o=k.o,p=Math.max(1,Math.min(Math.floor(n/2),+(v.p||1))),M=mol(n,o,p),sf=v.m==='sf',h=M.H.length,
   nm=(NM[n]||'')+(n==1&&K!='ane'?'':k.suf),name=(K!='ane'&&n>=4?p+'-':'')+nm;
  const gs=(r,col)=>new T.Mesh(new T.SphereGeometry(r,24,18),new T.MeshStandardMaterial({color:col,roughness:.35,metalness:.1}));
  M.C.forEach(c=>{const m=gs(sf?1.75:.5,0x6b7488);m.position.copy(c);w.add(m)});M.H.forEach(c=>{const m=gs(sf?1.2:.3,0xf4f6ff);m.position.copy(c);w.add(m)});
  if(!sf){const sh=(a,b,od,col)=>{const d=b.clone().sub(a),pr=new T.Vector3(-d.y,d.x,0);pr.length()<.2?pr.set(1,0,0):pr.normalize();for(let i=0;i<od;i++)cyl(w,a,b,od>1?.075:.09,col,pr.clone().multiplyScalar((i-(od-1)/2)*(od==2?.34:.3)))};
   M.ord.forEach((od,i)=>sh(M.C[i],M.C[i+1],od,od>1?0xffb84d:0x9aa3b8));
   let q=0;M.C.forEach((c,i)=>{for(let j=0;j<M.hc[i];j++)sh(c,M.H[q++],1,0x9aa3b8)})}
  const[cv,ar]=drawing(n,M.ord,M.hc),sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthTest:false}));sp.scale.set(4.4*ar,4.4,1);sp.position.set(0,-5.6-(sf?2.2:0),0);sp.renderOrder=9;w.add(sp);
  const fm=`C${n>1?sb(n):''}H${sb(h)}`,tl=EV.label(`${name} · ${fm}`,{h:1,fs:44,color:'#ffe08a'});tl.position.set(0,(sf?5.2:3.6),0);w.add(tl);
  S.view(Math.max(15,n*2.7)*(sf?1.45:1),.1,-1);
  const cd=M.ord.map((od,i)=>od),cond=Array.from({length:n},(_,i)=>{const hh=M.hc[i];return 'C'+(hh?'H'+(hh>1?sb(hh):''):'')+(i<n-1?['','–','=','≡'][M.ord[i]]:'')}).join(''),
   mass=12.011*n+1.008*h,sg=n-1+h,pi=o-1;
  const hy={1:'sp³ (چهاروجهی، ≈109.5°)',2:'sp² (مسطح مثلثی، ≈120°)',3:'sp (خطی، 180°)'}[o];
  return `<b>${name}</b> · فرمول مولکولی <b>${fm}</b> · فرمول نیم‌ساختاری: <span dir="ltr">${cond}</span><br>جرم مولی ≈ <b>${f(mass,2)} g/mol</b> · پیوند σ: ${sg} · پیوند π: ${pi} · کربن‌ها: ${n}، هیدروژن‌ها: ${h}<br>${o>1?`هیبرید کربن‌های پیوند چندگانه: ${hy} · طول پیوند: C${['','','=','≡'][o]}C ≈ ${BL[o]} Å، C–C ≈ 1.54 Å`:`هیبرید کربن‌ها: ${hy} · طول پیوند: C–C ≈ 1.54 Å، C–H ≈ 1.09 Å`}${K=='ane'?` · تعداد ایزومرهای ساختاری C<sub>${n}</sub>H<sub>${h}</sub>: ${ISO[n]}`:''}<br>فرمول عمومی: ${K=='ane'?'CₙH₂ₙ₊₂':K=='ene'?'CₙH₂ₙ':'CₙH₂ₙ₋₂'}`},
 n:k.nt+' رنگ‌ها: خاکستری = کربن، سفید = هیدروژن. طول و زاویهٔ پیوندها تقریبی و میانگین دادهٔ درسی‌اند و زنجیره در حالت زیگزاگ (anti) رسم شده است.'}}
if(window.CHEM_TOPICS)CHEM_TOPICS.push(topic('ane'),topic('ene'),topic('yne'));
})();
