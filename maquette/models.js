/* EVAN Aerospace v3 — مدل‌ها (هر واحد ≈ ۱ متر، به‌جز اسپوتنیک: هر واحد ≈ ۱۰ سانتی‌متر) */
(function(){
const MQ=window.MAQ,T=MQ.T,{skin,M,rr,rnd,PI,TAU,hx}=MQ,{lathe,ogive,bell,cyl,disc,ring,box,rod,grp,part}=MQ.geo;
const steel=(o)=>M(0xaab0bd,Object.assign({metalness:.92,roughness:.28},o||{}));
const dark=(o)=>M(0x23262f,Object.assign({metalness:.7,roughness:.5},o||{}));
const glass=(c,op)=>M(c,{transparent:true,opacity:op||.55,metalness:.1,roughness:.12,depthWrite:false});
const mesh=(g,m,p)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);return o};

/* مخزن با سر کروی */
const tank=(r,y0,y1,dh,mat)=>{const p=[],n=12;for(let i=0;i<=n;i++){const a=i/n*PI/2;p.push([r*Math.sin(a),y0+dh*(1-Math.cos(a))])}p.push([r,y1-dh]);for(let i=1;i<=n;i++){const a=i/n*PI/2;p.push([r*Math.cos(a),y1-dh+dh*Math.sin(a)])}return mesh(lathe(p,64),mat)};
/* نازل زنگوله‌ای با دندهٔ تقویتی و رنگ حرارتی */
function nozzle(rt,re,L,y0,o){o=o||{};const g=new T.Group(),pw=o.pw||.6,nr=o.ribs||7;g.add(mesh(lathe(bell(rt,re,L,y0,o.n||24,pw),72),skin('nozzle',1,1)));
 for(let i=1;i<nr;i++){const u=i/nr,r=rt+(re-rt)*Math.pow(u,pw);g.add(ring(r+.008,y0-L*u,Math.max(.01,re*.013),M(0x6e7482,{metalness:.9,roughness:.4}),56))}
 g.add(ring(re,y0-L,re*.028,M(0x7d8392,{metalness:.9,roughness:.32}),72));return g}
/* پیچ‌ها (ردیف نمونه‌ای) */
function bolts(r,y,n,rad,mat){const im=new T.InstancedMesh(new T.SphereGeometry(rad,8,6),mat,n),d=new T.Object3D();for(let i=0;i<n;i++){const a=i/n*TAU;d.position.set(r*Math.cos(a),y,r*Math.sin(a));d.updateMatrix();im.setMatrixAt(i,d.matrix)}return im}

/* ================= Atlas V 551 ================= */
function rd180(){const g=new T.Group(),dk=dark({metalness:.8}),br=steel({roughness:.4}),gold=skin('foil',1,1);
 [-.7,.7].forEach(x=>{const e=new T.Group();e.add(nozzle(.34,1.02,3.6,1.0,{ribs:9}));
  e.add(mesh(lathe([[.34,1.0],[.5,1.02],[.54,1.5],[.45,2.0],[.3,2.28],[.001,2.34]],48),steel({color:0x5b6274,roughness:.35})));
  e.add(ring(.52,1.35,.04,br,40),ring(.5,1.9,.035,br,40));
  [0,1,2,3,4,5].forEach(i=>{const a=i*PI/3+.3;e.add(rod([.6*Math.cos(a),1.02,.6*Math.sin(a)],[.5*Math.cos(a),2.0,.5*Math.sin(a)],.028,br))});
  e.position.x=x;g.add(e)});
 g.add(box(1.7,.5,1.1,dk,[0,1.85,0]));const tp=mesh(new T.CylinderGeometry(.34,.34,1.1,28),br);tp.rotation.z=PI/2;tp.position.set(0,2.35,0);g.add(tp);
 const pump=mesh(new T.CylinderGeometry(.22,.22,.7,20),steel({color:0x8a90a0}));pump.position.set(0,2.35,.5);g.add(pump);
 [[-.7,.9],[.7,.9],[0,-.9]].forEach(a=>g.add(rod([a[0]*.55,1.9,.45],[a[0]*.3,2.4,a[1]*.2],.045,br)));
 g.add(ring(.66,2.1,.03,br,40));const gm=mesh(new T.CylinderGeometry(.07,.07,.9,10),gold);gm.position.set(0,1.4,.95);g.add(gm);
 g.add(mesh(lathe([[1.8,.05],[1.9,.05],[1.9,.5]],72),dark({roughness:.7})));return g}
