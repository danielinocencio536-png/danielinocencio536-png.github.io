const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const root = document.documentElement;

// ===== Translations (EN / PT-BR) =====
const codeBlock = (role, location, focus, status) =>
  `<span class="k">daniel</span> = {
  <span class="s">"role"</span>: <span class="s">"${role}"</span>,
  <span class="s">"location"</span>: <span class="s">"${location}"</span>,
  <span class="s">"focus"</span>: [${focus.map((f) => `<span class="s">"${f}"</span>`).join(", ")}],
  <span class="s">"status"</span>: <span class="s">"${status}"</span>
}`;

const I18N = {
  en: {
    "meta.title": "Daniel | Data & AI Engineer",
    "meta.description": "Daniel, Junior Data & AI Engineer. Building data pipelines and AI-powered solutions.",
    "nav.about": "about", "nav.skills": "skills", "nav.projects": "projects", "nav.contact": "contact",
    "toggle.lang": "Mudar para português",
    "toggle.toLight": "Switch to light mode", "toggle.toDark": "Switch to dark mode",
    "hero.title": "Hi, I'm Daniel.",
    "hero.role": 'Junior <span class="accent">Data &amp; AI</span> Engineer',
    "hero.lead": "I turn messy, raw data into reliable pipelines and intelligent products.",
    "hero.work": "See my work", "hero.contact": "Get in touch",
    "about.title": "About me",
    "about.p1": "I'm a Junior Data &amp; AI Engineer from Brazil 🇧🇷 who enjoys the full journey of data: collecting it, cleaning it, moving it, and finally putting it to work with machine learning and AI.",
    "about.p2": "I care about building things that are <strong>simple, reliable and useful</strong>: pipelines that don't break at 3 a.m., datasets people can trust, and AI features that solve real problems. I'm always learning and looking for opportunities to grow with great teams.",
    "about.code": codeBlock("Junior Data & AI Engineer", "Brazil", ["data pipelines", "ML", "LLMs"], "open to opportunities"),
    "about.canvas": "Animated neural network",
    "about.caption": "hover the neurons · click to fire signals",
    "skills.title": "Toolbox",
    "skills.de": "Data Engineering", "skills.ai": "AI &amp; Machine Learning", "skills.cloud": "Cloud &amp; Tools",
    "projects.title": "Projects", "projects.repo": "Open repository on GitHub",
    "projects.status.run": "● running", "projects.status.dev": "● in development",
    "projects.p1.title": "Hospital Readmission Risk AI",
    "projects.p1.desc": "API that predicts a patient's risk of being readmitted within 30 days of discharge and explains the main factors behind each prediction with SHAP (AUC-ROC 0.79, synthetic data).",
    "projects.p2.title": "Predictive Maintenance Telemetry",
    "projects.p2.desc": "Industrial telemetry pipeline: an XGBoost model estimates the failure risk of turbines and boilers and, above 80% risk, an LLM writes a structured technical diagnosis.",
    "projects.p3.title": "AI Exam Reader",
    "projects.p3.desc": "Streamlit app that reads photos of graded math exams, classifies each mistake with an LLM and shows the class's learning-gap map to public school teachers.",
    "contact.title": "Let's talk",
    "contact.text": "Have a project, an opportunity, or just want to talk data?<br/>My inbox is always open.",
    "footer.status": "pipeline status:", "footer.ok": "success ✓",
    "neural.labels": ["input", "", "hidden", "", "output"],
  },
  pt: {
    "meta.title": "Daniel | Engenheiro de Dados & IA",
    "meta.description": "Daniel, Engenheiro de Dados & IA Júnior. Construindo pipelines de dados e soluções com inteligência artificial.",
    "nav.about": "sobre", "nav.skills": "habilidades", "nav.projects": "projetos", "nav.contact": "contato",
    "toggle.lang": "Switch to English",
    "toggle.toLight": "Mudar para o modo claro", "toggle.toDark": "Mudar para o modo escuro",
    "hero.title": "Olá, eu sou o Daniel.",
    "hero.role": 'Engenheiro de <span class="accent">Dados &amp; IA</span> Júnior',
    "hero.lead": "Transformo dados brutos e bagunçados em pipelines confiáveis e produtos inteligentes.",
    "hero.work": "Ver meus projetos", "hero.contact": "Fale comigo",
    "about.title": "Sobre mim",
    "about.p1": "Sou Engenheiro de Dados &amp; IA Júnior, do Brasil 🇧🇷, e gosto da jornada completa dos dados: coletar, limpar, movimentar e, por fim, colocá-los para trabalhar com machine learning e IA.",
    "about.p2": "Gosto de construir coisas <strong>simples, confiáveis e úteis</strong>: pipelines que não quebram às 3 da manhã, dados em que as pessoas podem confiar e recursos de IA que resolvem problemas reais. Estou sempre aprendendo e buscando oportunidades para crescer junto com ótimos times.",
    "about.code": codeBlock("Engenheiro de Dados & IA Júnior", "Brasil", ["pipelines de dados", "ML", "LLMs"], "aberto a oportunidades"),
    "about.canvas": "Rede neural animada",
    "about.caption": "passe o mouse nos neurônios · clique para disparar sinais",
    "skills.title": "Ferramentas",
    "skills.de": "Engenharia de Dados", "skills.ai": "IA &amp; Machine Learning", "skills.cloud": "Cloud &amp; Ferramentas",
    "projects.title": "Projetos", "projects.repo": "Abrir repositório no GitHub",
    "projects.status.run": "● em execução", "projects.status.dev": "● em desenvolvimento",
    "projects.p1.title": "IA de Risco de Readmissão Hospitalar",
    "projects.p1.desc": "API que estima o risco de um paciente ser readmitido em até 30 dias após a alta e explica, com SHAP, os fatores que mais pesaram em cada predição (AUC-ROC 0,79, dados sintéticos).",
    "projects.p2.title": "Telemetria para Manutenção Preditiva",
    "projects.p2.desc": "Pipeline de telemetria industrial: um modelo XGBoost estima o risco de falha de turbinas e caldeiras e, acima de 80% de risco, um LLM gera um diagnóstico técnico estruturado.",
    "projects.p3.title": "Leitor de Provas com IA",
    "projects.p3.desc": "App em Streamlit que lê fotos de provas de matemática corrigidas, classifica cada erro com um LLM e mostra o mapa de lacunas da turma para professores de escola pública.",
    "contact.title": "Vamos conversar",
    "contact.text": "Tem um projeto, uma oportunidade ou só quer conversar sobre dados?<br/>Minha caixa de entrada está sempre aberta.",
    "footer.status": "status do pipeline:", "footer.ok": "sucesso ✓",
    "neural.labels": ["entrada", "", "oculta", "", "saída"],
  },
};

