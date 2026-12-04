(() => {
  const S = window.SITE;
  const $$ = (s) => document.querySelectorAll(s);
  const set = (s, fn) => $$(s).forEach(fn);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Preenche o conteúdo a partir do config.js ---------- */
  const wa = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(S.whatsappMsg)}`;
  document.title = `${S.nome} — ${S.subtitulo}`;
  set("[data-nome]", (el) => (el.textContent = S.nome));
  set("[data-wa]", (el) => (el.href = wa));
  set("[data-frase]", (el) => (el.textContent = S.frase));
  set("[data-endereco]", (el) => (el.textContent = S.endereco));
  set("[data-cidade]", (el) => (el.textContent = S.cidade));
  set("[data-tel]", (el) => (el.textContent = S.telefone));
  set("[data-ig]", (el) => { el.href = `https://instagram.com/${S.instagram}`; el.textContent = `@${S.instagram}`; });
  set("[data-rota]", (el) => (el.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(S.mapsQuery)}`));
  set("[data-mapa]", (el) => (el.src = `https://www.google.com/maps?q=${encodeURIComponent(S.mapsQuery)}&output=embed`));
  set("[data-hero]", (el) => { el.src = S.hero; if (S.heroAlt) el.alt = S.heroAlt; });

  /* Textos fixos do molde que cada restaurante pode trocar (config: textos) */
  if (S.textos) set("[data-txt]", (el) => { const v = S.textos[el.dataset.txt]; if (v) el.textContent = v; });

  /* iFood (config: ifood). Com link vira botão; sem link, mostra o aviso escrito no config. */
  if (S.ifood) set("[data-ifood]", (el) => {
    el.hidden = false;
    if (/^https?:\/\//.test(S.ifood)) el.href = S.ifood;
    else { el.removeAttribute("href"); el.removeAttribute("target"); el.textContent = S.ifood; el.classList.add("pendente"); }
  });

  const word = document.querySelector("[data-nome-split]");
  const marca = S.nomeCurto || S.nome;
  word.parentElement.setAttribute("aria-label", S.nome);
  const letras = (t) => [...t].map((c) => `<span class="ch" aria-hidden="true">${c === " " ? "&nbsp;" : esc(c)}</span>`).join("");
  if (S.nomeEmLinhas) {
    // Nome com mais de uma palavra: cada palavra numa linha (config: nomeEmLinhas)
    word.innerHTML = marca.split(" ").map((p) => `<span class="linha">${letras(p)}</span>`).join("");
    word.parentElement.classList.add("em-linhas");
  } else {
    word.innerHTML = letras(marca);
    if (marca.length > 8) word.parentElement.style.fontSize = `clamp(3.4rem, ${Math.round(150 / marca.length)}vw, 18rem)`;
  }

  /* Prova social: nota do Google e faixa de preço */
  const A = S.avaliacao;
  if (A) {
    const prova = document.querySelector("[data-prova]");
    prova.hidden = false;
    prova.innerHTML = `<strong>${esc(A.nota)}</strong><span class="estrelas" aria-hidden="true">★★★★★</span><span>${esc(A.total)}</span>${S.preco ? `<span>${esc(S.preco)}</span>` : ""}`;
    const sec = document.querySelector("[data-avaliacoes]");
    sec.hidden = false;
    sec.querySelector("[data-av-nota]").textContent = A.nota;
    sec.querySelector("[data-av-total]").textContent = A.total;
    // Cada frase pode ser só texto ou { texto, autor, contexto }. A primeira vira o destaque.
    sec.querySelector("[data-av-frases]").innerHTML = A.frases.map((f, i) => {
      const o = typeof f === "string" ? { texto: f } : f;
      const quem = [o.autor, o.contexto].filter(Boolean).map(esc).join(", ");
      return `<figure class="depo${i === 0 ? " depo-destaque" : ""}"><blockquote>${esc(o.texto)}</blockquote>${quem ? `<figcaption>${quem}</figcaption>` : ""}</figure>`;
    }).join("");
  }
  if (S.notaCardapio) set("[data-nota-cardapio]", (el) => (el.textContent = S.notaCardapio));

  set("[data-hist-titulo]", (el) => (el.textContent = S.historia.titulo));
  set("[data-hist-texto]", (el) => (el.innerHTML = S.historia.texto.map((p) => `<p>${esc(p)}</p>`).join("")));
  set("[data-hist-assin]", (el) => (el.textContent = S.historia.assinatura));
  set("[data-hist-foto]", (el) => { el.src = S.historia.foto; if (S.historia.fotoAlt) el.alt = S.historia.fotoAlt; });

  document.querySelector("[data-galeria]").innerHTML = S.ambiente
    .map((f) => `<figure><img src="${f.src}" alt="${esc(f.legenda)}" loading="lazy"><figcaption>${esc(f.legenda)}</figcaption></figure>`)
    .join("");

  /* Pratos em destaque, com foto */
  if (S.pratos && S.pratos.length) {
    const sec = document.querySelector("[data-pratos]");
    const trilho = sec.querySelector("[data-pratos-trilho]");
    sec.hidden = false;
    if (S.pratosTitulo) sec.querySelector("[data-pratos-titulo]").textContent = S.pratosTitulo;
    trilho.innerHTML = S.pratos.map((p) => `<figure class="prato-card"><img src="${esc(p.src)}" alt="${esc(p.nome)}" loading="lazy"><figcaption><h3>${esc(p.nome)}</h3>${p.desc ? `<p>${esc(p.desc)}</p>` : ""}</figcaption></figure>`).join("");
    const passo = (dir) => { const c = trilho.querySelector(".prato-card"); trilho.scrollBy({ left: dir * (c.offsetWidth + 16), behavior: "smooth" }); };
    sec.querySelector("[data-pratos-ant]").addEventListener("click", () => passo(-1));
    sec.querySelector("[data-pratos-prox]").addEventListener("click", () => passo(1));
    trilho.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); passo(1); } if (e.key === "ArrowLeft") { e.preventDefault(); passo(-1); } });
  }

  /* Fundo com o próprio ambiente: as fotos trocam conforme a rolagem */
  if (S.fundoAmbiente && S.fundoAmbiente.length) {
    const fundo = document.querySelector("[data-fundo]");
    fundo.hidden = false;
    document.body.classList.add("com-fundo");
    fundo.innerHTML = S.fundoAmbiente.map((src, i) => `<img src="${esc(src)}" alt="" class="${i === 0 ? "on" : ""}" ${i ? "loading=\"lazy\"" : ""}>`).join("");
    const imgs = [...fundo.children];
    let atual = 0;
    const troca = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      const i = Math.min(imgs.length - 1, Math.floor(p * imgs.length));
      if (i !== atual) { imgs[atual].classList.remove("on"); imgs[i].classList.add("on"); atual = i; }
      fundo.style.setProperty("--desloca", (p * -6).toFixed(2) + "%");
    };
    addEventListener("scroll", troca, { passive: true }); troca();
  }

  document.querySelector("[data-servicos]").innerHTML = S.servicos
    .map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("");

  // 3º item opcional: dias da semana da linha (0 = domingo) para destacar "hoje"
  const dia = new Date().getDay();
  document.querySelector("[data-horarios]").insertAdjacentHTML("beforeend",
    S.horarios.map(([d, h, dias]) => { const hoje = Array.isArray(dias) && dias.includes(dia);
      return `<tr class="${hoje ? "hoje" : ""}"><td>${esc(d)}${hoje ? " (hoje)" : ""}</td><td>${esc(h)}</td></tr>`; }).join(""));

  /* ---------- Cardápio com abas ---------- */
  const cats = Object.keys(S.cardapio);
  const tabs = document.querySelector("[data-tabs]");
  const lista = document.querySelector("[data-menu]");
  lista.id = "menu-painel"; lista.setAttribute("role", "tabpanel");
  tabs.innerHTML = cats.map((c, i) =>
    `<button class="tab" role="tab" id="tab-${i}" aria-controls="menu-painel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c)}</button>`).join("");
  const mostra = (i, animar) => {
    tabs.querySelectorAll(".tab").forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    lista.setAttribute("aria-labelledby", `tab-${i}`);
    lista.innerHTML = S.cardapio[cats[i]].map(([n, d, p]) =>
      `<article class="prato"><h3>${esc(n)}</h3><p>${esc(d)}</p>${p ? `<span class="preco${/^PENDENTE/.test(p) ? " pendente" : ""}">${esc(p)}</span>` : ""}</article>`).join("");
    lista.classList.remove("troca"); if (animar) { void lista.offsetWidth; lista.classList.add("troca"); }
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) mostra([...tabs.children].indexOf(b), true); });
  tabs.addEventListener("keydown", (e) => {
    const cur = [...tabs.children].findIndex((b) => b.getAttribute("aria-selected") === "true");
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    const n = (cur + dir + cats.length) % cats.length; mostra(n, true); tabs.children[n].focus();
  });
  mostra(0, false);

  /* ---------- Nav sólida ao rolar ---------- */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Menu mobile ---------- */
  const menuBtn = nav.querySelector(".menu-btn");
  const fecha = (abrir) => {
    nav.classList.toggle("aberto", abrir);
    menuBtn.setAttribute("aria-expanded", abrir);
    menuBtn.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = abrir ? "hidden" : "";
  };
  menuBtn.addEventListener("click", () => fecha(!nav.classList.contains("aberto")));
  nav.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", () => fecha(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("aberto")) { fecha(false); menuBtn.focus(); } });

  /* ---------- Movimento: um único momento orquestrado ---------- */
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduz || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
      const alvo = document.querySelector(a.getAttribute("href"));
      if (alvo) { e.preventDefault(); lenis.scrollTo(alvo, { offset: -60 }); }
    }));
  }

  // Entrada: a foto acende devagar e as letras sobem
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".hero-word .ch", { yPercent: 110, opacity: 0, duration: 1.4, stagger: 0.06 })
    .from(".hero-window", { opacity: 0, duration: 1.8, ease: "power2.out" }, 0)
    .from(".hero-foot > *", { y: 16, opacity: 0, duration: 1, stagger: 0.1 }, 0.9);

  // Ao rolar: a foto desce um pouco mais devagar que a página (parallax leve)
  gsap.to(".hero-window img", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-word", { yPercent: -30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // Parallax discreto na foto da história
  gsap.fromTo(".historia-foto img", { yPercent: -8 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".historia", scrub: true } });
})();