function srb(){const g=new T.Group(),W=skin('white',3,8,{key:'s',o:{streaks:9,base:'#f1f2f5'}});
 g.add(mesh(lathe([[.785,1.2],[.785,20.5]].concat(ogive(.785,20.5,2.9,16).slice(1)),64),W));
 [5,10.4,15.8,20.2].forEach(y=>g.add(ring(.792,y,.026,M(0xb9bfca,{roughness:.5}),64)));
 const n=nozzle(.2,.74,1.9,1.2,{ribs:4});n.rotation.z=.052;g.add(n);
 g.add(mesh(lathe([[.83,.85],[.83,2.1],[.79,2.35]],64),M(0xdfe2e9,{roughness:.55})));g.add(ring(.8,22.2,.035,M(0x80879a,{metalness:.7}),48));
 g.add(mesh(lathe([[.1,23.4],[.03,24.1]],12),steel()));return g}
function satGeneric(){const g=new T.Group(),foil=skin('foil',2,2),sol=skin('solar',3,1),rad=skin('grey',1,1);
 g.add(box(2.4,3.6,2.4,foil,[0,51.2,0]));g.add(box(2.46,.18,2.46,steel({color:0x5d6370}),[0,49.4,0]));g.add(box(2.46,.18,2.46,steel({color:0x5d6370}),[0,53,0]));
 const wings=[];[-1,1].forEach(s=>{const w=new T.Group();w.position.set(s*1.25,51.4,0);for(let i=0;i<3;i++){const p=box(1.9,.07,1.5,sol,[s*(1.05+i*2.0),0,0]);w.add(p)}w.add(rod([0,0,0],[s*6.2,0,0],.04,steel()));wings.push(w);g.add(w)});
 const dish=mesh(lathe(Array.from({length:12},(_,i)=>[i/11*.95+.001,.9*Math.pow(i/11*.95,2)*.7]),48),M(0xe9eaee,{metalness:.55,roughness:.3}));dish.position.set(.6,53.5,.6);dish.rotation.x=-.5;g.add(dish);
 g.add(rod([.6,53.5,.6],[.6,54.1,.2],.025,steel()));
 [[.9,48.4,.9],[-.9,48.4,-.9],[.9,48.4,-.9],[-.9,48.4,.9]].forEach(p=>{const th=mesh(new T.ConeGeometry(.12,.3,12),dark());th.position.set(...p);th.rotation.x=PI;g.add(th)});
 wings.forEach(w=>w.scale.x=.12);g.userData.wings=wings;return g}
