/* EVAN Aerospace v3 — شبیه‌ساز: صحنهٔ سکوی پرتاب / مدار، دودهٔ موتور، جداشدن مراحل */
(function(){
const lr_=(a,b,t)=>a+(b-a)*t;const M=window.MAQ,T=M.T,PI=M.PI,TAU=M.TAU,rr=M.rr,cl=M.clamp;

/* ---------- آسمان ---------- */
function skyDome(S,sunDir){const u={top:{value:new T.Color(0x214c9a)},mid:{value:new T.Color(0x6f9ad8)},hor:{value:new T.Color(0xf0dcc0)},k:{value:0},sun:{value:sunDir.clone().normalize()}};
 const m=new T.Mesh(new T.SphereGeometry(4000,48,24),new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,fog:false,
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top,mid,hor,sun;uniform float k;varying vec3 vD;void main(){vec3 d=normalize(vD);float h=max(d.y,0.);vec3 c=mix(hor,mid,pow(h,.45));c=mix(c,top,smoothstep(.2,.95,h));if(d.y<0.)c=hor*.82;c=mix(c,vec3(.004,.007,.02),k);float s=max(dot(d,sun),0.);c+=vec3(1.,.82,.55)*(pow(s,900.)*6.+pow(s,14.)*.28)*(1.-k);gl_FragColor=vec4(c,1.);}'}));
 m.renderOrder=-10;m.frustumCulled=false;S.sc.add(m);return{mesh:m,u}}

/* ---------- سکوی پرتاب ---------- */
function buildPad(S,m,id){const g=new T.Group(),big=m.height>25,H=m.height;
 const gt=M.groundTex(),gtx=M.mkT(gt,60,60,true,'gnd60');const gnd=new T.Mesh(new T.CircleGeometry(3800,64),new T.MeshStandardMaterial({map:gtx,color:0xb8b8a8,roughness:1,metalness:0,envMapIntensity:.25}));gnd.rotation.x=-PI/2;gnd.receiveShadow=true;gnd.position.y=-.06;g.add(gnd);
 const ct=M.concreteTex(),pm=new T.MeshStandardMaterial({map:M.mkT(ct,6,6,true,'conc6'),roughness:.9,metalness:.05,envMapIntensity:.3});
 const pad=new T.Mesh(new T.CylinderGeometry(big?16:9,big?17:10,1,72),pm);pad.position.y=-.5;pad.receiveShadow=true;pad.castShadow=true;g.add(pad);
 const trench=new T.Mesh(new T.BoxGeometry(big?7:3.6,.3,big?36:16),new T.MeshStandardMaterial({color:0x14161b,roughness:.95}));trench.position.set(0,.02,0);g.add(trench);
 const apron=new T.Mesh(new T.RingGeometry(big?17:10,big?70:36,64),new T.MeshStandardMaterial({map:M.mkT(ct,20,20,true,'conc20'),roughness:.95,envMapIntensity:.2}));apron.rotation.x=-PI/2;apron.position.y=-.03;apron.receiveShadow=true;g.add(apron);
 const steel=new T.MeshStandardMaterial({color:0x8a2a22,roughness:.6,metalness:.5,envMapIntensity:.6}),gr=new T.MeshStandardMaterial({color:0x6d7380,roughness:.55,metalness:.6,envMapIntensity:.6});
 const add=o=>{o.castShadow=true;g.add(o);return o};
 if(big){ /* برج خدمات (UT) و بازوهای رابط */
  const TH=H*.66,tw=new T.Group();[[-2.2,-2.2],[2.2,-2.2],[2.2,2.2],[-2.2,2.2]].forEach(([a,b])=>{const p=new T.Mesh(new T.CylinderGeometry(.22,.26,TH,10),steel);p.position.set(a,TH/2,b);tw.add(p)});
  for(let y=0;y<TH;y+=4.5){[[-2.2,-2.2,2.2,-2.2],[2.2,-2.2,2.2,2.2],[2.2,2.2,-2.2,2.2],[-2.2,2.2,-2.2,-2.2]].forEach(([a,b,c,d])=>{const l=Math.hypot(c-a,d-b),h=new T.Mesh(new T.BoxGeometry(l,.18,.18),steel);h.position.set((a+c)/2,y,(b+d)/2);h.rotation.y=Math.atan2(-(d-b),c-a);tw.add(h)});
   const dg=new T.Mesh(new T.BoxGeometry(.12,Math.hypot(4.4,4.5),.12),steel);dg.position.set(2.2,y+2.25,0);dg.rotation.x=Math.atan2(0,1);dg.rotation.z=Math.atan2(4.4,4.5)*0;tw.add(dg)}
  [8,22,34,46].forEach((y,i)=>{if(y<TH){const arm=new T.Mesh(new T.BoxGeometry(11,.8,1.1),gr);arm.position.set(7.4,y,0);tw.add(arm);tw.userData['arm'+i]=arm}});
  tw.add(new T.Mesh(new T.BoxGeometry(5.6,1.2,5.6),gr)).position.set(0,TH+.6,0);tw.position.set(-13,0,0);tw.traverse(o=>{if(o.isMesh)o.castShadow=true});g.add(tw);
  [[-70,0,60],[70,0,60],[-70,0,-60],[70,0,-60]].forEach(p=>{const ms=new T.Mesh(new T.CylinderGeometry(.35,.5,95,8),gr);ms.position.set(p[0],47,p[2]);ms.castShadow=true;g.add(ms);const lt=new T.Mesh(new T.SphereGeometry(.7,10,8),new T.MeshBasicMaterial({color:0xff3a2a}));lt.position.set(p[0],95,p[2]);g.add(lt)});
  const tank=new T.Mesh(new T.CylinderGeometry(4.5,4.5,10,24),new T.MeshStandardMaterial({color:0xe8ebf0,roughness:.5,metalness:.2}));tank.position.set(90,16,-20);tank.castShadow=true;g.add(tank);
  const leg=new T.Mesh(new T.CylinderGeometry(1,1.4,12,8),gr);leg.position.set(90,6,-20);g.add(leg);
 }else{ /* سکوی کوچک رهگیر */
  const lp=new T.Mesh(new T.BoxGeometry(5,.5,5),gr);lp.position.y=.25;g.add(lp);[[-2,-2],[2,-2],[2,2],[-2,2]].forEach(([a,b])=>{const p=new T.Mesh(new T.CylinderGeometry(.08,.08,2.4,8),steel);p.position.set(a,1.4,b);g.add(p)})}
 S.sc.add(g);return{g,gnd}}

/* ---------- زمین، ماه و جو برای صحنهٔ مدار ---------- */
function buildOrbit(S,sun){const g=new T.Group(),RE=3000;
 const tex=new T.CanvasTexture(M.cv(2,2));tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
 const earth=new T.Mesh(new T.SphereGeometry(RE,128,64),new T.MeshStandardMaterial({map:tex,roughness:.95,metalness:0,envMapIntensity:.15}));earth.position.y=-RE-120;g.add(earth);
 setTimeout(()=>{try{tex.image=M.earthCanvas(1024,512);tex.needsUpdate=true}catch(e){}},60);
 const atm=new T.Mesh(new T.SphereGeometry(RE*1.022,96,48),new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.BackSide,uniforms:{sun:{value:sun.clone().normalize()}},
  vertexShader:'varying vec3 vN;varying vec3 vW;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform vec3 sun;varying vec3 vN;varying vec3 vW;void main(){vec3 V=normalize(cameraPosition-vW);float f=pow(1.-abs(dot(-vN,V)),2.6);float d=clamp(dot(normalize(vW-vec3(0.,-3120.,0.)),sun)*.9+.3,0.,1.);gl_FragColor=vec4(vec3(.32,.55,1.)*f*d*1.6,f*d);}'}));atm.position.copy(earth.position);g.add(atm);
 const mt=(()=>{const W=256,c=M.cv(W,W/2),x=c.getContext('2d'),im=x.createImageData(W,W/2);for(let j=0;j<W/2;j++){const la=(.5-(j+.5)/(W/2))*PI,cl_=Math.cos(la);for(let i=0;i<W;i++){const lo=(i+.5)/W*TAU,X=cl_*Math.cos(lo),Z=cl_*Math.sin(lo),n=M.fbm(X*2.4,Math.sin(la)*2.4,Z*2.4,5),d=M.fbm(X*14,Math.sin(la)*14,Z*14,3);let v=cl(.55+(n-.5)*1.3+(d-.5)*.5,.14,.95);if(M.fbm(X*1.3+7,Math.sin(la)*1.3,Z*1.3,3)<.45)v*=.55;const k=(j*W+i)*4;im.data[k]=v*218;im.data[k+1]=v*214;im.data[k+2]=v*206;im.data[k+3]=255}}x.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const moon=new T.Mesh(new T.SphereGeometry(420,48,24),new T.MeshStandardMaterial({map:mt,roughness:1,metalness:0,envMapIntensity:0}));moon.position.set(-2600,900,-3200);g.add(moon);
 S.sc.add(g);return{g,earth,moon}}

/* ---------- ذرات دود ---------- */
function puffTex(){return M.memo('puff',()=>{const W=128,c=M.cv(W,W),x=c.getContext('2d'),im=x.createImageData(W,W);for(let j=0;j<W;j++)for(let i=0;i<W;i++){const u=(i/W-.5)*2,v=(j/W-.5)*2,r=Math.hypot(u,v),n=M.fbm(i*.06,j*.06,3.3,4),a=Math.max(0,1-r)*Math.min(1,.45+n*1.3);const k=(j*W+i)*4;im.data[k]=im.data[k+1]=im.data[k+2]=255;im.data[k+3]=Math.pow(a,1.2)*255}x.putImageData(im,0,0);return c})}
function smokeSystem(S,N){const t=new T.CanvasTexture(puffTex());t.encoding=T.sRGBEncoding;const pool=[];for(let i=0;i<N;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:t,color:0xd8d4cc,transparent:true,opacity:0,depthWrite:false}));sp.visible=false;S.sc.add(sp);pool.push({sp,age:99,life:1,v:new T.Vector3(),g:1,rot:0})}
 let idx=0;return{emit(pos,vel,size,life,col){const q=pool[idx++%N];q.age=0;q.life=life;q.sp.position.copy(pos);q.v.copy(vel);q.size=size;q.sp.material.color.setHex(col||0xd8d4cc);q.sp.material.rotation=rr(0,TAU);q.sp.scale.setScalar(size);q.sp.visible=true},
  update(dt){pool.forEach(q=>{if(!q.sp.visible)return;q.age+=dt;const u=q.age/q.life;if(u>=1){q.sp.visible=false;return}q.sp.position.addScaledVector(q.v,dt);q.v.multiplyScalar(1-dt*.4);q.sp.scale.setScalar(q.size*(1+u*2.6));q.sp.material.opacity=.62*(1-u)*Math.min(1,u*12)})}}}

