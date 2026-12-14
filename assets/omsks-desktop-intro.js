/* Omsk desktop file-opening sequence — real folder navigation */
(function(){
 "use strict";
 const root=document.documentElement,boot=document.getElementById("boot"),list=document.getElementById("explorerFileList"),pathBar=document.getElementById("explorerPath"),footer=document.getElementById("fileAreaFooter"),open=document.getElementById("bootbtn"),skip=document.getElementById("bootskip"),percent=document.querySelector(".loading-percent");
 if(!boot||!list||!pathBar||!open)return;
 const copy={
  ko:{openFolder:"폴더 열기 ↗",openFile:"파일 열기 ↗",choose:"항목 선택",busy:"파일 확인 중…",folder:"폴더",file:"파일",none:"선택된 항목 없음",status:"항목을 선택해 주세요",location:"위치",verified:"검증됨"},
  en:{openFolder:"OPEN FOLDER ↗",openFile:"OPEN FILE ↗",choose:"SELECT AN ITEM",busy:"VERIFYING FILE…",folder:"Folder",file:"File",none:"No item selected",status:"Select an item to continue",location:"Location",verified:"Verified"},
  ja:{openFolder:"フォルダーを開く ↗",openFile:"ファイルを開く ↗",choose:"項目を選択",busy:"ファイルを確認中…",folder:"フォルダー",file:"ファイル",none:"項目が選択されていません",status:"項目を選択してください",location:"場所",verified:"検証済み"}
 };
 const t=()=>copy[root.lang]||copy.ko;
 const fs={
  "":[{name:"WEST_SIBERIA",kind:"folder",type:"File folder",size:"—",date:"11/30/1964",note:"WEST SIBERIAN ADMINISTRATIVE RECORDS",icon:"▧"}],
  "WEST_SIBERIA":[
   {name:"OMSK",kind:"folder",type:"File folder",size:"—",date:"11/30/1964",note:"CENTRAL ADMINISTRATIVE DISTRICT",icon:"▧"},
   {name:"REGIONAL_TRANSPORT",kind:"folder",type:"File folder",size:"—",date:"11/28/1964",note:"RAIL AND SUPPLY CORRIDORS",icon:"▧"},
   {name:"INDUSTRIAL_REGISTER",kind:"folder",type:"File folder",size:"—",date:"11/25/1964",note:"PRODUCTION AND FACILITIES",icon:"▧"}
  ],
  "WEST_SIBERIA/OMSK":[
   {name:"CENTRAL_ARCHIVE",kind:"folder",type:"File folder",size:"—",date:"11/30/1964",note:"OFFICIAL RECORDS AND PUBLIC INDEX",icon:"▧"},
   {name:"CITY_ADMINISTRATION",kind:"folder",type:"File folder",size:"—",date:"11/27/1964",note:"MUNICIPAL OFFICES",icon:"▧"},
   {name:"DISTRICT_OFFICES",kind:"folder",type:"File folder",size:"—",date:"11/26/1964",note:"TWELVE ADMINISTRATIVE DISTRICTS",icon:"▧"}
  ],
  "WEST_SIBERIA/OMSK/CENTRAL_ARCHIVE":[
   {name:"OMS-01_CENTRAL_ARCHIVE.html",kind:"file",type:"HTML Document",size:"322 KB",date:"11/30/1964",note:"OFFICIAL PUBLIC INDEX",icon:"HTML",id:"OMS-01 / PUBLIC"},
   {name:"00_READ_THIS_FIRST.txt",kind:"file",type:"Text Document",size:"4 KB",date:"11/29/1964",note:"WORKSTATION INSTRUCTIONS",icon:"TXT",id:"OMS-00 / NOTICE"},
   {name:"01_PUBLIC_REGISTER",kind:"folder",type:"File folder",size:"—",date:"11/28/1964",note:"PUBLIC RECORD INDEX",icon:"▧"},
   {name:"02_DISTRICT_LEDGER",kind:"folder",type:"File folder",size:"—",date:"11/26/1964",note:"TWELVE DISTRICT REGISTER",icon:"▧"},
   {name:"03_GOVERNMENT_BULLETINS",kind:"folder",type:"File folder",size:"—",date:"11/24/1964",note:"PUBLICATIONS AND NOTICES",icon:"▧"}
  ]
 };
 let folders=[],selected=null,busy=false,done=false,started=0,raf=0;
 const key=()=>folders.join("/");
 const location=()=> "C:\\"+folders.join("\\");
 function renderPath(){
  pathBar.textContent="";
  const rootButton=document.createElement("button");rootButton.type="button";rootButton.textContent="▣ C:\\";rootButton.addEventListener("click",()=>{folders=[];selected=null;render();});pathBar.appendChild(rootButton);
  folders.forEach((part,index)=>{const sep=document.createElement("span");sep.textContent="›";pathBar.appendChild(sep);const button=document.createElement("button");button.type="button";button.textContent=part;button.addEventListener("click",()=>{folders=folders.slice(0,index+1);selected=null;render();});pathBar.appendChild(button);});
 }
 function renderTree(){
  document.querySelectorAll("[data-tree]").forEach(node=>{const active=folders.includes(node.dataset.tree);node.classList.toggle("current",active);const mark=node.querySelector("span");if(mark)mark.textContent=active?"▾":"▸";});
 }
 function preview(item){
  const icon=document.getElementById("previewIcon"),name=document.getElementById("previewName"),type=document.getElementById("previewType"),loc=document.getElementById("previewLocation"),kind=document.getElementById("previewKind"),access=document.getElementById("previewAccess"),status=document.getElementById("previewStatus");
  if(!item){icon.textContent="DIR";name.textContent=t().none;type.textContent=t().status;loc.textContent=location();kind.textContent="—";access.textContent="LOCAL";status.textContent="AWAITING SELECTION";open.disabled=true;open.textContent=t().choose;return;}
  icon.textContent=item.icon;name.textContent=item.name;type.textContent=item.note;loc.textContent=location();kind.textContent=item.kind==="folder"?t().folder:t().file;access.textContent=item.kind==="folder"?"LOCAL":"OPEN COPY";status.textContent=item.kind==="folder"?"DIRECTORY FOUND":t().verified.toUpperCase();open.disabled=false;open.textContent=item.kind==="folder"?t().openFolder:t().openFile;
 }
 function select(item,row){selected=item;list.querySelectorAll(".archive-file").forEach(node=>{const active=node===row;node.classList.toggle("selected",active);node.setAttribute("aria-pressed",String(active));});preview(item);if(footer)footer.textContent=(fs[key()]||[]).length+" OBJECTS · 1 SELECTED · "+location();}
 function navigate(name){folders.push(name);selected=null;render();}
 function render(){
  renderPath();renderTree();list.textContent="";
  const entries=fs[key()]||[];
  entries.forEach(item=>{
   const row=document.createElement("button");row.type="button";row.className="archive-file";row.setAttribute("aria-pressed","false");row.dataset.kind=item.kind;
   const name=document.createElement("span");name.className="file-name";
   const icon=document.createElement("span");icon.className="file-document-icon";icon.textContent=item.icon;
   const title=document.createElement("span");const bold=document.createElement("b");bold.textContent=item.name;const small=document.createElement("small");small.textContent=item.note;title.append(bold,small);name.append(icon,title);
   const type=document.createElement("span");type.textContent=item.type;const size=document.createElement("span");size.textContent=item.size;const date=document.createElement("span");date.textContent=item.date;
   row.append(name,type,size,date);row.addEventListener("click",()=>select(item,row));row.addEventListener("dblclick",()=>{select(item,row);openSelected();});row.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();select(item,row);openSelected();}});
   list.appendChild(row);
  });
  if(footer)footer.textContent=entries.length+" OBJECTS · "+(selected?"1 SELECTED":"NO SELECTION")+" · "+location();
  preview(null);
 }
 function openSelected(){if(!selected||busy||done)return;if(selected.kind==="folder"){navigate(selected.name);return;}launch();}
 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);boot.classList.remove("opening");boot.classList.add("done");document.body.classList.add("archive-entered");window.scrollTo({top:0,behavior:"instant"});}
 function updatePercent(now){if(!busy)return;const p=Math.min(100,Math.floor((now-started)/17.2));if(percent)percent.textContent=p+"%";if(p<100)raf=requestAnimationFrame(updatePercent);}
 function launch(){if(busy||done)return;busy=true;boot.classList.add("opening");open.disabled=true;open.textContent=t().busy;started=performance.now();raf=requestAnimationFrame(updatePercent);window.setTimeout(finish,1900);}
 open.addEventListener("click",openSelected);
 if(skip)skip.addEventListener("click",()=>{if(done)return;busy=true;boot.classList.add("skip-opening");window.setTimeout(finish,260);});
 document.addEventListener("keydown",e=>{if(done)return;if(e.key==="Escape"){e.preventDefault();if(skip)skip.click();}else if(e.key==="Enter"&&e.target===document.body){e.preventDefault();openSelected();}});
 const observer=new MutationObserver(()=>{if(!busy&&!done)preview(selected);});observer.observe(root,{attributes:true,attributeFilter:["lang"]});
 render();
})();