function atlas(){const P=[],W=0xf2f3f6,orange=skin('tankOrange',4,9,{key:'c'}),skirt=M(0x1f2229,{roughness:.8,metalness:.3});
 const core=new T.Group();core.add(mesh(lathe([[1.9,0],[1.9,32.5]],96),orange));
 [.5,6,11.7,17.4,23,28.8,32.3].forEach(y=>core.add(ring(1.91,y,.045,M(0xb5532c,{roughness:.55}),96)));
 core.add(mesh(lathe([[1.915,0],[1.915,2.3]],96),skirt));core.add(mesh(lathe([[1.915,30.4],[1.915,32.5]],96),M(0xe4e6ec,{roughness:.5})));
 const rw=box(.2,30,.34,M(0xdadde4,{roughness:.5}),[0,16.2,1.98]);core.add(rw);for(let y=1.5;y<31;y+=3)core.add(box(.34,.16,.46,steel(),[0,y,1.97]));
 core.add(mesh(lathe([[.001,0],[1.7,0],[1.9,.5]],64),dark({roughness:.6})));core.add(bolts(1.92,2.35,48,.03,steel()));
 P.push(part('core','بوستر مرحلهٔ اول (Common Core)',core,{explode:[0,-2,0],at:new T.Vector3(0,16,0),color:'#c4693a'}));
 P.push(part('boat','مبدل بدنه (Boattail)',mesh(lathe([[1.9,32.5],[1.98,33.1],[2.2,34],[2.5,35.1],[2.7,36]],96),skin('white',4,1)),{explode:[0,3,0],at:new T.Vector3(0,34,0),color:'#f2f3f6'}));
 const fp=[[2.7,36],[2.7,50]].concat(ogive(2.7,50,12,26).slice(1)),fg=new T.Group(),halves=[];
 [0,PI].forEach((a0,i)=>{const h=new T.Group();h.add(mesh(lathe(fp,48,a0,PI),skin('white',2,5,{key:'f',o:{base:'#f6f7fa',streaks:6,cols:1}})));
  [37.2,44,50].forEach(y=>{const r=y>=50?2.7:2.7;const t=new T.Mesh(new T.TorusGeometry(2.705,.04,8,48,PI),M(0xaeb4c2,{roughness:.5}));t.rotation.x=PI/2;t.rotation.z=a0+PI/2;t.position.y=y;h.add(t)});
  const stripe=new T.Mesh(lathe([[2.708,38.4],[2.708,39.4]],48,a0,PI),M(0x20407e,{roughness:.5}));h.add(stripe);halves.push(h);fg.add(h)});
 fg.add(rod([2.71,36.2,0],[2.71,50,0],.03,M(0x8b92a2)),rod([-2.71,36.2,0],[-2.71,50,0],.03,M(0x8b92a2)));
 P.push(part('fairing','فیرینگ بار مفید ۵ متری',fg,{explode:[0,14,0],at:new T.Vector3(0,50,0),sep:true,splits:halves,color:'#f6f7fa'}));
 const sat=satGeneric();P.push(part('payload','بار مفید (ماهواره)',sat,{kind:'inner',explode:[0,22,0],at:new T.Vector3(0,51,0),color:'#d4af37',unfold:k=>sat.userData.wings.forEach(w=>w.scale.x=.12+.88*k)}));
 const ad=new T.Group();ad.add(mesh(lathe([[1.55,47.2],[1.2,48.3]],64),skin('grey',3,1)),ring(1.55,47.2,.06,steel(),64),ring(1.2,48.3,.05,steel(),64));
 P.push(part('adapter','آداپتور بار مفید',ad,{kind:'inner',explode:[0,18,0],at:new T.Vector3(0,47.7,0),color:'#777d8c'}));
 const ce=new T.Group();ce.add(mesh(lathe([[1.52,34.8],[1.52,47.2]],96),skin('steel',5,3)));[35.4,38.3,41,44.2,46.9].forEach(y=>ce.add(ring(1.525,y,.032,steel({roughness:.4}),96)));
 ce.add(mesh(lathe([[1.0,34.5],[1.52,34.8]],64),skin('grey',3,1)));ce.add(box(.4,.3,.5,M(0xe0e3ea),[1.56,36.5,0]),box(.4,.3,.5,M(0xe0e3ea),[-1.56,36.5,0]));
 P.push(part('centaur','مرحلهٔ فوقانی سنتور (Centaur)',ce,{kind:'inner',explode:[0,11,0],at:new T.Vector3(0,41,0),color:'#aab0bd'}));
 P.push(part('lh2','مخزن هیدروژن مایع',tank(1.42,40.6,47,.7,glass(0x9fe1ff,.7)),{kind:'inner',explode:[0,12,0],at:new T.Vector3(0,43.8,0),color:'#9fe1ff'}));
 P.push(part('lox2','مخزن اکسیژن مایع (سنتور)',tank(1.42,35.4,40.6,.6,glass(0x6aa6ff,.7)),{kind:'inner',explode:[0,10,0],at:new T.Vector3(0,38,0),color:'#6aa6ff'}));
 const rl=new T.Group();rl.add(nozzle(.16,.95,2.2,34.4,{ribs:6,pw:.5}));rl.add(mesh(lathe([[.3,35.2],[.3,34.4]],24),steel()));rl.add(mesh(new T.CylinderGeometry(.28,.28,.9,20),steel({color:0x888fa0}),[0,34.9,0]));
 P.push(part('rl10','موتور RL10',rl,{kind:'inner',explode:[0,8,0],at:new T.Vector3(0,34.2,0),color:'#303540'}));
 P.push(part('interstage','میان‌مرحله',mesh(lathe([[1.9,32.5],[1.82,33],[1.6,34],[1.52,34.5]],72),skin('grey',4,1,{key:'i',o:{base:'#cfd3dc',seam:'#8a909e'}})),{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,33.5,0),color:'#dddddd'}));
 const lx1=tank(1.74,17.5,32.2,.9,glass(0x6aa6ff,.55)),rp=tank(1.74,2.2,17.3,.9,glass(0xffa94d,.55));[20,24,28].forEach(y=>lx1.add(ring(1.72,y,.03,steel(),64)));[5,9,13].forEach(y=>rp.add(ring(1.72,y,.03,steel(),64)));
 P.push(part('lox1','مخزن اکسیژن مایع (مرحلهٔ اول)',lx1,{kind:'inner',explode:[0,-2,0],at:new T.Vector3(0,25,0),color:'#6aa6ff'}));
 P.push(part('rp1','مخزن سوخت RP-1',rp,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,10,0),color:'#ffa94d'}));
 P.push(part('rd180','موتور RD-180',rd180(),{kind:'inner',explode:[0,-9,0],at:new T.Vector3(0,0,0),color:'#2b2f3a'}));
 const sg=new T.Group();for(let i=0;i<5;i++){const a=i/5*TAU+.314,s=srb();s.position.set(2.72*Math.cos(a),0,2.72*Math.sin(a));sg.add(s);
  const st=box(.14,.14,.9,steel(),[2.35*Math.cos(a),19,2.35*Math.sin(a)]);st.rotation.y=-a;sg.add(st);const st2=box(.14,.14,.9,steel(),[2.35*Math.cos(a),4,2.35*Math.sin(a)]);st2.rotation.y=-a;sg.add(st2)}
 P.push(part('srb','بوسترهای جامد AJ60A',sg,{explode:[0,-4,5],radial:true,sep:true,at:new T.Vector3(2.7,11,0),color:'#e9e9ee'}));
 return{id:'atlas5',height:62,ch:64,cy:31,plumeY:-2.6,P,cam:[58,40,104],tgt:[0,27,0],tmax:300,accel:1,
  eventsTL:[[0,'T+0 — احتراق و برخاستن','plume'],[110,'T+1:50 — جداشدن بوسترهای جامد','sep:srb'],[210,'T+3:30 — رهاسازی فیرینگ','sep:fairing'],[250,'T+4:10 — جداشدن مرحلهٔ اول','sep:core,interstage,boat'],[262,'T+4:22 — روشن‌شدن RL10','centaur']]}}

