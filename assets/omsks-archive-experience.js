/* Daily registry desk: localized briefings, section routes and restrained card motion. */
(function(){
 "use strict";
 const root=document.documentElement,desk=document.getElementById("dailyDesk");
 if(!desk)return;
 const copy={
  ko:{
   kicker:"DAILY ADMINISTRATION / 1964.11.30",title:"도시가 멈추지 않도록",intro:"중앙 기록망에 접수된 공개 행정 요약과 지역별 전달 사항입니다. 아래 지표는 세계관 연출을 위한 가상 기록값입니다.",seal:"공개 요약본",
   briefHead:"일일 상황 보고 / OMSK-01",updated:"최종 접수 06:00",briefLabel:"공개 공보 / 부문별 보고",
   tabs:{transport:"수송",industry:"산업",civilian:"시민 생활"},
   briefs:{
    transport:{code:"TRN-044 / PUBLIC NOTICE",title:"철도 수송표 일부 조정",body:"이실쿨 방면 화물 편성의 연결 시간이 변경되었습니다. 민간 승객은 각 역의 게시 공고를 확인하고, 공공 운송은 개정된 시간표에 따릅니다.",state:"수송 상황: 조정 중",metrics:["철도 운행표","지역 공지","일일 접수"]},
    industry:{code:"IND-021 / FACILITY REPORT",title:"공장 정비 일정 재편",body:"옴스크와 칼라친스크의 정비 부서는 동절기 설비 점검표를 갱신했습니다. 생산 현황은 각 시설의 일일 보고서로 취합되며, 정비 완료 여부는 별도 확인이 필요합니다.",state:"산업 상황: 점검 진행",metrics:["시설 점검","생산 기록","정비 보고"]},
    civilian:{code:"CIV-018 / RESIDENT NOTICE",title:"주거 구역 난방 안내",body:"중앙 주거 구역의 공공 난방 접수 창구가 운영됩니다. 각 구역 관리소는 공급 일정 변경을 게시판에 알리고, 시민 문의는 민원 창구에서 접수합니다.",state:"시민 안내: 공지 중",metrics:["주거 관리","공공 안내","민원 접수"]}
   },
   supplyHead:"공공 물자 등록부",supplyMeta:"가상 행정 지표 / 공개 열람용",supplyNote:"표시 막대는 실제 통계가 아닌 팬메이드 설정용 지표입니다.",
   supplyLabels:["난방 연료 배정","생활필수품 공급","산업 설비 정비"],supplyStates:["관리 중","배급 조정","점검 진행"],
   routeTitle:"서시베리아 행정 연결망",routeMeta:"지역 기록으로 이동",routeNames:["옴스크","칼라친스크","이실쿨","타라"],routeKinds:["중앙 행정","산업 구역","수송 회랑","주거 지역"],
   activityTitle:"일일 접수 기록",activityMeta:"1964.11.30 / 발췌",
   events:[
    ["06:10","중앙 등록부 갱신","공개 문서 색인과 부서별 접수 번호가 정리되었습니다."],
    ["08:35","지역 사무소 회람","주거 및 공공시설 관련 안내가 각 구역에 전달되었습니다."],
    ["11:20","수송국 정기 보고","철도 운행 변경 사항이 중앙 기록망에 반영되었습니다."]
   ]
  },
  en:{
   kicker:"DAILY ADMINISTRATION / 1964.11.30",title:"Keeping the city in motion",intro:"Public administrative summaries and regional notices received by the central network. The indicators below are fictional values for this setting.",seal:"PUBLIC SUMMARY",
   briefHead:"DAILY SITUATION REPORT / OMSK-01",updated:"LAST RECEIVED 06:00",briefLabel:"PUBLIC BULLETIN / DEPARTMENTAL REPORT",
   tabs:{transport:"Transport",industry:"Industry",civilian:"Civilian"},
   briefs:{
    transport:{code:"TRN-044 / PUBLIC NOTICE",title:"Rail timetable partially revised",body:"Freight connections toward Isilkul have been rescheduled. Civilian passengers should consult station notices; public transport follows the revised timetable.",state:"Transport status: adjusted",metrics:["Rail timetable","Regional notice","Daily intake"]},
    industry:{code:"IND-021 / FACILITY REPORT",title:"Factory maintenance schedule revised",body:"Maintenance offices in Omsk and Kalachinsk have updated winter equipment inspections. Output is compiled from daily facility reports; completion requires separate confirmation.",state:"Industry status: inspection underway",metrics:["Facility inspection","Production register","Maintenance report"]},
    civilian:{code:"CIV-018 / RESIDENT NOTICE",title:"Heating guidance for residential districts",body:"Public heating service desks are operating in the central residential districts. Local offices post schedule changes, while resident inquiries are accepted at municipal counters.",state:"Civilian notice: posted",metrics:["Housing office","Public guidance","Petitions desk"]}
   },
   supplyHead:"PUBLIC SUPPLY REGISTER",supplyMeta:"FICTIONAL ADMINISTRATIVE INDEX",supplyNote:"Bars are illustrative values for this fan-made setting, not real statistics.",
   supplyLabels:["Heating fuel allocation","Essential goods supply","Industrial maintenance"],supplyStates:["Managed","Distribution adjusted","Inspection underway"],
   routeTitle:"WEST SIBERIAN ADMINISTRATIVE NETWORK",routeMeta:"OPEN REGIONAL DOSSIER",routeNames:["Omsk","Kalachinsk","Isilkul","Tara"],routeKinds:["Central office","Industrial zone","Transport corridor","Residential area"],
   activityTitle:"DAILY INTAKE LOG",activityMeta:"1964.11.30 / EXCERPT",
   events:[
    ["06:10","Central index updated","Public document index and departmental intake references were reconciled."],
    ["08:35","Regional office circular","Notices concerning housing and public facilities were distributed to local districts."],
    ["11:20","Transport office report","Rail schedule revisions were entered into the central registry."]
   ]
  },
  ja:{
   kicker:"日次行政記録 / 1964.11.30",title:"都市の日常を止めないために",intro:"中央記録網に受理された公開行政概要と地域別連絡事項です。以下の指標は世界観演出用の架空データです。",seal:"公開要約",
   briefHead:"日次状況報告 / OMSK-01",updated:"最終受理 06:00",briefLabel:"公開公報 / 部門別報告",
   tabs:{transport:"輸送",industry:"産業",civilian:"市民生活"},
   briefs:{
    transport:{code:"TRN-044 / 公開通知",title:"鉄道運行表の一部変更",body:"イシリクリ方面の貨物列車の接続時刻が変更されました。一般乗客は各駅の掲示を確認し、公共輸送は改訂時刻表に従ってください。",state:"輸送状況：調整中",metrics:["鉄道時刻表","地域通知","日次受付"]},
    industry:{code:"IND-021 / 設備報告",title:"工場整備日程の再編",body:"オムスクとカラチンスクの整備部門は冬季設備点検表を更新しました。生産状況は各施設の日次報告で集計され、完了状況は別途確認が必要です。",state:"産業状況：点検中",metrics:["設備点検","生産記録","整備報告"]},
    civilian:{code:"CIV-018 / 住民通知",title:"住宅区域の暖房案内",body:"中央住宅区域の公共暖房窓口が運営されています。各区域の管理所は供給日程の変更を掲示し、市民からの問い合わせは行政窓口で受け付けます。",state:"市民案内：掲示中",metrics:["住宅管理","公共案内","請願受付"]}
   },
   supplyHead:"公共物資登録簿",supplyMeta:"架空の行政指標 / 公開閲覧用",supplyNote:"表示バーは実際の統計ではなく、ファンメイド設定用の指標です。",
   supplyLabels:["暖房燃料の割当","生活必需品の供給","産業設備の整備"],supplyStates:["管理中","配給調整","点検中"],
   routeTitle:"西シベリア行政連絡網",routeMeta:"地域記録へ移動",routeNames:["オムスク","カラチンスク","イシリク","タラ"],routeKinds:["中央行政","工業区域","輸送回廊","住宅区域"],
   activityTitle:"日次受付記録",activityMeta:"1964.11.30 / 抄録",
   events:[
    ["06:10","中央索引を更新","公開文書索引と部門別受付番号を整理しました。"],
    ["08:35","地域事務所回覧","住宅および公共施設に関する案内を各区域へ伝達しました。"],
    ["11:20","輸送局定期報告","鉄道運行の変更事項を中央記録網に反映しました。"]
   ]
  }
 };
 const $=id=>desk.querySelector("#"+id);
 const tabs=Array.from(desk.querySelectorAll("[data-oa-desk-tab]"));
 let selected="transport";
 function current(){return copy[["ko","en","ja"].includes(root.lang)?root.lang:"ko"];}
 function setBrief(){
  const w=current(),b=w.briefs[selected];
  $("oaBriefCode").textContent=b.code;$("oaBriefTitle").textContent=b.title;$("oaBriefBody").textContent=b.body;$("oaBriefState").textContent=b.state;
  $("oaBriefMetrics").textContent="";
  b.metrics.forEach(item=>{const node=document.createElement("span");node.textContent=item;$("oaBriefMetrics").appendChild(node);});
  tabs.forEach(button=>{const active=button.dataset.oaDeskTab===selected;button.setAttribute("aria-selected",String(active));button.tabIndex=active?0:-1;button.textContent=w.tabs[button.dataset.oaDeskTab];});
 }
 function localize(){
  const w=current();
  desk.querySelectorAll("[data-oa-copy]").forEach(node=>{const key=node.dataset.oaCopy;if(w[key])node.textContent=w[key];});
  $("oaSupplyLabels").textContent="";
  w.supplyLabels.forEach((name,index)=>{
   const row=document.createElement("div");row.className="oa-supply-row";
   const label=document.createElement("span");label.className="oa-supply-label";label.textContent=name;
   const state=document.createElement("span");state.className="oa-supply-state";state.textContent=w.supplyStates[index];
   const track=document.createElement("div");track.className="oa-supply-track";
   const fill=document.createElement("i");fill.style.setProperty("--oa-level",["78%","61%","69%"][index]);track.appendChild(fill);
   row.append(label,state,track);$("oaSupplyLabels").appendChild(row);
  });
  $("oaRouteStops").textContent="";
  const targets=["cityRecordOmsk","cityRecordIndustry","cityRecordRail","cityRecordResidential"];
  w.routeNames.forEach((name,index)=>{
   const button=document.createElement("button");button.type="button";button.className="oa-route-stop";button.dataset.oaRouteTarget=targets[index];
   const bold=document.createElement("b");bold.textContent=name;const small=document.createElement("small");small.textContent=w.routeKinds[index];button.append(bold,small);
   button.addEventListener("click",()=>{const mapButton=document.querySelector('#state .map-record-links [data-city-target="'+targets[index]+'"]');if(mapButton)mapButton.click();else if(typeof window.showPage==="function")window.showPage("cities");});
   $("oaRouteStops").appendChild(button);
  });
  $("oaActivityEntries").textContent="";
  w.events.forEach(event=>{
   const article=document.createElement("article");article.className="oa-activity-entry";
   const time=document.createElement("time");time.textContent=event[0];
   const title=document.createElement("b");title.textContent=event[1];
   const body=document.createElement("p");body.textContent=event[2];
   article.append(time,title,body);$("oaActivityEntries").appendChild(article);
  });
  setBrief();
 }
 tabs.forEach(button=>button.addEventListener("click",()=>{selected=button.dataset.oaDeskTab;setBrief();}));
 desk.querySelector(".oa-desk-tabs").addEventListener("keydown",event=>{
  if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight")return;
  event.preventDefault();const index=tabs.indexOf(document.activeElement),step=event.key==="ArrowRight"?1:-1;
  tabs[(index+step+tabs.length)%tabs.length].focus();tabs[(index+step+tabs.length)%tabs.length].click();
 });
 const observer=new MutationObserver(localize);observer.observe(root,{attributes:true,attributeFilter:["lang"]});
 localize();
 /* Subtle pointer tilt is limited to desktop; mobile controls remain stationary. */
 if(window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches){
  desk.querySelectorAll(".oa-desk-panel,.oa-activity-entry").forEach(card=>{
   card.addEventListener("pointermove",event=>{
    const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
    card.style.transform="perspective(900px) rotateX("+(-y*1.3).toFixed(2)+"deg) rotateY("+(x*1.6).toFixed(2)+"deg)";
   },{passive:true});
   card.addEventListener("pointerleave",()=>{card.style.transform="";},{passive:true});
  });
 }
})();

