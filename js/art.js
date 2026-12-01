/* Garment illustrations. Every shape is drawn in a 100x100 box and tinted with one color.
   TF.art(key, color) returns an <svg> string. TF.figure(selection) composes a full outfit. */
(function () {
  const TF = (window.TF = window.TF || {});

  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  function shade(hex, p) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map((x) => x + x).join("");
    const n = parseInt(h, 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = p < 0 ? 0 : 255, a = Math.abs(p);
    r = clamp((t - r) * a + r); g = clamp((t - g) * a + g); b = clamp((t - b) * a + b);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  TF.shade = shade;

  const P = (d, f, extra) => `<path d="${d}" fill="${f}" ${extra || ""}/>`;
  const L = (d, s, w) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w || 1}" stroke-linecap="round"/>`;
  const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const R = (x, y, w, h, f, rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx || 0}" fill="${f}"/>`;
  const dots = (xs, y, r, f) => xs.map((x) => C(x, y, r, f)).join("");

  const BODY_LS = "M32 14 L8 30 L12 80 L23 80 L27 46 L28 88 L72 88 L73 46 L77 80 L88 80 L92 30 L68 14 Q50 26 32 14Z";
  const BODY_SS = "M32 14 L10 29 L19 45 L28 40 L28 88 L72 88 L72 40 L81 45 L90 29 L68 14 Q50 26 32 14Z";
  const BODY_JK = "M33 12 L8 28 L12 84 L23 84 L27 46 L27 96 L73 96 L73 46 L77 84 L88 84 L92 28 L67 12 Q50 22 33 12Z";
  const coatBody = (b) => `M33 10 L8 26 L11 84 L22 84 L26 46 L26 ${b} L74 ${b} L74 46 L78 84 L89 84 L92 26 L67 10 Q50 20 33 10Z`;
  const BODY_SHORT = "M34 12 L8 28 L12 68 L23 68 L27 42 L27 78 L73 78 L73 42 L77 68 L88 68 L92 28 L66 12 Q50 21 34 12Z";

  const cuffs = (c, y) => R(11, y, 13, 5, c, 1) + R(76, y, 13, 5, c, 1);

  /* ---------- headwear ---------- */
  const head = {
    "baseball-cap": (c) => P("M18 62 Q18 28 50 28 Q82 28 82 62Z", c) + P("M56 62 Q88 56 95 66 Q80 72 56 68Z", shade(c, -0.22)) + L("M50 28 L50 62", shade(c, -0.25)) + L("M34 32 Q30 46 30 62", shade(c, -0.2)) + C(50, 28, 3, shade(c, -0.25)),
    beanie: (c) => P("M20 66 Q18 26 50 26 Q82 26 80 66Z", c) + R(17, 58, 66, 16, shade(c, -0.18), 3) + [26, 34, 42, 50, 58, 66, 74].map((x) => L(`M${x} 60 L${x} 72`, shade(c, -0.35), 1)).join("") + L("M32 34 Q50 24 68 34", shade(c, 0.2), 1.5),
    fedora: (c) => P("M8 66 Q50 52 92 66 Q92 76 50 76 Q8 76 8 66Z", shade(c, -0.12)) + P("M26 66 Q24 28 40 26 Q50 34 60 26 Q76 28 74 66Z", c) + P("M26 60 L74 60 L74 66 L26 66Z", shade(c, -0.45)) + L("M42 27 Q50 36 58 27", shade(c, -0.3), 1.2),
    "bucket-hat": (c) => P("M26 28 L74 28 L80 62 L20 62Z", c) + P("M8 70 Q50 52 92 70 L84 78 Q50 70 16 78Z", shade(c, -0.12)) + P("M20 62 L80 62 L82 66 L18 66Z", shade(c, -0.25)) + dots([36, 64], 40, 1.4, shade(c, -0.35)),
    "flat-cap": (c) => P("M12 64 Q14 38 48 36 Q82 36 90 58 L84 66 Q50 72 12 64Z", c) + P("M70 56 Q92 56 94 66 Q80 70 70 68Z", shade(c, -0.25)) + L("M48 36 L48 66", shade(c, -0.25)) + C(48, 36, 2.5, shade(c, -0.3)) + L("M24 46 Q40 42 58 48", shade(c, 0.18), 1),
  };

  /* ---------- tops ---------- */
  const collarShirt = (c, light) =>
    P("M33 12 L50 31 L43 38 L29 18Z", light) + P("M67 12 L50 31 L57 38 L71 18Z", shade(light, -0.06)) + P("M50 31 L43 38 L50 44 L57 38Z", shade(c, -0.1));
  const buttons = (c, ys) => ys.map((y) => C(50, y, 1.6, c)).join("");

  const tops = {
    "t-shirt": (c) => P(BODY_SS, c) + P("M32 14 Q50 26 68 14 Q50 34 32 14Z", shade(c, -0.22)) + L("M28 84 L72 84", shade(c, -0.2)),
    "polo-shirt": (c) =>
      P(BODY_SS, c) + P("M36 13 L47 28 L39 33 L29 19Z", shade(c, 0.12)) + P("M64 13 L53 28 L61 33 L71 19Z", shade(c, 0.05)) +
      L("M50 28 L50 56", shade(c, -0.3), 1.2) + buttons(shade(c, -0.45), [34, 44, 52]) + R(11, 36, 12, 3, shade(c, -0.18)) + R(77, 36, 12, 3, shade(c, -0.18)),
    "oxford-shirt": (c) =>
      P(BODY_LS, c) + collarShirt(c, shade(c, 0.1)) + L("M50 44 L50 88", shade(c, -0.25)) + buttons(shade(c, -0.4), [50, 62, 74]) +
      C(35, 19, 1.3, shade(c, -0.4)) + C(65, 19, 1.3, shade(c, -0.4)) + cuffs(shade(c, -0.12), 76) + R(56, 56, 11, 11, "none", 0).replace('fill="none"', 'fill="none" stroke="' + shade(c, -0.25) + '"'),
    "dress-shirt": (c) =>
      P(BODY_LS, c) + collarShirt(c, shade(c, 0.12)) + L("M50 44 L50 88", shade(c, -0.18)) + buttons(shade(c, -0.3), [52, 64, 76]) + cuffs(shade(c, 0.06), 76) + dots([83, 17], 79, 1, shade(c, -0.4)),
    "casual-shirt": (c) =>
      P(BODY_LS, c) + collarShirt(c, shade(c, -0.04)) + L("M50 44 L50 88", shade(c, -0.28)) + buttons(shade(c, -0.45), [50, 62, 74]) +
      R(31, 52, 12, 12, "none").replace('fill="none"', `fill="${shade(c, -0.08)}" stroke="${shade(c, -0.3)}"`) + [30, 40, 50, 60, 70].map((y) => L(`M29 ${y + 14} L71 ${y + 14}`, shade(c, -0.07), 4)).join("") + cuffs(shade(c, -0.18), 76),
    sweater: (c) => P(BODY_LS, c) + R(27, 83, 46, 6, shade(c, -0.2), 1) + cuffs(shade(c, -0.2), 77) + P("M37 13 Q50 25 63 13 L67 17 Q50 32 33 17Z", shade(c, -0.2)) + [38, 46, 54, 62, 70].map((y) => L(`M30 ${y} Q50 ${y + 4} 70 ${y}`, shade(c, -0.1), 1)).join(""),
    cardigan: (c) =>
      P(BODY_LS, c) + P("M50 24 L44 88 L56 88Z", shade(c, -0.35)) + R(27, 83, 46, 6, shade(c, -0.2), 1) + cuffs(shade(c, -0.2), 77) +
      P("M38 13 L50 36 L62 13 L67 17 L50 44 L33 17Z", shade(c, -0.2)) + L("M44 36 L44 88", shade(c, -0.3), 1.2) + L("M56 36 L56 88", shade(c, -0.3), 1.2) + buttons(shade(c, -0.55), [50, 62, 74]).replace(/cx="50"/g, 'cx="56"'),
    turtleneck: (c) => P(BODY_LS, c) + R(27, 83, 46, 6, shade(c, -0.2), 1) + cuffs(shade(c, -0.2), 77) + P("M37 4 L63 4 L66 20 Q50 26 34 20Z", shade(c, -0.12)) + [8, 12, 16].map((y) => L(`M37 ${y} Q50 ${y + 4} 63 ${y}`, shade(c, -0.3), 0.8)).join(""),
    hoodie: (c) =>
      P("M30 14 Q50 -4 70 14 Q50 34 30 14Z", shade(c, -0.18)) + P(BODY_LS, c) + P("M36 14 Q50 4 64 14 Q50 30 36 14Z", shade(c, -0.35)) + R(27, 83, 46, 6, shade(c, -0.2), 1) + cuffs(shade(c, -0.2), 77) +
      P("M32 62 L68 62 L73 82 L27 82Z", shade(c, -0.1)) + L("M44 24 L43 42", shade(c, 0.35), 1.4) + L("M56 24 L57 42", shade(c, 0.35), 1.4),
    sweatshirt: (c) => P(BODY_LS, c) + R(27, 83, 46, 6, shade(c, -0.2), 1) + cuffs(shade(c, -0.2), 77) + P("M37 13 Q50 25 63 13 L67 17 Q50 32 33 17Z", shade(c, -0.2)) + L("M32 16 L44 44", shade(c, -0.18)) + L("M68 16 L56 44", shade(c, -0.18)),
  };

  /* ---------- outerwear ---------- */
  const lapels = (c, peak) =>
    P(peak ? "M35 12 L50 56 L39 49 L24 22 L29 14Z" : "M35 12 L50 54 L39 46 L26 24Z", shade(c, -0.2)) +
    P(peak ? "M65 12 L50 56 L61 49 L76 22 L71 14Z" : "M65 12 L50 54 L61 46 L74 24Z", shade(c, -0.14));
  const vOpen = (c, inner) => P("M38 13 L50 54 L62 13 Q50 24 38 13Z", inner || "#EDE7DC") + P("M44 16 L50 30 L56 16 Q50 24 44 16Z", shade(inner || "#EDE7DC", -0.12));

  const outer = {
    blazer: (c, lg, x) =>
      P(BODY_JK, c) + vOpen(c, x) + lapels(c, false) + buttons(shade(c, -0.5), [60, 72]) + cuffs(shade(c, -0.1), 79) +
      R(56, 44, 12, 11, shade(c, -0.08)).replace(/\/>$/, ` stroke="${shade(c, -0.3)}"/>`) + L("M30 84 L48 84", shade(c, -0.2)) + L("M52 84 L70 84", shade(c, -0.2)),
    "suit-jacket": (c, lg, x) =>
      P(BODY_JK, c) + vOpen(c, x) + lapels(c, true) + buttons(shade(c, -0.5), [60, 74]) + cuffs(shade(c, -0.08), 79) +
      L("M58 40 L67 41", shade(c, -0.4), 1.6) + L("M30 80 L45 80", shade(c, -0.4), 1.6) + L("M55 80 L70 80", shade(c, -0.4), 1.6) + L("M50 56 L50 96", shade(c, -0.2)),
    overcoat: (c, lg, x) =>
      P(coatBody(lg ? 138 : 99), c) + P("M40 12 L50 56 L60 12Z", x || "#E8E1D4") + P("M34 10 L50 62 L38 52 L24 24Z", shade(c, -0.22)) + P("M66 10 L50 62 L62 52 L76 24Z", shade(c, -0.15)) +
      buttons(shade(c, -0.55), lg ? [66, 82, 98, 114] : [66, 80]) + cuffs(shade(c, -0.12), 79) + L("M30 84 L45 84", shade(c, -0.4), 1.6) + L("M55 84 L70 84", shade(c, -0.4), 1.6) + (lg ? L("M50 56 L50 138", shade(c, -0.25), 1) : ""),
    "trench-coat": (c, lg, x) =>
      P(coatBody(lg ? 138 : 99), c) + P("M40 12 L50 56 L60 12Z", x || shade(c, -0.1)) + P("M33 10 L48 30 L42 42 L26 24Z", shade(c, -0.18)) + P("M67 10 L52 30 L58 42 L74 24Z", shade(c, -0.12)) +
      R(8, 56, 84, 0.1, c) + P("M26 58 L74 58 L74 66 L26 66Z", shade(c, -0.22)) + R(46, 58, 8, 8, "none").replace('fill="none"', `fill="none" stroke="${shade(c, -0.55)}" stroke-width="1.4"`) +
      dots([42, 58], 74, 1.6, shade(c, -0.55)) + dots([42, 58], 84, 1.6, shade(c, -0.55)) + (lg ? dots([42, 58], 98, 1.6, shade(c, -0.55)) + dots([42, 58], 112, 1.6, shade(c, -0.55)) + L("M50 66 L50 138", shade(c, -0.3), 1) : "") + P("M32 12 L44 12 L44 20 L32 22Z", shade(c, -0.25)) + P("M68 12 L56 12 L56 20 L68 22Z", shade(c, -0.25)) + cuffs(shade(c, -0.22), 79),
    "bomber-jacket": (c) =>
      P(BODY_SHORT, c) + R(27, 73, 46, 6, shade(c, -0.25), 1) + R(11, 64, 13, 6, shade(c, -0.25), 1) + R(76, 64, 13, 6, shade(c, -0.25), 1) +
      P("M36 12 Q50 22 64 12 L66 18 Q50 28 34 18Z", shade(c, -0.25)) + L("M50 24 L50 78", shade(c, -0.45), 1.4) + R(36, 52, 10, 2.4, shade(c, -0.3)) + R(54, 52, 10, 2.4, shade(c, -0.3)) + C(50, 26, 1.5, "#B9B2A4"),
    "denim-jacket": (c) =>
      P(BODY_SHORT, c) + R(27, 73, 46, 5, shade(c, -0.14), 1) + P("M33 12 L50 30 L43 36 L29 18Z", shade(c, 0.12)) + P("M67 12 L50 30 L57 36 L71 18Z", shade(c, 0.05)) +
      L("M50 36 L50 78", shade(c, -0.3)) + buttons("#C9A66B", [44, 54, 64]) + R(31, 40, 12, 10, shade(c, -0.05)).replace(/\/>$/, ` stroke="${shade(c, -0.3)}"/>`) + R(57, 40, 12, 10, shade(c, -0.05)).replace(/\/>$/, ` stroke="${shade(c, -0.3)}"/>`) +
      L("M32 24 L32 70", shade(c, 0.22), 0.8) + L("M68 24 L68 70", shade(c, 0.22), 0.8) + R(11, 64, 13, 5, shade(c, -0.14), 1) + R(76, 64, 13, 5, shade(c, -0.14), 1),
    "leather-jacket": (c) =>
      P(BODY_SHORT, c) + R(27, 73, 46, 5, shade(c, -0.12), 1) + P("M34 12 L50 40 L40 44 L28 22Z", shade(c, -0.18)) + P("M66 12 L50 40 L62 46 L72 22Z", shade(c, -0.1)) +
      L("M44 34 L58 78", "#B9B2A4", 1.6) + L("M34 54 L46 52", shade(c, -0.4), 1.4) + L("M54 60 L68 58", "#B9B2A4", 1.2) + L("M30 28 Q36 40 34 60", shade(c, 0.28), 1.5) + R(11, 64, 13, 5, shade(c, -0.12), 1) + R(76, 64, 13, 5, shade(c, -0.12), 1),
    "puffer-jacket": (c) => {
      let q = "";
      [30, 42, 54, 66, 78].forEach((y) => (q += L(`M27 ${y} Q50 ${y + 4} 73 ${y}`, shade(c, -0.3), 1.4)));
      return P("M32 10 L7 28 L11 78 L24 78 L27 44 L27 90 L73 90 L73 44 L76 78 L89 78 L93 28 L68 10 Q50 20 32 10Z", c) + q + P("M34 8 L66 8 L68 18 Q50 24 32 18Z", shade(c, -0.15)) + L("M50 22 L50 90", shade(c, -0.45), 1.4) + [38, 52, 66].map((y) => L(`M12 ${y} L22 ${y + 2}`, shade(c, -0.3), 1.4) + L(`M88 ${y} L78 ${y + 2}`, shade(c, -0.3), 1.4)).join("");
    },
  };

  /* ---------- bottoms ---------- */
  const LEGS = "M28 8 L72 8 L77 96 L53 96 L50 38 L47 96 L23 96Z";
  const band = (c) => R(28, 8, 44, 6, shade(c, -0.2), 1) + L("M50 14 L50 38", shade(c, -0.3)) + C(50, 11, 1.4, "#B9B2A4");
  const bottoms = {
    "dress-trousers": (c) => P(LEGS, c) + band(c) + L("M37 40 L35 96", shade(c, 0.2), 1) + L("M63 40 L65 96", shade(c, 0.2), 1) + L("M30 18 L38 24", shade(c, -0.35)) + L("M70 18 L62 24", shade(c, -0.35)),
    chinos: (c) => P(LEGS, c) + band(c) + L("M29 14 Q36 24 40 22", shade(c, -0.3)) + L("M71 14 Q64 24 60 22", shade(c, -0.3)) + L("M27 20 L30 90", shade(c, -0.08), 1) + P("M23 90 L47 90 L47 96 L23 96Z", shade(c, -0.1)) + P("M53 90 L77 90 L77 96 L53 96Z", shade(c, -0.1)),
    jeans: (c) =>
      P(LEGS, c) + band(c) + L("M29 14 Q38 22 41 20", shade(c, 0.3), 1) + L("M71 14 Q62 22 59 20", shade(c, 0.3), 1) + L("M50 14 Q47 28 50 38", shade(c, 0.3), 1) + dots([30, 70], 14, 1.1, "#B9B2A4") +
      L("M26 40 L24 94", shade(c, 0.22), 1) + L("M74 40 L76 94", shade(c, 0.22), 1) + R(26, 36, 12, 0.1, c) + L("M33 50 Q36 60 32 70", shade(c, -0.18), 3),
    "wool-trousers": (c) => P(LEGS, c) + band(c) + L("M37 40 L35 96", shade(c, 0.18), 1) + L("M63 40 L65 96", shade(c, 0.18), 1) + [24, 34, 44, 54, 64, 74, 84].map((y) => L(`M26 ${y} L48 ${y}`, shade(c, -0.07), 1) + L(`M52 ${y} L74 ${y}`, shade(c, -0.07), 1)).join("") + L("M30 18 L38 24", shade(c, -0.35)),
    "pleated-trousers": (c) => P("M25 8 L75 8 L80 96 L54 96 L50 40 L46 96 L20 96Z", c) + R(25, 8, 50, 6, shade(c, -0.2), 1) + L("M50 14 L50 38", shade(c, -0.3)) + L("M36 14 L33 36", shade(c, -0.35)) + L("M42 14 L40 36", shade(c, -0.35)) + L("M64 14 L67 36", shade(c, -0.35)) + L("M58 14 L60 36", shade(c, -0.35)) + L("M34 40 L30 96", shade(c, 0.18)) + L("M66 40 L70 96", shade(c, 0.18)),
    "linen-pants": (c) => P("M26 8 L74 8 L79 96 L53 96 L50 38 L47 96 L21 96Z", c) + band(c).replace(/M50 14 L50 38/, "M50 14 L50 30") + [30, 46, 62, 78].map((y) => L(`M28 ${y} Q36 ${y + 4} 44 ${y}`, shade(c, -0.12), 1) + L(`M56 ${y + 3} Q64 ${y - 1} 72 ${y + 3}`, shade(c, -0.12), 1)).join("") + L("M29 14 Q35 22 39 20", shade(c, -0.25)),
    "cargo-pants": (c) =>
      P(LEGS, c) + band(c) + R(23, 46, 17, 20, shade(c, -0.08)).replace(/\/>$/, ` stroke="${shade(c, -0.3)}"/>`) + R(60, 46, 17, 20, shade(c, -0.08)).replace(/\/>$/, ` stroke="${shade(c, -0.3)}"/>`) +
      R(23, 46, 17, 5, shade(c, -0.18)) + R(60, 46, 17, 5, shade(c, -0.18)) + dots([31, 69], 50, 1.1, shade(c, -0.5)) + L("M29 14 Q36 22 40 20", shade(c, -0.3)) + L("M71 14 Q64 22 60 20", shade(c, -0.3)) + R(23, 88, 24, 3, shade(c, -0.25)) + R(53, 88, 24, 3, shade(c, -0.25)),
    shorts: (c) => P("M26 12 L74 12 L79 60 L53 60 L50 34 L47 60 L21 60Z", c) + band(c).replace("M50 14 L50 38", "M50 14 L50 34").replace(/x="28" y="8" width="44" height="6"/, 'x="26" y="12" width="48" height="6"') + L("M30 22 Q37 30 41 28", shade(c, -0.3)) + L("M70 22 Q63 30 59 28", shade(c, -0.3)) + R(21, 56, 26, 4, shade(c, -0.15)) + R(53, 56, 26, 4, shade(c, -0.15)),
  };
  bottoms.shorts = (c) =>
    P("M26 8 L74 8 L80 58 L53 58 L50 32 L47 58 L20 58Z", c) + R(26, 8, 48, 6, shade(c, -0.2), 1) + L("M50 14 L50 32", shade(c, -0.3)) + C(50, 11, 1.4, "#B9B2A4") +
    L("M30 18 Q37 26 41 24", shade(c, -0.3)) + L("M70 18 Q63 26 59 24", shade(c, -0.3)) + R(20, 54, 27, 4, shade(c, -0.15)) + R(53, 54, 27, 4, shade(c, -0.15));

  /* ---------- footwear (side view, toe to the right) ---------- */
  const sole = (c, h) => P("M8 74 L93 74 L92 83 L10 83Z", h || "#2A2623") + P("M8 74 L28 74 L28 85 L10 85Z", "#2A2623");
  const lowUpper = (c) => P("M12 42 L36 42 L42 55 Q60 60 76 62 Q93 64 93 74 L12 74Z", c);
  const eyelets = (n, c, x0) => Array.from({ length: n }).map((_, i) => C(x0 + i * 6, 52 + i * 3, 1.2, c)).join("");
  const shoes = {
    "oxford-shoes": (c) => sole(c) + lowUpper(c) + P("M36 42 L42 55 L56 58 L48 44Z", shade(c, -0.22)) + L("M40 48 L56 56", shade(c, -0.5), 1.2) + L("M44 45 L58 53", shade(c, -0.5), 1.2) + eyelets(3, "#1B1B1B", 41) + P("M70 62 Q82 62 92 70", "none") + L("M70 62 Q82 63 91 68", shade(c, -0.3), 1) + L("M16 48 L16 72", shade(c, -0.25), 1.2),
    "derby-shoes": (c) => sole(c) + lowUpper(c) + P("M34 42 L40 56 L48 56 L44 42Z", shade(c, -0.18)) + P("M44 44 L52 58 L62 59 L54 46Z", shade(c, -0.1)) + L("M38 48 L54 51", shade(c, 0.4), 1.3) + L("M42 54 L58 56", shade(c, 0.4), 1.3) + eyelets(3, "#1B1B1B", 40) + L("M16 48 L16 72", shade(c, -0.25), 1.2),
    loafers: (c) => sole(c) + P("M12 46 L40 46 Q44 54 58 58 Q80 60 93 74 L12 74Z", c) + P("M44 52 L70 62 L72 66 L40 56Z", shade(c, -0.18)) + R(52, 56, 9, 3, "#C9A66B").replace('x="52"', 'x="52" transform="rotate(20 56 57)"') + L("M14 52 Q26 48 38 52", shade(c, -0.4), 1.2),
    "monk-strap-shoes": (c) => sole(c) + lowUpper(c) + P("M40 48 L60 56 L58 62 L38 54Z", shade(c, -0.2)) + R(46, 50, 6, 8, "#C9A66B").replace('x="46"', 'x="46" transform="rotate(25 49 54)"') + P("M52 56 L70 62 L68 67 L50 61Z", shade(c, -0.12)) + R(58, 58, 5, 6, "#C9A66B").replace('x="58"', 'x="58" transform="rotate(25 60 61)"'),
    "chelsea-boots": (c) => sole(c) + P("M14 22 L40 22 L42 54 Q60 60 76 62 Q93 64 93 74 L12 74Z", c) + P("M16 34 L40 34 L40 48 L17 48Z", shade(c, -0.55)) + R(20, 14, 8, 12, shade(c, -0.18), 1) + L("M16 50 L40 50", shade(c, -0.3), 1) + L("M14 22 L40 22", shade(c, 0.25), 1.2),
    "chukka-boots": (c) => sole(c, "#CDBFA9") + P("M14 26 L40 26 L42 54 Q60 60 76 62 Q93 64 93 74 L12 74Z", c) + P("M30 28 L40 28 L42 54 L36 52Z", shade(c, -0.15)) + eyelets(2, "#2A2623", 34).replace(/cy="[\d.]+"/g, (m, i) => m) + L("M34 36 L42 38", "#2A2623", 1.2) + L("M35 44 L43 46", "#2A2623", 1.2) + dots([46, 50], 39, 0.1, c),
    sneakers: (c) => P("M8 72 L93 72 L92 84 L10 84Z", "#F2EFE9") + L("M10 78 L92 78", "#D8D2C6", 1) + P("M12 40 L38 40 L44 54 Q62 56 78 60 Q94 62 93 72 L12 72Z", c) + P("M44 54 Q62 56 78 60 Q94 62 93 72 L70 72 Q66 62 44 54Z", shade(c, 0.1)) + L("M40 46 L54 52", "#8E8A82", 1.2) + L("M44 43 L58 50", "#8E8A82", 1.2) + P("M14 56 L28 72 L14 72Z", shade(c, -0.15)),
    "running-shoes": (c) => P("M6 70 L94 70 Q96 78 92 86 L10 86 Q6 80 6 70Z", "#E8E4DC") + P("M10 38 L34 36 Q44 46 52 52 Q76 54 92 64 L92 70 L10 70Z", c) + P("M52 52 Q76 54 92 64 L92 70 L60 70Z", shade(c, 0.15)) + P("M18 52 L46 62 L52 56 L24 46Z", "#C9501E", 'opacity=".9"') + L("M10 78 L90 78", "#C8C2B6", 1.4) + L("M36 42 L48 50", "#EDEDED", 1.2),
    "leather-boots": (c) => sole(c, "#3B2E24") + P("M14 6 L42 6 L44 50 Q62 58 78 62 Q93 64 93 74 L12 74Z", c) + [14, 22, 30, 38, 46].map((y) => C(38, y, 1.3, "#E7DFD0") + L(`M30 ${y} L38 ${y}`, "#E7DFD0", 0.9)).join("") + L("M16 12 L40 12", shade(c, 0.25), 1.2) + L("M16 66 L16 8", shade(c, -0.25), 1.2),
    sandals: (c) => P("M8 76 L93 76 L92 84 L10 84Z", shade(c, -0.1)) + P("M8 76 L93 76 L92 79 L10 79Z", shade(c, 0.12)) + P("M36 76 Q50 56 66 74 L62 76 Q50 64 42 76Z", c) + P("M20 76 Q34 52 52 62 Q64 66 74 76 L66 76 Q54 70 46 66 Q34 62 26 76Z", shade(c, -0.15)) + L("M60 64 L66 74", shade(c, -0.4), 1.2) + C(63, 70, 1.4, "#B9B2A4"),
  };

  /* ---------- accessories ---------- */
  const acc = {
    belts: (c) => R(4, 42, 92, 14, c, 2) + R(38, 38, 22, 22, "none").replace('fill="none"', 'fill="none" stroke="#B9B2A4" stroke-width="3"') + L("M50 40 L50 58", "#B9B2A4", 2) + dots([70, 76, 82, 88], 49, 1.2, shade(c, -0.4)) + L("M6 44 L36 44", shade(c, 0.2), 1) + L("M6 54 L36 54", shade(c, -0.2), 1),
    watches: (c) => R(38, 2, 24, 96, shade(c, -0.1), 3) + dots([50], 20, 0.1, c) + C(50, 50, 22, "#B9B2A4") + C(50, 50, 18, "#EFEAE0") + L("M50 50 L50 38", "#2A2623", 1.8) + L("M50 50 L60 54", "#2A2623", 1.4) + [0, 90, 180, 270].map((a) => { const r = (a * Math.PI) / 180; return L(`M${50 + Math.sin(r) * 14} ${50 - Math.cos(r) * 14} L${50 + Math.sin(r) * 16} ${50 - Math.cos(r) * 16}`, "#2A2623", 1.2); }).join("") + R(60, 46, 5, 8, "#B9B2A4", 1) + dots([50], 82, 1, "#E7DFD0") + dots([50], 74, 1, "#E7DFD0"),
    ties: (c) => P("M42 4 L58 4 L60 18 L50 26 L40 18Z", shade(c, -0.15)) + P("M42 22 L58 22 L66 92 L50 99 L34 92Z", c) + L("M42 40 L60 30", shade(c, 0.3), 3).replace("stroke-width=\"3\"", 'stroke-width="3" opacity=".5"') + L("M38 62 L62 50", shade(c, 0.3), 3).replace("stroke-width=\"3\"", 'stroke-width="3" opacity=".5"') + L("M36 82 L64 68", shade(c, 0.3), 3).replace("stroke-width=\"3\"", 'stroke-width="3" opacity=".5"'),
    "pocket-squares": (c) => P("M14 74 L50 24 L86 74 Q50 86 14 74Z", "#EFEAE0") + P("M26 74 L50 38 L74 74 Q50 82 26 74Z", c) + P("M38 76 L50 52 L62 76Z", shade(c, -0.15)) + R(10, 74, 80, 18, "#E8E1D4", 1),
    sunglasses: (c) => P("M8 36 Q8 30 16 30 L40 30 Q46 30 46 38 Q44 56 28 58 Q10 58 8 40Z", c) + P("M92 36 Q92 30 84 30 L60 30 Q54 30 54 38 Q56 56 72 58 Q90 58 92 40Z", c) + P("M46 36 Q50 32 54 36 L54 40 Q50 37 46 40Z", "#2A2623") + L("M10 34 L2 28", "#2A2623", 3) + L("M90 34 L98 28", "#2A2623", 3) + L("M16 38 Q22 34 32 36", "#FFFFFF", 1.4).replace("<path", '<path opacity=".5"'),
    scarves: (c) => P("M12 24 Q50 4 88 24 L88 44 Q50 26 12 44Z", c) + P("M58 36 L82 40 L86 96 L62 96Z", shade(c, -0.1)) + P("M42 38 L62 42 L66 90 L46 90Z", c) + [0, 1, 2, 3].map((i) => L(`M${64 + i * 6} 96 L${64 + i * 6} 100`, shade(c, -0.3), 1.2)).join("") + L("M16 34 Q50 16 84 34", shade(c, -0.25), 1.2) + L("M48 52 L56 52", shade(c, -0.3), 1).replace("M48 52 L56 52", "M50 56 L58 56"),
    socks: (c) => P("M34 6 L62 6 L62 56 Q86 60 90 80 Q90 94 74 94 L38 94 Q26 94 28 78 L34 56Z", c) + R(34, 6, 28, 8, shade(c, -0.2), 1) + [14, 20, 26].map((y) => L(`M35 ${y} L61 ${y}`, shade(c, -0.15), 1)).join("") + P("M28 78 Q28 94 38 94 L54 94 L54 82Z", shade(c, -0.15)) + P("M70 66 Q84 70 88 82 Q88 90 78 90 L70 90Z", shade(c, -0.15)),
    bags: (c) => L("M26 34 Q50 -8 74 34", shade(c, -0.3), 4) + R(14, 34, 72, 56, c, 4) + P("M14 34 L86 34 L86 60 Q50 72 14 60Z", shade(c, -0.14)) + R(44, 56, 12, 10, "#B9B2A4", 2) + L("M18 84 L82 84", shade(c, -0.3), 1),
    jewelry: (c) => L("M14 14 Q50 84 86 14", "#B9B2A4", 2.2) + [20, 30, 40, 50, 60, 70, 80].map((x, i) => C(x + (i < 3 ? 0 : 0), 14 + Math.sin(((x - 14) / 72) * Math.PI) * 50 * 0.99 * 0.62, 1.6, "#CFC8B8")).join("") + C(50, 56, 6, "#B9B2A4") + C(50, 56, 3, c) + C(76, 84, 9, "none").replace('fill="none"', 'fill="none" stroke="#B9B2A4" stroke-width="4"') + C(76, 84, 3, c) + R(20, 88, 0.1, 0.1, c),
  };

  const ART = Object.assign({}, head, tops, outer, bottoms, shoes, acc);
  TF.ART = ART;

  TF.art = function (key, color, cls) {
    const f = ART[key];
    if (!f) return "";
    return `<svg class="${cls || "art"}" viewBox="0 0 100 100" role="img" aria-hidden="true" stroke="rgba(0,0,0,.16)" stroke-width=".8" stroke-linejoin="round">${f(color || "#888")}</svg>`;
  };

  /* ---------- full figure ---------- */
  const SKIN = "#D8CDBD";
  const place = (key, color, x, y, sx, sy, lg, inner) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy == null ? sx : sy})">${ART[key] ? ART[key](color, lg, inner) : ""}</g>`;

  // sel: { head, top, outer, bottom, shoes, acc: [] } each { id, c }
  TF.figure = function (sel, opts) {
    opts = opts || {};
    const it = (o) => (o && TF.item(o.id)) || null;
    let g = "";
    g += `<ellipse cx="100" cy="34" rx="18" ry="22" fill="${SKIN}"/><rect x="93" y="52" width="14" height="18" fill="${SKIN}"/>`;
    const b = sel.bottom, t = sel.top, o = sel.outer, h = sel.head, s = sel.shoes;
    const accs = (sel.acc || []).map((a) => ({ a, it: it(a) })).filter((x) => x.it);
    const accOf = (id) => accs.find((x) => x.a.id === id);
    if (!t && !o) g += `<rect x="58" y="68" width="84" height="110" rx="10" fill="${SKIN}" opacity=".45"/>`;
    if (!b) g += `<rect x="62" y="176" width="76" height="170" rx="8" fill="${SKIN}" opacity=".3"/>`;

    if (s && it(s)) g += place(s.id, s.c, 40, 314, 0.62) + `<g transform="translate(159 314) scale(-0.62 0.62)">${ART[s.id](s.c)}</g>`;
    if (b && it(b)) g += place(b.id, b.c, 5, 161, 1.9);
    if (t && it(t)) g += place(t.id, t.c, 36, 66, 1.28);
    const belt = accOf("belts");
    if (belt && b) g += `<g transform="translate(52 163) scale(.96 .3)">${ART.belts(belt.a.c)}</g>`;
    const tie = accOf("ties");
    if (tie) g += `<g transform="translate(86 68) scale(.28 .62)">${ART.ties(tie.a.c)}</g>`;
    const scarf = accOf("scarves");
    if (scarf) g += place("scarves", scarf.a.c, 66, 50, 0.68);
    if (o && it(o)) g += place(o.id, o.c, 36, 66, 1.28, 1.28, true, t ? t.c : undefined);
    const sq = accOf("pocket-squares");
    if (sq) g += place("pocket-squares", sq.a.c, 116, 104, 0.22);
    if (h && it(h)) g += place(h.id, h.c, 66, -8, 0.68);
    const sun = accOf("sunglasses");
    if (sun) g += place("sunglasses", sun.a.c, 82, 22, 0.36);
    const w = accOf("watches");
    if (w) g += place("watches", w.a.c, 139, 160, 0.2);
    const bag = accOf("bags");
    if (bag) g += place("bags", bag.a.c, 142, 200, 0.5);
    const jew = accOf("jewelry");
    if (jew) g += place("jewelry", jew.a.c, 86, 60, 0.28);
    return `<svg class="${opts.cls || "figure"}" viewBox="0 0 200 380" role="img" aria-label="${opts.label || "Outfit illustration"}" stroke="rgba(0,0,0,.16)" stroke-width=".6" stroke-linejoin="round">${g}</svg>`;
  };
})();