/* ================= Orion ================= */
function orion(){const P=[],W=0xf2f2f4,wh=skin('white',4,2,{key:'o',o:{base:'#f2f3f6',streaks:4}}),cg=M(0x9097a5,{metalness:.9,roughness:.32});
 /* LAS */
 const las=new T.Group(),wl=skin('white',2,3,{key:'l',o:{base:'#f5f5f7',streaks:5}});
 [0,1,2,3].forEach(i=>{const a=i*PI/2+PI/4;las.add(rod([.95*Math.cos(a),9.2,.95*Math.sin(a)],[.5*Math.cos(a+.12),12.1,.5*Math.sin(a+.12)],.05,cg));las.add(rod([.95*Math.cos(a),9.2,.95*Math.sin(a)],[.5*Math.cos(a-.12),12.1,.5*Math.sin(a-.12)],.04,cg))});
 [9.9,10.6,11.4].forEach(y=>las.add(ring(.95-(y-9.2)*.16,y,.028,cg,32)));
 las.add(mesh(lathe([[.58,12.1],[.58,15.4]],64),wl));las.add(ring(.585,12.1,.03,cg,48),ring(.585,15.4,.03,cg,48));
 [0,1,2,3].forEach(i=>{const a=i*PI/2;const n=nozzle(.07,.24,.7,0,{ribs:2});n.position.set(.62*Math.cos(a),12.5,.62*Math.sin(a));n.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6);n.rotation.order='ZXY';las.add(n)});
 las.add(mesh(lathe([[.42,15.4],[.42,16.5]],48),M(0xb4b9c6,{metalness:.5,roughness:.4})));for(let i=0;i<8;i++){const a=i/8*TAU;las.add(mesh(new T.CylinderGeometry(.04,.04,.14,8),dark(),[.43*Math.cos(a),16,.43*Math.sin(a)]))}
 las.add(mesh(lathe([[.3,16.5],[.3,17.3]],32),M(0xc15440,{roughness:.55})));las.add(mesh(lathe(ogive(.3,17.3,1.8,16),48),wl));las.add(rod([0,19.1,0],[0,20.5,0],.03,cg));
 [0,1,2,3].forEach(i=>{const a=i*PI/2+PI/4,c=box(.04,.5,.8,M(0xe4e6ec,{metalness:.3}),[.33*Math.cos(a)*1,17.9,.33*Math.sin(a)]);c.rotation.y=-a;las.add(c)});
 P.push(part('las','سیستم فرار اضطراری (LAS)',las,{explode:[0,10,0],at:new T.Vector3(0,15,0),sep:true,color:'#f6f6f8'}));
 const bp=[];for(let i=0;i<=22;i++){const u=i/22;bp.push([2.58+(.62-2.58)*Math.pow(u,1.35),3.05+(9.2-3.05)*u])}
 const bpc=new T.Group();bpc.add(mesh(lathe(bp,96),skin('white',6,3,{key:'b',o:{base:'#f3f4f7',streaks:3,cols:2}})));bpc.add(ring(2.6,3.1,.05,cg,96));
 P.push(part('bpc','پوشش محافظ (BPC)',bpc,{explode:[0,8,0],at:new T.Vector3(0,7,0),sep:true,color:'#f3f4f7'}));
 /* کپسول */
 const cm=new T.Group();cm.add(mesh(lathe([[2.5,3],[2.48,3.35],[2.3,3.9],[1.5,5.5],[.95,6.2],[.9,6.35]],96),skin('tile',8,3)));
 cm.add(ring(2.5,3.02,.05,cg,96));cm.add(mesh(lathe([[.9,6.35],[.86,6.5],[.7,6.6]],48),steel()));
 [-.55,0,.55].forEach(a=>{const w=mesh(new T.CircleGeometry(.14,20),M(0x070b18,{metalness:.9,roughness:.06,envMapIntensity:1.8}));w.position.set(1.7*Math.cos(a+1.45),4.4,1.7*Math.sin(a+1.45));w.lookAt(w.position.x*2,4.4+1.1,w.position.z*2);cm.add(w)});
 [0,1,2,3,4,5].forEach(i=>{const a=i*PI/3+.5,p=box(.3,.22,.34,dark({color:0x2d3040}),[2.0*Math.cos(a),5.0,2.0*Math.sin(a)]);p.rotation.y=-a;p.rotation.z=.4;cm.add(p)});
 P.push(part('crew','کپسول خدمه (Crew Module)',cm,{explode:[0,5,0],at:new T.Vector3(0,4.8,0),color:'#cfd3dc'}));
 P.push(part('cabin','محفظهٔ فشرده (کابین)',tank(1.5,3.5,5.4,.4,glass(0x6e8fd8,.5)),{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,4.4,0),color:'#6e8fd8'}));
 const ch=new T.Group();ch.add(mesh(new T.CylinderGeometry(.62,.7,.6,28),M(0xff8a3d,{roughness:.8,metalness:.05}),[0,5.9,0]));ch.add(mesh(new T.CylinderGeometry(.4,.4,.5,20),M(0xe86a20,{roughness:.8}),[0,5.5,0]));
 P.push(part('chute','محفظهٔ چترها',ch,{kind:'inner',explode:[0,7,0],at:new T.Vector3(0,5.8,0),color:'#ff8a3d'}));
 P.push(part('shield','سپر حرارتی',mesh(lathe([[2.5,3],[2.42,2.8],[2.2,2.55],[1.5,2.12],[.8,1.99],[.001,1.95]],96),skin('avcoat',6,2)),{kind:'inner',explode:[0,1.5,0],at:new T.Vector3(0,2.3,0),color:'#5a3b2a'}));
 /* ماژول خدمات */
 const sm=new T.Group(),gold=skin('foil',4,2);sm.add(mesh(lathe([[2.5,-2],[2.5,1.95]],96),skin('white',5,2,{key:'e',o:{base:'#e9ebf0',streaks:3}})));
 sm.add(mesh(lathe([[2.52,1.95],[2.52,3.05]],96),skin('white',6,1,{key:'cma',o:{base:'#eef0f4',streaks:2,seam:'#98a0ae'}})));sm.add(mesh(lathe([[2.52,-1.1],[2.52,.55]],96),gold));sm.add(ring(2.5,1.9,.05,cg,96),ring(2.5,-1.95,.05,cg,96),ring(2.52,.58,.04,cg,96));
 for(let i=0;i<4;i++){const a=i*PI/2+PI/4,pl=box(.07,2.6,1.35,skin('grey',1,1,{key:'r',o:{base:'#cfd3dc',seam:'#8a909e'}}),[2.58*Math.cos(a),.2,2.58*Math.sin(a)]);pl.rotation.y=-a;sm.add(pl)}
 for(let i=0;i<6;i++){const a=i*PI/3+.2;[1.45,1.8].forEach(y=>{const th=mesh(new T.CylinderGeometry(.05,.09,.2,10),dark(),[2.55*Math.cos(a),y,2.55*Math.sin(a)]);th.rotation.z=PI/2;th.rotation.y=-a;sm.add(th)})}
 P.push(part('esm','ماژول خدمات (ESM)',sm,{explode:[0,-3,0],at:new T.Vector3(0,-.4,0),color:'#b8bcc8'}));
 const tk=new T.Group();[[-1,0],[1,0],[0,1],[0,-1]].forEach(([x,z])=>{const t=tank(.72,-1.6,1.5,.3,glass(0xffe27a,.7));t.position.set(x*1.2,0,z*1.2);tk.add(t)});
 [[.5,.5],[-.5,-.5]].forEach(p=>tk.add(mesh(new T.SphereGeometry(.38,24,16),steel({color:0xc9ced9}),[p[0],-.4,p[1]])));
 P.push(part('tanks','مخازن پیشران',tk,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,-.1,0),color:'#ffe27a'}));
 const eg=new T.Group();eg.add(nozzle(.2,.82,1.6,-2,{ribs:6,pw:.55}),mesh(new T.CylinderGeometry(.32,.32,.5,20),steel(),[0,-1.75,0]));
 for(let i=0;i<8;i++){const a=i/8*TAU,n=nozzle(.04,.15,.4,-2,{ribs:2});n.position.set(1.05*Math.cos(a),0,1.05*Math.sin(a));eg.add(n)}
 P.push(part('oms','موتور اصلی ESM',eg,{kind:'inner',explode:[0,-7,0],at:new T.Vector3(0,-2.6,0),color:'#2b2f3a'}));
 const sa=new T.Group(),wings=[];for(let i=0;i<4;i++){const a=i*PI/2+PI/4,w=new T.Group();w.rotation.y=a;w.position.y=.8;const sol=skin('solar',2,1);
  for(let k=0;k<3;k++){const p=box(2.35,.05,1.35,sol,[1.9+k*2.5,0,0]);w.add(p);w.add(box(.08,.08,1.4,steel(),[.7+k*2.5,0,0]))}w.add(rod([.5,0,0],[8.5,0,0],.045,steel()));wings.push(w);sa.add(w)}
 P.push(part('solar','آرایه‌های خورشیدی',sa,{explode:[0,-1,0],radial:true,at:new T.Vector3(5,.8,0),color:'#1c3d8f',unfold:k=>wings.forEach(w=>w.scale.x=.06+.94*k)}));
 return{id:'orion',height:30,ch:26,cy:8.5,P,cam:[30,12,40],tgt:[0,8,0],plumeY:-3.4,tmax:360,accel:0,
  eventsTL:[[0,'T+0 — برخاستن','plume'],[130,'جداشدن بوسترهای جامد','sep:sls_srb'],[200,'جداشدن LAS و BPC','sep:las,bpc'],[290,'جداشدن مرحلهٔ مرکزی','sep:sls_core'],[330,'بازشدن آرایه‌های خورشیدی','solar']]}}

