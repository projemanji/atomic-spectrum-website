/* EVAN 3D + physics helpers (three.js r147 classic build). */
(function(){
const T=THREE,EL=window.EVAN_ELEMENTS,LN=window.EVAN_LINES,EV=window.EV={EL,LN,T};
/* Representative isotope mass numbers from NIST Atomic Weights and Isotopic Compositions.
   For elements with natural isotope abundances, the most abundant isotope is used;
   for radioactive elements without a natural abundance, the NIST listed reference isotope is used. */
EV.MASSNUM={1:1,2:4,3:7,4:9,5:11,6:12,7:14,8:16,9:19,10:20,11:23,12:24,13:27,14:28,15:31,16:32,17:35,18:40,19:39,20:40,21:45,22:48,23:51,24:52,25:55,26:56,27:59,28:58,29:63,30:64,31:69,32:74,33:75,34:80,35:79,36:84,37:85,38:88,39:89,40:90,41:93,42:98,43:98,44:102,45:103,46:106,47:107,48:114,49:115,50:120,51:121,52:130,53:127,54:132,55:133,56:138,57:139,58:140,59:141,60:142,61:145,62:152,63:153,64:158,65:159,66:164,67:165,68:166,69:169,70:174,71:175,72:180,73:181,74:184,75:187,76:192,77:193,78:195,79:197,80:202,81:205,82:208,83:209,84:209,85:210,86:222,87:223,88:226,89:227,90:232,91:231,92:238,93:237,94:244,95:243,96:247,97:247,98:251,99:252,100:257,101:258,102:259,103:262,104:267,105:268,106:271,107:272,108:270,109:276,110:281,111:280,112:285,113:284,114:289,115:288,116:293,117:292,118:294};
const nrm=s=>String(s).trim().toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\s]/g,'');
EV.el=k=>typeof k==='number'?EL[k-1]:EL.find(e=>[e.s,e.n,e.f].some(x=>nrm(x)===nrm(k)));
EV.CATC={alkali:'#ff7a7a',alkaline:'#ffb066',transition:'#7fb2ff',post:'#6fd6c2',metalloid:'#b6d96a',nonmetal:'#8cf08c',halogen:'#f3e26b',noble:'#c79bff',lanthanide:'#ff8ad8',actinide:'#e86fa8'};
EV.CATF={alkali:'فلز قلیایی',alkaline:'فلز قلیایی‌خاکی',transition:'فلز واسطه',post:'فلز پس‌واسطه',metalloid:'شبه‌فلز',nonmetal:'نافلز',halogen:'هالوژن',noble:'گاز نجیب',lanthanide:'لانتانید',actinide:'آکتینید'};
/* physics */
EV.RH=1.0967758e7;EV.hc=1239.84198; // R_H (1/m), hc in eV*nm
EV.eV=nm=>EV.hc/nm;
EV.air=v=>{if(v<200)return v;const s2=Math.pow(1e3/v,2);return v/(1+8.34254e-5+2.406147e-2/(130-s2)+1.5998e-4/(38.9-s2))};
EV.hline=(nf,ni)=>EV.air(1e9/(EV.RH*(1/(nf*nf)-1/(ni*ni))));
EV.lines=sym=>{if(sym==='H'){const o=[];for(let n=3;n<=7;n++)o.push([EV.hline(2,n),n===3?10:n===4?6:n===5?4:2]);o.push([EV.hline(1,2),10],[EV.hline(1,3),6],[EV.hline(3,4),5],[EV.hline(3,5),4]);return o.sort((a,b)=>a[0]-b[0])}return LN[sym]||null};
EV.wl=nm=>{let r=0,g=0,b=0;if(nm>=380&&nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else if(nm<=750)r=1;
 const f=nm<380||nm>750?0:nm<420?.3+.7*(nm-380)/40:nm>700?.3+.7*(750-nm)/50:1;return[r*f,g*f,b*f].map(v=>Math.pow(v,.8))};
EV.hex=nm=>{if(nm<380)return'#b9a7ff';if(nm>750)return'#c25a5a';return'#'+EV.wl(nm).map(v=>('0'+Math.round(v*255).toString(16)).slice(-2)).join('')};
EV.region=nm=>nm<10?'پرتو ایکس':nm<380?'فرابنفش (UV)':nm<750?'مرئی':nm<1e6?'فروسرخ (IR)':'ریزموج/رادیویی';
/* spectrum strip */
EV.specCanvas=(lines,w=900,h=110,lo=200,hi=900)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),X=n=>(n-lo)/(hi-lo)*w;
 x.fillStyle='#05060c';x.fillRect(0,0,w,h);for(let n=380;n<750;n+=2){x.fillStyle=EV.hex(n)+'30';x.fillRect(X(n),0,X(n+2)-X(n)+1,h-22)}
 (lines||[]).forEach(([n,i])=>{if(n<lo||n>hi)return;const px=Math.max(1,Math.min(w-2,X(n))),a=.35+.65*i/10,visible=n>=380&&n<=750,col=visible?EV.hex(n):'#9aa4b2';x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=visible?2.4:1.8;x.shadowColor=col;x.shadowBlur=visible?10:0;x.setLineDash(visible?[]:[3,3]);x.beginPath();x.moveTo(px,0);x.lineTo(px,h-22);x.stroke();x.setLineDash([])});
 x.globalAlpha=1;x.shadowBlur=0;x.fillStyle='#9fb0d8';x.font='11px sans-serif';x.textAlign='center';for(let n=lo;n<=hi;n+=100){x.fillText(n,X(n),h-6);x.fillRect(X(n),h-22,1,5)}return c};
