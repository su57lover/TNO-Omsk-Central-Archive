/* NUMBERED-inspired Omsk motion engine: canvas atmosphere and scroll-linked depth. */
(function(){
 "use strict";
 const doc=document,win=window,root=doc.documentElement,hero=doc.querySelector("#home .hero");
 if(!hero)return;
 const reduce=!!(win.matchMedia&&win.matchMedia("(prefers-reduced-motion: reduce)").matches);
 const fine=!!(win.matchMedia&&win.matchMedia("(hover:hover) and (pointer:fine)").matches);
 const sections=Array.from(doc.querySelectorAll("main>.section"));
 const canvas=doc.createElement("canvas");canvas.id="oa-atmosphere-canvas";canvas.setAttribute("aria-hidden","true");hero.prepend(canvas);
 const ctx=canvas.getContext("2d",{alpha:true});
 let width=0,height=0,dpr=1,raf=0,active=false,last=0,particles=[],seed=1970;
 function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
 function resize(){
  const r=hero.getBoundingClientRect();width=Math.max(1,r.width);height=Math.max(1,r.height);
  dpr=Math.min(1.5,win.devicePixelRatio||1);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.max(22,Math.min(58,Math.round(width/17)));
  particles=Array.from({length:count},()=>({x:random()*width,y:random()*height,r:.45+random()*1.45,vx:(random()-.5)*.19,vy:.12+random()*.34,a:.12+random()*.36,phase:random()*Math.PI*2,warm:random()>.78}));
  paint(0);
 }
 function paint(time){
  if(!ctx)return;ctx.clearRect(0,0,width,height);const t=time*.001;
  for(const p of particles){
   const drift=Math.sin(t*.42+p.phase)*.22;p.x+=p.vx+drift;p.y-=p.vy;
   if(p.y<-5){p.y=height+5;p.x=random()*width}if(p.x<-5)p.x=width+5;if(p.x>width+5)p.x=-5;
   const pulse=.72+.28*Math.sin(t*.8+p.phase);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
   ctx.fillStyle=p.warm?"rgba(204,105,73,"+(p.a*pulse)+")":"rgba(211,197,164,"+(p.a*pulse)+")";ctx.fill();
   if(p.r>1.25){ctx.beginPath();ctx.moveTo(p.x-3,p.y);ctx.lineTo(p.x+3,p.y);ctx.strokeStyle="rgba(208,185,142,"+(p.a*.22)+")";ctx.lineWidth=.5;ctx.stroke();}
  }
  const scanY=(t*11)%(height+90)-45,grad=ctx.createLinearGradient(0,scanY-20,0,scanY+20);
  grad.addColorStop(0,"rgba(193,57,63,0)");grad.addColorStop(.5,"rgba(193,57,63,.075)");grad.addColorStop(1,"rgba(193,57,63,0)");ctx.fillStyle=grad;ctx.fillRect(0,scanY-20,width,40);
 }
 function loop(time){raf=0;if(!active||doc.hidden)return;last=time;paint(time);raf=win.requestAnimationFrame(loop);}
 function start(){if(reduce||active||doc.hidden)return;active=true;last=0;raf=win.requestAnimationFrame(loop);}
 function stop(){active=false;if(raf)win.cancelAnimationFrame(raf);raf=0;}
 const heroObserver=("IntersectionObserver"in win)?new IntersectionObserver(entries=>{if(entries[0].isIntersecting)start();else stop();},{threshold:.02}):null;
 if(heroObserver)heroObserver.observe(hero);else start();
 if("ResizeObserver"in win){new ResizeObserver(resize).observe(hero)}else win.addEventListener("resize",resize,{passive:true});resize();
 doc.addEventListener("visibilitychange",()=>{if(doc.hidden)stop();else if(hero.getBoundingClientRect().bottom>0&&hero.getBoundingClientRect().top<win.innerHeight)start();});
 let scrollRaf=0;
 function updateScroll(){
  scrollRaf=0;const y=win.scrollY||root.scrollTop||0,hr=hero.getBoundingClientRect();
  hero.style.setProperty("--oa-hero-drift",Math.max(-34,Math.min(34,-hr.top*.075)).toFixed(1)+"px");
  let activeSection=sections[0],best=Infinity;
  sections.forEach(section=>{
   const r=section.getBoundingClientRect(),distance=Math.abs(r.top-Math.min(150,win.innerHeight*.22));
   if(r.bottom>100&&distance<best){best=distance;activeSection=section;}
   const span=Math.max(1,r.height-win.innerHeight*.35),progress=Math.max(0,Math.min(1,(win.innerHeight*.65-r.top)/span));
   section.style.setProperty("--oa-scroll-progress",progress.toFixed(3));section.style.setProperty("--oa-chapter-shift",(progress*18).toFixed(1)+"px");
  });
  sections.forEach(section=>section.classList.toggle("oa-scene-live",section===activeSection));
  root.style.setProperty("--oa-scroll-progress",Math.min(1,y/Math.max(1,root.scrollHeight-win.innerHeight)).toFixed(4));
 }
 function requestScroll(){if(scrollRaf)return;scrollRaf=win.requestAnimationFrame(updateScroll);}
 win.addEventListener("scroll",requestScroll,{passive:true});win.addEventListener("resize",requestScroll,{passive:true});requestScroll();
 sections.forEach(section=>{
  if(!section.querySelector(":scope > .oa-chapter-wash")){const wash=doc.createElement("div");wash.className="oa-chapter-wash";wash.setAttribute("aria-hidden","true");section.prepend(wash);const rule=doc.createElement("div");rule.className="oa-chapter-rule";rule.setAttribute("aria-hidden","true");section.append(rule);}
 });
 const targets=doc.querySelectorAll("main .panel,main .card,main .city-record,main .archive-item,main .news,main .portrait-card,main .home-featured-record,main .territory-map-panel,main .command-roster");
 if(!reduce&&"IntersectionObserver"in win){
  const reveal=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;el.classList.add("oa-motion-arrive");if(el.matches(".card,.city-record,.archive-item,.news"))el.classList.add("oa-motion-card");reveal.unobserve(el);});},{threshold:.035,rootMargin:"0px 0px -4% 0px"});
  targets.forEach((el,index)=>{el.style.setProperty("--oa-stagger",Math.min(index%5,4)*55+"ms");reveal.observe(el);});
 }
 if(fine&&!reduce){
  hero.addEventListener("pointermove",event=>{const r=hero.getBoundingClientRect(),x=(event.clientX-r.left)/Math.max(1,r.width)-.5,y=(event.clientY-r.top)/Math.max(1,r.height)-.5;hero.style.setProperty("--oa-pointer-x",(x*10).toFixed(2));hero.style.setProperty("--oa-pointer-y",(y*8).toFixed(2));},{passive:true});
  hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--oa-pointer-x","0");hero.style.setProperty("--oa-pointer-y","0");},{passive:true});
 }
 const modal=doc.getElementById("documentModal");
 if(modal&&"MutationObserver"in win)new MutationObserver(()=>doc.body.classList.toggle("oa-document-open",!modal.hidden)).observe(modal,{attributes:true,attributeFilter:["hidden"]});
 win.addEventListener("pagehide",stop,{once:true});
})();