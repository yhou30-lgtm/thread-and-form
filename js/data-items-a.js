/* Encyclopedia, part A: headwear, tops, outerwear.
   Fields: id, n name, g group, slot, col default color, o occasions, s seasons, st styles,
   what, hist, vars, when, match, colors, fit, mist */
window.TF = window.TF || {};
TF.itemsA = [
  /* ---------------- HEADWEAR ---------------- */
  {
    id: "baseball-cap", n: "Baseball Cap", g: "Headwear", slot: "head", col: "#1B2433",
    o: ["Casual", "Weekend", "Travel"], s: ["Spring", "Summer", "Autumn"], st: ["Streetwear", "Minimal", "Rugged"],
    what: "A soft, rounded cap with a curved brim in front, usually six panels joined at a button on top. The back closes with a strap, snap or elastic. It is the most casual hat in a wardrobe.",
    hist: "It takes its name from the cap worn by baseball players, which became everyday clothing through the 20th century as team and brand logos spread.",
    vars: ["Dad cap: unstructured, low crown, curved brim, usually plain cotton.", "Structured snapback: stiffer front, flat or slightly curved brim, often with a logo.", "Fitted cap: sized to the head, no adjuster.", "Washed or waxed cotton versions that look softer and more grown-up than synthetic ones."],
    when: "Weekends, errands, travel, sport and sunny days. It does not belong at work, at dinner in a smart restaurant, or with tailoring.",
    match: "Works with t-shirts, hoodies, bomber and denim jackets, jeans and sneakers. For a cleaner look, pair a plain navy or olive cap with a simple sweatshirt and chinos.",
    colors: "Navy, black, olive, stone and washed khaki are the easiest. Pick cotton twill or wool blend over shiny polyester.",
    fit: "The crown should sit snugly without leaving a mark. The brim should end roughly at the brow, not tilt up to the sky. Adjust the strap so the cap does not float above the ears.",
    mist: ["Wearing a logo-heavy cap with already busy clothes.", "A flat, stiff brim worn perfectly straight with a smart jacket.", "Keeping the sticker on the brim."]
  },
  {
    id: "beanie", n: "Beanie", g: "Headwear", slot: "head", col: "#7A5C43",
    o: ["Casual", "Weekend", "Travel"], s: ["Autumn", "Winter"], st: ["Streetwear", "Minimal", "Rugged"],
    what: "A close-fitting knitted hat with no brim. It is a practical piece of cold-weather dress that doubles as a style accent.",
    hist: "Knitted caps of this general shape have been worn by workers and sailors for generations, which is why the style reads as practical and unfussy.",
    vars: ["Cuffed beanie: folded brim, sits at the forehead.", "Slouchy beanie: longer crown that falls behind the head.", "Fisherman beanie: short, sits above the ears.", "Merino or cashmere versions, which look more refined than acrylic."],
    when: "Cold weather, outdoors, weekends and travel. Thin merino beanies also work with a plain overcoat for a casual commute.",
    match: "Pairs with overcoats, puffer and bomber jackets, scarves and boots. Match the beanie to the scarf or the coat, not to both.",
    colors: "Charcoal, navy, camel, oatmeal and forest green. Natural fibers (wool, merino, cashmere) hold shape and look better than shiny acrylic.",
    fit: "It should cover the tops of the ears and sit snug without squeezing. A cuffed beanie should lie flat, not ride up the head.",
    mist: ["Pulling it over the eyebrows.", "Wearing it with a suit.", "A cheap acrylic that bobbles after a few wears."]
  },
  {
    id: "fedora", n: "Fedora", g: "Headwear", slot: "head", col: "#CDBFA9",
    o: ["Casual", "Evening", "Formal"], s: ["Spring", "Autumn", "Summer"], st: ["Classic", "Old money"],
    what: "A felt hat with a pinched crown, a lengthwise crease and a medium brim, finished with a ribbon band. It is the best known of the traditional men's hats.",
    hist: "The fedora became a mainstream man's hat in the early 20th century and was a normal part of a business wardrobe for decades. It is now a deliberate, characterful choice.",
    vars: ["Wool felt for cooler months.", "Straw or paper straw for summer, often called a Panama-style fedora.", "Trilby: a fedora with a shorter, angled brim.", "Pork pie: a flat top with a short brim, a different shape."],
    when: "Smart casual and evening in cooler weather, or on a summer day in straw. It suits confident dressers and works best when the rest of the outfit is simple.",
    match: "A camel or grey overcoat, a dark sweater, tailored trousers and leather shoes. In straw, pair with a linen shirt and light trousers.",
    colors: "Grey, charcoal, brown and tan in felt. Natural or sand in straw. A ribbon in a slightly darker shade of the hat is the safest.",
    fit: "It should sit just above the ears and eyebrows, with the brim level or very slightly down at the front. A brim that is too wide for a small face looks like a costume.",
    mist: ["Wearing it as a gimmick with a loud outfit.", "Sizing too large so it sits on the ears.", "Pairing felt with shorts and a t-shirt."]
  },
  {
    id: "bucket-hat", n: "Bucket Hat", g: "Headwear", slot: "head", col: "#3B3B3B",
    o: ["Casual", "Weekend", "Travel"], s: ["Spring", "Summer"], st: ["Streetwear", "Minimal"],
    what: "A soft, brimmed hat with a short, sloping brim all the way around and a crown that looks like an upturned bucket. It folds flat, so it is easy to pack.",
    hist: "Bucket hats started as practical sun and rain hats and have come in and out of fashion, now mostly through streetwear.",
    vars: ["Cotton or canvas for sun.", "Nylon or waxed cotton for rain.", "Corduroy or wool for cooler weather.", "Reversible versions."],
    when: "Summer days, festivals, travel, beach or park. It is distinctly casual.",
    match: "T-shirts, camp-collar shirts, shorts, light jackets and sneakers. Keep the rest of the outfit quiet so the hat does not dominate.",
    colors: "Black, olive, stone, navy and washed denim. Avoid loud prints unless the rest is plain.",
    fit: "It should sit lightly on the head with the brim just above the eyebrows. Too small and it looks like a toy, too big and it falls over the eyes.",
    mist: ["Wearing it with tailoring.", "Choosing a printed bucket hat and a printed shirt together.", "A brim that droops so far it hides the eyes."]
  },
  {
    id: "flat-cap", n: "Flat Cap", g: "Headwear", slot: "head", col: "#6B6358",
    o: ["Casual", "Weekend"], s: ["Autumn", "Winter", "Spring"], st: ["Classic", "Old money", "Rugged"],
    what: "A rounded, low-profile cap with a short stiff brim at the front, traditionally in wool or tweed. It is sometimes called an ivy cap, newsboy or driver's cap depending on the cut.",
    hist: "Wool caps of this type have long been worn in Britain and Ireland, and the shape became a classic of casual countryside dress.",
    vars: ["Flat cap: a tapered, low crown that lies flat against the head.", "Newsboy or baker boy: fuller, panelled crown with a button on top.", "Ivy cap: slimmer, with the brim stitched to the crown.", "Driver's cap: lower, usually in leather or cotton."],
    when: "Autumn and winter weekends, countryside and city walks, casual dinners. It suits a classic or heritage outfit.",
    match: "A tweed or wool jacket, a knitted sweater, cord trousers or chinos, and brown boots. It is a natural partner for a waxed jacket or a wool overcoat.",
    colors: "Grey herringbone, brown tweed, navy and charcoal. Keep the pattern subtle if the jacket has one too.",
    fit: "It should sit level and snug, with the brim just above the brow. The crown should not balloon out over the ears.",
    mist: ["Pairing a tweed cap with a tweed jacket in the same pattern.", "Tilting it back so the brim points up.", "Wearing it with streetwear and ending up with a costume look."]
  },

  /* ---------------- TOPS ---------------- */
  {
    id: "t-shirt", n: "T-shirt", g: "Tops", slot: "top", col: "#E9E5DC",
    o: ["Casual", "Weekend", "Travel"], s: ["Spring", "Summer", "Autumn"], st: ["Minimal", "Streetwear", "Rugged"],
    what: "A short-sleeved, collarless knit top, usually cotton jersey, with a crew or V neck. It is the base of most casual outfits.",
    hist: "Once underwear for soldiers and workers, it became ordinary outerwear in the mid 20th century and has stayed there.",
    vars: ["Crew neck: the standard, with a neat ribbed collar.", "V-neck: shows a little more neck, useful under open shirts.", "Pocket tee: a chest pocket adds a work-wear feel.", "Heavyweight cotton: thicker, holds shape better than thin jersey.", "Long-sleeve tee."],
    when: "Everyday casual, weekends, travel, and as a layer under shirts and jackets. Not for business or formal events.",
    match: "A plain tee works with almost everything: jeans, chinos, shorts, a bomber, a blazer for a casual evening look. Keep the tee plain if the rest is busy.",
    colors: "White, grey marl, navy, black and olive. Heavier cotton in plain colors looks more expensive than printed thin cotton.",
    fit: "Shoulder seams should sit on the shoulder bone. The body should skim the torso without clinging. The hem should end about halfway down the zip of your trousers, and sleeves should end mid-biceps.",
    mist: ["Too long, so it hangs past the hips.", "Sleeves that are tight like bandages or flapping to the elbow.", "A stretched, yellowed collar.", "A white tee thin enough to show the skin."]
  },
  {
    id: "polo-shirt", n: "Polo Shirt", g: "Tops", slot: "top", col: "#1B2433",
    o: ["Casual", "Weekend", "Work"], s: ["Spring", "Summer", "Autumn"], st: ["Smart casual", "Classic", "Old money"],
    what: "A knitted shirt with a soft turn-down collar and a short button placket at the neck, usually short-sleeved, in piqué or jersey cotton.",
    hist: "The style comes from sports shirts worn for tennis and polo in the early 20th century. René Lacoste is the best known name behind its popularity, with a tennis shirt in the 1920s and 30s.",
    vars: ["Piqué polo: textured, breathable, the classic.", "Jersey polo: smoother, drapes more.", "Knit polo: fine-gauge, looks closer to a dress shirt.", "Long-sleeved polo for cooler weather."],
    when: "Smart casual and relaxed workplaces, golf, summer dinners and weekends. A step above a t-shirt, a step below an oxford shirt.",
    match: "Chinos, tailored shorts, light trousers, loafers or clean sneakers. Under an unstructured blazer, a fine knit polo is a good summer alternative to a shirt.",
    colors: "Navy, white, grey, forest and muted tones. Solid colors are the safest; fine stripes are also classic.",
    fit: "The collar should lie flat, the placket should sit centred, and the sleeves should end mid-biceps. The shirt should not pull across the chest or flap at the waist.",
    mist: ["Popping the collar.", "Collar that curls because it is cheap or washed too hot.", "Oversized logos.", "Tucking in a short-hem sports polo with a belt."]
  },
  {
    id: "oxford-shirt", n: "Oxford Shirt", g: "Tops", slot: "top", col: "#7C9CC0",
    o: ["Work", "Casual", "Weekend", "Interview"], s: ["Spring", "Autumn", "Summer", "Winter"], st: ["Smart casual", "Classic", "Old money"],
    what: "A shirt in oxford cloth, a thick, slightly textured cotton basket weave that is softer and sturdier than poplin. It is most often seen with a button-down collar.",
    hist: "The button-down collar is often linked to polo players who wanted collars that would not flap, and the style was later taken up widely in American dress.",
    vars: ["Button-down collar (OCBD): the classic, casual and versatile.", "Spread collar oxford: slightly dressier.", "Pinpoint oxford: finer and smoother, close to a dress shirt.", "Royal oxford: a dressier, finer weave."],
    when: "Business casual and smart casual, weekends, and with a blazer or sweater. A strong choice for interview or networking outfits when the dress code is not formal.",
    match: "Chinos, wool trousers, jeans, a navy blazer, a crew-neck sweater, loafers or derbies. It also goes under a sweater with the collar showing.",
    colors: "White and light blue are the foundations. Pink, stripes and gingham are classic accents. Grey and navy oxford are good in autumn.",
    fit: "Shoulder seams on the shoulder bone, sleeves ending at the wrist bone, and a body that skims the torso. Tuck or untuck only if the hem is long enough: it should cover the seat when tucked in and not go past the middle of the pocket when untucked.",
    mist: ["Wearing it with a tie and a suit when a smoother dress shirt would look sharper.", "A collar that has lost its roll.", "Untucked with a hem that is too long.", "Skipping the iron altogether on a business day."]
  },
  {
    id: "dress-shirt", n: "Dress Shirt", g: "Tops", slot: "top", col: "#E9E5DC",
    o: ["Work", "Formal", "Interview", "Evening"], s: ["Spring", "Summer", "Autumn", "Winter"], st: ["Classic", "Old money"],
    what: "A tailored shirt in fine cotton poplin, twill or herringbone, with a structured collar and cuffs, designed to be worn under a jacket and often with a tie.",
    hist: "Its structure descends from the white linen shirts that were underwear and a sign of status, which is why white is still the formal standard.",
    vars: ["Spread collar: wider, takes a larger tie knot.", "Point collar: narrower, classic.", "Button cuff or French cuff (double cuff, for cufflinks).", "White, light blue, fine stripes and subtle checks.", "Tuxedo shirt: pleated or marcella front, for black tie."],
    when: "Business professional, interviews, weddings, formal events. It is the correct choice for a suit, with or without a tie.",
    match: "A suit, dress trousers, a tie in a contrasting texture, oxford or derby shoes and a matching belt. With the tie off and the top button undone, it also works with a blazer.",
    colors: "White first, then light blue. Fine blue and white stripes, and pale grey, come next. Use poplin or twill in a heavy enough cotton that it is not see-through.",
    fit: "Collar should allow one finger between neck and fabric. Shoulders on the bone, cuffs just touching the wrist bone, and about a centimeter of cuff showing below the jacket sleeve. The body should be tailored, not billowing.",
    mist: ["Collar too loose so the tie gaps.", "Wearing a white undershirt that shows through.", "Cuffs that disappear under the jacket sleeve.", "A short shirt that pulls out when you sit."]
  },
  {
    id: "casual-shirt", n: "Casual Shirt", g: "Tops", slot: "top", col: "#6B7A5A",
    o: ["Casual", "Weekend", "Evening", "Travel"], s: ["Spring", "Summer", "Autumn"], st: ["Smart casual", "Rugged", "Minimal"],
    what: "A relaxed button-up in flannel, chambray, linen, camp-collar, or patterned cotton, made to be worn without a tie or jacket.",
    hist: "It descends from work shirts and holiday shirts. Chambray and flannel come from workwear, camp collars from leisure wear.",
    vars: ["Chambray: a light denim-like cotton.", "Flannel: brushed cotton or wool, warm, usually checked.", "Linen: for heat, naturally crinkled.", "Camp-collar (Cuban collar): open, flat collar, worn untucked.", "Overshirt: heavier, worn as a light jacket."],
    when: "Weekends, evenings out, travel, and relaxed offices. Camp-collar and linen are good for summer evenings.",
    match: "Jeans, chinos, shorts, sneakers, loafers. Leave it open over a t-shirt as a light layer, or buttoned alone. Try a navy linen shirt with stone trousers.",
    colors: "Chambray blue, olive, rust, navy and soft stripes. Keep patterns scaled to the occasion: bold prints belong in warm holiday settings.",
    fit: "Shoulders on the bone and a body slightly looser than a dress shirt. If untucked, the hem should end around the middle of the trouser fly.",
    mist: ["Tucking in a shirt that was cut to be worn untucked.", "Wearing a loud print with a patterned bottom.", "Leaving too many buttons open without a reason."]
  },
  {
    id: "sweater", n: "Sweater", g: "Tops", slot: "top", col: "#CDBFA9",
    o: ["Work", "Casual", "Weekend", "Evening"], s: ["Autumn", "Winter", "Spring"], st: ["Smart casual", "Classic", "Old money", "Minimal"],
    what: "A knitted top, usually with a crew or V neck, in wool, merino, cashmere, cotton or blends. It is the main warm mid-layer.",
    hist: "Knitwear was practical dress for fishermen and sportsmen, and each region developed its own stitches and patterns.",
    vars: ["Crew neck: versatile, can be worn over a shirt collar.", "V-neck: better with a tie.", "Shetland: rougher, textured wool, rugged.", "Merino: fine, smooth, easy to layer.", "Cable-knit: textured, heritage look.", "Quarter-zip."],
    when: "Work (merino over a shirt), casual days, weekends, and cool evenings. The finest knits look at home in smart casual dress.",
    match: "Under a blazer or overcoat, over an oxford shirt, with chinos, wool trousers or jeans. Let a shirt collar show at the neck for a classic layered look.",
    colors: "Navy, grey, camel, oatmeal and forest. Choose texture or color, not both, and let the knit do the work.",
    fit: "Shoulder seams on the shoulder, body trim so it does not bulk under a coat, sleeves to the wrist bone, and the hem sitting at the belt line. Knits should not cling.",
    mist: ["Too baggy, so it swamps a jacket.", "Pilling and stretched cuffs.", "A cheap acrylic that sweats.", "Choosing a thick knit when you will wear it under a fitted blazer."]
  },
  {
    id: "cardigan", n: "Cardigan", g: "Tops", slot: "top", col: "#3B3B3B",
    o: ["Casual", "Work", "Weekend", "Evening"], s: ["Autumn", "Winter", "Spring"], st: ["Old money", "Classic", "Minimal"],
    what: "A knitted sweater that opens down the front with buttons or a zip. It sits somewhere between a sweater and a jacket.",
    hist: "The cardigan is named after a 19th-century British officer who is said to have popularized the knitted jacket, and the name stuck.",
    vars: ["Button-front cardigan: the classic.", "Shawl-collar cardigan: soft rolled collar, cozy.", "Zip cardigan: sportier.", "Fine-gauge merino for layering under a jacket.", "Chunky knit for outer wear at home."],
    when: "Smart casual and relaxed offices, dinners, travel. A fine cardigan can replace a blazer for a softer, comfortable look.",
    match: "Over an oxford shirt or a tee, with chinos, wool trousers or dark jeans, and loafers, derbies or clean sneakers. Wear it buttoned and untucked.",
    colors: "Charcoal, navy, camel, brown and forest. Pick plain knits, and keep the shirt underneath simple.",
    fit: "Close through the shoulders, with the hem at the belt line. When buttoned, it should lie flat across the stomach without pulling the buttons.",
    mist: ["Buttoning it too high or leaving it hanging open and baggy.", "Wearing a long, shapeless one that reaches the thigh.", "Choosing a loud pattern that looks like a costume."]
  },
  {
    id: "turtleneck", n: "Turtleneck", g: "Tops", slot: "top", col: "#E9E5DC",
    o: ["Casual", "Evening", "Work", "Formal"], s: ["Autumn", "Winter"], st: ["Minimal", "Old money", "Classic"],
    what: "A knitted top with a high, close-fitting collar that folds over or stands up around the neck. A fine-gauge version is a sleek alternative to a shirt and tie.",
    hist: "It started as practical cold-weather sportswear and later became a staple of smart, understated dress.",
    vars: ["Roll neck (UK) or turtleneck: collar folds over.", "Mock neck: shorter collar that stands up.", "Fine merino: thin enough to wear under a blazer.", "Chunky knit: casual and warm.", "Zip-neck variants."],
    when: "Cold-weather dinners, relaxed offices, evenings out, and as a dress shirt alternative under a blazer or overcoat.",
    match: "A navy or charcoal blazer, wool trousers, a long overcoat, Chelsea boots or loafers. Keep trousers and shoes simple so the neck is the feature.",
    colors: "Black, charcoal, navy, cream and camel. A tone-on-tone outfit in one color family looks refined.",
    fit: "The collar should sit close without choking, with the fold lying neatly. The body should be trim, not baggy, so it can sit under a jacket.",
    mist: ["A collar that is too tight.", "Thick knit under a fitted blazer, creating bulk.", "Wearing it with a loud scarf and a necklace, which clutters the neck."]
  },
  {
    id: "hoodie", n: "Hoodie", g: "Tops", slot: "top", col: "#6B7A5A",
    o: ["Casual", "Weekend", "Travel"], s: ["Autumn", "Winter", "Spring"], st: ["Streetwear", "Minimal"],
    what: "A thick cotton or fleece-backed sweatshirt with a hood, usually a kangaroo pocket and a drawstring. It is warm, relaxed and decidedly casual.",
    hist: "It began as practical sportswear and workwear and later became a symbol of street and youth fashion.",
    vars: ["Pullover hoodie: the standard.", "Zip hoodie: easy to layer under a jacket.", "Heavyweight (400gsm and up) versions with a structured look.", "Oversized and boxy streetwear cuts."],
    when: "Weekends, campus, travel, gym and errands. Not for work, interviews, or smart dinners.",
    match: "Jeans, joggers, cargo pants, sneakers and a cap. A zip hoodie works under a bomber, denim jacket or puffer. Pick one statement piece, not three.",
    colors: "Black, grey marl, navy, olive, bone. Plain, heavy hoodies look better than ones covered in graphics.",
    fit: "Shoulders slightly relaxed, body not so long that it covers the hips. Cuffs and hem should hug rather than flap.",
    mist: ["Wearing a thin, pilled hoodie with a blazer.", "A hood that lies flat because the fabric is limp.", "Pairing a big hoodie with big baggy trousers and no shape at all."]
  },
  {
    id: "sweatshirt", n: "Sweatshirt", g: "Tops", slot: "top", col: "#8E3B2F",
    o: ["Casual", "Weekend", "Travel"], s: ["Autumn", "Spring", "Winter"], st: ["Streetwear", "Minimal", "Rugged"],
    what: "A crew-neck, long-sleeved pullover in cotton jersey with a soft brushed back. It has no hood and a cleaner line than a hoodie.",
    hist: "Created for athletes who needed something warm and durable, it moved into everyday dress through college and workwear culture.",
    vars: ["Crewneck sweatshirt: the classic.", "Quarter-zip sweatshirt: slightly dressier.", "Vintage-washed cotton.", "Heavy French terry versus lighter loopback fabrics."],
    when: "Casual days, weekends, travel, and as a mid layer under a coat.",
    match: "Chinos, jeans, sneakers, a field jacket or denim jacket. Wear a collared shirt underneath for a neat college look.",
    colors: "Heather grey, navy, forest, burgundy and ecru. Keep prints small or absent.",
    fit: "Slightly relaxed, with the hem at the belt line and the cuffs snug at the wrist. Shoulders should sit near the edge of the shoulder bone.",
    mist: ["Cropped or stretched hems.", "Faded prints that look worn out, not vintage.", "Wearing a baggy sweatshirt with baggy trousers."]
  },

  /* ---------------- OUTERWEAR ---------------- */
  {
    id: "blazer", n: "Blazer", g: "Outerwear", slot: "outer", col: "#1B2433",
    o: ["Work", "Interview", "Evening", "Casual"], s: ["Spring", "Autumn", "Winter"], st: ["Smart casual", "Classic", "Old money"],
    what: "A tailored jacket that is cut like a suit jacket but worn separately, with trousers that do not match. It is typically less structured and often in navy, with metal or horn buttons.",
    hist: "The blazer is traditionally linked to British navy and rowing club jackets. It is now the central piece of smart casual dress.",
    vars: ["Navy blazer with metal buttons: the classic.", "Unstructured or half-lined blazer: lighter, easier in warm weather.", "Single-breasted (two buttons) versus double-breasted.", "Patch pockets for a casual look, flap pockets for a dressier look."],
    when: "Business casual, smart casual, interviews, dinners and dates. It can dress up jeans or dress down a shirt and tie.",
    match: "Oxford shirt, chinos, wool trousers, dark jeans, loafers, derbies. Add a tie for a work look or a tee for a weekend one.",
    colors: "Navy first. Then charcoal, mid grey, and earthy brown or green in tweed or wool. Avoid matching the blazer exactly with the trousers.",
    fit: "Shoulders should end at the edge of your own shoulder, with no divots. The jacket should close without pulling, cover the seat, and let the sleeve show about a centimeter of shirt cuff.",
    mist: ["Wearing a suit jacket with odd trousers when the fabric is clearly a suit.", "Fastening the bottom button.", "Padded shoulders that overhang.", "Sleeves so long that cuffs vanish."]
  },
  {
    id: "suit-jacket", n: "Suit Jacket", g: "Outerwear", slot: "outer", col: "#2F3640",
    o: ["Work", "Formal", "Interview", "Evening"], s: ["Spring", "Autumn", "Winter", "Summer"], st: ["Classic", "Old money"],
    what: "The jacket of a matching suit, cut from the same cloth as its trousers. It is more structured than a blazer, with more shoulder and chest support.",
    hist: "The modern lounge suit grew out of 19th-century informal wear and became the standard business uniform in the 20th century.",
    vars: ["Single-breasted, two buttons: the standard.", "Three-button: more traditional.", "Double-breasted: stronger shoulders, more formal.", "Notch lapel versus peak lapel, which is dressier.", "Tuxedo jacket with satin lapels, for black tie."],
    when: "Business professional, interviews, weddings, formal events, and funerals. Pick a darker color for formal occasions.",
    match: "A white or light-blue dress shirt, a tie, matching trousers, black or dark brown oxford shoes, and a matching belt. Wear it with a clean white pocket square if the event is formal.",
    colors: "Navy and charcoal first, for every purpose. Mid grey for daytime. Black is for evening and formal use, not for business.",
    fit: "Fit through the shoulders matters most, because a tailor cannot easily fix it. The jacket should cover the seat, close easily, and show about a centimeter of cuff. The trousers should match the jacket.",
    mist: ["Wearing it with the wrong trousers.", "Fastening the bottom button.", "Sleeve length that hides the shirt cuff.", "Not removing stitching on pockets or vents when new."]
  },
  {
    id: "overcoat", n: "Overcoat", g: "Outerwear", slot: "outer", col: "#7A5C43",
    o: ["Work", "Formal", "Casual", "Evening"], s: ["Autumn", "Winter"], st: ["Classic", "Old money", "Smart casual"],
    what: "A long, tailored wool coat, usually ending at or below the knee, worn over a suit or smart clothes in cold weather.",
    hist: "Its shape follows the greatcoats and topcoats of the 19th century, designed to cover formal clothes in the cold.",
    vars: ["Chesterfield: tailored, often with a velvet collar, the dressiest.", "Topcoat: a shorter, lighter overcoat.", "Crombie: a classic English wool coat.", "Camel coat: a luxurious, light-colored option.", "Single versus double-breasted."],
    when: "Cold-weather work, formal events and dinners. It works with suits and with casual outfits equally well.",
    match: "Over a suit, a blazer and sweater, or jeans and boots. A scarf and gloves complete the cold-weather look.",
    colors: "Navy, charcoal and camel. Black for formal events. Choose a coat that goes with every color you own.",
    fit: "Shoulders should be sized to fit over a suit jacket. The length should end at or just below the knee, and sleeves should cover the jacket cuff but not the whole hand.",
    mist: ["Buying a coat so tight it can't cover a jacket.", "A hem that is too short for the suit beneath it.", "A thin coat that is not warm enough for winter."]
  },
  {
    id: "trench-coat", n: "Trench Coat", g: "Outerwear", slot: "outer", col: "#CDBFA9",
    o: ["Work", "Casual", "Travel", "Evening"], s: ["Spring", "Autumn"], st: ["Classic", "Old money", "Smart casual"],
    what: "A belted, knee-length coat in water-resistant cotton gabardine, usually double-breasted with epaulettes, a storm flap and a wide collar.",
    hist: "The trench coat is linked to British officers in the First World War, with Burberry and Aquascutum both claiming to have created it.",
    vars: ["Classic beige or stone gabardine.", "Single-breasted modern versions.", "Shorter car-coat length.", "Black or navy trench for evening.", "Removable wool lining for cooler days."],
    when: "Rainy or cool days in spring and autumn, commuting, travel and dinners. It is smart enough for work.",
    match: "A suit, a blazer and chinos, or jeans and a sweater. Belt it for shape, or leave it open and tie the belt at the back.",
    colors: "Stone, beige, khaki and navy. Plain colors are the most versatile.",
    fit: "Shoulders that fit over a jacket, sleeves covering the jacket cuff, and a length around the knee. The belt should cinch comfortably, not strain.",
    mist: ["Wearing it with the collar permanently up.", "A too-short, boxy version.", "Over a heavy outfit that makes the coat bulge."]
  },
  {
    id: "bomber-jacket", n: "Bomber Jacket", g: "Outerwear", slot: "outer", col: "#6B7A5A",
    o: ["Casual", "Weekend", "Evening", "Travel"], s: ["Spring", "Autumn"], st: ["Streetwear", "Smart casual", "Minimal", "Rugged"],
    what: "A short, zip-front jacket with a ribbed collar, cuffs and hem. It is lightweight and sits at the waist.",
    hist: "It comes from flight jackets made for military pilots. The shape was adapted for everyday wear and is now a casual staple.",
    vars: ["Nylon bomber, the classic, sometimes with an orange lining.", "Suede or leather bomber, smarter.", "Wool or cotton harrington-style jackets.", "Padded versions for winter."],
    when: "Casual days, weekends, evenings out, travel. A suede or smooth bomber looks good over smart casual.",
    match: "A tee, sweatshirt, or knit, with chinos, jeans or dark trousers and sneakers or boots.",
    colors: "Black, olive, navy and tan. A plain, matte color looks sharper than a shiny one.",
    fit: "The hem should end at the belt line, with the ribbed hem snug. Shoulders should fit, not droop, and sleeves should end at the wrist.",
    mist: ["Wearing a baggy, shiny one.", "Choosing too many patches and badges.", "Pairing with a shirt that is longer than the jacket and hangs out."]
  },
  {
    id: "denim-jacket", n: "Denim Jacket", g: "Outerwear", slot: "outer", col: "#4C6A92",
    o: ["Casual", "Weekend", "Travel"], s: ["Spring", "Autumn", "Summer"], st: ["Rugged", "Streetwear", "Smart casual"],
    what: "A short jacket made of sturdy cotton denim, with a collar, chest pockets and button front. It is a durable, informal layer.",
    hist: "It began as workwear in the early 20th century and became a symbol of casual American style.",
    vars: ["Classic trucker style, fitted, with a pleated front.", "Sherpa-lined for winter.", "Black or ecru denim.", "Washed or raw denim."],
    when: "Casual days, weekends, road trips, spring and autumn evenings.",
    match: "White tee, flannel or chambray shirt, chinos or dark trousers. If you wear jeans with it, change the shade so the two do not clash into a full denim outfit.",
    colors: "Mid blue, dark indigo, black and ecru. Match the washes carefully if wearing jeans too.",
    fit: "Slightly short and trim, ending at the belt line. Shoulders should sit on the bone, and the jacket should allow a sweater underneath.",
    mist: ["A full denim outfit in two different washes.", "A heavily distressed version that looks dated.", "Too baggy a fit."]
  },
  {
    id: "leather-jacket", n: "Leather Jacket", g: "Outerwear", slot: "outer", col: "#2A2623",
    o: ["Casual", "Evening", "Weekend"], s: ["Autumn", "Spring", "Winter"], st: ["Rugged", "Streetwear", "Smart casual"],
    what: "A jacket in leather (lambskin, cowhide or goatskin) with an asymmetrical or centre zip. It is durable and develops character over time.",
    hist: "Leather jackets began as flying and motorcycle clothing and became associated with rebellion and cool.",
    vars: ["Biker (moto): asymmetrical zip, belted.", "Café racer: minimal, collar-free, clean lines.", "Bomber: ribbed hem and cuffs.", "Suede jackets: softer and dressier.", "Leather shirt jackets."],
    when: "Evenings out, weekends, casual events. A plain black or brown one fits into smart casual.",
    match: "A white tee or a fine knit, dark jeans or chinos, boots or clean sneakers. Keep everything else simple and dark.",
    colors: "Black, dark brown and tan. Avoid shiny, heavily hardware-covered versions.",
    fit: "Close to the body, with shoulders on the bone and sleeves at the wrist bone, without much room for layering. Leather does not stretch much.",
    mist: ["A too-big jacket that looks borrowed.", "Cheap faux leather that peels.", "Too many zips and studs."]
  },
  {
    id: "puffer-jacket", n: "Puffer Jacket", g: "Outerwear", slot: "outer", col: "#1B2433",
    o: ["Casual", "Weekend", "Travel"], s: ["Winter", "Autumn"], st: ["Streetwear", "Minimal", "Rugged"],
    what: "A quilted jacket filled with down or synthetic insulation, built for warmth at low weight. Horizontal or vertical baffles trap the insulation.",
    hist: "Quilted down jackets were created for outdoor activities and cold-weather work and have become everyday winter wear.",
    vars: ["Down: very warm, light, packable.", "Synthetic fill: handles wet better.", "Short puffer or longer parka-style.", "Matte nylon versus shiny finishes.", "Liner puffers that go under a shell."],
    when: "Cold days, travel, commuting, outdoor weekends. A matte, minimal one is acceptable in casual offices.",
    match: "A knit or hoodie, jeans or technical trousers, boots or sneakers, and a beanie. Add a scarf for a more polished look.",
    colors: "Black, navy, olive and grey. Avoid heavy logos and too-shiny fabric.",
    fit: "Room for a sweater, with sleeves covering the wrists and a hem at or below the belt. Avoid a boxy shape that looks like a duvet.",
    mist: ["Pairing a big puffer with big baggy trousers.", "A glossy, cheap finish.", "Wearing it with smart shoes and tailoring."]
  }
];