let lang = localStorage.getItem("lang") === "pt" ? "pt" : "en";
const t = (key) => I18N[lang][key];

function applyLang() {
  root.lang = lang === "pt" ? "pt-BR" : "en";
  document.title = t("meta.title");
  document.querySelector('meta[name="description"]').content = t("meta.description");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  document.getElementById("lang-toggle").setAttribute("aria-label", t("toggle.lang"));
  updateThemeLabel();
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "pt" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
  if (reduced) drawNeural();
});

// ===== Theme (dark / light) =====
const themeBtn = document.getElementById("theme-toggle");
const PALETTES = {
  dark:  { accent: "61,220,151", accent2: "124,156,255", link: "rgba(139,152,168,0.10)", nodeFill: "#111822", nodeStroke: "#2b3a4c", label: "#8b98a8", dot: "139,152,168", dotAlpha: 0.32 },
  light: { accent: "14,143,90",  accent2: "67,97,216",   link: "rgba(86,100,118,0.16)",  nodeFill: "#ffffff", nodeStroke: "#c3ccd6", label: "#566476", dot: "86,100,118", dotAlpha: 0.28 },
};
const palette = () => PALETTES[root.dataset.theme] || PALETTES.dark;

function updateThemeLabel() {
  themeBtn.setAttribute("aria-label", t(root.dataset.theme === "dark" ? "toggle.toLight" : "toggle.toDark"));
}

