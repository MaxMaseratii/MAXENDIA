/* DEMO CHECKOUT — visual mock only. No payment is processed and nothing is
   sent anywhere. Active when MODEL.stripe.mode === "demo" (js/content.js).
   Replace with real Stripe Payment Links later. */
(function () {
  const M = window.MODEL;
  if (!M || !M.stripe || M.stripe.mode !== "demo") return;

  const T = {
    es: {
      bag: "Bolsa", empty: "Tu bolsa está vacía.", checkout: "Pagar", subtotal: "Subtotal", shipping: "Envío",
      free: "Gratis", total: "Total", remove: "Quitar", email: "Correo electrónico", card: "Información de la tarjeta",
      name: "Nombre en la tarjeta", address: "Dirección de envío", street: "Calle y número", city: "Ciudad",
      zip: "C.P.", country: "País", pay: "Pagar", secure: "Pago seguro con Stripe",
      demo: "DEMO · No se procesa ningún cargo", processing: "Procesando…",
      thanks: "¡Gracias por tu compra!", thanksSub: "Recibirás un correo con tu recibo y el número de guía.",
      continue: "Seguir explorando", member: "Colección Privada", monthly: "Suscripción mensual",
      welcome: "Bienvenida a la Colección Privada", welcomeSub: "Tu acceso está activo. Disfruta el contenido exclusivo.",
      open: "Ver colección", unlocked: "Desbloqueado", reset: "Reiniciar demo",
    },
    en: {
      bag: "Bag", empty: "Your bag is empty.", checkout: "Checkout", subtotal: "Subtotal", shipping: "Shipping",
      free: "Free", total: "Total", remove: "Remove", email: "Email", card: "Card information",
      name: "Name on card", address: "Shipping address", street: "Street address", city: "City",
      zip: "ZIP", country: "Country", pay: "Pay", secure: "Secure payment with Stripe",
      demo: "DEMO · No charge is processed", processing: "Processing…",
      thanks: "Thank you for your order!", thanksSub: "You'll get an email with your receipt and tracking number.",
      continue: "Keep exploring", member: "Private Collection", monthly: "Monthly subscription",
      welcome: "Welcome to the Private Collection", welcomeSub: "Your access is active. Enjoy the exclusive content.",
      open: "View collection", unlocked: "Unlocked", reset: "Reset demo",
    },
  };
  let lang = document.documentElement.lang || "es";
  const t = (k) => (T[lang] || T.es)[k];
  const tx = (v) => (v && typeof v === "object" ? v[lang] ?? v.es : v);
  const num = (p) => Number(String(p).replace(/[^0-9.]/g, "")) || 0;
  const money = (n) => "$" + n.toLocaleString("en-US") + " MXN";
  const bag = JSON.parse(sessionStorage.getItem("demoBag") || "[]"); // [{i, qty}]
  const save = () => sessionStorage.setItem("demoBag", JSON.stringify(bag));
  const isMember = () => sessionStorage.getItem("demoMember") === "1";

  /* ---------- DOM ---------- */
  const root = document.createElement("div");
  root.innerHTML = `
    <div class="dc-overlay" id="dcOverlay"></div>
    <aside class="dc-drawer" id="dcDrawer" aria-label="Bag">
      <header><h3 id="dcBagTitle"></h3><button class="dc-x" data-close>×</button></header>
      <div class="dc-items" id="dcItems"></div>
      <footer id="dcBagFoot"></footer>
    </aside>
    <div class="dc-modal" id="dcModal" role="dialog" aria-modal="true"></div>`;
  document.body.appendChild(root);

  const bagBtn = document.createElement("button");
  bagBtn.className = "dc-bagbtn";
  bagBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><span id="dcCount">0</span>`;
  const nav = document.querySelector(".nav");
  nav.insertBefore(bagBtn, nav.querySelector(".lang"));

  const $ = (s) => document.querySelector(s);
  const drawer = $("#dcDrawer"), overlay = $("#dcOverlay"), modal = $("#dcModal");

  function openDrawer() { renderBag(); drawer.classList.add("is-open"); overlay.classList.add("is-open"); }
  function closeAll() { drawer.classList.remove("is-open"); modal.classList.remove("is-open"); overlay.classList.remove("is-open"); }
  overlay.onclick = closeAll;
  bagBtn.onclick = openDrawer;
  addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

  function renderBag() {
    $("#dcBagTitle").textContent = t("bag");
    $("#dcCount").textContent = bag.reduce((a, b) => a + b.qty, 0);
    const items = $("#dcItems");
    if (!bag.length) { items.innerHTML = `<p class="dc-empty">${t("empty")}</p>`; $("#dcBagFoot").innerHTML = ""; return; }
    items.innerHTML = bag.map((b, k) => {
      const p = M.perfume.products[b.i];
      return `<div class="dc-item">
        <div class="dc-thumb"><img src="${p.img}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph'}))" alt=""></div>
        <div class="dc-info"><b>${p.name}</b><small>${tx(p.notes)}</small><small>${p.size}</small>
          <div class="dc-qty"><button data-q="${k}" data-d="-1">−</button><span>${b.qty}</span><button data-q="${k}" data-d="1">+</button></div></div>
        <div class="dc-price">${money(num(p.price) * b.qty)}</div></div>`;
    }).join("");
    const sub = bag.reduce((a, b) => a + num(M.perfume.products[b.i].price) * b.qty, 0);
    $("#dcBagFoot").innerHTML = `
      <div class="dc-row"><span>${t("subtotal")}</span><span>${money(sub)}</span></div>
      <div class="dc-row"><span>${t("shipping")}</span><span>${t("free")}</span></div>
      <button class="btn btn--gold dc-full" data-go="bag">${t("checkout")} · ${money(sub)}</button>`;
  }

  /* ---------- checkout (Stripe-style) ---------- */
  function checkout(kind) {
    const isBag = kind === "bag";
    const lines = isBag
      ? bag.map((b) => { const p = M.perfume.products[b.i]; return { name: p.name, sub: `${p.size} · ×${b.qty}`, img: p.img, amt: num(p.price) * b.qty }; })
      : [{ name: t("member"), sub: t("monthly"), img: M.premium.previews[0], amt: num(tx(M.premium.price)) }];
    const total = lines.reduce((a, l) => a + l.amt, 0);
    const per = isBag ? "" : (lang === "es" ? " / mes" : " / month");
    modal.innerHTML = `
      <div class="dc-sheet">
        <section class="dc-summary">
          <button class="dc-back" data-close>← MAXENDIA</button>
          <p class="dc-label">${isBag ? M.perfume.brand : t("member")}</p>
          <p class="dc-total">${money(total)}<small>${per}</small></p>
          <div class="dc-lines">${lines.map((l) => `
            <div class="dc-line"><div class="dc-thumb"><img src="${l.img}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ph'}))" alt=""></div>
            <div><b>${l.name}</b><small>${l.sub}</small></div><span>${money(l.amt)}</span></div>`).join("")}</div>
          <div class="dc-row"><span>${t("subtotal")}</span><span>${money(total)}</span></div>
          ${isBag ? `<div class="dc-row"><span>${t("shipping")}</span><span>${t("free")}</span></div>` : ""}
          <div class="dc-row dc-row--total"><span>${t("total")}</span><span>${money(total)}${per}</span></div>
        </section>
        <form class="dc-form" id="dcForm" autocomplete="off">
          <div class="dc-demo">${t("demo")}</div>
          <label>${t("email")}<input type="email" value="cliente@ejemplo.com"></label>
          ${isBag ? `
          <label>${t("address")}<input placeholder="${t("street")}" value="Av. Presidente Masaryk 123"></label>
          <div class="dc-split"><input placeholder="${t("city")}" value="Ciudad de México"><input placeholder="${t("zip")}" value="11560"></div>` : ""}
          <label>${t("card")}
            <div class="dc-card"><input value="4242 4242 4242 4242" inputmode="numeric"><span class="dc-brands"><i>VISA</i><i>MC</i><i>AMEX</i></span></div>
            <div class="dc-split dc-split--joined"><input value="12 / 28"><input value="123"></div>
          </label>
          <label>${t("name")}<input value="Cliente Demo"></label>
          <label>${t("country")}<select><option>México</option><option>United States</option><option>España</option></select></label>
          <button type="submit" class="dc-pay" id="dcPay">${t("pay")} ${money(total)}${per}</button>
          <p class="dc-secure"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg> ${t("secure")}</p>
        </form>
      </div>`;
    drawer.classList.remove("is-open");
    overlay.classList.add("is-open");
    modal.classList.add("is-open");
    $("#dcForm").onsubmit = (e) => {
      e.preventDefault();
      const b = $("#dcPay"); b.disabled = true; b.innerHTML = `<span class="dc-spin"></span>${t("processing")}`;
      setTimeout(() => success(kind), 1400);
    };
  }

  function success(kind) {
    const isBag = kind === "bag";
    if (isBag) { bag.length = 0; save(); renderBag(); }
    else { sessionStorage.setItem("demoMember", "1"); applyMember(); }
    modal.innerHTML = `
      <div class="dc-sheet dc-sheet--done">
        <div class="dc-check"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
        <h3>${isBag ? t("thanks") : t("welcome")}</h3>
        <p>${isBag ? t("thanksSub") : t("welcomeSub")}</p>
        ${isBag ? `<button class="btn btn--gold" data-close>${t("continue")}</button>`
                : `<a class="btn btn--gold" href="privado.html">${t("open")}</a>`}
        <p class="dc-demo-note">${t("demo")}</p>
      </div>`;
  }

  /* ---------- paid gallery unlock ---------- */
  function applyMember() {
    const sec = document.getElementById("premium");
    if (!sec) return;
    sec.classList.toggle("is-unlocked", isMember());
    const jb = document.getElementById("joinBtn");
    if (isMember() && jb) {
      jb.textContent = t("open"); jb.href = "privado.html"; jb.classList.remove("js-join");
      let tag = document.getElementById("dcUnlocked");
      if (!tag) { tag = document.createElement("p"); tag.id = "dcUnlocked"; tag.className = "dc-unlocked"; jb.before(tag); }
      tag.textContent = "✦ " + t("unlocked");
      let r = document.getElementById("dcReset");
      if (!r) { r = document.createElement("button"); r.id = "dcReset"; r.className = "dc-reset"; jb.after(r);
        r.onclick = () => { sessionStorage.removeItem("demoMember"); location.reload(); }; }
      r.textContent = t("reset");
    }
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const add = e.target.closest(".js-add");
    if (add) {
      const i = +add.dataset.i; const f = bag.find((b) => b.i === i);
      f ? f.qty++ : bag.push({ i, qty: 1 }); save(); openDrawer(); return;
    }
    if (e.target.closest(".js-join")) { e.preventDefault(); checkout("premium"); return; }
    const q = e.target.closest("[data-q]");
    if (q) { const b = bag[+q.dataset.q]; b.qty += +q.dataset.d; if (b.qty < 1) bag.splice(+q.dataset.q, 1); save(); renderBag(); return; }
    if (e.target.closest("[data-go]")) { checkout("bag"); return; }
    if (e.target.closest("[data-close]")) closeAll();
  });

  window.DemoCheckout = {
    refresh(l) { lang = l; renderBag(); applyMember(); },
    open: openDrawer, checkout, // used for screenshots / demos
  };
})();
