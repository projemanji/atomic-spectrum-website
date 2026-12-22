/* EVAN · مول: حل مسئلهٔ مرحله‌به‌مرحله روی مدل سه‌بعدی (جرم ⇄ مول ⇄ تعداد ذره ⇄ حجم گاز در STP) */
(function(){
const T=THREE,NA=6.02214076e23,VM=22.4,SUP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const sp=n=>String(n).replace('-','⁻').replace(/\d/g,d=>SUP[d]);
const fm=x=>{if(!isFinite(x))return'—';if(x===0)return'0';const a=Math.abs(x);if(a>=1e5||a<1e-3){const e=Math.floor(Math.log10(a));return(x/Math.pow(10,e)).toFixed(3)+'×10'+sp(e)}return String(+x.toPrecision(4))};
const num=s=>parseFloat(String(s).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace('٫','.').replace(/\s/g,'').replace(/[×x*]10\^?/i,'e'));
const RND={H:1,C:12,N:14,O:16,Na:23,Al:27,Cl:35.5,Ca:40,Fe:56};
const SUB={h2o:{f:'H₂O',n:'آب',c:{H:2,O:1},u:'مولکول',gas:0,col:0x5ab0ff},nacl:{f:'NaCl',n:'سدیم کلرید',c:{Na:1,Cl:1},u:'واحد فرمولی',gas:0,col:0xe8eef5},
 caco3:{f:'CaCO₃',n:'کلسیم کربنات',c:{Ca:1,C:1,O:3},u:'واحد فرمولی',gas:0,col:0xf2e6d0},glu:{f:'C₆H₁₂O₆',n:'گلوکز',c:{C:6,H:12,O:6},u:'مولکول',gas:0,col:0xffd98a},
 co2:{f:'CO₂',n:'کربن دی‌اکسید',c:{C:1,O:2},u:'مولکول',gas:1,col:0xb0b8c8},o2:{f:'O₂',n:'اکسیژن',c:{O:2},u:'مولکول',gas:1,col:0xff7a7a},
 nh3:{f:'NH₃',n:'آمونیاک',c:{N:1,H:3},u:'مولکول',gas:1,col:0x9be0b0},fe:{f:'Fe',n:'آهن',c:{Fe:1},u:'اتم',gas:0,col:0x9aa3b2},al:{f:'Al',n:'آلومینیم',c:{Al:1},u:'اتم',gas:0,col:0xd0d6e0}};
const gcd=(a,b)=>b?gcd(b,a%b):a,ltr=x=>`<span dir="ltr" style="direction:ltr;unicode-bidi:isolate">${x}</span>`;
const X_=x=>`<s style="color:#ff8a8a;text-decoration-thickness:2px">${x}</s>`;
const fr=(a,b)=>`<span dir="ltr" style="display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;margin:0 5px;line-height:1.4;direction:ltr;unicode-bidi:isolate"><span style="border-bottom:2px solid currentColor;padding:0 8px">${a}</span><span style="padding:0 8px">${b}</span></span>`;
const card=(t,body)=>`<div style="border:1px solid #ffe08a77;border-radius:10px;padding:8px 12px;margin:8px 0;background:#ffe08a0d"><div style="color:#ffe08a;font-weight:700;margin-bottom:4px">${t}</div>${body}</div>`;
const IS=x=>`<span dir="rtl" style="unicode-bidi:isolate">${x}</span>`;
const row=(n,x)=>`<div style="margin:5px 0"><b style="color:#9deaff">${n}</b> ${x}</div>`;
const rng=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const lab=(w,s,x,y,z=0,c='#fff',h=.8)=>{const l=EV.label(s,{h,fs:40,color:c});l.position.set(x,y,z);w.add(l);return l};
const arr=(w,a,b,col,th,head,op)=>{const d=b.clone().sub(a),L=d.length(),m=new T.MeshBasicMaterial({color:col,transparent:true,opacity:op}),g=new T.Group(),h=head?.9:0,cy=new T.Mesh(new T.CylinderGeometry(th,th,L-h,8),m);cy.position.y=-h/2;g.add(cy);
 if(head){const co=new T.Mesh(new T.ConeGeometry(th*3,h,14),m);co.position.y=L/2-h/2;g.add(co)}g.position.copy(a).add(b).multiplyScalar(.5);g.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());w.add(g)};
const P={m:new T.Vector3(-9,0,0),n:new T.Vector3(0,0,0),N:new T.Vector3(8,5,0),V:new T.Vector3(8,-5,0)};
const CONV=(x,b,u,toN,sn)=>{const S=sn?' '+sn:'',mol='mol'+S,uu=u+S,res=toN?x/b:x*b,xs=fm(x),bs=fm(b),U1=toN?uu:mol,U2=toN?mol:uu,
 fa=toN?fr('1 '+mol,bs+' '+uu):fr(bs+' '+uu,'1 '+mol),fb=toN?fr(bs+' '+uu,'1 '+mol):fr('1 '+mol,bs+' '+uu),
 l3=xs+' '+X_(U1)+' × '+(toN?fr('1 '+mol,bs+' '+X_(uu)):fr(bs+' '+uu,'1 '+X_(mol)));let sl;
 if(toN){const ex=Math.floor(Math.log10(x)),eb=Math.floor(Math.log10(b));
  if(x>=1e5&&b>=1e5&&ex===eb){const m1=+(x/Math.pow(10,ex)).toFixed(3),m2=+(b/Math.pow(10,eb)).toFixed(3);sl=fr(m1+'×10'+sp(ex),m2+'×10'+sp(ex))+' = '+fr(m1,m2)+' = '+fm(res)+' <small>(10'+sp(ex)+' از صورت و مخرج ساده شد)</small>'}
  else if(Number.isInteger(x)&&Number.isInteger(b)){const g=gcd(x,b);sl=g>1?fr(x,b)+' = '+fr(x/g,b/g)+' = '+fm(res)+' <small>(صورت و مخرج بر '+g+' تقسیم شد)</small>':fr(x,b)+' = '+fm(res)}
  else sl=fr(xs,bs)+' = '+fm(res)}else sl=xs+' × '+bs+' = '+fm(res)+' <small>(مخرج 1 است، پس فقط ضرب می‌شود'+(Number.isInteger(x)?'':'؛ مقدار دقیق مول بدون گرد کردن در محاسبه به‌کار رفته')+')</small>';
 const why=toN?`می‌خواهیم ${uu} را به ${mol} تبدیل کنیم. یکای ${uu} باید حذف شود؛ پس آن را در <b>مخرج</b> و ${mol} را در <b>صورت</b> می‌گذاریم.`:`می‌خواهیم ${mol} را به ${uu} تبدیل کنیم. یکای ${mol} باید حذف شود؛ پس ${mol} را در <b>مخرج</b> و ${uu} را در <b>صورت</b> می‌گذاریم.`;
 return{res,sh:ltr(xs+' '+U1+' × '+fa+' = '+fm(res)+' '+U2),dh:`<div>${why}</div>`+row('①','مقدار معلوم: '+ltr(xs+' '+U1))+row('②','تساوی پایه: '+ltr('1 '+mol+' = '+bs+' '+uu)+' ← دو کسر ساخته می‌شود: '+ltr(fa)+' و '+ltr(fb)+'. کسری را برمی‌داریم که '+U1+' در مخرجش باشد: '+ltr(fa))+row('③','ضرب و حذف یکای مشترک: '+ltr(l3))+row('④','ساده‌کردن عددی: '+ltr(sl))+row('⑤','پاسخ: <b>'+ltr(fm(res)+' '+U2)+'</b>')}};
const TOPIC={id:'mole',t:'مول · حل مسئلهٔ مرحله‌به‌مرحله',
 d:'ماده و مقدار معلوم (جرم، مول، تعداد ذره یا حجم گاز) را بدهید. دکمهٔ «مرحلهٔ بعد» مسئله را گام‌به‌گام حل می‌کند و هر گام روی مدل سه‌بعدی نشان داده می‌شود: ترازو (جرم)، گوی مرکزی (مول)، ابر ذره‌ها (تعداد) و مکعب گاز (حجم در STP). فلش‌ها ضریب تبدیل را نشان می‌دهند.',
 c:[],
 s:[{k:'x',l:'ماده',o:Object.keys(SUB).map(k=>[k,SUB[k].f+' · '+SUB[k].n]),val:'h2o'},{k:'g',l:'مقدار معلوم',o:[['m','جرم (g)'],['n','مول (mol)'],['N','تعداد ذره'],['V','حجم گاز در STP (L)']],val:'m'},{k:'w',l:'خواستهٔ مسئله',o:[['all','همهٔ کمیت‌ها'],['m','جرم (g)'],['n','مول (mol)'],['N','تعداد ذره'],['V','حجم گاز در STP (L)']],val:'all'},{k:'ma',l:'جرم اتمی',o:[['r','درسی (گرد)'],['p','دقیق (جدول)']],val:'r'}],
 nm:[{k:'val',l:'عدد (مثلاً 36 یا 3.01e23)',val:'36'}],
 bt:[{k:'st',l:'◀ مرحلهٔ قبل',inc:-1},{k:'st',l:'مرحلهٔ بعد ▶',inc:1},{k:'st',l:'⏭ همهٔ مراحل',inc:99}],
 b(w,v){const X=SUB[v.x],A=e=>v.ma==='p'?EV.el(e).m:RND[e],val=num(v.val),g=v.g,sig=[v.x,g,v.w,v.ma,v.val].join('|'),first=sig!==TOPIC._sig||!v._i;TOPIC._sig=sig;v._i=1;if(first)v.st=0;
  S.ctl.autoRotate=false;if(first){S.cam.position.set(0,5,27);S.ctl.target.set(0,0,0);S.ctl.update()}
  if(!(val>0)||(g==='V'&&!X.gas))return`<b style="color:#ffb36b">${!(val>0)?'عدد معتبر و مثبت وارد کنید.':X.f+' در STP گاز نیست؛ حجم گاز برای آن معنی ندارد. «جرم»، «مول» یا «تعداد ذره» را انتخاب کنید.'}</b>`;
  const want=v.w||'all',nd=k=>want==='all'||want===k;
  if(want===g||(want==='V'&&!X.gas))return`<b style="color:#ffb36b">${want===g?'خواسته با مقدار معلوم یکی است؛ کمیت دیگری را به‌عنوان خواسته انتخاب کنید.':X.f+' در STP گاز نیست؛ حجم گاز برای آن معنی ندارد.'}</b>`;
  const ent=Object.entries(X.c),M=ent.reduce((a,[e,k])=>a+k*A(e),0),at=ent.reduce((a,[e,k])=>a+k,0);
  const n0=g==='m'?val/M:g==='n'?val:g==='N'?val/NA:val/VM,R={m:n0*M,n:n0,N:n0*NA,V:n0*VM};
  const XU=IS(X.u),UNp={m:'g',n:'mol',N:X.u,V:'L'},UN={m:'g',n:'mol',N:XU,V:'L'},BQ={m:M,N:NA,V:VM},FAC={};
  ['m','N','V'].forEach(k=>FAC[k]=['× 1 mol ÷ '+fm(BQ[k])+' '+UNp[k],'× '+fm(BQ[k])+' '+UNp[k]+' ÷ 1 mol']);
  const conv=(x,k,toN)=>CONV(x,BQ[k],UN[k],toN,'');
  const needM=g==='m'||nd('m');
  const Mst={t:'جرم مولی و ساختن کسرهای تبدیل',out:'M',to:'m',
   sh:ltr('M = '+fr(fm(M)+' g','1 mol')),
   dh:'<div>جرم مولی یعنی جرم یک مول از ماده. از جمع جرم اتم‌های فرمول به دست می‌آید و پایهٔ همهٔ کسرهای تبدیل است.</div>'+row('①','جمع جرم اتم‌ها: '+ltr(ent.map(([e,k])=>k+'×'+e+'('+fm(A(e))+')').join(' + ')+' = '+fm(M)))+row('②','با یکا: '+ltr('M = '+fm(M)+' g/mol = '+fr(fm(M)+' g','1 mol'))+' یعنی هر 1 mol از '+X.f+' جرمش '+fm(M)+' g است.')+row('③','دو ضریب تبدیل: '+ltr(fr('1 mol',fm(M)+' g'))+' (g ← mol) و '+ltr(fr(fm(M)+' g','1 mol'))+' (mol ← g)')+row('④','هر دو کسر برابر <b>1</b> هستند (صورت و مخرج یک مقدار را با دو یکا می‌گویند)؛ پس ضرب در آن‌ها فقط یکا را عوض می‌کند، نه مقدار را.')};
  const steps=needM?[Mst]:[];
  const addC=(x,k,toN,t,from,to)=>{const c=conv(x,k,toN);steps.push({t,out:toN?'n':to,from,to,sh:c.sh,dh:c.dh})};
  if(g!=='n')addC(val,g,true,'تبدیل '+{m:'جرم',N:'تعداد ذره',V:'حجم گاز'}[g]+' به مول',g,'n');
  if(g!=='m'&&nd('m'))addC(n0,'m',false,'محاسبهٔ جرم','n','m');
  if(g!=='N'&&nd('N'))addC(n0,'N',false,'محاسبهٔ تعداد ذره','n','N');
  if(g!=='V'&&X.gas&&nd('V'))addC(n0,'V',false,'محاسبهٔ حجم گاز (STP)','n','V');
  if(at>1&&want==='all'){const e=fm(R.N)+' '+X_(XU)+' × '+fr(at+' '+IS('اتم'),'1 '+X_(XU));steps.push({t:'تعداد کل اتم‌ها',out:'A',to:'N',sh:ltr(fm(R.N)+' '+XU+' × '+fr(at+' '+IS('اتم'),'1 '+XU)+' = '+fm(R.N*at)+' '+IS('اتم')),
   dh:'<div>در هر '+XU+' '+X.f+' تعداد '+at+' اتم وجود دارد؛ پس از ضریب «'+at+' اتم در 1 '+XU+'» استفاده می‌کنیم.</div>'+row('①','مقدار معلوم: '+ltr(fm(R.N)+' '+XU))+row('②','ضریب تبدیل: '+ltr(fr(at+' '+IS('اتم'),'1 '+XU)))+row('③','ضرب و حذف یکا: '+ltr(e))+row('④','ساده‌کردن عددی: '+ltr(fm(R.N)+' × '+at+' = '+fm(R.N*at)))+row('⑤','پاسخ: <b>'+ltr(fm(R.N*at)+' '+IS('اتم'))+'</b>')})}
  const st=v.st=Math.max(0,Math.min(+v.st||0,steps.length)),kn=new Set([g]);if(g==='n')kn.add('n');steps.slice(0,st).forEach(s=>kn.add(s.out));
  const cur=st>0?steps[st-1]:null,gold='#ffe08a';
  /* ترازو */
  const mk=(c,m=.5,r=.4)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r}),add=(g2,m,x,y,z)=>{const o=new T.Mesh(g2,m);o.position.set(x,y,z);w.add(o);return o};
  add(new T.BoxGeometry(5,.6,3.4),mk(0x232a44),-9,-2.3,0);add(new T.CylinderGeometry(1.8,1.8,.14,40),mk(0xaab3c8,.9,.3),-9,-1.9,0);
  const cv=document.createElement('canvas');cv.width=256;cv.height=80;const q=cv.getContext('2d');q.fillStyle='#07131f';q.fillRect(0,0,256,80);q.fillStyle='#7dffb0';q.font='700 36px monospace';q.fillText(kn.has('m')?fm(g==='m'?val:R.m)+' g':'?? g',10,52);
  add(new T.PlaneGeometry(3.6,1.1),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}),-9,-2.3,1.72);
  const rd=rng(7),pc=Math.max(2,Math.min(44,Math.round(4+12*Math.log10(1+n0*4))));
  for(let i=0;i<pc;i++){const a=rd()*6.283,r=Math.sqrt(rd())*1.3,L=Math.floor(i/10);add(new T.SphereGeometry(.34,14,10),mk(X.col,.1,.4),-9+r*Math.cos(a),-1.4+.1+L*.5,r*Math.sin(a))}
  lab(w,'جرم m = '+(kn.has('m')?fm(g==='m'?val:R.m)+' g':'?'),-9,2.2,0,kn.has('m')?'#9deaff':'#8b97b8',.95);if(st>0)lab(w,'M = '+fm(M)+' g/mol',-9,3.5,0,'#ffd36a',.8);
  /* گوی مول */
  add(new T.SphereGeometry(1.3,32,24),new T.MeshStandardMaterial({color:0xffd36a,emissive:0xb07a10,emissiveIntensity:.9,roughness:.3}),0,0,0);
  const hb=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xffc94a,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.55}));hb.scale.set(7,7,1);w.add(hb);
  lab(w,'مول  n = '+(kn.has('n')?fm(R.n)+' mol':'?'),0,2.7,0,kn.has('n')?gold:'#8b97b8',1);
  /* ذره‌ها */
  const rp=rng(11),pn=Math.max(5,Math.min(60,Math.round(8+14*Math.log10(1+n0*3)))),ps=[];
  for(let i=0;i<pn;i++){const a=rp()*6.283,b=Math.acos(2*rp()-1),r=Math.cbrt(rp())*2.4,m=new T.Mesh(new T.SphereGeometry(.28,12,10),mk(X.col,.1,.35));m.position.set(P.N.x+r*Math.sin(b)*Math.cos(a),P.N.y+r*Math.cos(b),r*Math.sin(b)*Math.sin(a));w.add(m);ps.push([m,i])}
  S.ticks.push(t=>ps.forEach(([m,i])=>m.position.y+=Math.sin(t*2+i)*.0035));
  lab(w,'تعداد N = '+(kn.has('N')?fm(R.N)+' '+X.u:'?'),8,8.4,0,kn.has('N')?'#a9ffb0':'#8b97b8',.95);if(kn.has('A'))lab(w,'کل اتم‌ها = '+fm(R.N*at),8,9.6,0,'#ffb4e0',.85);
  lab(w,'(نمایش نمادین؛ تعداد کره‌ها ≠ تعداد واقعی)',8,1.9,0,'#6f7aa0',.55);
  /* مکعب گاز */
  const e0=3,ref=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(e0,e0,e0)),new T.LineBasicMaterial({color:0x8d98c0}));ref.position.copy(P.V);w.add(ref);
  if(X.gas){const ev=Math.max(.4,Math.min(5.8,e0*Math.cbrt(R.V/VM))),c=add(new T.BoxGeometry(ev,ev,ev),new T.MeshStandardMaterial({color:X.col,transparent:true,opacity:.45,roughness:.3}),P.V.x,P.V.y,0);
   lab(w,'حجم V = '+(kn.has('V')?fm(R.V)+' L':'?'),8,-9.2,0,kn.has('V')?'#ffcf9a':'#8b97b8',.95)}else lab(w,'در STP گاز نیست',8,-9.2,0,'#6f7aa0',.8);
  lab(w,'مکعب خاکستری = 22.4 L = 1 mol گاز (STP)',8,-1.9,0,'#8d98c0',.6);
  /* فلش‌ها */
  const sk=['m','N','V'],hl=[];
  sk.forEach(k=>{const i=steps.findIndex(s=>(s.from==='n'?s.to:s.from)===k),a=P.n.clone().add(P[k].clone().sub(P.n).normalize().multiplyScalar(1.7)),b=P[k].clone().add(P.n.clone().sub(P[k]).normalize().multiplyScalar(k==='m'?3.4:2.9));
   if(i<0||i>=st){arr(w,a,b,0x4a5578,.05,false,.5);return}
   const s=steps[i],cu=i===st-1,fw=s.from==='n',col=cu?0xffd36a:0x5fd08a,mid=a.clone().add(b).multiplyScalar(.5);
   arr(w,fw?a:b,fw?b:a,col,cu?.13:.07,true,cu?1:.8);lab(w,FAC[k][fw?1:0],mid.x,mid.y+(k==='V'?-1.1:1.1),0,cu?gold:'#9dffc4',cu?.95:.7);
   if(cu){const o=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xfff0b0,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.scale.set(1.2,1.2,1);w.add(o);const f0=fw?a:b,f1=fw?b:a;S.ticks.push(t=>o.position.lerpVectors(f0,f1,(t*.7)%1))}});
  /* هالهٔ ایستگاه مقصد */
  if(cur){const key=cur.out==='M'?'m':cur.to,h=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xffe08a,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.7}));h.position.copy(P[key]);w.add(h);S.ticks.push(t=>{const s=7+1.2*Math.sin(t*4);h.scale.set(s,s,1)})}
  /* متن */
  const given=g==='m'?fm(val)+' گرم':g==='n'?fm(val)+' مول':g==='N'?fm(val)+' '+XU:fm(val)+' لیتر گاز (STP)';
  let html=`<b>مسئله:</b> ${given} ${X.n} (${X.f}) داریم؛ ${want==='all'?'جرم، مول، تعداد ذره'+(X.gas?' و حجم گاز':''):{m:'جرم (گرم)',n:'تعداد مول',N:'تعداد ذره',V:'حجم گاز در STP'}[want]} را بیابید.<br><small style="color:#9deaff">روش: ضرب در ضریب تبدیل (کسری که برابر 1 است) و حذف یکاهای مشترک.</small>`;
  if(!st)html+=`<div style="color:#9deaff;margin-top:6px">برای شروع «مرحلهٔ بعد» را بزنید (${steps.length} مرحله).</div>`;
  else{html+=`<div style="margin:6px 0">تساوی‌های پایه: ${ltr('1 mol = '+fm(M)+' g = 6.022×10²³ '+XU+(X.gas?' = 22.4 L':''))}</div>`;
   steps.slice(0,st-1).forEach((s,i)=>html+=`<div style="opacity:.8;margin:4px 0"><b>مرحلهٔ ${i+1}:</b> ${s.t} — ${s.sh}</div>`);
   html+=card(`مرحلهٔ ${st} از ${steps.length} · ${steps[st-1].t}`,steps[st-1].dh)}
  if(st===steps.length){html+=`<div style="margin-top:6px"><b>نتیجه:</b> ${want==='all'?'m = '+fm(R.m)+' g · n = '+fm(R.n)+' mol · N = '+fm(R.N)+' '+XU+(X.gas?' · V = '+fm(R.V)+' L':'')+(at>1?' · کل اتم‌ها = '+fm(R.N*at):''):{m:'m = '+fm(R.m)+' g',n:'n = '+fm(R.n)+' mol',N:'N = '+fm(R.N)+' '+XU,V:'V = '+fm(R.V)+' L'}[want]}</div>`;
   if(g!=='n'&&want!=='n'){const U1=UN[g];html+='<div style="margin-top:6px"><b>جمع‌بندی با زنجیرهٔ کسرها</b> (بدون توقف در مول؛ یکاهای قرمز حذف می‌شوند):</div>'+['m','N','V'].filter(k=>k!==g&&nd(k)&&(k!=='V'||X.gas)).map(k=>`<div style="margin:5px 0">${ltr(fm(val)+' '+X_(U1)+' × '+fr('1 '+X_('mol'),fm(BQ[g])+' '+X_(U1))+' × '+fr(fm(BQ[k])+' '+UN[k],'1 '+X_('mol'))+' = <b>'+fm(R[k])+' '+UN[k]+'</b>')}</div>`).join('')}}
  return html},
 n:'N_A = 6.022×10²³ mol⁻¹؛ حجم مولی گاز در STP (0 °C و 1 atm) برابر 22.4 L/mol است (در 1 bar و 0 °C مقدار 22.71 L/mol). جرم‌های اتمی «درسی» گرد شده‌اند (H=1، C=12، N=14، O=16، Na=23، Al=27، Cl=35.5، Ca=40، Fe=56)؛ گزینهٔ «دقیق» از جدول تناوبی سایت می‌آید. مقیاس مکعب و تعداد کره‌ها نمادین است. حجم مولی فقط برای گازها به‌کار می‌رود.'};