/* shells from config */
EV.occ=cfg=>cfg.split(' ').map(t=>({n:+t[0],l:'spdf'.indexOf(t[1]),k:+t.slice(2)}));
EV.shells=cfg=>{const s=[];EV.occ(cfg).forEach(o=>s[o.n-1]=(s[o.n-1]||0)+o.k);return s.map(v=>v||0)};
EV.slater=(occ,t)=>{let s=0;const sp=t.l<=1,key=o=>o.n*10+(o.l<=1?0:o.l);
 occ.forEach(u=>{if(u===t){s+=(u.k-1)*(t.n===1?.30:.35);return}
  if(sp){if(u.n===t.n&&u.l<=1)s+=u.k*.35;else if(u.n===t.n-1)s+=u.k*.85;else if(u.n<t.n-1)s+=u.k}
  else{if(u.n===t.n&&u.l===t.l)s+=u.k*.35;else if(key(u)<key(t))s+=u.k}});
 return Math.max(1,occ.reduce((a,o)=>a+o.k,0)*0+EV._Z-s)};
/* hydrogenic radial sampling */
const lag=(k,a,x)=>{let p=1,q=1+a-x;if(k===0)return 1;for(let j=1;j<k;j++){const n=((2*j+1+a-x)*q-(j+a)*p)/(j+1);p=q;q=n}return q};
EV.R=(n,l,Z,r)=>{const p=2*Z*r/n;return Math.pow(p,l)*Math.exp(-p/2)*lag(n-l-1,2*l+1,p)};
EV.radial=(n,l,Z,N)=>{const M=2400,rm=(5*n*n+7*n)/Z,cd=new Float64Array(M+1),sg=new Int8Array(M+1);let a=0;
 for(let i=1;i<=M;i++){const r=i/M*rm,v=EV.R(n,l,Z,r);a+=v*v*r*r;cd[i]=a;sg[i]=v<0?-1:1}
 const o=[];for(let j=0;j<N;j++){const u=Math.random()*a;let lo=0,hi=M;while(hi-lo>1){const m=(lo+hi)>>1;cd[m]<u?lo=m:hi=m}o.push([hi/M*rm,sg[hi]])}return o};
