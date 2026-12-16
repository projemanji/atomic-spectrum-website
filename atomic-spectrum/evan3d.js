/* EVAN 3D + physics helpers (three.js r147 classic build). */
(function(){
const T=THREE,EL=window.EVAN_ELEMENTS,LN=window.EVAN_LINES,EV=window.EV={EL,LN,T};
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
 (lines||[]).forEach(([n,i])=>{const px=X(n),a=.35+.65*i/10;x.globalAlpha=a;x.strokeStyle=EV.hex(n);x.lineWidth=2.4;x.shadowColor=EV.hex(n);x.shadowBlur=10;x.beginPath();x.moveTo(px,0);x.lineTo(px,h-22);x.stroke()});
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
const ANG={s:[(x,y,z)=>1,1],px:[(x)=>x,1],py:[(x,y)=>y,1],pz:[(x,y,z)=>z,1],dz2:[(x,y,z)=>3*z*z-1,2],dxz:[(x,y,z)=>x*z,.5],dyz:[(x,y,z)=>y*z,.5],dxy:[(x,y,z)=>x*y,.5],dx2y2:[(x,y,z)=>x*x-y*y,1]};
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
EV.atom=(Z,model)=>{const e=EL[Z-1],A=Math.max(Z,Math.round(e.m)),g=new T.Group(),sh=EV.shells(e.e),col=new T.Color(EV.CATC[e.c]),an=[];
 const Rn=.3+.17*Math.cbrt(A),em=new T.MeshStandardMaterial({color:0x7defff,emissive:0x2ab8d8,emissiveIntensity:.9,roughness:.3}),eg=new T.SphereGeometry(.14,16,12);
 const nuc=k=>{const R=Math.max(0,Rn*k-.17*k),m=new T.InstancedMesh(new T.SphereGeometry(.17*k,12,10),new T.MeshStandardMaterial({roughness:.4}),A),o=new T.Object3D(),c=new T.Color();
  for(let i=0;i<A;i++){let v;do{v=new T.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1)}while(v.lengthSq()>1);o.position.copy(v).multiplyScalar(A>1?R:0);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(i<Z?0xff4d6d:0x9aa8c8))}m.instanceColor.needsUpdate=true;g.add(m);return m};
 const orbiter=(r,tilt,az,ph,w)=>{const m=new T.Mesh(eg,em),pv=new T.Group();pv.rotation.set(tilt,az,0);pv.add(m);g.add(pv);an.push(t=>{const a=ph+t*w;m.position.set(r*Math.cos(a),0,r*Math.sin(a))});return m};
 const ring=(r,tilt,az,c,op=.35)=>{const m=new T.Mesh(new T.TorusGeometry(r,.015,8,120),new T.MeshBasicMaterial({color:c,transparent:true,opacity:op}));m.rotation.set(Math.PI/2+tilt,az,0);g.add(m)};
 if(model==='dalton'){const R=1.2+.45*Math.cbrt(Z);g.add(new T.Mesh(new T.SphereGeometry(R,64,48),new T.MeshStandardMaterial({color:col,roughness:.35,metalness:.15})));g.userData.R=R}
 else if(model==='thomson'){const R=1.6+.5*Math.cbrt(Z);g.add(new T.Mesh(new T.SphereGeometry(R,48,36),new T.MeshStandardMaterial({color:0xff6a8a,transparent:true,opacity:.28,depthWrite:false,roughness:.5})));
  const P=[];for(let i=0;i<Z;i++){let v;do{v=new T.Vector3(Math.random()*2-1,Math.random()*2-1,Math.random()*2-1)}while(v.lengthSq()>1);P.push(v.multiplyScalar(R*.82))}
  for(let k=0;k<30;k++)for(let i=0;i<Z;i++)for(let j=i+1;j<Z;j++){const d=P[i].clone().sub(P[j]),L=d.length()+.01,f=.08/(L*L);d.multiplyScalar(f/L);P[i].add(d);P[j].sub(d);[P[i],P[j]].forEach(v=>{if(v.length()>R*.82)v.setLength(R*.82)})}
  P.forEach((p,i)=>{const m=new T.Mesh(eg,em);m.position.copy(p);g.add(m);an.push(t=>m.position.set(p.x+Math.sin(t*2+i)*.06,p.y+Math.cos(t*2.3+i)*.06,p.z+Math.sin(t*1.7+i*2)*.06))});g.userData.R=R}
 else if(model==='rutherford'){nuc(.8);const R=3+Math.cbrt(Z)*1.6;for(let i=0;i<Z;i++){const r=1.5+Math.random()*R;orbiter(r,Math.random()*Math.PI,Math.random()*Math.PI*2,Math.random()*6.28,(.9+Math.random()*.6)/Math.sqrt(r)*2.2*(Math.random()<.5?1:-1));if(i<24)ring(r,0,0,0x6fdfff,.12)}g.userData.R=R+1.5}
 else if(model==='bohr'){nuc(1);let r=Rn+1.1;sh.forEach((k,i)=>{r+=i?1.15:0;const tl=(i%2?1:-1)*i*.28,az=i*.7;ring(r,tl,az,0x8eeaff,.5);for(let j=0;j<k;j++)orbiter(r,tl,az,j/k*6.283,1.6/Math.pow(i+1,1.5));const lb=EV.label('n='+(i+1)+'  ·  '+k+'e⁻',{h:.5,fs:36,color:'#9deaff'});lb.position.set(r*.72,.25+i*.02,r*.72);g.add(lb)});g.userData.R=r}
 else{nuc(.55);const oc=EV._occ=EV.occ(e.e);EV._Z=Z;const per=Math.max(50,Math.min(2400,Math.round(12000/Z))),pts=[];let out=1;
  const info=oc.map(o=>{const z=EV.slater(oc,o);out=Math.max(out,(3*o.n*o.n-o.l*(o.l+1))/(2*z));return[o,z]});const sc=3.4/out;
  info.forEach(([o,z])=>EV.radial(o.n,o.l,z,o.k*per).forEach(([r,s])=>{const d=EV.dir('s');pts.push([d[0]*r,d[1]*r,d[2]*r,1,o.n])}));
  const P=EV.cloud(pts,.1,sc,'#6aa8ff');const cs=P.geometry.attributes.color,cA=new T.Color('#4da3ff'),cB=new T.Color('#c58bff');pts.forEach((p,i)=>{const c=cA.clone().lerp(cB,Math.min(1,(p[4]-1)/6));cs.setXYZ(i,c.r,c.g,c.b)});g.add(P);g.userData.R=4.4}
 if(model!=='dalton'&&model!=='thomson'&&model!=='quantum'){}
 return{group:g,tick:t=>an.forEach(f=>f(t)),R:g.userData.R||5,A,N:A-Z}};
})();
