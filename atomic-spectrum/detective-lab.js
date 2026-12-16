(()=>{'use strict';
const sets={
 H:{name:'هیدروژن',lines:[410.17,434.05,486.13,656.28]},
 Na:{name:'سدیم',lines:[568.82,589.00,589.59,615.42,616.07]},
 Hg:{name:'جیوه',lines:[404.66,435.83,546.07,576.96,579.07]}
};
const unknown=[568.94,589.12,589.71,615.54,616.19];
const lo=380,hi=700;
function draw(id,lines,height=150){
 const c=document.getElementById(id),ctx=c.getContext('2d'),w=c.width,h=c.height;
 ctx.clearRect(0,0,w,h);ctx.fillStyle='#050812';ctx.fillRect(0,0,w,h);
 const x=v=>(v-lo)/(hi-lo)*w;
 for(let nm=380;nm<=750;nm+=2){
  if(nm<lo||nm>hi)continue;
  const col=nm<440?'#8074ff':nm<490?'#5c9fff':nm<530?'#65d7b5':nm<590?'#e7d75e':nm<630?'#f39b55':'#ed6e76';
  ctx.fillStyle=col+'16';ctx.fillRect(x(nm),0,Math.max(1,w*2/(hi-lo)),h-25);
 }
 ctx.strokeStyle='#8290b6';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,h-24);ctx.lineTo(w,h-24);ctx.stroke();
 lines.forEach((nm,i)=>{
  if(nm<lo||nm>hi)return;
  const px=x(nm);ctx.strokeStyle='#f6f7ff';ctx.lineWidth=3;ctx.shadowColor='#9edfff';ctx.shadowBlur=8;
  ctx.beginPath();ctx.moveTo(px,8);ctx.lineTo(px,h-26);ctx.stroke();ctx.shadowBlur=0;
 });
 ctx.fillStyle='#aebbd8';ctx.font='20px sans-serif';ctx.textAlign='center';
 [400,450,500,550,600,650,700].forEach(v=>ctx.fillText(String(v),x(v),h-6));
}
Object.entries(sets).forEach(([key,s])=>draw(key==='H'?'refH':key==='Na'?'refNa':'refHg',s.lines));
draw('unknown',unknown,190);
document.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>{
 const choice=btn.dataset.choice,fb=document.getElementById('feedback');
 if(choice==='Na'){
  fb.innerHTML='<strong style="color:#9df0c0">درست؛ نمونه به سدیم (Na I) شبیه‌تر است.</strong><br>هر پنج خط نمونه تقریباً ۰٫۱۲ نانومتر از خطوط مرجع سدیم بزرگ‌ترند. پس از کم‌کردن این جابه‌جایی مشترک کالیبراسیون، الگوی خطوط با سدیم تطبیق پیدا می‌کند؛ دوبلت نزدیک ۵۸۹ نانومتر سرنخ مهمی است.';
 }else{
  fb.innerHTML='این گزینه تطبیق ضعیف‌تری دارد. فاصله خطوط نمونه را مقایسه کن: دو خط بسیار نزدیک اطراف ۵۸۹ نانومتر و خطوط همراه آن با الگوی سدیم سازگارترند. جابه‌جایی مشترک حدود ۰٫۱۲ نانومتر را هم در نظر بگیر.';
 }
}));
})();