/* ---------- موتور (شیدر) ---------- */
function plumeMat(col){return new T.ShaderMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,uniforms:{t:{value:0},k:{value:1},c1:{value:new T.Color(col||0xffa04a)}},
 vertexShader:'varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform float t,k;uniform vec3 c1;varying vec2 vUv;varying vec3 vN;varying vec3 vV;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}'+
 'void main(){float d=1.-vUv.y;float fl=n(vec2(vUv.x*8.,d*6.-t*11.)),f2=n(vec2(vUv.x*18.+3.,d*14.-t*19.));float rim=pow(abs(dot(vN,vV)),.7);float core=pow(1.-d,1.5);float a=core*(.5+.7*fl)*rim*(.75+.5*f2);'+
 'vec3 col=mix(vec3(1.,.97,.86),c1,smoothstep(0.,.55,d));col=mix(col,vec3(.8,.22,.05),smoothstep(.5,1.,d));float dia=.5+.5*sin(d*46.-t*4.);col*=1.+.6*dia*(1.-d)*(1.-d);gl_FragColor=vec4(col*a*k*.95,a*k*.9);}'})}
function makePlume(r,L,col){const g=new T.Group(),mk=(rr_,LL,c)=>{const geo=new T.CylinderGeometry(rr_*.5,rr_*1.15,LL,28,1,true);geo.translate(0,-LL/2,0);const m=plumeMat(c);return{mesh:new T.Mesh(geo,m),mat:m}};
 const a=mk(r,L,col),b=mk(r*.55,L*.62,0xffe8b8);g.add(a.mesh,b.mesh);const li=new T.PointLight(col||0xffa24d,0,r*60,1.6);li.position.y=-r;g.add(li);
 g.userData={mats:[a.mat,b.mat],light:li,L,r};g.visible=false;return g}