const ANG={s:[(x,y,z)=>1,1],px:[(x)=>x,1],py:[(x,y)=>y,1],pz:[(x,y,z)=>z,1],dz2:[(x,y,z)=>3*z*z-1,2],dxz:[(x,y,z)=>x*z,.5],dyz:[(x,y,z)=>y*z,.5],dxy:[(x,y,z)=>x*y,.5],dx2y2:[(x,y,z)=>x*x-y*y,1],fxyz:[(x,y,z)=>x*y*z,.2],fz3:[(x,y,z)=>z*(5*z*z-3),2],fxz2:[(x,y,z)=>x*(5*z*z-1),2],fyz2:[(x,y,z)=>y*(5*z*z-1),2],fzx2y2:[(x,y,z)=>z*(x*x-y*y),.5],fxx2y2:[(x,y,z)=>x*(x*x-3*y*y),1],fyy2x2:[(x,y,z)=>y*(3*x*x-y*y),1]};
EV.ORB={'1s':[1,0,'s'],'2s':[2,0,'s'],'2px':[2,1,'px'],'2py':[2,1,'py'],'2pz':[2,1,'pz'],'3s':[3,0,'s'],'3pz':[3,1,'pz'],'3dz2':[3,2,'dz2'],'3dxz':[3,2,'dxz'],'3dyz':[3,2,'dyz'],'3dxy':[3,2,'dxy'],'3dx2y2':[3,2,'dx2y2']};
EV.dir=nm=>{const[f,m]=ANG[nm];for(;;){let x=Math.random()*2-1,y=Math.random()*2-1,z=Math.random()*2-1;const q=x*x+y*y+z*z;if(q>1||q<1e-4)continue;const d=Math.sqrt(q);x/=d;y/=d;z/=d;const v=f(x,y,z)/m;if(Math.random()<v*v)return[x,y,z,f(x,y,z)>=0?1:-1]}};
EV.dot=(()=>{let t;return()=>{if(t)return t;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.35,'#fffc');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return t=new T.CanvasTexture(c)}})();
EV.cloud=(pts,size,scale,cA,cB)=>{const P=new Float32Array(pts.length*3),C=new Float32Array(pts.length*3),a=new T.Color(cA),b=new T.Color(cB||cA);
 pts.forEach((p,i)=>{P.set([p[0]*scale,p[1]*scale,p[2]*scale],i*3);const c=p[3]<0?b:a;C.set([c.r,c.g,c.b],i*3)});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('color',new T.BufferAttribute(C,3));
 return new T.Points(g,new T.PointsMaterial({size,map:EV.dot(),vertexColors:true,transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending,sizeAttenuation:true}))};
EV.orbitalCloud=(key,N=22000,scale=1)=>{const[n,l,nm]=EV.ORB[key],rad=EV.radial(n,l,1,N),pts=rad.map(([r,s])=>{const d=EV.dir(nm),sg=d[3]*s;return[d[0]*r,d[1]*r,d[2]*r,sg]});return EV.cloud(pts,.16*scale*Math.max(1,n*.8),scale,'#4da3ff','#ff8a4d')};
/* labels */
EV.label=(txt,o={})=>{const c=document.createElement('canvas'),x=c.getContext('2d'),fs=o.fs||44;x.font='600 '+fs+'px Vazirmatn,Tahoma,sans-serif';const w=Math.ceil(x.measureText(txt).width)+16;c.width=w;c.height=fs+16;x.font='600 '+fs+'px Vazirmatn,Tahoma,sans-serif';x.fillStyle=o.color||'#e8ecff';x.textBaseline='middle';x.fillText(txt,8,c.height/2+2);
 const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),transparent:true,depthTest:false}));const h=o.h||.8;s.scale.set(h*c.width/c.height,h,1);s.renderOrder=9;return s};
