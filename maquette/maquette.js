/* EVAN Aerospace v3 — هستهٔ نمایش: بافت‌های رویه‌ای، محیط نور PBR، صحنه و بارگذار مدل
   همهٔ بافت‌ها در مرورگر ساخته می‌شوند (بدون فایل تصویری خارجی). */
(function(){
'use strict';
const T=THREE,PI=Math.PI,TAU=PI*2,D2R=PI/180;

/* ---------- عدد تصادفی و نویز ---------- */
let _s=7771;const rnd=()=>{_s=(Math.imul(_s,1664525)+1013904223)>>>0;return _s/4294967296},rr=(a,b)=>a+(b-a)*rnd();
const hash=(x,y,z)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967295};
const lr=(a,b,t)=>a+(b-a)*t;
function n3(x,y,z){const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z),xf=x-xi,yf=y-yi,zf=z-zi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf);
 return lr(lr(lr(hash(xi,yi,zi),hash(xi+1,yi,zi),u),lr(hash(xi,yi+1,zi),hash(xi+1,yi+1,zi),u),v),lr(lr(hash(xi,yi,zi+1),hash(xi+1,yi,zi+1),u),lr(hash(xi,yi+1,zi+1),hash(xi+1,yi+1,zi+1),u),v),w)}
const fbm=(x,y,z,o)=>{o=o||5;let a=.5,s=0,f=1;for(let i=0;i<o;i++){s+=a*n3(x*f,y*f,z*f);f*=2;a*=.5}return s};
/* نویز دوبعدی تناوبی (برای بافت‌های بدون درز) */
const pn=(x,y,P)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),m=n=>((n%P)+P)%P,h=(a,b)=>hash(m(a),m(b),7);return lr(lr(h(xi,yi),h(xi+1,yi),u),lr(h(xi,yi+1),h(xi+1,yi+1),u),v)};
const pfbm=(x,y,o,P)=>{let a=.5,s=0,f=1,p=P;for(let i=0;i<o;i++){s+=a*pn(x*f/1,y*f/1,p);f*=2;p*=2;a*=.5}return s};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>[lr(a[0],b[0],t),lr(a[1],b[1],t),lr(a[2],b[2],t)];

/* ---------- بوم‌ها و بافت‌ها ---------- */
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const CC={},TC={};
const memo=(k,f)=>CC[k]||(CC[k]=f());
function mkT(c,rx,ry,srgb,key){const k=key+'|'+rx+'|'+ry;if(TC[k])return TC[k];const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=8;if(srgb!==false)t.encoding=T.sRGBEncoding;return TC[k]=t}
const rgba=(c,a)=>'rgba('+c+','+a+')';

