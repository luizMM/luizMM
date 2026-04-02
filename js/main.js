/**
 * main.js — Lógica de renderização e interações
 * Não precisa editar este arquivo. Edite apenas data.js.
 */

document.addEventListener("DOMContentLoaded", () => {
  populatePage();
  initTerminal();
  initCursor();
  initNav();
  initScrollAnimations();
  initProjectsFilter();
  initForm();
  document.getElementById("footerYear").textContent = new Date().getFullYear();
});

// ─── POPULAR PÁGINA COM DATA.JS ──────────────────────────────
function populatePage() {
  const d = DATA;

  // Hero
  setText("heroName", d.nome);
  setText("heroSubtitle", d.subtitulo);
  setText("heroDesc", d.descricao);
  setText("footerName", d.nome);
  document.title = `Portfólio — ${d.nome}`;

  // Sobre
  setText("sobreP1", d.sobre.p1);
  setText("sobreP2", d.sobre.p2);
  setText("location", d.localizacao);
  setText("availability", d.disponibilidade);
  setText("experience", d.experiencia);
  document.querySelector(".avatar__placeholder span").textContent = d.iniciais;

  // Badges
  const badgeList = document.getElementById("badgeList");
  d.badges.forEach(b => {
    const el = document.createElement("span");
    el.className = "badge";
    el.textContent = b;
    badgeList.appendChild(el);
  });

  // Habilidades
  const skillsContainer = document.getElementById("skillsContainer");
  d.habilidades.forEach(cat => {
    const catEl = document.createElement("div");
    catEl.className = "skills__cat";
    catEl.innerHTML = `
      <h3 class="skills__cat-title">
        <span>${cat.icone}</span> ${cat.categoria}
      </h3>
      <div class="skills__list">
        ${cat.items.map(s => `
          <div class="skill__item">
            <div class="skill__meta">
              <span class="skill__name">${s.nome}</span>
              <span class="skill__pct">${s.nivel}%</span>
            </div>
            <div class="skill__bar">
              <div class="skill__fill" data-nivel="${s.nivel}" style="width:0%"></div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    skillsContainer.appendChild(catEl);
  });

  // Projetos
  renderProjects(d.projetos, "all");

  // Filtros de projeto
  const categorias = [...new Set(d.projetos.map(p => p.categoria))];
  const filterEl = document.getElementById("projectsFilter");
  categorias.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter__btn";
    btn.dataset.filter = cat;
    btn.textContent = cat;
    filterEl.appendChild(btn);
  });

  // Educação
  const educacaoList = document.getElementById("educacaoList");
  DATA.educacao.forEach(e => {
    const el = document.createElement("div");
    el.className = "edu__card";
    el.innerHTML = `
      <div class="edu__card-header">
        <div>
          <h4 class="edu__card-title">${e.titulo}</h4>
          <p class="edu__card-inst">${e.instituicao} · ${e.local}</p>
        </div>
        <span class="edu__card-period">${e.periodo}</span>
      </div>
      <p class="edu__card-desc">${e.descricao}</p>
    `;
    educacaoList.appendChild(el);
  });

  // Certificações
  const certList = document.getElementById("certList");
  DATA.certificacoes.forEach(c => {
    const el = document.createElement("div");
    el.className = "edu__card edu__card--cert";
    el.innerHTML = `
      <div class="cert__icon">${c.icone}</div>
      <div>
        <h4 class="edu__card-title">${c.nome}</h4>
        <p class="edu__card-inst">${c.emissor} · ${c.ano}</p>
      </div>
    `;
    certList.appendChild(el);
  });

  // Idiomas
  const idiomasList = document.getElementById("idiomasList");
  DATA.idiomas.forEach(i => {
    const el = document.createElement("div");
    el.className = "idioma__item";
    el.innerHTML = `<span class="idioma__nome">${i.idioma}</span><span class="idioma__nivel">${i.nivel}</span>`;
    idiomasList.appendChild(el);
  });

  // Contato
  const iconesSVG = {
    gh: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
    li: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46C23.21 24 24 23.23 24 22.28V1.72C24 .77 23.21 0 22.23 0z"/></svg>`,
    em: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    tw: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.95 4.57a10 10 0 0 1-2.82.77 4.96 4.96 0 0 0 2.16-2.72c-.95.55-2 .95-3.12 1.19a4.92 4.92 0 0 0-8.38 4.49A13.96 13.96 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.61v.06a4.92 4.92 0 0 0 3.95 4.83 4.94 4.94 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.87 9.87 0 0 1 0 19.54a13.94 13.94 0 0 0 7.55 2.21c9.06 0 14-7.5 14-14 0-.21 0-.42-.02-.63A10 10 0 0 0 24 4.59l-.05-.02z"/></svg>`,
  };

  const contactLinks = document.getElementById("contactLinks");
  d.contato.forEach(c => {
    const a = document.createElement("a");
    a.href = c.href;
    a.className = "contact__link";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = `${iconesSVG[c.icone] || ""}<span>${c.label}</span>`;
    contactLinks.appendChild(a);
  });
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ─── RENDERIZAR PROJETOS ─────────────────────────────────────
function renderProjects(projetos, filter) {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = "";
  const filtered = filter === "all" ? projetos : projetos.filter(p => p.categoria === filter);
  filtered.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = `project__card${p.destaque ? " project__card--featured" : ""}`;
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="project__top">
        <div class="project__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3h18v18H3z" rx="2"/><path d="M3 9h18"/><circle cx="7" cy="6" r="1" fill="currentColor"/><circle cx="10" cy="6" r="1" fill="currentColor"/></svg>
        </div>
        <div class="project__actions">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" title="GitHub" class="project__link">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </a>` : ""}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" title="Demo" class="project__link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>` : ""}
        </div>
      </div>
      <h3 class="project__name">${p.nome}${p.destaque ? ' <span class="project__featured-badge">destaque</span>' : ""}</h3>
      <p class="project__desc">${p.descricao}</p>
      <div class="project__tags">
        ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
    `;
    grid.appendChild(card);
  });
}

// ─── FILTRO DE PROJETOS ──────────────────────────────────────
function initProjectsFilter() {
  document.getElementById("projectsFilter").addEventListener("click", e => {
    const btn = e.target.closest(".filter__btn");
    if (!btn) return;
    document.querySelectorAll(".filter__btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(DATA.projetos, btn.dataset.filter);
    // reanimar barras de skill se visíveis
    animateSkillBars();
  });
}

// ─── TERMINAL ANIMADO ────────────────────────────────────────
function initTerminal() {
  const body = document.getElementById("terminalBody");
  const lines = DATA.terminalLinhas;
  let lineIdx = 0;

  function printLine() {
    if (lineIdx >= lines.length) return;
    const { tipo, texto } = lines[lineIdx++];
    const el = document.createElement("div");
    el.className = `terminal__line terminal__line--${tipo}`;
    if (tipo === "cmd") {
      el.innerHTML = `<span class="terminal__prompt">❯</span> <span class="terminal__text"></span>`;
      body.appendChild(el);
      typeText(el.querySelector(".terminal__text"), texto, () => setTimeout(printLine, 300));
    } else {
      el.innerHTML = `<span class="terminal__text">${texto}</span>`;
      body.appendChild(el);
      body.scrollTop = body.scrollHeight;
      setTimeout(printLine, 200);
    }
  }

  setTimeout(printLine, 800);
}

function typeText(el, text, cb) {
  let i = 0;
  const iv = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) { clearInterval(iv); cb && cb(); }
  }, 45);
}

// ─── CURSOR PERSONALIZADO ───────────────────────────────────
function initCursor() {
  const cursor = document.getElementById("cursor");
  const dot = document.getElementById("cursorDot");
  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
  dot.style.cssText = `left:${mx}px;top:${my}px`;

  (function loop() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    cursor.style.transform = `translate(${cx - 18}px, ${cy - 18}px)`;
    dot.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll("a, button, .project__card, .filter__btn").forEach(el => {
    el.addEventListener("mouseenter", () => cursor.classList.add("cursor--hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("cursor--hover"));
  });
}

// ─── NAVBAR ─────────────────────────────────────────────────
function initNav() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("navToggle");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("nav--scrolled", window.scrollY > 50);
  });

  toggle.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
  });

  document.querySelectorAll(".nav__links a").forEach(a => {
    a.addEventListener("click", () => nav.classList.remove("nav--open"));
  });
}

// ─── SCROLL ANIMATIONS ───────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("habilidades")) animateSkillBars();
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".section, .project__card, .skills__cat").forEach(el => {
    observer.observe(el);
  });
}

function animateSkillBars() {
  document.querySelectorAll(".skill__fill").forEach(bar => {
    const nivel = bar.dataset.nivel;
    setTimeout(() => { bar.style.width = nivel + "%"; }, 100);
  });
}

// ─── FORM ────────────────────────────────────────────────────
function initForm() {
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const btn = e.target.querySelector("button[type=submit]");
    btn.textContent = "✓ Mensagem enviada!";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Enviar mensagem";
      btn.disabled = false;
      e.target.reset();
    }, 3000);
  });
}
