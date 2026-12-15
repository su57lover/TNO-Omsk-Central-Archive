(function(){
 "use strict";
 const boot=document.getElementById("boot");
 if(!boot||document.getElementById("omsks-session-sequence"))return;
 const root=document.documentElement;
 const copy={
  ko:{top:"서시베리아 임시정부 · 중앙 기록보관소",title:"기록보관소 세션을 시작합니다",lines:["공개 색인 무결성 확인","옴스크 행정 기록 연결","열람 권한 및 언어 설정 적용","중앙 기록보관소 접속 완료"],bottom:"접속 노드",ready:"OMSК / CENTRAL ARCHIVE"},
  en:{top:"WEST SIBERIAN PROVISIONAL AUTHORITY · CENTRAL ARCHIVE",title:"Establishing archive session",lines:["Verifying public index integrity","Connecting Omsk administrative records","Applying access and language profile","Central archive session established"],bottom:"ACCESS NODE",ready:"OMSK / CENTRAL ARCHIVE"},
  ja:{top:"西シベリア暫定政府 · 中央記録保管所",title:"アーカイブ・セッションを開始",lines:["公開索引の整合性を確認","オムスク行政記録に接続","閲覧権限と言語設定を適用","中央記録保管所への接続完了"],bottom:"接続ノード",ready:"OMSK / CENTRAL ARCHIVE"}
 };
 const panel=document.createElement("div");panel.id="omsks-session-sequence";panel.setAttribute("aria-hidden","true");
 panel.innerHTML='<div class="omsks-session-panel"><div class="omsks-session-top"><span data-session-top></span><span>SYS / 1970</span></div><h2 class="omsks-session-title" data-session-title></h2><ol class="omsks-session-lines" data-session-lines></ol><div class="omsks-session-meter"><i></i></div><div class="omsks-session-bottom"><span data-session-bottom></span><b data-session-ready></b></div></div>';
 boot.appendChild(panel);
 function localize(){
  const w=copy[["ko","en","ja"].includes(root.lang)?root.lang:"ko"];
  panel.querySelector("[data-session-top]").textContent=w.top;
  panel.querySelector("[data-session-title]").textContent=w.title;
  const list=panel.querySelector("[data-session-lines]");list.replaceChildren();
  w.lines.forEach(line=>{const li=document.createElement("li");li.textContent=line;list.appendChild(li);});
  panel.querySelector("[data-session-bottom]").textContent=w.bottom;
  panel.querySelector("[data-session-ready]").textContent=w.ready;
 }
 localize();
 new MutationObserver(localize).observe(root,{attributes:true,attributeFilter:["lang"]});
})();