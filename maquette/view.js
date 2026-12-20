/* مونتاژ مدل و ابزارهای مشترک شبیه‌ساز/نمای داخلی */
(function(){const {T,CATALOG,hx}=MAQ;
MAQ.load=function(id,S){const c=CATALOG[id]||CATALOG.atlas5,m=c.build();m.meta=c;const world=new T.Group(),R=new T.Group();world.add(R);S.sc.add(world);
 m.P.forEach(p=>{R.add(p.obj);p.mats=[];p.obj.traverse(o=>{if(S.shadows&&o.isMesh){o.castShadow=true;o.receiveShadow=true}if(o.material){o.material=o.material.clone();o.material.userData.base={op:o.material.opacity,tr:o.material.transparent,em:o.material.emissive?o.material.emissive.getHex():0};p.mats.push(o.material)}});p.home=new T.Vector3()});
 m.world=world;m.R=R;
 m.explode=k=>{m.P.forEach(p=>{const e=p.explode;p.obj.position.set(e[0]*k,e[1]*k,e[2]*k)});};
 m.byId=id=>m.P.find(p=>p.id===id);
 m.frame=()=>{const t=new T.Vector3(...m.tgt),pos=new T.Vector3(...m.cam);S.ctl.target.copy(t);S.cam.position.copy(pos);S.ctl.update()};
 return m};
MAQ.setOpacity=(p,op)=>p.mats.forEach(x=>{const b=x.userData.base;x.transparent=op<1||b.tr;x.opacity=Math.min(op,b.op<1?b.op:1);x.depthWrite=op>.6});
MAQ.glow=(p,on)=>p.mats.forEach(x=>{if(x.emissive)x.emissive.setHex(on?0x3a4cff:x.userData.base.em)});
})();
