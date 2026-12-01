/* Style profile: questions, fit advice, buy-order metadata. Rule-based and explained, no AI, nothing leaves the browser. */
window.TF = window.TF || {};

TF.questions = [
  { id: "frame", n: "Your frame", help: "How your clothes tend to hang on you.", multi: false, opts: [
    ["lean", "Lean"], ["athletic", "Athletic (broad shoulders, narrower waist)"], ["average", "Average"], ["fuller", "Broader through the middle"]] },
  { id: "height", n: "Your height", help: "A range is enough.", multi: false, opts: [
    ["short", "Under 5'7\" (170 cm)"], ["mid", "5'7\" to 5'11\" (170 to 180 cm)"], ["tall", "Over 5'11\" (180 cm)"]] },
  { id: "torso", n: "Your proportions", help: "Compare your torso with your legs.", multi: false, opts: [
    ["long", "Longer torso, shorter legs"], ["balanced", "Fairly balanced"], ["legs", "Shorter torso, longer legs"], ["unsure", "Not sure"]] },
  { id: "life", n: "Where you dress for", help: "Choose all that apply.", multi: true, opts: [
    ["office", "Office or internship"], ["campus", "Campus and class"], ["interview", "Interviews and networking"], ["out", "Dinners and going out"], ["weekend", "Casual weekends"], ["outdoors", "Outdoors and travel"]] },
  { id: "climate", n: "Your climate", help: "Where you spend most of the year.", multi: false, opts: [
    ["cold", "Cold winters"], ["seasons", "Four distinct seasons"], ["mild", "Mild all year"], ["hot", "Hot most of the year"]] },
  { id: "budget", n: "Your budget", help: "It changes what you buy first and how.", multi: false, opts: [
    ["tight", "Tight: buy few things and make them count"], ["moderate", "Moderate: some room for good basics"], ["flexible", "Flexible: buy to last"]] }
];

TF.fitRules = {
  frame: {
    lean: [["Choose fits that follow your shape.", "Regular or slim fits suit a lean frame. Very loose clothes can swamp it, and very tight ones look restrictive."], ["Add presence with texture and layers.", "Knitwear, structured jackets and layering add visual weight. Chunkier knits and horizontal stripes widen the look."]],
    athletic: [["Size jackets to your shoulders, then tailor the waist.", "Shoulders are the hard part to alter. Buy the jacket that fits there, and have a tailor take in the waist."], ["Pick tapered trousers with room in the thigh.", "A regular or athletic cut through the seat and thigh, tapering to the ankle, avoids pulling."]],
    average: [["Most fits work, so choose by occasion.", "Regular fit is a good baseline. Go slimmer for dressy clothes and more relaxed for casual ones."], ["Spend your effort on length.", "Sleeve and trouser lengths matter more than cut when your build is easy to fit."]],
    fuller: [["Choose clothes that skim, not cling or billow.", "A straight or lightly tapered cut that follows the body looks sharper than something loose or tight. Fabric with some structure holds its shape."], ["Use dark, plain colors and clean vertical lines.", "Even, dark colors and a single-breasted jacket that closes cleanly create a long line. Avoid thick, bulky knits around the waist."]]
  },
  height: {
    short: [["Keep proportions tidy.", "A jacket that ends near the tip of your thumb and trousers with a slight or no break keep the legs looking long. Avoid long, boxy tops."], ["Try tonal outfits.", "One color family, or trousers and shoes in the same tone, creates an unbroken vertical line."]],
    mid: [["Most lengths work for you.", "Check the basics (sleeves at the wrist, jacket covering the seat) and most things will fit."]],
    tall: [["Use the extra length well.", "Longer jackets, overcoats and layers suit you. Check sleeve and trouser lengths: off-the-rack clothes often run short."], ["Break up long lines.", "A belt in contrast, a layered top or a patterned shirt stops tall outfits looking stretched."]]
  },
  torso: {
    long: [["Raise the line of your trousers.", "A higher rise shortens the torso and a slightly shorter jacket shows more leg. Tuck tops in."]],
    balanced: [["Your proportions are easy to dress.", "Follow the standard fit checks and you will rarely need to adjust for balance."]],
    legs: [["Balance long legs with longer tops.", "Mid-rise trousers and jackets that cover the seat balance the proportions. Untucked tees at hip length work well."]],
    unsure: [["Start with the standard checks.", "Shoulder seam on the bone, sleeve at the wrist, jacket covering the seat. Adjust once you see what looks off."]]
  }
};