/* ================= رهگیرها (نمای بیرونی و نمادین) ================= */
function interceptor(kind){const P=[],pac=kind==='pac3',L=pac?13:15,R=pac?.34:.44;
 const skinM=skin('grey',2,4,{key:'ic'+kind,o:{base:pac?'#cfd3da':'#bfc4cd',seam:'#7e8594',streaks:3}});
 const body=pac?[[.001,12],[.2,11.6],[.34,10.5],[.34,0]]:[[.001,15],[.18,14.6],[.44,12.6],[.44,6.2],[.7,5.2],[.7,0]];
 const sm=pr=>{const p=[];for(let i=0;i<pr.length-1;i++)for(let k=0;k<8;k++){const u=k/8;p.push([pr[i][0]+(pr[i+1][0]-pr[i][0])*u,pr[i][1]+(pr[i+1][1]-pr[i][1])*u])}p.push(pr[pr.length-1]);return p};
 const sk=new T.Group();sk.add(mesh(lathe(sm(body),72),skinM));
 if(pac){sk.add(mesh(lathe(ogive(.2,11.6,2,14),48),M(0xcfc8b8,{roughness:.4,metalness:.1})));sk.add(ring(.345,10.5,.012,steel(),64));sk.add(ring(.345,7,.012,steel(),64))}
 else{sk.add(mesh(lathe([[.44,12.6],[.4,13.2],[.18,14.6],[.001,15]],64),steel({color:0xb59a68,roughness:.4})));sk.add(ring(.445,12.6,.016,steel(),64))}
 P.push(part('skin','پوستهٔ ساختاری',sk,{explode:[0,0,0],at:new T.Vector3(0,6,.5),color:'#dfe3ea'}));
 const sd=mesh(lathe(pac?[[.001,11.8],[.16,11.6],[.16,10.6],[.001,10.6]]:[[.001,14.4],[.17,13.6],[.17,12.8],[.001,12.8]],40),M(0x3a9fd8,{emissive:0x0a2a40,metalness:.3,roughness:.2}));
 P.push(part('seeker',pac?'جستجوگر (Seeker)':'جستجوگر فروسرخ',sd,{kind:'inner',explode:[0,4,0],at:new T.Vector3(0,pac?11.2:13.6,0),color:'#3a9fd8'}));
 P.push(part('guid','رایانهٔ پرواز',tank(R*.82,pac?9.3:11.2,pac?10.5:12.6,.12,steel({color:0xffd46b,metalness:.5,roughness:.4})),{kind:'inner',explode:[0,3,0],at:new T.Vector3(0,pac?10:11.9,0),color:'#ffd46b'}));
 const ac=new T.Group(),y0=pac?8.6:10.2;for(let i=0;i<24;i++){const a=i/24*TAU;ac.add(mesh(new T.SphereGeometry(.034,10,8),M(0xd24a4a,{emissive:0x440000,roughness:.4}),[(R+.005)*Math.cos(a),y0,(R+.005)*Math.sin(a)]))}
 P.push(part('acs','موتورک‌های کنترل وضعیت',ac,{kind:'inner',explode:[0,2,0],at:new T.Vector3(0,y0,R),color:'#ff6a6a'}));
 P.push(part('motor','موتور جامد',tank(R*.9,.8,pac?8:9.8,.3,glass(0x9b6bff,.7)),{kind:'inner',explode:[0,-1,0],at:new T.Vector3(0,4.5,0),color:'#9b6bff'}));
 const fins=new T.Group();for(let i=0;i<4;i++){const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.9,.25);sh.lineTo(.9,1.2);sh.lineTo(0,1.8);sh.lineTo(0,0);const f=mesh(new T.ExtrudeGeometry(sh,{depth:.04,bevelEnabled:false}),steel({color:0x8d94a5,roughness:.4}));f.position.set(R-.02,.1,-.02);const g=new T.Group();g.add(f);g.rotation.y=i*PI/2+PI/4;fins.add(g)}
 fins.add(nozzle(.1,pac?.28:.4,.9,.1,{ribs:3,pw:.5}));
 P.push(part('fins','باله‌ها و نازل',fins,{explode:[0,-3,2],radial:true,at:new T.Vector3(1,1,0),color:'#8d94a5'}));
 if(!pac)P.push(part('flare','دامنهٔ پایدارساز',mesh(lathe([[.7,.2],[1.0,-.1],[1.3,-.5],[1.55,-.9]],72),skin('grey',3,1,{key:'fl',o:{base:'#b9bfce'}})),{explode:[0,-5,0],at:new T.Vector3(0,-.4,0),color:'#b9bfce'}));
 return{id:kind,height:L,ch:L+2,cy:L/2-.5,plumeY:0,P,cam:[10,7,18],tgt:[0,L/2-1,0],tmax:94,accel:0,
  eventsTL:pac?[[0,'T+0 — پرتاب','plume'],[84,'برخورد با هدف','hit']]:[[0,'T+0 — پرتاب','plume'],[45,'جداشدن بوستر','sep:motor,fins,flare'],[84,'برخورد با هدف','hit']]}}

