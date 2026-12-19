/* EVAN shell: موسیقی پیوسته، ورود/ثبت‌نام (محلی + گوگل)، مسیریابی iframe و صحنهٔ سه‌بعدی صفحهٔ اول */
(()=>{'use strict';
const $=id=>document.getElementById(id),C=window.EVAN_CONFIG||{},LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
if(window.top!==window){try{window.top.postMessage({evan:'home'},'*')}catch(e){}return}
/* ---------- router ---------- */
const portal=$('portal'),app=$('application'),frame=$('app-frame'),back=$('back-home');
function openApp(href,push=true){frame.src=href;portal.hidden=true;app.hidden=false;back.hidden=false;if(push)history.pushState({app:href},'','#library')}
function goHome(push=true){app.hidden=true;portal.hidden=false;back.hidden=true;frame.removeAttribute('src');if(push)history.pushState({},'','#home')}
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
if(q){openApp(q,false);history.replaceState({},'','#library')}else{history.replaceState({},'','#home')}
})();