/* Buy order. tier 1 = first, 3 = later. life = which settings it serves. climate = where it matters (omit for all).
   cost is relative: 1 low, 2 mid, 3 higher. */
TF.planItems = {
  "white-oxford": { tier: 1, life: ["office", "campus", "interview", "out", "weekend"], cost: 1, why: "Works under a blazer, under a sweater or alone. The most flexible shirt." },
  "blue-oxford": { tier: 1, life: ["office", "interview", "campus"], cost: 1, why: "Softer than white and just as flexible with navy and grey." },
  "white-tee": { tier: 1, life: ["weekend", "campus", "outdoors"], cost: 1, why: "The base of most casual outfits. Buy a heavy cotton one." },
  "navy-polo": { tier: 2, life: ["office", "weekend", "out"], climate: ["seasons", "mild", "hot"], cost: 1, why: "A smart step up from a tee in warm weather." },
  "merino-crew": { tier: 1, life: ["office", "campus", "out", "interview"], climate: ["cold", "seasons", "mild"], cost: 2, why: "Warm, thin and layers under a jacket or over a shirt." },
  "turtleneck": { tier: 3, life: ["out", "office"], climate: ["cold", "seasons"], cost: 2, why: "A quiet, sharp option for dinners once the basics are covered." },
  "sweatshirt": { tier: 3, life: ["campus", "weekend", "outdoors"], cost: 1, why: "Comfortable and easy to dress up with chinos." },
  "navy-blazer": { tier: 1, life: ["office", "interview", "out", "campus"], cost: 2, why: "The most useful jacket: it lifts jeans and finishes chinos." },
  "navy-suit": { tier: 2, life: ["interview", "office"], cost: 3, why: "Needed for interviews, weddings and formal workplaces." },
  "charcoal-suit": { tier: 3, life: ["interview", "office"], cost: 3, why: "A second, more serious suit once the first has had some use." },
  "overcoat": { tier: 2, life: ["office", "out"], climate: ["cold", "seasons"], cost: 3, why: "Your biggest winter purchase and it looks right over a suit or jeans." },
  "trench": { tier: 3, life: ["office", "campus"], climate: ["mild", "seasons"], cost: 2, why: "Smart rain cover for spring and autumn." },
  "casual-jacket": { tier: 2, life: ["weekend", "campus", "out", "outdoors"], cost: 2, why: "A bomber, denim or leather jacket for everything that is not work." },
  "grey-trousers": { tier: 1, life: ["office", "interview", "out"], cost: 2, why: "Goes with every shirt, sweater and jacket on this list." },
  "chinos-stone": { tier: 1, life: ["office", "campus", "weekend", "interview"], cost: 1, why: "The most dependable trousers, and light enough for summer." },
  "chinos-navy": { tier: 2, life: ["office", "campus"], cost: 1, why: "Gives you a second dark option next to the grey trousers." },
  "dark-jeans": { tier: 1, life: ["campus", "weekend", "out"], cost: 1, why: "Dark and plain makes jeans work in smart casual." },
  "dress-trousers": { tier: 3, life: ["interview", "office"], cost: 2, why: "Useful if you need suit separates or a sharper look." },
  "black-oxford": { tier: 2, life: ["interview", "office"], cost: 3, why: "The standard formal shoe. Buy once and polish." },
  "brown-derby": { tier: 1, life: ["office", "interview", "out", "campus"], cost: 2, why: "The best all-round leather shoe for business casual." },
  "white-sneakers": { tier: 1, life: ["campus", "weekend", "out"], cost: 1, why: "Clean minimal leather sneakers work in smart casual." },
  "boots": { tier: 2, life: ["out", "weekend", "campus"], climate: ["cold", "seasons", "mild"], cost: 2, why: "Chelsea or chukka boots handle wet weather and look right with jeans." },
  "black-belt": { tier: 2, life: ["interview", "office"], cost: 1, why: "Matches black shoes for formal outfits." },
  "brown-belt": { tier: 1, life: ["office", "campus", "weekend"], cost: 1, why: "Matches brown shoes and goes with chinos and jeans." },
  "watch": { tier: 3, life: ["office", "interview", "out"], cost: 1, why: "A simple watch finishes an outfit." },
  "ties": { tier: 3, life: ["interview", "office"], cost: 1, why: "Navy and burgundy cover most suits." },
  "dress-socks": { tier: 2, life: ["office", "interview"], cost: 1, why: "Cheap, and they make a difference to the line." },
  "scarf": { tier: 3, life: ["office", "campus"], climate: ["cold", "seasons"], cost: 1, why: "The cheapest way to add color to winter outfits." },
  "bag": { tier: 2, life: ["office", "campus", "interview", "outdoors"], cost: 2, why: "A good bag matters more than a good watch." },
  "sunglasses": { tier: 3, life: ["weekend", "outdoors", "out"], climate: ["hot", "mild", "seasons"], cost: 1, why: "Protection and a finishing touch." }
};

