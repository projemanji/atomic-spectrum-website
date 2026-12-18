/* guard.js — در همهٔ صفحات داخلی بارگذاری می‌شود.
   ۱) اگر صفحه مستقیماً باز شد، آن را داخل پوستهٔ EVAN (برای موسیقی پیوسته) باز می‌کند.
   ۲) اولین تعامل کاربر را به پوسته می‌فرستد تا موسیقی بلافاصله شروع شود.
   ۳) لینک «بازگشت به EVAN» را بدون بارگذاری مجدد پوسته هدایت می‌کند. */
(function(){
 var src=document.currentScript&&document.currentScript.src,root=src?src.replace(/guard\.js.*$/,''):'';
 if(window.top===window){
  var rel=location.href.replace(root,'');
  if(root&&location.href.indexOf(root)===0)location.replace(root+'index.html?open='+encodeURIComponent(rel));
  return}
 var fx=document.createElement('script');fx.src=root+'fx.js';document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(fx)});
 var sent=false;function ping(){if(sent)return;sent=true;try{parent.postMessage({evan:'gesture'},'*')}catch(e){}}
 ['pointerdown','keydown','touchstart'].forEach(function(t){addEventListener(t,ping,{capture:true,passive:true})});
 document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var u;try{u=new URL(a.href,location.href)}catch(x){return}
  var r=root.replace(/^https?:\/\/[^/]+/,'');
  if(u.origin===location.origin&&(u.pathname===r||u.pathname===r+'index.html')){e.preventDefault();parent.postMessage({evan:'home'},'*')}},true);
 try{parent.postMessage({evan:'loc',path:location.href.replace(root,'')},'*')}catch(e){}
})();
