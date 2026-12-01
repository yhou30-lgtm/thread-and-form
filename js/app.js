/* Thread & Form: router, views and tools. No frameworks. All text is set with textContent. */
(function () {
  const TF = window.TF;
  TF.items = [].concat(TF.itemsA, TF.itemsB);
  const byId = {};
  TF.items.forEach((i) => (byId[i.id] = i));
  TF.item = (id) => byId[id];
  const outfitById = {};
  TF.outfits.forEach((o) => (outfitById[o.id] = o));

  /* ---------- helpers ---------- */
  const h = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "html") e.innerHTML = v; // internal SVG strings only
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    kids.flat(Infinity).forEach((c) => { if (c == null || c === false) return; e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("tf." + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("tf." + k, JSON.stringify(v)); } catch (e) {} }
  };
  const uniq = (a) => [...new Set(a)];
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const CLOTH = [
    ["Navy", "#1B2433"], ["Charcoal", "#3B3B3B"], ["Black", "#1E1E1E"], ["Grey", "#8A8D91"], ["White", "#EDE9E0"], ["Cream", "#E9E3D3"], ["Tan", "#CDBFA9"], ["Camel", "#B98B5E"],
    ["Brown", "#5B4636"], ["Olive", "#6B7A5A"], ["Forest", "#2F4A3A"], ["Burgundy", "#6E2B2F"], ["Rust", "#8E4B2F"], ["Denim", "#3F5F85"], ["Light blue", "#9DB7D5"]
  ];
  const ACCENTS = ["#6B7A5A", "#2F4A3A", "#6E2B2F", "#8E4B2F"];
  const colorName = (hex) => {
    const rgb = (x) => { const n = parseInt(String(x).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
    const t = rgb(hex); let best = CLOTH[0], d = Infinity;
    CLOTH.forEach((c) => { const r = rgb(c[1]), e = (r[0] - t[0]) ** 2 + (r[1] - t[1]) ** 2 + (r[2] - t[2]) ** 2; if (e < d) { d = e; best = c; } });
    return best[0];
  };

  const FORMAL = {
    "baseball-cap": 0, beanie: 0, fedora: 2.5, "bucket-hat": 0, "flat-cap": 1.5, "t-shirt": 0, "polo-shirt": 1.5, "oxford-shirt": 2.5, "dress-shirt": 4, "casual-shirt": 1, sweater: 2, cardigan: 2,
    turtleneck: 2.5, hoodie: 0, sweatshirt: 0.5, blazer: 3, "suit-jacket": 4, overcoat: 3.5, "trench-coat": 3, "bomber-jacket": 1, "denim-jacket": 0.5, "leather-jacket": 1, "puffer-jacket": 0.5,
    "dress-trousers": 4, chinos: 2, jeans: 1, "wool-trousers": 3, "pleated-trousers": 3, "linen-pants": 1.5, "cargo-pants": 0.5, shorts: 0.5, "oxford-shoes": 4, "derby-shoes": 3, loafers: 2.5,
    "monk-strap-shoes": 3.5, "chelsea-boots": 2.5, "chukka-boots": 2, sneakers: 1, "running-shoes": 0, "leather-boots": 1.5, sandals: 0.5
  };

  /* ---------- color maths ---------- */
  function hexToHsl(hex) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let hh = 0, s = 0; const l = (mx + mn) / 2;
    if (mx !== mn) {
      const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60;
    }
    return [hh, s, l];
  }
  function hslToHex(hh, s, l) {
    hh = ((hh % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((hh / 60) % 2) - 1)), m = l - c / 2; let r = 0, g = 0, b = 0;
    if (hh < 60) [r, g, b] = [c, x, 0]; else if (hh < 120) [r, g, b] = [x, c, 0]; else if (hh < 180) [r, g, b] = [0, c, x];
    else if (hh < 240) [r, g, b] = [0, x, c]; else if (hh < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
    const t = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
    return "#" + t(r) + t(g) + t(b);
  }

  /* ---------- components ---------- */
  const art = (id, c, cls) => h("span", { class: "artwrap", html: TF.art(id, c || (byId[id] && byId[id].col), cls) });
  const tile = (inner, cls) => h("div", { class: "tile " + (cls || "") }, inner);
  const figure = (pieces, label) => h("span", { class: "figwrap", html: TF.figure(pieces, { label: label }) });
  const link = (href, ...k) => h("a", { href }, ...k);
  const tags = (arr) => h("div", { class: "tags" }, arr.map((t) => h("span", { class: "tag" }, t)));
  const sw = (hex) => h("span", { class: "sw", style: "background:" + hex, title: hex });
  const list = (arr, cls) => h("ul", { class: cls || "" }, arr.map((x) => h("li", null, x)));
  const noItem = (what) => h("div", { class: "wrap view section" }, h("h1", null, "Not found"), h("p", { class: "lede" }, "We could not find that " + what + "."), link("#/", "Back to the start"));

  function itemCard(it, color) {
    return h("a", { class: "card rv", href: "#/item/" + it.id },
      tile(art(it.id, color || it.col)),
      h("div", { class: "body" }, h("span", { class: "mono" }, it.g), h("h3", null, it.n), h("p", null, it.st.slice(0, 2).join(", ") + " · " + it.o.slice(0, 2).join(", "))));
  }
  function outfitCard(o) {
    return h("a", { class: "card rv", href: "#/outfit/" + o.id },
      tile(figure(o.pieces, o.n), "fig"),
      h("div", { class: "body" }, h("span", { class: "mono" }, "No. " + String(TF.outfits.indexOf(o) + 1).padStart(2, "0") + " · " + o.style), h("h3", null, o.n), h("p", null, o.occ.join(", ") + " · " + o.season.join(", "))));
  }
  function secHead(title, more) {
    return h("div", { class: "sec-head" }, h("h2", null, title), more ? h("a", { class: "more", href: more[1] }, more[0]) : null);
  }
  function pageHead(eyebrow, title, lede) {
    return h("div", { class: "head" }, h("span", { class: "eyebrow" }, eyebrow), h("h1", null, title), lede ? h("p", { class: "lede" }, lede) : null);
  }
  function chipGroup(options, current, onPick, label) {
    return h("div", { class: "chips", role: "group", "aria-label": label || "Filter" },
      options.map((o) => { const v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o;
        return h("button", { class: "chip" + (v === current ? " on" : ""), "aria-pressed": v === current ? "true" : "false", onclick: () => onPick(v) }, t); }));
  }
  function select(opts, cur, onChange, label) {
    const s = h("select", { "aria-label": label, onchange: (e) => onChange(e.target.value) }, opts.map((o) => h("option", { value: o[0], selected: o[0] === cur ? true : null }, o[1])));
    return s;
  }
  function swatchRow(current, onPick) {
    return h("div", { class: "swatches", role: "group", "aria-label": "Color" },
      CLOTH.map((c) => h("button", { class: "swbtn" + (c[1].toLowerCase() === String(current).toLowerCase() ? " on" : ""), style: "background:" + c[1], title: c[0], "aria-label": c[0], onclick: () => onPick(c[1]) })));
  }
  const outfitsWith = (id) => TF.outfits.filter((o) => Object.values(o.pieces).flat().some((p) => p && p.id === id));

  /* ---------- reasoning and "build around a piece" ---------- */
  const rgbOf = (x) => { const n = parseInt(String(x).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  function palOf(hex) {
    const t = rgbOf(hex); let best = TF.palette[0], d = Infinity;
    TF.palette.forEach((p) => { const r = rgbOf(p.hex), e = (r[0] - t[0]) ** 2 + (r[1] - t[1]) ** 2 + (r[2] - t[2]) ** 2; if (e < d) { d = e; best = p; } });
    return best;
  }
  const hexByName = (name) => { const m = TF.palette.find((x) => x.n.toLowerCase() === name.toLowerCase()); return m ? m.hex : null; };
  const WARM = ["cream", "stone", "camel", "brown", "rust", "olive"];
  function reasonFor(pa, pb) {
    const la = hexToHsl(pa.hex)[2], lb = hexToHsl(pb.hex)[2];
    const first = Math.abs(la - lb) >= 0.35 ? "strong light-dark contrast keeps it crisp" : "close in tone, so the look stays soft";
    let second;
    if (pa.neutral && pb.neutral) second = "both are neutrals, so nothing competes";
    else if (WARM.includes(pa.id) !== WARM.includes(pb.id)) second = "the warm and cool mix adds balance";
    else second = "they share a temperature, so they sit together calmly";
    return cap(first) + ", and " + second + ".";
  }
  function buildAround(baseId, hex, mode) {
    const base = byId[baseId], pal = palOf(hex), baseL = hexToHsl(hex)[2];
    const partners = pal.pair.map(hexByName).filter(Boolean).filter((x) => x.toLowerCase() !== pal.hex.toLowerCase());
    const bf = FORMAL[baseId] != null ? FORMAL[baseId] : 2;
    const tf = Math.max(0, Math.min(4, bf + (mode === "smart" ? 1 : -1)));
    const sel = { acc: [] }, lines = [], used = new Set();
    if (["head", "top", "outer", "bottom", "shoes"].includes(base.slot)) sel[base.slot] = { id: baseId, c: hex }; else sel.acc.push({ id: baseId, c: hex });
    const pick = (target) => {
      const pool = partners.filter((x) => !used.has(x)), from = pool.length ? pool : partners;
      const best = from.slice().sort((a, b) => Math.abs(hexToHsl(a)[2] - target) - Math.abs(hexToHsl(b)[2] - target))[0];
      used.add(best); return best;
    };
    const dark = baseL < 0.35, shoeHex = /^Black/i.test(pal.shoes) ? "#1E1E1E" : "#5B4636";
    const targets = { top: dark ? 0.85 : 0.3, bottom: dark ? 0.55 : 0.25, outer: dark ? 0.55 : 0.25 };
    const wanted = ["top", "bottom", "outer", "shoes"].filter((s) => s !== base.slot && (s !== "outer" || mode === "smart"));
    wanted.forEach((slot) => {
      const cands = TF.items.filter((i) => i.slot === slot && FORMAL[i.id] != null);
      const scored = cands.map((i) => ({ i, s: Math.abs(FORMAL[i.id] - tf) + (i.s.some((x) => base.s.includes(x)) ? 0 : 1) - 0.25 * i.st.filter((x) => base.st.includes(x)).length })).sort((a, b) => a.s - b.s);
      const it = scored[0].i; let c = slot === "shoes" ? shoeHex : pick(targets[slot]);
      if (it.id === "jeans" && !["#1B2433", "#3F5F85", "#1E1E1E", "#3B3B3B"].includes(c)) c = "#3F5F85";
      sel[slot] = { id: it.id, c };
      const optional = slot === "outer" && base.slot === "top"; // a jacket would hide the piece, so it is only suggested
      if (optional) delete sel.outer;
      lines.push({ slot, optional, item: it, c, why: slot === "shoes" ? "Suggested shoes for " + pal.n.toLowerCase() + ": " + pal.shoes.toLowerCase().replace(/\.$/, "") + "." : reasonFor(pal, palOf(c)) });
    });
    const shoeC = sel.shoes ? sel.shoes.c : shoeHex;
    if (sel.bottom && sel.bottom.id !== "shorts" && tf >= 1.5) sel.acc.push({ id: "belts", c: shoeC });
    if (tf >= 1.5) sel.acc.push({ id: "watches", c: shoeC });
    if (tf >= 3.5 && sel.top && ["dress-shirt", "oxford-shirt"].includes(sel.top.id)) sel.acc.push({ id: "ties", c: pick(0.3) });
    return { sel, lines, pal, tf };
  }
  const SLOT_LABEL = { head: "Headwear", top: "Top", outer: "Outerwear", bottom: "Trousers", shoes: "Shoes" };
  function aroundPanel(baseId, hex) {
    const box = h("div"); let mode = store.get("aroundMode", "smart");
    function draw() {
      const r = buildAround(baseId, hex, mode), say = (TF.colorNotes[r.pal.id] || {}).say || "";
      box.replaceChildren(h("div", { class: "around" },
        tile(figure(r.sel, "Outfit built around your piece"), "fig"),
        h("div", null,
          chipGroup([["smart", "Smarter"], ["easy", "More relaxed"]], mode, (v) => { mode = v; store.set("aroundMode", v); draw(); }, "Style of outfit"),
          h("p", { class: "muted", style: "margin:14px 0 6px" }, byId[baseId].n + " in " + r.pal.n.toLowerCase() + ". " + say),
          h("ul", { class: "piece-list" },
            h("li", null, tile(art(baseId, hex)), h("div", null, h("span", { class: "mono" }, "Your piece"), h("div", null, link("#/item/" + baseId, byId[baseId].n), " in " + r.pal.n.toLowerCase()))),
            r.lines.map((l) => h("li", null, tile(art(l.item.id, l.c)), h("div", null, h("span", { class: "mono" }, l.optional ? "Optional layer on top" : SLOT_LABEL[l.slot]), h("div", null, link("#/item/" + l.item.id, l.item.n), " in " + colorName(l.c).toLowerCase()), h("p", { class: "why" }, l.why))))),
          h("div", { class: "btns", style: "margin-top:20px" }, h("button", { class: "btn ghost", onclick: () => { store.set("builder", JSON.parse(JSON.stringify(r.sel))); location.hash = "#/builder"; } }, "Open in the builder")))));
    }
    draw(); return box;
  }
  const stripe = (colors, cls) => h("div", { class: "stripe " + (cls || "") }, colors.map((c) => h("span", { style: "background:" + c.hex, title: c.n })));
  function paletteCard(c) {
    return h("a", { class: "card rv", href: "#/palette/" + c.id }, tile(figure(c.pieces, c.n), "fig"), stripe(c.colors),
      h("div", { class: "body" }, h("span", { class: "mono" }, "Palette"), h("h3", null, c.n), h("p", null, c.impression)));
  }

  /* ---------- views ---------- */
  const V = {};

  V.home = () => {
    const hero = ["navy-suit", "old-money", "streetwear"].map((i) => outfitById[i]);
    return h("div", { class: "view" },
      h("div", { class: "wrap hero" },
        h("div", null,
          h("span", { class: "eyebrow" }, "A men's style guide"),
          h("h1", null, "Know what to wear, and ", h("em", null, "why it works.")),
          h("p", { class: "lede" }, "Most style advice tells you what to wear. This site tells you why it works, so you can decide for yourself. Learn how clothes should fit, how colors combine, and which few pieces to buy first. Then get a plan built around your life, your frame and your budget."),
          h("div", { class: "btns" }, h("a", { class: "btn", href: "#/profile" }, "Make my style plan"), h("a", { class: "btn ghost", href: "#/encyclopedia" }, "Browse the encyclopedia"))),
        h("div", { class: "hero-art" }, hero.map((o) => h("a", { href: "#/outfit/" + o.id, "aria-label": o.n }, tile(figure(o.pieces, o.n), "fig"))))),
      h("div", { class: "wrap" }, h("div", { class: "ribbon rv" }, h("span", { class: "mono" }, "The working palette"), h("div", { class: "ribbon-sw" }, ["navy", "charcoal", "stone", "camel", "olive", "burgundy", "rust", "cream"].map((id) => { const c = TF.palette.find((x) => x.id === id); return h("a", { href: "#/color", style: "background:" + c.hex + ";color:" + (hexToHsl(c.hex)[2] > 0.6 ? "#1F1F1F" : "#fff"), title: c.n, "aria-label": c.n }, h("span", null, c.n)); })))),
      h("div", { class: "wrap" },
        h("div", { class: "pillars rv" },
          h("a", { class: "pillar", href: "#/styles" }, h("span", { class: "num" }, "01"), h("h3", null, "Styles"), h("p", null, "Dress codes explained plainly: what each one asks for, which pieces carry it, and where people go wrong."), h("span", { class: "more" }, "Browse styles")),
          h("a", { class: "pillar", href: "#/encyclopedia" }, h("span", { class: "num" }, "02"), h("h3", null, "Encyclopedia"), h("p", null, "Fifty garments, each with an honest verdict: what it is, how it should fit, and whether you need it."), h("span", { class: "more" }, "Search the encyclopedia")),
          h("a", { class: "pillar", href: "#/builder" }, h("span", { class: "num" }, "03"), h("h3", null, "Tools"), h("p", null, "Build an outfit, check a color, or answer six questions and get a plan that fits your life."), h("span", { class: "more" }, "Try the builder")))),
      h("section", { class: "section" }, h("div", { class: "wrap" },
        secHead("From the lookbook", ["All outfits", "#/lookbook"]),
        h("div", { class: "grid g4" }, ["interview-grey", "smart-everyday", "autumn-layers", "winter-overcoat"].map((i) => outfitCard(outfitById[i]))))),
      h("section", { class: "section" }, h("div", { class: "wrap" },
        secHead("Palettes you can wear", ["All palettes", "#/color"]),
        h("div", { class: "grid g4" }, TF.combos.slice(0, 4).map(paletteCard)))),
      h("section", { class: "section" }, h("div", { class: "wrap two" },
        h("div", null, h("span", { class: "eyebrow" }, "Principles"), h("h2", null, "Three ideas that do most of the work"),
          h("p", { class: "lede", style: "margin-top:18px" }, "Almost every good outfit follows them. The rest of the site shows how.")),
        h("div", { class: "dl" },
          h("div", { class: "k" }, "Fit first"), h("div", null, "A plain, well-fitted piece beats an expensive one that does not fit. Shoulders, sleeve length and trouser hem matter most."),
          h("div", { class: "k" }, "Few colors"), h("div", null, "Build on navy, grey, white, stone and brown, then add one accent. Neutrals mean everything you own goes together."),
          h("div", { class: "k" }, "Match formality"), h("div", null, "Pieces in one outfit should sit at a similar level of dressiness. A blazer can dress up jeans, but not sports shoes.")))),
      h("section", { class: "section" }, h("div", { class: "wrap" },
        secHead("Start with a guide", ["All guides", "#/guides"]),
        h("div", { class: "rows" }, TF.guides.slice(0, 4).map((g) => h("a", { class: "row rv", href: "#/guide/" + g.id }, h("span", { class: "mono" }, g.mins + " min read"), h("div", null, h("h3", null, g.n), h("p", null, g.line)), h("span", { class: "more" }, "Read")))))));
  };

  V.styles = () => {
    const groups = uniq(TF.styles.map((s) => s.group));
    return h("div", { class: "view wrap" },
      pageHead("Style categories", "Dressing for the occasion", "Each page covers what the dress code expects, the pieces that carry it, the tips worth knowing and the mistakes to avoid. Outfits you can open and adapt are at the bottom."),
      groups.map((g) => h("section", { class: "section" },
        secHead(g),
        h("div", { class: "grid g4" }, TF.styles.filter((s) => s.group === g).map((s) => {
          const o = outfitById[s.outfits[0]];
          return h("a", { class: "card rv", href: "#/style/" + s.id }, tile(figure(o.pieces, s.n), "fig"), h("div", { class: "body" }, h("span", { class: "mono" }, g), h("h3", null, s.n), h("p", null, s.line)));
        })))));
  };

  V.style = (id) => {
    const s = TF.styles.find((x) => x.id === id); if (!s) return noItem("style");
    const idx = TF.styles.indexOf(s), next = TF.styles[(idx + 1) % TF.styles.length];
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/styles", "Styles"), " / ", s.group),
      pageHead(s.group, s.n, s.line), take(TF.takes.styles[s.id], "The short version"),
      h("section", { class: "section two" },
        h("div", null, h("h2", null, "What it means"), h("p", { class: "lede", style: "margin-top:16px" }, s.intro)),
        h("div", null, h("h4", { style: "margin-bottom:10px" }, "Suitable occasions"), list(s.occ, "checks"))),
      h("section", { class: "section" }, secHead("Key pieces"), h("div", { class: "grid g6" }, s.pieces.map((p) => itemCard(byId[p])))),
      h("section", { class: "section two" },
        h("div", null, h("h2", null, "Styling tips"), h("div", { style: "margin-top:18px" }, list(s.tips, "checks"))),
        h("div", null, h("h2", null, "What to avoid"), h("div", { style: "margin-top:18px" }, list(s.avoid, "checks bad")))),
      h("section", { class: "section" }, secHead("Outfit examples", ["Open the lookbook", "#/lookbook"]), h("div", { class: "grid g4" }, s.outfits.map((o) => outfitCard(outfitById[o])))),
      h("div", { class: "pager" }, h("span"), h("a", { href: "#/style/" + next.id, style: "text-align:right" }, h("span", { class: "mono" }, "Next style"), h("b", null, next.n))));
  }

  V.encyclopedia = (_, q) => {
    const groups = ["All", "Headwear", "Tops", "Outerwear", "Bottoms", "Footwear", "Accessories"];
    const saved = store.get("enc", {});
    const st = { q: q.q || "", g: q.g || "All", o: saved.o || "", s: saved.s || "", y: saved.y || "" };
    const occs = uniq(TF.items.flatMap((i) => i.o)).sort(), seasons = ["Spring", "Summer", "Autumn", "Winter"], styles = uniq(TF.items.flatMap((i) => i.st)).sort();
    const results = h("div"); const count = h("p", { class: "count", "aria-live": "polite" });
    const controls = h("div");
    function draw() {
      store.set("enc", { o: st.o, s: st.s, y: st.y });
      const needle = st.q.trim().toLowerCase();
      const res = TF.items.filter((i) => (st.g === "All" || i.g === st.g) && (!st.o || i.o.includes(st.o)) && (!st.s || i.s.includes(st.s)) && (!st.y || i.st.includes(st.y)) &&
        (!needle || [i.n, i.g, i.what, i.hist, i.when, i.match, i.st.join(" "), i.o.join(" "), i.vars.join(" ")].join(" ").toLowerCase().includes(needle)));
      count.textContent = res.length + (res.length === 1 ? " item" : " items");
      results.replaceChildren(res.length ? h("div", { class: "grid g4" }, res.map((i) => itemCard(i))) : h("p", { class: "empty" }, "Nothing matches. Try fewer filters or a simpler word."));
      observe(results);
      controls.replaceChildren(
        h("div", { class: "controls" },
          h("div", { class: "search" }, h("input", { type: "search", placeholder: "Search items, e.g. brogue, linen, interview", value: st.q, "aria-label": "Search the encyclopedia", oninput: (e) => { st.q = e.target.value; drawResultsOnly(); } })),
          select([["", "Any occasion"]].concat(occs.map((x) => [x, x])), st.o, (v) => { st.o = v; draw(); }, "Occasion"),
          select([["", "Any season"]].concat(seasons.map((x) => [x, x])), st.s, (v) => { st.s = v; draw(); }, "Season"),
          select([["", "Any style"]].concat(styles.map((x) => [x, x])), st.y, (v) => { st.y = v; draw(); }, "Style")),
        chipGroup(groups, st.g, (v) => { st.g = v; draw(); }, "Category"));
      if (needle) { const inp = controls.querySelector("input"); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }
    function drawResultsOnly() { // keep focus in the search box while typing
      const needle = st.q.trim().toLowerCase();
      const res = TF.items.filter((i) => (st.g === "All" || i.g === st.g) && (!st.o || i.o.includes(st.o)) && (!st.s || i.s.includes(st.s)) && (!st.y || i.st.includes(st.y)) &&
        (!needle || [i.n, i.g, i.what, i.hist, i.when, i.match, i.st.join(" "), i.o.join(" "), i.vars.join(" ")].join(" ").toLowerCase().includes(needle)));
      count.textContent = res.length + (res.length === 1 ? " item" : " items");
      results.replaceChildren(res.length ? h("div", { class: "grid g4" }, res.map((i) => itemCard(i))) : h("p", { class: "empty" }, "Nothing matches. Try fewer filters or a simpler word."));
      observe(results);
    }
    const view = h("div", { class: "view wrap" }, pageHead("The clothing encyclopedia", "Fifty garments, head to toe", "Search by name or by need, then filter by category, occasion, season and style. Every entry ends with a verdict."), controls, count, results);
    draw(); return view;
  };

  V.item = (id) => {
    const it = byId[id]; if (!it) return noItem("item");
    const same = TF.items.filter((x) => x.g === it.g && x.id !== it.id);
    const i = TF.items.indexOf(it), nxt = TF.items[(i + 1) % TF.items.length], prv = TF.items[(i - 1 + TF.items.length) % TF.items.length];
    const holder = h("div"); let cur = it.col;
    const draw = () => holder.replaceChildren(tile(art(it.id, cur, "art"), "big"));
    draw();
    const around = h("div"); const paintAround = () => around.replaceChildren(aroundPanel(it.id, cur));
    const rowSw = h("div", { class: "swatches", style: "margin-top:16px" });
    const sws = [it.col, "#1B2433", "#3B3B3B", "#CDBFA9", "#5B4636", "#6B7A5A", "#EDE9E0", "#6E2B2F"];
    const paintSw = () => rowSw.replaceChildren(...uniq(sws).map((c) => h("button", { class: "swbtn" + (c === cur ? " on" : ""), style: "background:" + c, "aria-label": "Show in " + colorName(c), onclick: () => { cur = c; draw(); paintSw(); paintAround(); } })));
    paintSw(); paintAround();
    const f = (title, body) => h("div", { class: "fact" }, h("h4", null, title), body);
    const ex = outfitsWith(it.id);
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/encyclopedia", "Encyclopedia"), " / ", it.g),
      h("div", { class: "item-top" },
        h("div", null, holder, rowSw),
        h("div", null, h("span", { class: "eyebrow" }, it.g), h("h1", { style: "margin-bottom:20px" }, it.n), h("p", { class: "lede" }, it.what), take(TF.takes.items[it.id]),
          tags([].concat(it.o, it.s, it.st)))),
      h("section", { class: "section" }, h("div", { class: "facts" },
        f("History and background", h("p", null, it.hist)),
        f("Variations and styles", list(it.vars)),
        f("When and where to wear it", h("p", null, it.when)),
        f("How to match it", h("p", null, it.match)),
        f("Recommended colors and fabrics", h("p", null, it.colors)),
        f("Fit and sizing", h("p", null, it.fit)),
        f("Common mistakes", list(it.mist)))),
      h("section", { class: "section" }, secHead("Build an outfit around this piece"), h("p", { class: "lede", style: "margin:-8px 0 28px" }, "Pick a color above. The suggestions below follow the color matching rules, and each one says why."), around),
      h("section", { class: "section" }, secHead("Example outfits"),
        ex.length ? h("div", { class: "grid g4" }, ex.slice(0, 4).map(outfitCard)) : h("p", { class: "muted" }, "No full outfit features this piece yet. Try it in the builder."),
        h("div", { class: "btns", style: "margin-top:24px" }, h("a", { class: "btn ghost", href: "#/builder" }, "Try it in the builder"))),
      h("section", { class: "section" }, secHead("More in " + it.g.toLowerCase()), h("div", { class: "grid g6" }, same.slice(0, 6).map((x) => itemCard(x)))),
      h("div", { class: "pager" }, h("a", { href: "#/item/" + prv.id }, h("span", { class: "mono" }, "Previous"), h("b", null, prv.n)), h("a", { href: "#/item/" + nxt.id, style: "text-align:right" }, h("span", { class: "mono" }, "Next"), h("b", null, nxt.n))));
  };

  V.lookbook = () => {
    const cats = ["All", "Business & Formal", "Casual & Everyday", "Seasonal"], seasons = ["Any season", "Spring", "Summer", "Autumn", "Winter"];
    const st = { c: "All", s: "Any season" };
    const grid = h("div"), controls = h("div"), count = h("p", { class: "count" });
    function draw() {
      const res = TF.outfits.filter((o) => (st.c === "All" || o.cat === st.c) && (st.s === "Any season" || o.season.includes(st.s)));
      count.textContent = res.length + " outfits";
      grid.replaceChildren(h("div", { class: "grid g4" }, res.map(outfitCard))); observe(grid);
      controls.replaceChildren(h("div", { class: "controls" }, chipGroup(cats, st.c, (v) => { st.c = v; draw(); }, "Category"), select(seasons.map((x) => [x, x]), st.s, (v) => { st.s = v; draw(); }, "Season")));
    }
    draw();
    return h("div", { class: "view wrap" }, pageHead("Outfit inspiration", "The lookbook", "Complete outfits, each with its reasoning. Open one and read why the pieces work together before you copy it."), controls, count, grid);
  };

  V.outfit = (id) => {
    const o = outfitById[id]; if (!o) return noItem("outfit");
    const pcs = [["Headwear", o.pieces.head], ["Top", o.pieces.top], ["Outerwear", o.pieces.outer], ["Trousers", o.pieces.bottom], ["Shoes", o.pieces.shoes]].concat((o.pieces.acc || []).map((a) => ["Accessory", a])).filter((x) => x[1]);
    const idx = TF.outfits.indexOf(o), nxt = TF.outfits[(idx + 1) % TF.outfits.length];
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/lookbook", "Lookbook"), " / ", o.cat),
      h("div", { class: "outfit-top" },
        tile(figure(o.pieces, o.n), "fig"),
        h("div", null, h("span", { class: "eyebrow" }, o.style), h("h1", null, o.n),
          h("div", { class: "meta" },
            h("div", null, h("span", { class: "mono" }, "Occasion"), h("b", null, o.occ.join(", "))), h("div", null, h("span", { class: "mono" }, "Season"), h("b", null, o.season.join(", "))),
            h("div", null, h("span", { class: "mono" }, "Palette"), h("b", null, o.palette)), h("div", null, h("span", { class: "mono" }, "Style"), h("b", null, o.st.join(", ")))),
          take(TF.takes.outfits[o.id]), h("h3", { style: "margin:34px 0 8px" }, "Why the pieces work together"), h("p", { class: "lede" }, o.why),
          h("h3", { style: "margin:34px 0 8px" }, "The pieces"),
          h("ul", { class: "piece-list" }, pcs.map(([lab, p]) => h("li", null, tile(art(p.id, p.c)), h("div", null, h("span", { class: "mono" }, lab), h("div", null, link("#/item/" + p.id, byId[p.id].n), " in ", colorName(p.c).toLowerCase()))))),
          h("h3", { style: "margin:34px 0 8px" }, "Alternative combinations"), list(o.alts, "checks"),
          h("div", { class: "btns", style: "margin-top:28px" }, h("button", { class: "btn", onclick: () => { store.set("builder", JSON.parse(JSON.stringify(o.pieces))); location.hash = "#/builder"; } }, "Open in the builder"), h("a", { class: "btn ghost", href: "#/outfit/" + nxt.id }, "Next outfit")))));
  };

  V.guides = () => h("div", { class: "view wrap" },
    pageHead("Style rules and fashion knowledge", "Guides", "Short, specific and opinionated. Read the first paragraph and you will know whether it helps."),
    h("div", { class: "rows", style: "padding-bottom:70px" }, TF.guides.map((g) => h("a", { class: "row rv", href: "#/guide/" + g.id }, h("span", { class: "mono" }, g.mins + " min read"), h("div", null, h("h3", null, g.n), h("p", null, g.line)), h("span", { class: "more" }, "Read")))));

  V.guide = (id) => {
    const g = TF.guides.find((x) => x.id === id); if (!g) return noItem("guide");
    const i = TF.guides.indexOf(g), nxt = TF.guides[(i + 1) % TF.guides.length], prv = TF.guides[(i - 1 + TF.guides.length) % TF.guides.length];
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/guides", "Guides")),
      h("div", { class: "article" }, h("span", { class: "eyebrow" }, g.mins + " min read"), h("h1", { style: "font-size:clamp(38px,5vw,60px);margin-bottom:16px" }, g.n), h("p", { class: "lede" }, g.line), TF.takes.guides[g.id] ? h("blockquote", { class: "pull" }, TF.takes.guides[g.id]) : null,
        g.sections.map((s) => [h("h2", null, s.h), s.p ? h("p", null, s.p) : null, s.list ? list(s.list) : null]),
        h("div", { class: "pager" }, h("a", { href: "#/guide/" + prv.id }, h("span", { class: "mono" }, "Previous"), h("b", null, prv.n)), h("a", { href: "#/guide/" + nxt.id, style: "text-align:right" }, h("span", { class: "mono" }, "Next"), h("b", null, nxt.n)))));
  };

  /* ---------- color guide + matcher + palettes ---------- */
  V.color = () => {
    let cur = store.get("color", "navy"), itemId = store.get("colorItem", "sweater");
    const tool = h("div");
    function draw() {
      const p = TF.palette.find((x) => x.id === cur) || TF.palette[8];
      const note = TF.colorNotes[p.id] || {};
      const [hh, s, l] = hexToHsl(p.hex);
      const comp = hslToHex(hh + 180, Math.min(s, 0.45), Math.max(0.3, Math.min(l, 0.5))), an1 = hslToHex(hh - 30, s, l), an2 = hslToHex(hh + 30, s, l);
      const mono = [Math.max(0.12, l - 0.18), l, Math.min(0.88, l + 0.2), Math.min(0.94, l + 0.38)].map((x) => hslToHex(hh, s, x));
      const groups = [["Tops", "top"], ["Outerwear", "outer"], ["Trousers", "bottom"], ["Shoes", "shoes"]];
      const itemSelect = h("select", { "aria-label": "Garment", onchange: (e) => { itemId = e.target.value; store.set("colorItem", itemId); draw(); } },
        groups.map(([lab, slot]) => h("optgroup", { label: lab }, TF.items.filter((i) => i.slot === slot).map((i) => h("option", { value: i.id, selected: i.id === itemId ? true : null }, i.n)))));
      tool.replaceChildren(h("div", { class: "colortool" },
        h("div", null,
          h("span", { class: "field-label" }, "1. Choose a color"),
          h("div", { class: "pal" }, TF.palette.map((c) => h("button", { class: "palbtn" + (c.id === cur ? " on" : ""), "aria-pressed": c.id === cur ? "true" : "false", onclick: () => { cur = c.id; store.set("color", cur); draw(); } }, h("span", { class: "sw", style: "background:" + c.hex }), c.n))),
          h("div", { class: "dl", style: "margin-top:28px" },
            h("div", { class: "k" }, "What it says"), h("div", null, note.say || ""),
            h("div", { class: "k" }, "When to wear it"), h("div", null, note.when || ""),
            h("div", { class: "k" }, "Accessories"), h("div", null, note.acc || ""),
            h("div", { class: "k" }, "Shoes and belt"), h("div", null, p.shoes),
            h("div", { class: "k" }, "Watch out for"), h("div", null, p.avoid)),
          h("h3", { style: "margin:34px 0 4px" }, p.n + " works with"),
          h("div", { class: "pairrows" }, p.pair.map((n) => { const hx = hexByName(n), pb = TF.palette.find((x) => x.n.toLowerCase() === n.toLowerCase());
            return h("div", { class: "pairrow" }, sw(hx || "#ccc"), h("div", null, h("b", null, n), h("p", { class: "muted" }, pb ? reasonFor(p, pb) : ""))); })),
          h("h3", { style: "margin:34px 0 12px" }, "By the color wheel"),
          h("div", { class: "dl" },
            h("div", { class: "k" }, "Complementary"), h("div", null, h("span", { class: "swatches" }, sw(p.hex), sw(comp)), h("p", { class: "muted", style: "margin:8px 0 0" }, "Opposite on the wheel. Use sparingly, as an accent.")),
            h("div", { class: "k" }, "Analogous"), h("div", null, h("span", { class: "swatches" }, sw(an1), sw(p.hex), sw(an2)), h("p", { class: "muted", style: "margin:8px 0 0" }, "Neighbors on the wheel. Calm and harmonious.")),
            h("div", { class: "k" }, "Monochrome"), h("div", null, h("span", { class: "swatches" }, mono.map(sw)), h("p", { class: "muted", style: "margin:8px 0 0" }, "One hue in several values. Vary the textures.")))),
        h("div", null,
          h("span", { class: "field-label" }, "2. Choose a garment in " + p.n.toLowerCase()), itemSelect,
          h("div", { style: "margin-top:22px" }, aroundPanel(itemId, p.hex)))));
    }
    draw();
    return h("div", { class: "view wrap" },
      pageHead("Color coordination", "How colors work together", "Color in menswear is about restraint. Choose a color and a garment, and the site builds complete outfits around it and explains each choice."),
      h("section", { class: "section" }, secHead("Color matching tool"), tool),
      h("section", { class: "section" }, secHead("Palettes you can wear"), h("p", { class: "lede", style: "margin:-8px 0 30px" }, "Ten tested combinations. Open one to see why it works, what impression it gives, and when to wear it."), h("div", { class: "grid g5" }, TF.combos.map(paletteCard))),
      h("section", { class: "section" }, secHead("The principles"), h("div", { class: "theory" }, TF.colorTheory.map((t) => h("div", { class: "fact rv" }, h("h4", null, t.h), t.p ? h("p", null, t.p) : null, t.list ? list(t.list) : null, t.sw ? h("div", { class: "swatches" }, t.sw.map(sw)) : null)))));
  };

  V.palette = (id) => {
    const c = TF.combos.find((x) => x.id === id); if (!c) return noItem("palette");
    const i = TF.combos.indexOf(c), nxt = TF.combos[(i + 1) % TF.combos.length], prv = TF.combos[(i - 1 + TF.combos.length) % TF.combos.length];
    const pcs = [["Headwear", c.pieces.head], ["Top", c.pieces.top], ["Outerwear", c.pieces.outer], ["Trousers", c.pieces.bottom], ["Shoes", c.pieces.shoes]].concat((c.pieces.acc || []).map((a) => ["Accessory", a])).filter((x) => x[1]);
    const f = (t, body) => h("div", { class: "fact" }, h("h4", null, t), h("p", null, body));
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/color", "Color"), " / Palettes"),
      h("div", { class: "outfit-top" },
        tile(figure(c.pieces, c.n), "fig"),
        h("div", null, h("span", { class: "eyebrow" }, "Color palette"), h("h1", null, c.n), h("p", { class: "lede", style: "margin-top:18px" }, c.impression),
          h("div", { class: "bigstripe" }, c.colors.map((k) => h("div", { style: "background:" + k.hex + ";color:" + (hexToHsl(k.hex)[2] > 0.6 ? "#1F1F1F" : "#fff") }, h("span", null, k.n), h("em", null, k.role)))),
          f("Why it works", c.why), f("When to wear it", c.when), f("Shoes", c.shoes), f("Accessories", c.acc), f("What to avoid", c.avoid),
          h("h3", { style: "margin:34px 0 8px" }, "The pieces"),
          h("ul", { class: "piece-list" }, pcs.map(([lab, p]) => h("li", null, tile(art(p.id, p.c)), h("div", null, h("span", { class: "mono" }, lab), h("div", null, link("#/item/" + p.id, byId[p.id].n), " in " + colorName(p.c).toLowerCase()))))),
          h("div", { class: "btns", style: "margin-top:28px" }, h("button", { class: "btn", onclick: () => { store.set("builder", JSON.parse(JSON.stringify(c.pieces))); location.hash = "#/builder"; } }, "Open in the builder"), h("a", { class: "btn ghost", href: "#/color" }, "Build around a piece")))),
      h("div", { class: "pager" }, h("a", { href: "#/palette/" + prv.id }, h("span", { class: "mono" }, "Previous"), h("b", null, prv.n)), h("a", { href: "#/palette/" + nxt.id, style: "text-align:right" }, h("span", { class: "mono" }, "Next"), h("b", null, nxt.n))));
  };

  /* ---------- fit guide ---------- */
  V.fit = () => {
    const body = (sx) => `<svg viewBox="0 0 100 100"><rect x="30" y="10" width="40" height="80" rx="14" fill="none" stroke="#6E6A61" stroke-dasharray="3 3" stroke-width=".8"/><g transform="translate(${50 - 50 * sx} 0) scale(${sx} 1)" stroke="rgba(0,0,0,.2)" stroke-width=".8">${TF.ART["t-shirt"]("#7C9CC0")}</g></svg>`;
    const brk = (hem, folds) => {
      let f = ""; for (let k = 0; k < folds; k++) f += `<path d="M17 ${hem - 4 - k * 5} Q34 ${hem - 1 - k * 5} 51 ${hem - 4 - k * 5}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.2"/>`;
      return `<svg viewBox="0 70 120 92" preserveAspectRatio="xMidYMid meet"><g transform="translate(14 70)" stroke="rgba(0,0,0,.2)" stroke-width=".8">${TF.ART["oxford-shoes"]("#2A2623")}</g><rect x="17" y="0" width="34" height="${hem}" fill="#1B2433"/>${f}</svg>`;
    };
    const f = TF.fit;
    return h("div", { class: "view wrap" },
      pageHead("Fit and silhouette", "How clothes should fit", "Fit changes how an outfit looks more than price, brand or color. These are the checks a tailor makes."),
      h("section", { class: "section" }, secHead("Four fits"), h("div", { class: "fitrow" }, f.types.map((t, i) => h("div", { class: "fitcard rv" }, h("span", { html: body([0.9, 1.06, 1.22, 1.5][i]) }), h("h4", null, t.n), h("p", { class: "muted", style: "margin:8px 0 0;font-size:14.5px" }, t.d))))),
      h("section", { class: "section" }, secHead("Trouser length and break"),
        h("div", { class: "breaks" }, f.breaks.map((b, i) => h("div", { class: "rv" }, h("span", { html: brk([112, 118, 127][i], [0, 1, 2][i]) }), h("h4", null, b.n), h("p", { class: "muted", style: "margin-top:6px" }, b.d))))),
      h("section", { class: "section" }, h("div", { class: "theory" }, f.sections.map((s) => h("div", { class: "fact rv" }, h("h4", null, s.h), list(s.list))))));
  };

  /* ---------- outfit builder ---------- */
  const SLOTS = [["head", "Headwear"], ["top", "Top"], ["outer", "Outerwear"], ["bottom", "Trousers"], ["shoes", "Shoes"]];
  const DEFAULT_BUILD = { top: { id: "oxford-shirt", c: "#9DB7D5" }, outer: { id: "blazer", c: "#1B2433" }, bottom: { id: "chinos", c: "#CDBFA9" }, shoes: { id: "loafers", c: "#5B4636" }, acc: [{ id: "belts", c: "#5B4636" }, { id: "watches", c: "#5B4636" }] };
  function family(hex) { const n = colorName(hex); if (["Black", "Charcoal", "Navy"].includes(n)) return "dark"; if (["Brown", "Tan", "Camel", "Rust"].includes(n)) return "brown"; return n; }
  function stylistNotes(sel) {
    const notes = []; const picked = ["head", "top", "outer", "bottom", "shoes"].map((k) => sel[k]).filter(Boolean);
    const fl = picked.filter((p) => FORMAL[p.id] != null && p.id !== "baseball-cap");
    if (fl.length >= 2) {
      const mx = fl.reduce((a, b) => (FORMAL[b.id] > FORMAL[a.id] ? b : a)), mn = fl.reduce((a, b) => (FORMAL[b.id] < FORMAL[a.id] ? b : a));
      if (FORMAL[mx.id] - FORMAL[mn.id] >= 3) notes.push(["warn", "Mixed formality: the " + byId[mx.id].n.toLowerCase() + " is much dressier than the " + byId[mn.id].n.toLowerCase() + ". Move one of them closer to the other."]);
    }
    const belt = (sel.acc || []).find((a) => a.id === "belts");
    if (belt && sel.shoes) {
      const a = family(belt.c), b = family(sel.shoes.c);
      if ((a === "dark" && b === "brown") || (a === "brown" && b === "dark")) notes.push(["warn", "The belt and shoes are in different families (" + colorName(belt.c).toLowerCase() + " and " + colorName(sel.shoes.c).toLowerCase() + "). Match them."]);
      else if (a === b) notes.push(["good", "Belt and shoes are in the same color family."]);
    }
    const accent = uniq(picked.concat(sel.acc || []).map((p) => p.c).filter((c) => ACCENTS.includes(c)));
    if (accent.length >= 2) notes.push(["warn", "Two strong accent colors compete. Let one lead and make the other a neutral."]);
    const heavy = picked.some((p) => ["overcoat", "puffer-jacket"].includes(p.id)), light = picked.some((p) => ["shorts", "sandals", "linen-pants"].includes(p.id));
    if (heavy && light) notes.push(["warn", "Season clash: a winter coat with summer pieces."]);
    if (sel.outer && sel.top && sel.outer.c === sel.top.c) notes.push(["warn", "Top and outerwear are the same color. A little contrast shows the layers."]);
    if (!notes.some((n) => n[0] === "warn") && picked.length >= 3) notes.push(["good", "No clashes found. Check that everything fits you well."]);
    if (picked.length < 3) notes.push(["good", "Add a top, trousers and shoes to get stylist notes."]);
    return notes;
  }
  V.builder = () => {
    const sel = store.get("builder", null) || JSON.parse(JSON.stringify(DEFAULT_BUILD)); sel.acc = sel.acc || [];
    const stage = h("div"), notes = h("div"), ctrls = h("div");
    function save() { store.set("builder", sel); }
    function paint() {
      stage.replaceChildren(tile(figure(sel, "Your outfit"), "fig"));
      const n = stylistNotes(sel);
      notes.replaceChildren(h("div", { class: "notes" }, h("h4", null, "Stylist notes"), h("ul", null, n.map((x) => h("li", { class: x[0] }, x[1])))));
      ctrls.replaceChildren(...SLOTS.map(([k, label]) => {
        const items = TF.items.filter((i) => i.slot === k), cur = sel[k];
        return h("div", { class: "slot" }, h("div", { class: "slot-head" }, h("h3", null, label), h("span", { class: "muted" }, cur ? byId[cur.id].n + ", " + colorName(cur.c).toLowerCase() : "None")),
          h("div", { class: "picks" },
            h("button", { class: "pick none" + (!cur ? " on" : ""), onclick: () => { delete sel[k]; save(); paint(); } }, "None"),
            items.map((i) => h("button", { class: "pick" + (cur && cur.id === i.id ? " on" : ""), onclick: () => { sel[k] = { id: i.id, c: cur ? cur.c : i.col }; if (!cur) sel[k].c = i.col; save(); paint(); } }, art(i.id, cur && cur.id === i.id ? cur.c : i.col), i.n))),
          cur ? swatchRow(cur.c, (c) => { sel[k].c = c; save(); paint(); }) : null);
      }), h("div", { class: "slot" }, h("div", { class: "slot-head" }, h("h3", null, "Accessories"), h("span", { class: "muted" }, sel.acc.length + " chosen")),
        h("div", { class: "picks" }, TF.items.filter((i) => i.slot === "acc").map((i) => { const on = sel.acc.find((a) => a.id === i.id);
          return h("button", { class: "pick" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false", onclick: () => { if (on) sel.acc = sel.acc.filter((a) => a.id !== i.id); else sel.acc.push({ id: i.id, c: i.col }); save(); paint(); } }, art(i.id, on ? on.c : i.col), i.n); })),
        sel.acc.map((a) => h("div", { class: "accrow" }, h("span", { class: "mono", style: "min-width:110px" }, byId[a.id].n), swatchRow(a.c, (c) => { a.c = c; save(); paint(); })))));
    }
    paint();
    return h("div", { class: "view wrap" },
      pageHead("Tool", "Outfit builder", "Choose a piece for each slot and a color for it. The stylist notes check formality, belt and shoes, and accent colors. Your outfit is saved in this browser."),
      h("div", { class: "builder" }, h("div", { class: "stage" }, stage, notes, h("div", { class: "btns", style: "margin-top:16px" }, h("button", { class: "btn ghost", onclick: () => { Object.keys(sel).forEach((k) => delete sel[k]); sel.acc = []; save(); paint(); } }, "Clear"), h("button", { class: "btn ghost", onclick: () => { Object.assign(sel, JSON.parse(JSON.stringify(DEFAULT_BUILD))); save(); paint(); } }, "Reset"))), ctrls));
  };

  /* ---------- style finder ---------- */
  V.finder = () => {
    const st = Object.assign({ o: "", s: "", y: "" }, store.get("finder", {}));
    const occs = ["Work", "Interview", "Formal", "Evening", "Casual", "Weekend", "Travel"], seasons = ["Spring", "Summer", "Autumn", "Winter"], styles = ["Classic", "Minimal", "Old money", "Smart casual", "Streetwear", "Rugged"];
    const side = h("aside"), out = h("div");
    function draw() {
      store.set("finder", st);
      const res = TF.outfits.filter((o) => (!st.o || o.occ.includes(st.o)) && (!st.s || o.season.includes(st.s)) && (!st.y || o.st.includes(st.y)));
      side.replaceChildren(
        h("div", { class: "grp" }, h("span", { class: "field-label" }, "Occasion"), chipGroup([["", "Any"]].concat(occs.map((x) => [x, x])), st.o, (v) => { st.o = v; draw(); }, "Occasion")),
        h("div", { class: "grp" }, h("span", { class: "field-label" }, "Season"), chipGroup([["", "Any"]].concat(seasons.map((x) => [x, x])), st.s, (v) => { st.s = v; draw(); }, "Season")),
        h("div", { class: "grp" }, h("span", { class: "field-label" }, "Aesthetic"), chipGroup([["", "Any"]].concat(styles.map((x) => [x, x])), st.y, (v) => { st.y = v; draw(); }, "Aesthetic")),
        h("button", { class: "btn ghost", onclick: () => { st.o = st.s = st.y = ""; draw(); } }, "Clear filters"));
      out.replaceChildren(h("p", { class: "count", "aria-live": "polite" }, res.length + (res.length === 1 ? " outfit" : " outfits")),
        res.length ? h("div", { class: "grid g3" }, res.map(outfitCard)) : h("p", { class: "empty" }, "No outfit matches all three. Relax one filter, for example the season."));
      observe(out);
    }
    draw();
    return h("div", { class: "view wrap" }, pageHead("Tool", "Style finder", "Tell us the occasion, the season and the look you want. We show the outfits that fit."), h("div", { class: "finder" }, side, out));
  };

  /* ---------- checklist ---------- */
  V.checklist = () => {
    const have = store.get("checklist", {}); const total = TF.essentials.reduce((n, g) => n + g.items.length, 0);
    const bar = h("div"), body = h("div", { class: "checklist" });
    function paintBar() { const n = Object.values(have).filter(Boolean).length; bar.replaceChildren(h("div", { class: "progress" }, h("i", { style: "width:" + Math.round((n / total) * 100) + "%" })), h("span", { class: "muted", "aria-live": "polite" }, n + " of " + total + " owned")); }
    TF.essentials.forEach((g) => body.append(h("div", { class: "grp" }, h("h3", { style: "margin-bottom:6px" }, g.g),
      g.items.map(([key, label, itemId]) => h("label", { class: "check" }, h("input", { type: "checkbox", checked: have[key] ? true : null, onchange: (e) => { have[key] = e.target.checked; store.set("checklist", have); paintBar(); } }), h("span", { class: "t" }, label), link("#/item/" + itemId, "Guide"))))));
    paintBar();
    return h("div", { class: "view wrap", style: "padding-bottom:70px" },
      pageHead("Tool", "Wardrobe essentials checklist", "Tick what you own. What is left is your shopping order. Your progress stays in this browser."),
      h("div", { style: "max-width:760px" }, bar, h("div", { style: "height:26px" }), body, h("button", { class: "btn ghost", onclick: () => { Object.keys(have).forEach((k) => delete have[k]); store.set("checklist", have); route(); } }, "Reset checklist")));
  };

  /* ---------- style profile and personal plan ---------- */
  const qById = {}; TF.questions.forEach((q) => (qById[q.id] = q));
  const optLabel = (qid, v) => { const o = qById[qid].opts.find((x) => x[0] === v); return o ? o[1] : v; };
  const TIER_COST = { 1: "Low cost", 2: "Mid cost", 3: "Higher cost" };
  const take = (text, label) => text ? h("div", { class: "take" }, h("span", { class: "mono" }, label || "The stylist's take"), h("p", null, text)) : null;

  V.profile = (_, q) => {
    const prof = store.get("profile", null);
    if (prof && prof.done && !(q && q.edit)) return planView(prof);
    return quizView(prof || {});
  };

  function quizView(saved) {
    const st = Object.assign({ life: [] }, saved); delete st.done;
    const msg = h("p", { class: "muted", "aria-live": "polite" }), body = h("div");
    const ready = () => ["frame", "height", "torso", "climate", "budget"].every((k) => st[k]) && st.life.length > 0;
    function draw() {
      body.replaceChildren(...TF.questions.map((qq, i) => h("div", { class: "qcard" },
        h("span", { class: "num" }, String(i + 1).padStart(2, "0")), h("h3", null, qq.n), h("p", { class: "muted", style: "margin:2px 0 14px" }, qq.help),
        qq.multi
          ? h("div", { class: "chips", role: "group", "aria-label": qq.n }, qq.opts.map(([v, t]) => h("button", { class: "chip" + (st.life.includes(v) ? " on" : ""), "aria-pressed": st.life.includes(v) ? "true" : "false", onclick: () => { st.life = st.life.includes(v) ? st.life.filter((x) => x !== v) : st.life.concat(v); draw(); } }, t)))
          : chipGroup(qq.opts, st[qq.id], (v) => { st[qq.id] = v; draw(); }, qq.n))));
      msg.textContent = ready() ? "" : "Answer every question to build your plan.";
    }
    draw();
    return h("div", { class: "view wrap" },
      pageHead("Your style profile", "Tell us about your life, and get a plan", "Six questions, about two minutes. Your answers stay in this browser and are never sent anywhere. The plan is built from the same rules as the rest of the site, and every recommendation says why."),
      h("div", { class: "quiz" }, body, h("div", { class: "btns", style: "margin-top:28px" }, h("button", { class: "btn", onclick: () => { if (!ready()) { msg.textContent = "Answer every question to build your plan."; return; } store.set("profile", Object.assign({}, st, { done: true })); if (location.hash === "#/profile") route(); else location.hash = "#/profile"; } }, "Make my plan"), msg)));
  }

  function planView(prof) {
    const have = store.get("checklist", {});
    const lifeList = prof.life;
    const ess = {}; TF.essentials.forEach((g) => g.items.forEach(([k, label, id]) => (ess[k] = { label, id })));

    // fit advice
    const fit = [].concat(TF.fitRules.frame[prof.frame] || [], TF.fitRules.height[prof.height] || [], TF.fitRules.torso[prof.torso] || []);

    // palettes
    const combos = TF.combos.map((c) => { const m = TF.comboMeta[c.id] || { life: [], climate: [] }; return { c, s: m.life.filter((x) => lifeList.includes(x)).length * 2 + (m.climate.includes(prof.climate) ? 2 : 0) }; }).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.c);

    // buy order
    const cap2 = { tight: 10, moderate: 15, flexible: 22 }[prof.budget] || 15;
    const ranked = Object.entries(TF.planItems).filter(([k, m]) => ess[k] && (!m.climate || m.climate.includes(prof.climate)))
      .map(([k, m]) => { const matches = m.life.filter((x) => lifeList.includes(x)); return { k, m, matches, score: m.tier * 10 - matches.length * 6 + (matches.length ? 0 : 8) - (prof.climate === "cold" && ["overcoat", "boots"].includes(k) ? 9 : 0) }; })
      .sort((a, b) => a.score - b.score).slice(0, cap2);
    const owned = ranked.filter((r) => have[r.k]), toBuy = ranked.filter((r) => !have[r.k]);

    // outfits
    const seasons = TF.climateSeasons[prof.climate] || [];
    const scoreOutfit = (o, l) => (l ? (TF.lifeOcc[l] || []).some((x) => o.occ.includes(x)) : lifeList.some((lf) => (TF.lifeOcc[lf] || []).some((x) => o.occ.includes(x)))) ? 2 + (o.season.filter((x) => seasons.includes(x)).length >= Math.min(2, seasons.length) ? 2 : 0) : 0;
    const outfits = TF.outfits.map((o) => ({ o, s: lifeList.reduce((n, l) => n + scoreOutfit(o, l), 0) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 6).map((x) => x.o);
    const goTo = lifeList.map((l) => { const best = TF.outfits.map((o) => ({ o, s: scoreOutfit(o, l) })).sort((a, b) => b.s - a.s)[0]; return best && best.s > 0 ? [l, best.o] : null; }).filter(Boolean);

    // three rules
    const dressy = ["interview", "office", "out", "campus", "weekend", "outdoors"].find((l) => lifeList.includes(l));
    const colorLine = lifeList.some((l) => ["office", "interview"].includes(l)) ? "navy, grey, white and brown" : lifeList.some((l) => ["campus", "weekend", "outdoors"].includes(l)) ? "stone, olive, denim and white" : "navy, black and grey";
    const fabricLine = { cold: "wool, merino and leather", seasons: "wool in winter and cotton or linen in summer", mild: "cotton and fine wool you can layer", hot: "linen and light cotton" }[prof.climate];
    const topFit = (TF.fitRules.frame[prof.frame] || [[""]])[0][0];
    const rules = [
      ["Fit before everything.", topFit + " Get the sleeves and trouser hems right before you buy anything new."],
      ["Stay in your palette.", "Build on " + colorLine + ", in " + fabricLine + ". Add one accent color at a time."],
      ["Dress one step above the room.", "For " + (TF.lifeLabel[dressy] || "your week") + ", start from the outfit linked below, then adjust."]
    ];
    const dressyOutfit = { interview: "interview-grey", office: "business-casual-blazer", out: "date-night", campus: "smart-everyday", weekend: "weekend", outdoors: "airport" }[dressy];

    const toggle = (k, btn) => { have[k] = !have[k]; store.set("checklist", have); route(); };
    const buyRow = (r, i) => h("li", { class: "buyrow" + (have[r.k] ? " done" : "") },
      h("span", { class: "num" }, have[r.k] ? "✓" : String(i + 1).padStart(2, "0")),
      tile(art(ess[r.k].id)),
      h("div", { class: "grow" }, h("div", null, link("#/item/" + ess[r.k].id, ess[r.k].label), h("span", { class: "tag", style: "margin-left:10px" }, TIER_COST[r.m.cost])),
        h("p", { class: "why" }, r.m.why + (r.matches.length ? " Useful for " + r.matches.map((x) => TF.lifeLabel[x]).join(", ") + "." : "")),
        (prof.budget === "tight" && r.m.cost === 3) ? h("p", { class: "why" }, "On a tight budget: look secondhand or wait for a sale.") : null),
      h("button", { class: "chip", onclick: () => toggle(r.k) }, have[r.k] ? "I do not own this" : "I own this"));

    return h("div", { class: "view wrap" },
      pageHead("Your style plan", "Here is how to dress for your life", "Built from your answers with the same rules used across the site. Change an answer and the plan changes with it."),
      h("div", { class: "answers" }, [["frame", prof.frame], ["height", prof.height], ["torso", prof.torso], ["climate", prof.climate], ["budget", prof.budget]].map(([k, v]) => h("span", { class: "tag" }, optLabel(k, v).replace(/:.*$/, ""))), lifeList.map((l) => h("span", { class: "tag" }, optLabel("life", l)))),
      h("div", { class: "btns", style: "margin:18px 0 8px" }, h("a", { class: "btn ghost", href: "#/profile?edit=1" }, "Edit my answers"), h("button", { class: "btn ghost", onclick: () => { store.set("profile", null); location.hash = "#/profile?edit=1"; } }, "Start over")),
      h("section", { class: "section" }, secHead("1. How your clothes should fit"), h("p", { class: "lede", style: "margin:-8px 0 28px" }, "Fit is the one thing money cannot replace. These points come from your frame, height and proportions."),
        h("div", { class: "grid g3" }, fit.map(([t, p]) => h("div", { class: "card rv", style: "padding:22px 22px 24px" }, h("h3", { style: "font-size:25px;margin-bottom:8px" }, t), h("p", null, p)))),
        h("p", { class: "muted", style: "margin-top:20px" }, "More in the ", link("#/fit", "fit guide"), ".")),
      h("section", { class: "section" }, secHead("2. Your palettes"), h("p", { class: "lede", style: "margin:-8px 0 28px" }, "Three combinations that suit " + lifeList.map((l) => TF.lifeLabel[l]).slice(0, 2).join(" and ") + " in your climate. Open one to see why it works."),
        h("div", { class: "grid g3" }, combos.map(paletteCard))),
      h("section", { class: "section" }, secHead("3. What to buy, in order"), h("p", { class: "lede", style: "margin:-8px 0 18px" }, TF.budgetNote[prof.budget]),
        h("ol", { class: "buylist" }, toBuy.map(buyRow)),
        owned.length ? h("details", { class: "owned" }, h("summary", null, "Already own (" + owned.length + ")"), h("ol", { class: "buylist" }, owned.map(buyRow))) : null,
        h("p", { class: "muted", style: "margin-top:18px" }, "Ticks here and in the ", link("#/checklist", "wardrobe checklist"), " are the same list.")),
      h("section", { class: "section" }, secHead("4. Outfits for your week", ["Open the lookbook", "#/lookbook"]),
        goTo.length ? h("div", { class: "dl", style: "margin-bottom:34px" }, goTo.map(([l, o]) => [h("div", { class: "k" }, optLabel("life", l)), h("div", null, link("#/outfit/" + o.id, o.n), h("p", { class: "muted", style: "margin:2px 0 0" }, (TF.takes.outfits[o.id] || "")))])) : null,
        h("div", { class: "grid g3" }, outfits.map(outfitCard))),
      h("section", { class: "section" }, secHead("5. Your three rules"),
        h("div", { class: "rules" }, rules.map(([t, p], i) => h("div", { class: "rule" }, h("span", { class: "num" }, "0" + (i + 1)), h("h3", null, t), h("p", null, p)))),
        h("div", { class: "btns", style: "margin-top:26px" }, dressyOutfit ? h("a", { class: "btn", href: "#/outfit/" + dressyOutfit }, "See the starting outfit") : null, h("a", { class: "btn ghost", href: "#/builder" }, "Try it in the builder"))));
  }

  /* ---------- router ---------- */
  let io;
  function observe(root) {
    const els = (root || document).querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  }
  const NAV = [["#/styles", "Styles", "styles"], ["#/encyclopedia", "Encyclopedia", "encyclopedia"], ["#/color", "Color", "color"], ["#/fit", "Fit", "fit"], ["#/lookbook", "Lookbook", "lookbook"], ["#/guides", "Guides", "guides"], ["#/profile", "My plan", "profile"]];
  const TOOLS = [["#/builder", "Outfit builder", "builder"], ["#/finder", "Style finder", "finder"], ["#/checklist", "Wardrobe checklist", "checklist"]];
  const TITLES = { "": "Thread & Form: a men's style guide", profile: "Your style plan", styles: "Styles", encyclopedia: "Clothing encyclopedia", color: "Color guide", fit: "Fit guide", lookbook: "Lookbook", guides: "Guides", builder: "Outfit builder", finder: "Style finder", checklist: "Wardrobe checklist" };
  const ALIAS = { style: "styles", item: "encyclopedia", outfit: "lookbook", guide: "guides", palette: "color" };

  function buildNav(active) {
    const nav = document.getElementById("nav"); const isTool = TOOLS.some((t) => t[2] === active);
    nav.replaceChildren(...NAV.map(([href, label, key]) => h("a", { href, class: key === (ALIAS[active] || active) ? "on" : null, "aria-current": key === (ALIAS[active] || active) ? "page" : null }, label)),
      h("div", { class: "dd" + (isTool ? " on" : ""), id: "dd" }, h("button", { "aria-haspopup": "true", "aria-expanded": "false", onclick: (e) => { const d = document.getElementById("dd"); const o = d.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); e.stopPropagation(); } }, "Tools"),
        h("div", { class: "dd-menu" }, TOOLS.map(([href, label]) => h("a", { href }, label)))));
  }
  function parse() {
    const raw = location.hash.replace(/^#\/?/, ""); const [path, qs] = raw.split("?"); const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
    const q = {}; if (qs) new URLSearchParams(qs).forEach((v, k) => (q[k] = v)); return { name: parts[0] || "", arg: parts[1], q };
  }
  function route() {
    const { name, arg, q } = parse(); const app = document.getElementById("app");
    const fn = V[name === "" ? "home" : name]; let view;
    try { view = fn ? fn(arg, q) : noItem("page"); } catch (e) { console.error(e); view = noItem("page"); }
    app.replaceChildren(view); observe(app); window.scrollTo(0, 0);
    let t = TITLES[name] || "Thread & Form";
    if (name === "item" && byId[arg]) t = byId[arg].n; if (name === "outfit" && outfitById[arg]) t = outfitById[arg].n; if (name === "palette") { const pc = TF.combos.find((x) => x.id === arg); if (pc) t = pc.n; }
    if (name === "style") { const s = TF.styles.find((x) => x.id === arg); if (s) t = s.n; } if (name === "guide") { const g = TF.guides.find((x) => x.id === arg); if (g) t = g.n; }
    document.title = name === "" ? t : t + " | Thread & Form";
    buildNav(name); document.getElementById("nav").classList.remove("open"); document.getElementById("burger").setAttribute("aria-expanded", "false");
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("click", (e) => { const d = document.getElementById("dd"); if (d && !d.contains(e.target)) { d.classList.remove("open"); const b = d.querySelector("button"); if (b) b.setAttribute("aria-expanded", "false"); } });
  document.getElementById("burger").addEventListener("click", (e) => { const n = document.getElementById("nav"); const o = n.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  route();
})();
