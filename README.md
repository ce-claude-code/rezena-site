# rezena.it

The public website of R.E. ZENA srl: a home page listing the homes on sale, and one visit-booking page per property.
Hosted free on GitHub Pages from this public repository. Nothing private belongs here: no prices not yet public, no
buyer data, no files from the mapping repository.

## Structure
- `index.html`: home page. Lists every property marked `listed: true`.
- `viazara/index.html`: visit page for Via Zara 19. Link endings choose unit and source,
  e.g. `rezena.it/viazara#piccolo-fb` gives the WhatsApp reference "Rif. PZ-FB".
  Units: piccolo, grande. Sources: fb, ig, wa, yt, im, web.
- `assets/properties.js`: the facts for every property (the only file to edit for most changes).
- `assets/property.js`, `assets/style.css`: shared page logic and look.
- `CNAME`: tells GitHub the site answers at rezena.it.

## Adding a property
1. Add its block to `assets/properties.js` (copy the viazara block).
2. Add its images to `img/`.
3. Copy the `viazara` folder under the new name and change `data-property` in its index.html.
4. Review, then publish.
