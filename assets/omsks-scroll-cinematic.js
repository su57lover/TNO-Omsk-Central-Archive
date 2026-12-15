/* TNO Omsk — synchronized chapter progress and depth reactions */
(function(){
 "use strict";
 const main=document.querySelector("main");
 if(!main)return;
 const scenes=Array.from(main.children).filter(node=>node.classList&&node.classList.contains("section"));
 if(!scenes.length)return;
 const body=document.body,root=document.documentElement;
 const nav=document.getElementById("nav");
 const header=document.querySelector("header");
 const reduce=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
 const finePointer=!!(window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches);
 const codes=["HQ-00","REG-01","HIS-02","GOV-03","ECO-04","CIV-05","DIP-06","URB-07","DEF-08","PER-09","INF-10","ARC-11"];
 const accents={home:"#b7444b",state:"#879f9d",history:"#9a9b91",government:"#b64b50",economy:"#bd985f",society:"#9d926d",foreign:"#78919b",cities:"#b59a6e",military:"#c33c47",people:"#b58c70",news:"#c0a36e",archive:"#d0b67d"};
 const caption=document.createElement("aside");
 caption.id="oa-v2-scene-caption";caption.setAttribute("aria-live","polite");caption.setAttribute("aria-label","현재 기록 구역");
 const kicker=document.createElement("span");kicker.className="oa-v2-caption-kicker";kicker.textContent="CENTRAL ARCHIVE / LIVE READING";
 const mainLine=document.createElement("div");mainLine.className="oa-v2-caption-main";
 const code=document.createElement("span");code.className="oa-v2-caption-code";
 const title=document.createElement("b");
 mainLine.append(code,title);
 const track=document.createElement("div");track.className="oa-v2-caption-track";
 const trackFill=document.createElement("i");track.appendChild(trackFill);
 const foot=document.createElement("div");foot.className="oa-v2-caption-foot";
 const footLeft=document.createElement("span"),footRight=document.createElement("span");
 foot.append(footLeft,footRight);caption.append(kicker,mainLine,track,foot);body.appendChild(caption);
 const localFoot={ko:"대시련 D−30 · 옴스크",en:"TRIAL D−30 · OMSK",ja:"大試練 D−30 · オムスク"};
 scenes.forEach((scene,index)=>{
  scene.classList.add("oa-v2-scene");
  scene.dataset.oaSceneIndex=String(index);
  const wash=document.createElement("div");wash.className="oa-v2-scene-wash";wash.setAttribute("aria-hidden","true");
  scene.insertBefore(wash,scene.firstChild);
  const heading=scene.querySelector(".page-title,.hero");
  if(heading)heading.classList.add("oa-v2-heading");
  const mark=scene.querySelector(".omsks-chapter-mark");
  if(mark&&!mark.querySelector(".oa-v2-chapter-meter")){
   const meter=document.createElement("span");meter.className="oa-v2-chapter-meter";meter.setAttribute("aria-hidden","true");
   const fill=document.createElement("i");meter.appendChild(fill);mark.appendChild(meter);
  }
  const map=scene.querySelector(".territory-map-figure");
  if(map)map.classList.add("oa-v2-map");
 });
 const hero=document.querySelector("#home .hero");
 if(hero&&!hero.querySelector(".oa-v2-lens")){
  const lens=document.createElement("div");lens.className="oa-v2-lens";lens.setAttribute("aria-hidden","true");hero.appendChild(lens);
 }
 if(finePointer&&!reduce&&hero){
  hero.addEventListener("pointermove",event=>{
   const rect=hero.getBoundingClientRect();
   hero.style.setProperty("--oa-v2-pointer-x",((event.clientX-rect.left)/rect.width*100).toFixed(1)+"%");
   hero.style.setProperty("--oa-v2-pointer-y",((event.clientY-rect.top)/rect.height*100).toFixed(1)+"%");
  },{passive:true});
  hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--oa-v2-pointer-x","55%");hero.style.setProperty("--oa-v2-pointer-y","40%");});
 }
 if(finePointer&&!reduce){
  document.querySelectorAll(".home-featured-record,.org-branches article,.map-record-links button").forEach(card=>{
   card.classList.add("oa-v2-tiltable");
   card.addEventListener("pointermove",event=>{
    const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;
    card.style.setProperty("--oa-v2-tilt-y",((.5-y)*2.2).toFixed(2)+"deg");
    card.style.setProperty("--oa-v2-tilt-x",((x-.5)*2.2).toFixed(2)+"deg");
   },{passive:true});
   card.addEventListener("pointerleave",()=>{card.style.setProperty("--oa-v2-tilt-y","0deg");card.style.setProperty("--oa-v2-tilt-x","0deg");});
  });
 }
 function getTitle(scene){
  const node=scene.querySelector(".page-title h1,.hero h1");
  return node?(node.textContent||"").replace(/\s+/g," ").trim():scene.id.toUpperCase();
 }
 function getNavName(scene){
  const button=nav&&nav.querySelector('[data-page="'+scene.id+'"]');
  return button?(button.textContent||"").replace(/\s+/g," ").trim():getTitle(scene);
 }
 let raf=0,lastY=window.scrollY,lastTime=performance.now(),lastScene=null,lastActive=null;
 function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
 function update(){
  raf=0;
  const vh=Math.max(1,window.innerHeight),scrollY=window.scrollY;
  const now=performance.now(),elapsed=Math.max(1,now-lastTime),speed=clamp(Math.abs(scrollY-lastY)/elapsed*13,0,1);
  body.style.setProperty("--oa-v2-speed",speed.toFixed(2));
  lastY=scrollY;lastTime=now;
  const doc=root.scrollHeight-vh;
  const total=doc>0?clamp(scrollY/doc,0,1):0;
  root.style.setProperty("--oa-v2-total-progress",total.toFixed(4));
  let active=scenes[0];
  const probe=scrollY+(header?header.getBoundingClientRect().height:0)+Math.max(110,vh*.31);
  scenes.forEach(scene=>{
   const rect=scene.getBoundingClientRect();
   const progress=clamp((vh-rect.top)/(vh+Math.max(1,rect.height)),0,1);
   const distance=clamp((rect.top+rect.height*.5-vh*.5)/(vh*.5+rect.height*.5),-1,1);
   const focus=1-Math.abs(distance);
   scene.style.setProperty("--oa-v2-progress",progress.toFixed(4));
   scene.style.setProperty("--oa-v2-focus",focus.toFixed(4));
   scene.style.setProperty("--oa-v2-wash-opacity",(0.035+focus*0.105).toFixed(4));
   scene.style.setProperty("--oa-v2-distance",distance.toFixed(4));
   scene.style.setProperty("--oa-v2-offset",(-distance*9).toFixed(2)+"px");
   scene.style.setProperty("--oa-v2-wash-shift",(-distance*18).toFixed(2)+"px");
   const heading=scene.querySelector(".oa-v2-heading");
   if(heading)heading.style.setProperty("--oa-v2-heading-shift",(-distance*12).toFixed(2)+"px");
   const map=scene.querySelector(".territory-map-figure");
   if(map)map.style.setProperty("--oa-v2-map-shift",(-distance*9).toFixed(2)+"px");
   if(rect.top<=probe)active=scene;
  });
  if(scrollY+vh>=root.scrollHeight-3)active=scenes[scenes.length-1];
  body.classList.toggle("oa-v2-scrolled",scrollY>120);
  if(active!==lastActive){
   if(lastActive)lastActive.classList.remove("oa-v2-scene-enter");
   active.classList.remove("oa-v2-scene-enter");
   void active.offsetWidth;
   active.classList.add("oa-v2-scene-enter");
   lastActive=active;
   body.dataset.oaChapter=active.id;
   body.style.setProperty("--oa-v2-accent",accents[active.id]||"#b7444b");
   document.querySelectorAll("nav [data-page]").forEach(button=>button.classList.toggle("active",button.dataset.page===active.id));
   caption.classList.add("is-current");
   code.textContent=codes[scenes.indexOf(active)]||"ARCHIVE";
   title.textContent=getTitle(active)||getNavName(active);
   footLeft.textContent=(root.lang==="en"?"SECTION ":root.lang==="ja"?"区画 ":"기록 구역 ")+String(scenes.indexOf(active)+1).padStart(2,"0")+" / "+String(scenes.length).padStart(2,"0");
   footRight.textContent=localFoot[root.lang]||localFoot.ko;
  }
  const p=parseFloat(active.style.getPropertyValue("--oa-v2-progress"))||0;
  trackFill.style.transform="scaleX("+p.toFixed(4)+")";
  footLeft.textContent=(root.lang==="en"?"SECTION ":root.lang==="ja"?"区画 ":"기록 구역 ")+String(scenes.indexOf(active)+1).padStart(2,"0")+" / "+String(scenes.length).padStart(2,"0");
  if(active===lastActive)title.textContent=getTitle(active)||getNavName(active);
  caption.style.setProperty("--oa-v2-progress",String(p));
  const marks=active.querySelectorAll(".oa-v2-chapter-meter i");
  marks.forEach(fill=>fill.style.transform="scaleX("+p.toFixed(4)+")");
 }
 function requestUpdate(){if(raf)return;raf=requestAnimationFrame(update);}
 window.addEventListener("scroll",requestUpdate,{passive:true});
 window.addEventListener("resize",requestUpdate,{passive:true});
 window.addEventListener("load",requestUpdate,{once:true});
 if("ResizeObserver" in window){const observer=new ResizeObserver(requestUpdate);observer.observe(main);}
 const languageObserver=new MutationObserver(()=>{
  if(!lastActive)return;
  title.textContent=getTitle(lastActive)||getNavName(lastActive);
  footRight.textContent=localFoot[root.lang]||localFoot.ko;
 });
 languageObserver.observe(root,{attributes:true,attributeFilter:["lang"]});
 const modal=document.getElementById("documentModal");
 if(modal){
  const modalObserver=new MutationObserver(()=>{
   body.classList.toggle("oa-v2-document-open",!modal.hidden);
  });
  modalObserver.observe(modal,{attributes:true,attributeFilter:["hidden"]});
  body.classList.toggle("oa-v2-document-open",!modal.hidden);
 }
 requestUpdate();
})();