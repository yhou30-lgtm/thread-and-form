/* Style categories. Each page: id, group, n, line (one-sentence summary), intro, occ (occasions), pieces (item ids),
   tips, avoid, outfits (outfit ids). */
window.TF = window.TF || {};
TF.styles = [
  /* ---------------- BUSINESS & FORMAL ---------------- */
  {
    id: "business-professional", group: "Business & Formal", n: "Business Professional", line: "The suit and tie standard: sharp, conservative and correct.",
    intro: "Business professional is the most formal everyday dress code. It means a matching suit in a dark, plain color, a dress shirt, a tie and polished leather shoes. It is common in law, banking, consulting and in client-facing roles at traditional firms. The goal is to remove distraction: fit, grooming and polish matter more than any single item.",
    occ: ["Interviews at traditional firms", "Client meetings", "Court, banking, consulting", "Formal presentations"],
    pieces: ["suit-jacket", "dress-trousers", "dress-shirt", "ties", "oxford-shoes", "belts", "watches", "socks"],
    tips: ["Navy and charcoal are the core suit colors. Own one of each before anything else.", "Match your belt to your shoes in color and finish.", "Wear dress socks long enough to cover the calf when seated.", "Have the jacket sleeves and trouser hems tailored: it is the cheapest upgrade in the wardrobe.", "Keep shoes polished and heels in good repair."],
    avoid: ["A suit jacket and trousers from different suits.", "Wearing a tie with an oversized knot or a short blade.", "A shirt that bunches under the jacket."],
    outfits: ["navy-suit", "charcoal-suit", "interview-grey"]
  },
  {
    id: "business-casual", group: "Business & Formal", n: "Business Casual", line: "Tailored but relaxed: no tie, no matching suit.",
    intro: "Business casual keeps the structure of work clothes but loosens the rules. Typical pieces are a collared shirt or a fine knit, tailored trousers or chinos, leather shoes, and sometimes a blazer. It is the most common office dress code and the one people get wrong most often, usually by going too casual in fabric or too formal in cut.",
    occ: ["Most modern offices", "Internal meetings", "Informational interviews", "Networking events"],
    pieces: ["oxford-shirt", "blazer", "chinos", "wool-trousers", "sweater", "loafers", "derby-shoes", "belts"],
    tips: ["A navy blazer and a pair of grey trousers solve most days.", "Choose leather shoes over sneakers.", "Wear a collared shirt tucked in, or a knit with the collar showing.", "Keep colors simple: navy, grey, white, light blue, tan and brown."],
    avoid: ["Jeans with rips, athletic shoes or hoodies.", "A too-casual shirt (like a thin tee) with a blazer.", "Mixing formal trousers with clumpy casual shoes."],
    outfits: ["business-casual-blazer", "business-casual-knit"]
  },
  {
    id: "smart-casual", group: "Business & Formal", n: "Smart Casual", line: "Relaxed, put-together and not tied to an office.",
    intro: "Smart casual is a notch more relaxed than business casual. It is what you wear to dinner, a nice bar, a gallery or a social event where nobody expects a jacket but everyone expects effort. It lets you wear dark jeans, knitwear and clean sneakers or boots, as long as everything fits and is in good condition.",
    occ: ["Dinners and dates", "Relaxed workplaces", "Social events", "Travel"],
    pieces: ["polo-shirt", "oxford-shirt", "sweater", "turtleneck", "chinos", "jeans", "loafers", "chelsea-boots", "sneakers"],
    tips: ["Dark, plain denim is the one acceptable form of jeans.", "Knitwear is your friend: it adds polish without a tie.", "A single considered layer, such as an unstructured blazer, lifts the outfit.", "Keep sneakers clean and minimal."],
    avoid: ["Graphic tees and heavily distressed denim.", "Athletic sneakers.", "Wrinkled shirts or worn-out shoes."],
    outfits: ["smart-casual-polo", "smart-casual-turtleneck", "smart-everyday"]
  },
  {
    id: "formal-wear", group: "Business & Formal", n: "Formal Wear", line: "Weddings, galas and occasions that expect a suit at least.",
    intro: "Formal dress means a dark suit, a white or light shirt, a tie, and polished oxfords or similar. It sits between business professional and black tie. 'Formal' on an invitation usually means a dark suit; 'cocktail attire' is a step lighter; 'black tie' is a tuxedo.",
    occ: ["Weddings", "Formal dinners", "Funerals", "Awards ceremonies"],
    pieces: ["suit-jacket", "dress-trousers", "dress-shirt", "ties", "pocket-squares", "oxford-shoes", "monk-strap-shoes", "watches"],
    tips: ["Check the invitation for the exact dress code.", "Dark suits in the evening, lighter ones for daytime summer events.", "A white pocket square works with every suit.", "Black shoes with dark suits for evening, brown for daytime."],
    avoid: ["Wearing white or cream to a wedding.", "A rented suit that doesn't fit.", "Casual shoes."],
    outfits: ["wedding-guest", "navy-suit"]
  },
  {
    id: "black-tie", group: "Business & Formal", n: "Black Tie", line: "The tuxedo: a uniform with its own small rules.",
    intro: "Black tie is the formal evening dress code. It means a black or midnight-blue dinner jacket with satin or grosgrain lapels, matching trousers with a satin stripe, a white dress shirt (often with a pleated or marcella front), a black bow tie, and black patent or highly polished lace-up shoes. A white-collar shirt and a waistcoat or cummerbund can be added.",
    occ: ["Galas and charity dinners", "Opera and formal balls", "Some weddings", "Awards nights"],
    pieces: ["suit-jacket", "dress-trousers", "dress-shirt", "ties", "pocket-squares", "oxford-shoes"],
    tips: ["Wear a real bow tie that you tie yourself.", "Trousers should have no turn-ups and be held up by braces or side adjusters.", "Keep jewelry to cufflinks and a thin watch.", "A tuxedo is a good item to own if you attend several events a year."],
    avoid: ["A black business suit with a black tie.", "A pre-tied bow tie that looks flat.", "Brown or casual shoes."],
    outfits: ["black-tie"]
  },
  {
    id: "interview-networking", group: "Business & Formal", n: "Interview & Networking Outfits", line: "Look prepared, comfortable and appropriate to the room.",
    intro: "The right interview outfit depends on the industry. In finance, consulting and law, a dark suit is the baseline. In technology or creative fields, a blazer with chinos is often fine. For networking events, aim one step above what you expect the average person to wear. When in doubt, ask the recruiter about the dress code.",
    occ: ["Job and internship interviews", "Career fairs", "Networking dinners", "Informational chats"],
    pieces: ["suit-jacket", "blazer", "dress-shirt", "oxford-shirt", "dress-trousers", "chinos", "oxford-shoes", "derby-shoes", "bags"],
    tips: ["Dress for the job you want, in the setting you are in.", "Make sure everything is clean, pressed and fits well.", "Carry a simple leather or canvas folder or bag.", "Avoid strong fragrance and loud accessories.", "Try the whole outfit on days in advance and sit in it."],
    avoid: ["New, unbroken-in shoes on the day.", "Too casual for a finance interview.", "An ill-fitting borrowed suit."],
    outfits: ["interview-grey", "business-casual-blazer"]
  },
  {
    id: "office-everyday", group: "Business & Formal", n: "Office Everyday Wear", line: "A repeatable weekly uniform that works.",
    intro: "Most people wear a small rotation at work. The aim is to build a set of interchangeable pieces so that getting dressed takes two minutes. A good office wardrobe contains five shirts, three pairs of trousers, two knits, one blazer and two pairs of leather shoes, all in a shared palette.",
    occ: ["Five-day office weeks", "Hybrid work", "Client days"],
    pieces: ["oxford-shirt", "sweater", "chinos", "wool-trousers", "blazer", "loafers", "derby-shoes", "belts"],
    tips: ["Choose colors that all go together, so every shirt works with every trouser.", "Iron or steam on Sunday evening.", "Keep a spare tie and a pair of dress socks at the desk.", "Rotate shoes so they last longer."],
    avoid: ["Buying many different colors that do not mix.", "Wearing the same shoes every day.", "Letting shirts wear out at the collar."],
    outfits: ["business-casual-blazer", "business-casual-knit"]
  },

  /* ---------------- CASUAL & EVERYDAY ---------------- */
  {
    id: "minimalist-casual", group: "Casual & Everyday", n: "Minimalist Casual", line: "Few pieces, high quality, quiet colors.",
    intro: "Minimalist dressing relies on fit, fabric and a tight palette. The pieces are plain (no big logos or graphics) and cut cleanly. It is easier to build a wardrobe this way because everything goes with everything. Quality shows in the weight of the cotton, the way a knit holds its shape and the cleanliness of the lines.",
    occ: ["Daily wear", "Travel", "Weekends"],
    pieces: ["t-shirt", "sweatshirt", "chinos", "jeans", "sneakers", "watches"],
    tips: ["Stick to a palette of three or four colors.", "Choose heavier cotton and good knits.", "Make sure the fit is clean, not tight.", "Let one detail, such as a watch or boots, carry the interest."],
    avoid: ["Plain does not mean shapeless.", "Thin, see-through tees.", "Over-washed, faded blacks."],
    outfits: ["minimal-casual", "airport"]
  },
  {
    id: "old-money-style", group: "Casual & Everyday", n: "Old Money Style", line: "Quiet, classic and made to last.",
    intro: "Old money style takes its cue from classic British and American country-club and countryside dress: navy blazers, cashmere and merino knits, oxford shirts, polos, chinos, loafers, and tweed in winter. It prizes natural fabrics, muted colors, comfortable fit and the absence of visible logos.",
    occ: ["Dinners", "Weekends", "Country trips", "Relaxed offices"],
    pieces: ["blazer", "sweater", "polo-shirt", "oxford-shirt", "chinos", "loafers", "flat-cap", "belts", "watches"],
    tips: ["Choose natural fibers: wool, cotton, linen, cashmere.", "Stick to muted, earthy colors.", "Care for pieces so they last: brush wool, condition leather.", "Buy fewer, better things."],
    avoid: ["Visible logos.", "Trying to look 'rich' with flashy pieces.", "Dressing in a costume of the style."],
    outfits: ["old-money", "smart-casual-polo"]
  },
  {
    id: "streetwear-style", group: "Casual & Everyday", n: "Streetwear", line: "Relaxed, layered and shaped by sport and subculture.",
    intro: "Streetwear mixes sportswear, workwear and casual pieces. The silhouette is often relaxed, with oversized or boxy tops and tapered or wide trousers. The key skills are balancing volume (loose on top and slim at the bottom, or the reverse) and choosing a limited palette so the outfit looks designed.",
    occ: ["Casual days", "Campus", "Concerts", "Weekends"],
    pieces: ["hoodie", "sweatshirt", "cargo-pants", "jeans", "bomber-jacket", "baseball-cap", "sneakers", "beanie"],
    tips: ["Balance volume: if the top is large, the bottom should be tapered.", "Choose a palette of two or three colors.", "Pick one statement piece, such as sneakers or a jacket.", "Pay attention to fabric weight."],
    avoid: ["Too many logos at once.", "Baggy top and baggy trousers without shape.", "Dirty, creased sneakers."],
    outfits: ["streetwear", "weekend"]
  },
  {
    id: "smart-everyday-wear", group: "Casual & Everyday", n: "Smart Everyday Wear", line: "The sweet spot between casual and formal.",
    intro: "Smart everyday wear takes casual pieces and cleans them up: dark jeans, a good shirt or knit, boots or leather sneakers. It is what most people actually need on a normal day. The trick is to choose one slightly dressier item per outfit, such as a blazer, a pair of boots or an oxford shirt.",
    occ: ["Lectures and campus", "Dinner", "Dates", "Casual office"],
    pieces: ["oxford-shirt", "sweater", "jeans", "chukka-boots", "chelsea-boots", "blazer", "t-shirt"],
    tips: ["One dressy item lifts a casual outfit.", "Dark denim without distressing.", "Keep shoes clean and polished.", "Make sure everything is ironed or steamed."],
    avoid: ["Dressing down everything at once.", "Baggy or very stretched clothes.", "Worn-out shoes."],
    outfits: ["smart-everyday", "date-night", "airport"]
  },
  {
    id: "summer-casual-style", group: "Casual & Everyday", n: "Summer Casual", line: "Light fabrics, light colors, room to breathe.",
    intro: "Summer dressing is about staying cool without looking sloppy. Choose natural, breathable fabrics (cotton, linen, chambray), lighter colors and looser cuts, but keep the proportions clean. Footwear is the usual weak spot: loafers, clean sneakers or leather sandals all work.",
    occ: ["Holidays", "Beach days", "Summer dinners", "Weekends"],
    pieces: ["polo-shirt", "casual-shirt", "linen-pants", "shorts", "loafers", "sandals", "sunglasses", "bucket-hat"],
    tips: ["Choose linen and cotton over polyester.", "Light colors reflect heat.", "Tailored shorts that end above the knee.", "Keep feet well cared for if you wear sandals."],
    avoid: ["Gym shorts in town.", "Vests and flip-flops in the city.", "Dark heavy fabrics in the heat."],
    outfits: ["summer-casual", "summer-polo"]
  },
  {
    id: "winter-casual-style", group: "Casual & Everyday", n: "Winter Casual", line: "Warm, textured and in layers.",
    intro: "Winter casual is about warmth and texture. Wool, flannel, corduroy and leather are the key materials. Layer thin pieces rather than one thick one, and let one or two items carry the color.",
    occ: ["Cold weekends", "Campus", "Casual offices", "Travel"],
    pieces: ["sweater", "puffer-jacket", "overcoat", "jeans", "leather-boots", "beanie", "scarves"],
    tips: ["Layer thin to thick.", "Choose wool and merino over cotton for warmth.", "Waterproof boots matter.", "Keep a hat and scarf in the same palette."],
    avoid: ["Cotton only layers that get cold when damp.", "Thin canvas shoes.", "Bulky layers that restrict movement."],
    outfits: ["winter-casual", "cold-snap"]
  },
  {
    id: "weekend-outfits", group: "Casual & Everyday", n: "Weekend Outfits", line: "Easy, comfortable and still considered.",
    intro: "Weekend dress is for comfort and activity, but it can still look intentional. Build around a few reliable combinations: tee, overshirt, jeans, sneakers. If the clothes fit well and are clean, a relaxed outfit still looks smart.",
    occ: ["Errands", "Brunch", "Walks", "Casual meetups"],
    pieces: ["t-shirt", "denim-jacket", "bomber-jacket", "chinos", "jeans", "sneakers", "baseball-cap"],
    tips: ["Build a few combinations you can repeat.", "Keep shoes clean.", "Have one jacket you love.", "Layer for temperature changes."],
    avoid: ["Gym clothes as default.", "Wearing worn-out items out of habit."],
    outfits: ["weekend", "minimal-casual", "streetwear"]
  },

  /* ---------------- SEASONAL ---------------- */
  {
    id: "spring", group: "Seasonal", n: "Spring", line: "Changeable weather, lighter layers.",
    intro: "Spring is the season of unpredictable weather, so you need layers that can be added or removed. Lighter jackets (trench, bomber, denim), light knits, and fabrics like cotton and fine wool all work. Colors can start to lighten.",
    occ: ["Commuting", "Weekend walks", "Spring weddings"],
    pieces: ["trench-coat", "bomber-jacket", "denim-jacket", "sweater", "chinos", "derby-shoes"],
    tips: ["Carry or wear a light water-resistant layer.", "Switch from heavy wool to light wool and cotton.", "Bring in softer colors: stone, sky blue, olive.", "Keep waterproof shoes for showers."],
    avoid: ["Putting away the winter coat too early.", "Suede in the rain."],
    outfits: ["spring-trench", "weekend"]
  },
  {
    id: "summer", group: "Seasonal", n: "Summer", line: "Stay cool, stay neat.",
    intro: "Summer dressing prioritises breathability and sun protection. Cotton, linen and light wool are the key fabrics. Lighter colors reflect heat, and loose but tailored cuts allow airflow. Accessories such as sunglasses and a hat do real work.",
    occ: ["Holidays", "Outdoor events", "Weddings", "Beach"],
    pieces: ["polo-shirt", "linen-pants", "shorts", "loafers", "sandals", "sunglasses", "bucket-hat"],
    tips: ["Wear natural fibers.", "Choose light colors.", "Bring a light layer for air-conditioned rooms.", "Apply sunscreen."],
    avoid: ["Heavy, dark fabrics.", "Synthetic shirts that trap sweat."],
    outfits: ["summer-polo", "summer-casual"]
  },
  {
    id: "autumn", group: "Seasonal", n: "Autumn", line: "Texture, depth and warm tones.",
    intro: "Autumn is the best season for menswear. Heavier fabrics return: wool, tweed, corduroy, flannel, leather. The color palette shifts to earthy tones such as rust, olive, brown and burgundy. It is the ideal time for layering.",
    occ: ["Work", "Campus", "Weekends", "Evenings"],
    pieces: ["turtleneck", "leather-jacket", "wool-trousers", "chukka-boots", "cardigan", "overcoat", "scarves"],
    tips: ["Build outfits around texture.", "Introduce warm earthy colors.", "Layer thin pieces.", "Boots return."],
    avoid: ["Over-layering in mild weather.", "Wearing summer colors with winter fabrics."],
    outfits: ["autumn-layers", "layered-transition"]
  },
  {
    id: "winter", group: "Seasonal", n: "Winter", line: "Warmth first, but not at the cost of shape.",
    intro: "In winter, a good coat and good shoes matter more than anything else. An overcoat looks smart over almost everything, while a puffer is practical for the harshest days. Choose wool, cashmere and merino for warmth, and use scarves and hats to cover the head and neck.",
    occ: ["Commuting", "Holiday events", "Winter travel"],
    pieces: ["overcoat", "puffer-jacket", "turtleneck", "wool-trousers", "chelsea-boots", "beanie", "scarves"],
    tips: ["Invest in one good coat.", "Wear merino as a base layer.", "Choose waterproof, grippy shoes.", "Cover the head, neck and hands."],
    avoid: ["Cotton-only layers.", "Slippery soles.", "Skipping gloves."],
    outfits: ["winter-overcoat", "cold-snap", "winter-casual"]
  },
  {
    id: "layering", group: "Seasonal", n: "Layering Techniques", line: "Thin, textured layers you can add and remove.",
    intro: "Good layering is a system. You choose a base layer for comfort, a middle layer for insulation and an outer layer for wind and weather. Each layer should be thin enough to fit under the next, and each should differ in texture or tone so the outfit has depth.",
    occ: ["Any cool-weather day", "Variable climates", "Travel"],
    pieces: ["t-shirt", "oxford-shirt", "sweater", "cardigan", "blazer", "overcoat", "scarves"],
    tips: ["Go from thin to thick, and from fitted to loose as you move outward.", "Let the collar of a shirt show above a knit.", "Vary textures (cotton, wool, leather).", "Keep layers in related colors.", "Make sure the outer layer fits over the inner ones without pulling."],
    avoid: ["Too many bulky layers.", "Layers of different lengths that clash at the hem.", "A tight jacket over a thick sweater."],
    outfits: ["layered-transition", "autumn-layers"]
  },
  {
    id: "weather", group: "Seasonal", n: "Dressing for Weather", line: "Choose fabrics and shoes for the conditions.",
    intro: "Weather decides which fabrics and shoes make sense. In rain, you want water-resistant coats, dark trousers and leather shoes with rubber soles. In wind, tightly woven fabrics. In cold, insulation and a covered head and neck. In heat, breathable natural fibers.",
    occ: ["Rain", "Snow", "Wind", "Heat"],
    pieces: ["trench-coat", "puffer-jacket", "leather-boots", "linen-pants", "beanie", "sunglasses"],
    tips: ["Check the forecast the night before.", "Carry a compact umbrella.", "Choose shoes with grip in snow and ice.", "Keep a spare pair of socks in the bag."],
    avoid: ["Suede in wet weather.", "Light trousers in rain.", "Cotton in heavy cold."],
    outfits: ["rainy-day", "cold-snap", "summer-polo"]
  }
];

