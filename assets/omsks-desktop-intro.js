/* Omsk desktop file-opening sequence — localized, accessible folder navigation */
(function(){
 "use strict";
 const root=document.documentElement,boot=document.getElementById("boot"),list=document.getElementById("explorerFileList"),pathBar=document.getElementById("explorerPath"),footer=document.getElementById("fileAreaFooter"),open=document.getElementById("bootbtn"),guideOpen=document.getElementById("explorerGuideOpen"),skip=document.getElementById("bootskip"),percent=document.querySelector(".loading-percent");
 if(!boot||!list||!pathBar||!open)return;
 const locales={
  ko:{
   openFolder:"폴더 열기 ↗",openFile:"선택한 파일 열기 ↗",openArchive:"중앙 기록보관소 열기 ↗",choose:"선택된 항목 없음",busy:"기록 파일 확인 중…",folder:"폴더",file:"파일",record:"공개 문서",openRecord:"문서 열기 ↗",none:"선택된 항목 없음",status:"파일을 선택하면 열람 정보를 확인할 수 있습니다.",location:"위치",verified:"검증 완료",guideTitle:"중앙 기록보관소 접속 준비 완료",guideCopy:"중앙 공개 색인이 미리 선택되어 있습니다. 이 안내창의 열기 버튼을 누르면 기록보관소가 시작됩니다.",guideAction:"파일 선택 → 기록보관소 열기",
   top:"서시베리아 행정 전산망",workstation:"로컬 워크스테이션 / OMS-01",start:"시작",running:"CENTRAL_ARCHIVE.html — 선택됨",localSystem:"로컬 시스템",desktop:["내 컴퓨터","기록 드라이브","시민 공고","휴지통"],window:"파일 탐색기 — 중앙 기록보관소",menus:["파일","편집","보기","도구","도움말"],build:"기록보관소 워크스테이션 / 빌드 1964.11",address:"주소",go:"새로고침",folders:"폴더",system:"시스템 위치",recent:"최근 항목",starred:"즐겨찾기",columns:["이름","유형","크기","수정한 날짜"],footer:"폴더를 선택하여 계속하십시오 · 로컬 디스크 C:",details:"파일 정보",itemType:"항목 유형",access:"접근 권한",statusLabel:"상태",ready:"시스템 준비 완료",read:"로컬 기록 색인 / 읽기 전용",security:"보안 안내 / 팬메이드 세계관",skip:"[ 오프닝 건너뛰기 ]",loading:"기록 파일 여는 중",verifyLine:"로컬 기록 검증 중 / OMS-01",noSelection:"선택된 항목 없음",awaiting:"선택 대기 중",local:"로컬",openCopy:"열람용 사본",directory:"폴더 확인됨",fileReady:"열람 가능",objects:"항목",selected:"선택됨",noSelected:"선택 항목 없음",
   items:{
    WEST_SIBERIA:["파일 폴더","서시베리아 행정 기록"],OMSK:["파일 폴더","중앙 행정 구역"],CENTRAL_ARCHIVE:["파일 폴더","공식 기록 및 공개 색인"],REGIONAL_TRANSPORT:["파일 폴더","철도 및 보급 수송망"],INDUSTRIAL_REGISTER:["파일 폴더","산업 시설 및 생산 기록"],CITY_ADMINISTRATION:["파일 폴더","시 행정기관"],DISTRICT_OFFICES:["파일 폴더","12개 행정 구역"],"OMS-01_CENTRAL_ARCHIVE.html":["HTML 문서","중앙 기록보관소 공식 공개 색인"],"00_READ_THIS_FIRST.txt":["텍스트 문서","워크스테이션 이용 안내"],"01_PUBLIC_REGISTER":["파일 폴더","공개 기록 등록부"],"02_DISTRICT_LEDGER":["파일 폴더","12개 구역 행정 대장"],"03_GOVERNMENT_BULLETINS":["파일 폴더","정부 공보 및 시민 안내"]
   }
  },
  en:{
   openFolder:"OPEN FOLDER ↗",openFile:"OPEN SELECTED FILE ↗",openArchive:"OPEN CENTRAL ARCHIVE ↗",choose:"NO ITEM SELECTED",busy:"VERIFYING ARCHIVE FILE…",folder:"Folder",file:"File",record:"Public record",openRecord:"OPEN RECORD ↗",none:"No item selected",status:"Select a file to view its details.",location:"Location",verified:"Verified",guideTitle:"CENTRAL ARCHIVE IS READY",guideCopy:"The public index is already selected. Press the open button here or double-click the selected file to enter the archive.",guideAction:"SELECT FILE → OPEN ARCHIVE",
   top:"WEST SIBERIAN ADMINISTRATIVE NETWORK",workstation:"LOCAL WORKSTATION / OMS-01",start:"START",running:"CENTRAL_ARCHIVE.html — selected",localSystem:"LOCAL SYSTEM",desktop:["My Computer","Archive Drives","Public Notices","Recycle Bin"],window:"File Explorer — Central Records",menus:["File","Edit","View","Tools","Help"],build:"ARCHIVE WORKSTATION / BUILD 1964.11",address:"Address",go:"REFRESH",folders:"FOLDERS",system:"SYSTEM LOCATIONS",recent:"Recent Files",starred:"Starred",columns:["NAME","TYPE","SIZE","DATE MODIFIED"],footer:"SELECT A FOLDER TO CONTINUE · LOCAL DISK C:",details:"FILE DETAILS",itemType:"ITEM TYPE",access:"ACCESS",statusLabel:"STATUS",ready:"SYSTEM READY",read:"LOCAL ARCHIVE INDEX / READ ACCESS",security:"SECURITY NOTICE / FAN-MADE SETTING",skip:"[ SKIP INTRODUCTION ]",loading:"OPENING ARCHIVE FILE",verifyLine:"VERIFYING LOCAL RECORD / OMS-01",noSelection:"No item selected",awaiting:"AWAITING SELECTION",local:"LOCAL",openCopy:"OPEN COPY",directory:"DIRECTORY FOUND",fileReady:"VERIFIED",objects:"OBJECTS",selected:"SELECTED",noSelected:"NO SELECTION",
   items:{}
  },
  ja:{
   openFolder:"フォルダーを開く ↗",openFile:"選択したファイルを開く ↗",openArchive:"中央記録保管所を開く ↗",choose:"項目未選択",busy:"記録ファイルを確認中…",folder:"フォルダー",file:"ファイル",record:"公開文書",openRecord:"文書を開く ↗",none:"項目が選択されていません",status:"ファイルを選択すると情報が表示されます。",location:"場所",verified:"確認済み",guideTitle:"中央記録保管所への接続準備完了",guideCopy:"公開索引をあらかじめ選択しました。この案内の開くボタン、またはファイルのダブルクリックで記録保管所に入れます。",guideAction:"ファイル選択 → 保管所を開く",
   top:"西シベリア行政ネットワーク",workstation:"ローカル端末 / OMS-01",start:"スタート",running:"CENTRAL_ARCHIVE.html — 選択中",localSystem:"ローカルシステム",desktop:["マイコンピューター","記録ドライブ","市民向け告知","ごみ箱"],window:"ファイルエクスプローラー — 中央記録保管所",menus:["ファイル","編集","表示","ツール","ヘルプ"],build:"記録保管端末 / ビルド 1964.11",address:"アドレス",go:"更新",folders:"フォルダー",system:"システムの場所",recent:"最近使った項目",starred:"お気に入り",columns:["名前","種類","サイズ","更新日時"],footer:"フォルダーを選択してください · ローカルディスク C:",details:"ファイル情報",itemType:"項目の種類",access:"アクセス",statusLabel:"状態",ready:"システム準備完了",read:"ローカル記録索引 / 読み取り専用",security:"セキュリティ案内 / ファンメイド設定",skip:"[ イントロをスキップ ]",loading:"記録ファイルを開いています",verifyLine:"ローカル記録を確認中 / OMS-01",noSelection:"項目が選択されていません",awaiting:"選択待ち",local:"ローカル",openCopy:"閲覧用コピー",directory:"フォルダーを確認",fileReady:"確認済み",objects:"項目",selected:"選択中",noSelected:"未選択",
   items:{}
  }
 };
 const t=()=>locales[root.lang]||locales.ko;
 const fs={
  "":[{name:"WEST_SIBERIA",kind:"folder",date:"11/30/1964",icon:"▧"}],
  "WEST_SIBERIA":[
   {name:"OMSK",kind:"folder",date:"11/30/1964",icon:"▧"},
   {name:"REGIONAL_TRANSPORT",kind:"folder",date:"11/28/1964",icon:"▧"},
   {name:"INDUSTRIAL_REGISTER",kind:"folder",date:"11/25/1964",icon:"▧"}
  ],
  "WEST_SIBERIA/OMSK":[
   {name:"CENTRAL_ARCHIVE",kind:"folder",date:"11/30/1964",icon:"▧"},
   {name:"CITY_ADMINISTRATION",kind:"folder",date:"11/27/1964",icon:"▧"},
   {name:"DISTRICT_OFFICES",kind:"folder",date:"11/26/1964",icon:"▧"}
  ],
  "WEST_SIBERIA/OMSK/CENTRAL_ARCHIVE":[
   {name:"OMS-01_CENTRAL_ARCHIVE.html",kind:"file",date:"11/30/1964",size:"322 KB",icon:"HTML"},
   {name:"00_READ_THIS_FIRST.txt",kind:"file",date:"11/29/1964",size:"4 KB",icon:"TXT"},
   {name:"01_PUBLIC_REGISTER",kind:"folder",date:"11/28/1964",icon:"▧"},
   {name:"02_DISTRICT_LEDGER",kind:"folder",date:"11/26/1964",icon:"▧"},
   {name:"03_GOVERNMENT_BULLETINS",kind:"folder",date:"11/24/1964",icon:"▧"}
  ],
  "WEST_SIBERIA/REGIONAL_TRANSPORT":[
   {name:"TRN-044_RAIL_REGISTER.pdf",kind:"record",docId:"doc11",date:"11/30/1964",size:"18 KB",icon:"DOC",note:"Rail Operations and Freight Register"},
   {name:"URB-021_OMSK_RECONSTRUCTION.pdf",kind:"record",docId:"doc4",date:"11/27/1964",size:"22 KB",icon:"DOC",note:"Urban reconstruction report"}
  ],
  "WEST_SIBERIA/INDUSTRIAL_REGISTER":[
   {name:"IND-021_FACILITY_INSPECTION.pdf",kind:"record",docId:"doc14",date:"11/30/1964",size:"16 KB",icon:"DOC",note:"Industrial facilities inspection"},
   {name:"IND-008_MONTHLY_SUMMARY.pdf",kind:"record",docId:"doc7",date:"11/25/1964",size:"14 KB",icon:"DOC",note:"Monthly industrial summary"}
  ],
  "WEST_SIBERIA/OMSK/CITY_ADMINISTRATION":[
   {name:"ADM-019_DISTRICT_OFFICES.pdf",kind:"record",docId:"doc13",date:"11/29/1964",size:"13 KB",icon:"DOC",note:"District administrative offices"}
  ],
  "WEST_SIBERIA/OMSK/DISTRICT_OFFICES":[
   {name:"CIV-026_HEATING_NOTICE.pdf",kind:"record",docId:"doc12",date:"11/30/1964",size:"12 KB",icon:"DOC",note:"Heating and fuel allocation"},
   {name:"CIV-035_PUBLIC_SERVICES.pdf",kind:"record",docId:"doc15",date:"11/28/1964",size:"15 KB",icon:"DOC",note:"Schools and public health facilities"}
  ],
  "WEST_SIBERIA/OMSK/CENTRAL_ARCHIVE/01_PUBLIC_REGISTER":[
   {name:"HIST-001_STATE_FORMATION.pdf",kind:"record",docId:"doc1",date:"11/30/1964",size:"21 KB",icon:"DOC",note:"State formation overview"},
   {name:"GOV-030_PUBLIC_BULLETIN.pdf",kind:"record",docId:"doc2",date:"11/29/1964",size:"17 KB",icon:"DOC",note:"Great Trial public bulletin"},
   {name:"CIV-014_OMSK_CENTRAL_DISTRICT.pdf",kind:"record",docId:"doc3",date:"11/28/1964",size:"16 KB",icon:"DOC",note:"Civilian life in Omsk"},
   {name:"PER-001_KARBYSHEV.pdf",kind:"record",docId:"doc16",date:"11/27/1964",size:"14 KB",icon:"DOC",note:"Karbyshev personnel record"},
   {name:"PER-002_YAZOV.pdf",kind:"record",docId:"doc17",date:"11/27/1964",size:"14 KB",icon:"DOC",note:"Yazov personnel record"},
   {name:"PER-010_OFFICERS_REGISTER.pdf",kind:"record",docId:"doc18",date:"11/26/1964",size:"15 KB",icon:"DOC",note:"Senior officers register"}
  ],
  "WEST_SIBERIA/OMSK/CENTRAL_ARCHIVE/02_DISTRICT_LEDGER":[
   {name:"ADM-019_DISTRICT_OFFICES.pdf",kind:"record",docId:"doc13",date:"11/30/1964",size:"13 KB",icon:"DOC",note:"District administrative offices"},
   {name:"CIV-026_HEATING_NOTICE.pdf",kind:"record",docId:"doc12",date:"11/30/1964",size:"12 KB",icon:"DOC",note:"Heating and fuel allocation"},
   {name:"CIV-035_PUBLIC_SERVICES.pdf",kind:"record",docId:"doc15",date:"11/28/1964",size:"15 KB",icon:"DOC",note:"Schools and public health facilities"},
   {name:"URB-021_OMSК_RECONSTRUCTION.pdf",kind:"record",docId:"doc4",date:"11/27/1964",size:"22 KB",icon:"DOC",note:"Urban reconstruction report"}
  ],
  "WEST_SIBERIA/OMSK/CENTRAL_ARCHIVE/03_GOVERNMENT_BULLETINS":[
   {name:"TRN-044_RAIL_REGISTER.pdf",kind:"record",docId:"doc11",date:"11/30/1964",size:"18 KB",icon:"DOC",note:"Rail operations and freight register"},
   {name:"PUB-047_CENTRAL_BULLETIN.pdf",kind:"record",docId:"doc10",date:"11/30/1964",size:"20 KB",icon:"DOC",note:"West Siberian Central Bulletin"},
   {name:"CIV-026_HEATING_NOTICE.pdf",kind:"record",docId:"doc12",date:"11/30/1964",size:"12 KB",icon:"DOC",note:"Heating and fuel allocation"}
  ],
  "VIEWS":[{name:"RECENT",kind:"folder",date:"11/30/1964",icon:"▧"},{name:"STARRED",kind:"folder",date:"11/30/1964",icon:"▧"}],
  "RECYCLE_BIN":[],
  "VIEWS/RECENT":[],
  "VIEWS/STARRED":[]
 };
 let folders=["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE"],selected=null,busy=false,done=false,started=0,raf=0;
 const backStack=[],forwardStack=[];
 const key=()=>folders.join("/");
 const location=()=>"C:\\"+folders.join("\\");
 function localize(item){
  const entry=t().items[item.name]||null;
  const language=["ko","en","ja"].includes(root.lang)?root.lang:"ko";
  const documentRecord=item.kind==="record"&&item.docId&&window.archiveDocuments
   ?((window.archiveDocuments[language]&&window.archiveDocuments[language][item.docId])||(window.archiveDocuments.ko&&window.archiveDocuments.ko[item.docId])):null;
  const defaults=item.kind==="folder"?[t().folder,item.name.replaceAll("_"," ")] : item.kind==="record"?[t().record,documentRecord?documentRecord[1]:(item.note||item.name)] : [item.name.endsWith(".html")?(root.lang==="ko"?"HTML 문서":root.lang==="ja"?"HTML文書":"HTML Document"):(root.lang==="ko"?"텍스트 문서":root.lang==="ja"?"テキスト文書":"Text Document"),item.name];
  return {...item,type:entry?entry[0]:defaults[0],note:entry?entry[1]:defaults[1]};
 }
 function setText(selector,value){const el=document.querySelector(selector);if(el)el.textContent=value;}
 function setPath(next,remember=true){
  const normalized=Array.isArray(next)?next.slice():[];
  if(remember&&normalized.join("/")!==folders.join("/")){backStack.push(folders.slice());forwardStack.length=0;}
  folders=normalized;selected=null;render();syncHistoryButtons();
 }
 function syncHistoryButtons(){
  const back=document.querySelector('[data-explorer-action="back"]'),forward=document.querySelector('[data-explorer-action="forward"]');
  if(back){back.disabled=!backStack.length;back.classList.toggle("muted",back.disabled);}
  if(forward){forward.disabled=!forwardStack.length;forward.classList.toggle("muted",forward.disabled);}
 }
 function setTail(selector,value){const el=document.querySelector(selector);if(!el)return;const node=Array.from(el.childNodes).find(n=>n.nodeType===Node.TEXT_NODE);if(node)node.nodeValue=" "+value;}
 function applyLocale(){
  const w=t();
  setText(".desktop-topbar > span:nth-child(2)",w.top);
  setTail(".desktop-top-status",w.workstation);
  setText(".desktop-icon:nth-child(1) > span:last-child",w.desktop[0]);
  setText(".desktop-icon:nth-child(2) > span:last-child",w.desktop[1]);
  setText(".desktop-icon:nth-child(3) > span:last-child",w.desktop[2]);
  setText(".desktop-icon:nth-child(4) > span:last-child",w.desktop[3]);
  document.querySelectorAll("[data-desktop-action]").forEach((button,index)=>button.setAttribute("aria-label",w.desktop[index]||""));
  const windowLabels=root.lang==="en"?["Minimize window","Maximize or restore window","Close window"]:root.lang==="ja"?["ウィンドウを最小化","ウィンドウを最大化または復元","ウィンドウを閉じる"]:["창 최소화","창 최대화 또는 복원","창 닫기"];
  document.querySelectorAll("[data-window-action]").forEach(button=>{
   const index=["minimize","maximize","close"].indexOf(button.dataset.windowAction);
   if(index>=0)button.setAttribute("aria-label",windowLabels[index]);
  });
  const win=document.getElementById("explorerWindow");if(win)win.setAttribute("aria-label",w.window);
  const shell=document.getElementById("desktopShell");if(shell)shell.setAttribute("aria-label",w.top);
  const icons=document.querySelector(".desktop-icons");if(icons)icons.setAttribute("aria-label",root.lang==="ko"?"바탕화면 바로가기":root.lang==="ja"?"デスクトップのショートカット":"Desktop shortcuts");
  setText(".explorer-title > span:last-child",w.window);
  setText("#explorerGuideTitle",w.guideTitle);setText("#explorerGuideCopy",w.guideCopy);setText("#explorerGuideAction",w.guideAction);
  const toolLabels={back:root.lang==="ko"?"이전 폴더":root.lang==="ja"?"前のフォルダー":"Back",forward:root.lang==="ko"?"다음 폴더":root.lang==="ja"?"次のフォルダー":"Forward",up:root.lang==="ko"?"상위 폴더":root.lang==="ja"?"上のフォルダー":"Up",refresh:root.lang==="ko"?"현재 폴더 새로고침":root.lang==="ja"?"現在のフォルダーを更新":"Refresh folder"};
  document.querySelectorAll("[data-explorer-action]").forEach(button=>button.setAttribute("aria-label",toolLabels[button.dataset.explorerAction]||""));
  document.querySelectorAll("[data-explorer-menu]").forEach((el,i)=>{if(w.menus[i])el.textContent=w.menus[i];});
  setText(".explorer-menubar-right",w.build);setText(".path-label",w.address);setText(".toolbar-go",w.go);
  setText(".sidebar-heading",w.folders);
  const sideHeads=document.querySelectorAll(".explorer-sidebar .sidebar-heading");if(sideHeads[1])sideHeads[1].textContent=w.system;
  const tree=document.querySelectorAll(".explorer-sidebar .tree-item");
  if(tree[0])tree[0].lastChild.nodeValue=" "+(root.lang==="en"?"Workstation":root.lang==="ja"?"ワークステーション":"워크스테이션");
  if(tree[1])tree[1].lastChild.nodeValue=" "+(root.lang==="en"?"Local Disk (C:)":root.lang==="ja"?"ローカルディスク (C:)":"로컬 디스크 (C:)");
  const recentNode=document.querySelector('[data-explorer-view="recent"]');
  const starredNode=document.querySelector('[data-explorer-view="starred"]');
  if(recentNode)recentNode.lastChild.nodeValue=" "+w.recent;
  if(starredNode)starredNode.lastChild.nodeValue=" "+w.starred;
  document.querySelectorAll(".file-area-heading span").forEach((el,i)=>{if(w.columns[i])el.textContent=w.columns[i];});
  setText(".explorer-preview .preview-heading",w.details);
  const dts=document.querySelectorAll(".explorer-preview dt");[w.location,w.itemType,w.access,w.statusLabel].forEach((v,i)=>{if(dts[i])dts[i].textContent=v;});
  const status=document.querySelector(".explorer-statusbar span:first-child");if(status)setTail(".explorer-statusbar span:first-child",w.ready);
  const statusParts=document.querySelectorAll(".explorer-statusbar span");if(statusParts[1])statusParts[1].textContent=w.read;
  const notice=document.querySelector(".notice-heading span:first-child");if(notice)notice.textContent=w.security;
  if(skip)skip.textContent=w.skip;
  const restoreCopy=document.getElementById("explorerRestoreCopy"),restoreButton=document.getElementById("explorerRestoreButton");
  if(restoreCopy)restoreCopy.textContent=root.lang==="en"?"The Explorer window is closed.":root.lang==="ja"?"エクスプローラーは閉じています。":"탐색기 창이 닫혔습니다.";
  if(restoreButton)restoreButton.textContent=root.lang==="en"?"RESTORE WINDOW":root.lang==="ja"?"ウィンドウを復元":"창 다시 열기";
  setText(".loading-title",w.loading);setText(".loading-subtitle",w.verifyLine);
  setTail(".taskbar-start",w.start);setTail(".taskbar-running",w.running);setText(".taskbar-clock span",w.localSystem);
  if(!busy&&!done)preview(selected?localize(selected):null);
  if(!busy&&!done)render();
 }
 function renderPath(){
  pathBar.textContent="";
  const rootButton=document.createElement("button");rootButton.type="button";rootButton.textContent="▣ C:\\";rootButton.addEventListener("click",()=>setPath([]));pathBar.appendChild(rootButton);
  folders.forEach((part,index)=>{const sep=document.createElement("span");sep.textContent="›";pathBar.appendChild(sep);const button=document.createElement("button");button.type="button";button.textContent=part;button.addEventListener("click",()=>setPath(folders.slice(0,index+1)));pathBar.appendChild(button);});
 }
 function renderTree(){
  document.querySelectorAll("[data-tree]").forEach(node=>{
   const destination=treePaths[node.dataset.tree];
   const currentPath=folders.join("/");
   const destinationPath=destination&&destination.join("/");
   const active=destination?currentPath===destinationPath||currentPath.startsWith(destinationPath+"/"):folders.includes(node.dataset.tree);
   node.classList.toggle("current",active);
   const mark=node.querySelector("span");if(mark)mark.textContent=active?"▾":"▸";
  });
 }
 function preview(item){
  const icon=document.getElementById("previewIcon"),name=document.getElementById("previewName"),type=document.getElementById("previewType"),loc=document.getElementById("previewLocation"),kind=document.getElementById("previewKind"),access=document.getElementById("previewAccess"),status=document.getElementById("previewStatus");
  if(!item){icon.textContent="DIR";name.textContent=t().none;type.textContent=t().status;loc.textContent=location();kind.textContent="—";access.textContent=t().local;status.textContent=t().awaiting;open.disabled=true;open.textContent=t().choose;if(guideOpen){guideOpen.disabled=true;guideOpen.textContent=t().choose;}return;}
  icon.textContent=item.icon;name.textContent=item.name;type.textContent=item.note;loc.textContent=location();kind.textContent=item.kind==="folder"?t().folder:item.kind==="record"?t().record:t().file;access.textContent=item.kind==="folder"?t().local:t().openCopy;status.textContent=item.kind==="folder"?t().directory:t().fileReady;const actionLabel=item.kind==="folder"?t().openFolder:item.kind==="record"?t().openRecord:(item.name==="OMS-01_CENTRAL_ARCHIVE.html"?t().openArchive:t().openFile);open.disabled=false;open.textContent=actionLabel;if(guideOpen){guideOpen.disabled=false;guideOpen.textContent=actionLabel;}
 }
 function select(item,row){
  selected=item;list.querySelectorAll(".archive-file").forEach(node=>{const active=node===row;node.classList.toggle("selected",active);node.setAttribute("aria-pressed",String(active));});
  preview(localize(item));if(footer)footer.textContent=(fs[key()]||[]).length+" "+t().objects+" · 1 "+t().selected+" · "+location();
 }
 function navigate(name){setPath([...folders,name]);}
 function render(){
  renderPath();renderTree();list.textContent="";
  const entries=fs[key()]||[];
  entries.forEach(raw=>{
   const item=localize(raw);
   const row=document.createElement("button");row.type="button";row.className="archive-file";row.setAttribute("aria-pressed","false");row.dataset.kind=item.kind;row.dataset.filename=item.name;
   const name=document.createElement("span");name.className="file-name";
   const icon=document.createElement("span");icon.className="file-document-icon";icon.textContent=item.icon;
   const title=document.createElement("span");const bold=document.createElement("b");bold.textContent=item.name;const small=document.createElement("small");small.textContent=item.note;title.append(bold,small);name.append(icon,title);
   const type=document.createElement("span");type.textContent=item.type;const size=document.createElement("span");size.textContent=item.size||"—";const date=document.createElement("span");date.textContent=item.date;
   row.append(name,type,size,date);row.addEventListener("click",()=>select(raw,row));row.addEventListener("dblclick",()=>{select(raw,row);open.click();});row.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();select(raw,row);open.click();}});
   list.appendChild(row);
  });
  if(selected){const selectedRow=list.querySelector('[data-filename="'+CSS.escape(selected.name)+'"]');if(selectedRow){selectedRow.classList.add("selected");selectedRow.setAttribute("aria-pressed","true");}preview(localize(selected));if(footer)footer.textContent=entries.length+" "+t().objects+" · 1 "+t().selected+" · "+location();}
  else{
   const preferred=key()==="WEST_SIBERIA/OMSK/CENTRAL_ARCHIVE"?entries.find(item=>item.kind==="file"&&item.name==="OMS-01_CENTRAL_ARCHIVE.html"):null;
   if(preferred){const row=list.querySelector('[data-filename="'+CSS.escape(preferred.name)+'"]');selected=preferred;select(preferred,row);}
   else{if(footer)footer.textContent=entries.length+" "+t().objects+" · "+t().noSelected+" · "+location();preview(null);}
  }
 }
 function openSelected(){if(!selected||busy||done)return;if(selected.kind==="folder"){navigate(selected.name);return;}if(selected.kind==="record"){if(typeof window.openArchiveDocument==="function"){const row=list.querySelector('[data-filename="'+CSS.escape(selected.name)+'"]');window.openArchiveDocument(selected.docId,row||open);return;}launch();return;}launch();}
 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);boot.classList.remove("opening");boot.classList.add("done");document.body.classList.add("archive-entered");window.scrollTo({top:0,behavior:"instant"});}
 function updatePercent(now){if(!busy)return;const p=Math.min(100,Math.floor((now-started)/17.2));if(percent)percent.textContent=p+"%";if(p<100)raf=requestAnimationFrame(updatePercent);}
 function launch(){if(busy||done)return;busy=true;boot.classList.add("opening");open.disabled=true;open.textContent=t().busy;if(guideOpen){guideOpen.disabled=true;guideOpen.textContent=t().busy;}started=performance.now();raf=requestAnimationFrame(updatePercent);window.setTimeout(finish,1900);}
 /* Folder tree, address bar and navigation controls are all functional. */
 const treePaths={ROOT:[],LOCAL_DISK:[],WEST_SIBERIA:["WEST_SIBERIA"],OMSK:["WEST_SIBERIA","OMSK"],CENTRAL_ARCHIVE:["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE"],REGIONAL_TRANSPORT:["WEST_SIBERIA","REGIONAL_TRANSPORT"],INDUSTRIAL_REGISTER:["WEST_SIBERIA","INDUSTRIAL_REGISTER"],CITY_ADMINISTRATION:["WEST_SIBERIA","OMSK","CITY_ADMINISTRATION"],DISTRICT_OFFICES:["WEST_SIBERIA","OMSK","DISTRICT_OFFICES"],PUBLIC_RECORDS:["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE","01_PUBLIC_REGISTER"],ADMINISTRATION:["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE","02_DISTRICT_LEDGER"],GOVERNMENT_BULLETINS:["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE","03_GOVERNMENT_BULLETINS"]};
 document.querySelectorAll("[data-tree]").forEach(node=>{
  node.setAttribute("role","button");node.tabIndex=0;
  const jump=()=>setPath(treePaths[node.dataset.tree]||[]);
  node.addEventListener("click",jump);
  node.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();jump();}});
 });
 /* Desktop shortcuts now open real directories and records. */
 function restoreExplorer(){
  const win=document.getElementById("explorerWindow"),notice=document.getElementById("explorerRestoreNotice");
  if(win){win.classList.remove("is-minimized","is-closed","is-maximized");win.hidden=false;}
  if(notice)notice.hidden=true;
 }
 document.querySelectorAll("[data-desktop-action]").forEach(button=>{
  button.setAttribute("role","button");button.tabIndex=0;
  const activate=()=>{
   restoreExplorer();
   const action=button.dataset.desktopAction;
   if(action==="computer")setPath([]);
   else if(action==="drives")setPath(["WEST_SIBERIA"]);
   else if(action==="public")setPath(["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE","03_GOVERNMENT_BULLETINS"]);
   else if(action==="recycle")setPath(["RECYCLE_BIN"]);
  };
  button.addEventListener("click",activate);
  button.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();activate();}});
 });
 document.querySelectorAll("[data-explorer-view]").forEach(node=>{
  node.setAttribute("role","button");node.tabIndex=0;
  const openView=()=>{
   const view=node.dataset.explorerView,storageKey=view==="recent"?"omsks_archive_recent":"omsks_archive_favorites";
   let ids=[];try{const raw=JSON.parse(localStorage.getItem(storageKey)||"[]");if(Array.isArray(raw))ids=raw;}catch(error){}
   const lang=["ko","en","ja"].includes(root.lang)?root.lang:"ko";
   const documents=window.archiveDocuments||{};
   fs["VIEWS/"+(view==="recent"?"RECENT":"STARRED")]=ids.map(id=>{
    const d=(documents[lang]&&documents[lang][id])||(documents.ko&&documents.ko[id]);
    return d?{name:d[0]+"_"+d[1].replace(/[^\p{L}\p{N}]+/gu,"_")+".pdf",kind:"record",docId:id,date:"11/30/1964",size:"—",icon:"DOC",note:d[1]}:null;
   }).filter(Boolean);
   setPath(["VIEWS",view==="recent"?"RECENT":"STARRED"]);
  };
  node.addEventListener("click",openView);
  node.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();openView();}});
 });
 const explorerWindow=document.getElementById("explorerWindow");
 let restoreNotice=document.getElementById("explorerRestoreNotice");
 if(!restoreNotice&&explorerWindow){
  restoreNotice=document.createElement("div");restoreNotice.id="explorerRestoreNotice";restoreNotice.className="explorer-restore-notice";restoreNotice.hidden=true;
  const label=document.createElement("span");label.id="explorerRestoreCopy";
  const restore=document.createElement("button");restore.type="button";restore.id="explorerRestoreButton";
  restore.addEventListener("click",restoreExplorer);restoreNotice.append(label,restore);explorerWindow.parentElement.appendChild(restoreNotice);
  if(typeof applyLocale==="function")applyLocale();
 }
 document.querySelectorAll("[data-window-action]").forEach(button=>button.addEventListener("click",()=>{
  if(!explorerWindow)return;
  const action=button.dataset.windowAction;
  if(action==="minimize"){explorerWindow.classList.add("is-minimized");explorerWindow.hidden=true;if(restoreNotice)restoreNotice.hidden=false;}
  else if(action==="maximize")explorerWindow.classList.toggle("is-maximized");
  else if(action==="restore")explorerWindow.classList.remove("is-maximized");
  else if(action==="close"){explorerWindow.classList.add("is-closed");explorerWindow.hidden=true;if(restoreNotice)restoreNotice.hidden=false;}
 }));
 /* Explorer menu commands have visible, useful outcomes. */
 const explorerMenus=document.querySelectorAll("[data-explorer-menu]");
 const explorerGuide=document.querySelector(".explorer-guide");
 const explorerPreview=document.querySelector(".explorer-preview");
 const explorerWindowForMenus=document.getElementById("explorerWindow");
 explorerMenus.forEach(button=>{
  button.addEventListener("click",async()=>{
   const action=button.dataset.explorerMenu;
   if(action==="file"){openSelected();return;}
   if(action==="edit"){
    const value=location();
    let copied=false;
    try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(value);copied=true;}}catch(error){}
    if(!copied){
     const area=document.createElement("textarea");area.value=value;area.setAttribute("readonly","");area.style.position="fixed";area.style.opacity="0";
     document.body.appendChild(area);area.select();try{copied=document.execCommand("copy");}catch(error){}area.remove();
    }
    if(footer)footer.textContent=copied?(root.lang==="en"?"PATH COPIED: ":root.lang==="ja"?"パスをコピー: ":"경로 복사됨: ")+value:(root.lang==="en"?"CURRENT PATH: ":root.lang==="ja"?"現在のパス: ":"현재 경로: ")+value;
   }else if(action==="view"){
    if(explorerWindowForMenus){
     const show=explorerWindowForMenus.classList.contains("preview-hidden");
     explorerWindowForMenus.classList.toggle("preview-hidden",!show);
     explorerWindowForMenus.classList.toggle("preview-visible",show);
    }
    button.setAttribute("aria-pressed",String(!!(explorerWindowForMenus&&explorerWindowForMenus.classList.contains("preview-visible"))));
   }else if(action==="tools"){
    if(explorerWindowForMenus){explorerWindowForMenus.hidden=false;explorerWindowForMenus.classList.remove("is-minimized","is-closed");}
    setPath(["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE"]);
   }else if(action==="help"){
    if(explorerGuide){explorerGuide.hidden=!explorerGuide.hidden;if(!explorerGuide.hidden){const guideButton=document.getElementById("explorerGuideOpen");if(guideButton)guideButton.focus();}}
   }
  });
 });
 document.querySelectorAll("[data-taskbar-action]").forEach(button=>button.addEventListener("click",()=>{
  const win=document.getElementById("explorerWindow"),notice=document.getElementById("explorerRestoreNotice");
  if(win){win.hidden=false;win.classList.remove("is-minimized","is-closed");}
  if(notice)notice.hidden=true;
  if(button.dataset.taskbarAction==="start")setPath([]);
  else setPath(["WEST_SIBERIA","OMSK","CENTRAL_ARCHIVE"]);
 }));
 document.querySelectorAll("[data-tree-root]").forEach(node=>{
  node.setAttribute("role","button");node.tabIndex=0;
  const reset=()=>setPath([]);
  node.addEventListener("click",reset);
  node.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();reset();}});
 });
 
 document.querySelectorAll("[data-explorer-action]").forEach(button=>button.addEventListener("click",()=>{
  const action=button.dataset.explorerAction;
  if(action==="back"&&backStack.length){forwardStack.push(folders.slice());folders=backStack.pop();selected=null;render();syncHistoryButtons();}
  else if(action==="forward"&&forwardStack.length){backStack.push(folders.slice());folders=forwardStack.pop();selected=null;render();syncHistoryButtons();}
  else if(action==="up"&&folders.length)setPath(folders.slice(0,-1));
  else if(action==="refresh"){render();}
 }));
 open.addEventListener("click",openSelected);if(guideOpen)guideOpen.addEventListener("click",()=>open.click());
 if(skip)skip.addEventListener("click",()=>{if(done)return;busy=true;boot.classList.add("skip-opening");window.setTimeout(finish,260);});
 document.addEventListener("keydown",e=>{if(done)return;if(e.key==="Escape"){e.preventDefault();if(skip)skip.click();}else if(e.key==="Enter"&&e.target===document.body){e.preventDefault();openSelected();}});
 const observer=new MutationObserver(()=>{applyLocale();});
 observer.observe(root,{attributes:true,attributeFilter:["lang"]});
 applyLocale();render();syncHistoryButtons();
})();