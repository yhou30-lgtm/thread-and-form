# Thread & Form

Men's style guide. Plain HTML, CSS and JS. No build step.

Preview: `python -m http.server 8130` in this folder, then open http://localhost:8130/

- `js/art.js`: draws every garment as SVG (`TF.art`) and composes outfits (`TF.figure`).
- `js/data-items-a.js`, `data-items-b.js`: the 50 encyclopedia entries.
- `js/data-outfits.js`: lookbook outfits (pieces reference item ids and colors).
- `js/data-styles.js`: style category pages and the wardrobe checklist.
- `js/data-guides.js`: guides, color guide, fit guide.
- `js/app.js`: hash router, views and tools (builder, finder, color matcher, checklist).

To add an item: add an entry to an items file and a drawing under the same id in `art.js`.
User data (builder, finder, checklist) is stored in localStorage under keys starting `tf.`.