/* Make public roster entries and district dossiers open the relevant archive records. */
(function(){
 "use strict";
 const root=document.documentElement;
 const labels={
  ko:{personnel:"인물 명부 열람 →",district:"관련 기록 열람 →"},
  en:{personnel:"OPEN PERSONNEL REGISTER →",district:"OPEN RELATED RECORD →"},
  ja:{personnel:"人物名簿を開く →",district:"関連記録を開く →"}
 };
 const lang=()=>labels[["ko","en","ja"].includes(root.lang)?root.lang:"ko"];
 const roster=document.querySelector("#people .command-roster .roster-list");
 if(roster&&!roster.dataset.clickable){
  roster.dataset.clickable="true";
  Array.from(roster.children).forEach((entry,index)=>{
   const button=document.createElement("button");button.type="button";button.className="roster-person";
   const name=document.createElement("span");while(entry.firstChild)name.appendChild(entry.firstChild);
   const action=document.createElement("small");action.className="roster-person-action";action.textContent=lang().personnel;
   button.append(name,action);
   const strong=name.querySelector("strong");const person=strong?strong.textContent.trim():"";
   button.setAttribute("aria-label",person+" · "+lang().personnel);
   button.addEventListener("click",()=>{if(window.openArchiveDocument)window.openArchiveDocument("doc18",button);});
   entry.replaceWith(button);
  });
 }
 const districtDocs={
  cityRecordOmsk:"doc4",
  cityRecordIndustry:"doc14",
  cityRecordRail:"doc11",
  cityRecordResidential:"doc12"
 };
 Object.entries(districtDocs).forEach(([id,docId])=>{
  const card=document.getElementById(id);if(!card||card.querySelector(".city-record-open"))return;
  const button=document.createElement("button");button.type="button";button.className="city-record-open";button.textContent=lang().district;button.dataset.recordId=docId;
  button.addEventListener("click",()=>{if(window.openArchiveDocument)window.openArchiveDocument(docId,button);});
  card.appendChild(button);
 });
 function refreshLabels(){
  document.querySelectorAll(".roster-person-action").forEach(el=>el.textContent=lang().personnel);
  document.querySelectorAll(".roster-person").forEach(button=>{
   const person=button.querySelector("strong")?.textContent.trim()||"";
   button.setAttribute("aria-label",person+" · "+lang().personnel);
  });
  document.querySelectorAll(".city-record-open").forEach(el=>el.textContent=lang().district);
 }
 new MutationObserver(refreshLabels).observe(root,{attributes:true,attributeFilter:["lang"]});
 refreshLabels();
})();