/* پوستهٔ پانل‌دار با درز، پرچ و لکهٔ آب‌وهوا */
function panelSkin(o){const W=512,c=cv(W,W),x=c.getContext('2d'),b=cv(W,W),y=b.getContext('2d');
 x.fillStyle=o.base;x.fillRect(0,0,W,W);y.fillStyle='#8c8c8c';y.fillRect(0,0,W,W);
 for(let i=0;i<70;i++){const s=rr(30,220);x.fillStyle=rgba(rnd()<.5?'255,255,255':'0,0,0',rr(.01,.035));x.fillRect(rr(-20,W),rr(-20,W),s,s*rr(.4,1.8))}
 for(let i=0;i<(o.streaks||0);i++){const px=rr(0,W),len=rr(80,340),py=rr(0,W-len),g=x.createLinearGradient(0,py,0,py+len);g.addColorStop(0,rgba(o.sc||'60,50,40',0));g.addColorStop(.25,rgba(o.sc||'60,50,40',rr(.05,.17)));g.addColorStop(1,rgba(o.sc||'60,50,40',0));x.fillStyle=g;x.fillRect(px,py,rr(1,6),len)}
 const seam=(h,pos)=>{const gr=h?[0,pos,W,3]:[pos,0,3,W];x.fillStyle=o.seam||'#8d94a3';x.fillRect(...gr);y.fillStyle='#2a2a2a';y.fillRect(...gr);
  x.fillStyle='rgba(255,255,255,.35)';y.fillStyle='#b8b8b8';if(h){x.fillRect(0,pos+3,W,1);y.fillRect(0,pos+3,W,1)}else{x.fillRect(pos+3,0,1,W);y.fillRect(pos+3,0,1,W)}
  for(let i=8;i<W;i+=15){const px=h?i:pos+(h?0:10),py=h?pos+10:i;x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.arc(px,py,1.7,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.arc(px-.5,py-.5,.9,0,TAU);x.fill();y.fillStyle='#f0f0f0';y.beginPath();y.arc(px,py,1.6,0,TAU);y.fill()}};
 seam(true,0);seam(false,0);if(o.cols===2)seam(false,W/2);if(o.rows===2)seam(true,W/2);
 for(let i=0;i<500;i++){x.fillStyle='rgba(0,0,0,'+rr(.02,.07)+')';x.fillRect(rr(0,W),rr(0,W),rr(1,2.5),rr(1,2.5))}
 return{c,b}}

/* فولاد برس‌خورده با جوش‌های افقی (سنتور) */
function steelSkin(){const W=512,c=cv(W,W),x=c.getContext('2d'),b=cv(W,W),y=b.getContext('2d');
 x.fillStyle='#b6bcc7';x.fillRect(0,0,W,W);y.fillStyle='#808080';y.fillRect(0,0,W,W);
 for(let i=0;i<1800;i++){const yy=rr(0,W);x.strokeStyle='rgba('+(rnd()<.5?'255,255,255':'60,66,80')+','+rr(.03,.16)+')';x.lineWidth=rr(.5,1.4);x.beginPath();x.moveTo(rr(0,W*.5),yy);x.lineTo(rr(W*.5,W),yy+rr(-.6,.6));x.stroke()}
 for(let i=0;i<12;i++){const s=rr(60,240);const g=x.createLinearGradient(0,0,s,0);g.addColorStop(0,'rgba(150,120,200,0)');g.addColorStop(.5,'rgba(150,120,200,.05)');g.addColorStop(1,'rgba(150,120,200,0)');x.fillStyle=g;x.fillRect(rr(0,W-s),rr(0,W-20),s,rr(10,60))}
 const gw=x.createLinearGradient(0,0,0,12);gw.addColorStop(0,'rgba(70,74,88,.0)');gw.addColorStop(.35,'rgba(90,94,108,.9)');gw.addColorStop(.6,'rgba(230,234,242,.9)');gw.addColorStop(1,'rgba(70,74,88,0)');x.fillStyle=gw;x.fillRect(0,0,W,12);
 const gb=y.createLinearGradient(0,0,0,12);gb.addColorStop(0,'#808080');gb.addColorStop(.5,'#e8e8e8');gb.addColorStop(1,'#808080');y.fillStyle=gb;y.fillRect(0,0,W,12);
 for(let i=0;i<W;i+=3){y.fillStyle='rgba(255,255,255,.18)';y.fillRect(i,1,1,10)}
 x.fillStyle='rgba(60,60,70,.5)';x.fillRect(0,0,2,W);y.fillStyle='#d0d0d0';y.fillRect(0,0,2,W);return{c,b}}

/* پتوی حرارتی چندلایهٔ طلایی (MLI) — چروک تناوبی با نویز ریج */
function foilSkin(){const W=256,c=cv(W,W),x=c.getContext('2d'),im=x.createImageData(W,W),b=cv(W,W),y=b.getContext('2d'),ib=y.createImageData(W,W);
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){const u=i/W*8,v=j/W*8;let r=0,a=.5,f=1,P=8;for(let o=0;o<4;o++){r+=a*Math.abs(pn(u*f,v*f,P*f)*2-1);f*=2;a*=.5}
  const w2=pfbm(u*.5,v*.5,3,4),s=clamp(.62+(1-r*1.6)*.55+(w2-.5)*.3,0,1.3),k=(j*W+i)*4;
  im.data[k]=Math.min(255,206*s);im.data[k+1]=Math.min(255,158*s);im.data[k+2]=Math.min(255,62*s);im.data[k+3]=255;const bv=clamp(r*255*1.4,0,255);ib.data[k]=ib.data[k+1]=ib.data[k+2]=bv;ib.data[k+3]=255}
 x.putImageData(im,0,0);y.putImageData(ib,0,0);return{c,b}}