themeBtn.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  updateThemeLabel();
  if (reduced) { drawNeural(); drawGrid(); }
});

// follow the OS theme until the visitor picks one
window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
  if (localStorage.getItem("theme")) return;
  root.dataset.theme = e.matches ? "light" : "dark";
  updateThemeLabel();
  if (reduced) { drawNeural(); drawGrid(); }
});

// ===== Hero: live terminal =====
const termBody = document.getElementById("term-body");
const termScript = [
  ["prompt", "$ python run_pipeline.py --env prod"],
  ["info", "[INFO] connecting to source api..."],
  ["ok", "[OK]   12,384 records extracted"],
  ["info", "[INFO] cleaning nulls · removing duplicates"],
  ["ok", "[OK]   11,902 clean rows"],
  ["info", "[INFO] loading into data_warehouse.fact_sales"],
  ["ok", "[OK]   load complete in 3.2s"],
  ["info", "[INFO] running ai_model inference..."],
  ["ai", "[AI]   forecast ready · accuracy 94%"],
  ["ok", "✓ pipeline finished successfully"],
];

async function runTerminal() {
  while (true) {
    termBody.innerHTML = "";
    for (const [cls, text] of termScript) {
      const p = document.createElement("p");
      p.className = cls;
      termBody.appendChild(p);
      const typed = cls === "prompt"; // the command is typed, logs appear faster
      for (let i = 1; i <= text.length; i++) {
        p.textContent = text.slice(0, i);
        await sleep(typed ? 45 : 8);
      }
      await sleep(typed ? 500 : 350);
    }
    const cur = document.createElement("p");
    cur.innerHTML = '<span class="prompt">$</span> <span class="cursor">▍</span>';
    termBody.appendChild(cur);
    await sleep(4000);
  }
}

if (reduced) {
  termBody.innerHTML = termScript.map(([c, t]) => `<p class="${c}">${t}</p>`).join("");
} else {
  runTerminal();
}

// ===== About: neural network =====
// Signals start at the input layer and travel layer by layer to the
// output neuron. Neurons light up when a signal arrives or the mouse is near.
const neural = document.getElementById("neural");
const LAYERS = [4, 6, 6, 3, 1];
const mouse = { x: -999, y: -999 };
let signals = [];
let glow = {}; // "layer-node" -> brightness that fades over time
let neuralVisible = false;

neural.addEventListener("mousemove", (e) => {
  const r = neural.getBoundingClientRect();
  mouse.x = e.clientX - r.left;
  mouse.y = e.clientY - r.top;
});
neural.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
// clicking fires a burst of signals
neural.addEventListener("click", () => { for (let i = 0; i < 8; i++) spawnSignal(); });

