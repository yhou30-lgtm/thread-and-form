/* Wearable color palettes. Each has the reasoning, the impression, when to wear it, shoes and accessories, and a full outfit. */
window.TF = window.TF || {};
(function () {
  const K = { navy: "#1B2433", char: "#3B3B3B", grey: "#8A8D91", white: "#EDE9E0", blue: "#9DB7D5", tan: "#CDBFA9", brown: "#5B4636", black: "#1E1E1E", olive: "#6B7A5A", burg: "#6E2B2F", camel: "#B98B5E", cream: "#E9E3D3", denim: "#3F5F85", rust: "#8E4B2F", forest: "#2F4A3A", stone: "#B9B2A4" };
  const p = (id, c) => ({ id, c: K[c] || c });
  const sw = (n, c, role) => ({ n, hex: K[c], role });

  TF.combos = [
    {
      id: "navy-white-beige", n: "Navy, white and beige", colors: [sw("Navy", "navy", "Anchor"), sw("White", "white", "Light"), sw("Beige", "tan", "Warmth")],
      why: "Navy is dark and cool, white is light, and beige is light and warm. The dark against the two light colors gives a clean contrast, and the beige stops the pairing from feeling cold. All three are neutrals, so nothing competes for attention.",
      impression: "Clean, polished and relaxed. It reads as put-together without trying hard.",
      when: "Business casual days, spring and summer, daytime weddings, smart dinners.",
      shoes: "Brown loafers or derbies. White leather sneakers for a casual version.", acc: "A brown leather belt, a watch on a brown strap, and a white or stone pocket square.",
      avoid: "Black shoes: they are the one color here that fights the beige.",
      pieces: { top: p("oxford-shirt", "white"), outer: p("blazer", "navy"), bottom: p("chinos", "tan"), shoes: p("loafers", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] }
    },
    {
      id: "olive-cream-brown", n: "Olive, cream and brown", colors: [sw("Olive", "olive", "Trousers"), sw("Cream", "cream", "Knit"), sw("Brown", "brown", "Jacket")],
      why: "These three colors all sit on the warm, earthy side of the wheel. Olive and brown are close neighbors, so they blend; the cream knit gives the lightness that stops the outfit from going muddy. This is an analogous palette, which is why it feels calm.",
      impression: "Grounded, outdoorsy and quietly confident. It suits texture: wool, suede, cotton.",
      when: "Autumn weekends, casual dinners, travel, relaxed offices.",
      shoes: "Dark brown boots or suede chukkas.", acc: "A brown leather belt, a canvas or leather bag, and a wool scarf in cream or oatmeal.",
      avoid: "Black accessories: they flatten the warmth. Bright white instead of cream looks stark next to olive.",
      pieces: { top: p("sweater", "cream"), outer: p("blazer", "brown"), bottom: p("chinos", "olive"), shoes: p("leather-boots", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] }
    },
    {
      id: "charcoal-lightblue-black", n: "Charcoal, light blue and black", colors: [sw("Charcoal", "char", "Suit"), sw("Light blue", "blue", "Shirt"), sw("Black", "black", "Finish")],
      why: "Everything here is cool and low in saturation. Light blue is the only lighter note, so it frames the face and stops the dark suit from looking heavy. Black shoes and belt sit naturally next to charcoal because they share the same cool undertone.",
      impression: "Authoritative and serious. It is the classic look of a professional who has done this before.",
      when: "Interviews, client meetings, formal offices, evening events.",
      shoes: "Black oxfords, polished.", acc: "A black belt that matches the shoes, a steel watch, and a plain navy or silver-grey tie.",
      avoid: "Brown shoes: against charcoal they look soft rather than sharp.",
      pieces: { top: p("dress-shirt", "blue"), outer: p("suit-jacket", "char"), bottom: p("dress-trousers", "char"), shoes: p("oxford-shoes", "black"), acc: [p("ties", "navy"), p("belts", "black"), p("watches", "grey")] }
    },
    {
      id: "burgundy-grey-navy", n: "Burgundy, grey and navy", colors: [sw("Burgundy", "burg", "Accent"), sw("Grey", "grey", "Base"), sw("Navy", "navy", "Layer")],
      why: "Grey and navy are cool neutrals, so they give the outfit a quiet base. Burgundy is the only color with real saturation, so it becomes the single focus. One accent over a neutral base is the simplest way to add color without it looking loud.",
      impression: "Refined with a little personality. It looks chosen rather than default.",
      when: "Autumn and winter, work, dinners, dates.",
      shoes: "Dark brown or black derbies.", acc: "A watch on a dark strap and a plain belt; let the sweater be the only burgundy.",
      avoid: "A second accent color (green, orange) competing with the burgundy.",
      pieces: { top: p("sweater", "burg"), outer: p("blazer", "navy"), bottom: p("wool-trousers", "grey"), shoes: p("derby-shoes", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] }
    },
    {
      id: "camel-cream-charcoal", n: "Camel, cream and charcoal", colors: [sw("Camel", "camel", "Coat"), sw("Cream", "cream", "Knit"), sw("Charcoal", "char", "Ground")],
      why: "Camel and cream are warm and light, while charcoal is cool and dark. That warm-over-cool arrangement, light on top and dark below, is flattering and gives the eye a clear order: coat, knit, trousers.",
      impression: "Elegant and a little luxurious. It looks expensive because the colors are soft and the shapes are simple.",
      when: "Winter work, dinners, city walks, the holidays.",
      shoes: "Black or dark brown Chelsea boots.", acc: "A grey or charcoal scarf, black leather gloves, and a simple watch.",
      avoid: "Pure white next to camel and cream; it makes them look dingy.",
      pieces: { top: p("turtleneck", "cream"), outer: p("overcoat", "camel"), bottom: p("wool-trousers", "char"), shoes: p("chelsea-boots", "black"), acc: [p("scarves", "grey"), p("belts", "black"), p("watches", "grey")] }
    },
    {
      id: "forest-tan-white", n: "Forest green, tan and white", colors: [sw("Forest", "forest", "Knit"), sw("Tan", "tan", "Trousers"), sw("White", "white", "Shoes")],
      why: "Forest green is deep and dark, so it behaves almost like a neutral. Tan is its natural partner because green and brown share earthy undertones. White lifts the whole outfit and gives a clean, high-contrast edge.",
      impression: "Fresh, relaxed and easy to wear. Hard to get wrong.",
      when: "Spring and autumn weekends, casual outings, travel.",
      shoes: "White leather sneakers or tan suede.", acc: "A tan canvas bag, a brown belt and a watch on a light strap.",
      avoid: "Bright, minty greens next to tan; the contrast turns cheap.",
      pieces: { top: p("sweater", "forest"), bottom: p("chinos", "tan"), shoes: p("sneakers", "white"), acc: [p("belts", "brown"), p("watches", "brown")] }
    },
    {
      id: "black-white-grey", n: "Black, white and grey", colors: [sw("Black", "black", "Blazer"), sw("Grey", "grey", "Trousers"), sw("White", "white", "Tee")],
      why: "A monochrome palette uses only value (lightness) and no hue, so the outfit looks unified. The interest comes from the three steps of tone and from texture: leather, cotton, denim. The risk is that it can look flat, which texture solves.",
      impression: "Sharp, urban and minimal. It reads as deliberate and a bit severe.",
      when: "Evenings, city days, travel, creative workplaces.",
      shoes: "Clean white sneakers or black boots.", acc: "A black watch strap, silver or steel jewelry, and a black bag.",
      avoid: "Mixing warm browns in. Keep everything neutral and cool.",
      pieces: { top: p("t-shirt", "white"), outer: p("blazer", "black"), bottom: p("wool-trousers", "grey"), shoes: p("chelsea-boots", "black"), acc: [p("belts", "black"), p("watches", "black")] }
    },
    {
      id: "denim-white-stone", n: "Denim blue, white and stone", colors: [sw("Denim", "denim", "Shirt"), sw("White", "white", "Shoes"), sw("Stone", "stone", "Trousers")],
      why: "Blue and a sandy neutral are close to opposite on the wheel (blue and orange-brown), so they complement each other without shouting. White keeps the contrast light. Pairing a denim-blue shirt with stone trousers, rather than with jeans, avoids a full denim outfit.",
      impression: "Easygoing and dependable. The look of someone who dresses well without effort.",
      when: "Spring and early autumn, weekends, travel, relaxed dates. A white tee under the open shirt works well.",
      shoes: "White sneakers or tan suede.", acc: "A brown leather strap watch and sunglasses.",
      avoid: "Two different denim washes together; they look like a mistake, not a choice.",
      pieces: { top: p("casual-shirt", "denim"), bottom: p("chinos", "stone"), shoes: p("sneakers", "white"), acc: [p("belts", "brown"), p("sunglasses", "black"), p("watches", "brown")] }
    },
    {
      id: "rust-navy-cream", n: "Rust, navy and cream", colors: [sw("Rust", "rust", "Accent"), sw("Navy", "navy", "Base"), sw("Cream", "cream", "Scarf")],
      why: "Rust (orange-brown) and navy are near-complements: opposite on the wheel, so they bring out each other. Because both are muted, the contrast is rich, not harsh. Cream softens the transition between them.",
      impression: "Warm, autumnal and distinctive. It stands out from the usual grey-and-navy without being loud.",
      when: "Autumn, casual offices, weekend lunches, dinners.",
      shoes: "Dark brown or tan suede.", acc: "A cream scarf, a brown belt and a watch on a brown strap.",
      avoid: "Bright orange or red tones in place of muted rust.",
      pieces: { top: p("sweater", "rust"), bottom: p("chinos", "navy"), shoes: p("chukka-boots", "tan"), acc: [p("scarves", "cream"), p("belts", "brown"), p("watches", "brown")] }
    },
    {
      id: "brown-cream-navy", n: "Brown, cream and navy", colors: [sw("Brown", "brown", "Trousers"), sw("Cream", "cream", "Knit"), sw("Navy", "navy", "Blazer")],
      why: "Brown and navy are a traditional pairing: one warm and one cool, both dark. Cream adds the light note that stops the outfit from sinking. Brown trousers with a navy blazer is a classic of British and American dress.",
      impression: "Old-school and refined. It looks inherited rather than bought last week.",
      when: "Autumn and winter, smart casual, dinners, relaxed offices.",
      shoes: "Brown derbies or loafers a shade darker than the trousers.", acc: "A brown belt, a watch on a brown strap, and a wool tie in a muted pattern if needed.",
      avoid: "Black shoes with brown trousers.",
      pieces: { top: p("turtleneck", "cream"), outer: p("blazer", "navy"), bottom: p("wool-trousers", "brown"), shoes: p("derby-shoes", "#3B2A24"), acc: [p("belts", "#3B2A24"), p("watches", "brown")] }
    }
  ];

  /* What each clothing color says, when to wear it, and which accessories suit it. */
  TF.colorNotes = {
    white: { say: "Clean, fresh, formal in a shirt and relaxed in a tee.", when: "Shirts for every dress code, tees and sneakers for summer.", acc: "Brown or black leather, a steel watch." },
    cream: { say: "Soft, warm and a little luxurious. Softer than white.", when: "Knitwear in autumn and winter, linen in summer.", acc: "Brown leather, gold-toned or tan accents." },
    stone: { say: "Calm and versatile. Reads as a neutral with a hint of warmth.", when: "Chinos and light jackets in spring and summer.", acc: "Brown belts and shoes, a navy bag." },
    camel: { say: "Warm, confident and elegant.", when: "Overcoats and knits in autumn and winter.", acc: "Dark brown or black leather, grey scarves." },
    brown: { say: "Earthy, grounded and traditional.", when: "Shoes and belts all year, trousers and jackets in autumn.", acc: "Matching brown leather, a gold or brass watch." },
    black: { say: "Sharp, formal and severe. Slimming.", when: "Evening, formal events, winter, urban outfits.", acc: "Black leather, silver or steel metal." },
    charcoal: { say: "Serious and professional. Softer than black.", when: "Suits, trousers, coats and knits for work and winter.", acc: "Black or dark brown leather, silver metal." },
    grey: { say: "Neutral, modern and calm.", when: "Trousers and knits at work, sweatshirts on weekends.", acc: "Black, brown or white; steel watches." },
    navy: { say: "Trustworthy, smart and approachable. The most versatile dark color.", when: "Suits, blazers, trousers and knits for every season.", acc: "Brown or black leather, silver or gold metal." },
    lightblue: { say: "Fresh, calm and friendly.", when: "Shirts for work, and linen and chambray in summer.", acc: "Navy ties, brown leather." },
    denim: { say: "Casual, dependable and practical.", when: "Jeans and jackets on weekends and for travel.", acc: "Brown leather, white sneakers, canvas bags." },
    olive: { say: "Rugged, calm and earthy. A neutral in disguise.", when: "Jackets and trousers in spring and autumn.", acc: "Brown leather, canvas, tan or cream scarves." },
    forest: { say: "Deep, traditional and confident.", when: "Knitwear and jackets in autumn and winter.", acc: "Dark brown leather, cream and camel scarves." },
    burgundy: { say: "Rich, refined and a little formal.", when: "Knits and ties in autumn and winter, evening wear.", acc: "Black or dark brown leather, grey or navy scarves." },
    rust: { say: "Warm, earthy and distinctive.", when: "Knits and shirts in autumn.", acc: "Dark brown leather, cream and navy pieces." }
  };
})();