/* ───── مسائل پیشرفته: استوکیومتری (داده و خواستهٔ دو ماده با معادلهٔ موازنه‌شده) ───── */
const SBS='₀₁₂₃₄₅₆₇₈₉',FD=f=>f.replace(/\d/g,c=>SBS[c]),comp=f=>{const o={};f.replace(/([A-Z][a-z]?)(\d*)/g,(m,e,n)=>{o[e]=(o[e]||0)+(+n||1)});return o};
const MET=new Set(['Fe','Al','Mg','Na','K','Zn','Ca']),GAS=new Set(['H2','O2','N2','NH3','CO2','CH4','C3H8']);
const RX=[['آهن + بخار آب',[[3,'Fe'],[4,'H2O']],[[1,'Fe3O4'],[4,'H2']]],['تشکیل آب',[[2,'H2'],[1,'O2']],[[2,'H2O']]],['سنتز آمونیاک',[[1,'N2'],[3,'H2']],[[2,'NH3']]],['تجزیهٔ کلسیم کربنات',[[1,'CaCO3']],[[1,'CaO'],[1,'CO2']]],
 ['آلومینیم + هیدروکلریک اسید',[[2,'Al'],[6,'HCl']],[[2,'AlCl3'],[3,'H2']]],['سوختن پروپان',[[1,'C3H8'],[5,'O2']],[[3,'CO2'],[4,'H2O']]],['سوختن متان',[[1,'CH4'],[2,'O2']],[[1,'CO2'],[2,'H2O']]],['سوختن منیزیم',[[2,'Mg'],[1,'O2']],[[2,'MgO']]],
 ['زنگ‌زدن آهن',[[4,'Fe'],[3,'O2']],[[2,'Fe2O3']]],['تجزیهٔ پتاسیم کلرات',[[2,'KClO3']],[[2,'KCl'],[3,'O2']]],['روی + هیدروکلریک اسید',[[1,'Zn'],[2,'HCl']],[[1,'ZnCl2'],[1,'H2']]],['سدیم + آب',[[2,'Na'],[2,'H2O']],[[2,'NaOH'],[1,'H2']]]];
