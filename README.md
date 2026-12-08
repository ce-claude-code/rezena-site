# rezena.it

The public website of R.E. ZENA srl: a home page listing the homes on sale, and one visit-booking page per property.
Hosted free on GitHub Pages from this public repository. Nothing private belongs here: no prices not yet public, no
buyer data, no files from the mapping repository.

## Structure
- `index.html`: home page. Lists every property marked `listed: true`.
- `viazara/index.html`: visit page for Via Zara 19. Link endings choose unit and source,
  e.g. `rezena.it/viazara/?86mq-ig` gives the WhatsApp reference "Rif. PZ-IG".
  Units by public name: 86mq, 141mq (the internal names piccolo and grande still work for links already published).
  Sources: fb, ig, wa, yt, im, web. Use "?" in new links: Instagram breaks "#" (404.html repairs such links).
  Optional third part, a creative code saying which ad or post the visitor came from (letters and digits, max 6),
  e.g. g1, g2, p1, p2: `rezena.it/viazara/?86mq-fb-p2` gives "Rif. PZ-FB-P2".
- `assets/properties.js`: the facts for every property (the only file to edit for most changes).
- `assets/property.js`, `assets/style.css`: shared page logic and look.
- `CNAME`: tells GitHub the site answers at rezena.it.

## Adding a property
1. Add its block to `assets/properties.js` (copy the viazara block).
2. Add its images to `img/`.
3. Copy the `viazara` folder under the new name and change `data-property` in its index.html.
4. Review, then publish.

## Set-up (7 December 2026)
- Hosting: GitHub Pages, publishing from `main`, root folder, custom domain rezena.it (the `CNAME` file), HTTPS enforced.
  Certificate issued by GitHub for rezena.it and www.rezena.it, renewed automatically.
- Domain verified on the GitHub account with a TXT record at Aruba: `_github-pages-challenge-ce-claude-code`.
- Aruba DNS (admin.aruba.it, Gestione DNS for rezena.it), changed on 7 December:
  A record @ from 62.149.128.40 (Aruba parking) to 185.199.108.153, plus A records @ for 185.199.109.153,
  185.199.110.153 and 185.199.111.153; CNAME www from rezena.it to ce-claude-code.github.io.
  Not touched: the mail entries (mail, mx, imap and others, several locked by Aruba), SPF, _dmarc, a1._domainkey.
- Tools: the GitHub command-line tool `gh` is installed on the Mac and signed in as ce-claude-code.
  Commits here use GitHub's private no-reply address, not a personal email.
- Publishing a change: in Claude Code on the Mac, commit and push in this folder; the site updates within a minute or two.
- Company details in the footer come from the visura of 3 December 2026.