/* ---------- پرتابگر SLS زیر اوریون (فقط در شبیه‌ساز) ---------- */
function addLauncher(m){if(m.id!=='orion'||m.sls)return;m.sls=true;const G=M.geo,noz=(rt,re,L,y0)=>new T.Mesh(G.lathe(G.bell(rt,re,L,y0,18,.6),48),M.skin('nozzle',1,1)),
 W=M.skin('white',4,6,{key:'sl',o:{base:'#eceff3',streaks:6}}),OR=M.skin('tankOrange',6,13,{key:'slc'}),dk=M.M(0x15171c,{roughness:.9,metalness:.2});
 const ic=new T.Group();ic.add(new T.Mesh(G.lathe([[2.5,-15],[2.5,-2.05]],64),M.skin('white',4,2,{key:'ic',o:{base:'#f1efe9',streaks:4}})));ic.add(new T.Mesh(G.lathe([[2.5,-15],[2.95,-15.6],[4.2,-17.6]],64),W));ic.add(noz(.3,1.1,2,-15));m.R.add(ic);
 const core=new T.Group();core.add(new T.Mesh(G.lathe([[4.2,-17.6],[4.2,-82.5]],96),OR));core.add(new T.Mesh(G.lathe([[4.22,-80],[4.22,-82.5]],96),dk));
 [-30,-44,-58,-72].forEach(y=>core.add(G.ring(4.22,y,.09,M.M(0xa04c24,{roughness:.6}),96)));
 [[1.3,1.3],[-1.3,1.3],[1.3,-1.3],[-1.3,-1.3]].forEach(p=>{const n=noz(.28,1.15,3,-79);n.position.set(p[0],0,p[1]);core.add(n)});
 const srbs=new T.Group(),plumes=[],sg=[];[-1,1].forEach(sx=>{const g=new T.Group(),pr=[[1.85,-82],[1.85,-28]].concat(G.ogive(1.85,-28,6,16).slice(1));g.add(new T.Mesh(G.lathe(pr,64),W));[-70,-55,-42].forEach(y=>g.add(G.ring(1.86,y,.05,M.M(0xb9bfca),64)));g.add(noz(.5,1.5,3,-79));
  g.add(new T.Mesh(G.lathe([[1.95,-82],[1.95,-76],[1.85,-75]],64),M.M(0xe1e4ea)));g.position.x=sx*6.1;const pl=makePlume(1.9,15,0xffc070);pl.position.set(0,-81.6,0);g.add(pl);plumes.push(pl);sg.push(g);srbs.add(g);
  [-70,-40].forEach(y=>{const b=new T.Mesh(new T.BoxGeometry(2.4,.5,.5),M.M(0x9aa1ae,{metalness:.8}));b.position.set(-sx*3.1,y,0);g.add(b)})});
 m.R.add(core,srbs);[core,srbs,ic].forEach(o=>o.traverse(x=>{if(x.isMesh){x.castShadow=true;x.receiveShadow=true}}));
 m.P.push({id:'sls_core',name:'مرحلهٔ مرکزی',obj:core,kind:'shell',sep:true,explode:[0,0,0],at:new T.Vector3(),color:'#c4693a',mats:[]},{id:'sls_srb',name:'بوسترها',obj:srbs,splits:sg,plumes,kind:'shell',sep:true,explode:[0,0,0],at:new T.Vector3(),color:'#eceff3',mats:[]});
 m.launchY=82.5;m.R.position.y=82.5;m.height=110;m.accel=1;m.plumeY=-82.5;m.cam=[95,30,190];m.tgt=[0,48,0]}
