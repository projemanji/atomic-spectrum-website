/* EVAN · آزمایشگاه سه‌بعدی فیزیک (سیالات) — هستهٔ مشترک: مواد، برچسب، لولهٔ U، لولهٔ با مقطع متغیر، صفحهٔ مدرج، ذرات */
(function(){
const T=THREE,FL=window.FL={T,g:9.8,P0:101325,S:null};
const f=FL.f=(v,d=2)=>(+v).toFixed(d);
FL.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
FL.std=(c,m=.3,r=.5,x)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},x));
FL.glass=(c=0xdff3ff,o=.16)=>new T.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.05,clearcoat:1,side:T.DoubleSide,depthWrite:false});
FL.liqM=(c,o=.8)=>new T.MeshPhysicalMaterial({color:c,transparent:true,opacity:o,roughness:.12,clearcoat:.6,side:T.DoubleSide,depthWrite:false});
const add=FL.add=(w,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);w.add(o);return o};
FL.lab=(w,s,x,y,z=0,c='#fff',h=.7)=>{const l=EV.label(s,{h,fs:40,color:c});l.position.set(x,y,z);w.add(l);return l};
FL.box=(w,x,y,z,sx,sy,sz,m)=>add(w,new T.BoxGeometry(sx,sy,sz),m,x,y,z);
FL.col=(w,x,y0,y1,r,m,z=0,seg=40)=>add(w,new T.CylinderGeometry(r,r,Math.max(y1-y0,1e-3),seg),m,x,(y0+y1)/2,z);
FL.tube=(w,x,y0,y1,r,z=0)=>add(w,new T.CylinderGeometry(r,r,y1-y0,40,1,true),FL.glass(),x,(y0+y1)/2,z);
FL.fill=(w,x,y0,y1,r,c,z=0,o=.82)=>y1-y0>1e-3?FL.col(w,x,y0,y1,r,FL.liqM(c,o),z):null;
FL.arrow=(w,from,dir,len,c)=>{if(!(len>.06))return null;const a=new T.ArrowHelper(new T.Vector3(dir[0],dir[1],dir[2]||0).normalize(),new T.Vector3(from[0],from[1],from[2]||0),len,c,Math.min(.55,len*.38),Math.min(.3,len*.22));
 a.line.material.depthTest=false;a.cone.material.depthTest=false;a.renderOrder=12;a.line.renderOrder=12;a.cone.renderOrder=12;w.add(a);return a};
FL.line=(w,pts,c,dash)=>{const g=new T.BufferGeometry().setFromPoints(pts.map(p=>new T.Vector3(p[0],p[1],p[2]||0)));const m=dash?new T.LineDashedMaterial({color:c,dashSize:.22,gapSize:.16}):new T.LineBasicMaterial({color:c});const l=new T.Line(g,m);if(dash)l.computeLineDistances();w.add(l);return l};
FL.dot=(w,x,y,z,c,r=.16)=>{const m=add(w,new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:c,depthTest:false}),x,y,z);m.renderOrder=11;return m};
/* مایعات: چگالی (kg/m³) و رنگ */
FL.LQ={water:{n:'آب',r:1000,c:0x39a0ff},sea:{n:'آب دریا',r:1025,c:0x2c72c8},oil:{n:'نفت',r:800,c:0xe8c23a},alc:{n:'الکل (اتانول)',r:790,c:0xff8fc8},gly:{n:'گلیسیرین',r:1260,c:0xb7e07a},hg:{n:'جیوه',r:13600,c:0xc7ced9}};
FL.LQO=ks=>(ks||Object.keys(FL.LQ)).map(k=>[k,FL.LQ[k].n+' — '+FL.LQ[k].r+' kg/m³']);
/* برچسب زنده (متن قابل‌به‌روزرسانی) */
FL.live=(w,x,y,z,h,col)=>{const c=document.createElement('canvas'),q=c.getContext('2d');c.width=640;c.height=96;const tx=new T.CanvasTexture(c),s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthTest:false}));
 s.scale.set(h*c.width/c.height,h,1);s.position.set(x,y,z);s.renderOrder=9;w.add(s);let last='';
 return{s,set(t){if(t===last)return;last=t;q.clearRect(0,0,c.width,c.height);q.font='600 46px Vazirmatn,Tahoma,sans-serif';q.fillStyle=col||'#9deaff';q.textAlign='center';q.textBaseline='middle';q.fillText(t,320,50);tx.needsUpdate=true}}};
