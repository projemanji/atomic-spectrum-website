/* EVAN shell: موسیقی پیوسته، ورود/ثبت‌نام (محلی + گوگل)، مسیریابی iframe و صحنهٔ سه‌بعدی صفحهٔ اول */
(()=>{'use strict';
const $=id=>document.getElementById(id),C=window.EVAN_CONFIG||{},LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
if(window.top!==window){try{window.top.postMessage({evan:'home'},'*')}catch(e){}return}
/* ---------- router ---------- */
const safe=p=>typeof p==='string'&&/^[\w-]/.test(p)&&!/^[^\/?#]*:/.test(p);
let saved='';try{if(location.hash.startsWith('#app='))saved=decodeURIComponent(location.hash.slice(5))}catch(e){}
const portal=$('portal'),app=$('application'),frame=$('app-frame'),back=$('back-home');
function openApp(href,push=true){frame.src=href;portal.hidden=true;app.hidden=false;back.hidden=false;if(push)history.pushState({app:href},'','#library')}
function goHome(push=true){app.hidden=true;portal.hidden=false;back.hidden=true;frame.removeAttribute('src');if(push)history.pushState({},'','#home')}
document.querySelectorAll('.library-link').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(a.getAttribute('href').startsWith('physics')&&false)return;openApp(a.getAttribute('href'))}));
back.onclick=()=>goHome();$('brand').onclick=e=>{e.preventDefault();goHome()};
addEventListener('popstate',e=>{if(location.hash==='#home'||!location.hash)goHome(false);else if(e.state&&safe(e.state.app)&&app.hidden)openApp(e.state.app,false)});
const q=new URLSearchParams(location.search).get('open');
/* ---------- music ---------- */
const a=$('bgm'),vol=$('vol'),mute=$('mute'),hint=$('soundhint');a.src=C.MUSIC_SRC||'atomic-spectrum/assets/evan-theme.mp3';
let userMuted=LS('evan_muted')==='1';vol.value=LS('evan_vol')??(C.MUSIC_VOLUME??.55);a.volume=+vol.value;
const icon=()=>{const m=userMuted||a.muted;mute.classList.toggle('is-muted',m);mute.setAttribute('aria-pressed',String(m))};
const lg=$('music');lg.addEventListener('pointermove',e=>{const r=lg.getBoundingClientRect();lg.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');lg.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')});
const volFill=()=>vol.style.setProperty('--v',(+vol.value*100)+'%');vol.addEventListener('input',volFill);volFill();
a.addEventListener('loadedmetadata',()=>{const t=parseFloat(LS('evan_t')||0);if(t>0&&t<a.duration-2)a.currentTime=t});
let lastSave=0;a.addEventListener('timeupdate',()=>{const n=Date.now();if(n-lastSave>1000){lastSave=n;LS('evan_t',a.currentTime)}});
addEventListener('pagehide',()=>LS('evan_t',a.currentTime));
function audible(){return !a.paused&&!a.muted&&a.volume>0}
async function start(){ // 1) تلاش برای پخش با صدا  2) در صورت منع مرورگر: پخش بی‌صدا + فعال‌سازی صدا با اولین تعامل
 a.muted=userMuted;try{await a.play();icon();hint.hidden=true;return true}catch(e){}
 a.muted=true;try{await a.play()}catch(e){}icon();if(!userMuted)hint.hidden=false;return false}