/* آرایهٔ خورشیدی: سلول‌ها و باس‌بار */
function solarSkin(){const W=512,c=cv(W,W),x=c.getContext('2d'),b=cv(W,W),y=b.getContext('2d');
 x.fillStyle='#10214f';x.fillRect(0,0,W,W);y.fillStyle='#909090';y.fillRect(0,0,W,W);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){const px=i*64+2,py=j*64+2,g=x.createLinearGradient(px,py,px+60,py+60);g.addColorStop(0,'#1d3a8e');g.addColorStop(.5,'#142b70');g.addColorStop(1,'#0e1f55');x.fillStyle=g;x.fillRect(px,py,60,60);
  x.strokeStyle='rgba(180,200,255,.22)';x.lineWidth=1;for(let k=1;k<4;k++){x.beginPath();x.moveTo(px+k*15,py);x.lineTo(px+k*15,py+60);x.stroke()}
  x.fillStyle='rgba(255,255,255,.05)';x.fillRect(px,py,60,12);y.fillStyle='#707070';y.fillRect(px,py,60,60)}
 x.strokeStyle='rgba(210,220,240,.6)';x.lineWidth=2;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,W);x.stroke();x.beginPath();x.moveTo(0,i*64);x.lineTo(W,i*64);x.stroke()}return{c,b}}

/* کاشی‌های سفید پوستهٔ پشتی کپسول */
function tileSkin(){const W=512,c=cv(W,W),x=c.getContext('2d'),b=cv(W,W),y=b.getContext('2d'),N=16,s=W/N;
 x.fillStyle='#46484e';x.fillRect(0,0,W,W);y.fillStyle='#202020';y.fillRect(0,0,W,W);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const v=rr(212,244)|0;x.fillStyle='rgb('+v+','+(v-2)+','+(v-6)+')';x.fillRect(i*s+1.5,j*s+1.5,s-3,s-3);y.fillStyle='#a8a8a8';y.fillRect(i*s+1.5,j*s+1.5,s-3,s-3);
  if(rnd()<.18){x.fillStyle='rgba(30,26,20,'+rr(.05,.25)+')';x.fillRect(i*s+1.5,j*s+1.5,s-3,rr(3,s-3))}}return{c,b}}

/* سپر حرارتی ابلیتیو (بلوک‌های آوکوت سوخته) */
function avcoatSkin(){const W=512,c=cv(W,W),x=c.getContext('2d'),b=cv(W,W),y=b.getContext('2d'),N=12,s=W/N;
 x.fillStyle='#14100c';x.fillRect(0,0,W,W);y.fillStyle='#181818';y.fillRect(0,0,W,W);
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const o=(j%2)*s/2,px=i*s+o+2,py=j*s+2,v=rr(.55,1);x.fillStyle='rgb('+(74*v|0)+','+(52*v|0)+','+(38*v|0)+')';x.fillRect(px,py,s-4,s-4);y.fillStyle='rgb('+(150+rr(0,60)|0)+','+(150+rr(0,60)|0)+','+(150+rr(0,60)|0)+')';y.fillRect(px,py,s-4,s-4);
  for(let k=0;k<6;k++){x.fillStyle='rgba(0,0,0,'+rr(.1,.4)+')';x.fillRect(px+rr(0,s-8),py+rr(0,s-8),rr(2,8),rr(2,8))}}return{c,b}}

/* نازل با رنگ‌های حرارتی (v=0 گلوگاه) */
function nozzleSkin(){const w=8,h=256,c=cv(w,h),x=c.getContext('2d'),b=cv(w,h),y=b.getContext('2d'),g=x.createLinearGradient(0,h,0,0);
 g.addColorStop(0,'#7e848f');g.addColorStop(.2,'#8f7658');g.addColorStop(.45,'#4f4a66');g.addColorStop(.75,'#262936');g.addColorStop(1,'#15161c');x.fillStyle=g;x.fillRect(0,0,w,h);
 const gb=y.createLinearGradient(0,0,0,h);for(let i=0;i<=8;i++){gb.addColorStop(i/8,i%2?'#9a9a9a':'#7a7a7a')}y.fillStyle=gb;y.fillRect(0,0,w,h);return{c,b}}