/* لولهٔ U: پایه و پاها (شیشه) — مایع‌ها جداگانه با FL.fill و FL.Ubottom پر می‌شوند */
FL.U=(w,o)=>{const a=o.a||2,rL=o.rL||.45,rR=o.rR||rL,H=o.H||11,rb=Math.min(rL,rR);
 FL.tube(w,-a,0,H,rL);FL.tube(w,a,0,H,rR);
 add(w,new T.CylinderGeometry(rb,rb,2*a,40,1,true),FL.glass(),0,0,0).rotation.z=Math.PI/2;
 add(w,new T.SphereGeometry(rL,24,16),FL.glass(0xdff3ff,.1),-a,0,0);add(w,new T.SphereGeometry(rR,24,16),FL.glass(0xdff3ff,.1),a,0,0);
 FL.box(w,0,-rL-.35,0,2*a+2.6,.4,2.2,FL.std(0x1b2238,.5,.4));
 const sc=FL.std(0x8f98b8,.6,.4);[-a,a].forEach((x,i)=>{FL.box(w,x+(i?1:-1)*(Math.max(rL,rR)+.12),H/2,0,.05,H,.3,sc)});
 return{a,rL,rR,H,rb}};
FL.Ubottom=(w,u,c,o=.84)=>{const m=FL.liqM(c,o);add(w,new T.CylinderGeometry(u.rb*.86,u.rb*.86,2*u.a,32),m,0,0,0).rotation.z=Math.PI/2;
 add(w,new T.SphereGeometry(u.rL*.86,20,14),m,-u.a,0,0);add(w,new T.SphereGeometry(u.rR*.86,20,14),m,u.a,0,0)};
/* مقیاس مدرج کنار یک ستون: ticks هر dy واحد صحنه؛ برچسب هر k تیک؛ val(i) متن برچسب */
FL.ruler=(w,x,y0,y1,dy,every,val,z=0,c=0xaab4dd)=>{const pts=[];FL.line(w,[[x,y0,z],[x,y1,z]],c);let i=0;for(let y=y0;y<=y1+1e-6;y+=dy,i++){const big=i%every===0;FL.line(w,[[x,y,z],[x+(big?.45:.25),y,z]],c);if(big)FL.lab(w,val(i),x+1.35,y,z,'#cdd6f6',.5)}};
/* ذرات (نقطه‌های نرم) */
FL.pts=(w,N,size,col)=>{const P=new Float32Array(N*3),C=new Float32Array(N*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));
 const m=new T.Points(g,new T.PointsMaterial({size,map:EV.dot(),vertexColors:true,transparent:true,opacity:.95,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}));m.frustumCulled=false;w.add(m);const k=new T.Color(col||0xffffff);for(let i=0;i<N;i++)C.set([k.r,k.g,k.b],i*3);return{m,P,C,g,upd(){g.attributes.position.needsUpdate=true;g.attributes.color.needsUpdate=true}}};
/* مسیر مرکزی لولهٔ متغیر: ctrl نقاط [x,y]، rf(u)=شعاع در پارامتر u∈[0,1] */
FL.path=(ctrl,rf,K=260)=>{const cv=new T.CatmullRomCurve3(ctrl.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal'),P=cv.getSpacedPoints(K),L=cv.getLength(),N=[],R=[];
 for(let i=0;i<=K;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(K,i+1)],tx=b.x-a.x,ty=b.y-a.y,l=Math.hypot(tx,ty)||1;N.push([-ty/l,tx/l]);R.push(rf(i/K))}
 return{P,N,R,K,L,at(u){u=Math.min(Math.max(u,0),1)*K;const i=Math.min(K-1,Math.floor(u)),t=u-i,q=1-t;return{x:P[i].x*q+P[i+1].x*t,y:P[i].y*q+P[i+1].y*t,nx:N[i][0]*q+N[i+1][0]*t,ny:N[i][1]*q+N[i+1][1]*t,r:R[i]*q+R[i+1]*t}}}};
FL.pipeMesh=(w,p,mat,seg=26,sc=1)=>{const pos=[],idx=[];for(let i=0;i<=p.K;i++)for(let j=0;j<=seg;j++){const a=j/seg*6.2832,c=Math.cos(a),s=Math.sin(a),r=p.R[i]*sc;pos.push(p.P[i].x+r*c*p.N[i][0],p.P[i].y+r*c*p.N[i][1],r*s)}
 for(let i=0;i<p.K;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,mat);w.add(m);return m};