/* ================= Sputnik 1 ================= */
function sputnik(){const P=[],R=2.9,cy=28,pol={metalness:1,roughness:.07,envMapIntensity:1.7},AL=0xe6eaf1;
 const hemi=top=>{const g=new T.Group(),m=mesh(new T.SphereGeometry(R,128,64,0,TAU,top?0:PI/2,PI/2),M(AL,pol));m.position.y=cy;g.add(m);
  const fl=new T.Mesh(new T.TorusGeometry(R*.985,.07,12,128),M(0xc3c9d4,{metalness:1,roughness:.18}));fl.rotation.x=PI/2;fl.position.y=cy+(top?.06:-.06);g.add(fl);
  if(top){const nb=mesh(new T.SphereGeometry(.2,20,14),steel({roughness:.15}),[0,cy+R*.99,0]);g.add(nb)}return g};
 P.push(part('hemi_top','نیم‌کرهٔ بالایی',hemi(true),{explode:[0,7,0],at:new T.Vector3(0,cy+1.5,0),color:'#e6eaf1'}));
 P.push(part('hemi_bot','نیم‌کرهٔ پایینی',hemi(false),{explode:[0,-4,0],at:new T.Vector3(0,cy-1.5,0),color:'#e6eaf1'}));
 const sm=new T.Group(),sr=mesh(new T.TorusGeometry(R+.012,.042,10,128),steel({roughness:.3}));sr.rotation.x=PI/2;sr.position.y=cy;sm.add(sr);sm.add(bolts(R+.04,cy,36,.08,M(0xb9bfcc,{metalness:.95,roughness:.2})));
 P.push(part('seam','درز و پیچ‌های اتصال',sm,{explode:[0,2,0],at:new T.Vector3(R,cy,0),color:'#9aa1b0'}));
 const an=new T.Group(),am=M(0xd6dbe5,{metalness:1,roughness:.18,envMapIntensity:1.5}),ants=[];
 for(let i=0;i<4;i++){const az=i*PI/2+PI/4,L=i%2?29:24,g=new T.Group();g.rotation.y=az;g.position.y=cy-.8;
  const pts=[0,.3,.6,1].map(u=>new T.Vector3(2.78+Math.sin(.61)*L*u,-Math.cos(.61)*L*u+Math.sin(u*PI)*.35,0)),tube=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.055,8),am);g.add(tube);
  g.add(mesh(new T.CylinderGeometry(.14,.2,.34,18),steel({roughness:.2}),[2.78,.05,0]));g.add(mesh(new T.SphereGeometry(.16,16,12),steel({roughness:.2}),[2.78,.22,0]));ants.push(g);an.add(g)}
 P.push(part('ant','آنتن‌های شلاقی (۴ عدد)',an,{explode:[0,-5,0],radial:true,at:new T.Vector3(3.5,cy-5,0),color:'#cfd4de',unfold:k=>ants.forEach(g=>g.scale.setScalar(.05+.95*k))}));
 const bt=new T.Group();[[0,-1.2,.9],[.85,-1.2,-.55],[-.85,-1.2,-.55]].forEach(p=>{const b=box(1.3,.9,1.3,skin('grey',1,1,{key:'bt',o:{base:'#b7bdc9',seam:'#6d7482'}}),[p[0],cy+p[1],p[2]]);bt.add(b);bt.add(box(.22,.1,.22,M(0xd34a3a),[p[0],cy+p[1]+.5,p[2]]))});
 P.push(part('batt','باتری‌های نقره–روی',bt,{kind:'inner',explode:[0,-3,0],at:new T.Vector3(0,cy-1.2,0),color:'#b7bdc9'}));
 const tx=new T.Group();tx.add(box(1.7,.9,1.7,M(0x2f6b4b,{roughness:.55,metalness:.2}),[0,cy+.2,0]));for(let i=0;i<5;i++)tx.add(box(.26,.05,1.5,M(0xc9a64a,{metalness:.8,roughness:.3}),[-.7+i*.35,cy+.68,0]));[-.55,.55].forEach(x=>tx.add(mesh(new T.CylinderGeometry(.14,.14,.5,16),M(0xd4af37,{metalness:.85,roughness:.28}),[x,cy+.95,0])));
 P.push(part('tx','فرستندهٔ رادیویی',tx,{kind:'inner',explode:[0,2.5,0],at:new T.Vector3(0,cy+.3,0),color:'#2f6b4b'}));
 const fn=new T.Group();fn.add(mesh(new T.CylinderGeometry(.18,.18,.25,16),steel({color:0x555b6a}),[0,cy+1.75,0]));for(let i=0;i<5;i++){const b=box(.9,.03,.22,steel({color:0x8d94a5}),[0,cy+1.75,0]);b.rotation.y=i*TAU/5;b.translateX(.5);fn.add(b)}
 P.push(part('fan','فن و سنسور دمایی',fn,{kind:'inner',explode:[0,5,0],at:new T.Vector3(0,cy+1.75,0),color:'#8d94a5'}));
 return{id:'sputnik',height:34,ch:36,cy:16.5,plumeY:0,P,cam:[26,19,48],tgt:[0,17,0],pose:[0,0,.95],autoFit:true,tmax:70,accel:0,
  eventsTL:[[0,'T+0 — جداشدن از موشک R-7',''],[20,'بازشدن آنتن‌ها','ant'],[45,'آغاز بوق‌های رادیویی','beep']]}}

const C=MQ.CATALOG;
C.sputnik={id:'sputnik',name:'اسپوتنیک ۱',en:'Sputnik 1 (PS-1)',build:sputnik,scene:'space'};
C.atlas5={id:'atlas5',name:'اطلس ۵ (Atlas V 551)',en:'Atlas V 551',build:atlas,scene:'pad',real:58.3};
C.orion={id:'orion',name:'اوریون (Orion)',en:'Orion',build:orion,scene:'pad'};
C.pac3={id:'pac3',name:'پاتریوت PAC-3 MSE',en:'PAC-3 MSE',build:()=>interceptor('pac3'),scene:'pad'};
C.thaad={id:'thaad',name:'تاد THAAD',en:'THAAD',build:()=>interceptor('thaad'),scene:'pad'};
})();