/* ---------------- Wardrobe essentials (checklist) ---------------- */
TF.essentials = [
  { g: "Tops", items: [
    ["white-oxford", "White oxford or dress shirt", "oxford-shirt"], ["blue-oxford", "Light blue oxford shirt", "oxford-shirt"], ["white-tee", "Plain white t-shirt", "t-shirt"],
    ["navy-polo", "Navy polo", "polo-shirt"], ["merino-crew", "Merino crew-neck sweater (navy or grey)", "sweater"], ["turtleneck", "Fine-knit turtleneck", "turtleneck"], ["sweatshirt", "Grey sweatshirt or hoodie", "sweatshirt"] ] },
  { g: "Outerwear", items: [
    ["navy-blazer", "Navy blazer", "blazer"], ["navy-suit", "Navy suit", "suit-jacket"], ["charcoal-suit", "Charcoal suit", "suit-jacket"], ["overcoat", "Wool overcoat", "overcoat"],
    ["trench", "Trench or water-resistant coat", "trench-coat"], ["casual-jacket", "Casual jacket (bomber, denim or leather)", "bomber-jacket"] ] },
  { g: "Bottoms", items: [
    ["grey-trousers", "Grey wool trousers", "wool-trousers"], ["chinos-stone", "Stone or khaki chinos", "chinos"], ["chinos-navy", "Navy chinos", "chinos"], ["dark-jeans", "Dark indigo jeans", "jeans"], ["dress-trousers", "Dress trousers (for suit separates)", "dress-trousers"] ] },
  { g: "Shoes", items: [
    ["black-oxford", "Black oxfords", "oxford-shoes"], ["brown-derby", "Brown derbies or loafers", "derby-shoes"], ["white-sneakers", "Clean white leather sneakers", "sneakers"], ["boots", "Chelsea or chukka boots", "chelsea-boots"] ] },
  { g: "Accessories", items: [
    ["black-belt", "Black leather belt", "belts"], ["brown-belt", "Brown leather belt", "belts"], ["watch", "A simple watch", "watches"], ["ties", "Two ties (navy and burgundy)", "ties"], ["dress-socks", "Dress socks in navy and charcoal", "socks"], ["scarf", "A wool scarf", "scarves"], ["bag", "A good bag", "bags"], ["sunglasses", "Sunglasses", "sunglasses"] ] }
];