function fitCanvas(c) {
  const dpr = window.devicePixelRatio || 1;
  const w = c.clientWidth, h = c.clientHeight;
  if (c.width !== Math.round(w * dpr)) c.width = Math.round(w * dpr);
  if (c.height !== Math.round(h * dpr)) c.height = Math.round(h * dpr);
  const ctx = c.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function nodePositions(w, h) {
  const gapY = Math.min(58, (h - 70) / (Math.max(...LAYERS) - 1));
  return LAYERS.map((n, li) => {
    const x = 30 + ((w - 60) / (LAYERS.length - 1)) * li;
    return Array.from({ length: n }, (_, ni) => ({ x, y: (h - 20) / 2 + (ni - (n - 1) / 2) * gapY }));
  });
}

const rand = (n) => Math.floor(Math.random() * n);
function spawnSignal() {
  signals.push({ layer: 0, from: rand(LAYERS[0]), to: rand(LAYERS[1]), t: 0, speed: 0.018 + Math.random() * 0.015 });
}

function drawNeural() {
  const { ctx, w, h } = fitCanvas(neural);
  const nodes = nodePositions(w, h);
  const pal = palette();
  ctx.clearRect(0, 0, w, h);

  // connections
  ctx.lineWidth = 1;
  ctx.strokeStyle = pal.link;
  for (let l = 0; l < nodes.length - 1; l++) {
    for (const a of nodes[l]) for (const b of nodes[l + 1]) {
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }

  // signals
  if (!reduced && Math.random() < 0.07 && signals.length < 30) spawnSignal();
  signals = signals.filter((s) => {
    s.t = Math.min(1, s.t + s.speed);
    const a = nodes[s.layer][s.from], b = nodes[s.layer + 1][s.to];
    const x = a.x + (b.x - a.x) * s.t, y = a.y + (b.y - a.y) * s.t;
    ctx.strokeStyle = `rgba(${pal.accent},0.35)`;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = `rgb(${pal.accent})`;
    ctx.shadowColor = `rgb(${pal.accent})`; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    if (s.t < 1) return true;
    glow[`${s.layer + 1}-${s.to}`] = 1;
    if (s.layer + 2 >= nodes.length) return false; // reached the output
    s.layer++; s.from = s.to; s.to = rand(LAYERS[s.layer + 1]); s.t = 0;
    return true;
  });

  // neurons
  nodes.forEach((layer, li) => layer.forEach((n, ni) => {
    const key = `${li}-${ni}`;
    const near = Math.max(0, 1 - Math.hypot(n.x - mouse.x, n.y - mouse.y) / 70);
    const g = Math.max(glow[key] || 0, near);
    glow[key] = Math.max(0, (glow[key] || 0) - 0.02);
    const out = li === nodes.length - 1;
    const color = out ? pal.accent2 : pal.accent;
    ctx.beginPath();
    ctx.arc(n.x, n.y, out ? 12 : 7, 0, Math.PI * 2);
    ctx.fillStyle = g > 0.02 ? `rgba(${color},${0.15 + g * 0.85})` : pal.nodeFill;
    ctx.strokeStyle = out || g > 0.02 ? `rgb(${color})` : pal.nodeStroke;
    ctx.lineWidth = 2;
    if (g > 0.02) { ctx.shadowColor = `rgb(${color})`; ctx.shadowBlur = 18 * g; }
    ctx.fill(); ctx.stroke();
    ctx.shadowBlur = 0;
  }));

  // layer labels
  ctx.fillStyle = pal.label;
  ctx.font = "11px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  t("neural.labels").forEach((lbl, i) => lbl && ctx.fillText(lbl, nodes[i][0].x, h - 6));
}

// only animate while the network is on screen (saves CPU/battery)
function loop() {
  if (neuralVisible) drawNeural();
  requestAnimationFrame(loop);
}
new IntersectionObserver(([e]) => { neuralVisible = e.isIntersecting; }).observe(neural);

if (reduced) {
  drawNeural();
  window.addEventListener("resize", drawNeural);
  neural.addEventListener("mousemove", drawNeural);
} else {
  loop();
}

// ===== Hero: dot grid with data packets =====
// A faint grid of dots; small packets of light travel along the grid lines
// like data moving through a pipeline, sometimes turning at a junction.
// Dots light up when a packet passes or the mouse is near.
const gridCanvas = document.getElementById("grid");
const hero = document.querySelector(".hero");
const GAP = 34;               // distance between dots (px)
const gridMouse = { x: -999, y: -999 };
let packets = [];
let dotGlow = new Map();      // "col,row" -> brightness, fades over time
let heroVisible = true;

hero.addEventListener("mousemove", (e) => {
  const r = gridCanvas.getBoundingClientRect();
  gridMouse.x = e.clientX - r.left;
  gridMouse.y = e.clientY - r.top;
});
hero.addEventListener("mouseleave", () => { gridMouse.x = gridMouse.y = -999; });

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
function spawnPacket(cols, rows) {
  const [dx, dy] = DIRS[rand(4)];
  packets.push({
    c: rand(cols), r: rand(rows),   // grid cell the packet is leaving
    dx, dy, t: 0,                   // progress (0..1) to the next dot
    speed: 0.05 + Math.random() * 0.06,
    trail: [], life: 25 + rand(40), // how many dots it travels before fading
    blue: Math.random() < 0.25,
  });
}

function drawGrid() {
  const { ctx, w, h } = fitCanvas(gridCanvas);
  const pal = palette();
  const cols = Math.ceil(w / GAP) + 1, rows = Math.ceil(h / GAP) + 1;
  const ox = (w - (cols - 1) * GAP) / 2, oy = (h - (rows - 1) * GAP) / 2;
  const px = (c) => ox + c * GAP, py = (r) => oy + r * GAP;
  ctx.clearRect(0, 0, w, h);

  // packets
  if (!reduced && packets.length < Math.min(22, cols * rows / 50) && Math.random() < 0.12) spawnPacket(cols, rows);
  packets = packets.filter((p) => {
    p.t += p.speed;
    if (p.t >= 1) {                         // reached the next dot
      p.c += p.dx; p.r += p.dy; p.t = 0; p.life--;
      dotGlow.set(`${p.c},${p.r}`, 1);
      if (Math.random() < 0.25) {           // turn left or right
        [p.dx, p.dy] = Math.random() < 0.5 ? [p.dy, -p.dx] : [-p.dy, p.dx];
      }
    }
    const x = px(p.c + p.dx * p.t), y = py(p.r + p.dy * p.t);
    p.trail.push([x, y]);
    if (p.trail.length > 28) p.trail.shift();
    const alive = p.life > 0 && p.c >= -1 && p.c <= cols && p.r >= -1 && p.r <= rows;
    if (!alive) p.trail.splice(0, 2);       // let the tail drain away
    const color = p.blue ? pal.accent2 : pal.accent;

    for (let i = 1; i < p.trail.length; i++) {
      const [x1, y1] = p.trail[i - 1], [x2, y2] = p.trail[i];
      if (Math.abs(x2 - x1) > GAP || Math.abs(y2 - y1) > GAP) continue;
      ctx.strokeStyle = `rgba(${color},${(i / p.trail.length) * 0.8})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    if (alive) {
      ctx.fillStyle = `rgb(${color})`;
      ctx.shadowColor = `rgb(${color})`; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }
    return alive || p.trail.length > 1;
  });

  // dots
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const x = px(c), y = py(r), key = `${c},${r}`;
    const near = Math.max(0, 1 - Math.hypot(x - gridMouse.x, y - gridMouse.y) / 120);
    const g = Math.max(dotGlow.get(key) || 0, near);
    if (g > 0.02) {
      ctx.fillStyle = `rgba(${pal.accent},${0.25 + g * 0.6})`;
      ctx.beginPath(); ctx.arc(x, y, 1.2 + g * 1.1, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = `rgba(${pal.dot},${pal.dotAlpha})`;
      ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
    }
  }
  for (const [k, v] of dotGlow) v <= 0.03 ? dotGlow.delete(k) : dotGlow.set(k, v - 0.03);
}

new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(hero);
function gridLoop() {
  if (heroVisible) drawGrid();
  requestAnimationFrame(gridLoop);
}
if (reduced) {
  drawGrid();
  window.addEventListener("resize", drawGrid);
} else {
  gridLoop();
}

// ===== Nav border on scroll =====
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
});

// ===== Reveal sections on scroll =====
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

applyLang();