/* موتور جامد سفید با نوارهای رنگی و پانل */
const SK={
 tank:o=>panelSkin(Object.assign({base:'#eceff3',seam:'#98a0ae',streaks:18,cols:2},o)),
 tankOrange:o=>panelSkin(Object.assign({base:'#b05a2e',seam:'#6c3418',streaks:26,sc:'50,22,10',cols:2},o)),
 white:o=>panelSkin(Object.assign({base:'#f4f5f7',seam:'#aab0bc',streaks:10},o)),
 grey:o=>panelSkin(Object.assign({base:'#9298a6',seam:'#5d6370',streaks:6},o)),
 dark:o=>panelSkin(Object.assign({base:'#2a2d36',seam:'#12141a',streaks:0},o)),
 steel:steelSkin,foil:foilSkin,solar:solarSkin,tile:tileSkin,avcoat:avcoatSkin,nozzle:nozzleSkin};
const SKD={tank:[.2,.34,.5],tankOrange:[.35,.55,.5],white:[.15,.42,.4],grey:[.5,.4,.8],dark:[.4,.6,.6],steel:[.9,.36,.9],foil:[.9,.38,1.4],solar:[.55,.28,.7],tile:[.1,.6,.8],avcoat:[.1,.9,1.6],nozzle:[.85,.42,.25]};
/* mat(kind, rx, ry, extra) -> ماده با نقشهٔ رنگ + برجستگی */
function skin(kind,rx,ry,extra){const k='sk:'+kind+(extra&&extra.key||''),d=SKD[kind]||[.3,.4,.6],S=memo(k,()=>SK[kind](extra&&extra.o));
 const m=new T.MeshStandardMaterial(Object.assign({map:mkT(S.c,rx,ry,true,k+'c'),bumpMap:mkT(S.b,rx,ry,false,k+'b'),bumpScale:d[2],metalness:d[0],roughness:d[1],side:T.DoubleSide,envMapIntensity:1},extra&&extra.m||{}));return m}
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.3,roughness:.45,side:T.DoubleSide,envMapIntensity:1},o||{}));

/* ---------- سطوح سادهٔ سنجه ---------- */
function groundTex(){return memo('gnd',()=>{const W=512,c=cv(W,W),x=c.getContext('2d'),im=x.createImageData(W,W),d=im.data;for(let j=0;j<W;j++)for(let i=0;i<W;i++){const u=i/W*6.283,v=j/W*6.283,nx=Math.cos(u)*2,nz=Math.sin(u)*2,ny=Math.cos(v)*2,nw=Math.sin(v)*2,n=fbm(nx+ny*.4+3,nz+nw*.4,ny+nw*.3,5),m=fbm(nx*3+9,nz*3,nw*3,3),g=mix([62,70,44],[116,106,70],n*1.3),k=(j*W+i)*4,s=.82+m*.3;d[k]=g[0]*s;d[k+1]=g[1]*s;d[k+2]=g[2]*s;d[k+3]=255}x.putImageData(im,0,0);return c})}
function concreteTex(){return memo('conc',()=>{const W=512,c=cv(W,W),x=c.getContext('2d');x.fillStyle='#7d8088';x.fillRect(0,0,W,W);for(let i=0;i<900;i++){x.fillStyle='rgba('+(rnd()<.5?'255,255,255':'0,0,0')+','+rr(.012,.05)+')';const s=rr(6,90);x.fillRect(rr(0,W),rr(0,W),s,s*rr(.3,1.2))}for(let i=0;i<4000;i++){x.fillStyle='rgba(30,30,30,'+rr(.03,.18)+')';x.fillRect(rr(0,W),rr(0,W),rr(1,3),rr(1,3))}x.strokeStyle='rgba(20,20,24,.55)';x.lineWidth=2;x.strokeRect(0,0,W,W);x.beginPath();x.moveTo(W/2,0);x.lineTo(W/2,W);x.moveTo(0,W/2);x.lineTo(W,W/2);x.stroke();return c})}
/* زمین (کره) با ابر، برای صحنهٔ مدار */
function earthCanvas(W,H){return memo('earth'+W,()=>{const c=cv(W,H),x=c.getContext('2d'),im=x.createImageData(W,H),d=im.data;
 for(let j=0;j<H;j++){const lat=(.5-(j+.5)/H)*PI,cl=Math.cos(lat),sl=Math.sin(lat);for(let i=0;i<W;i++){const lon=((i+.5)/W)*TAU,X=cl*Math.cos(lon),Z=cl*Math.sin(lon),h=fbm(X*1.7+3,sl*1.7,Z*1.7,6),al=Math.abs(lat);let col;
  if(al>1.28+(fbm(X*5,sl*5,Z*5,3)-.5)*.3)col=mix([226,236,246],[252,253,255],fbm(X*8,sl*8,Z*8,2));
  else if(h>.55){const d2=fbm(X*3+9,sl*3,Z*3,4),dry=fbm(X*2.2+20,sl*2.2,Z*2.2,3),veg=mix([48,104,48],[110,130,60],d2),des=mix([198,168,106],[156,124,84],d2),k=clamp((1-al/1.2)*1.3+(.5-dry)*.9+.15,0,1);col=mix(mix(des,veg,k),[106,100,90],clamp((h-.7)*3,0,1))}
  else col=mix([40,104,180],[8,32,98],clamp((.55-h)*4,0,1));
  const cl2=fbm(X*3.2,sl*5,Z*3.2,6),a=clamp((cl2-.5)/.22,0,1)*.92;col=mix(col,[255,255,255],a);const k=(j*W+i)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255}}
 x.putImageData(im,0,0);return c})}

