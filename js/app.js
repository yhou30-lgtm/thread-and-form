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
      h("div", { class: "body" }, h("span", { class: "mono" }, o.style), h("h3", null, o.n), h("p", null, o.occ.join(", ") + " · " + o.season.join(", "))));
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

  /* ---------- views ---------- */
  const V = {};

  V.home = () => {
    const hero = ["navy-suit", "old-money", "streetwear"].map((i) => outfitById[i]);
    return h("div", { class: "view" },
      h("div", { class: "wrap hero" },
        h("div", null,
          h("span", { class: "eyebrow" }, "A men's style guide"),
          h("h1", null, "Know what to wear, and ", h("em", null, "why it works.")),
          h("p", { class: "lede" }, "Thread & Form teaches the fundamentals: how clothes are made, how they should fit, how colors combine, and how to build a wardrobe that works for years. It explains the reasoning, so you can make your own decisions."),
          h("div", { class: "btns" }, h("a", { class: "btn", href: "#/encyclopedia" }, "Open the encyclopedia"), h("a", { class: "btn ghost", href: "#/builder" }, "Build an outfit"))),
        h("div", { class: "hero-art" }, hero.map((o) => h("a", { href: "#/outfit/" + o.id, "aria-label": o.n }, tile(figure(o.pieces, o.n), "fig"))))),
      h("div", { class: "wrap" },
        h("div", { class: "pillars rv" },
          h("a", { class: "pillar", href: "#/styles" }, h("span", { class: "num" }, "01"), h("h3", null, "Styles"), h("p", null, "Business, casual and seasonal dress, with the occasions, key pieces and mistakes for each."), h("span", { class: "more" }, "Browse styles")),
          h("a", { class: "pillar", href: "#/encyclopedia" }, h("span", { class: "num" }, "02"), h("h3", null, "Encyclopedia"), h("p", null, "Fifty garments from caps to sandals: what they are, how they fit, and when to wear them."), h("span", { class: "more" }, "Search the encyclopedia")),
          h("a", { class: "pillar", href: "#/builder" }, h("span", { class: "num" }, "03"), h("h3", null, "Tools"), h("p", null, "An outfit builder with stylist notes, a style finder, a color matcher and a wardrobe checklist."), h("span", { class: "more" }, "Try the builder")))),
      h("section", { class: "section" }, h("div", { class: "wrap" },
        secHead("From the lookbook", ["All outfits", "#/lookbook"]),
        h("div", { class: "grid g4" }, ["interview-grey", "smart-everyday", "autumn-layers", "winter-overcoat"].map((i) => outfitCard(outfitById[i]))))),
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
      pageHead("Style categories", "Dressing for the occasion", "Each page explains the dress code, the key pieces, the tips and the common mistakes, with outfits you can open and adapt."),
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
      pageHead(s.group, s.n, s.line),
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
    const view = h("div", { class: "view wrap" }, pageHead("The clothing encyclopedia", "Fifty garments, head to toe", "Search by name or by what you need it for, then filter by category, occasion, season and style."), controls, count, results);
    draw(); return view;
  };

  V.item = (id) => {
    const it = byId[id]; if (!it) return noItem("item");
    const same = TF.items.filter((x) => x.g === it.g && x.id !== it.id);
    const i = TF.items.indexOf(it), nxt = TF.items[(i + 1) % TF.items.length], prv = TF.items[(i - 1 + TF.items.length) % TF.items.length];
    const holder = h("div"); let cur = it.col;
    const draw = () => holder.replaceChildren(tile(art(it.id, cur, "art"), "big"));
    draw();
    const rowSw = h("div", { class: "swatches", style: "margin-top:16px" });
    const sws = [it.col, "#1B2433", "#3B3B3B", "#CDBFA9", "#5B4636", "#6B7A5A", "#EDE9E0", "#6E2B2F"];
    const paintSw = () => rowSw.replaceChildren(...uniq(sws).map((c) => h("button", { class: "swbtn" + (c === cur ? " on" : ""), style: "background:" + c, "aria-label": "Show in " + colorName(c), onclick: () => { cur = c; draw(); paintSw(); } })));
    paintSw();
    const f = (title, body) => h("div", { class: "fact" }, h("h4", null, title), body);
    const ex = outfitsWith(it.id);
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/encyclopedia", "Encyclopedia"), " / ", it.g),
      h("div", { class: "item-top" },
        h("div", null, holder, rowSw),
        h("div", null, h("span", { class: "eyebrow" }, it.g), h("h1", { style: "margin-bottom:20px" }, it.n), h("p", { class: "lede" }, it.what),
          tags([].concat(it.o, it.s, it.st)))),
      h("section", { class: "section" }, h("div", { class: "facts" },
        f("History and background", h("p", null, it.hist)),
        f("Variations and styles", list(it.vars)),
        f("When and where to wear it", h("p", null, it.when)),
        f("How to match it", h("p", null, it.match)),
        f("Recommended colors and fabrics", h("p", null, it.colors)),
        f("Fit and sizing", h("p", null, it.fit)),
        f("Common mistakes", list(it.mist)))),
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
    return h("div", { class: "view wrap" }, pageHead("Outfit inspiration", "The lookbook", "Complete head-to-toe outfits. Open any look to see the pieces, the colors, and the reasoning behind them."), controls, count, grid);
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
          h("h3", { style: "margin:34px 0 8px" }, "Why the pieces work together"), h("p", { class: "lede" }, o.why),
          h("h3", { style: "margin:34px 0 8px" }, "The pieces"),
          h("ul", { class: "piece-list" }, pcs.map(([lab, p]) => h("li", null, tile(art(p.id, p.c)), h("div", null, h("span", { class: "mono" }, lab), h("div", null, link("#/item/" + p.id, byId[p.id].n), " in ", colorName(p.c).toLowerCase()))))),
          h("h3", { style: "margin:34px 0 8px" }, "Alternative combinations"), list(o.alts, "checks"),
          h("div", { class: "btns", style: "margin-top:28px" }, h("button", { class: "btn", onclick: () => { store.set("builder", JSON.parse(JSON.stringify(o.pieces))); location.hash = "#/builder"; } }, "Open in the builder"), h("a", { class: "btn ghost", href: "#/outfit/" + nxt.id }, "Next outfit")))));
  };

  V.guides = () => h("div", { class: "view wrap" },
    pageHead("Style rules and fashion knowledge", "Guides", "Short, specific articles on building a wardrobe, buying well and avoiding the usual mistakes."),
    h("div", { class: "rows", style: "padding-bottom:70px" }, TF.guides.map((g) => h("a", { class: "row rv", href: "#/guide/" + g.id }, h("span", { class: "mono" }, g.mins + " min read"), h("div", null, h("h3", null, g.n), h("p", null, g.line)), h("span", { class: "more" }, "Read")))));

  V.guide = (id) => {
    const g = TF.guides.find((x) => x.id === id); if (!g) return noItem("guide");
    const i = TF.guides.indexOf(g), nxt = TF.guides[(i + 1) % TF.guides.length], prv = TF.guides[(i - 1 + TF.guides.length) % TF.guides.length];
    return h("div", { class: "view wrap" },
      h("div", { class: "crumb" }, link("#/guides", "Guides")),
      h("div", { class: "article" }, h("span", { class: "eyebrow" }, g.mins + " min read"), h("h1", { style: "font-size:clamp(38px,5vw,60px);margin-bottom:16px" }, g.n), h("p", { class: "lede" }, g.line),
        g.sections.map((s) => [h("h2", null, s.h), s.p ? h("p", null, s.p) : null, s.list ? list(s.list) : null]),
        h("div", { class: "pager" }, h("a", { href: "#/guide/" + prv.id }, h("span", { class: "mono" }, "Previous"), h("b", null, prv.n)), h("a", { href: "#/guide/" + nxt.id, style: "text-align:right" }, h("span", { class: "mono" }, "Next"), h("b", null, nxt.n)))));
  };

  /* ---------- color guide + matcher ---------- */
  V.color = () => {
    let cur = store.get("color", "navy");
    const tool = h("div");
    function draw() {
      const p = TF.palette.find((x) => x.id === cur) || TF.palette[8];
      const hex2 = (name) => { const m = TF.palette.find((x) => x.n.toLowerCase() === name.toLowerCase()); return m ? m.hex : null; };
      const [hh, s, l] = hexToHsl(p.hex);
      const comp = hslToHex(hh + 180, Math.min(s, 0.45), Math.max(0.3, Math.min(l, 0.5))), an1 = hslToHex(hh - 30, s, l), an2 = hslToHex(hh + 30, s, l);
      const mono = [Math.max(0.12, l - 0.18), l, Math.min(0.88, l + 0.2), Math.min(0.94, l + 0.38)].map((x) => hslToHex(hh, s, x));
      const bottomHex = hex2(p.pair[0]) || "#CDBFA9", brownShoes = !/^Black/i.test(p.shoes);
      const top = p.id === "white" || p.id === "cream" ? "oxford-shirt" : "sweater";
      const pieces = { top: { id: top, c: p.hex }, bottom: { id: "chinos", c: p.id === "stone" ? "#1B2433" : bottomHex }, shoes: { id: "derby-shoes", c: brownShoes ? "#5B4636" : "#1E1E1E" }, acc: [{ id: "belts", c: brownShoes ? "#5B4636" : "#1E1E1E" }] };
      tool.replaceChildren(h("div", { class: "colortool" },
        h("div", null,
          h("span", { class: "field-label" }, "Choose a clothing color"),
          h("div", { class: "pal" }, TF.palette.map((c) => h("button", { class: "palbtn" + (c.id === cur ? " on" : ""), "aria-pressed": c.id === cur ? "true" : "false", onclick: () => { cur = c.id; store.set("color", cur); draw(); } }, h("span", { class: "sw", style: "background:" + c.hex }), c.n))),
          h("h3", { style: "margin:34px 0 12px" }, p.n + " works with"),
          h("div", { class: "pairs" }, p.pair.map((n) => h("span", { class: "pair" }, sw(hex2(n) || "#ccc"), n))),
          h("div", { class: "dl", style: "margin-top:28px" }, h("div", { class: "k" }, "Shoes and belt"), h("div", null, p.shoes), h("div", { class: "k" }, "Watch out for"), h("div", null, p.avoid)),
          h("h3", { style: "margin:34px 0 12px" }, "By the color wheel"),
          h("div", { class: "dl" },
            h("div", { class: "k" }, "Complementary"), h("div", null, h("span", { class: "swatches" }, sw(p.hex), sw(comp)), h("p", { class: "muted", style: "margin:8px 0 0" }, "Opposite on the wheel. Use sparingly, as an accent.")),
            h("div", { class: "k" }, "Analogous"), h("div", null, h("span", { class: "swatches" }, sw(an1), sw(p.hex), sw(an2)), h("p", { class: "muted", style: "margin:8px 0 0" }, "Neighbors on the wheel. Calm and harmonious.")),
            h("div", { class: "k" }, "Monochrome"), h("div", null, h("span", { class: "swatches" }, mono.map(sw)), h("p", { class: "muted", style: "margin:8px 0 0" }, "One hue in several values. Vary the textures.")))),
        h("div", null, tile(figure(pieces, "Outfit built around " + p.n), "fig"), h("p", { class: "muted", style: "margin-top:12px;font-size:14px" }, "A starting outfit built around " + p.n.toLowerCase() + ". Open the builder to change it."))));
    }
    draw();
    return h("div", { class: "view wrap" },
      pageHead("Color coordination", "How colors work together", "Color in menswear is about restraint. Learn the few rules, then use the matcher to see what goes with each color you own."),
      h("section", { class: "section" }, secHead("Color matching tool"), tool),
      h("section", { class: "section" }, secHead("The principles"), h("div", { class: "theory" }, TF.colorTheory.map((t) => h("div", { class: "fact rv" }, h("h4", null, t.h), t.p ? h("p", null, t.p) : null, t.list ? list(t.list) : null, t.sw ? h("div", { class: "swatches" }, t.sw.map(sw)) : null)))));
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
      pageHead("Fit and silhouette", "How clothes should fit", "Fit changes how an outfit looks more than price, brand or color. These are the checkpoints a tailor uses."),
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

  /* ---------- router ---------- */
  let io;
  function observe(root) {
    const els = (root || document).querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    io = io || new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
  }
  const NAV = [["#/styles", "Styles", "styles"], ["#/encyclopedia", "Encyclopedia", "encyclopedia"], ["#/color", "Color", "color"], ["#/fit", "Fit", "fit"], ["#/lookbook", "Lookbook", "lookbook"], ["#/guides", "Guides", "guides"]];
  const TOOLS = [["#/builder", "Outfit builder", "builder"], ["#/finder", "Style finder", "finder"], ["#/checklist", "Wardrobe checklist", "checklist"]];
  const TITLES = { "": "Thread & Form: a men's style guide", styles: "Styles", encyclopedia: "Clothing encyclopedia", color: "Color guide", fit: "Fit guide", lookbook: "Lookbook", guides: "Guides", builder: "Outfit builder", finder: "Style finder", checklist: "Wardrobe checklist" };
  const ALIAS = { style: "styles", item: "encyclopedia", outfit: "lookbook", guide: "guides" };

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
    if (name === "item" && byId[arg]) t = byId[arg].n; if (name === "outfit" && outfitById[arg]) t = outfitById[arg].n;
    if (name === "style") { const s = TF.styles.find((x) => x.id === arg); if (s) t = s.n; } if (name === "guide") { const g = TF.guides.find((x) => x.id === arg); if (g) t = g.n; }
    document.title = name === "" ? t : t + " | Thread & Form";
    buildNav(name); document.getElementById("nav").classList.remove("open"); document.getElementById("burger").setAttribute("aria-expanded", "false");
  }
  window.addEventListener("hashchange", route);
  document.addEventListener("click", (e) => { const d = document.getElementById("dd"); if (d && !d.contains(e.target)) { d.classList.remove("open"); const b = d.querySelector("button"); if (b) b.setAttribute("aria-expanded", "false"); } });
  document.getElementById("burger").addEventListener("click", (e) => { const n = document.getElementById("nav"); const o = n.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  route();
})();
