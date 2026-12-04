/* MAXENDIA · page logic. Content lives in content.js. */
(function () {
  const M = window.MODEL;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const UI = {
    es: {
      "nav.portfolio": "Portafolio", "nav.about": "Perfil", "nav.perfume": "Perfume",
      "nav.premium": "Exclusivo", "nav.contact": "Contacto", "hero.scroll": "Descubre",
      "portfolio.title": "Portafolio", "about.title": "Perfil",
      "digitals.title": "Digitales", "digitals.sub": "Sin retoque · Luz natural",
      "premium.title": "Colección Privada", "premium.lead": "Contenido exclusivo, solo para miembros.",
      "premium.join": "Acceder", "premium.note": "Pago seguro. Solo mayores de 18 años.",
      "contact.eyebrow": "Booking y colaboraciones", "backstage.title": "Detrás de cámaras",
      buy: "Comprar", add: "Añadir", soon: "Próximamente", photo: "Foto", placeholder: "Foto próximamente",
    },
    en: {
      "nav.portfolio": "Portfolio", "nav.about": "Profile", "nav.perfume": "Perfume",
      "nav.premium": "Exclusive", "nav.contact": "Contact", "hero.scroll": "Discover",
      "portfolio.title": "Portfolio", "about.title": "Profile",
      "digitals.title": "Digitals", "digitals.sub": "Unretouched · Natural light",
      "premium.title": "Private Collection", "premium.lead": "Exclusive content, members only.",
      "premium.join": "Get access", "premium.note": "Secure payment. 18+ only.",
      "contact.eyebrow": "Booking & collaborations", "backstage.title": "Behind the scenes",
      buy: "Buy", add: "Add to bag", soon: "Coming soon", photo: "Photo", placeholder: "Photo coming soon",
    },
  };

  let lang = localStorage.getItem("lang") || (navigator.language || "es").slice(0, 2);
  if (!UI[lang]) lang = "es";
  let imperial = false;

  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.es : v ?? "");
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), M);

  /* image with graceful placeholder if the file is missing */
  function img(src, label) {
    const wrap = document.createElement("div");
    wrap.style.cssText = "width:100%;height:100%";
    const ph = () => { wrap.innerHTML = `<div class="ph"><span>${label || UI[lang].placeholder}</span></div>`; };
    if (!src) { ph(); return wrap; }
    const i = new Image();
    i.loading = "lazy"; i.decoding = "async"; i.alt = (M.name.first + " " + M.name.last).trim() || "MAXENDIA";
    i.onerror = ph;
    i.src = src;
    wrap.appendChild(i);
    return wrap;
  }

  /* ---------- render ---------- */
  function render() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => (el.textContent = UI[lang][el.dataset.i18n]));
    $$("[data-model]").forEach((el) => {
      const k = el.dataset.model;
      const hasName = !!(M.name.first || M.name.last);
      const ht = (M.heroTitle && (M.heroTitle[lang] || M.heroTitle.es)) || ["", ""];
      if (k === "first") el.textContent = hasName ? M.name.first : ht[0];
      else if (k === "last") el.textContent = hasName ? M.name.last : ht[1];
      else if (k === "tagline" && !hasName) el.textContent = "";
      else el.textContent = t(get(k));
    });
    $$(".lang button").forEach((b) => b.classList.toggle("is-active", b.dataset.lang === lang));
    $(".hero__name").classList.toggle("is-title", !(M.name.first || M.name.last));
    document.title = [M.name.first, M.name.last].join(" ").trim() ? `${M.name.first} ${M.name.last} · MAXENDIA` : "MAXENDIA · Model";

    // single images
    $$("img[data-src]").forEach((el) => {
      const src = get(el.dataset.src);
      const node = img(typeof src === "object" ? src.src : src, el.dataset.src === "hero" ? " " : "");
      node.dataset.srcKey = el.dataset.src;
      if (el.dataset.src === "hero" && M.heroPosition) { const im = node.querySelector("img"); if (im) { im.style.objectPosition = M.heroPosition; im.loading = "eager"; } }
      el.replaceWith(node);
    });

    // stats
    $("#stats").innerHTML = M.stats.map((s) => {
      const v = typeof s.metric === "object" ? t(s.metric) : imperial && s.imperial ? s.imperial : s.metric;
      return `<div class="stat reveal"><div class="stat__label">${t(s.label)}</div><div class="stat__value">${v}</div></div>`;
    }).join("");

    // gallery
    const g = $("#gallery"); g.innerHTML = "";
    M.portfolio.forEach((p, i) => {
      const f = document.createElement("figure");
      f.className = `tile tile--${p.shape || "tall"} reveal`;
      f.appendChild(img(p.src, `${UI[lang].photo} ${String(i + 1).padStart(2, "0")}`));
      f.insertAdjacentHTML("beforeend", `<figcaption>${p.caption || ""}</figcaption>`);
      f.onclick = () => openLB(M.portfolio.map((x) => ({ src: x.src, cap: x.caption })), i);
      g.appendChild(f);
    });

    // highlights
    $("#highlights").innerHTML = M.highlights.map((h) =>
      `<li><time>${h.year}</time><div><b>${t(h.title)}</b><small>${h.where}</small></div></li>`).join("");

    // polaroids
    const pol = $("#polaroids"); pol.innerHTML = "";
    M.digitals.forEach((d, i) => {
      const f = document.createElement("figure");
      f.className = "polaroid reveal";
      const fr = document.createElement("div"); fr.className = "frame";
      fr.appendChild(img(d.src, t(d.caption)));
      f.appendChild(fr);
      f.insertAdjacentHTML("beforeend", `<figcaption>${t(d.caption)}</figcaption>`);
      f.onclick = () => openLB(M.digitals.map((x) => ({ src: x.src, cap: t(x.caption) })), i);
      pol.appendChild(f);
    });

    // backstage
    const bs = $("#backstageGrid");
    if (bs) {
      bs.innerHTML = "";
      (M.backstage || []).forEach((b, i) => {
        const f = document.createElement("figure"); f.className = "reveal";
        f.appendChild(img(b.src, t(b.caption)));
        f.insertAdjacentHTML("beforeend", `<figcaption>${t(b.caption)}</figcaption>`);
        f.onclick = () => openLB(M.backstage.map((x) => ({ src: x.src, cap: t(x.caption) })), i);
        bs.appendChild(f);
      });
      $("#backstage").hidden = !(M.backstage || []).length;
    }

    // video
    if (M.video) { $("#video").hidden = false; $("#reel").src = M.video; }

    // perfume
    const pr = $("#products"); pr.innerHTML = "";
    M.perfume.products.forEach((p) => {
      const a = document.createElement("article");
      a.className = "product reveal";
      const im = document.createElement("div"); im.className = "product__img";
      im.appendChild(img(p.img, p.name));
      a.appendChild(im);
      const has = !!p.buyUrl;
      const demo = !has && M.stripe && M.stripe.mode === "demo";
      a.insertAdjacentHTML("beforeend", `
        <h3>${p.name}</h3>
        <p class="product__notes">${t(p.notes)}</p>
        <div class="product__row">
          <span class="product__price">${p.price}<small>${p.size}</small></span>
          ${demo ? `<button class="btn js-add" data-i="${M.perfume.products.indexOf(p)}">${UI[lang].add}</button>`
            : `<a class="btn ${has ? "" : "is-soon"}" ${has ? `href="${p.buyUrl}" target="_blank" rel="noopener"` : ""}>${has ? UI[lang].buy : UI[lang].soon}</a>`}
        </div>`);
      pr.appendChild(a);
    });

    // premium
    const pv = $("#premiumPreviews"); pv.innerHTML = "";
    M.premium.previews.forEach((s) => pv.appendChild(img(s, " ")));
    $("#perks").innerHTML = M.premium.perks.map((p) => `<li>${t(p)}</li>`).join("");
    const jb = $("#joinBtn");
    if (M.premium.joinUrl) { jb.href = M.premium.joinUrl; jb.classList.remove("is-soon"); }
    else if (M.stripe && M.stripe.mode === "demo") { jb.removeAttribute("href"); jb.classList.remove("is-soon"); jb.classList.add("js-join"); }
    else { jb.removeAttribute("href"); jb.classList.add("is-soon"); jb.textContent = UI[lang].soon; }

    // contact
    const c = M.contact;
    const mail = $("#mail"); mail.textContent = c.email; mail.href = `mailto:${c.email}`;
    const links = [];
    if (c.instagram) links.push(`<a href="https://instagram.com/${c.instagram}" target="_blank" rel="noopener">Instagram</a>`);
    if (c.whatsapp) links.push(`<a href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>`);
    if (c.agency) links.push(`<a href="mailto:${c.email}">${c.agency}</a>`);
    $("#contactLinks").innerHTML = links.join("");
    $("#year").textContent = new Date().getFullYear();

    // Stripe test-mode ribbon
    let rib = $("#testRibbon");
    if (M.stripe && (M.stripe.mode === "test" || M.stripe.mode === "demo")) {
      if (!rib) { rib = document.createElement("div"); rib.id = "testRibbon"; rib.className = "test-ribbon"; document.body.appendChild(rib); }
      rib.textContent = M.stripe.mode === "demo"
        ? (lang === "es" ? "DEMO · Sin cobros reales" : "DEMO · No real charges")
        : (lang === "es" ? "MODO PRUEBA · No se cobra dinero real" : "TEST MODE · No real charges");
    } else if (rib) rib.remove();

    if (window.DemoCheckout) window.DemoCheckout.refresh(lang);
    observe();
  }

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  const observe = () => $$(".reveal:not(.is-in)").forEach((el) => io.observe(el));

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"); let set = [], idx = 0;
  function showLB() {
    const fig = $(".lightbox__fig", lb);
    const old = fig.firstElementChild; const node = img(set[idx].src, set[idx].cap);
    fig.replaceChild(node, old);
    $("figcaption", fig).textContent = `${set[idx].cap || ""}  ·  ${idx + 1} / ${set.length}`;
  }
  function openLB(s, i) { set = s; idx = i; showLB(); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); }
  function closeLB() { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); }
  const step = (d) => { idx = (idx + d + set.length) % set.length; showLB(); };
  $(".lightbox__close").onclick = closeLB;
  $(".lightbox__prev").onclick = () => step(-1);
  $(".lightbox__next").onclick = () => step(1);
  lb.onclick = (e) => { if (e.target === lb) closeLB(); };
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- controls ---------- */
  $$(".lang button").forEach((b) => (b.onclick = () => {
    lang = b.dataset.lang; localStorage.setItem("lang", lang); render();
  }));
  $("#unitToggle").onclick = () => { imperial = !imperial; render(); };
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("is-solid", scrollY > 60), { passive: true });

  /* images with data-src only exist on first render; keep a stable copy */
  render();
  // after first render, data-src imgs are replaced; re-render on lang change updates text & lists only
})();
