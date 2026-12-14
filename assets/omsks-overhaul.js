
/* Omsk Central Archive — command deck, master audio and hero dossier */
(function(){
 "use strict";
 const doc=document,head=doc.querySelector(".head"),lang=doc.documentElement;
 const labels={
  ko:{audio:"♫ 전체 음향",on:"ON",off:"OFF",mixed:"부분 작동",search:"⌕ 기록 검색",searchLabel:"기록 구역 검색",placeholder:"기록·부서·도시 검색…",empty:"일치하는 기록이 없습니다.",hint:"↑↓ 이동 · Enter 열기 · Esc 닫기",section:"구역",open:"열기"},
  en:{audio:"♫ MASTER AUDIO",on:"ON",off:"OFF",mixed:"MIXED",search:"⌕ FIND RECORD",searchLabel:"Search archive sections",placeholder:"Search records, offices, cities…",empty:"No matching records.",hint:"↑↓ Navigate · Enter Open · Esc Close",section:"SECTION",open:"OPEN"},
  ja:{audio:"♫ 全音声",on:"ON",off:"OFF",mixed:"一部ON",search:"⌕ 記録検索",searchLabel:"記録区画を検索",placeholder:"記録・部門・都市を検索…",empty:"一致する記録がありません。",hint:"↑↓ 移動 · Enter 開く · Esc 閉じる",section:"区画",open:"開く"}
 };
 function words(){return labels[["ko","en","ja"].includes(lang.lang)?lang.lang:"ko"];}
 function createHeroTerminal(){
  const hero=doc.querySelector("#home .hero");
  if(!hero||hero.querySelector(".omsks-hero-terminal"))return;
  const panel=doc.createElement("aside");panel.className="omsks-hero-terminal";panel.setAttribute("aria-label","Archive node status");
  panel.innerHTML='<div class="oa-terminal-head"><span>ARCHIVE NODE / OMS-01</span><b>● ONLINE</b></div>'+
   '<div class="oa-terminal-row"><span>RECORD SYSTEM</span><strong class="online">OPERATIONAL</strong></div>'+
   '<div class="oa-terminal-row"><span>PUBLIC INDEX</span><strong>AVAILABLE</strong></div>'+
   '<div class="oa-terminal-row"><span>TRIAL REGISTER</span><strong>D − 30</strong></div>'+
   '<div class="oa-terminal-row"><span>DOCUMENT ACCESS</span><strong>OPEN COPY</strong></div>'+
   '<div class="oa-terminal-meter"><i></i></div><div class="oa-terminal-foot">WEST SIBERIA · CENTRAL RECORDS</div>';
  hero.appendChild(panel);
 }
 createHeroTerminal();

 function audioState(){
  const typing=!!(window.getArchiveTypingSoundEnabled&&window.getArchiveTypingSoundEnabled());
  const music=!!(window.getArchiveMusicEnabled&&window.getArchiveMusicEnabled());
  return {typing,music,both:typing&&music,any:typing||music};
 }
 function syncAudio(){
  const w=words(),s=audioState();
  doc.querySelectorAll(".master-audio-toggle").forEach(button=>{
   button.setAttribute("aria-pressed",String(s.both));
   button.dataset.state=s.any&&!s.both?"mixed":s.both?"on":"off";
   button.textContent=w.audio+": "+(s.both?w.on:s.any?w.mixed:w.off);
   button.title=w.audio;
  });
 }
 function setAllAudio(value){
  if(window.setArchiveTypingSoundEnabled)window.setArchiveTypingSoundEnabled(value);
  if(window.setArchiveMusicEnabled)window.setArchiveMusicEnabled(value);
  syncAudio();
 }
 doc.querySelectorAll(".master-audio-toggle").forEach(button=>button.addEventListener("click",()=>{
  const s=audioState();setAllAudio(!s.any);
 }));
 if(head&&!head.querySelector(".master-audio-toggle")){
  const button=doc.createElement("button");button.type="button";button.className="master-audio-toggle";button.setAttribute("aria-pressed","false");
  button.addEventListener("click",()=>{const s=audioState();setAllAudio(!s.any);});
  const language=head.querySelector(".lang");head.insertBefore(button,language||null);
 }
 window.addEventListener("omsks-audio-state",syncAudio);
 const languageObserver=new MutationObserver(syncAudio);languageObserver.observe(lang,{attributes:true,attributeFilter:["lang"]});
 syncAudio();

 function createCommandDeck(){
  if(!head||doc.querySelector(".archive-command-overlay"))return;
  const w=words(),trigger=doc.createElement("button");
  trigger.type="button";trigger.className="archive-command-trigger";trigger.textContent=w.search;
  trigger.setAttribute("aria-label",w.searchLabel);trigger.setAttribute("aria-keyshortcuts","Control+K");
  const language=head.querySelector(".lang");head.insertBefore(trigger,language||null);
  const overlay=doc.createElement("div");overlay.className="archive-command-overlay";overlay.hidden=true;
  overlay.innerHTML='<div class="archive-command-panel" role="dialog" aria-modal="true" aria-label="Archive command search">'+
   '<div class="archive-command-head"><span>OMSK CENTRAL ARCHIVE / QUICK INDEX</span><button type="button" aria-label="Close">×</button></div>'+
   '<input class="archive-command-input" type="search" autocomplete="off" spellcheck="false">'+
   '<div class="archive-command-results" role="listbox"></div><div class="archive-command-hint"></div></div>';
  doc.body.appendChild(overlay);
  const input=overlay.querySelector("input"),results=overlay.querySelector(".archive-command-results"),hint=overlay.querySelector(".archive-command-hint");
  const close=overlay.querySelector(".archive-command-head button");
  let selected=0,items=[];
  function entries(){
   return Array.from(doc.querySelectorAll("main > .section")).map(section=>{
    const title=section.querySelector(".page-title h1")||section.querySelector(".hero h1");
    const desc=section.querySelector(".page-title p")||section.querySelector(".hero p");
    return {id:section.id,title:(title?title.textContent:section.id).replace(/\s+/g," ").trim(),desc:(desc?desc.textContent:"").replace(/\s+/g," ").trim(),text:(section.textContent||"").replace(/\s+/g," ").trim()};
   });
  }
  function draw(){
   const query=input.value.trim().toLocaleLowerCase();
   items=entries().filter(item=>!query||(item.title+" "+item.desc+" "+item.text).toLocaleLowerCase().includes(query)).slice(0,9);
   selected=Math.min(selected,Math.max(0,items.length-1));results.textContent="";
   if(!items.length){const empty=doc.createElement("div");empty.className="archive-command-empty";empty.textContent=words().empty;results.appendChild(empty);return;}
   items.forEach((item,index)=>{
    const button=doc.createElement("button");button.type="button";button.className="archive-command-result";button.setAttribute("role","option");button.setAttribute("aria-selected",String(index===selected));
    const tag=doc.createElement("small");tag.textContent=words().section+" "+String(index+1).padStart(2,"0");
    const title=doc.createElement("strong");title.textContent=item.title;
    const desc=doc.createElement("span");desc.textContent=item.desc;
    button.append(tag,title,desc);button.addEventListener("mouseenter",()=>{selected=index;syncSelection();});
    button.addEventListener("click",()=>openItem(item));results.appendChild(button);
   });
  }
  function syncSelection(){results.querySelectorAll(".archive-command-result").forEach((button,index)=>button.setAttribute("aria-selected",String(index===selected)));}
  function openItem(item){overlay.hidden=true;trigger.focus();if(window.showPage)window.showPage(item.id);}
  function open(){overlay.hidden=false;input.value="";selected=0;draw();hint.textContent=words().hint;input.placeholder=words().placeholder;trigger.setAttribute("aria-expanded","true");setTimeout(()=>input.focus(),0);}
  function hide(){overlay.hidden=true;trigger.setAttribute("aria-expanded","false");trigger.focus();}
  trigger.addEventListener("click",open);close.addEventListener("click",hide);
  overlay.addEventListener("click",event=>{if(event.target===overlay)hide();});
  input.addEventListener("input",()=>{selected=0;draw();});
  input.addEventListener("keydown",event=>{
   if(event.key==="ArrowDown"){event.preventDefault();selected=Math.min(items.length-1,selected+1);syncSelection();}
   else if(event.key==="ArrowUp"){event.preventDefault();selected=Math.max(0,selected-1);syncSelection();}
   else if(event.key==="Enter"&&items[selected]){event.preventDefault();openItem(items[selected]);}
   else if(event.key==="Escape"){event.preventDefault();hide();}
  });
  doc.addEventListener("keydown",event=>{
   const target=event.target,typing=target&&(target.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(target.tagName));
   if(event.key==="Escape"&&!overlay.hidden){hide();return;}
   if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();open();return;}
   if(event.key==="/"&&!typing&&overlay.hidden){event.preventDefault();open();}
  });
  const langObserver=new MutationObserver(()=>{
   const w2=words();trigger.textContent=w2.search;trigger.setAttribute("aria-label",w2.searchLabel);
   if(!overlay.hidden){input.placeholder=w2.placeholder;hint.textContent=w2.hint;draw();}
  });
  langObserver.observe(lang,{attributes:true,attributeFilter:["lang"]});
 }
 createCommandDeck();
})();