M.addLauncher=addLauncher;
/* ---------- هدف ورودی و انفجار (نمایش تعاملی رهگیری) ---------- */
function buildTarget(){const g=new T.Group(),b=new T.Mesh(new T.LatheGeometry([[.001,-3],[.7,-2.8],[.7,.6],[.45,2],[.15,3.4],[.001,3.8]].map(p=>new T.Vector2(p[0],p[1])),32),M.M(0x2a2c33,{metalness:.7,roughness:.45}));g.add(b);
 const pl=makePlume(.9,16,0xff6a28);pl.position.y=-3;pl.visible=true;g.add(pl);g.userData.plume=pl;return g}

/* ---------- شبیه‌ساز ---------- */
function simulate(S,m,id,$){const c=M.CATALOG[id],orbit=c.scene==='space',sun=new T.Vector3(.5,.55,.45);
 const big=m.height>25,TELE={atlas5:[190,7.6],pac3:[18,1.0],thaad:[110,2.8],orion:[400,7.66],sputnik:[580,7.56]}[id]||[100,3];
 S.sun.position.set(...sun.clone().multiplyScalar(90).toArray());S.sun.color.set(orbit?0xfff6ea:0xffe9c8);S.sun.intensity=orbit?3.1:2.7;
 let sky=null,pad=null,orb=null;
 if(orbit){orb=buildOrbit(S,sun);if(S.stars)S.stars.material.size=2.2}
 else{sky=skyDome(S,sun);pad=buildPad(S,m,id);S.sc.fog=new T.Fog(0xe2d8c6,500,3600);if(S.stars)S.stars.visible=false;S.sun.shadow.camera.left=-60;S.sun.shadow.camera.right=60;S.sun.shadow.camera.top=110;S.sun.shadow.camera.bottom=-30}
 /* موتورها */
 const pr=big?1.6:(id==='thaad'?.8:.6),plume=makePlume(pr,pr*(big?10:11),0xffa04a);m.R.add(plume);
 const srbP=[];if(id==='atlas5'){const sp=m.byId('srb');sp.obj.children.forEach(ch=>{if(ch.isGroup){const pl=makePlume(.75,8,0xffc070);pl.position.set(ch.position.x,.2,ch.position.z);sp.obj.add(pl);srbP.push(pl);sp.plumes=srbP}})}
 const smoke=smokeSystem(S,170);
 const icp=id==='pac3'||id==='thaad',Y=new T.Vector3(0,1,0),ti=m.tmax-10,Pi=id==='pac3'?new T.Vector3(110,240,0):new T.Vector3(160,380,0),T0=Pi.clone().add(new T.Vector3(280,420,60)),tgt=icp?buildTarget():null,fx=[],focus=new T.Vector3();
 if(tgt){S.sc.add(tgt);tgt.position.copy(T0);tgt.quaternion.setFromUnitVectors(Y,Pi.clone().sub(T0).normalize())}
 const sim={t:0,run:false,done:new Set(),sep:[],plumeOn:false,pos:new T.Vector3(),vel:new T.Vector3(),pitch:0,alt:0,burn:0,sdt:0,unfold:{}};
 const evs=m.eventsTL,ul=$('evs');evs.forEach(e=>{const li=document.createElement('li');li.textContent=e[1];ul.append(li)});
 sim.pos.set(0,m.launchY||0,0);m.R.position.copy(sim.pos);const ss=m.byId('sls_srb');if(ss)ss.plumes.forEach(p=>srbP.push(p));
 const lis=ul.children,clock=$('clock'),evNow=$('evNow'),go=$('go');
 const showPlume=(y,s,col)=>{plume.position.y=y;plume.scale.set(s,s,s);plume.visible=true;if(col!==undefined)plume.userData.mats.forEach(x=>x.uniforms.c1.value.setHex(col));sim.plumeS=s};
 const A=a=>(a||'').split(':');
 function sepPart(p,impulse){const dirs=p.splits?p.splits:[p.obj];dirs.forEach((o,i)=>{const w=new T.Vector3(),q=new T.Quaternion();o.getWorldPosition(w);S.sc.attach(o);const out=p.splits?new T.Vector3(i?-1:1,.1,0).applyQuaternion(m.R.quaternion):(p.radial?new T.Vector3(1,-.15,.3):new T.Vector3(rr(-1,1),p.sep?.35:-.2,rr(-1,1))),v=sim.vel.clone().add(out.normalize().multiplyScalar(impulse*(p.splits?1.4:1)));sim.sep.push({o,v,w:new T.Vector3(rr(-.5,.5),rr(-.3,.3),rr(-.5,.5)),life:0});});p.sepped=true;if(p.plumes)p.plumes.forEach(x=>x.visible=false)}

 function hit(){m.R.visible=false;tgt.visible=false;tgt.userData.plume.visible=false;plume.visible=false;sim.run=sim.run;
  const fl=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(puffTex()),color:0xffb060,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:1}));fl.position.copy(Pi);fl.scale.setScalar(10);S.sc.add(fl);fx.push({o:fl,age:0,life:1.4,k:'flash'});
  const li=new T.PointLight(0xffa860,6000,500,1.6);li.position.copy(Pi);S.sc.add(li);fx.push({o:li,age:0,life:1.6,k:'light'});
  for(let i=0;i<46;i++){const v=new T.Vector3(rr(-1,1),rr(-1,1),rr(-1,1)).normalize().multiplyScalar(rr(4,26));smoke.emit(Pi.clone(),v,rr(5,13),rr(3,6.5),i<18?0xffa040:0x55524d)}
  for(let i=0;i<22;i++){const d=new T.Mesh(new T.BoxGeometry(rr(.3,1.2),rr(.2,.8),rr(.3,1)),M.M(0x3a3d46,{metalness:.7,roughness:.5}));d.position.copy(Pi);S.sc.add(d);fx.push({o:d,age:0,life:7,k:'deb',v:new T.Vector3(rr(-1,1),rr(-.4,1),rr(-1,1)).normalize().multiplyScalar(rr(6,30)),w:new T.Vector3(rr(-4,4),rr(-4,4),rr(-4,4))})}}
 function act(ev){const a=A(ev[2]);const k=a[0];
  if(k==='plume'){sim.plumeOn=true;sim.burn=1;showPlume(m.plumeY,id==='orion'?2.6:(big?1.6:1));if(srbP.length)srbP.forEach(p=>p.visible=true);if(!orbit)for(let i=0;i<22;i++)emitGround(i/22)}
  else if(k==='sep'){a[1].split(',').forEach(pid=>{const p=m.byId(pid);if(!p||p.sepped)return;sepPart(p,big?1.5:.9);if(pid==='core'){showPlume(34.6,.5,0x8ecbff)}if(pid==='srb')srbP.forEach(x=>x.visible=false);if(pid==='sls_core')showPlume(-15.6,.6,0x8ecbff);if(pid==='fairing'){const pl=m.byId('payload');sim.unfold.payload=0}if(pid==='esm'){plume.visible=false}if(pid==='motor'){plume.visible=false}})}
  else if(k==='hit')hit();
  else if(k==='solar'){sim.unfold.solar=0}
  else if(k==='ant'){sim.unfold.ant=0}
  else if(k==='beep'){sim.beep=true}
  else if(k==='centaur'){showPlume(34.6,.5,0x8ecbff)}}
 function emitGround(u){const a=rr(0,TAU),r=rr(2,6),b=big?1:.5;smoke.emit(new T.Vector3(Math.cos(a)*r,.8,Math.sin(a)*r),new T.Vector3(Math.cos(a)*rr(5,16)*b,rr(.6,2.4),Math.sin(a)*rr(5,16)*b),rr(6,12)*b,rr(7,11),0xe0dcd4)}
 /* وضعیت اولیهٔ بال‌ها */
 const setUnfold=(id2,k)=>{const p=m.byId(id2);if(p&&p.unfold)p.unfold(k)};setUnfold('solar',0);setUnfold('ant',0);
 $('exp').oninput=()=>{if(sim.t===0)m.explode(+$('exp').value)};
 go.onclick=()=>{if(sim.run){sim.run=false;go.textContent='▶ ادامه'}else{sim.run=true;$('exp').value=0;m.explode(0);go.textContent='⏸ توقف'}};
 $('reset').onclick=()=>location.reload();
 /* امواج رادیویی اسپوتنیک */
 let waves=[];if(id==='sputnik'){waves=[0,1,2].map(()=>{const w=new T.Mesh(new T.SphereGeometry(1,40,20),new T.MeshBasicMaterial({color:0x83eaff,transparent:true,opacity:0,wireframe:true,depthWrite:false}));w.visible=false;m.world.add(w);return w})}
 const alt0=orbit?TELE[0]:0,lastPos=new T.Vector3();let lastT=0;
 S.ticks.push((t,dt)=>{const sp=+$('spd').value,tm=S.tt=t;
  plume.userData.mats.forEach(x=>x.uniforms.t.value=t);srbP.forEach(p=>p.userData.mats.forEach(x=>x.uniforms.t.value=t+1.3));
  if(sky){sky.mesh.position.copy(S.cam.position);sky.u.k.value=cl((sim.pos.y-400)/1800,0,1);if(S.stars){S.stars.visible=sky.u.k.value>.35;S.stars.material.opacity=.85*cl((sky.u.k.value-.35)*2,0,1)}if(S.sc.fog){S.sc.fog.far=3600-sky.u.k.value*3400}}
  if(sim.run&&sim.t<m.tmax){sim.sdt=dt*sp*(m.tmax/24);sim.t+=sim.sdt;
   evs.forEach((e,i)=>{if(sim.t>=e[0]&&!sim.done.has(i)){sim.done.add(i);act(e);for(let k=0;k<lis.length;k++)lis[k].classList.toggle('on',k===i);evNow.textContent=e[1]}});
   const prev=sim.pos.clone();
   if(icp&&sim.plumeOn&&sim.t<ti){const u0=sim.t/ti,u=Math.pow(u0,1.35),P1=new T.Vector3(0,Pi.y*.7,0),o=1-u,p=new T.Vector3().addScaledVector(P1,2*o*u).addScaledVector(Pi,u*u),tn=P1.clone().multiplyScalar(2*o).addScaledVector(P1.clone().multiplyScalar(-1).add(Pi),2*u).normalize();sim.vel.copy(p.clone().sub(sim.pos).divideScalar(Math.max(sim.sdt,1e-3)));sim.pos.copy(p);m.R.position.copy(p);m.R.quaternion.setFromUnitVectors(Y,tn);tgt.position.copy(T0).lerp(Pi,u0);sim.alt=p.y;sim.vel.clampLength(0,60)}
   else if(!orbit&&!icp&&sim.plumeOn){const a=m.accel?.05:.02,v=a*sim.t,th=cl((sim.pos.y-(m.launchY||0)-110)/2100,0,1)*(id==='atlas5'?1.15:.95);sim.pitch=th;sim.vel.set(Math.sin(th)*v,Math.cos(th)*v,0);sim.pos.addScaledVector(sim.vel,sim.sdt);sim.alt=sim.pos.y;m.R.position.copy(sim.pos);m.R.rotation.z=-th}
   else if(id==='orion'&&sim.burn){sim.vel.set(0,.25*Math.max(0,sim.t-310)*.12,0);sim.pos.addScaledVector(sim.vel,sim.sdt);m.R.position.copy(sim.pos)}
   let d=sim.pos.clone().sub(prev);if(icp){const u0=cl(sim.t/ti,0,1),F=sim.pos.clone().lerp(tgt.position,.5);if(sim.t>=ti)F.copy(Pi);d=F.clone().sub(focus);focus.copy(F);if(sim.t<ti){const off=S.cam.position.clone().sub(S.ctl.target),L=off.length(),want=Math.max(46,sim.pos.distanceTo(tgt.position)*1.25+25);off.setLength(L+(want-L)*Math.min(1,dt*2));S.cam.position.copy(S.ctl.target).add(off)}}
   S.cam.position.add(d);S.ctl.target.add(d);
   if(orbit){if(id==='sputnik'){m.R.rotation.y+=dt*.7}else{m.R.rotation.y+=dt*.12}}
   const mm=Math.floor(sim.t),mn=Math.floor(mm/60),ss=mm%60;clock.textContent=String(mn).padStart(2,'0')+':'+String(ss).padStart(2,'0')}
  /* باز شدن بال‌ها و آنتن‌ها */
  Object.keys(sim.unfold).forEach(k=>{if(sim.unfold[k]<1){sim.unfold[k]=Math.min(1,sim.unfold[k]+dt*.45);setUnfold(k,sim.unfold[k]===1?1:1-Math.pow(1-sim.unfold[k],2))}});
  /* جلوه‌های برخورد */
  fx.forEach(f=>{f.age+=dt;const u=f.age/f.life;if(f.k==='flash'){f.o.scale.setScalar(10+u*70);f.o.material.opacity=Math.max(0,1-u)}else if(f.k==='light'){f.o.intensity=6000*Math.max(0,1-u)}else if(f.k==='deb'){f.o.position.addScaledVector(f.v,dt);f.v.y-=dt*6;f.o.rotation.x+=f.w.x*dt;f.o.rotation.y+=f.w.y*dt}});
  if(tgt&&tgt.visible){const pl=tgt.userData.plume;pl.userData.mats.forEach(x=>x.uniforms.t.value=t);pl.scale.y=1+.1*Math.sin(t*40);if(sim.run&&sim.plumeOn&&Math.random()<.5){const w=new T.Vector3();pl.getWorldPosition(w);smoke.emit(w,new T.Vector3(),2.2,5,0x888078)}}
  /* قطعات جداشده */
  sim.sep.forEach(s=>{if(!sim.run)return;s.life+=dt;s.o.position.addScaledVector(s.v,sim.sdt);s.v.y-=sim.sdt*(orbit?0:.02);s.o.rotation.x+=s.w.x*dt;s.o.rotation.z+=s.w.z*dt;if(s.life>14)s.o.visible=false});
  /* شعلهٔ موتور */
  if(plume.visible){const f=1+.1*Math.sin(t*43)+.06*Math.sin(t*71);plume.scale.y=(sim.plumeS||1)*f;plume.userData.light.intensity=(2.6+.8*Math.sin(t*37))*(sim.plumeS||1)*(big?900:90)*(orbit?.15:1)}
  srbP.forEach(p=>{if(p.visible){p.scale.y=1+.1*Math.sin(t*50+p.position.x)}});
  /* دود */
  if(sim.run&&sim.plumeOn&&!orbit&&plume.visible){const rate=sim.alt<900?(big?34:16):0;sim.sm=(sim.sm||0)+dt*rate;while(sim.sm>1){sim.sm--;const w=new T.Vector3();plume.getWorldPosition(w);w.y-=2;smoke.emit(w,new T.Vector3(rr(-1.5,1.5),rr(-3,0),rr(-1.5,1.5)),(big?5:2.6)*rr(.8,1.4),rr(8,13),0xd9d5cd)}}
  smoke.update(dt);
  /* موج رادیویی */
  if(sim.beep)waves.forEach((w,i)=>{const u=((t*.5+i/3)%1);w.visible=true;w.position.set(0,28,0);w.scale.setScalar(3+u*34);w.material.opacity=.3*(1-u)});
  /* نمایش تلهمتری */
  const p=sim.t/m.tmax,Aa=document.getElementById('alt'),V=document.getElementById('vel');if(Aa){const alt=orbit?(id==='sputnik'?TELE[0]*(1+.2*Math.sin(sim.t*.06)):TELE[0]):TELE[0]*Math.pow(p,1.8),vel=orbit?TELE[1]:TELE[1]*Math.pow(p,.85);Aa.textContent=alt.toFixed(0);V.textContent=vel.toFixed(2)}
 });
 return sim}
M.simulate=simulate;
})();
