/* Omsk desktop file-opening sequence */
(function(){
 "use strict";
 const root=document.documentElement,boot=document.getElementById("boot"),file=document.getElementById("archiveFile"),open=document.getElementById("bootbtn"),skip=document.getElementById("bootskip"),percent=document.querySelector(".loading-percent");
 if(!boot||!file||!open)return;
 const labels={ko:{open:"파일 열기 ↗",busy:"파일 확인 중…"},en:{open:"OPEN FILE ↗",busy:"VERIFYING FILE…"},ja:{open:"ファイルを開く ↗",busy:"ファイルを確認中…"}};
 function language(){return labels[root.lang]||labels.ko;}
 function sync(){if(!boot.classList.contains("opening"))open.textContent=language().open;}
 const observer=new MutationObserver(sync);observer.observe(root,{attributes:true,attributeFilter:["lang"]});
 let busy=false,done=false,started=0,raf=0;
 function select(){file.classList.add("selected");file.setAttribute("aria-pressed","true");}
 function finish(){if(done)return;done=true;cancelAnimationFrame(raf);boot.classList.remove("opening");boot.classList.add("done");document.body.classList.add("archive-entered");window.scrollTo({top:0,behavior:"instant"});}
 function updatePercent(now){if(!busy)return;const p=Math.min(100,Math.floor((now-started)/17.2));if(percent)percent.textContent=p+"%";if(p<100)raf=requestAnimationFrame(updatePercent);}
 function launch(){if(busy||done)return;busy=true;select();boot.classList.add("opening");open.disabled=true;open.textContent=language().busy;started=performance.now();raf=requestAnimationFrame(updatePercent);window.setTimeout(finish,1900);}
 file.addEventListener("click",select);
 file.addEventListener("dblclick",launch);
 file.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();launch();}});
 open.addEventListener("click",launch);
 if(skip)skip.addEventListener("click",()=>{if(done)return;busy=true;boot.classList.add("skip-opening");window.setTimeout(finish,260);});
 document.addEventListener("keydown",e=>{if(done)return;if(e.key==="Escape"){e.preventDefault();if(skip)skip.click();}else if(e.key==="Enter"&&e.target===document.body){e.preventDefault();launch();}});
 sync();
})();