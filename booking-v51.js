const menu=document.querySelector(".menu"),nav=document.querySelector(".nav nav");
menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰"});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false");if(menu)menu.textContent="☰"}));
document.querySelectorAll(".choose-van").forEach(a=>a.addEventListener("click",()=>{const s=document.querySelector("#van");if(s)s.value=a.dataset.van||"Any van / no preference"}));
const params=new URLSearchParams(location.search);
if(params.get("enquiry")==="sent"){const box=document.querySelector("#formSuccess");if(box){box.hidden=false;setTimeout(()=>box.scrollIntoView({behavior:"smooth",block:"center"}),250)}}
const start=document.querySelector('input[name="Collection date"]'),end=document.querySelector('input[name="Return date"]');
const today=new Date();today.setMinutes(today.getMinutes()-today.getTimezoneOffset());const min=today.toISOString().split("T")[0];
if(start){start.min=min;start.addEventListener("change",()=>{if(end){end.min=start.value;if(end.value&&end.value<start.value)end.value=start.value}})}
if(end)end.min=min;
// Native POST submission: no mailto handler.
