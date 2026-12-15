"use strict";
/* ===== Site settings: change your name here and it updates on every page ===== */
const SITE = { name: "Your Name", role: "Full Stack Developer" };
const LINKS = [["index.html","Home"],["full-stack.html","Full Stack Development"],["html.html","HTML"],["css.html","CSS"],["bootstrap.html","Bootstrap"],["javascript.html","JavaScript"],["contact.html","Contact"]];
const current = location.pathname.split("/").pop() || "index.html";
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = { get(k){ try{return localStorage.getItem(k);}catch(e){return null;} }, set(k,v){ try{localStorage.setItem(k,v);}catch(e){} } };

/* ===== Reusable navbar + footer, built once and inserted on every page ===== */
function buildLayout() {
  const items = LINKS.map(([h,t]) => `<li class="nav-item"><a class="nav-link ${h===current?'active':''}" href="${h}">${t}</a></li>`).join("");
  $("nav").innerHTML = `<nav class="navbar navbar-expand-lg site-nav sticky-top" data-bs-theme="dark"><div class="container">
    <a class="navbar-brand brand-font" href="index.html"><i class="bi bi-braces-asterisk text-warning me-2"></i>${SITE.name}</a>
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="menu"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">${items}
    <li class="nav-item ms-lg-2"><button id="themeBtn" class="btn btn-sm btn-outline-light rounded-pill" aria-label="Switch light or dark mode"><i class="bi bi-moon-stars"></i></button></li></ul></div></div></nav>`;
  const quick = LINKS.map(([h,t]) => `<li><a href="${h}">${t}</a></li>`).join("");
  $("foot").innerHTML = `<footer class="site-footer"><div class="container"><div class="row g-4">
    <div class="col-lg-5"><h4 class="text-white brand-font"><i class="bi bi-braces-asterisk text-warning me-2"></i>${SITE.name}</h4>
      <p>A ${SITE.role.toLowerCase()} portfolio that explains the core technologies of modern web development with clear examples and live demonstrations.</p>
      <div class="social"><a href="https://www.facebook.com" target="_blank" rel="noopener" aria-label="Facebook"><i class="bi bi-facebook"></i></a><a href="https://www.instagram.com" target="_blank" rel="noopener" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="https://github.com" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github"></i></a><a href="https://www.linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a></div></div>
    <div class="col-6 col-lg-3 offset-lg-1"><h6 class="text-white">Quick links</h6><ul class="list-unstyled">${quick}</ul></div>
    <div class="col-6 col-lg-3"><h6 class="text-white">Get in touch</h6><p class="mb-1"><i class="bi bi-envelope me-2"></i>hello@example.com</p><p><i class="bi bi-geo-alt me-2"></i>Open to junior roles</p></div></div>
    <hr class="border-secondary mt-4"><p class="text-center small mb-0">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p></div></footer>`;
}
buildLayout();

/* ===== Light / dark theme toggle (remembered between visits) ===== */
function setTheme(t){ document.documentElement.setAttribute("data-bs-theme", t); $("themeBtn").innerHTML = `<i class="bi bi-${t==='dark'?'sun':'moon-stars'}"></i>`; store.set("theme", t); }
setTheme(store.get("theme") || "light");
$("themeBtn").onclick = () => setTheme(document.documentElement.getAttribute("data-bs-theme")==="dark" ? "light" : "dark");

/* ===== Scroll progress bar, back-to-top button, contents highlight ===== */
addEventListener("scroll", () => {
  const h = document.documentElement; const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
  $("progress").style.width = (p*100) + "%"; $("toTop").style.display = h.scrollTop > 400 ? "block" : "none";
});
$("toTop").onclick = () => scrollTo({top:0});
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add("show"); e.target.querySelectorAll(".bar>span").forEach(b => b.style.width = b.dataset.w + "%"); io.unobserve(e.target); } }), {threshold:.15});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
const spy = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ document.querySelectorAll(".toc a").forEach(a => a.classList.toggle("on", a.hash === "#"+e.target.id)); } }), {rootMargin:"-30% 0px -60% 0px"});
document.querySelectorAll(".topic").forEach(t => spy.observe(t));

/* ===== Home page: rotating words and animated counters ===== */
if ($("typed")) { const w = ["responsive websites","clean APIs","database-driven apps","modern web apps"]; let i=0,c=0,del=false;
  (function type(){ const s=w[i]; $("typed").textContent = s.slice(0,c); c += del?-1:1;
    if(!del && c>s.length){ del=true; setTimeout(type,1400); return; } if(del && c<0){ del=false; i=(i+1)%w.length; c=0; }
    setTimeout(type, del?40:90); })(); }
document.querySelectorAll("[data-count]").forEach(el => { const end=+el.dataset.count; let n=0; const t=setInterval(()=>{ n+=Math.ceil(end/40); if(n>=end){n=end;clearInterval(t);} el.textContent=n+(el.dataset.suffix||""); },40); });