/* صفحهٔ مدرج (گیج) با عقربه. o: min,max,major,minor,fmt,unit,title,sweep,start(زاویه از بالا، ساعت‌گرد) */
FL.dial=(w,x,y,z,R,o)=>{const sweep=o.sweep||270,st=o.start==null?-135:o.start,cv=document.createElement('canvas');cv.width=cv.height=512;const q=cv.getContext('2d');
 q.fillStyle='#f3f0e4';q.beginPath();q.arc(256,256,256,0,6.2832);q.fill();q.strokeStyle='#1a1d2e';q.fillStyle='#1a1d2e';q.textAlign='center';q.textBaseline='middle';
 const an=v=>(st+sweep*(v-o.min)/(o.max-o.min)-90)*Math.PI/180,steps=Math.round((o.max-o.min)/o.minor);
 for(let i=0;i<=steps;i++){const v=o.min+i*o.minor,big=Math.abs(v/o.major-Math.round(v/o.major))<1e-6,a=an(v),r1=238,r2=big?192:213;q.lineWidth=big?5:2.5;q.beginPath();q.moveTo(256+r1*Math.cos(a),256+r1*Math.sin(a));q.lineTo(256+r2*Math.cos(a),256+r2*Math.sin(a));q.stroke();
  if(big){q.font='700 30px sans-serif';q.fillText((o.fmt||(t=>t))(v),256+160*Math.cos(a),256+160*Math.sin(a))}}
 q.font='700 34px Vazirmatn,Tahoma,sans-serif';q.fillText(o.unit||'',256,330);q.font='600 28px Vazirmatn,Tahoma,sans-serif';q.fillStyle='#5a4a8a';q.fillText(o.title||'',256,382);
 if(o.zones)o.zones.forEach(([a0,a1,c])=>{q.strokeStyle=c;q.lineWidth=14;q.beginPath();q.arc(256,256,246,an(a0),an(a1));q.stroke()});
 add(w,new T.CircleGeometry(R,64),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}),x,y,z);
 add(w,new T.TorusGeometry(R,R*.055,12,64),FL.std(0x9aa3b8,.8,.3),x,y,z);
 const grp=new T.Group();grp.position.set(x,y,z+.03);w.add(grp);const nd=add(grp,new T.BoxGeometry(R*.045,R*.82,.015),new T.MeshBasicMaterial({color:0xd8362f}),0,R*.3,0);add(grp,new T.CylinderGeometry(R*.07,R*.07,.04,20),FL.std(0x222233),0,0,0).rotation.x=Math.PI/2;
 const ang=v=>st+sweep*(Math.min(o.max,Math.max(o.min,v))-o.min)/(o.max-o.min);let cur=st,tgt=st;grp.rotation.z=-cur*Math.PI/180;
 const tk=(t,dt)=>{cur+=(tgt-cur)*Math.min(1,dt*5);grp.rotation.z=-cur*Math.PI/180};if(FL.S)FL.S.ticks.push(tk);
 return{set(v){tgt=ang(v)},snap(v){cur=tgt=ang(v);grp.rotation.z=-cur*Math.PI/180},grp,ang,nd}};
/* آنروید: کپسول‌های فلزی خلأشده؛ p01∈[0,1] (۰ = فشار کم → کپسول‌ها باز) */
FL.aneroid=(w,x,y,z,p01)=>{const g=new T.Group();g.position.set(x,y,z);w.add(g);const n=5,t0=.42,t=t0*(1-.45*p01),m=FL.std(0xb9c2d4,.85,.3);
 FL.box(g,0,-1.6,0,3.4,.35,1.8,FL.std(0x2a3150,.5,.4));
 for(let i=0;i<n;i++){const cap=add(g,new T.CylinderGeometry(1.2,1.2,t*.82,40),m,0,-1.25+t*(i+.5),0);add(g,new T.TorusGeometry(1.2,.05,8,40),FL.std(0x8a93a8,.8,.3),0,-1.25+t*(i+1),0).rotation.x=Math.PI/2}
 const top=-1.25+t*n;add(g,new T.CylinderGeometry(.12,.12,.8,12),FL.std(0xd0d4e0,.9,.3),0,top+.4,0);
 const lev=add(g,new T.BoxGeometry(2.6,.1,.12),FL.std(0xd8a24a,.7,.3),.9,top+.82,0);lev.rotation.z=-.12*(1-p01)+.12*p01*0;
 add(g,new T.CylinderGeometry(.1,.1,.5,10),FL.std(0x666a80),2.15,top+.6,0);
 FL.lab(g,'کپسول‌های فلزی خلأشده',0,-2.3,0,'#cfd6f3',.5);FL.lab(g,'اهرم و چرخ‌دنده',1.4,top+1.5,0,'#ffd88a',.5);return g};
FL.fmtP=p=>Math.abs(p)>=1e5?f(p/1e3,1)+' kPa':Math.abs(p)>=1e3?f(p/1e3,2)+' kPa':f(p,1)+' Pa';
FL.info=(...a)=>a.join('<br>');
window.FLUID_TOPICS=[];
})();