const spsOf=r=>RX[r][1].map(x=>({c:x[0],f:x[1],s:'r'})).concat(RX[r][2].map(x=>({c:x[0],f:x[1],s:'p'})));
const eqOf=r=>RX[r][1].map(x=>(x[0]>1?x[0]:'')+FD(x[1])).join(' + ')+' → '+RX[r][2].map(x=>(x[0]>1?x[0]:'')+FD(x[1])).join(' + ');
const QN={m:'جرم',n:'مول',N:'تعداد ذره',V:'حجم گاز (STP)'};
const spOpts=v=>spsOf(Math.max(0,+v.r||0)).map((s,i)=>[String(i),(i+1)+'. '+(s.c>1?s.c+' ':'')+FD(s.f)+' ('+(s.s==='r'?'واکنش‌دهنده':'فرآورده')+')']);
const TR={id:'mole-reaction',t:'مول · مسائل پیشرفته با معادله',
 d:'مسائل دومادّه‌ای مثل «5 مول آهن با بخار آب واکنش می‌دهد؛ چند گرم آب مصرف می‌شود؟». واکنش، مادهٔ معلوم، مادهٔ خواسته و نوع کمیت هر دو را انتخاب کنید و عدد بدهید. حل گام‌به‌گام با کسرهای تبدیل و نسبت مولی معادله، با همان عددها، تا جواب نهایی روی مدل نشان داده می‌شود.',
 c:[],
 s:[{k:'r',l:'واکنش',o:RX.map((x,i)=>[String(i),x[0]+' : '+eqOf(i)]),val:'0'},{k:'a',l:'مادهٔ معلوم',fo:spOpts,val:'0'},{k:'ga',l:'کمیت معلوم',o:[['n','مول'],['m','جرم (g)'],['N','تعداد ذره'],['V','حجم گاز STP (L)']],val:'n'},{k:'b',l:'مادهٔ خواسته',fo:spOpts,val:'1',k2:1},{k:'wb',l:'کمیت خواسته',o:[['m','جرم (g)'],['n','مول'],['N','تعداد ذره'],['V','حجم گاز STP (L)']],val:'m'},{k:'ma',l:'جرم اتمی',o:[['r','درسی (گرد)'],['p','دقیق (جدول)']],val:'r'}],
 nm:[{k:'val',l:'مقدار معلوم',val:'5'}],
 bt:[{k:'st',l:'◀ مرحلهٔ قبل',inc:-1},{k:'st',l:'مرحلهٔ بعد ▶',inc:1},{k:'st',l:'⏭ همهٔ مراحل',inc:99}],
 b(w,v){const rI=Math.max(0,+v.r||0),L=spsOf(rI),A=L[Math.min(+v.a||0,L.length-1)],B=L[Math.min(+v.b||0,L.length-1)],val=num(v.val),ga=v.ga,wb=v.wb,
  sig=[v.r,v.a,v.b,ga,wb,v.ma,v.val].join('|'),first=sig!==TR._sig||!v._i;TR._sig=sig;v._i=1;if(first)v.st=0;
  S.ctl.autoRotate=false;if(first){S.cam.position.set(0,5,31);S.ctl.target.set(0,0,0);S.ctl.update()}
  const At=e=>v.ma==='p'?EV.el(e).m:RND[e],MM=s=>Object.entries(comp(s.f)).reduce((a,[e,k])=>a+k*At(e),0),gas=s=>GAS.has(s.f),
   UNM=s=>{const ks=Object.keys(comp(s.f));return ks.length===1&&MET.has(ks[0])?'اتم':ks.some(e=>MET.has(e))?'واحد فرمولی':'مولکول'};
  const warn=t=>`<b style="color:#ffb36b">${t}</b>`;
  if(!(val>0))return warn('عدد معتبر و مثبت وارد کنید.');
  if(A===B&&ga===wb)return warn('مادهٔ خواسته و کمیت آن با معلوم یکی است؛ مادهٔ یا کمیت دیگری را انتخاب کنید.');
  if(ga==='V'&&!gas(A))return warn(FD(A.f)+' در STP گاز نیست؛ برای آن حجم گاز معنی ندارد.');
  if(wb==='V'&&!gas(B))return warn(FD(B.f)+' در STP گاز نیست؛ حجم گاز را به‌عنوان خواسته نمی‌توان خواست.');
  const MA=MM(A),MB=MM(B),fA=FD(A.f),fB=FD(B.f),ac=A.c,bc=B.c,uA=UNM(A),uB=UNM(B),bqA={m:MA,N:NA,V:VM},bqB={m:MB,N:NA,V:VM},
   un=(s,u,k)=>k==='m'?'g':k==='V'?'L':IS(u),unP=(u,k)=>k==='m'?'g':k==='V'?'L':u;
  const nA=ga==='m'?val/MA:ga==='n'?val:ga==='N'?val/NA:val/VM,nB=nA*bc/ac,res=wb==='m'?nB*MB:wb==='n'?nB:wb==='N'?nB*NA:nB*VM;
  const gTxt=ga==='m'?fm(val)+' گرم':ga==='n'?fm(val)+' مول':ga==='N'?fm(val)+' '+uA:fm(val)+' لیتر',wU={m:'g',n:'mol',N:uB,V:'L'}[wb];
  const mrow=(s,M)=>row('•','جرم مولی '+fD_(s)+': '+ltr(Object.entries(comp(s.f)).map(([e,k])=>k+'×'+e+'('+fm(At(e))+')').join(' + ')+' = '+fm(M)+' g/mol'));
  const fD_=s=>FD(s.f),steps=[];
  steps.push({t:'معادله و نسبت مولی',out:'R',key:'R',sh:ltr(fr(bc+' mol '+fB,ac+' mol '+fA)),
   dh:'<div>ضرایب معادلهٔ موازنه‌شده، نسبت مولی مواد را می‌دهند؛ پل ارتباطی بین دو ماده همین نسبت است.</div>'+row('①','معادله: '+ltr(eqOf(rI)))+row('②','از ضرایب: '+ltr(ac+' mol '+fA+' ≡ '+bc+' mol '+fB))+row('③','دو کسر نسبت مولی: '+ltr(fr(bc+' mol '+fB,ac+' mol '+fA))+' و '+ltr(fr(ac+' mol '+fA,bc+' mol '+fB))+'. چون باید mol '+fA+' حذف شود، کسر اول را برمی‌داریم (mol '+fA+' در مخرج).')+row('④','این کسر هم برابر 1 است (صورت و مخرج هم‌ارزند)؛ فقط ماده را از '+fA+' به '+fB+' عوض می‌کند.')});
  if(ga==='m'||wb==='m')steps.push({t:'جرم مولی مواد لازم',out:'M',key:'M',sh:ltr((ga==='m'?'M('+fA+') = '+fm(MA)+' g/mol':'')+(ga==='m'&&wb==='m'?' ، ':'')+(wb==='m'?'M('+fB+') = '+fm(MB)+' g/mol':'')),dh:'<div>برای تبدیل جرم به مول (یا برعکس) جرم مولی همان ماده لازم است؛ هر ماده جرم مولی خودش را دارد.</div>'+(ga==='m'?mrow(A,MA):'')+(wb==='m'?mrow(B,MB):'')});
  if(ga!=='n'){const c=CONV(val,bqA[ga],un(A,uA,ga),true,fA);steps.push({t:'تبدیل '+QN[ga]+' '+fA+' به مول',out:'nA',key:'nA',edge:1,fl:'× 1 mol ÷ '+fm(bqA[ga])+' '+unP(uA,ga),sh:c.sh,dh:c.dh})}
  {const p=nA*bc,gg=Number.isInteger(p)&&Number.isInteger(ac)?gcd(p,ac):1,sl=ac===1?fm(nA)+' × '+bc+' = '+fm(nB):fr(fm(nA)+' × '+bc,ac)+' = '+fr(fm(p),ac)+(gg>1?' = '+fr(p/gg,ac/gg):'')+' = '+fm(nB);
   steps.push({t:'مول '+fA+' ← مول '+fB+' با نسبت مولی',out:'nB',key:'nB',edge:2,fl:'× '+bc+' mol '+fB+' ÷ '+ac+' mol '+fA,
    sh:ltr(fm(nA)+' mol '+fA+' × '+fr(bc+' mol '+fB,ac+' mol '+fA)+' = '+fm(nB)+' mol '+fB),
    dh:'<div>حالا مول مادهٔ معلوم را با کسر نسبت مولی به مول مادهٔ خواسته تبدیل می‌کنیم.</div>'+row('①','مقدار معلوم: '+ltr(fm(nA)+' mol '+fA))+row('②','ضریب تبدیل از معادله: '+ltr(fr(bc+' mol '+fB,ac+' mol '+fA)))+row('③','ضرب و حذف یکا: '+ltr(fm(nA)+' '+X_('mol '+fA)+' × '+fr(bc+' mol '+fB,ac+' '+X_('mol '+fA))))+row('④','ساده‌کردن عددی: '+ltr(sl))+row('⑤','پاسخ: <b>'+ltr(fm(nB)+' mol '+fB)+'</b>')})}
  if(wb!=='n'){const c=CONV(nB,bqB[wb],un(B,uB,wb),false,fB);steps.push({t:'تبدیل مول '+fB+' به '+QN[wb],out:'w',key:'w',edge:3,fl:'× '+fm(bqB[wb])+' '+unP(uB,wb)+' ÷ 1 mol',sh:c.sh,dh:c.dh})}
  const st=v.st=Math.max(0,Math.min(+v.st||0,steps.length)),kn=new Set([ga==='n'?'nA':'g']);steps.slice(0,st).forEach(s=>kn.add(s.out));if(wb==='n'&&kn.has('nB'))kn.add('w');
  const cur=st>0?steps[st-1]:null,gold='#ffe08a';
  /* ───── صحنهٔ سه‌بعدی ───── */
  const PX={g:-15,nA:-5,nB:5,w:15},mk=(c,m=.5,r=.4)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r}),add=(g2,m,x,y,z)=>{const o=new T.Mesh(g2,m);o.position.set(x,y,z);w.add(o);return o},rd=rng(5);
  const stat=(kind,x,col,n,txt,tc,key)=>{if(kind==='m'){add(new T.BoxGeometry(5,.5,3.2),mk(0x232a44),x,-2.2,0);add(new T.CylinderGeometry(1.8,1.8,.14,40),mk(0xaab3c8,.9,.3),x,-1.85,0);const c=Math.max(2,Math.min(40,Math.round(4+12*Math.log10(1+n*4))));for(let i=0;i<c;i++){const a=rd()*6.283,r=Math.sqrt(rd())*1.3;add(new T.SphereGeometry(.34,14,10),mk(col,.1,.4),x+r*Math.cos(a),-1.35+Math.floor(i/10)*.5,r*Math.sin(a))}}
   else if(kind==='N'){const c=Math.max(5,Math.min(55,Math.round(8+14*Math.log10(1+n*3))));for(let i=0;i<c;i++){const a=rd()*6.283,b2=Math.acos(2*rd()-1),r=Math.cbrt(rd())*2.3;add(new T.SphereGeometry(.28,12,10),mk(col,.1,.35),x+r*Math.sin(b2)*Math.cos(a),r*Math.cos(b2),r*Math.sin(b2)*Math.sin(a))}}
   else if(kind==='V'){const e0=3,ref=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(e0,e0,e0)),new T.LineBasicMaterial({color:0x8d98c0}));ref.position.set(x,0,0);w.add(ref);const ev=Math.max(.4,Math.min(5.8,e0*Math.cbrt(n)));add(new T.BoxGeometry(ev,ev,ev),new T.MeshStandardMaterial({color:col,transparent:true,opacity:.45,roughness:.3}),x,0,0)}
   if(txt){const l=EV.label(txt,{h:.95,fs:40,color:tc});l.position.set(x,kind==='m'?2.4:4.4,0);w.add(l)}};
  const lb=(t,x,y,c,h)=>{const l=EV.label(t,{h:h||.8,fs:40,color:c||'#fff'});l.position.set(x,y,0);w.add(l)},cA=0xffb347,cB=0x5fd0ff,K=k=>kn.has(k);
  const gv={m:fm(ga==='m'?val:nA*MA)+' g',N:fm(ga==='N'?val:nA*NA),V:fm(ga==='V'?val:nA*VM)+' L'};
  if(ga!=='n')stat(ga==='V'?'V':ga,PX.g,cA,ga==='V'?nA:nA,(ga==='m'?'m':ga==='N'?'N':'V')+'('+fA+') = '+(K('g')?(ga==='m'?fm(ga==='m'?val:0)+' g':ga==='N'?fm(val):fm(val)+' L'):'?'),K('g')?'#ffd9a0':'#8b97b8');
  if(wb!=='n')stat(wb,PX.w,cB,nB,(wb==='m'?'m':wb==='N'?'N':'V')+'('+fB+') = '+(K('w')?(wb==='m'?fm(res)+' g':wb==='N'?fm(res):fm(res)+' L'):'?'),K('w')?'#a9ecff':'#8b97b8');
  [['nA',cA,0xb07a10,nA,fA],['nB',cB,0x1b7aa0,nB,fB]].forEach(([k,c,em,n,f2])=>{add(new T.SphereGeometry(1.2,32,24),new T.MeshStandardMaterial({color:c,emissive:em,emissiveIntensity:.9,roughness:.3}),PX[k],0,0);
   const hs=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5}));hs.scale.set(6,6,1);hs.position.set(PX[k],0,0);w.add(hs);
   lb('n('+f2+') = '+(K(k)?fm(n)+' mol':'?'),PX[k],2.6,K(k)?gold:'#8b97b8',.95);lb(f2,PX[k],-2.3,'#cfe0ff',.85)});
  lb(eqOf(rI),0,8.2,'#ffffff',1.5);lb('معلوم: '+fA,ga==='n'?PX.nA:PX.g,-ga==='n'?3.4:4.6,'#ffd9a0',.8);lb('خواسته: '+fB,wb==='n'?PX.nB:PX.w,-wb==='n'?3.4:4.6,'#a9ecff',.8);
  /* فلش‌ها */
  const Y=new T.Vector3(0,0,0),E={1:[PX.g+(ga==='m'?3.2:2.8),PX.nA-1.6],2:[PX.nA+1.6,PX.nB-1.6],3:[PX.nB+1.6,PX.w-(wb==='m'?3.2:2.8)]};
  [1,2,3].forEach(e=>{if((e===1&&ga==='n')||(e===3&&wb==='n'))return;const i=steps.findIndex(s=>s.edge===e),a=new T.Vector3(E[e][0],0,0),b2=new T.Vector3(E[e][1],0,0);
   if(i<0||i>=st){arr(w,a,b2,0x4a5578,.05,false,.5);return}const cu=i===st-1;arr(w,a,b2,cu?0xffd36a:0x5fd08a,cu?.13:.07,true,cu?1:.8);lb(steps[i].fl,(a.x+b2.x)/2,e===2?1.5:1.3,cu?gold:'#9dffc4',cu?.8:.65);
   if(cu){const o=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xfff0b0,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));o.scale.set(1.2,1.2,1);w.add(o);S.ticks.push(t=>o.position.lerpVectors(a,b2,(t*.7)%1))}});
  if(cur){const ks=cur.key==='M'?[ga==='m'?'g':null,wb==='m'?'w':null].filter(Boolean):cur.key==='R'?['nA','nB']:[cur.key];ks.forEach(k=>{const hh=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xffe08a,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.7}));hh.position.set(PX[k],0,0);w.add(hh);S.ticks.push(t=>{const s2=7+1.2*Math.sin(t*4);hh.scale.set(s2,s2,1)})})}
  /* متن توضیح */
  const fin=res,wTxt=fm(res)+' '+wU;
  let html=`<b>مسئله:</b> ${gTxt} ${fA} در واکنش <span dir="ltr">${eqOf(rI)}</span> داریم؛ ${QN[wb]} ${fB} را بیابید.<br><small style="color:#9deaff">روش: نسبت مولی معادله + ضرب در ضرایب تبدیل کسری و حذف یکاها.</small>`;
  if(!st)html+=`<div style="color:#9deaff;margin-top:6px">برای شروع «مرحلهٔ بعد» را بزنید (${steps.length} مرحله).</div>`;
  else{html+=`<div style="margin:6px 0">تساوی‌های پایه: ${ltr('1 mol '+fA+' = '+fm(MA)+' g = 6.022×10²³ '+IS(uA)+(gas(A)?' = 22.4 L':''))}${A!==B?' · '+ltr('1 mol '+fB+' = '+fm(MB)+' g = 6.022×10²³ '+IS(uB)+(gas(B)?' = 22.4 L':'')):''}</div>`;
   steps.slice(0,st-1).forEach((s,i)=>html+=`<div style="opacity:.8;margin:4px 0"><b>مرحلهٔ ${i+1}:</b> ${s.t} — ${s.sh}</div>`);html+=card(`مرحلهٔ ${st} از ${steps.length} · ${steps[st-1].t}`,steps[st-1].dh)}
  if(st===steps.length){html+=`<div style="margin-top:6px"><b>جواب:</b> ${QN[wb]} ${fB} = <b>${ltr(wTxt)}</b></div>`;
   let ch=fm(val)+' '+X_(ga==='n'?'mol '+fA:un(A,uA,ga)+' '+fA);if(ga!=='n')ch+=' × '+fr('1 '+X_('mol '+fA),fm(bqA[ga])+' '+X_(un(A,uA,ga)+' '+fA));
   ch+=' × '+fr(bc+' '+(wb!=='n'?X_('mol '+fB):'mol '+fB),ac+' '+X_('mol '+fA));if(wb!=='n')ch+=' × '+fr(fm(bqB[wb])+' '+un(B,uB,wb)+' '+fB,'1 '+X_('mol '+fB));
   html+='<div style="margin-top:6px"><b>جمع‌بندی با زنجیرهٔ کسرها</b> (یکاهای قرمز حذف می‌شوند):</div><div style="margin:5px 0">'+ltr(ch+' = <b>'+fm(res)+' '+wU+'</b>')+'</div>'}
  return html},
 n:'هر دو ماده باید در همان معادلهٔ موازنه‌شده باشند و واکنش را کامل و بدون ماده‌ٔ محدودکننده در نظر می‌گیریم (مادهٔ معلوم کاملاً مصرف می‌شود). حجم گاز در STP با 22.4 L/mol حساب می‌شود و فقط برای مواد گازی (H₂، O₂، N₂، NH₃، CO₂، CH₄، C₃H₈) معنی دارد؛ H₂O و HCl در این مسائل مایع/محلول در نظر گرفته می‌شوند. در تصویر، تعداد کره‌ها و اندازهٔ مکعب نمادین است.'};

if(window.CHEM_TOPICS)CHEM_TOPICS.push(TOPIC,TR);
})();
