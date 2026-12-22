(() => {
  const S = window.STORE, P = window.PRODUCTS, C = window.CATEGORIES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $("#app");
  const img = n => `assets/img/${n}.webp`;
  const fmt = n => n.toLocaleString("en-US");
  const egp = n => `${fmt(n)} <small>ج.م</small>`;
  const byId = id => P.find(p => p.id === id);
  const catName = id => (C.find(c => c.id === id) || {}).name || "";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const FREE_SHIP = 15000;

  /* ---------- state ---------- */
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  let cart = load("kg_cart", []);
  let wish = load("kg_wish", []);
  const cartTotal = () => cart.reduce((s, l) => s + (byId(l.id)?.price || 0) * l.qty, 0);
  const cartQty = () => cart.reduce((s, l) => s + l.qty, 0);

  function updateCounts() {
    const cc = $("#cartCount"), wc = $("#wishCount");
    cc.textContent = cartQty(); wc.textContent = wish.length;
    cc.style.display = cartQty() ? "" : "none"; wc.style.display = wish.length ? "" : "none";
  }
  function bump(el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }

  function addToCart(id, qty = 1) {
    const l = cart.find(x => x.id === id);
    l ? l.qty += qty : cart.push({ id, qty });
    save("kg_cart", cart); updateCounts(); bump($("#cartCount")); renderDrawer();
    toast(`✅ اتضاف للسلة — <a href="#/cart">شوف السلة</a>`);
  }
  function setQty(id, q) {
    const l = cart.find(x => x.id === id); if (!l) return;
    l.qty = Math.max(0, q); if (!l.qty) cart = cart.filter(x => x.id !== id);
    save("kg_cart", cart); updateCounts(); renderDrawer();
    if (location.hash.startsWith("#/cart") || location.hash.startsWith("#/checkout")) route();
  }
  function toggleWish(id) {
    wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
    save("kg_wish", wish); updateCounts(); bump($("#wishCount"));
    $$(`.fav[data-id="${id}"]`).forEach(b => b.classList.toggle("on", wish.includes(id)));
    toast(wish.includes(id) ? "❤️ اتضاف للمفضلة" : "اتشال من المفضلة");
  }

  let tt;
  function toast(html) { const t = $("#toast"); t.innerHTML = html; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600); }

  /* ---------- components ---------- */
  const stars = r => `<span class="stars">${"★".repeat(Math.round(r))}${"☆".repeat(5 - Math.round(r))} <small>${r}</small></span>`;
  const monthly = p => Math.ceil(p / 12 / 10) * 10;
  function card(p) {
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    return `<article class="card">
      <a class="card__img" href="#/p/${p.id}">
        <img src="${img(p.imgs[0])}" alt="${esc(p.name)}" loading="lazy">
        ${p.imgs[1] ? `<img class="alt" src="${img(p.imgs[1])}" alt="" loading="lazy">` : ""}
      </a>
      <div class="badges">${off ? `<span class="badge sale">-${off}%</span>` : ""}${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <button class="fav ${wish.includes(p.id) ? "on" : ""}" data-id="${p.id}" data-act="wish" aria-label="أضف للمفضلة"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg></button>
      <div class="card__body">
        <span class="card__brand">${p.brand}</span>
        <a class="card__name" href="#/p/${p.id}">${esc(p.name)}</a>
        ${stars(p.rating)}
        <div class="price"><b>${egp(p.price)}</b>${p.old ? `<s>${fmt(p.old)}</s>` : ""}</div>
        ${p.price >= 5000 ? `<span class="inst">أو ${fmt(monthly(p.price))} ج/شهر لمدة 12 شهر</span>` : ""}
        <button class="btn btn-primary btn-sm add" data-act="add" data-id="${p.id}"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6"/></svg>أضف للسلة</button>
      </div>
    </article>`;
  }

  /* ---------- views ---------- */
  const views = {};

  views.home = () => {
    const deals = P.filter(p => p.old).sort((a, b) => (b.old - b.price) / b.old - (a.old - a.price) / a.old).slice(0, 8);
    const best = ["sharp-fl-9", "toshiba-4d-450", "lagermania-90", "tornado-airfryer", "grouhy-43", "toshiba-tt-12", "tornado-mw-25", "atlantic-50"].map(byId);
    const slides = [
      { img: "fb-storefront", tag: "وكيل وموزع معتمد", t: "كرم جروب للأجهزة الكهربائية", p: "كل أجهزة بيتك من أكبر الماركات، بضمان الوكيل وأسعار المعرض… ودلوقتي أونلاين.", cta: ["#/shop", "تسوق دلوقتي"] },
      { img: "fb-cashback", tag: "عرض العربي", t: "كاش باك أكتر… هدايا لحد 8000 جنيه", p: "اشتري بـ 40 ألف وأكتر وخد منتج هدية على حسب قيمة فاتورتك.", cta: ["#/offers", "شوف العروض"] },
      { img: "sh-washers-wall", tag: "غسالات", t: "غسالات شارب وهيتاشي وإل جي", p: "فول أوتوماتيك وانفرتر بأسعار تبدأ من 22,999 جنيه وتقسيط مريح.", cta: ["#/shop/washers", "اختار غسالتك"] },
      { img: "sh-counter", tag: "صناع الثقة", t: "زورنا في أبنوب أو اطلب من بيتك", p: "شارع بورسعيد أمام المحكمة — ومفتوحين طول الوقت.", cta: ["#/about", "عنوان المعرض"] }
    ];
    return `
    <section class="hero wrap">
      <div class="hero__grid">
        <div class="slider" id="slider">
          ${slides.map((s, i) => `<div class="slide ${i ? "" : "on"}"><img src="${img(s.img)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}><div class="slide__txt"><span class="tag">${s.tag}</span>${i ? `<h2>${s.t}</h2>` : `<h1>${s.t}</h1>`}<p>${s.p}</p><a class="btn btn-accent" href="${s.cta[0]}">${s.cta[1]}</a></div></div>`).join("")}
          <div class="dots">${slides.map((_, i) => `<button class="${i ? "" : "on"}" data-i="${i}" aria-label="شريحة ${i + 1}"></button>`).join("")}</div>
        </div>
        <div class="hero__side">
          <a class="promo" href="#/p/toshiba-4d-450"><img src="${img("fb-toshiba-fridge")}" alt="ثلاجة توشيبا 4 باب"><span>توشيبا 4 باب بـ 60,999</span></a>
          <a class="promo" href="#/p/tornado-airfryer"><img src="${img("fb-tornado-airfryer")}" alt="قلاية تورنيدو"><span>قلاية تورنيدو بـ 4,329</span></a>
        </div>
      </div>
      <div class="trust">
        <div><i>💵</i><span><b>الدفع عند الاستلام</b><small>أو إنستاباي وفودافون كاش</small></span></div>
        <div><i>🚚</i><span><b>توصيل وتركيب</b><small>مجاني داخل أبنوب</small></span></div>
        <div><i>🛡️</i><span><b>ضمان الوكيل</b><small>على كل الأجهزة</small></span></div>
        <div><i>📆</i><span><b>تقسيط مريح</b><small>لحد 12 شهر</small></span></div>
      </div>
    </section>

    <section class="section wrap reveal">
      <div class="sec-head"><div><h2>تسوق حسب القسم</h2><p>كل اللي بيتك محتاجه في مكان واحد</p></div><a class="link-more" href="#/shop">كل المنتجات ←</a></div>
      <div class="cats">${C.map(c => `<a class="cat" href="#/shop/${c.id}"><span class="cat__img"><img src="${c.img}" alt="${c.name}" loading="lazy"></span>${c.name}</a>`).join("")}</div>
    </section>

    <section class="section wrap reveal">
      <div class="deals">
        <div class="sec-head"><div><h2>🔥 عروض الأسبوع</h2><p>الأسعار دي لحد ما العداد يخلص</p></div><div class="timer" id="timer"></div></div>
        <div class="hscroll">${deals.map(card).join("")}</div>
      </div>
    </section>

    <section class="section wrap reveal">
      <div class="sec-head"><div><h2>الأكثر طلبًا</h2><p>اختيارات عملاء كرم جروب</p></div><a class="link-more" href="#/shop">شوف الكل ←</a></div>
      <div class="grid">${best.map(card).join("")}</div>
    </section>

    <section class="section wrap reveal">
      <div class="sec-head"><div><h2>عروض وهدايا</h2><p>من العربي جروب وشركائنا</p></div><a class="link-more" href="#/offers">كل العروض ←</a></div>
      <div class="offers">${window.OFFERS.slice(1, 5).map(o => `<a class="offer" href="#/offers"><img src="${img(o.img)}" alt="${o.title}" loading="lazy"><div><b>${o.title}</b><small>${o.text}</small></div></a>`).join("")}</div>
    </section>

    <section class="section reveal">
      <div class="wrap sec-head"><div><h2>ماركات بنتعامل معاها</h2><p>وكيل وموزع معتمد لكبرى الشركات</p></div></div>
      <div class="brands"><div class="brands__track">${[...window.BRANDS, ...window.BRANDS].map(b => `<span>${b}</span>`).join("")}</div></div>
    </section>

    <section class="section wrap reveal">
      <div class="showroom">
        <img src="${img("fb-storefront")}" alt="معرض كرم جروب في أبنوب" loading="lazy">
        <div class="showroom__txt">
          <h2>معرضنا في أبنوب</h2>
          <p class="muted">${S.tagline}. تعالى شوف الأجهزة بنفسك واختار براحتك.</p>
          <ul><li>📍 ${S.address}</li><li>🕘 ${S.hours}</li><li>📞 ${S.phones.join(" • ")}</li></ul>
          <div class="btns"><a class="btn btn-primary" href="${S.mapUrl}" target="_blank" rel="noopener">افتح على الخريطة</a><a class="btn btn-wa" href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener">كلمنا واتساب</a></div>
        </div>
      </div>
    </section>`;
  };

  views.shop = (cat, q) => {
    const st = (views.shop.state = views.shop.state || { brands: [], min: "", max: "", sort: "pop" });
    st.cat = cat || ""; st.q = q || "";
    const shell = `
    <div class="wrap page-head">
      <div class="crumbs"><a href="#/">الرئيسية</a> / ${cat ? `<a href="#/shop">المنتجات</a> / ${catName(cat)}` : q ? `بحث` : "كل المنتجات"}</div>
      <h1>${cat ? catName(cat) : q ? `نتائج البحث عن «${esc(q)}»` : "كل المنتجات"}</h1>
    </div>
    <div class="wrap section" style="padding-top:12px">
      <div class="chips" style="margin-bottom:16px"><a class="chip ${!cat ? "on" : ""}" href="#/shop">الكل</a>${C.map(c => `<a class="chip ${cat === c.id ? "on" : ""}" href="#/shop/${c.id}">${c.name}</a>`).join("")}</div>
      <div class="shop">
        <aside class="filters" id="filters">
          <h4>الماركة</h4><div id="fBrands"></div>
          <h4>السعر (ج.م)</h4><div class="range"><input id="fMin" type="number" placeholder="من" value="${st.min}"><input id="fMax" type="number" placeholder="إلى" value="${st.max}"></div>
          <h4>المميزات</h4><label class="chk"><input type="checkbox" id="fSale" ${st.sale ? "checked" : ""}> عليه خصم</label><label class="chk"><input type="checkbox" id="fInst" ${st.inst ? "checked" : ""}> متاح بالتقسيط</label>
          <button class="btn btn-ghost btn-block btn-sm" id="fReset" style="margin-top:14px">مسح الفلاتر</button>
          <button class="btn btn-primary btn-block btn-sm only-m" id="fDone" style="margin-top:8px">عرض النتائج</button>
        </aside>
        <div>
          <div class="toolbar"><span class="muted" id="resCount"></span>
            <div style="display:flex;gap:8px"><button class="btn btn-ghost btn-sm mobile-filter" id="fOpen">⚙️ فلترة</button>
            <select id="fSort" aria-label="ترتيب"><option value="pop">الأكثر طلبًا</option><option value="low">السعر: من الأقل</option><option value="high">السعر: من الأعلى</option><option value="off">أعلى خصم</option></select></div>
          </div>
          <div class="grid" id="results"></div>
        </div>
      </div>
    </div>`;
    setTimeout(() => shopBind(st), 0);
    return shell;
  };
  function shopBind(st) {
    const base = P.filter(p => (!st.cat || p.cat === st.cat) && (!st.q || (p.name + p.brand + catName(p.cat)).toLowerCase().includes(st.q.toLowerCase())));
    const brands = [...new Set(base.map(p => p.brand))];
    $("#fBrands").innerHTML = brands.map(b => `<label class="chk"><input type="checkbox" value="${b}" ${st.brands.includes(b) ? "checked" : ""}> ${b} <small>${base.filter(p => p.brand === b).length}</small></label>`).join("");
    $("#fSort").value = st.sort;
    const apply = () => {
      st.brands = $$("#fBrands input:checked").map(i => i.value).filter(b => brands.includes(b));
      st.min = $("#fMin").value; st.max = $("#fMax").value; st.sort = $("#fSort").value; st.sale = $("#fSale").checked; st.inst = $("#fInst").checked;
      let r = base.filter(p => (!st.brands.length || st.brands.includes(p.brand)) && (!st.min || p.price >= +st.min) && (!st.max || p.price <= +st.max) && (!st.sale || p.old) && (!st.inst || p.price >= 5000));
      if (st.sort === "low") r.sort((a, b) => a.price - b.price);
      if (st.sort === "high") r.sort((a, b) => b.price - a.price);
      if (st.sort === "off") r.sort((a, b) => ((b.old || b.price) - b.price) / (b.old || b.price) - ((a.old || a.price) - a.price) / (a.old || a.price));
      if (st.sort === "pop") r.sort((a, b) => b.rating - a.rating);
      $("#resCount").textContent = `${r.length} منتج`;
      $("#results").innerHTML = r.length ? r.map(card).join("") : `<div class="empty" style="grid-column:1/-1"><div class="big">🔎</div>مفيش منتجات بالمواصفات دي — جرب تغيّر الفلاتر<br><br><a class="btn btn-wa" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent("السلام عليكم، بدور على: " + (st.q || catName(st.cat) || "جهاز"))}" target="_blank" rel="noopener">اسألنا على واتساب</a></div>`;
    };
    $("#filters").addEventListener("input", apply); $("#fSort").addEventListener("change", apply);
    $("#fReset").onclick = () => { $$("#filters input[type=checkbox]").forEach(i => i.checked = false); $("#fMin").value = $("#fMax").value = ""; apply(); };
    $("#fOpen").onclick = () => $("#filters").classList.add("open");
    $("#fDone").onclick = () => $("#filters").classList.remove("open");
    apply();
  }

  views.product = id => {
    const p = byId(id); if (!p) return views.notfound();
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const related = P.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const waText = encodeURIComponent(`السلام عليكم 👋\nعايز أطلب: ${p.name}\nالسعر: ${fmt(p.price)} ج.م\nمن موقع كرم جروب`);
    return `
    <div class="wrap page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / <a href="#/shop/${p.cat}">${catName(p.cat)}</a> / ${p.brand}</div></div>
    <div class="wrap section" style="padding-top:10px">
      <div class="pdp">
        <div class="pdp__gallery">
          <div class="pdp__main"><div class="badges">${off ? `<span class="badge sale">-${off}%</span>` : ""}${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div><img id="mainImg" src="${img(p.imgs[0])}" alt="${esc(p.name)}"></div>
          ${p.imgs.length > 1 ? `<div class="thumbs">${p.imgs.map((m, i) => `<button class="${i ? "" : "on"}" data-img="${img(m)}"><img src="${img(m)}" alt=""></button>`).join("")}</div>` : ""}
        </div>
        <div class="pdp__info">
          <span class="card__brand">${p.brand}</span>
          <h1>${esc(p.name)}</h1>
          ${stars(p.rating)} <span class="muted" style="font-size:13px">• متوفر في المعرض ✅</span>
          <div class="pdp__price"><b>${fmt(p.price)} ج.م</b>${p.old ? `<s>${fmt(p.old)} ج.م</s><span class="save">وفّر ${fmt(p.old - p.price)} ج.م</span>` : ""}</div>
          ${p.price >= 5000 ? `<div class="box inst-box"><span style="font-size:26px">📆</span><div><b>قسّطها على 12 شهر</b><div class="muted" style="font-size:13.5px">قسط يبدأ من ${fmt(monthly(p.price))} ج.م في الشهر — اسألنا عن التفاصيل</div></div></div>` : ""}
          <div class="buy-row">
            <div class="qty"><button data-q="-1" aria-label="أقل">−</button><span id="pq">1</span><button data-q="1" aria-label="أكتر">+</button></div>
            <button class="btn btn-primary" id="pAdd"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.5L21 8H6"/></svg>أضف للسلة</button>
            <button class="icon-btn fav ${wish.includes(p.id) ? "on" : ""}" style="position:static;width:48px;height:48px;border:1.5px solid var(--line)" data-id="${p.id}" data-act="wish" aria-label="المفضلة"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.3 6c-2.3 4.6-9.3 9-9.3 9z"/></svg></button>
          </div>
          <div class="buy-row" style="margin-top:10px">
            <button class="btn btn-accent" id="pBuy" style="flex:1">اشتري دلوقتي</button>
            <a class="btn btn-wa" style="flex:1" href="https://wa.me/${S.whatsapp}?text=${waText}" target="_blank" rel="noopener">اطلب على واتساب</a>
          </div>
          <div class="box perks"><div>🚚 توصيل مجاني داخل أبنوب</div><div>🛡️ ضمان الوكيل</div><div>💵 الدفع عند الاستلام</div><div>🔧 تركيب بواسطة الوكيل</div></div>
          <div class="box"><h3 style="font-size:16px;margin-bottom:6px">المواصفات</h3><table class="specs">${Object.entries({ "الماركة": p.brand, "القسم": catName(p.cat), ...p.specs }).map(([k, v]) => `<tr><td>${k}</td><td>${esc(v)}</td></tr>`).join("")}</table></div>
        </div>
      </div>
      ${related.length ? `<div class="section"><div class="sec-head"><h2>منتجات مشابهة</h2><a class="link-more" href="#/shop/${p.cat}">شوف القسم ←</a></div><div class="grid">${related.map(card).join("")}</div></div>` : ""}
    </div>`;
  };
  function productBind(id) {
    let q = 1;
    $$("[data-q]").forEach(b => b.onclick = () => { q = Math.max(1, q + +b.dataset.q); $("#pq").textContent = q; });
    $("#pAdd").onclick = () => addToCart(id, q);
    $("#pBuy").onclick = () => { addToCart(id, q); location.hash = "#/checkout"; };
    $$(".thumbs button").forEach(b => b.onclick = () => { $$(".thumbs button").forEach(x => x.classList.remove("on")); b.classList.add("on"); $("#mainImg").src = b.dataset.img; });
    $("#mainImg").onclick = e => lightbox(e.target.src);
  }

  function summaryHTML(fee = 0) {
    const sub = cartTotal();
    return `<div class="sum-row"><span>إجمالي المنتجات</span><b>${fmt(sub)} ج.م</b></div>
      <div class="sum-row"><span>التوصيل</span><b>${fee ? fmt(fee) + " ج.م" : "مجاني"}</b></div>
      <div class="sum-row total"><span>الإجمالي</span><span>${fmt(sub + fee)} ج.م</span></div>`;
  }
  function linesHTML(editable = true) {
    return cart.map(l => { const p = byId(l.id); if (!p) return ""; return `<div class="line"><img src="${img(p.imgs[0])}" alt=""><div class="line__info"><a href="#/p/${p.id}">${esc(p.name)}</a><b>${fmt(p.price)} ج.م</b>${editable ? `<div style="display:flex;align-items:center;gap:10px;margin-top:4px"><div class="qty"><button data-cq="-1" data-id="${p.id}">−</button><span>${l.qty}</span><button data-cq="1" data-id="${p.id}">+</button></div><button class="rm" data-rm="${p.id}">حذف</button></div>` : `<div class="muted" style="font-size:13px">الكمية: ${l.qty}</div>`}</div></div>`; }).join("");
  }
  function freeShipHTML() {
    const t = cartTotal(); if (!t) return "";
    return t >= FREE_SHIP ? `<div class="free-ship">🎉 طلبك عدّى ${fmt(FREE_SHIP)} ج.م — التوصيل مجاني لأي مكان في أسيوط</div>` : `<div class="free-ship">فاضلك ${fmt(FREE_SHIP - t)} ج.م والتوصيل يبقى مجاني لأي مكان في أسيوط<div class="bar"><i style="width:${(t / FREE_SHIP) * 100}%"></i></div></div>`;
  }
  function renderDrawer() {
    const body = $("#drawerBody"), foot = $("#drawerFoot");
    if (!cart.length) { body.innerHTML = `<div class="empty"><div class="big">🛒</div>السلة فاضية<br><br><a class="btn btn-primary" href="#/shop" data-close>ابدأ التسوق</a></div>`; foot.innerHTML = ""; return; }
    body.innerHTML = freeShipHTML() + linesHTML();
    foot.innerHTML = `<div class="sum-row total" style="border:0;padding:0"><span>الإجمالي</span><span>${fmt(cartTotal())} ج.م</span></div><a class="btn btn-primary btn-block" href="#/checkout" data-close>إتمام الطلب</a><a class="btn btn-ghost btn-block" href="#/cart" data-close>عرض السلة</a>`;
  }

  views.cart = () => cart.length ? `
    <div class="wrap page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / السلة</div><h1>سلة المشتريات (${cartQty()})</h1></div>
    <div class="wrap section checkout" style="padding-top:12px">
      <div class="box" style="margin:0">${freeShipHTML()}${linesHTML()}</div>
      <div class="box" style="margin:0;display:grid;gap:10px">${summaryHTML()}<a class="btn btn-primary btn-block" href="#/checkout">إتمام الطلب</a><a class="btn btn-ghost btn-block" href="#/shop">كمّل تسوق</a></div>
    </div>` : `<div class="wrap empty"><div class="big">🛒</div><h2>السلة فاضية</h2><p>ضيف منتجات وارجع هنا</p><br><a class="btn btn-primary" href="#/shop">تسوق دلوقتي</a></div>`;

  views.checkout = () => {
    if (!cart.length) return views.cart();
    return `
    <div class="wrap page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / <a href="#/cart">السلة</a> / إتمام الطلب</div><h1>إتمام الطلب</h1></div>
    <div class="wrap section" style="padding-top:12px">
      <div class="steps"><span class="on"><i>1</i>السلة</span>—<span class="on"><i>2</i>البيانات والدفع</span>—<span><i>3</i>التأكيد</span></div>
      <form class="checkout" id="coForm" novalidate>
        <div>
          <div class="box" style="margin-top:0"><h3 style="margin-bottom:12px">بيانات التوصيل</h3>
            <div class="form-grid">
              <div class="field"><label>الاسم بالكامل *</label><input name="name" required placeholder="مثال: محمد أحمد"></div>
              <div class="field"><label>رقم الموبايل *</label><input name="phone" required inputmode="tel" placeholder="01xxxxxxxxx"></div>
              <div class="field"><label>المنطقة *</label><select name="area" id="coArea">${S.delivery.map(d => `<option value="${d.id}">${d.label} — ${d.fee ? d.fee + " ج.م" : "مجاني"}</option>`).join("")}</select></div>
              <div class="field"><label>رقم موبايل تاني (اختياري)</label><input name="phone2" inputmode="tel"></div>
              <div class="field full"><label>العنوان بالتفصيل *</label><input name="address" required placeholder="الشارع – علامة مميزة – الدور"></div>
              <div class="field full"><label>ملاحظات</label><textarea name="notes" placeholder="مثلاً: ميعاد مناسب للتوصيل"></textarea></div>
            </div>
          </div>
          <div class="box"><h3 style="margin-bottom:12px">طريقة الدفع</h3>
            <div class="pay">
              <label><input type="radio" name="pay" value="cod" checked><span><b>💵 الدفع عند الاستلام</b><small>ادفع كاش لما الجهاز يوصلك</small></span></label>
              <label><input type="radio" name="pay" value="instapay"><span><b>⚡ إنستاباي InstaPay</b><small>حوّل المبلغ وابعت صورة التحويل على واتساب</small><div class="note">بعد تأكيد الطلب هيظهرلك لينك الدفع والمبلغ جاهز، وبعد التحويل ابعت صورة الإيصال على واتساب ${S.phones[0]}.</div></span></label>
              <label><input type="radio" name="pay" value="vfcash"><span><b>📱 فودافون كاش</b><small>حوّل على رقم المحفظة وابعت صورة التحويل</small><div class="note">رقم المحفظة والمبلغ هيظهروا بعد تأكيد الطلب، وبعد التحويل ابعت صورة الإيصال على واتساب ${S.phones[0]}.</div></span></label>
            </div>
          </div>
        </div>
        <div class="box" style="margin-top:0;position:sticky;top:140px"><h3 style="margin-bottom:6px">ملخص الطلب</h3>${linesHTML(false)}<div style="display:grid;gap:8px;margin-top:12px" id="coSum">${summaryHTML(0)}</div>
          <button class="btn btn-primary btn-block" style="margin-top:14px">تأكيد الطلب</button>
          <p class="muted" style="font-size:12.5px;margin-top:8px;text-align:center">هنتواصل معاك خلال ساعة لتأكيد ميعاد التوصيل</p>
        </div>
      </form>
    </div>`;
  };
  function checkoutBind() {
    const form = $("#coForm"); if (!form) return;
    const f = new Proxy({}, { get: (_, n) => form.elements[n] });
    const fee = () => cartTotal() >= FREE_SHIP ? 0 : S.delivery.find(d => d.id === f.area.value).fee;
    f.area.onchange = () => $("#coSum").innerHTML = summaryHTML(fee());
    form.onsubmit = e => {
      e.preventDefault();
      let ok = true;
      ["name", "phone", "address"].forEach(n => { const bad = !f[n].value.trim() || (n === "phone" && !/^01[0125]\d{8}$/.test(f[n].value.trim())); f[n].parentElement.classList.toggle("err", bad); if (bad) ok = false; });
      if (!ok) { toast("⚠️ راجع البيانات المطلوبة (رقم الموبايل 11 رقم)"); return; }
      const order = { no: "KG-" + Math.floor(100000 + Math.random() * 900000), name: f.name.value.trim(), phone: f.phone.value.trim(), area: S.delivery.find(d => d.id === f.area.value).label, address: f.address.value.trim(), notes: f.notes.value.trim(), pay: f.pay.value, items: cart.map(l => ({ ...l, p: byId(l.id) })), fee: fee(), total: cartTotal() + fee() };
      save("kg_last_order", order.no); window.__order = order;
      cart = []; save("kg_cart", cart); updateCounts(); renderDrawer();
      location.hash = "#/done";
    };
  }

  views.done = () => {
    const o = window.__order; if (!o) return views.home();
    const payTxt = { cod: "الدفع عند الاستلام", instapay: "إنستاباي", vfcash: "فودافون كاش" }[o.pay];
    const msg = `طلب جديد من موقع كرم جروب 🛒\nرقم الطلب: ${o.no}\nالاسم: ${o.name}\nالموبايل: ${o.phone}\nالمنطقة: ${o.area}\nالعنوان: ${o.address}\n\n${o.items.map(i => `• ${i.p.name} × ${i.qty} = ${fmt(i.p.price * i.qty)} ج.م`).join("\n")}\n\nالتوصيل: ${o.fee ? fmt(o.fee) + " ج.م" : "مجاني"}\nالإجمالي: ${fmt(o.total)} ج.م\nالدفع: ${payTxt}${o.notes ? "\nملاحظات: " + o.notes : ""}`;
    return `<div class="wrap"><div class="success">
      <div class="check"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
      <h1 style="font-size:24px">طلبك اتسجل يا ${esc(o.name.split(" ")[0])} 🎉</h1>
      <p class="muted">رقم الطلب <b style="color:var(--text)">${o.no}</b> — هنكلمك على ${esc(o.phone)} لتأكيد ميعاد التوصيل.</p>
      <div class="order-box">${o.items.map(i => `<div class="sum-row"><span>${esc(i.p.name)} × ${i.qty}</span><b>${fmt(i.p.price * i.qty)}</b></div>`).join("")}<div class="sum-row total" style="margin-top:8px"><span>الإجمالي</span><span>${fmt(o.total)} ج.م</span></div><div class="muted" style="margin-top:6px">طريقة الدفع: ${payTxt}</div></div>
      ${o.pay !== "cod" ? `<div class="box inst-box" style="text-align:start"><span style="font-size:24px">📸</span><div><b>خطوة أخيرة</b><div class="muted" style="font-size:13.5px">حوّل ${fmt(o.total)} ج.م عن طريق ${payTxt} وابعت صورة التحويل على واتساب مع رقم الطلب.</div></div></div>` : ""}
      <div class="buy-row" style="justify-content:center"><a class="btn btn-wa" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">أكّد الطلب على واتساب</a><a class="btn btn-ghost" href="#/">رجوع للرئيسية</a></div>
    </div></div>`;
  };

  views.wishlist = () => {
    const items = wish.map(byId).filter(Boolean);
    return `<div class="wrap page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / المفضلة</div><h1>المفضلة (${items.length})</h1></div>
    <div class="wrap section" style="padding-top:12px">${items.length ? `<div class="grid">${items.map(card).join("")}</div>` : `<div class="empty"><div class="big">🤍</div>لسه مضفتش حاجة للمفضلة — دوس على القلب في أي منتج<br><br><a class="btn btn-primary" href="#/shop">تصفح المنتجات</a></div>`}</div>`;
  };

  views.offers = () => `
    <div class="wrap page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / العروض</div><h1>العروض والهدايا</h1><p class="muted">عروض سارية في معرض كرم جروب — تُطبق الشروط والأحكام</p></div>
    <div class="wrap section" style="padding-top:12px">
      <div class="offers">${window.OFFERS.map(o => `<div class="offer"><img src="${img(o.img)}" alt="${o.title}" loading="lazy" data-zoom><div><b>${o.title}</b><small>${o.text}</small></div></div>`).join("")}</div>
      <div class="section"><div class="sec-head"><h2>منتجات عليها خصم</h2></div><div class="grid">${P.filter(p => p.old).map(card).join("")}</div></div>
    </div>`;

  views.about = () => `
    <div class="wrap page-head"><div class="crumbs"><a href="#/">الرئيسية</a> / زورنا</div><h1>${S.nameFull}</h1><p class="muted">${S.tagline}</p></div>
    <div class="wrap section" style="padding-top:12px">
      <div class="showroom"><img src="${img("fb-storefront")}" alt="واجهة المعرض"><div class="showroom__txt"><h2>أهلاً بيك في كرم جروب</h2><p class="muted">وكيل وموزع معتمد لكبرى شركات الأجهزة الكهربائية: شارب، تورنيدو، توشيبا، لاجيرمانيا، فريش، هوفر، هاير وغيرهم. عندنا كل اللي بيتك محتاجه من غسالات وثلاجات وشاشات وبوتاجازات وأجهزة مطبخ — بضمان الوكيل وخدمة بعد البيع.</p>
      <div class="btns" style="margin-top:18px"><a class="btn btn-primary" href="${S.mapUrl}" target="_blank" rel="noopener">📍 افتح على الخريطة</a><a class="btn btn-wa" href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener">واتساب</a></div></div></div>
      <div class="info-cards section">
        <div><i>📍</i><h3>العنوان</h3><p class="muted">${S.address}</p></div>
        <div><i>📞</i><h3>اتصل بينا</h3><p>${S.phones.map(p => `<a href="tel:${p}">${p}</a>`).join("<br>")}</p></div>
        <div><i>🕘</i><h3>مواعيد العمل</h3><p class="muted">${S.hours}</p></div>
      </div>
      <div class="sec-head"><div><h2>من جوه المعرض</h2><p>صور حقيقية من معرضنا</p></div></div>
      <div class="gallery">${["sh-counter", "sh-washers-wall", "sh-fridges", "sh-small-appliances", "sh-tv-wall", "fb-brands-sign", "sh-lagermania-cooker", "sh-tornado-twintub"].map(n => `<img src="${img(n)}" alt="" loading="lazy" data-zoom>`).join("")}</div>
      <div class="section"><div class="sec-head"><div><h2>من فعالياتنا</h2><p>قافلة العربي في أبنوب</p></div></div>
      <div class="gallery"><img src="${img("fb-event-truck")}" alt="" loading="lazy" data-zoom style="grid-column:span 2;aspect-ratio:16/9"><img src="${img("fb-storefront")}" alt="" loading="lazy" data-zoom style="grid-column:span 2;aspect-ratio:16/9"></div></div>
    </div>`;

  views.notfound = () => `<div class="wrap empty"><div class="big">🤷</div><h2>الصفحة دي مش موجودة</h2><br><a class="btn btn-primary" href="#/">الرئيسية</a></div>`;

  /* ---------- router ---------- */
  let sliderTimer, countdown;
  function route() {
    clearInterval(sliderTimer); clearInterval(countdown);
    const h = decodeURIComponent(location.hash.slice(2) || "");
    const [r, a] = h.split("/");
    let html, after;
    if (!r) { html = views.home(); after = homeBind; }
    else if (r === "shop") html = views.shop(a);
    else if (r === "search") html = views.shop("", a);
    else if (r === "p") { html = views.product(a); after = () => productBind(a); }
    else if (r === "checkout") { html = views.checkout(); after = checkoutBind; }
    else if (views[r]) html = views[r]();
    else html = views.notfound();
    app.innerHTML = html; app.classList.remove("view-enter"); void app.offsetWidth; app.classList.add("view-enter");
    if (!location.hash.includes("keep")) window.scrollTo({ top: 0, behavior: "instant" });
    after && after();
    reveal();
    $$("#catnavIn a").forEach(x => x.classList.toggle("active", x.getAttribute("href") === "#/" + h));
    $$(".bottom-nav a").forEach(x => x.classList.toggle("active", x.dataset.nav === (r || "home") || (r === "p" && x.dataset.nav === "shop")));
    const p = r === "p" && byId(a);
    document.title = p ? `${p.name} | كرم جروب` : r === "shop" && a ? `${catName(a)} | كرم جروب` : "كرم جروب للأجهزة الكهربائية | أبنوب – أسيوط";
  }
  function homeBind() {
    const sl = $$("#slider .slide"), dots = $$("#slider .dots button"); let i = 0;
    const go = n => { sl[i].classList.remove("on"); dots[i].classList.remove("on"); i = (n + sl.length) % sl.length; sl[i].classList.add("on"); dots[i].classList.add("on"); };
    dots.forEach(d => d.onclick = () => { go(+d.dataset.i); clearInterval(sliderTimer); sliderTimer = setInterval(() => go(i + 1), 5500); });
    sliderTimer = setInterval(() => go(i + 1), 5500);
    let sx = 0; const s = $("#slider");
    s.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
    s.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(i + (dx > 0 ? 1 : -1)); });
    const end = new Date(); end.setDate(end.getDate() + ((5 - end.getDay() + 7) % 7 || 7)); end.setHours(23, 59, 59, 0);
    const tick = () => { let d = Math.max(0, end - new Date()) / 1000; const u = [Math.floor(d / 86400), Math.floor(d % 86400 / 3600), Math.floor(d % 3600 / 60), Math.floor(d % 60)]; $("#timer").innerHTML = u.map((v, k) => `<span>${String(v).padStart(2, "0")}<small>${["يوم", "ساعة", "دقيقة", "ثانية"][k]}</small></span>`).join(""); };
    tick(); countdown = setInterval(tick, 1000);
  }
  function reveal() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 });
    $$(".reveal").forEach(el => io.observe(el));
  }
  function lightbox(src) { const d = document.createElement("div"); d.className = "lightbox"; d.innerHTML = `<img src="${src}" alt="">`; d.onclick = () => d.remove(); document.body.appendChild(d); }

  /* ---------- global events ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-act],[data-cq],[data-rm],[data-close],[data-zoom]");
    if (!t) return;
    if (t.dataset.act === "add") { e.preventDefault(); addToCart(t.dataset.id); }
    else if (t.dataset.act === "wish") { e.preventDefault(); toggleWish(t.dataset.id); }
    else if (t.dataset.cq) { const l = cart.find(x => x.id === t.dataset.id); setQty(t.dataset.id, l.qty + +t.dataset.cq); }
    else if (t.dataset.rm) setQty(t.dataset.rm, 0);
    else if (t.hasAttribute("data-zoom")) lightbox(t.src);
    else if (t.hasAttribute("data-close")) closeDrawers();
  });
  function openDrawer(id) { const d = $(id); d.classList.add("open"); d.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
  function closeDrawers() { $$(".drawer").forEach(d => { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); }); document.body.style.overflow = ""; }
  $$(".drawer").forEach(d => d.addEventListener("click", e => { if (e.target === d) closeDrawers(); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeDrawers(); $(".lightbox")?.remove(); } });
  $("#cartBtn").onclick = () => { renderDrawer(); openDrawer("#cartDrawer"); };
  $("#menuBtn").onclick = () => openDrawer("#menuDrawer");

  const th = localStorage.getItem("kg_theme"); if (th) document.documentElement.dataset.theme = th;
  $("#themeBtn").onclick = () => { const n = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = n; localStorage.setItem("kg_theme", n); };

  // search + suggestions
  const si = $("#searchInput"), sg = $("#suggest");
  si.addEventListener("input", () => {
    const q = si.value.trim().toLowerCase();
    if (q.length < 2) { sg.classList.remove("show"); return; }
    const r = P.filter(p => (p.name + p.brand + catName(p.cat)).toLowerCase().includes(q)).slice(0, 6);
    sg.innerHTML = r.length ? r.map(p => `<a href="#/p/${p.id}"><img src="${img(p.imgs[0])}" alt=""><span>${esc(p.name)}</span><b>${fmt(p.price)}</b></a>`).join("") : `<a href="#/search/${encodeURIComponent(si.value)}">ابحث عن «${esc(si.value)}»</a>`;
    sg.classList.add("show");
  });
  document.addEventListener("click", e => { if (!e.target.closest(".search")) sg.classList.remove("show"); });
  sg.addEventListener("click", () => { sg.classList.remove("show"); si.value = ""; });
  $("#searchForm").onsubmit = e => { e.preventDefault(); sg.classList.remove("show"); if (si.value.trim()) location.hash = "#/search/" + encodeURIComponent(si.value.trim()); si.blur(); };

  // nav + menu
  $("#catnavIn").innerHTML = `<a href="#/">الرئيسية</a><a href="#/offers" class="hot">🔥 العروض</a>` + C.map(c => `<a href="#/shop/${c.id}">${c.name}</a>`).join("") + `<a href="#/about">زورنا</a>`;
  $("#footCats").innerHTML = C.map(c => `<li><a href="#/shop/${c.id}">${c.name}</a></li>`).join("");
  $("#menuBody").innerHTML = `<div class="menu-links">${C.map(c => `<a href="#/shop/${c.id}" data-close><img src="${c.img}" alt="">${c.name}</a>`).join("")}<a href="#/offers" data-close>🔥 العروض</a><a href="#/wishlist" data-close>🤍 المفضلة</a><a href="#/about" data-close>📍 زورنا في المعرض</a><a href="tel:${S.phones[0]}">📞 اتصل بينا ${S.phones[0]}</a></div><button class="btn btn-ghost btn-block" style="margin-top:16px" id="themeBtn2">🌙 الوضع الليلي</button>`;
  $("#themeBtn2").onclick = () => $("#themeBtn").click();
  $("#year").textContent = new Date().getFullYear();
  addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 10), { passive: true });

  addEventListener("hashchange", () => { closeDrawers(); route(); });
  updateCounts(); renderDrawer(); route();
})();
