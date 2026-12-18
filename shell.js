/* EVAN shell: موسیقی پیوسته، ورود/ثبت‌نام (محلی + گوگل)، مسیریابی iframe و صحنهٔ سه‌بعدی صفحهٔ اول */
(()=>{'use strict';
const $=id=>document.getElementById(id),C=window.EVAN_CONFIG||{},LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
if(window.top!==window){try{window.top.postMessage({evan:'home'},'*')}catch(e){}return}
/* ---------- router ---------- */
const portal=$('portal'),app=$('application'),frame=$('app-frame'),back=$('back-home');
function openApp(href,push=true){frame.src=href;portal.hidden=true;app.hidden=false;back.hidden=false;stop3d();if(push)history.pushState({app:href},'','#library')}
function goHome(push=true){app.hidden=true;portal.hidden=false;back.hidden=true;frame.removeAttribute('src');start3d();if(push)history.pushState({},'','#home')}
document.querySelectorAll('.library-link').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(a.getAttribute('href').startsWith('physics')&&false)return;openApp(a.getAttribute('href'))}));
back.onclick=()=>goHome();$('brand').onclick=e=>{e.preventDefault();goHome()};
addEventListener('popstate',()=>{if(location.hash==='#home'||!location.hash)goHome(false)});
const q=new URLSearchParams(location.search).get('open');
/* ---------- music ---------- */
const a=$('bgm'),vol=$('vol'),mute=$('mute'),hint=$('soundhint');a.src=C.MUSIC_SRC||'atomic-spectrum/assets/evan-theme.mp3';
let userMuted=LS('evan_muted')==='1';vol.value=LS('evan_vol')??(C.MUSIC_VOLUME??.55);a.volume=+vol.value;
const icon=()=>{mute.textContent=(userMuted||a.muted)?'🔇':'🔊'};
a.addEventListener('loadedmetadata',()=>{const t=parseFloat(LS('evan_t')||0);if(t>0&&t<a.duration-2)a.currentTime=t});
let lastSave=0;a.addEventListener('timeupdate',()=>{const n=Date.now();if(n-lastSave>1000){lastSave=n;LS('evan_t',a.currentTime)}});
addEventListener('pagehide',()=>LS('evan_t',a.currentTime));
function audible(){return !a.paused&&!a.muted&&a.volume>0}
async function start(){ // 1) تلاش برای پخش با صدا  2) در صورت منع مرورگر: پخش بی‌صدا + فعال‌سازی صدا با اولین تعامل
 a.muted=userMuted;try{await a.play();icon();hint.hidden=true;return true}catch(e){}
 a.muted=true;try{await a.play()}catch(e){}icon();if(!userMuted)hint.hidden=false;return false}
