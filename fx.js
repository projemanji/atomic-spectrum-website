/* fx.js — عمق سه‌بعدی برای صفحات داخلی: ستاره‌های پارالاکسی + کج‌شدن سه‌بعدی کارت‌ها */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';document.body.prepend(c);
 var x=c.getContext('2d'),W,H,S=[],N=140,mx=0,my=0,sy=0;
 function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
 for(var i=0;i<N;i++)S.push({x:(Math.random()-.5)*2,y:(Math.random()-.5)*2,z:Math.random()*.9+.1});
 addEventListener('pointermove',function(e){mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});addEventListener('scroll',function(){sy=scrollY},{passive:true});
 var t0=0;(function f(t){requestAnimationFrame(f);if(document.hidden)return;x.clearRect(0,0,W,H);
  for(var i=0;i<N;i++){var s=S[i];s.z-=.0006;if(s.z<.08)s.z=1;var k=1/s.z,px=W/2+(s.x*W*.5*k*.35)-mx*60*s.z*k*.3,py=H/2+(s.y*H*.5*k*.35)-my*40*s.z*k*.3-(sy*.05)*(1-s.z);
   if(px<0||px>W||py<0||py>H){s.z=1;continue}var a=Math.min(1,.9-s.z*.7),r=Math.min(2.4,.5/s.z*.5);x.fillStyle='rgba(170,200,255,'+a.toFixed(2)+')';x.beginPath();x.arc(px,py,r,0,6.283);x.fill()}})(0);
 var sel='.panel,.card,.match-card,.feature-panel,.unknown-card,.quick-btn,.library-link';
 document.querySelectorAll(sel).forEach(function(el){if(el.closest('canvas'))return;el.style.transition='transform .15s ease-out';el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();if(r.width>700)return;var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(900px) rotateY('+(-px*6)+'deg) rotateX('+(py*5)+'deg)'});el.addEventListener('pointerleave',function(){el.style.transform=''})});
})();
