// Ongeramo amahirwe mashya muri uru rutonde. Shyiramo applicationUrl yemewe.
const opportunities = [
 {type:"scholarship",title:"Urugero: Fully Funded Scholarship",location:"Rwanda / Abroad",deadline:"Shyiramo deadline",description:"Iyi ni sample gusa. Siba cyangwa uyisimbuze amahirwe yagenzuwe.",applicationUrl:"https://example.com"},
 {type:"job",title:"Urugero: Job Opportunity",location:"Rwanda",deadline:"Shyiramo deadline",description:"Iyi ni sample gusa. Siba cyangwa uyisimbuze akazi kagenzuwe.",applicationUrl:"https://example.com"}
];
const cards=document.getElementById("cards");let selected="all";
function render(){const q=document.getElementById("search").value.toLowerCase();const rows=opportunities.filter(x=>(selected==="all"||x.type===selected)&&[x.title,x.location,x.description].join(" ").toLowerCase().includes(q));cards.innerHTML=rows.map(x=>`<article class="card"><span class="tag">${x.type==="job"?"JOB":"SCHOLARSHIP"}</span><h2>${escapeHtml(x.title)}</h2><div class="meta">📍 ${escapeHtml(x.location)}<br>⏰ Deadline: ${escapeHtml(x.deadline)}</div><p>${escapeHtml(x.description)}</p><a href="${safeUrl(x.applicationUrl)}" target="_blank" rel="noopener">Saba hano ↗</a></article>`).join("")||"<p>Nta mahirwe ahuye n'ibyo ushakisha.</p>"}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeUrl(s){try{const u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");selected=b.dataset.tab;render()}));
document.getElementById("search").addEventListener("input",render);render();
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