function unlock(){if(userMuted){return}if(a.paused)a.play().catch(()=>{});a.muted=false;if(audible()||!a.paused){hint.hidden=true}icon()}
['pointerdown','keydown','touchstart'].forEach(t=>addEventListener(t,unlock,{capture:true,passive:true}));
addEventListener('message',e=>{const d=e.data||{};if(d.evan==='gesture')unlock();if(d.evan==='home')goHome();if(d.evan==='loc'&&e.source===frame.contentWindow&&!app.hidden&&safe(d.path))history.replaceState({app:d.path},'','#app='+encodeURIComponent(d.path))});
mute.onclick=()=>{userMuted=!userMuted;LS('evan_muted',userMuted?'1':'0');if(userMuted){a.muted=true}else{a.muted=false;a.play().catch(()=>{})}hint.hidden=true;icon()};
vol.oninput=()=>{a.volume=+vol.value;LS('evan_vol',vol.value);if(userMuted&&+vol.value>0){userMuted=false;LS('evan_muted','0');a.muted=false;a.play().catch(()=>{});icon()}};
start();
/* Homepage search and glass light/dark switch */
const searchForm=$('portal-search'),searchInput=$('portal-query'),emptySearch=$('search-empty');
const libraryLinks=[...document.querySelectorAll('.library-link')];
function filterLibrary(){const term=(searchInput.value||'').trim().toLocaleLowerCase();let shown=0;libraryLinks.forEach(link=>{const hay=(link.innerText+' '+link.getAttribute('href')).toLocaleLowerCase();const match=!term||hay.includes(term);link.hidden=!match;if(match)shown++});emptySearch.hidden=shown!==0;}
searchInput.addEventListener('input',filterLibrary);
searchForm.addEventListener('submit',e=>{e.preventDefault();filterLibrary();const first=libraryLinks.find(link=>!link.hidden);if(first&&searchInput.value.trim())first.click();else if(!searchInput.value.trim())searchInput.blur()});
const themeButton=$('theme-toggle');
let lightMode=LS('evan_theme')==='light';
function applyTheme(){document.body.classList.toggle('evan-light',lightMode);themeButton.setAttribute('aria-pressed',String(lightMode));themeButton.querySelector('.theme-word').textContent=lightMode?'Dark':'Light';}
themeButton.addEventListener('click',()=>{lightMode=!lightMode;LS('evan_theme',lightMode?'light':'dark');applyTheme()});applyTheme();
/* 3D atom background removed: the portal uses the supplied background video. */
/* tilt cards */
document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`rotateY(${-x*16}deg) rotateX(${y*14}deg) translateY(-4px)`});el.addEventListener('pointerleave',()=>{el.style.transform=''})});
/* ---------- auth ---------- */
const enc=new TextEncoder(),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function hash(pw,salt){if(!crypto.subtle)throw new Error('نیاز به اتصال امن (https)');const k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},k,256))}
const users=()=>{try{return JSON.parse(LS('evan_users')||'{}')}catch(e){return{}}},saveUsers=u=>LS('evan_users',JSON.stringify(u));
const session=()=>{try{const s=JSON.parse(LS('evan_session')||'null');return s&&s.exp>Date.now()?s:null}catch(e){return null}};
function setSession(s){s.exp=Date.now()+7*864e5;LS('evan_session',JSON.stringify(s));renderAcct()}
function renderAcct(){const s=session(),b=$('acct');b.innerHTML='';b.classList.toggle('on',!!s);if(s){if(s.picture){const i=document.createElement('img');i.src=s.picture;i.alt='';i.referrerPolicy='no-referrer';b.append(i)}b.append(document.createTextNode((s.name||s.email).split(' ')[0]))}else b.textContent='ورود / ثبت‌نام'}
let mode='login';const msg=$('authMsg');
function setMode(m){mode=m;document.querySelector('.tabs').dataset.mode=m;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===m));$('nameRow').hidden=m!=='signup';$('authSubmit').textContent=m==='login'?'ورود':'ساخت حساب';$('authTitle').textContent=m==='login'?'ورود به EVAN':'ثبت‌نام در EVAN';$('fPass').autocomplete=m==='login'?'current-password':'new-password';msg.textContent=''}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>setMode(b.dataset.tab));
const show=(el,v)=>{el.hidden=!v};
$('acct').onclick=()=>{const s=session();if(s){$('uName').textContent=s.name||s.email;$('uMail').textContent=s.email||'';$('uProv').textContent=s.provider==='google'?'ورود با حساب گوگل':'حساب محلی EVAN';const dl=Math.max(1,Math.ceil((s.exp-Date.now())/864e5));$('uExp').textContent='نشست تا '+dl.toLocaleString('fa-IR')+' روز دیگر معتبر است';show($('userModal'),true)}else{show($('authModal'),true);initGoogle()}};
document.querySelectorAll('.u-links button').forEach(b=>b.onclick=()=>{show($('userModal'),false);openApp(b.dataset.open)});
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