function unlock(){if(userMuted){return}if(a.paused)a.play().catch(()=>{});a.muted=false;if(audible()||!a.paused){hint.hidden=true}icon()}
['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,unlock,{capture:true,passive:true}));
addEventListener('message',e=>{const d=e.data||{};if(d.evan==='gesture')unlock();if(d.evan==='home')goHome()});
mute.onclick=()=>{userMuted=!userMuted;LS('evan_muted',userMuted?'1':'0');if(userMuted){a.muted=true}else{a.muted=false;a.play().catch(()=>{})}hint.hidden=true;icon()};
vol.oninput=()=>{a.volume=+vol.value;LS('evan_vol',vol.value);if(userMuted&&+vol.value>0){userMuted=false;LS('evan_muted','0');a.muted=false;a.play().catch(()=>{});icon()}};
start();
/* ---------- 3D portal scene ---------- */
const T=window.THREE,cv=$('bg3d'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let R,scene,cam,raf=0,mx=0,my=0,sx=0,sy=0,atom,stars,ok=!!T;
function init3d(){try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio||1,2));scene=new T.Scene();cam=new T.PerspectiveCamera(55,1,.1,500);cam.position.set(0,0,26);
 const N=1800,p=new Float32Array(N*3),c=new Float32Array(N*3);for(let i=0;i<N;i++){const r=40+Math.random()*160,u=Math.random()*2-1,ph=Math.random()*6.283,s=Math.sqrt(1-u*u);p.set([r*s*Math.cos(ph),r*u,r*s*Math.sin(ph)],i*3);const k=.55+Math.random()*.45;c.set([k*.8,k*.9,k],i*3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',new T.BufferAttribute(c,3));
 const dot=(()=>{const x=document.createElement('canvas');x.width=x.height=32;const q=x.getContext('2d'),gr=q.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(1,'#fff0');q.fillStyle=gr;q.fillRect(0,0,32,32);return new T.CanvasTexture(x)})();
 stars=new T.Points(g,new T.PointsMaterial({size:1.6,map:dot,vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));scene.add(stars);
 atom=new T.Group();atom.position.set(0,0,-6);scene.add(atom);
 const nuc=new T.Group();for(let i=0;i<14;i++){const u=(i+.5)/14,cz=1-2*u,ph=i*2.399,rr=1.1*Math.cbrt(u),xy=Math.sqrt(1-cz*cz);const m=new T.Mesh(new T.SphereGeometry(.55,16,12),new T.MeshStandardMaterial({color:i%2?0xff5577:0x9fb0d8,roughness:.4,emissive:i%2?0x330a14:0x0b1020}));m.position.set(rr*xy*Math.cos(ph),rr*cz,rr*xy*Math.sin(ph));nuc.add(m)}atom.add(nuc);
 scene.add(new T.AmbientLight(0xffffff,.55));const dl=new T.DirectionalLight(0xffffff,1.1);dl.position.set(5,8,10);scene.add(dl);const pl=new T.PointLight(0x6a8dff,1.6,80);pl.position.set(-12,-6,4);scene.add(pl);
 atom.userData.e=[];[[7,.3,0,1],[10.5,1.1,.9,.75],[14,-.6,1.8,.55]].forEach(([r,tx,az,sp],k)=>{const pv=new T.Group();pv.rotation.set(tx,az,0);atom.add(pv);const ring=new T.Mesh(new T.TorusGeometry(r,.035,8,160),new T.MeshBasicMaterial({color:0x7fb4ff,transparent:true,opacity:.35}));ring.rotation.x=Math.PI/2;pv.add(ring);
  for(let j=0;j<(k+2);j++){const e=new T.Mesh(new T.SphereGeometry(.4,16,12),new T.MeshStandardMaterial({color:0x7defff,emissive:0x2ab8d8,emissiveIntensity:1}));pv.add(e);const gl=new T.Sprite(new T.SpriteMaterial({map:dot,color:0x7defff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));gl.scale.set(3,3,1);e.add(gl);atom.userData.e.push([e,r,sp,j/(k+2)*6.283])}});
 new ResizeObserver(rs).observe(portal);rs()}catch(e){ok=false}}
function rs(){if(!R)return;const w=portal.clientWidth||innerWidth,h=portal.clientHeight||innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
const clk=T&&new T.Clock();
function loop(){raf=requestAnimationFrame(loop);const t=clk.getElapsedTime();sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
 if(!reduce){stars.rotation.y=t*.012+sx*.15;stars.rotation.x=sy*.08;atom.rotation.y=t*.12+sx*.5;atom.rotation.x=.25+sy*.3;atom.userData.e.forEach(([e,r,sp,ph])=>{const x=ph+t*sp;e.position.set(r*Math.cos(x),0,r*Math.sin(x))})}
 cam.position.x=sx*3;cam.position.y=-sy*2;cam.lookAt(0,0,-4);R.render(scene,cam)}
function start3d(){if(!ok)return;if(!R)init3d();if(ok&&!raf)loop()}function stop3d(){if(raf){cancelAnimationFrame(raf);raf=0}}
addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2});
document.addEventListener('visibilitychange',()=>{document.hidden?stop3d():(!portal.hidden&&start3d())});
/* tilt cards */
document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${-x*16}deg) rotateX(${y*14}deg) translateY(-4px)`});el.addEventListener('pointerleave',()=>{el.style.transform=''})});
/* ---------- auth ---------- */
const enc=new TextEncoder(),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function hash(pw,salt){if(!crypto.subtle)throw new Error('نیاز به اتصال امن (https)');const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},k,256))}
const users=()=>{try{return JSON.parse(LS('evan_users')||'{}')}catch(e){return{}}},saveUsers=u=>LS('evan_users',JSON.stringify(u));
const session=()=>{try{const s=JSON.parse(LS('evan_session')||'null');return s&&s.exp>Date.now()?s:null}catch(e){return null}};
function setSession(s){s.exp=Date.now()+7*864e5;LS('evan_session',JSON.stringify(s));renderAcct()}
function renderAcct(){const s=session(),b=$('acct');b.innerHTML='';if(s){if(s.picture){const i=document.createElement('img');i.src=s.picture;i.alt='';i.referrerPolicy='no-referrer';b.append(i)}b.append(document.createTextNode((s.name||s.email).split(' ')[0]))}else b.textContent='ورود / ثبت‌نام'}
let mode='login';const msg=$('authMsg');
function setMode(m){mode=m;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===m));$('nameRow').hidden=m!=='signup';$('authSubmit').textContent=m==='login'?'ورود':'ساخت حساب';$('authTitle').textContent=m==='login'?'ورود به EVAN':'ثبت‌نام در EVAN';$('fPass').autocomplete=m==='login'?'current-password':'new-password';msg.textContent=''}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>setMode(b.dataset.tab));
const show=(el,v)=>{el.hidden=!v};
$('acct').onclick=()=>{const s=session();if(s){$('uName').textContent=s.name||s.email;$('uMail').textContent=s.email||'';$('uProv').textContent=s.provider==='google'?'ورود با حساب گوگل':'حساب محلی EVAN';const av=$('uAvatar');av.innerHTML='';if(s.picture){const i=document.createElement('img');i.src=s.picture;i.referrerPolicy='no-referrer';av.append(i)}else av.textContent=(s.name||s.email||'?')[0].toUpperCase();show($('userModal'),true)}else{show($('authModal'),true);initGoogle()}};
$('authClose').onclick=()=>show($('authModal'),false);$('userClose').onclick=()=>show($('userModal'),false);
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('mousedown',e=>{if(e.target===m)m.hidden=true}));
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal').forEach(m=>m.hidden=true)});
$('logout').onclick=()=>{LS('evan_session','');try{window.google&&google.accounts.id.disableAutoSelect()}catch(e){}renderAcct();show($('userModal'),false)};
$('authForm').addEventListener('submit',async e=>{e.preventDefault();msg.className='msg';const email=$('fEmail').value.trim().toLowerCase(),pw=$('fPass').value,name=$('fName').value.trim();
 try{const U=users();
  if(mode==='signup'){if(pw.length<8){msg.textContent='گذرواژه باید حداقل ۸ نویسه باشد.';return}if(U[email]){msg.textContent='با این ایمیل قبلاً حساب ساخته شده است.';return}
   const salt=crypto.getRandomValues(new Uint8Array(16));U[email]={name:name||email.split('@')[0],salt:b64(salt),h:await hash(pw,salt)};saveUsers(U);setSession({provider:'local',email,name:U[email].name});show($('authModal'),false)}
  else{const u=U[email];if(!u||await hash(pw,unb64(u.salt))!==u.h){msg.textContent='ایمیل یا گذرواژه درست نیست.';return}setSession({provider:'local',email,name:u.name});show($('authModal'),false)}
  $('authForm').reset()}catch(err){msg.textContent=err.message||'خطا در ورود'}});
let gDone=false;
function jwt(t){const p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(p),c=>c.charCodeAt(0))))}
function initGoogle(){const id=C.GOOGLE_CLIENT_ID,gm=$('gMsg');if(!id){gm.textContent='ورود با گوگل هنوز تنظیم نشده است: Client ID را در config.js قرار دهید (راهنما در README).';$('gBtn').innerHTML='<button class="tb-btn" disabled style="opacity:.6">Sign in with Google (نیازمند تنظیم)</button>';return}
 if(gDone)return;const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onerror=()=>{gm.textContent='بارگذاری سرویس گوگل ممکن نشد؛ اتصال اینترنت را بررسی کنید.'};
 s.onload=()=>{gDone=true;google.accounts.id.initialize({client_id:id,callback:r=>{try{const p=jwt(r.credential);if(p.aud!==id||p.exp*1000<Date.now()||!/accounts\.google\.com$/.test(p.iss))throw 0;setSession({provider:'google',email:p.email,name:p.name,picture:p.picture});show($('authModal'),false)}catch(e){gm.textContent='پاسخ گوگل معتبر نبود.'}}});google.accounts.id.renderButton($('gBtn'),{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',locale:'fa',width:300})};document.head.append(s)}
renderAcct();
if(q){openApp(q,false);history.replaceState({},'','#library')}else{history.replaceState({},'','#home');start3d()}
})();
