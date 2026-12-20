/* fx.js — کج‌شدن سه‌بعدی ملایم کارت‌ها (پس‌زمینهٔ ستاره‌ای حذف شد؛ پس‌زمینه در evan-bg.css است) */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var sel='.panel,.card,.match-card,.feature-panel,.unknown-card,.quick-btn,.library-link';
 document.querySelectorAll(sel).forEach(function(el){if(el.closest('canvas'))return;el.style.transition='transform .15s ease-out';el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();if(r.width>700)return;var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(900px) rotateY('+(-px*6)+'deg) rotateX('+(py*5)+'deg)'});el.addEventListener('pointerleave',function(){el.style.transform=''})});
})();