/* ---------- user dial (منوی شعاعی دسترسی سریع) ---------- */
(function(){const NS='http://www.w3.org/2000/svg',g=$('segs'),hint=$('dialHint'),def=hint.textContent;
 const ICON={atom:'<circle cx="12" cy="12" r="1.7"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
  rocket:'<path d="M12 3c3 2.5 4 6 4 9l-4 3-4-3c0-3 1-6.500 4-9Z"/><path d="M9 15l-2.500 4M15 15l2.500 4"/><circle cx="12" cy="9.500" r="1"/>',
  bolt:'<path d="M13 3 6 13.500h5L10 21l7-10.500h-5L13 3Z"/>',
  theme:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16Z" fill="currentColor"/>'};
 const ITEMS=[{a:52,t:'فیزیک',i:'bolt',d:'دانشنامهٔ فیزیک',f:()=>openApp('physics/index.html')},
  {a:108,t:'دانشنامه هوافضا',i:'rocket',d:'دانشنامهٔ هوافضا؛ شبیه‌ساز سه‌بعدی و نمای داخلی',f:()=>openApp('maquette/index.html')},
  {a:170,t:'طیف اتمی',i:'atom',d:'دانشنامهٔ طیف اتمی؛ اتم، نور و جهان طیف‌ها',f:()=>openApp('atomic-spectrum/index.html')},
  {a:238,t:'تم سایت',i:'theme',d:'جابه‌جایی میان حالت تیره و روشن',f:()=>themeButton.click()}];
 const P=(r,a)=>{const x=a*Math.PI/180;return (r*Math.sin(x)).toFixed(2)+' '+(-r*Math.cos(x)).toFixed(2)};
 const arc=(r1,r2,a0,a1)=>{const L=a1-a0>180?1:0;return 'M'+P(r2,a0)+' A'+r2+' '+r2+' 0 '+L+' 1 '+P(r2,a1)+' L'+P(r1,a1)+' A'+r1+' '+r1+' 0 '+L+' 0 '+P(r1,a0)+'Z'};
 const el=(tag,at,html)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);if(html)e.innerHTML=html;g.append(e);return e};
 el('path',{class:'band',d:arc(84,140,31,269)});
 const lift=el('path',{class:'lift',d:arc(78,153,-25,25)});
 el('circle',{class:'hub',r:52});el('circle',{class:'core',r:31});el('circle',{class:'pin',r:2.6});
 let at=ITEMS[2].a;const select=a=>{at=a;lift.style.transform='rotate('+a+'deg)'};select(at);
 ITEMS.forEach(it=>{const[x,y]=P(112,it.a).split(' ').map(Number);
  const e=el('g',{class:'seg',tabindex:'0',role:'button','aria-label':it.t+': '+it.d},'<path class="hit" d="'+arc(66,162,it.a-(it.a===238?35:28),it.a+(it.a===238?37:it.a===170?32:28))+'"/><g class="ic" transform="translate('+(x-12)+' '+(y-24)+')">'+ICON[it.i]+'</g><text x="'+x+'" y="'+(y+17)+'" text-anchor="middle">'+it.t+'</text>');
  const run=()=>{show($('userModal'),false);it.f()};
  e.addEventListener('click',run);e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();run()}});
  ['pointerenter','focus'].forEach(t=>e.addEventListener(t,()=>{select(it.a);hint.textContent=it.d}));['pointerleave','blur'].forEach(t=>e.addEventListener(t,()=>{hint.textContent=def}))});
 const eye=$('eye');eye.onclick=()=>{const p=$('fPass'),v=p.type==='password';p.type=v?'text':'password';eye.classList.toggle('on',v);eye.setAttribute('aria-label',v?'پنهان‌کردن گذرواژه':'نمایش گذرواژه')};
})();
renderAcct();
const start_=safe(saved)?saved:(safe(q)?q:'');
if(start_){openApp(start_,false);history.replaceState({app:start_},'',location.pathname+'#app='+encodeURIComponent(start_))}else{history.replaceState({},'','#home')}
})();