/* ---------- محیط نور (PMREM) ---------- */
function envMap(r,kind){try{const sc=new T.Scene(),cvs=cv(4,256),x=cvs.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
 const P={sky:['#3f6fc0','#8db4e6','#f3dfc0','#6b6252','#2a261f'],studio:['#8fa6d8','#46557f','#161a2a','#0d0f18','#05060c'],space:['#05060d','#080a14','#0c1020','#10182c','#1a2a4a']}[kind]||[];
 g.addColorStop(0,P[0]);g.addColorStop(.38,P[1]);g.addColorStop(.49,P[2]);g.addColorStop(.52,P[3]);g.addColorStop(1,P[4]);x.fillStyle=g;x.fillRect(0,0,4,256);
 const t=new T.CanvasTexture(cvs);t.encoding=T.sRGBEncoding;sc.add(new T.Mesh(new T.SphereGeometry(60,32,16),new T.MeshBasicMaterial({map:t,side:T.BackSide})));
 const L=(p,w,h,v,col)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(col||'#fff').multiplyScalar(v),side:T.DoubleSide}));m.position.set(...p);m.lookAt(0,0,0);sc.add(m)};
 if(kind==='sky'){const s=new T.Mesh(new T.SphereGeometry(5,16,8),new T.MeshBasicMaterial({color:new T.Color(1,.93,.78).multiplyScalar(40)}));s.position.set(30,34,24);sc.add(s)}
 else if(kind==='space'){const s=new T.Mesh(new T.SphereGeometry(4,16,8),new T.MeshBasicMaterial({color:new T.Color(1,.96,.9).multiplyScalar(60)}));s.position.set(34,26,30);sc.add(s);L([0,-40,0],90,90,.7,'#5f93e8')}
 else{L([30,40,24],30,12,3.4,'#fff5e6');L([-38,18,-12],14,34,1.2,'#a9c0ff');L([0,58,-34],40,10,1.8,'#fff');L([6,-30,20],60,20,.25,'#7c8cff')}
 const p=new T.PMREMGenerator(r),rt=p.fromScene(sc,.02);p.dispose();return rt.texture}catch(e){return null}}