/* ===== Demo 1 (Full Stack): frontend -> backend -> database round trip ===== */
if ($("fsGo")) {
  const DB = { asha:"Asha Rai - Computing, Year 2", ravi:"Ravi Thapa - Web Design, Year 3", mina:"Mina Gurung - Data Science, Year 1" };
  $("fsGo").onclick = async () => {
    const q = $("fsName").value.trim().toLowerCase(); const log = $("fsLog"); const on = id => { document.querySelectorAll(".node").forEach(n => n.classList.remove("on")); if(id) $(id).classList.add("on"); };
    if (!q) { log.textContent = "Please type a student name first (try Asha, Ravi or Mina)."; return; }
    $("fsGo").disabled = true; log.textContent = "";
    on("n-front"); log.textContent += `1. FRONTEND: user typed "${q}" and clicked the button.\n`; await sleep(900);
    on("n-api"); log.textContent += `2. BACKEND/API: received request GET /students?name=${q}. Checking the data...\n`; await sleep(900);
    on("n-db"); log.textContent += `3. DATABASE: searching the students table...\n`; await sleep(900);
    log.textContent += DB[q] ? `   Found record: ${DB[q]}\n` : "   No matching record found.\n"; await sleep(700);
    on("n-api"); log.textContent += `4. BACKEND/API: sending the result back as JSON.\n`; await sleep(800);
    on("n-front"); log.textContent += DB[q] ? `5. FRONTEND: showing "${DB[q]}" on the page. Done!` : `5. FRONTEND: showing a "student not found" message. Done!`;
    await sleep(900); on(null); $("fsGo").disabled = false;
  };
}

/* ===== Demo 2 (HTML) and Contact page: validated forms ===== */
function handleForm(formId, outId, makeMsg) {
  const f = $(formId); if (!f) return;
  f.addEventListener("submit", e => { e.preventDefault(); f.classList.add("was-validated");
    if (!f.checkValidity()) { $(outId).innerHTML = `<div class="alert alert-danger mt-3">Please fix the highlighted fields and try again.</div>`; return; }
    $(outId).innerHTML = `<div class="alert alert-success mt-3"><i class="bi bi-check-circle me-2"></i>${makeMsg(new FormData(f))}</div>`; });
}
handleForm("regForm","regOut", d => `Thank you, <b>${esc(d.get("name"))}</b>! Your registration for <b>${esc(d.get("course"))}</b> was received. A confirmation will be sent to ${esc(d.get("email"))}.`);
handleForm("contactForm","contactOut", d => `Thanks <b>${esc(d.get("name"))}</b>, your message has been prepared. I will reply to ${esc(d.get("email"))} soon.`);
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

/* ===== Demo 3 (CSS): switch the layout of three boxes ===== */
document.querySelectorAll("[data-mode]").forEach(b => b.onclick = () => { $("layoutBox").className = b.dataset.mode; $("modeName").textContent = b.textContent; });

/* ===== Demo 4 (Bootstrap): add and remove alerts ===== */
if ($("addAlert")) $("addAlert").onclick = () => { $("alertZone").insertAdjacentHTML("beforeend", `<div class="alert alert-info alert-dismissible fade show" role="alert"><i class="bi bi-info-circle me-2"></i>This alert is a Bootstrap component. Close it with the button.<button class="btn-close" data-bs-dismiss="alert"></button></div>`); };

/* ===== Demo 5 (JavaScript): counter, calculator, live validation ===== */
if ($("count")) { let n = 0; const show = () => { $("count").textContent = n; $("count").style.color = n<0 ? "#dc3545" : ""; };
  $("inc").onclick = () => { n++; show(); }; $("dec").onclick = () => { n--; show(); }; $("reset").onclick = () => { n = 0; show(); }; }
if ($("calcGo")) $("calcGo").onclick = () => {
  const a = parseFloat($("num1").value), b = parseFloat($("num2").value), op = $("op").value; let r;
  if (isNaN(a) || isNaN(b)) { r = "Please enter two numbers."; }
  else { switch (op) { case "+": r = a + b; break; case "-": r = a - b; break; case "*": r = a * b; break; case "/": r = b === 0 ? "Cannot divide by zero." : a / b; break; } }
  $("calcOut").textContent = typeof r === "number" ? `${a} ${op} ${b} = ${+r.toFixed(6)}` : r;
};
if ($("vEmail")) { const check = () => { const okE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("vEmail").value), okP = $("vPass").value.length >= 8 && /\d/.test($("vPass").value);
    $("vEmail").className = "form-control " + ($("vEmail").value ? (okE?"is-valid":"is-invalid") : ""); $("vPass").className = "form-control " + ($("vPass").value ? (okP?"is-valid":"is-invalid") : "");
    $("vMsg").textContent = okE && okP ? "All fields are valid." : "Enter a proper email and a password of 8+ characters with a number."; };
  $("vEmail").oninput = check; $("vPass").oninput = check; }