/* stage */
EV.stage=(box,o={})=>{const r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));box.appendChild(r.domElement);r.domElement.style.cssText='width:100%;height:100%;display:block;touch-action:none';
 const sc=new T.Scene();sc.background=new T.Color(0x060814);const cam=new T.PerspectiveCamera(45,1,.05,3000);cam.position.set(...(o.cam||[0,5,16]));
 const ctl=new T.OrbitControls(cam,r.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;ctl.autoRotate=o.auto!==false;ctl.autoRotateSpeed=1.2;
 sc.add(new T.AmbientLight(0xffffff,.6));const d=new T.DirectionalLight(0xffffff,1);d.position.set(6,10,8);sc.add(d);const p=new T.PointLight(0x8fa6ff,.7);p.position.set(-9,-5,-7);sc.add(p);
 const S={sc,cam,ctl,r,ticks:[],world:null};
 S.reset=()=>{if(S.world){sc.remove(S.world);S.world.traverse(m=>{m.geometry&&m.geometry.dispose();const ms=[].concat(m.material||[]);ms.forEach(x=>{x.map&&x.map.dispose();x.dispose()})})}S.world=new T.Group();sc.add(S.world);S.ticks.length=0;return S.world};
 S.view=(d,y=.3,ty=0)=>{cam.position.set(0,ty+d*y,d);ctl.target.set(0,ty,0);ctl.update()};
 const rs=()=>{const w=box.clientWidth||300,h=box.clientHeight||300;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(rs).observe(box);rs();
 const ck=new T.Clock();r.setAnimationLoop(()=>{const dt=Math.min(ck.getDelta(),.05),t=ck.elapsedTime;S.ticks.forEach(f=>f(t,dt));ctl.update();r.render(sc,cam)});S.reset();return S};
/* atoms: five historical models */
EV.atom=function(Z,model,opt){const e=EL[Z-1],A=EV.MASSNUM[Z]||Math.max(Z,Math.round(e.m)),g=new T.Group(),sh=EV.shells(e.e),col=new T.Color(EV.CATC[e.c]),an=[];
 const em=new T.MeshStandardMaterial({color:0x7defff,emissive:0x2ab8d8,emissiveIntensity:.9,roughness:.3}),eg=new T.SphereGeometry(.14,16,12);
 const nuc=(k,top)=>{/* Z پروتون (قرمز) و A−Z نوترون (خاکستری)، کاملاً درهم و بدون هم‌پوشانی تقریبی؛ گوی‌ها با چگالی یکنواخت پخش می‌شوند */
  const rho=.17*k,R=A>1?rho*Math.max(1,1.2*Math.cbrt(A)-.3):0,m=new T.InstancedMesh(new T.SphereGeometry(rho,14,10),new T.MeshStandardMaterial({roughness:.4}),A),o=new T.Object3D(),c=new T.Color();
  let sd=Z*131+A*7+1;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};
  const lab=Array.from({length:A},(_,i)=>i<Z?1:0);for(let i=A-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[lab[i],lab[j]]=[lab[j],lab[i]]}
  for(let i=0;i<A;i++){const u=(i+.5)/A,cz=1-2*u,phi=i*Math.PI*(3-Math.sqrt(5)),rr=(A>1?R*Math.cbrt(u):0),xy=Math.sqrt(Math.max(0,1-cz*cz));o.position.set(rr*xy*Math.cos(phi),rr*cz,rr*xy*Math.sin(phi));o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(lab[i]?0xff4d6d:0x9aa8c8))}
  if(top){m.material.transparent=true;m.material.depthTest=false;m.renderOrder=20}m.instanceColor.needsUpdate=true;g.add(m);return m};
 const orbiter=(r,tilt,az,ph,w)=>{const m=new T.Mesh(eg,em),pv=new T.Group();pv.rotation.set(tilt,az,0);pv.add(m);g.add(pv);an.push(t=>{const a=ph+t*w;m.position.set(r*Math.cos(a),0,r*Math.sin(a))});return m};
 const ring=(r,tilt,az,c,op=.35)=>{const m=new T.Mesh(new T.TorusGeometry(r,.015,8,120),new T.MeshBasicMaterial({color:c,transparent:true,opacity:op}));m.rotation.set(Math.PI/2+tilt,az,0);g.add(m)};
 if(model==='dalton'){const R=1.2+.45*Math.cbrt(Z);g.add(new T.Mesh(new T.SphereGeometry(R,64,48),new T.MeshStandardMaterial({color:col,roughness:.35,metalness:.15})));g.userData.R=R}
 else if(model==='thomson'){const R=1.6+.5*Math.cbrt(Z);g.add(new T.Mesh(new T.SphereGeometry(R,48,36),new T.MeshStandardMaterial({color:0xff6a8a,transparent:true,opacity:.28,depthWrite:false,roughness:.5})));
  let sd=Z*7919+13;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296};const P=[];for(let i=0;i<Z;i++){let v;do{v=new T.Vector3(rnd()*2-1,rnd()*2-1,rnd()*2-1)}while(v.lengthSq()>1);P.push(v.multiplyScalar(R*.82))}
  for(let k=0;k<30;k++)for(let i=0;i<Z;i++)for(let j=i+1;j<Z;j++){const d=P[i].clone().sub(P[j]),L=d.length()+.01,f=.08/(L*L);d.multiplyScalar(f/L);P[i].add(d);P[j].sub(d);[P[i],P[j]].forEach(v=>{if(v.length()>R*.82)v.setLength(R*.82)})}
  P.forEach((p,i)=>{const m=new T.Mesh(eg,em);m.position.copy(p);g.add(m);an.push(t=>m.position.set(p.x+Math.sin(t*2+i)*.06,p.y+Math.cos(t*2.3+i)*.06,p.z+Math.sin(t*1.7+i*2)*.06))});g.userData.R=R}
 else if(model==='rutherford'){
  /* Rutherford's historical picture has no quantized shells. For a clear
     classroom illustration only, electrons are placed ON visible classical
     tracks in several tilted planes. The tracks are not stable quantum orbits. */
  /* 1911: فقط «ناحیهٔ مرکزی کوچک با بار مثبت زیاد»؛ پروتون و نوترون هنوز شناخته نشده بودند (نوترون ۱۹۳۲). پس یک گوی بدون ساختار نشان می‌دهیم. */
  {const Rn=.14*Math.cbrt(A),fm=1.2*Math.cbrt(A);/* R ≈ r₀·A^(1/3) با r₀≈1.2 fm: هسته با افزایش Z (و A) بزرگ می‌شود */
   const c=new T.Mesh(new T.SphereGeometry(Rn,40,28),new T.MeshStandardMaterial({color:0xff4d6d,emissive:0x7a1230,emissiveIntensity:.9,roughness:.35}));g.add(c);
   const h=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xff5577,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.55}));h.scale.set(Rn*7,Rn*7,1);g.add(h);
   const lb=EV.label('هستهٔ بدون ساختار (۱۹۱۱) · R≈'+fm.toFixed(1)+' fm',{h:.5,fs:34,color:'#ffd0da'});lb.position.set(0,-(Rn+.9),0);g.add(lb)}
  const tracks=Math.max(1,Math.min(6,Z)), trackR=Array.from({length:tracks},(_,i)=>2.45+i*.34);
  const tilts=[0,.58,1.12,.34,-.72,1.42], az=[0,.85,1.7,2.55,3.35,4.2];
  const counts=Array(tracks).fill(0);
  for(let i=0;i<Z;i++)counts[i%tracks]++;
  for(let k=0;k<tracks;k++){
    const r=trackR[k],plane=new T.Group();
    plane.rotation.set(tilts[k],az[k],0);g.add(plane);
    const path=new T.Mesh(new T.TorusGeometry(r,.018,8,160),
      new T.MeshBasicMaterial({color:0x6fdfff,transparent:true,opacity:.38}));
    path.rotation.x=Math.PI/2;plane.add(path);
    for(let j=0;j<counts[k];j++){
      const m=new T.Mesh(eg,em),phase=(j/Math.max(1,counts[k]))*Math.PI*2;
      plane.add(m);
      an.push(t=>{const a=phase+t*(.75+.08*k);m.position.set(r*Math.cos(a),0,r*Math.sin(a))});
    }
  }
  const lb=EV.label('مدارهای کلاسیکیِ شماتیک؛ نه ترازهای کوانتیده',{h:.52,fs:30,color:'#9deaff'});
  lb.position.set(0,trackR[tracks-1]+1.0,0);g.add(lb);
  const countLabel=EV.label('الکترون‌ها: '+Z,{h:.55,fs:34,color:'#ffffff'});
  countLabel.position.set(0,-trackR[tracks-1]-.7,0);g.add(countLabel);
  g.userData.R=trackR[tracks-1]+2.0
 }
 else if(model==='bohr'){
  /* مدل بور: دقیقاً یک الکترون؛ r_n = n²a₀/Z (با Z واقعاً کوچک می‌شود)، E_n = −13.6·Z²/n² eV، سرعت زاویه‌ای ∝ Z²/n³.
     مقیاس: a₀ = U۰ واحد صحنه. مدارهای مرجع هیدروژن (Z=1) کم‌رنگ و خط‌چین می‌مانند تا کوچک‌شدن مدارها دیده شود. */
  const U0=1.25,nMax=4,sel=Math.max(1,Math.min(nMax,(opt&&opt.n)||1)),Zi=Math.max(1,Z),Rv=U0*nMax*nMax*1.05/Math.pow(Zi,.85);
  const nu=new T.Mesh(new T.SphereGeometry(.09,20,14),new T.MeshStandardMaterial({color:0xff4d6d,emissive:0x771133}));g.add(nu);
  const nh=new T.Sprite(new T.SpriteMaterial({map:EV.dot(),color:0xff5577,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.7}));nh.scale.set(.9,.9,1);g.add(nh);
  const dashed=(r,col,op)=>{const pts=[];for(let i=0;i<=160;i++){const a=i/160*6.2832;pts.push(new T.Vector3(r*Math.cos(a),0,r*Math.sin(a)))}const ln=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineDashedMaterial({color:col,dashSize:.35,gapSize:.25,transparent:true,opacity:op}));ln.computeLineDistances();g.add(ln)};
  for(let n=1;n<=nMax;n++){const r=U0*n*n/Zi;
   if(Zi>1)dashed(U0*n*n,0x5b6b8c,.45);               /* مرجع H */
   ring(r,0,0,n===sel?0x8eeaff:0x3d5f8a,n===sel?.95:.55);
   const En=13.606*Zi*Zi/(n*n),lb=EV.label('n='+n+' · r='+(52.918*n*n/Zi).toFixed(Zi>3?1:1)+' pm · E='+(-En).toFixed(En<100?2:1)+' eV',{h:Rv*.075,fs:32,color:n===sel?'#d8f6ff':'#7fb3d9'});
   lb.position.set(-Rv*.62,0,(n-2.5)*Rv*.17);g.add(lb)}
  if(Zi>1){const lr=EV.label('خط‌چین‌ها: مدارهای هیدروژن (Z=1)',{h:Rv*.06,fs:30,color:'#8aa0c8'});lr.position.set(0,0,Rv*.62);g.add(lr)}
  const rs=U0*sel*sel/Zi,el=new T.Mesh(new T.SphereGeometry(.12,20,16),em);g.add(el);
  an.push(t=>{const a=t*1.8*Zi*Zi/Math.pow(sel,3);el.position.set(rs*Math.cos(a),0,rs*Math.sin(a))});
  const names=['H','He⁺','Li²⁺','Be³⁺','B⁴⁺','C⁵⁺','N⁶⁺','O⁷⁺','F⁸⁺','Ne⁹⁺'],tl=EV.label('مدل بور · '+(names[Zi-1]||('Z='+Zi))+' · یک الکترون',{h:Rv*.09,fs:34,color:'#ffffff'});tl.position.set(0,0,-Rv*.55);g.add(tl);
  g.userData.R=Rv}
 else{nuc(1.0,true);const oc=EV._occ=EV.occ(e.e);EV._Z=Z;const per=Math.max(50,Math.min(2400,Math.round(12000/Z))),pts=[];let out=1;
  const info=oc.map(o=>{const z=EV.slater(oc,o);out=Math.max(out,(3*o.n*o.n-o.l*(o.l+1))/(2*z));return[o,z]});const sc=3.4/out;
  info.forEach(([o,z])=>{const angular=o.l===0?['s']:o.l===1?['px','py','pz']:o.l===2?['dxy','dxz','dyz','dz2','dx2y2']:o.l===3?['fxyz','fz3','fxz2','fyz2','fzx2y2','fxx2y2','fyy2x2']:['s'];EV.radial(o.n,o.l,z,o.k*per).forEach(([r,radialSign],j)=>{const d=EV.dir(angular[j%angular.length]);pts.push([d[0]*r,d[1]*r,d[2]*r,d[3]*radialSign,o.n])})});
  const P=EV.cloud(pts,.1,sc,'#4da3ff','#ff9a55');g.add(P);g.userData.R=4.4}
 if(model!=='dalton'&&model!=='thomson'&&model!=='quantum'){}
 return{group:g,tick:t=>an.forEach(f=>f(t)),R:g.userData.R||5,A,N:A-Z}};
})();