/* ---------- هندسه‌های کمکی ---------- */
const V2=(a,b)=>new T.Vector2(a,b);
const lathe=(pr,seg,a0,a1)=>new T.LatheGeometry(pr.map(p=>V2(Math.max(p[0],.0005),p[1])),seg||96,a0,a1);
const ogive=(R,y0,L,n,rho)=>{n=n||20;rho=rho||(R*R+L*L)/(2*R);const p=[];for(let i=0;i<=n;i++){const x=L*i/n,r=Math.sqrt(Math.max(0,rho*rho-x*x))+R-rho;p.push([Math.max(.001,r),y0+x])}return p};
const bell=(rt,re,L,y0,n,pw)=>{n=n||18;pw=pw||.62;const p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([rt+(re-rt)*Math.pow(u,pw),y0-L*u])}return p};
const vp=(a,b,rx,ry,ex)=>{const m=skin(a,rx,ry,ex);return m};
const cyl=(r,y0,y1,mat,seg)=>new T.Mesh(lathe([[r,y0],[r,y1]],seg),mat);
const disc=(r,y,mat,up)=>{const m=new T.Mesh(lathe(up?[[.0005,y],[r,y]]:[[r,y],[.0005,y]],64),mat);return m};
const ring=(r,y,th,mat,seg)=>{const m=new T.Mesh(new T.TorusGeometry(r,th,10,seg||96),mat);m.rotation.x=PI/2;m.position.y=y;return m};
const box=(w,h,d,mat,p)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);if(p)m.position.set(...p);return m};
function rod(a,b,r,mat,seg){a=new T.Vector3(...a);b=new T.Vector3(...b);const l=a.distanceTo(b),m=new T.Mesh(new T.CylinderGeometry(r,r,l,seg||8),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());return m}
const grp=(...c)=>{const g=new T.Group();c.forEach(o=>o&&g.add(o));return g};
function part(id,name,obj,o){return Object.assign({id,name,obj,kind:'shell',color:'#cccccc',explode:[0,0,0],at:new T.Vector3()},o||{})}
const hx=n=>'#'+n.toString(16).padStart(6,'0');

/* ---------- برچسب ---------- */
function label(txt,o){o=o||{};const c=cv(8,8),x=c.getContext('2d'),fs=o.fs||40,f='700 '+fs+'px Vazirmatn,Tahoma,sans-serif';x.font=f;const w=Math.ceil(x.measureText(txt).width)+28,h=fs+20;c.width=w;c.height=h;x.font=f;
 x.fillStyle='rgba(8,12,30,.82)';x.beginPath();x.roundRect?x.roundRect(1,1,w-2,h-2,12):x.rect(1,1,w-2,h-2);x.fill();x.strokeStyle='rgba(131,234,255,.7)';x.lineWidth=2;x.stroke();x.fillStyle=o.color||'#fff';x.textBaseline='middle';x.fillText(txt,14,h/2+2);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthTest:false}));const hh=o.h||2;s.scale.set(hh*w/h,hh,1);s.renderOrder=10;return s}