/* Field edition: chapter folios, archive metadata and resilient reading controls. */
(function(){
 "use strict";
 const doc=document,root=doc.documentElement;
 const sections=Array.from(doc.querySelectorAll("main>.section"));
 if(!sections.length)return;
 const lang=()=>["ko","en","ja"].includes(root.lang)?root.lang:"ko";
 const chapterLabels={
  ko:["첫 화면","국가 정보","역사 기록","정부와 행정","산업과 경제","사회와 시민 생활","대외 관계","도시 및 지역","국방과 비상 대비","인물 기록","정부 공보","중앙 기록보관소"],
  en:["Front page","State profile","Historical record","Government","Industry & economy","Civilian life","Foreign affairs","Cities & districts","Civil defence","Personnel files","Public bulletins","Central archive"],
  ja:["表紙","国家情報","歴史記録","政府と行政","産業と経済","市民生活","対外関係","都市と地域","民間防衛","人物記録","政府公報","中央記録保管所"]
 };
 const folio=(n)=>String(n+1).padStart(2,"0");
 function applyFolios(){
  const labels=chapterLabels[lang()];
  sections.forEach((section,index)=>{
   section.dataset.archiveFolio=folio(index);
   section.setAttribute("aria-label",labels[index]||section.id);
   const title=section.querySelector(".page-title");
   if(title){
    title.dataset.archiveFolio=folio(index);
    title.dataset.archiveChapter=labels[index]||section.id;
    const kicker=title.querySelector(".kicker");
    if(kicker&&!kicker.dataset.folioDecorated){
     kicker.dataset.folioDecorated="true";
     const marker=doc.createElement("span");
     marker.className="chapter-folio";
     marker.textContent="RECORD "+folio(index)+" / "+folio(sections.length-1);
     kicker.appendChild(marker);
    }
   }
  });
 }
 applyFolios();
 const languageObserver=new MutationObserver(applyFolios);
 languageObserver.observe(root,{attributes:true,attributeFilter:["lang"]});

 /* Give every archive entry a stable catalogue number without changing its text. */
 const files=Array.from(doc.querySelectorAll("#archive .archive-open"));
 files.forEach((item,index)=>{
  item.dataset.catalogueNumber="OMS-"+String(index+1).padStart(3,"0");
  item.setAttribute("aria-label",(item.querySelector("b")?.textContent||"Archive file")+" — "+item.dataset.catalogueNumber);
 });

 /* A compact chapter status in the top bar complements the vertical rail. */
 const header=doc.querySelector("header .head");
 if(header&&!header.querySelector(".oa-live-chapter")){
  const chip=doc.createElement("div");chip.className="oa-live-chapter";
  chip.setAttribute("aria-live","polite");chip.setAttribute("aria-atomic","true");
  chip.innerHTML='<span class="oa-live-dot"></span><span class="oa-live-copy"></span>';
  const language=header.querySelector(".lang");
  header.insertBefore(chip,language||null);
  const copy=chip.querySelector(".oa-live-copy");
  let last="";
  function syncChapter(){
   const probe=window.scrollY+(doc.querySelector("header")?.getBoundingClientRect().height||0)+Math.max(120,innerHeight*.28);
   let current=sections[0];
   for(const section of sections){if(section.getBoundingClientRect().top+window.scrollY<=probe)current=section;else break;}
   if(window.scrollY+innerHeight>=doc.documentElement.scrollHeight-4)current=sections[sections.length-1];
   if(!current||current.id===last)return;
   last=current.id;
   const index=sections.indexOf(current),labels=chapterLabels[lang()];
   copy.textContent="RECORD "+folio(index)+"  /  "+(labels[index]||current.id).toUpperCase();
  }
  let queued=false;
  const request=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;syncChapter();});};
  window.addEventListener("scroll",request,{passive:true});
  window.addEventListener("resize",request);
  languageObserver.observe(root,{attributes:true,attributeFilter:["lang"]});
  syncChapter();
 }

 /* Keyboard chapter jumps: Alt+1…9; typing fields are never intercepted. */
 doc.addEventListener("keydown",event=>{
  const target=event.target;
  if(target&&(target.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(target.tagName)))return;
  if(!event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  if(/^[1-9]$/.test(event.key)){
   const section=sections[Number(event.key)-1];
   if(section&&window.showPage){event.preventDefault();window.showPage(section.id);}
  }
 });

 /* Make the document viewer dismissible by Escape and restore focus. */
 const modal=doc.getElementById("documentModal");
 if(modal){
  let opener=null;
  doc.addEventListener("click",event=>{
   const trigger=event.target.closest("[data-open-doc],.archive-open");
   if(trigger)opener=trigger;
  },true);
  doc.addEventListener("keydown",event=>{
   if(event.key!=="Escape"||modal.hidden)return;
   const close=modal.querySelector("#documentClose,button[aria-label='Close'],button[aria-label='閉じる']");
   if(close)close.click();
   else{modal.hidden=true;doc.body.style.overflow="";if(opener)opener.focus();}
  });
 }
})();
