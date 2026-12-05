(() => {
  // Base menu from menu-data.js; live admin changes (/api/state) are applied to a fresh copy of it.
  const BASE = structuredClone(window.MENU);
  let M = window.MENU;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const UI = {
    brandSub: ["Hookah & Turkish Kitchen", "Nargile & Türk Mutfağı"],
    ourMenu: ["Our <em>Menu</em>", "<em>Menümüz</em>"],
    halal: ["100% Halal", "%100 Helal"],
    featured: ["Featured", "Öne Çıkanlar"],
    openSections: ["Open sections menu", "Bölüm menüsünü aç"],
    closeSections: ["Close sections menu", "Bölüm menüsünü kapat"],
    prev: ["Previous", "Önceki"],
    next: ["Next", "Sonraki"],
    bestSeller: ["Best seller", "Çok satan"],
    bestLegend: ["Best sellers: what guests order most", "Çok satanlar: en çok sipariş edilenler"],
    featuredTag: ["House favorites", "Favoriler"],
    lucky: ["I'm feeling lucky", "Kendimi şanslı hissediyorum"],
    bestSellers: ["Best sellers", "Çok satanlar"],
    details: ["Details", "Detaylar"],
    search: ["Search", "Ara"],
    searchPlaceholder: ["Search the menu", "Menüde ara"],
    close: ["Close", "Kapat"],
    backToTop: ["Back to top", "Başa dön"],
    noResults: ["Nothing matches “{q}”.", "“{q}” ile eşleşen ürün yok."],
    thanks: ["Thank you for visiting", "Bizi tercih ettiğiniz için teşekkürler"],
    brands: ["Brands", "Markalar"],
    language: ["Language", "Dil"],
    menuSections: ["Menu sections", "Menü bölümleri"],
    flavorCount: ["flavors", "aroma"],
    served: ["Served", "Servis"],
    hot: ["Hot", "Sıcak"],
    iced: ["Iced", "Buzlu"],
    size: ["Size", "Boy"],
    flavors: ["Flavors", "Aromalar"],
    tasteProfile: ["Taste profile", "Tat profili"],
    flavorTags: {
      sweet: ["Sweet", "Tatlı"], sour: ["Sour", "Ekşi"], fruity: ["Fruity", "Meyveli"],
      berry: ["Berry", "Orman meyveli"], citrus: ["Citrus", "Narenciye"], tropical: ["Tropical", "Tropik"],
      minty: ["Minty", "Naneli"], icy: ["Icy", "Buzlu"], creamy: ["Creamy", "Kremalı"],
      spicy: ["Spiced", "Baharatlı"], floral: ["Floral", "Çiçeksi"], anise: ["Anise", "Anasonlu"],
      coffee: ["Coffee", "Kahveli"], dessert: ["Dessert", "Tatlı gibi"], herbal: ["Herbal", "Bitkisel"],
    },
    tapPreview: ["Tap an option to see it.", "Görmek için bir seçeneğe dokunun."],
    vegetarian: ["Vegetarian", "Vejetaryen"],
    hours: ["Hours", "Çalışma saatleri"],
    staffPicks: ["Signature Mixes", "İmza Karışımlarımız"],
    alsoLoves: ["Also try", "Bunu da deneyin:"],
    classic: ["Classic", "Klasik"],
    premium: ["Premium", "Premium"],
    rateUs: ["Rate us on Google", "Google'da değerlendirin"],
    wifi: ["Wi-Fi", "Wi-Fi"],
    network: ["Network", "Ağ"],
    password: ["Password", "Şifre"],
    copy: ["Copy", "Kopyala"],
    copied: ["Copied", "Kopyalandı"],
    out: ["Not available today", "Bugün yok"],
  };

  const ICON = {
    dice: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    hot: '<svg viewBox="0 0 24 24"><path d="M8 3c-1 1.5 1 2.5 0 4M12 3c-1 1.5 1 2.5 0 4M16 3c-1 1.5 1 2.5 0 4M4 10h14v4a6 6 0 01-6 6h-2a6 6 0 01-6-6v-4zM18 11h1a2 2 0 010 4h-1"/></svg>',
    iced: '<svg viewBox="0 0 24 24"><path d="M12 2v20M4 6.5l16 11M20 6.5l-16 11M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
    insta: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="0.6"/></svg>',
    wifi: '<svg viewBox="0 0 24 24"><path d="M2.5 9a14 14 0 0119 0M5.5 12.5a9.5 9.5 0 0113 0M8.6 15.8a5 5 0 016.8 0"/><circle cx="12" cy="19" r="0.8"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    cup: '<svg viewBox="0 0 24 24"><path d="M5 9h12v5a5 5 0 01-5 5h-2a5 5 0 01-5-5V9zM17 10h1.5a2.5 2.5 0 010 5H17M9 3v3M13 3v3"/></svg>',
  };

  // ---- state & helpers ----------------------------------------------------
  let lang = "en";
  try { if (localStorage.getItem("huqqa-lang") === "tr") lang = "tr"; } catch (_) {}

  const L = (pair) => (pair ? pair[lang === "tr" ? 1 : 0] : "");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fold = (s) => s.toLocaleLowerCase("tr").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/ı/g, "i");
  // "r2:<slug>" = a photo uploaded from the admin panel, served from R2 at /media (site root; the menu lives at /menu/).
  const img = (slug, size) => {
    if (!/^(r2:)?[a-z0-9-]{2,60}$/.test(slug)) return "";   // same rule as the server; nothing else reaches an attribute
    const r2 = slug.startsWith("r2:");
    return `${r2 ? "/media" : "assets/img"}/${r2 ? slug.slice(3) : slug}${size ? `-${size}` : ""}.webp`;
  };
  // Cards load the 800px photo on most phones and the 1200px one on dense screens. `sizes` is about how
  // wide the photo is drawn (object-fit: cover on a short card draws it wider than the card itself).
  const srcset = (slug) => `${img(slug, "md")} 800w, ${img(slug)} 1200w`;
  const pic = (slug, sizes) => `src="${img(slug)}" srcset="${srcset(slug)}" sizes="${sizes}"`;
  const FULL = "min(100vw, 560px)";
  const findItem = (sectionId, name) => {
    const s = M.sections.find((x) => x.id === sectionId);
    for (const g of s.groups) for (const it of g.items) if ((it._baseName || it.name)[0] === name) return [it, s];
    return null; // hidden from the admin panel
  };

  // ---- rendering ----------------------------------------------------------
  const veg = (it) => (it.veg ? ` <span class="veg" title="${esc(L(UI.vegetarian))}" aria-label="${esc(L(UI.vegetarian))}">V</span>` : "");
  // Marked unavailable by staff: shown greyed out (Can, 2026-11-08: no visible tag for now); screen readers
  // still hear "not available today". Stays until staff clear it.
  const outCls = (it) => (it.unavailable ? " out" : "");
  const outTag = (it) => (it.unavailable ? `<span class="sr">, ${esc(L(UI.out))}</span>` : "");

  const photoCard = (it, kicker, sizes = "350px") => `
    <${it.img ? "button" : "div"} ${it.img ? 'type="button" ' : ""}class="pcard${outCls(it)}"${it.img ? ` data-photo="${esc(it.img)}"` : ""} data-name="${esc(L(it.name))}" data-price="${esc(it.price)}">
      ${it.img ? `<img loading="lazy" ${pic(it.img, sizes)} alt="">` : `<span class="dph" aria-hidden="true">${ICON.cup}</span>`}
      <div class="pcard-body">
        ${kicker ? `<div class="kicker">${esc(kicker)}</div>` : ""}
        <div class="pcard-name">${esc(L(it.name))}${veg(it)}</div>
        ${it.desc ? `<div class="pcard-desc">${esc(L(it.desc))}</div>` : ""}
        <div class="pcard-price">${esc(it.price)}${outTag(it)}</div>
      </div>
    </${it.img ? "button" : "div"}>`;

  // Names and descriptions in both languages, so "adana" also finds the Huqqa Mix Kebab.
  const searchKey = (it) => esc(fold([...it.name, ...(it.desc || []), ...(it.extra || []), ...(it.veg ? UI.vegetarian : [])].join(" ")));

  const row = (it) => {
    const thumb = it.img
      ? `<button type="button" class="thumb" data-photo="${esc(it.img)}" data-name="${esc(L(it.name))}" data-price="${esc(it.price)}" aria-label="${esc(L(it.name))}">
           <img src="${img(it.img, "sm")}" alt="" loading="lazy" width="64" height="64"></button>`
      : `<div class="thumb empty" aria-hidden="true">${ICON.cup}</div>`;
    return `
      <div class="row${outCls(it)}" data-search="${searchKey(it)}">
        ${thumb}
        <div>
          <div class="row-name">${esc(L(it.name))}${veg(it)}</div>
          ${it.desc ? `<div class="row-desc">${esc(L(it.desc))}</div>` : ""}
          ${it.extra ? `<div class="row-extra">${esc(L(it.extra))}</div>` : ""}
          ${outTag(it)}
        </div>
        <div class="price">${esc(it.price)}</div>
      </div>`;
  };

  const plainRow = (it) => `
    <div class="row plain${outCls(it)}" data-search="${searchKey(it)}"${it.brands ? ` data-brands="${esc(it.brands.join("|"))}"` : ""}>
      <div class="row-name">${esc(L(it.name))}${veg(it)}${outTag(it)}</div>
      <div class="price">${esc(it.price)}</div>
    </div>`;

  const note = (n) => (n ? `<div class="note">${esc(L(n))}</div>` : "");

  const group = (g, rowFn = row) => `
    <div class="group">
      ${g.title ? `<h3 class="sub">${esc(L(g.title))}</h3>` : ""}
      <div class="list">${g.items.map(rowFn).join("")}</div>
      ${note(g.note)}
    </div>`;

  // Three copies of the cards so the rail can loop seamlessly in both directions;
  // the outer copies are hidden from assistive tech and keyboard focus.
  const rail = (cards, extraClass = "") => {
    const clones = cards.map((c) => c.replace(/^(\s*<\w+) /, '$1 aria-hidden="true" tabindex="-1" ')).join("");
    return `<div class="rail ${extraClass}" data-count="${cards.length}">${clones}${cards.join("")}${clones}</div>`;
  };

  // Sliders show their items in a random order, picked once per page load so live
  // re-renders (staff changes, language switch) keep the same order.
  const SHUFFLE_SEED = Math.random();
  const shuffled = (list) => list
    .map((f) => [f, f ? [...`${SHUFFLE_SEED}|${f[0].name[0]}`].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) : 0])
    .sort((a, b) => a[1] - b[1]).map(([f]) => f);

  const carousel = (s) => {
    if (!s.carousel && !s.carouselKeys) return "";
    const found = shuffled(s.carouselKeys ? s.carouselKeys.map((k) => window.HQ.findByKey(M, k)) : s.carousel.map((name) => findItem(s.id, name)));
    const cards = found.filter((f) => f && f[0].img).map((f) => photoCard(f[0]));
    if (!cards.length) return "";
    return `<h3 class="sub">${esc(L(UI.bestSellers))}</h3>${rail(cards)}
      <div class="divider" aria-hidden="true"><span></span></div>`;
  };

  // Photo card with the name and price over the photo. Cards with a description or add-on
  // note open a details bar under their row; cards without either are not tappable.
  const gridCard = (it, wide) => {
    const tappable = it.desc || it.extra;
    const tag = tappable ? "button" : "div";
    const attrs = tappable
      ? `type="button" aria-expanded="false" aria-label="${esc(`${L(it.name)}, ${it.price}, ${L(UI.details)}`)}"
         data-desc="${esc(L(it.desc))}" data-extra="${esc(L(it.extra))}"`
      : "";
    return `
      <${tag} class="gcard${wide ? " wide" : ""}${outCls(it)}" ${attrs} data-search="${searchKey(it)}"
              data-name="${esc(L(it.name))}" data-price="${esc(it.price)}">
        ${it.img ? `<img loading="lazy" ${pic(it.img, wide ? FULL : "264px")} alt=""${it.focus ? ` style="object-position: ${it.focus} 50%"` : ""}>` : `<span class="dph" aria-hidden="true">${ICON.cup}</span>`}
        <div class="gcard-body">
          <div class="gcard-text">
            <div class="gcard-name">${esc(L(it.name))}${veg(it)}</div>
            <div class="gcard-price">${esc(it.price)}${outTag(it)}</div>
          </div>
          ${tappable ? `<span class="gcard-arrow" aria-hidden="true">${ICON.chevron}</span>` : ""}
        </div>
      </${tag}>`;
  };

  // With an odd number of items the first card spans both columns, so rows stay full.
  const gridGroup = (g) => `
    <div class="group">
      ${g.title ? `<h3 class="sub">${esc(L(g.title))}</h3>` : ""}
      <div class="grid">${g.items.map((it, n) => gridCard(it, n === 0 && g.items.length % 2 === 1)).join("")}</div>
      ${note(g.note)}
    </div>`;

  // A panel-made group shown as a sliding rail (same cards and details bar as the drink rails).
  const railGroup = (g) => `
    <div class="group">
      ${g.title ? `<h3 class="sub">${esc(L(g.title))}</h3>` : ""}
      ${g.items.length ? `${rail(g.items.map((it) => gridCard(it)), "drail")}<div class="dslot"></div>` : ""}
      ${note(g.note)}
    </div>`;

  const money = (n) => `$${n.toFixed(2)}`;

  // Both the regular and the happy-hour price are rendered; body.hh decides which shows.
  const tierPrice = (price, discount) => {
    if (!discount) return `<span class="price">${esc(price)}</span>`;
    const discounted = money(parseFloat(price.slice(1)) - discount);
    return `<span class="price"><span class="hh-off">${esc(price)}</span>` +
      `<span class="hh-on"><s>${esc(price)}</s>${discounted}</span></span>`;
  };

  const happyHour = (hh) => (hh ? `
    <div class="hh-card hh-on">
      <div class="hh-title"><span class="hh-live" aria-hidden="true"></span>${esc(L(hh.title))}</div>
      <div class="hh-deal">${esc(L(hh.now))}</div>
      <div class="hh-ends" id="hhEnds"></div>
    </div>
    <div class="note hh-off hh-note">${esc(L(hh.note))}</div>` : "");

  const brandOf = (t, f) => t.brand || Object.keys(t.brandOf || {}).find((b) => t.brandOf[b].includes(f)) || "";

  // Brand filter: one brand at a time; tapping the active brand again shows everything.
  let brand = null;
  const brandButtons = (s) => `<div class="brands" role="group" aria-label="${esc(L(UI.brands))}">${s.brandFilter.map((b) =>
    `<button type="button" class="brand-btn" data-brand="${esc(b)}" aria-pressed="false">${esc(b)}</button>`).join("")}</div>`;
  function applyBrand() {
    $$(".brand-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.brand === brand)));
    $$("[data-brands]").forEach((el) => el.classList.toggle("off", !!brand && !el.dataset.brands.split("|").includes(brand)));
  }

  // Staff picks: one card per mix, no staff names on the menu (p.name/p.title stay as the panel's keys).
  // A bowl with any premium flavor is priced as premium.
  const staffCard = (s, p) => {
    const [main, ...more] = p.picks;
    const tier = main.some((f) => !s.tiers[0].flavors.includes(f)) ? 1 : 0;
    const t = s.tiers[tier];
    const words = p.picks.flat();
    return `<div class="scard" data-search="${esc(fold(words.join(" ")))}">
      <div class="scard-mix">${main.map((f) => `<span>${esc(f)}</span>`).join('<span class="scard-plus" aria-hidden="true">+</span>')}</div>
      ${p.note ? `<div class="scard-also">${esc(L(p.note))}</div>` : ""}
      ${more.length ? `<div class="scard-also">${esc(L(UI.alsoLoves))} ${more.map((m) => esc(m.join(" + "))).join(", ")}</div>` : ""}
      <div class="scard-tier">${esc(L(tier ? UI.premium : UI.classic))} · ${tierPrice(t.price, s.happyHour && t.hhDiscount)}</div>
    </div>`;
  };
  // Deck: one big card per server, steps to the next on a timer and loops forever (the set is cloned either side, like the rails).
  const ARROW = { l: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', r: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>' };
  const staffPicks = (s) => {
    if (!s.staffPicks) return "";
    const cards = s.staffPicks.map((p) => staffCard(s, p));
    const clones = cards.map((c) => c.replace(/^(\s*<\w+) /, '$1 aria-hidden="true" ')).join("");
    return `<h3 class="sub">${esc(L(UI.staffPicks))}</h3>
      <div class="deck" data-deck>
        <div class="deck-track" role="group" tabindex="0" aria-label="${esc(L(UI.staffPicks))}" data-count="${cards.length}">${clones}${cards.join("")}${clones}</div>
        <div class="deck-ctl">
          <button type="button" class="round" data-dir="-1" aria-label="${esc(L(UI.prev))}">${ARROW.l}</button>
          <button type="button" class="round" data-dir="1" aria-label="${esc(L(UI.next))}">${ARROW.r}</button>
        </div>
      </div>`;
  };

  // Best sellers get a flame with a slow ember ping (shape plus a screen-reader label, never colour alone).
  const FLAME = '<span class="flame" aria-hidden="true"><i></i><svg viewBox="0 0 24 24"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg></span>';
  const flavorChip = (s, t, f) => {
    const best = (s.bestsellers || []).includes(f);
    const out = (s.unavailableFlavors || []).includes(f);
    return `<button type="button" class="flavor${best ? " best" : ""}${out ? " out" : ""}" data-flavor="${esc(f)}" data-tier="${s.tiers.indexOf(t)}" aria-haspopup="dialog" aria-controls="flavorSheet" data-search="${esc(fold(f))}" data-brands="${esc(brandOf(t, f))}">${best ? FLAME : ""}${esc(f)}${best ? `<span class="sr">, ${esc(L(UI.bestSeller))}</span>` : ""}${out ? `<span class="sr">, ${esc(L(UI.out))}</span>` : ""}</button>`;
  };
  const bestLegend = (s) => ((s.bestsellers || []).length ? `<p class="best-legend">${FLAME}<span>${esc(L(UI.bestLegend))}</span></p>` : "");

  const hookah = (s) => {
    const tiers = s.tiers.map((t) => `
      <div class="tier" data-search="${esc(fold(t.title.join(" ")))}" data-brands="${esc([t.brand, ...Object.keys(t.brandOf || {})].filter(Boolean).join("|"))}">
        <div class="tier-head"><h3>${esc(L(t.title))}</h3>${tierPrice(t.price, s.happyHour && t.hhDiscount)}</div>
        <div class="flavors">${t.flavors.map((f) => flavorChip(s, t, f)).join("")}</div>
      </div>`).join("");
    const age = s.age ? `<p class="age">${esc(L(s.age)).replace("{21}", '<span class="age-badge">21+</span>')}</p>` : "";
    return happyHour(s.happyHour) + bestLegend(s) + tiers + staffPicks(s) + s.groups.map((g) => group(g, plainRow)).join("") + age;
  };

  // ---- drinks -------------------------------------------------------------
  // Drink cards open the same details bar as the food cards. Options picked in the bar
  // (hot/iced, flavor, size) swap the card's photo; picks survive a language switch.
  const drinkSel = {};
  let drinkList = [];
  let heroPick = 0;
  const choices = (it) => it.flavors || (it.sizes && it.sizes.map(([n]) => n));
  const selOf = (it) => drinkSel[it.name[0]] || (drinkSel[it.name[0]] = { iced: false, opt: 0 });
  const drinkPhoto = (it) => {
    if (!it.v) return it.img;
    const s = selOf(it), c = choices(it);
    const key = [s.iced ? "Iced" : "", c ? c[s.opt][0] : ""].filter(Boolean).join(" ");
    return it.v[key] || it.img;
  };
  const drinkSearch = (it) => esc(fold([...it.name, ...(it.flavors || []).flat(), ...(it.desc || []), ...(it.note || [])].join(" ")));

  const drinkCard = (it, wide) => {
    const n = drinkList.push(it) - 1;
    const tappable = it.temps || choices(it) || it.desc || it.note;
    const tag = tappable ? "button" : "div";
    const attrs = tappable
      ? `type="button" aria-expanded="false" data-drink="${n}" aria-label="${esc(`${L(it.name)}, ${it.price}, ${L(UI.details)}`)}"`
      : "";
    const photo = drinkPhoto(it);
    return `
      <${tag} class="gcard${wide ? " wide" : ""}${outCls(it)}" ${attrs} data-search="${drinkSearch(it)}">
        ${photo ? `<img loading="lazy" ${pic(photo, wide ? FULL : "320px")} alt=""${it.focus ? ` style="object-position: ${it.focus} 50%"` : ""}>` : `<span class="dph" aria-hidden="true">${ICON.cup}</span>`}
        ${it.temps ? `<span class="dtemp" aria-hidden="true">${ICON.hot}${ICON.iced}</span>` : ""}
        ${it.flavors && it.flavors.length > 2 ? `<span class="dcount">${it.flavors.length} ${esc(L(UI.flavorCount))}</span>` : ""}
        <div class="gcard-body">
          <div class="gcard-text">
            <div class="gcard-name">${esc(L(it.name))}</div>
            <div class="gcard-price">${esc(it.price)}${outTag(it)}</div>
          </div>
          ${tappable ? `<span class="gcard-arrow" aria-hidden="true">${ICON.chevron}</span>` : ""}
        </div>
      </${tag}>`;
  };

  const drinkBar = (n) => {
    const it = drinkList[n], s = selOf(it), pick = !!it.v;
    const chip = (label, kind, val, on) => pick
      ? `<button type="button" class="dchip" data-kind="${kind}" data-val="${val}" aria-pressed="${on}">${label}</button>`
      : `<span class="dchip">${label}</span>`;
    const block = (title, chips) => `<div class="dopt"><div class="dopt-label">${esc(L(title))}</div><div class="dchips">${chips}</div></div>`;
    return `<div class="gbar-inner" data-drink="${n}">
      <div class="gbar-head"><span>${esc(L(it.name))}</span><span class="price">${esc(it.sizes ? it.sizes[s.opt][1] : it.price)}</span></div>
      ${it.desc ? `<div class="gbar-desc">${esc(L(it.desc))}</div>` : ""}
      ${it.note ? `<div class="gbar-desc">${esc(L(it.note))}</div>` : ""}
      ${it.temps ? block(UI.served, [[UI.hot, 0], [UI.iced, 1]].map(([t, v]) => chip(esc(L(t)), "temp", v, s.iced === !!v)).join("")) : ""}
      ${it.sizes ? block(UI.size, it.sizes.map(([nm, p], k) => chip(`${esc(L(nm))} <b>${esc(p)}</b>`, "opt", k, s.opt === k)).join("")) : ""}
      ${it.flavors ? block(UI.flavors, it.flavors.map((f, k) => chip(esc(L(f)), "opt", k, s.opt === k)).join("")) : ""}
      ${pick && (it.flavors || it.sizes || []).length + (it.temps ? 2 : 0) > 1 ? `<div class="dhint">${esc(L(UI.tapPreview))}</div>` : ""}
    </div>`;
  };

  // Turkish tea banner: each size tile shows its photo; the Tea Pot tile also opens the flavored option.
  const drinksHero = (h) => {
    const tiles = h.tiles.map((t, k) => {
      const more = t.more ? drinkList.push(t.more) - 1 : -1;
      if (t.wide) return `<button type="button" class="dtile wide${outCls(t)}" data-swap="${esc(t.img)}" aria-pressed="${k === heroPick}"
          aria-expanded="false" data-drink="${more}">
        <span>${esc(L(t.name))} <small>· ${esc(L(t.sub))}</small></span>
        <span class="dtile-end"><span class="dtile-plus">${t.more.flavors.length} ${esc(L(UI.flavorCount))}</span><b>${esc(t.price)}</b></span>
      </button>`;
      return `<button type="button" class="dtile${outCls(t)}" data-swap="${esc(t.img)}" aria-pressed="${k === heroPick}"
          ${more >= 0 ? `aria-expanded="false" data-drink="${more}"` : ""}>
        ${esc(L(t.name))}<b>${esc(t.price)}</b>${outTag(t)}${t.plus ? `<span class="dtile-plus">${esc(L(t.plus))}</span>` : ""}
      </button>`;
    }).join("");
    const words = [h.title].concat(...h.tiles.map((t) => [t.name, t.search, t.more && t.more.name].concat(t.more ? t.more.flavors : [])));
    return `
      <div class="dhero" data-search="${esc(fold(words.filter(Boolean).flat().join(" ")))}">
        <div class="dhero-photo"><img ${pic(h.tiles[heroPick].img, FULL)} alt=""></div>
        <div class="dhero-body">
          <div class="kicker">${esc(L(h.kicker))}</div>
          <h3>${esc(L(h.title))}</h3>
          <div class="dtiles">${tiles}</div>
        </div>
      </div>
      <div class="dslot"></div>`;
  };

  // Grid groups use the food card grid (taller cards, or all full-width with g.wide); rail groups are
  // looping, drifting rails like the best sellers.
  const drinksGroup = (g) => `
    <div class="group">
      ${g.title ? `<h3 class="sub">${esc(L(g.title))}</h3>` : ""}
      ${g.rail
        ? `${rail(g.items.map((it) => drinkCard(it)), "drail")}<div class="dslot"></div>`
        : `<div class="grid dgrid">${g.items.map((it, n) => drinkCard(it, g.wide || (n === 0 && g.items.length % 2 === 1))).join("")}</div>`}
      ${note(g.note)}
    </div>`;

  const drinks = (s) => { drinkList = []; return carousel(s) + drinksHero(s.hero) + s.groups.map(drinksGroup).join(""); };

  function swapPhoto(el, slug) {
    const im = $("img", el);
    if (!im || im.getAttribute("src") === img(slug)) return;
    const next = new Image();
    next.sizes = im.sizes;
    next.srcset = srcset(slug);
    next.src = img(slug);
    next.decode().catch(() => {}).then(() => {
      im.srcset = next.srcset;
      im.src = next.src;
      im.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
    });
  }

  function pickOption(chip) {
    const inner = chip.closest("[data-drink]");
    const n = +inner.dataset.drink, it = drinkList[n], s = selOf(it);
    if (chip.dataset.kind === "temp") s.iced = chip.dataset.val === "1";
    else s.opt = +chip.dataset.val;
    $$(".dchip", inner).forEach((c) => c.setAttribute("aria-pressed",
      String(c.dataset.kind === "temp" ? s.iced === (c.dataset.val === "1") : s.opt === +c.dataset.val)));
    if (it.sizes) $(".gbar-head .price", inner).textContent = it.sizes[s.opt][1];
    $$(`.gcard[data-drink="${n}"]`).forEach((c) => swapPhoto(c, drinkPhoto(it))); // rail clones too
  }

  function pickTile(tile) {
    const hero = tile.closest(".dhero");
    $$(".dtile", hero).forEach((t) => t.setAttribute("aria-pressed", String(t === tile)));
    heroPick = $$(".dtile", hero).indexOf(tile);
    swapPhoto(hero, tile.dataset.swap);
    if (tile.hasAttribute("aria-expanded")) toggleCard(tile);
    else if (openCard && openCard.classList.contains("dtile")) closeBar(true);
  }

  const section = (s) => {
    let body;
    // Groups opened in the staff panel carry their own layout (rail | grid | list).
    const own = (g, fallback) => (g._layout === "rail" ? railGroup(g) : g._layout === "grid" ? gridGroup(g) : g._layout === "list" ? group(g) : fallback(g));
    if (s.layout === "grid") body = carousel(s) + s.groups.map((g) => own(g, gridGroup)).join("") + note(s.note);
    else if (s.layout === "hookah") body = hookah(s);
    else if (s.layout === "drinks") body = drinks(s);
    else if (s.layout === "plain") body = carousel(s) + s.groups.map((g) => (g._layout ? own(g) : group(g, plainRow))).join("");
    else body = carousel(s) + s.groups.map((g) => own(g, group)).join("");
    return `
      <section class="section" id="${s.id}">
        <div class="section-head"><h2>${esc(L(s.title))}</h2>${s.brandFilter ? brandButtons(s) : s.badge ? `<span class="sec-badge">${ICON.clock}${esc(L(s.badge))}</span>` : `<span class="section-tag">${esc(L(s.tag))}</span>`}</div>
        ${body}
      </section>`;
  };

  const featured = () => {
    const found = shuffled(M.featuredKeys ? M.featuredKeys.map((k) => window.HQ.findByKey(M, k)) : M.featured.map(([sid, name]) => findItem(sid, name)));
    const cards = found.filter((f) => f && f[0].img)
      .map(([it, s]) => photoCard(it, L(s.tabTitle || s.title), "450px"));
    return `
      <section class="section" id="featured">
        <div class="section-head"><h2>${esc(L(UI.featured))}</h2><span class="section-tag">${esc(L(UI.featuredTag))}</span></div>
        ${rail(cards, "big")}
      </section>`;
  };

  // Wi-Fi details open in a small panel under the title.
  const wifiPanel = (w) => `
    <div class="wifi-panel" id="wifiPanel" hidden>
      <div><span>${esc(L(UI.network))}</span><b>${esc(w.network)}</b></div>
      <div><span>${esc(L(UI.password))}</span><b>${esc(w.password)}</b>
        <button type="button" class="copy-btn" data-copy="${esc(w.password)}">${esc(L(UI.copy))}</button></div>
    </div>`;

  const hero = () => `
    <div class="hero">
      <div class="hero-main">
        <h1>${L(UI.ourMenu)}</h1>
        <button type="button" class="lucky-btn" aria-haspopup="dialog" aria-controls="trySheet">${ICON.dice}${esc(L(UI.lucky))}</button>
      </div>
      <div class="hero-side">
        <span class="halal">${ICON.check}${esc(L(UI.halal))}</span>
        <button type="button" class="wifi-btn" aria-expanded="false" aria-controls="wifiPanel">${ICON.wifi}${esc(L(UI.wifi))}</button>
      </div>
    </div>
    ${wifiPanel(M.info.wifi)}`;

  const vegLegend = () => `<li class="veg-legend"><span class="veg" aria-hidden="true">V</span> ${esc(L(UI.vegetarian))}</li>`;
  const footer = () => `
    <h2>${esc(L(UI.thanks))}</h2>
    <div class="foot-contact">
      <a href="${M.info.mapsHref}" target="_blank" rel="noopener">${esc(M.info.address)}</a><br>
      <a href="${M.info.phoneHref}">${esc(M.info.phone)}</a>
    </div>
    <h3 class="foot-sub">${esc(L(UI.hours))}</h3>
    <dl class="hours">${M.info.hours.map(([d, t]) => `<dt>${esc(L(d))}</dt><dd>${esc(L(t))}</dd>`).join("")}</dl>
    <p class="kitchen-note">${esc(L(M.info.kitchen.note))}</p>
    <div class="foot-links">
      <a href="${M.info.reviewHref}" target="_blank" rel="noopener">${ICON.star}${esc(L(UI.rateUs))}</a>
      <a href="${M.info.instagramHref}" target="_blank" rel="noopener">${ICON.insta}${esc(M.info.instagram)}</a>
    </div>
    <div class="foot-wifi">${ICON.wifi}<span>${esc(M.info.wifi.network)}</span>·<span>${esc(L(UI.password))}: <b>${esc(M.info.wifi.password)}</b></span></div>
    <ul class="notices">${M.notices.map((n, k) => `<li>${esc(L(n))}</li>` + (k === 0 ? vegLegend() + `<li class="allergy">${esc(L(M.allergy))}</li>` : "")).join("")}</ul>`;

  // The pinned section (hookah) is left out of the scrolling tab list; it has its own tab on the right.
  const PINNED = "hookah";
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const tabs = () => [{ id: "featured", label: L(UI.featured) }]
    .concat(M.sections.filter((s) => s.id !== PINNED).map((s) => ({ id: s.id, label: L(s.tabTitle || s.title) })))
    .map((t) => `<a class="mlink${t.id === "featured" ? " wide" : ""}" href="#${t.id}" data-target="${t.id}"><span>${esc(t.label)}</span>${CHECK}</a>`).join("");

  function render() {
    if (flavorSheet.open) closeFlavor(true); // language/live overlay refresh: never retain stale details
    if (specialsModal.sheet.open) specialsModal.close(true);
    if (tryModal.sheet.open) tryModal.close(true);
    updateSpecialsTab();
    document.documentElement.lang = lang;
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$("[data-i18n]").forEach((el) => (el.textContent = L(UI[el.dataset.i18n])));
    $$("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", L(UI[el.dataset.i18nLabel])));
    $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = L(UI[el.dataset.i18nPlaceholder])));

    $("#secMenu").innerHTML = tabs();
    setSecMenu(false);
    const pinned = M.sections.find((x) => x.id === PINNED);
    $("#pinnedTab").innerHTML = esc(L(pinned.title)) +
      (pinned.happyHour ? ` <span class="hh-badge hh-on">HH</span>` : "");
    $("#menu").innerHTML = `<div class="kitchen" id="kitchen" hidden></div>` + hero() + featured() + M.sections.map(section).join("") +
      `<div class="empty-state" id="empty" hidden></div>`;
    $("#foot").innerHTML = footer();
    openCard = null;
    measureHeader();
    applySearch();
    activeId = null;
    updateActive();
    setupRails();
    setupDecks();
    updateHappyHour();
    updateKitchen();
    applyBrand();
  }

  // ---- happy hour (Virginia time) ----------------------------------------
  function updateHappyHour() {
    const hh = M.sections.find((x) => x.layout === "hookah").happyHour;
    if (!hh) return;
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
    const hour = +parts.hour;
    const inHours = hour >= hh.opens[day] && hour < hh.until;
    const live = inHours;
    document.body.classList.toggle("hh", live);
    const ends = $("#hhEnds");
    if (live && ends) {
      const left = hh.until * 60 - (hour * 60 + +parts.minute);
      const h = Math.floor(left / 60), m = left % 60;
      const t = lang === "tr" ? `${h ? `${h} sa ` : ""}${m} dk` : `${h ? `${h}h ` : ""}${m}m`;
      ends.textContent = L(hh.endsIn).replace("{t}", t);
    }
  }
  // ---- kitchen closing (Virginia time) ------------------------------------
  // In the last 30 minutes before the kitchen closes a strip at the top counts down; after that,
  // until the lounge closes, it says the kitchen is closed.
  function updateKitchen() {
    const k = M.info.kitchen, el = $("#kitchen");
    if (!k || !el) return;
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    let day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
    let mins = +parts.hour * 60 + +parts.minute;
    if (+parts.hour < 6) { day = (day + 6) % 7; mins += 24 * 60; } // after midnight still belongs to the evening before
    const close = k.closes[day] * 60, kitchen = close - 60;
    const at = (m) => {
      const h = Math.floor(m / 60) % 24;
      return lang === "tr" ? `${String(h).padStart(2, "0")}:00` : `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
    };
    let text = "";
    if (mins >= kitchen - 30 && mins < kitchen) {
      const left = kitchen - mins;
      text = L(k.soon).replace("{k}", at(kitchen)).replace("{t}", lang === "tr" ? `${left} dk` : `${left} min`);
    } else if (mins >= kitchen && mins < close) text = L(k.closed).replace("{c}", at(close));
    el.hidden = !text;
    el.classList.toggle("closed", mins >= kitchen);
    el.textContent = text;
  }

  setInterval(() => { updateHappyHour(); updateKitchen(); }, 60 * 1000);

  // ---- header height & scroll spy ----------------------------------------
  let headerH = 0;
  function measureHeader() {
    headerH = $("#top").offsetHeight;
    document.documentElement.style.setProperty("--header-h", `${headerH}px`);
  }

  let activeId = null;
  function updateActive() {
    const sections = $$(".section").filter((s) => s.offsetParent !== null);
    if (!sections.length) return;
    let current = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top - headerH - 12 <= 0) current = s;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1];
    if (current.id === activeId) return;
    activeId = current.id;
    $$(".tab, .mlink").forEach((t) => t.setAttribute("aria-current", String(t.dataset.target === activeId)));
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateActive();
      $("#toTop").classList.toggle("show", window.scrollY > 600);
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", () => { measureHeader(); positionCaret(); });
  document.addEventListener("scroll", (e) => { if (e.target.classList && e.target.classList.contains("drail")) positionCaret(); }, { capture: true, passive: true });

  function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - headerH + 1, behavior: "smooth" });
  }

  // ---- sections menu (hamburger); Hookah keeps its own button outside it ----------
  function setSecMenu(open, back) {
    const btn = $("#burger"), menu = $("#secMenu"), scrim = $("#secScrim");
    if (!btn) return;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", L(open ? UI.closeSections : UI.openSections));
    menu.inert = !open;
    document.body.classList.toggle("sec-open", open);
    if (open) scrim.hidden = false;
    else setTimeout(() => { if (btn.getAttribute("aria-expanded") !== "true") scrim.hidden = true; }, reduceMotion.matches ? 0 : 560);
    if (open) { const cur = $('.mlink[aria-current="true"]', menu) || $(".mlink", menu); if (cur) cur.focus({ preventScroll: true }); }
    else if (back) btn.focus({ preventScroll: true });
  }
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("sec-open")) setSecMenu(false, true); });

  // ---- staff picks deck -----------------------------------------------------
  function deckOf(el) {
    const root = el.closest(".deck"), tr = $(".deck-track", root), cards = [...tr.children], n = +tr.dataset.count, pad = parseFloat(getComputedStyle(tr).paddingLeft) || 0;
    const setW = () => cards[n].offsetLeft - cards[0].offsetLeft;
    const cur = () => cards.reduce((b, c, i) => (Math.abs(c.offsetLeft - pad - tr.scrollLeft) < Math.abs(cards[b].offsetLeft - pad - tr.scrollLeft) ? i : b), 0);
    const at = (i) => cards[i].offsetLeft - pad;
    const go = (i) => tr.scrollTo({ left: at(Math.max(0, Math.min(cards.length - 1, i))), behavior: reduceMotion.matches ? "auto" : "smooth" });
    // Keep the view inside the middle copy: jump one set back/forward once scrolling has settled (identical cards, so no visible change).
    const wrap = () => {
      const w = setW();
      if (!w) return;
      if (tr.scrollLeft >= at(2 * n) - 2) tr.scrollLeft -= w;
      else if (tr.scrollLeft < at(n) - 2) tr.scrollLeft += w;
    };
    return { root, tr, cards, n, cur, go, wrap };
  }
  // The deck advances every DECK_MS and loops; a touch, click or keyboard use pauses it for DECK_PAUSE_MS.
  const DECK_MS = 4500;
  const DECK_PAUSE_MS = 9000;
  let deckTimers = [];
  function setupDecks() {
    deckTimers.forEach((t) => { clearInterval(t.id); t.io.disconnect(); });
    deckTimers = [];
    $$(".deck").forEach((root) => {
      const d = deckOf(root);
      d.tr.scrollLeft = d.cards[d.n].offsetLeft - (parseFloat(getComputedStyle(d.tr).paddingLeft) || 0); // start on the first real card (middle copy)
      let settle = 0;
      let pausedUntil = 0, visible = false;
      const hold = () => { pausedUntil = performance.now() + DECK_PAUSE_MS; };
      ["pointerdown", "touchstart", "wheel", "keydown", "focusin"].forEach((ev) => root.addEventListener(ev, hold, { passive: true }));
      root.addEventListener("click", hold);
      const io = new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; }, { threshold: 0.5 });
      io.observe(root);
      const id = setInterval(() => {
        if (reduceMotion.matches || document.hidden || !visible || performance.now() < pausedUntil) return;
        if (document.body.classList.contains("searching") || $("dialog[open]") || !$("#lightbox") || !$("#lightbox").hidden) return;
        d.go(d.cur() + 1);
      }, DECK_MS);
      deckTimers.push({ id, io });
      const mark = () => { const i = d.cur(); d.cards.forEach((c, k) => c.classList.toggle("is-on", k === i)); };
      d.tr.addEventListener("scroll", () => { requestAnimationFrame(mark); clearTimeout(settle); settle = setTimeout(() => { d.wrap(); mark(); }, 140); }, { passive: true });
      mark();
    });
  }

  // ---- auto-scrolling rails ---------------------------------------------
  // Rails drift right at a slow, constant speed and wrap around. A sideways swipe, drag,
  // wheel or manual scroll pauses that rail; it resumes RESUME_MS after the last
  // interaction.
  const SPEED = 24; // px per second
  const DRINK_SPEED = 12; // drink rails drift slower so names and prices are easy to read
  const RESUME_MS = 9000;
  const RAMP_S = 1.6; // seconds to ease from standstill back to SPEED
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let rails = [];

  function setupRails() {
    rails.forEach((r) => r.observer.disconnect());
    rails = $$(".rail").map((el) => {
      const r = { el, pos: 0, pausedUntil: 0, touching: false, visible: true, idleTimer: 0,
        speed: el.matches(".drail, .srail") ? DRINK_SPEED : SPEED };
      const setWidth = () => {
        const n = +el.dataset.count;
        return el.children[n].offsetLeft - el.children[0].offsetLeft;
      };
      r.wrap = () => {
        const w = setWidth();
        if (!w) return;
        if (el.scrollLeft >= 2 * w) el.scrollLeft -= w;
        else if (el.scrollLeft < w) el.scrollLeft += w;
        r.pos = el.scrollLeft;
      };
      const hold = () => { r.pausedUntil = performance.now() + RESUME_MS; };
      const gutter = parseFloat(getComputedStyle(el).paddingLeft);
      // Scroll so `card` sits flush with the left gutter.
      r.align = (card) => {
        const left = el.scrollLeft + card.getBoundingClientRect().left - el.getBoundingClientRect().left - gutter;
        if (Math.abs(left - el.scrollLeft) > 1) el.scrollTo({ left, behavior: "smooth" });
      };
      const snapNearest = () => {
        const base = el.getBoundingClientRect().left + gutter;
        const nearest = [...el.children].reduce((a, c) =>
          Math.abs(c.getBoundingClientRect().left - base) < Math.abs(a.getBoundingClientRect().left - base) ? c : a);
        r.align(nearest);
      };

      el.scrollLeft = setWidth();
      r.pos = el.scrollLeft;

      // Only a sideways swipe pauses the rail; scrolling the page up or down over it leaves it drifting.
      let start = null;
      el.addEventListener("touchstart", (e) => { start = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
      el.addEventListener("touchmove", (e) => {
        if (!start || r.touching) return;
        const dx = Math.abs(e.touches[0].clientX - start.x), dy = Math.abs(e.touches[0].clientY - start.y);
        if (dx > 8 && dx > dy) { r.touching = true; hold(); }
        else if (dy > 8) start = null;
      }, { passive: true });
      const release = () => { if (r.touching) { r.touching = false; hold(); } start = null; };
      el.addEventListener("touchend", release, { passive: true });
      el.addEventListener("touchcancel", release, { passive: true });
      el.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") hold(); });
      el.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) hold(); }, { passive: true });
      el.addEventListener("scroll", () => {
        if (Math.abs(el.scrollLeft - r.pos) < 2) return; // our own autoplay step
        hold();
        r.pos = el.scrollLeft;
        clearTimeout(r.idleTimer);
        r.idleTimer = setTimeout(() => {
          if (r.touching) return;
          r.wrap();
          snapNearest();
        }, 160);
      }, { passive: true });

      r.observer = new IntersectionObserver(([e]) => { r.visible = e.isIntersecting; });
      r.observer.observe(el);
      return r;
    });
  }

  let lastFrame = 0;
  function tick(now) {
    const dt = Math.min((now - lastFrame) / 1000, 0.1);
    lastFrame = now;
    const idle = !reduceMotion.matches && lb.hidden && !$("dialog[open]") && !document.body.classList.contains("searching");
    for (const r of rails) {
      // Hold still while paused or while a drink's details bar is open under this rail.
      if (!idle || !r.visible || r.touching || now < r.pausedUntil || (openCard && r.el.contains(openCard))) {
        r.ramp = 0;
        continue;
      }
      // After every stop the rail eases back up to full speed instead of jumping straight to it.
      r.ramp = Math.min(1, (r.ramp || 0) + dt / RAMP_S);
      r.pos += r.speed * dt * r.ramp * r.ramp * (3 - 2 * r.ramp);
      r.el.scrollLeft = r.pos;
      if (r.el.scrollLeft >= 2 * (r.el.children[+r.el.dataset.count].offsetLeft - r.el.children[0].offsetLeft)) r.wrap();
    }
    requestAnimationFrame(tick);
  }

  // ---- grill grid: details bar --------------------------------------------
  let openCard = null;

  function closeBar(animate) {
    const bar = $(".gbar:not(.closing)");
    if (openCard) openCard.setAttribute("aria-expanded", "false");
    openCard = null;
    if (!bar) return;
    if (!animate) { bar.remove(); return; }
    bar.classList.add("closing");
    bar.style.height = `${bar.scrollHeight}px`;
    bar.offsetHeight; // commit the pixel height so the collapse animates from it
    bar.style.height = "0px";
    setTimeout(() => bar.remove(), 300);
  }

  function positionCaret() {
    const bar = $(".gbar:not(.closing)");
    if (!bar || !openCard) return;
    const b = bar.getBoundingClientRect(), c = openCard.getBoundingClientRect();
    const x = Math.min(Math.max(c.left + c.width / 2 - b.left, 18), b.width - 18); // card may be scrolled off in a rail
    bar.style.setProperty("--caret", `${x}px`);
  }

  const barHTML = (card) => {
    if (card.dataset.drink) {
      const it = drinkList[+card.dataset.drink];
      Object.values(it.v || {}).forEach((slug) => { // warm up option photos
        const im = new Image();
        im.sizes = (card.querySelector("img") || {}).sizes || "320px";
        im.srcset = srcset(slug);
      });
      return drinkBar(+card.dataset.drink);
    }
    return `<div class="gbar-inner"><div class="gbar-head"><span>${esc(card.dataset.name)}</span><span class="price">${esc(card.dataset.price)}</span></div>
      ${card.dataset.desc ? `<div class="gbar-desc">${esc(card.dataset.desc)}</div>` : ""}
      ${card.dataset.extra ? `<div class="row-extra">${esc(card.dataset.extra)}</div>` : ""}</div>`;
  };

  // Height animates to the bar's content, then goes back to auto so later changes (picked options) fit.
  function growBar(bar, card) {
    bar.style.height = `${bar.scrollHeight}px`;
    bar.addEventListener("transitionend", () => { if (bar.isConnected && card === openCard) bar.style.height = "auto"; }, { once: true });
  }

  function toggleCard(card) {
    if (card === openCard) { closeBar(true); return; }
    // Rails and the tea banner keep their bar in the slot right below them; grids put it under the card's row.
    const host = card.closest(".drail, .dhero");
    const rowEnd = host ? null : $$(".gcard", card.parentElement).filter((c) => !c.hidden && c.offsetTop === card.offsetTop).pop();
    const old = $(".gbar:not(.closing)");

    // A bar already open in the same spot (e.g. Tea Pot -> Flavored Tea) changes its content in place.
    if (old && (host ? old.parentElement === host.nextElementSibling : old.previousElementSibling === rowEnd)) {
      if (openCard) openCard.setAttribute("aria-expanded", "false");
      old.style.height = `${old.offsetHeight}px`;
      old.offsetHeight; // commit the pixel height so the change animates from it
      old.innerHTML = barHTML(card);
      openCard = card;
      card.setAttribute("aria-expanded", "true");
      positionCaret();
      old.firstElementChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
      if (old.scrollHeight === old.offsetHeight) old.style.height = "auto"; // same height: nothing to animate
      else growBar(old, card);
      return;
    }

    closeBar(false);
    const bar = document.createElement("div");
    bar.className = "gbar";
    bar.innerHTML = barHTML(card);
    if (host) host.nextElementSibling.append(bar);
    else rowEnd.after(bar);
    openCard = card;
    card.setAttribute("aria-expanded", "true");
    positionCaret();
    requestAnimationFrame(() => growBar(bar, card));
  }

  // ---- lightbox -----------------------------------------------------------
  const lb = $("#lightbox"), lbImg = $("img", lb);
  let lbSource = null;

  function flipFrom(el) {
    const from = el.getBoundingClientRect(), to = lbImg.getBoundingClientRect();
    lbImg.style.transition = "none";
    lbImg.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  }

  async function openLightbox(trigger) {
    lbSource = trigger;
    lbImg.src = img(trigger.dataset.photo);
    lbImg.alt = trigger.dataset.name;
    $(".lb-name", lb).textContent = trigger.dataset.name;
    $(".lb-price", lb).textContent = trigger.dataset.price;
    lb.hidden = false;
    document.documentElement.classList.add("locked");
    try { await lbImg.decode(); } catch (_) {}
    flipFrom(trigger);
    lbImg.getBoundingClientRect();
    lbImg.style.transition = "";
    lbImg.style.transform = "";
    lb.classList.add("open");
  }

  function closeLightbox() {
    if (lb.hidden) return;
    lb.classList.remove("open");
    if (lbSource) {
      const from = lbSource.getBoundingClientRect(), to = lbImg.getBoundingClientRect();
      lbImg.style.transform = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
    }
    setTimeout(() => {
      lb.hidden = true;
      lbImg.style.transform = "";
      document.documentElement.classList.remove("locked");
    }, 280);
  }

  // ---- flavor details: native modal supplies inert background and focus trap ----
  function createSheet(id, titleId, extraClass = "") {
    const sheet = document.createElement("dialog");
    sheet.id = id;
    sheet.className = `flavor-sheet ${extraClass}`;
    sheet.setAttribute("aria-labelledby", titleId);
    document.body.append(sheet);
    let source = null, timer = 0, backdrop = false, touch = null;
    const close = (instant = false) => {
      clearTimeout(timer);
      sheet.classList.remove("open");
      const finish = () => {
        if (!sheet.open) return;
        sheet.close();
        if (lb.hidden && !$("dialog[open]")) document.documentElement.classList.remove("locked");
        if (source && source.isConnected) source.focus({ preventScroll: true });
        source = null;
      };
      if (instant || reduceMotion.matches) finish();
      else timer = setTimeout(finish, 280);
    };
    const open = (html, trigger) => {
      clearTimeout(timer);
      source = trigger || document.activeElement;
      sheet.innerHTML = `<div class="flavor-sheet-inner">
        <div class="flavor-sheet-grip" aria-hidden="true"></div>
        <button type="button" class="flavor-sheet-close" aria-label="${esc(L(UI.close))}" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        ${html}</div>`;
      if (!sheet.open) sheet.showModal();
      document.documentElement.classList.add("locked");
      sheet.getBoundingClientRect();
      sheet.classList.add("open");
      $(".flavor-sheet-close", sheet).focus({ preventScroll: true });
    };
    sheet.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    sheet.addEventListener("keydown", (e) => {
      if (e.key !== "Tab") return;
      const controls = $$("button, [href], [tabindex='0']", sheet);
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    sheet.addEventListener("pointerdown", (e) => { backdrop = e.target === sheet; });
    sheet.addEventListener("click", (e) => {
      if (e.target.closest(".flavor-sheet-close, [data-sheet-close]") || (e.target === sheet && backdrop)) close();
      backdrop = false;
    });
    sheet.addEventListener("touchstart", (e) => {
      const p = e.touches[0];
      touch = p.clientY < sheet.getBoundingClientRect().top + 64 ? { x: p.clientX, y: p.clientY } : null;
    }, { passive: true });
    sheet.addEventListener("touchend", (e) => {
      const p = e.changedTouches[0];
      if (touch && p.clientY - touch.y > 70 && Math.abs(p.clientX - touch.x) < 60) close();
      touch = null;
    }, { passive: true });
    return { sheet, open, close };
  }
  const flavorModal = createSheet("flavorSheet", "flavorTitle");
  const flavorSheet = flavorModal.sheet;
  const closeFlavor = flavorModal.close;

  function openFlavor(trigger) {
    const s = M.sections.find((s) => s.layout === "hookah");
    const t = s && s.tiers[Number(trigger.dataset.tier)], f = trigger.dataset.flavor;
    if (!t || !t.flavors.includes(f)) return;
    const info = window.FLAVOR_INFO && Object.hasOwn(window.FLAVOR_INFO, f) ? window.FLAVOR_INFO[f] : null;
    const tags = info && Array.isArray(info.tags) ? info.tags.filter((tag) => Object.hasOwn(UI.flavorTags, tag)) : [];
    const best = (s.bestsellers || []).includes(f), out = (s.unavailableFlavors || []).includes(f);
    flavorModal.open(`
      <div class="flavor-sheet-tier">${esc(L(t.title))}</div>
      <h2 id="flavorTitle">${esc(f)}</h2>
      ${best ? `<p class="flavor-sheet-best">${FLAME}${esc(L(UI.bestSeller))}</p>` : ""}
      ${out ? `<p class="flavor-sheet-out">${esc(L(UI.out))}</p>` : ""}
      ${info && Array.isArray(info.d) && L(info.d) ? `<p class="flavor-sheet-desc">${esc(L(info.d))}</p>` : ""}
      ${tags.length ? `<div class="flavor-profile"><h3>${esc(L(UI.tasteProfile))}</h3><ul class="flavor-tags">${tags.map((tag) => `<li>${esc(L(UI.flavorTags[tag]))}</li>`).join("")}</ul></div>` : ""}
    `, trigger);
  }

  // ---- daily specials (restaurant business date, not the device timezone) ----
  const DAYS = [["Sunday", "Pazar"], ["Monday", "Pazartesi"], ["Tuesday", "Salı"], ["Wednesday", "Çarşamba"], ["Thursday", "Perşembe"], ["Friday", "Cuma"], ["Saturday", "Cumartesi"]];
  const SHORT_DAYS = [["Sun", "Paz"], ["Mon", "Pzt"], ["Tue", "Sal"], ["Wed", "Çar"], ["Thu", "Per"], ["Fri", "Cum"], ["Sat", "Cmt"]];
  function clockNow() {
    const host = location.hostname;
    const local = host === "localhost" || host === "127.0.0.1" || /^10\.(?:\d{1,3}\.){2}\d{1,3}$/.test(host) || /^192\.168\.\d{1,3}\.\d{1,3}$/.test(host) || /^172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(host);
    const override = local && new URLSearchParams(location.search).get("now");
    const parsed = override ? new Date(override) : null;
    return parsed && Number.isFinite(parsed.getTime()) ? parsed : new Date();
  }
  function businessDay() {
    const now = clockNow();
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit", hour: "numeric", hourCycle: "h23",
    }).formatToParts(now).map((p) => [p.type, p.value]));
    // Shift the local calendar date, not the instant: safe across DST changes.
    const date = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day - (+parts.hour < 4 ? 1 : 0)));
    return { key: date.toISOString().slice(0, 10), day: date.getUTCDay() };
  }
  const specialsModal = createSheet("specialsSheet", "specialsTitle", "specials-sheet");
  function specialsState() {
    const { day, key } = businessDay(), list = M.specials || [];
    const today = list.find((s) => s.days.includes(day));
    let lead = today, nextDay = day;
    for (let delta = 1; !lead && delta <= 7; delta++) {
      nextDay = (day + delta) % 7;
      lead = list.find((s) => s.days.includes(nextDay));
    }
    return { day, key, list, today, lead, nextDay };
  }
  function updateSpecialsTab() {
    const { today, lead } = specialsState(), button = $("#specialsTab");
    button.hidden = !lead;
    button.innerHTML = `<span aria-hidden="true">${ICON.star}</span><span class="specials-tab-label">${esc(L(["Daily Specials", "Günün özeli"]))}</span>`;
    button.setAttribute("aria-label", L(today ? ["Today's special", "Günün özeli"] : ["Weekly specials", "Haftanın özelleri"]));
  }
  function openSpecials() {
    const { list, today, lead, nextDay } = specialsState();
    if (!lead) return;
    const price = (s) => s.price != null && s.price !== "" ? `<span class="specials-price">${esc(s.price)}</span>` : "";
    const dayLabel = (s) => s.days.length === 1 ? L(SHORT_DAYS[s.days[0]]) : `${L(SHORT_DAYS[s.days[0]])}–${L(SHORT_DAYS[s.days[s.days.length - 1]])}`;
    specialsModal.open(`
      <div class="flavor-sheet-tier">${esc(L(today ? ["Today's special", "Günün özeli"] : ["Weekly specials", "Haftanın özelleri"]))}${today ? ` · ${esc(L(DAYS[nextDay]))}` : ""}</div>
      ${lead.img ? `<img class="specials-photo" src="${img(lead.img, "md")}" srcset="${img(lead.img, "sm")} 320w, ${srcset(lead.img)}" sizes="(min-width: 720px) 414px, calc(100vw - 48px)" alt="${esc(L(lead.name))}">` : `<div class="specials-ornament" aria-hidden="true"><span></span>${ICON.star}<span></span></div>`}
      ${!today ? `<p class="specials-next">${esc(L(["Next up", "Sıradaki"]))} · ${esc(L(DAYS[nextDay]))}</p>` : ""}
      <div class="specials-heading"><h2 id="specialsTitle">${esc(L(lead.name))}</h2>${price(lead)}</div>
      <p class="flavor-sheet-desc specials-desc">${esc(L(lead.desc))}</p>
      <section class="specials-week" aria-labelledby="specialsWeekTitle">
        <h3 id="specialsWeekTitle">${esc(L(["This week", "Bu hafta"]))}</h3>
        <ul>${list.map((s) => `<li><span class="specials-days">${esc(dayLabel(s))}</span><span class="specials-item">${esc(L(s.name))}${today === s ? `<span class="specials-today">${esc(L(["Today", "Bugün"]))}</span>` : ""}${price(s)}</span></li>`).join("")}</ul>
      </section>
      <button type="button" class="specials-primary" data-sheet-close>${esc(L(["See the menu", "Menüye geç"]))}</button>
    `, $("#specialsTab"));
  }

  // ---- "Have you tried?" suggestion: opens once per business day per device ----
  // Pairs chosen by Can, shown left + right in this order. An entry is [sectionId, English name, opts];
  // a RegExp name picks a random matching item of that section (any pide), opts.flavor shows one flavor
  // of a drink, opts.note adds a line under the card; ["hookah"] is the hookah itself.
  const TRY_PAIRS = [
    [["oven", "Lahmacun"], ["drinks", "Ayran"]],
    [["appetizers", "Lentil Soup", { note: ["Ask your server about today's soup.", "Günün çorbası için garsonunuza sorun."] }], ["grill", "Huqqa Mix Kebab"]],
    [["grill", "Chicken Shish Kebab"], ["drinks", "Tropical Martini"]],
    [["pasta", "Mantı"], ["drinks", "Turkish Gazoz"]],
    [["sandwiches", "Huqqa Special Burger"], ["drinks", "Fresh Orange Juice"]],
    [["grill", "Liver Shish Kebab"], ["drinks", "Şalgam"]],
    [["appetizers", "Cacık (Tzatziki)"], ["oven", / Pide$/]],
    [["hookah"], ["drinks", "Smoothie", { flavor: "Lemon Mint" }]],
    [["pasta", "Chicken Alfredo"], ["drinks", "Margarita"]],
  ];
  const tryModal = createSheet("trySheet", "tryTitle", "try-sheet");
  let tryTrigger = null;
  function tryItem([sid, name, opts = {}]) {
    const s = M.sections.find((x) => x.id === sid);
    if (!s) return null;
    if (sid === "hookah") {
      const t = s.tiers && s.tiers[0];
      return t ? { sid, name: s.title, img: "hookah", priceL: [`From ${t.price}`, `${t.price}'dan itibaren`] } : null;
    }
    const ok = (x) => x && x.img && !x.unavailable; // hidden, greyed out or no photo: skip
    const matches = name instanceof RegExp ? s.groups.flatMap((g) => g.items).filter((x) => name.test((x._baseName || x.name)[0]) && ok(x)) : [(findItem(sid, name) || [])[0]];
    const it = matches[Math.floor(Math.random() * matches.length)];
    if (!ok(it)) return null;
    const { flavor, note } = opts;
    if (!flavor) return { ...it, sid, note };
    const f = (it.flavors || []).find((x) => x[0] === flavor);
    return f ? { ...it, sid, note, name: [`${f[0]} ${it.name[0]}`, `${f[1]} ${it.name[1]}`], img: (it.v && it.v[flavor]) || it.img } : null;
  }
  // Auto pop-up: one of the pairs. Lucky button: a pair or a single favorite (Featured + best-seller rails).
  // Breakfast only until 2:30 PM; once the kitchen has closed, only drinks and hookah (Virginia time).
  function tryPick(lucky) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
    }).formatToParts(clockNow()).map((p) => [p.type, p.value]));
    const mins = +parts.hour * 60 + +parts.minute, k = M.info.kitchen;
    let day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday), late = mins;
    if (+parts.hour < 6) { day = (day + 6) % 7; late += 24 * 60; } // after midnight still belongs to the evening before
    const kitchenOpen = !k || late < k.closes[day] * 60 - 60;
    const morning = mins >= 6 * 60 && mins < 14 * 60 + 30;
    const usable = (it) => it && (kitchenOpen || it.sid === "drinks" || it.sid === "hookah") && (morning || it.sid !== "breakfast");
    const pairs = TRY_PAIRS.map((pair) => pair.map(tryItem)).filter((pair) => pair.every(usable));
    const loved = [...new Set(M.featured.concat(M.sections.flatMap((s) => (s.carousel || []).map((n) => [s.id, n]))).map((r) => r.join("\n")))]
      .map((r) => tryItem(r.split("\n"))).filter(usable).map((it) => [it]);
    const kinds = (lucky ? [pairs, loved] : pairs.length ? [pairs] : [loved]).filter((list) => list.length);
    if (!kinds.length) return [];
    let last = [];
    try { last = JSON.parse(localStorage.getItem("hq-try-last")) || []; } catch (_) {}
    const any = (list) => list[Math.floor(Math.random() * list.length)];
    let picks = [];
    for (let n = 0; n < 8; n++) { // a few tries so the next one is something new
      picks = any(any(kinds));
      if (!picks.some((it) => last.includes(it.name[0]))) break;
    }
    try { localStorage.setItem("hq-try-last", JSON.stringify(picks.map((it) => it.name[0]))); } catch (_) {}
    return picks;
  }
  function openTry(lucky, trigger) {
    const picks = tryPick(lucky);
    if (!picks.length) return;
    const pair = picks.length > 1;
    if (trigger) tryTrigger = trigger;
    tryModal.open(`
      <div class="flavor-sheet-tier">${esc(L(lucky ? UI.lucky : ["Our suggestion", "Önerimiz"]))}</div>
      <h2 id="tryTitle">${esc(L(pair ? ["Have you tried these together?", "Bunları birlikte denediniz mi?"] : ["Have you tried this one?", "Bunu denediniz mi?"]))}</h2>
      <div class="try-items${pair ? " pair" : ""}">${picks.map((it) => `
        <article class="try-card">
          <div class="try-photo"><img src="${img(it.img, "md")}" srcset="${img(it.img, "sm")} 320w, ${srcset(it.img)}" sizes="${pair ? "(min-width: 720px) 200px, 45vw" : "(min-width: 720px) 414px, calc(100vw - 48px)"}" alt=""></div>
          <h3 class="try-name">${esc(L(it.name))}${veg(it)}</h3>
          <div class="try-price">${esc(it.priceL ? L(it.priceL) : it.price)}</div>
          ${it.desc ? `<p class="try-desc">${esc(L(it.desc))}</p>` : ""}
          ${it.note ? `<p class="try-note">${esc(L(it.note))}</p>` : ""}
        </article>`).join("")}</div>
      <button type="button" class="specials-primary" data-sheet-close>${esc(L(["See the menu", "Menüye geç"]))}</button>
      ${lucky ? `<button type="button" class="try-again" data-try-again>${ICON.dice}${esc(L(["Roll again", "Bir daha dene"]))}</button>` : ""}
    `, tryTrigger);
  }
  let tryAttempted = false;
  function autoTry() {
    const forced = new URLSearchParams(location.search).has("try"); // preview: always open
    if (tryAttempted || (location.hash && !forced)) return;
    try { if (!forced && localStorage.getItem("hq-try-seen") === businessDay().key) return; } catch (_) {}
    if ($("dialog[open]") || !lb.hidden || document.body.classList.contains("sec-open") || !$("#searchRow").hidden || document.hidden) return;
    tryAttempted = true;
    openTry(false, null);
    try { if (tryModal.sheet.open) localStorage.setItem("hq-try-seen", businessDay().key); } catch (_) {}
  }

  // ---- search -------------------------------------------------------------
  function applySearch() {
    const q = fold($("#searchInput").value.trim());
    document.body.classList.toggle("searching", !!q);
    if (q) closeBar(false);

    $$(".row, .gcard, .dhero").forEach((el) => (el.hidden = !!q && !el.dataset.search.includes(q)));
    $$(".tier").forEach((t) => {
      const chips = $$(".flavor", t);
      chips.forEach((c) => c.classList.toggle("dim", !!q && !c.dataset.search.includes(q)));
      t.hidden = !!q && !t.dataset.search.includes(q) && chips.every((c) => c.classList.contains("dim"));
      if (!t.hidden && t.dataset.search.includes(q)) chips.forEach((c) => c.classList.remove("dim"));
    });
    $$(".group").forEach((g) => (g.hidden = !!q && $$(".row, .gcard", g).every((r) => r.hidden)));
    let any = false;
    $$("#menu .section").forEach((s) => {
      if (s.id === "featured") return;
      const hit = !q || $$(".row, .gcard, .tier, .dhero", s).some((el) => !el.hidden);
      s.hidden = !hit;
      any = any || hit;
    });
    $$(".section .note, .section .age").forEach((n) => (n.hidden = !!q));
    const empty = $("#empty");
    empty.hidden = !q || any;
    if (!empty.hidden) empty.textContent = L(UI.noResults).replace("{q}", $("#searchInput").value.trim());
    if (!q) rails.forEach((r) => r.wrap()); // drink rails hid their clones while searching
    activeId = null;
    updateActive();
  }

  function setSearchOpen(open) {
    $("#searchRow").hidden = !open;
    $("#searchToggle").setAttribute("aria-expanded", String(open));
    if (open) $("#searchInput").focus();
    else { $("#searchInput").value = ""; applySearch(); }
    measureHeader();
  }

  // Clipboard API needs https; the textarea fallback covers the plain-http local preview.
  async function copyText(btn) {
    const text = btn.dataset.copy;
    try { await navigator.clipboard.writeText(text); } catch (_) {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    btn.textContent = L(UI.copied);
    btn.classList.add("done");
    setTimeout(() => { btn.textContent = L(UI.copy); btn.classList.remove("done"); }, 1600);
  }

  // ---- events -------------------------------------------------------------
  document.addEventListener("click", (e) => {
    if (e.target.closest("#specialsTab")) { setSecMenu(false); openSpecials(); return; }
    const lucky = e.target.closest(".lucky-btn, [data-try-again]");
    if (lucky) { openTry(true, lucky.matches(".lucky-btn") ? lucky : null); return; }
    if (e.target.closest("#burger")) { setSecMenu($("#burger").getAttribute("aria-expanded") !== "true"); return; }
    if (e.target.closest("#secScrim")) { setSecMenu(false, true); return; }
    const tab = e.target.closest(".tab, .mlink");
    if (tab) { e.preventDefault(); setSecMenu(false); scrollToSection(tab.dataset.target); return; }

    const dir = e.target.closest(".deck .round");
    if (dir) { const d = deckOf(dir); d.go(d.cur() + +dir.dataset.dir); return; }

    const flavor = e.target.closest("button[data-flavor]");
    if (flavor) { openFlavor(flavor); return; }

    const photo = e.target.closest("[data-photo]");
    if (photo) {
      const r = rails.find((x) => x.el === photo.parentElement);
      if (r) { r.pausedUntil = performance.now() + RESUME_MS; r.align(photo); }
      openLightbox(photo);
      return;
    }

    const wifiBtn = e.target.closest(".wifi-btn");
    if (wifiBtn) {
      const open = $("#wifiPanel").hidden;
      $("#wifiPanel").hidden = !open;
      wifiBtn.setAttribute("aria-expanded", String(open));
      return;
    }
    const copyBtn = e.target.closest(".copy-btn");
    if (copyBtn) { copyText(copyBtn); return; }

    const brandBtn = e.target.closest(".brand-btn");
    if (brandBtn) { brand = brand === brandBtn.dataset.brand ? null : brandBtn.dataset.brand; applyBrand(); return; }

    const chip = e.target.closest("button.dchip");
    if (chip) { pickOption(chip); return; }

    const tile = e.target.closest(".dtile");
    if (tile) { pickTile(tile); return; }

    const card = e.target.closest(".gcard[aria-expanded]");
    if (card) {
      const r = rails.find((x) => x.el === card.parentElement);
      if (r) { r.pausedUntil = performance.now() + RESUME_MS; r.align(card); }
      toggleCard(card);
      return;
    }

    if (e.target.closest("#lightbox")) { closeLightbox(); return; }

    const langBtn = e.target.closest("[data-lang]");
    if (langBtn && langBtn.dataset.lang !== lang) {
      const anchor = activeId;
      lang = langBtn.dataset.lang;
      try { localStorage.setItem("huqqa-lang", lang); } catch (_) {}
      const y = window.scrollY;
      render();
      if (y > 0 && anchor) {
        const el = document.getElementById(anchor);
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - headerH + 1);
      }
      return;
    }

    if (e.target.closest("#searchToggle")) { setSearchOpen($("#searchRow").hidden); return; }
    if (e.target.closest("#searchClear")) { setSearchOpen(false); return; }
    if (e.target.closest("#toTop, [data-scroll-top]")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  });

  // No "save image" menu on long-press / right-click over photos (see the img rule in style.css).
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".pcard, .gcard, .thumb, .dhero-photo, #lightbox")) e.preventDefault();
  });

  $("#searchInput").addEventListener("input", () => {
    applySearch();
    if (window.scrollY > 0) window.scrollTo({ top: 0 });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || $("dialog[open]")) return;
    if (!lb.hidden) closeLightbox();
    else if (!$("#searchRow").hidden) setSearchOpen(false);
  });

  render();
  setTimeout(autoTry, 700);
  requestAnimationFrame((t) => { lastFrame = t; tick(t); });

  // ---- live changes from the staff panel ------------------------------------
  // The base menu renders first; /api/state (Cloudflare) is applied when it answers. Without the API
  // (GitHub Pages, offline) the base menu simply stays. Re-checked when the tab becomes visible again.
  let stateV = -1, lastCheck = 0;
  async function loadState() {
    if (!window.HQ || !/^https?:$/.test(location.protocol)) return;
    if (demoBtn && demoBtn.getAttribute("aria-pressed") === "true") return; // demo view stays put
    lastCheck = Date.now();
    try {
      const r = await fetch("/api/state", { cache: "no-cache" }); // root API; on GitHub Pages this 404s and the base menu stays
      if (!r.ok || !(r.headers.get("content-type") || "").includes("json")) return;
      const state = await r.json();
      if ((state.v || 0) === stateV) return;
      stateV = state.v || 0;
      M = window.MENU = window.HQ.applyOverlay(structuredClone(BASE), state);
      const anchor = activeId, y = window.scrollY;
      render();
      if (y > 0 && anchor) {
        const el = document.getElementById(anchor);
        if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - headerH + 1);
      }
    } catch (_) { /* keep the base menu */ }
  }
  // ---- demo switch (?demo in the URL, for showing the staff panel's effect) --------
  // Toggles a fixed sample of staff changes on top of the base menu; the menu data itself is untouched.
  const DEMO_STATE = {
    v: -2,
    unavailable: ["grill/Chicken Shawarma", "grill/Liver Shish Kebab", "breakfast/Menemen", "appetizers/Fries",
      "desserts/Künefe", "drinks/Small Pot", "flavor:Mango", "flavor:Marbella", "flavor:Blue Mist"],
  };
  const demoBtn = $("#demoToggle");
  if (/[?&]demo\b/.test(location.search) && demoBtn) {
    demoBtn.hidden = false;
    demoBtn.addEventListener("click", () => {
      const on = demoBtn.getAttribute("aria-pressed") !== "true";
      demoBtn.setAttribute("aria-pressed", String(on));
      M = window.MENU = on ? window.HQ.applyOverlay(structuredClone(BASE), DEMO_STATE) : structuredClone(BASE);
      stateV = on ? DEMO_STATE.v : -1;
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
    });
  }

  loadState();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && Date.now() - lastCheck > 60000) loadState();
  });
  if (document.fonts) document.fonts.ready.then(() => { measureHeader(); rails.forEach((r) => r.wrap()); });
})();
