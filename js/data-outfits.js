/* Lookbook. pieces: { head, top, outer, bottom, shoes, acc:[...] } each { id, c } where id is an item id. */
window.TF = window.TF || {};
(function () {
  const K = {
    navy: "#1B2433", char: "#3B3B3B", grey: "#8A8D91", white: "#EDE9E0", blue: "#9DB7D5", tan: "#CDBFA9", brown: "#5B4636",
    black: "#1E1E1E", olive: "#6B7A5A", burg: "#6E2B2F", camel: "#B98B5E", cream: "#E9E3D3", denim: "#3F5F85", rust: "#8E4B2F", forest: "#2F4A3A", stone: "#B9B2A4"
  };
  const p = (id, c) => ({ id, c: K[c] || c });

  TF.outfits = [
    /* ---- Business & Formal ---- */
    {
      id: "navy-suit", n: "The Navy Suit", cat: "Business & Formal", style: "Business Professional", st: ["Classic", "Old money"],
      occ: ["Work", "Interview", "Formal"], season: ["Spring", "Autumn", "Winter"], palette: "Navy, white, burgundy, black",
      pieces: { top: p("dress-shirt", "white"), outer: p("suit-jacket", "navy"), bottom: p("dress-trousers", "navy"), shoes: p("oxford-shoes", "black"), acc: [p("ties", "burg"), p("belts", "black"), p("watches", "brown"), p("pocket-squares", "white")] },
      why: "Navy is the most flexible color for a suit: it is formal enough for interviews and warm enough for a wedding. A white shirt gives maximum contrast, and a burgundy tie adds one controlled accent that sits next to navy on the color wheel without fighting it. Black shoes and a black belt keep the line formal.",
      alts: ["Swap the burgundy tie for a navy grain tie for a quieter look.", "Light blue shirt for daytime.", "Dark brown oxfords with a matching belt for a warmer tone."]
    },
    {
      id: "charcoal-suit", n: "Charcoal and Light Blue", cat: "Business & Formal", style: "Business Professional", st: ["Classic"],
      occ: ["Work", "Interview"], season: ["Autumn", "Winter", "Spring"], palette: "Charcoal, light blue, navy, black",
      pieces: { top: p("dress-shirt", "blue"), outer: p("suit-jacket", "char"), bottom: p("dress-trousers", "char"), shoes: p("oxford-shoes", "black"), acc: [p("ties", "navy"), p("belts", "black"), p("watches", "grey")] },
      why: "Charcoal is the serious cousin of navy, slightly more severe. Light blue softens it and works with almost any skin tone. A navy tie sits in the same cool range as the shirt, so the whole outfit reads as one calm palette.",
      alts: ["White shirt for a more formal feel.", "Burgundy tie for more warmth.", "Dark brown shoes only if the dress code allows."]
    },
    {
      id: "interview-grey", n: "The Interview Outfit", cat: "Business & Formal", style: "Interview & Networking", st: ["Classic", "Smart casual"],
      occ: ["Interview", "Work"], season: ["Spring", "Autumn", "Winter", "Summer"], palette: "Mid grey, white, navy, black",
      pieces: { top: p("dress-shirt", "white"), outer: p("suit-jacket", "grey"), bottom: p("dress-trousers", "grey"), shoes: p("oxford-shoes", "black"), acc: [p("ties", "navy"), p("belts", "black"), p("watches", "brown")] },
      why: "An interview outfit should disappear: nobody should remember the clothes, only you. Grey is conservative and flattering, the white shirt is crisp, and the navy tie is calm. Check fit and polish the shoes, since neat and clean matter more than expensive.",
      alts: ["For a startup or a relaxed office, drop the tie and wear a navy blazer with chinos.", "In a finance setting, a navy suit is the stronger default.", "Always confirm the dress code with the recruiter if you can."]
    },
    {
      id: "business-casual-blazer", n: "Business Casual Blazer", cat: "Business & Formal", style: "Business Casual", st: ["Smart casual", "Classic"],
      occ: ["Work", "Interview", "Evening"], season: ["Spring", "Autumn", "Winter"], palette: "Navy, light blue, stone, brown",
      pieces: { top: p("oxford-shirt", "blue"), outer: p("blazer", "navy"), bottom: p("chinos", "tan"), shoes: p("loafers", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "The mix of a navy blazer, light blue oxford, stone chinos and brown loafers is the standard formula for business casual. Each piece is different from the others, so the outfit looks relaxed, but the colors are close enough to feel intentional. Brown leather in the belt and shoes ties the lower half together.",
      alts: ["Add a tie for a client meeting.", "Wear grey wool trousers for a cooler, sharper look.", "Swap loafers for brown derbies in colder weather."]
    },
    {
      id: "business-casual-knit", n: "Knit Over Shirt", cat: "Business & Formal", style: "Business Casual", st: ["Smart casual", "Old money"],
      occ: ["Work", "Evening"], season: ["Autumn", "Winter"], palette: "Camel, white, charcoal, brown",
      pieces: { top: p("sweater", "camel"), bottom: p("wool-trousers", "char"), shoes: p("derby-shoes", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "A fine knit worn over an oxford shirt (collar showing) gives you warmth and structure without a jacket. Camel against charcoal is a classic warm-cool contrast, and brown derbies pull the camel into the shoes. The texture of wool trousers and merino adds depth in a simple palette.",
      alts: ["A navy sweater with grey trousers is more conservative.", "Wear it under a blazer in very cold weather.", "Add a tie for a more formal office."]
    },
    {
      id: "smart-casual-polo", n: "Polo and Chinos", cat: "Business & Formal", style: "Smart Casual", st: ["Smart casual", "Old money"],
      occ: ["Casual", "Work", "Weekend", "Evening"], season: ["Spring", "Summer", "Autumn"], palette: "Navy, stone, brown",
      pieces: { top: p("polo-shirt", "navy"), bottom: p("chinos", "tan"), shoes: p("loafers", "brown"), acc: [p("belts", "brown"), p("watches", "grey"), p("sunglasses", "black")] },
      why: "A knitted polo takes the place of a shirt and keeps things relaxed. Navy and stone is a timeless pairing, and loafers raise the whole outfit one step above sneakers. The belt matches the loafers, which is the detail that makes it look put together.",
      alts: ["Add an unstructured blazer in the evening.", "Swap in white sneakers for a more casual day.", "Use tailored shorts in hot weather."]
    },
    {
      id: "smart-casual-turtleneck", n: "Turtleneck and Wool", cat: "Business & Formal", style: "Smart Casual", st: ["Minimal", "Smart casual", "Old money"],
      occ: ["Evening", "Work", "Formal"], season: ["Autumn", "Winter"], palette: "Black, charcoal, brown",
      pieces: { top: p("turtleneck", "black"), bottom: p("wool-trousers", "char"), shoes: p("chelsea-boots", "black"), acc: [p("belts", "black"), p("watches", "grey")] },
      why: "A fine turtleneck replaces both shirt and tie. Staying in dark tones makes it feel sleek, and the different textures (knit, wool, leather) stop it from looking flat. Chelsea boots keep the line clean, with no laces to interrupt it.",
      alts: ["Add a charcoal blazer for dinner.", "Cream turtleneck with grey trousers for a lighter look.", "Wear an overcoat on top for the cold."]
    },
    {
      id: "black-tie", n: "Black Tie", cat: "Business & Formal", style: "Formal Wear", st: ["Classic"],
      occ: ["Formal", "Evening"], season: ["Autumn", "Winter", "Spring", "Summer"], palette: "Black, white",
      pieces: { top: p("dress-shirt", "white"), outer: p("suit-jacket", "black"), bottom: p("dress-trousers", "black"), shoes: p("oxford-shoes", "black"), acc: [p("ties", "black"), p("pocket-squares", "white"), p("watches", "grey")] },
      why: "Black tie is a uniform: a black dinner jacket (tuxedo) with satin lapels, matching trousers, a white dress shirt, a black bow tie and black patent or highly polished shoes. The point is to look consistent and elegant, not original. The only place for personality is a white pocket square or cufflinks.",
      alts: ["A midnight navy dinner jacket is a traditional alternative.", "Replace the belt with side adjusters or a cummerbund.", "Always check the invitation: 'black tie' means a tuxedo, not a black suit."]
    },
    {
      id: "wedding-guest", n: "Wedding Guest", cat: "Business & Formal", style: "Formal Wear", st: ["Classic", "Old money"],
      occ: ["Formal", "Evening"], season: ["Spring", "Summer", "Autumn"], palette: "Mid grey, white, burgundy, brown",
      pieces: { top: p("dress-shirt", "white"), outer: p("suit-jacket", "grey"), bottom: p("dress-trousers", "grey"), shoes: p("monk-strap-shoes", "brown"), acc: [p("ties", "burg"), p("pocket-squares", "white"), p("belts", "brown"), p("watches", "brown")] },
      why: "A mid-grey suit is lighter and more festive than navy or charcoal, so it suits a daytime wedding. Brown monk straps and a burgundy tie add warmth. Wearing a suit that is clearly different from the groom's keeps you the right side of the line.",
      alts: ["A navy suit is a safe alternative.", "A light linen-blend suit for a summer wedding abroad.", "Avoid white, cream and anything close to the couple's colors."]
    },

    /* ---- Casual & Everyday ---- */
    {
      id: "minimal-casual", n: "Minimalist Casual", cat: "Casual & Everyday", style: "Minimalist Casual", st: ["Minimal"],
      occ: ["Casual", "Weekend", "Travel"], season: ["Spring", "Summer", "Autumn"], palette: "White, stone, grey",
      pieces: { top: p("t-shirt", "white"), bottom: p("chinos", "stone"), shoes: p("sneakers", "white"), acc: [p("watches", "black"), p("belts", "brown")] },
      why: "Minimalism is about fit and quality, not about owning less for its own sake. A heavy plain white tee, stone chinos and clean white sneakers work because the colors are close in tone, the lines are simple, and nothing is shouting. The leather strap and belt add one warm, natural note.",
      alts: ["Add a grey overshirt on cooler days.", "Black tee and black jeans for an evening version.", "Swap sneakers for minimal loafers."]
    },
    {
      id: "old-money", n: "Old Money", cat: "Casual & Everyday", style: "Old Money Style", st: ["Old money", "Classic"],
      occ: ["Casual", "Weekend", "Evening", "Work"], season: ["Spring", "Autumn", "Winter"], palette: "Cream, navy, tan, brown",
      pieces: { top: p("sweater", "cream"), outer: p("blazer", "navy"), bottom: p("chinos", "tan"), shoes: p("loafers", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "'Old money' style means quiet, well-made, classic clothing in natural fabrics: wool, cotton, cashmere, leather. The colors are muted and the logos absent. A navy blazer over a cream knit and tan chinos looks inherited rather than bought last week, and that is the aim.",
      alts: ["A polo or oxford shirt in place of the sweater.", "A camel overcoat in winter.", "Cord trousers in autumn."]
    },
    {
      id: "streetwear", n: "Streetwear", cat: "Casual & Everyday", style: "Streetwear", st: ["Streetwear"],
      occ: ["Casual", "Weekend"], season: ["Spring", "Autumn", "Winter"], palette: "Black, olive, grey",
      pieces: { head: p("baseball-cap", "black"), top: p("hoodie", "olive"), bottom: p("cargo-pants", "black"), shoes: p("sneakers", "grey"), acc: [p("watches", "black")] },
      why: "Streetwear plays with volume and layering. A relaxed hoodie sits against tapered cargo trousers, so the silhouette has shape and not just bulk. The palette is dark and earthy, with one accent (the olive hoodie), and the cap pulls the look together.",
      alts: ["Add a bomber jacket.", "Swap cargos for straight jeans.", "Use chunky sneakers for more volume at the foot."]
    },
    {
      id: "smart-everyday", n: "Smart Everyday", cat: "Casual & Everyday", style: "Smart Everyday Wear", st: ["Smart casual"],
      occ: ["Casual", "Work", "Weekend", "Evening"], season: ["Spring", "Autumn"], palette: "White, indigo, sand, brown",
      pieces: { top: p("oxford-shirt", "white"), bottom: p("jeans", "denim"), shoes: p("chukka-boots", "tan"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "An oxford shirt with dark jeans and suede chukkas is the easiest way to look well dressed in ten minutes. The shirt gives structure, the jeans relax it, and the chukkas sit between sneakers and dress shoes. Keep the belt and watch strap in the same brown.",
      alts: ["Add a navy blazer for dinner.", "Swap the shirt for a fine knit.", "Cuff the jeans once to show the boot."]
    },
    {
      id: "summer-casual", n: "Summer Casual", cat: "Casual & Everyday", style: "Summer Casual", st: ["Smart casual", "Minimal"],
      occ: ["Casual", "Weekend", "Travel", "Evening"], season: ["Summer"], palette: "Sky blue, cream, sand",
      pieces: { head: p("bucket-hat", "cream"), top: p("casual-shirt", "blue"), bottom: p("linen-pants", "cream"), shoes: p("loafers", "tan"), acc: [p("sunglasses", "black"), p("watches", "brown")] },
      why: "Light fabrics, light colors and room to breathe. Linen trousers and a light cotton shirt let air through, and tonal colors keep the look cool visually as well as physically. Wearing loafers with no socks (or no-show socks) keeps the line clean.",
      alts: ["Tailored chino shorts and a polo.", "A white linen shirt with sand trousers.", "Sandals for the beach."]
    },
    {
      id: "winter-casual", n: "Winter Casual", cat: "Casual & Everyday", style: "Winter Casual", st: ["Rugged", "Minimal"],
      occ: ["Casual", "Weekend", "Travel"], season: ["Winter"], palette: "Navy, grey, brown, rust",
      pieces: { head: p("beanie", "grey"), top: p("sweater", "navy"), outer: p("puffer-jacket", "black"), bottom: p("jeans", "navy"), shoes: p("leather-boots", "brown"), acc: [p("scarves", "rust"), p("watches", "black")] },
      why: "Winter casual is built in layers: a base shirt, a knit, and an insulating jacket. Keep the layers in the same cool family (navy, grey, black) and let one warm piece, the rust scarf, give life to the face. Leather boots handle wet streets.",
      alts: ["Swap the puffer for a wool overcoat.", "Wear a hoodie under the jacket.", "Add gloves in the same shade as the beanie."]
    },
    {
      id: "weekend", n: "Weekend Outfit", cat: "Casual & Everyday", style: "Weekend Outfits", st: ["Rugged", "Streetwear"],
      occ: ["Weekend", "Casual", "Travel"], season: ["Spring", "Autumn"], palette: "Denim, white, tan",
      pieces: { head: p("baseball-cap", "tan"), top: p("t-shirt", "white"), outer: p("denim-jacket", "denim"), bottom: p("chinos", "tan"), shoes: p("sneakers", "white"), acc: [p("sunglasses", "black")] },
      why: "A denim jacket over a white tee is the classic casual layer. To avoid a full denim outfit, the trousers are tan chinos rather than jeans. Everything is easy to pack and works from the morning to the evening.",
      alts: ["Dark jeans if you change the wash of the jacket.", "Add a grey sweatshirt for cooler days.", "Swap the cap for a beanie in cold weather."]
    },

    /* ---- Seasonal ---- */
    {
      id: "spring-trench", n: "Spring Trench", cat: "Seasonal", style: "Spring", st: ["Classic", "Smart casual"],
      occ: ["Work", "Casual", "Evening"], season: ["Spring"], palette: "Stone, navy, white, brown",
      pieces: { top: p("sweater", "navy"), outer: p("trench-coat", "tan"), bottom: p("chinos", "stone"), shoes: p("derby-shoes", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "Spring weather changes by the hour, so a trench coat does the job: light, water-resistant and smart. Navy knitwear adds a warm layer that you can take off, and stone chinos keep the palette soft. Brown derbies are sturdy enough for wet pavements.",
      alts: ["Swap the sweater for an oxford shirt in warmer weather.", "A light bomber when it is dry.", "Add a thin scarf in the morning."]
    },
    {
      id: "summer-polo", n: "Summer Heat", cat: "Seasonal", style: "Summer", st: ["Smart casual", "Minimal"],
      occ: ["Casual", "Weekend", "Travel"], season: ["Summer"], palette: "White, sand, navy",
      pieces: { top: p("polo-shirt", "white"), bottom: p("shorts", "tan"), shoes: p("sandals", "brown"), acc: [p("sunglasses", "black"), p("watches", "brown")] },
      why: "In real heat the aim is airflow and light reflection. A white piqué polo, tailored sand shorts that end above the knee, and leather sandals keep you cool and neat. A small number of colors stops it looking like a beach costume.",
      alts: ["Linen trousers in the evening.", "A camp-collar shirt in place of the polo.", "Loafers instead of sandals for dinner."]
    },
    {
      id: "autumn-layers", n: "Autumn Layers", cat: "Seasonal", style: "Autumn", st: ["Rugged", "Smart casual"],
      occ: ["Casual", "Work", "Weekend", "Evening"], season: ["Autumn"], palette: "Rust, black, charcoal, brown",
      pieces: { top: p("turtleneck", "rust"), outer: p("leather-jacket", "brown"), bottom: p("wool-trousers", "char"), shoes: p("chukka-boots", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "Autumn colors (rust, brown, olive) work because they echo the season. A fine turtleneck under a leather jacket gives warmth without bulk, and charcoal trousers anchor the warm tones. Chukkas keep the shoes light and easy.",
      alts: ["A bomber in place of leather.", "Olive overshirt for a softer look.", "Add a scarf when it gets colder."]
    },
    {
      id: "winter-overcoat", n: "Winter Overcoat", cat: "Seasonal", style: "Winter", st: ["Classic", "Old money"],
      occ: ["Work", "Formal", "Evening"], season: ["Winter"], palette: "Camel, charcoal, cream, black",
      pieces: { top: p("turtleneck", "cream"), outer: p("overcoat", "camel"), bottom: p("wool-trousers", "char"), shoes: p("chelsea-boots", "black"), acc: [p("scarves", "grey"), p("belts", "black"), p("watches", "grey")] },
      why: "A camel overcoat over a cream turtleneck and charcoal trousers is warm to look at and warm to wear. The coat does the visual work, so everything else is calm. Black boots and belt give the lower half enough weight to balance the light top.",
      alts: ["A navy or charcoal coat for a more conservative look.", "Put a suit under the coat for work.", "Add leather gloves."]
    },
    {
      id: "rainy-day", n: "Rainy Day", cat: "Seasonal", style: "Dressing for Weather", st: ["Smart casual", "Rugged"],
      occ: ["Work", "Casual", "Travel"], season: ["Spring", "Autumn"], palette: "Khaki, navy, brown",
      pieces: { top: p("sweater", "grey"), outer: p("trench-coat", "tan"), bottom: p("chinos", "navy"), shoes: p("leather-boots", "brown"), acc: [p("bags", "brown"), p("watches", "black")] },
      why: "For rain, choose fabrics and shoes that shed water: gabardine coat, leather boots with a rubber sole, dark trousers that hide splashes. Avoid suede and light colors at the hem. A grey sweater keeps the middle layer neutral.",
      alts: ["A waxed jacket instead of the trench.", "A compact umbrella in the bag.", "Wool trousers in cold rain."]
    },
    {
      id: "cold-snap", n: "Deep Cold", cat: "Seasonal", style: "Dressing for Weather", st: ["Rugged", "Minimal"],
      occ: ["Casual", "Travel", "Weekend"], season: ["Winter"], palette: "Black, charcoal, olive",
      pieces: { head: p("beanie", "char"), top: p("hoodie", "grey"), outer: p("puffer-jacket", "olive"), bottom: p("jeans", "black"), shoes: p("leather-boots", "black"), acc: [p("scarves", "char")] },
      why: "In deep cold, build three layers: a thin base, an insulating mid-layer (the hoodie), and a windproof, insulated shell. Cover the head and neck, because heat escapes there fast. Keep the colors dark and matched so that the bulk looks intentional.",
      alts: ["Merino base layer under everything.", "A wool overcoat for city work.", "Insulated boots for snow."]
    },
    {
      id: "layered-transition", n: "Layering Study", cat: "Seasonal", style: "Layering Techniques", st: ["Smart casual", "Classic"],
      occ: ["Work", "Casual", "Evening"], season: ["Autumn", "Spring"], palette: "Grey, white, navy, brown",
      pieces: { top: p("cardigan", "grey"), outer: p("overcoat", "navy"), bottom: p("chinos", "tan"), shoes: p("derby-shoes", "brown"), acc: [p("scarves", "burg"), p("belts", "brown")] },
      why: "Good layering follows two rules: go from thin to thick, and from tight to loose as you move outward. A shirt under a fine cardigan under an overcoat gives warmth in thin layers you can remove. Each layer should be a different texture but stay in the same color family.",
      alts: ["Replace the cardigan with a quarter-zip.", "Add a gilet in cooler weather.", "Remove the coat indoors and you still look finished."]
    },
    {
      id: "date-night", n: "Dinner and Drinks", cat: "Casual & Everyday", style: "Smart Everyday Wear", st: ["Smart casual", "Minimal"],
      occ: ["Evening", "Casual"], season: ["Autumn", "Winter", "Spring"], palette: "Black, navy, white, brown",
      pieces: { top: p("t-shirt", "black"), outer: p("blazer", "navy"), bottom: p("jeans", "black"), shoes: p("chelsea-boots", "brown"), acc: [p("belts", "brown"), p("watches", "brown")] },
      why: "A navy blazer lifts a simple tee and dark jeans into something that suits a restaurant. The dark palette is slimming, and brown Chelsea boots add warmth. It is relaxed but clearly considered.",
      alts: ["Swap the tee for a fine knit.", "Leather jacket for a more relaxed bar.", "Add a pocket square for a smarter room."]
    },
    {
      id: "airport", n: "Travel Day", cat: "Casual & Everyday", style: "Smart Everyday Wear", st: ["Minimal", "Smart casual"],
      occ: ["Travel", "Casual"], season: ["Spring", "Autumn", "Summer"], palette: "Grey, navy, white",
      pieces: { top: p("sweatshirt", "grey"), outer: p("bomber-jacket", "navy"), bottom: p("chinos", "navy"), shoes: p("sneakers", "white"), acc: [p("bags", "black"), p("watches", "black")] },
      why: "For travel you want comfort, easy layers and slip-off shoes, but you still want to look composed. A soft sweatshirt, a light jacket with zip pockets and stretch chinos handle temperature swings on the plane. Dark trousers hide creases and spills.",
      alts: ["Joggers in a smart, tapered cut for long flights.", "A packable puffer in winter.", "Slip-on loafers for easier security."]
    }
  ];
})();