/* ---------- صحنه ---------- */
function stage(box,o){o=o||{};let r;
 try{r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){box.innerHTML='<div class="nogl">WebGL غیرفعال است؛ شتاب سخت‌افزاری مرورگر را روشن کنید.</div>';throw e}
 r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=o.exposure||1.05;r.localClippingEnabled=true;
 if(o.shadows){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap}
 box.appendChild(r.domElement);
 const sc=new T.Scene();if(o.bg!==null)sc.background=new T.Color(o.bg===undefined?0x060814:o.bg);
 const env=envMap(r,o.env||'studio');if(env)sc.environment=env;
 const cam=new T.PerspectiveCamera(o.fov||38,1,.1,o.far||6000),ctl=new T.OrbitControls(cam,r.domElement);ctl.enableDamping=true;ctl.dampingFactor=.08;
 const sky=o.env==='sky';
 sc.add(new T.HemisphereLight(sky?0xbcd2f4:0xaec4ff,sky?0x6b6150:0x1a1d2e,env?.35:.9));
 const sun=new T.DirectionalLight(sky?0xffe9c8:0xfff3e0,env?2.6:2.2);sun.position.set(40,70,45);
 if(o.shadows){sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const c=sun.shadow.camera;c.left=-80;c.right=80;c.top=90;c.bottom=-30;c.near=1;c.far=400;sun.shadow.bias=-.0003;sun.shadow.normalBias=.05}
 sc.add(sun,sun.target);const rim=new T.DirectionalLight(0x7f9bff,sky?.4:1.1);rim.position.set(-40,25,-50);sc.add(rim);
 let stars=null;if(o.stars!==false){const N=1400,sp=new Float32Array(N*3),cl=new Float32Array(N*3);for(let i=0;i<N;i++){const u=rnd()*TAU,v=Math.acos(2*rnd()-1),R=2500;sp[i*3]=R*Math.sin(v)*Math.cos(u);sp[i*3+1]=R*Math.cos(v);sp[i*3+2]=R*Math.sin(v)*Math.sin(u);const k=.5+rnd()*.5,w=rnd();cl[i*3]=k*(w>.7?1:.85);cl[i*3+1]=k*.92;cl[i*3+2]=k*(w<.3?1:.9)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(sp,3));g.setAttribute('color',new T.BufferAttribute(cl,3));stars=new T.Points(g,new T.PointsMaterial({size:o.starSize||1.8,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.85,depthWrite:false}));stars.frustumCulled=false;sc.add(stars)}
 const S={sc,cam,ctl,r,sun,rim,ticks:[],shadows:!!o.shadows,stars};
 const rs=()=>{const w=box.clientWidth||300,h=box.clientHeight||300;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(rs).observe(box);else addEventListener('resize',rs);rs();
 let vis=true;if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(box);
 const ck=new T.Clock();r.setAnimationLoop(()=>{if(!vis)return;const dt=Math.min(ck.getDelta(),.05);S.ticks.forEach(f=>f(ck.elapsedTime,dt));ctl.update();if(stars)stars.position.copy(cam.position);r.render(sc,cam)});
 return S}

/* ---------- بارگذار مدل ---------- */
function load(id,S){const c=CATALOG[id]||CATALOG.atlas5,m=c.build();m.meta=c;const world=new T.Group(),R=new T.Group();world.add(R);S.sc.add(world);
 m.P.forEach(p=>{R.add(p.obj);p.mats=[];p.obj.traverse(o=>{if(S.shadows&&o.isMesh&&!o.userData.noShadow){o.castShadow=true;o.receiveShadow=true}
  if(o.material){o.material=o.material.clone();const mt=o.material;mt.userData.base={op:mt.opacity,tr:mt.transparent,em:mt.emissive?mt.emissive.getHex():0,dw:mt.depthWrite};p.mats.push(mt)}})});
 m.world=world;m.R=R;if(m.pose)R.rotation.set(m.pose[0],m.pose[1],m.pose[2]);R.updateMatrixWorld(true);
 if(m.autoFit){const b=new T.Box3().setFromObject(R),c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()).length(),d=s*.5/Math.tan(19*D2R);m.tgt=[c.x,c.y,c.z];m.cam=[c.x+d*.5,c.y+d*.22,c.z+d*.84];m.ch=s;m.cy=c.y}
 m.explode=k=>{m.P.forEach(p=>{const e=p.explode;p.obj.position.set(e[0]*k,e[1]*k,e[2]*k)})};
 m.byId=i=>m.P.find(p=>p.id===i);
 m.frame=()=>{S.ctl.target.set(...m.tgt);S.cam.position.set(...m.cam);S.ctl.update()};
 return m}
const setOpacity=(p,op)=>p.mats.forEach(x=>{const b=x.userData.base;x.transparent=op<1||b.tr;x.opacity=Math.min(op,b.op<1?b.op:1);x.depthWrite=op>.6&&b.dw!==false});
const glow=(p,on)=>p.mats.forEach(x=>{if(x.emissive)x.emissive.setHex(on?0x2a3cff:x.userData.base.em)});

const CATALOG={};
window.MAQ={T,CATALOG,hx,label,stage,load,setOpacity,glow,rnd,rr,fbm,n3,pn,pfbm,mix,clamp,cv,memo,mkT,skin,M,panelSkin,groundTex,concreteTex,earthCanvas,envMap,
 geo:{lathe,ogive,bell,cyl,disc,ring,box,rod,grp,part,V2},PI,TAU,D2R};
})();