TF.comboMeta = {
  "navy-white-beige": { life: ["office", "interview", "out"], climate: ["mild", "hot", "seasons"] },
  "olive-cream-brown": { life: ["campus", "weekend", "outdoors"], climate: ["cold", "seasons", "mild"] },
  "charcoal-lightblue-black": { life: ["office", "interview"], climate: ["cold", "seasons", "mild", "hot"] },
  "burgundy-grey-navy": { life: ["office", "out"], climate: ["cold", "seasons"] },
  "camel-cream-charcoal": { life: ["office", "out"], climate: ["cold"] },
  "forest-tan-white": { life: ["campus", "weekend", "outdoors"], climate: ["mild", "seasons"] },
  "black-white-grey": { life: ["out", "campus"], climate: ["cold", "seasons", "mild", "hot"] },
  "denim-white-stone": { life: ["weekend", "campus"], climate: ["mild", "hot", "seasons"] },
  "rust-navy-cream": { life: ["campus", "out", "weekend"], climate: ["seasons", "cold", "mild"] },
  "brown-cream-navy": { life: ["office", "out"], climate: ["cold", "seasons"] }
};

TF.lifeOcc = { office: ["Work"], interview: ["Interview"], out: ["Evening"], campus: ["Casual", "Weekend"], weekend: ["Weekend", "Casual"], outdoors: ["Travel", "Weekend"] };
TF.climateSeasons = { cold: ["Autumn", "Winter"], seasons: ["Spring", "Summer", "Autumn", "Winter"], mild: ["Spring", "Autumn"], hot: ["Summer", "Spring"] };
TF.lifeLabel = { office: "the office", interview: "interviews and networking", out: "dinners and going out", campus: "campus", weekend: "casual weekends", outdoors: "outdoors and travel" };
TF.budgetNote = {
  tight: "Buy fewer things and make them count. Fit first: a tailor and an iron cost less than new clothes. Buy coats, blazers and leather shoes secondhand or on sale, and save full price for basics you wear weekly.",
  moderate: "Spend on shoes, one coat and one jacket, and save on tees, socks and trend items. Have trousers and jackets tailored once and they will look twice the price.",
  flexible: "Buy to last: shoes you can resole, one well-cut suit and a good coat. A small wardrobe of better things beats a large one, so keep the list short."
};
