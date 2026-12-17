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
- `semeria/index.html`: visit page for Via Semeria 27A, same rules. Units: 53mq (Rif. VS), 51mq (Rif. GS),
  e.g. `rezena.it/semeria/?53mq-fb-e4p` gives "Rif. VS-FB-E4P".
- `privacy/index.html`: the Privacy page, linked from every footer.
- `assets/properties.js`: the facts for every property (the only file to edit for most changes).
- `assets/booked.txt`: visits already booked and days closed, read by every visit page (see below).
- `assets/property.js`, `assets/style.css`: shared page logic and look.
- `404.html`: repairs links broken by Instagram, otherwise "page not found".
- `CNAME`: tells GitHub the site answers at rezena.it.

## Public text
- Address visitors as "voi" ("Prenotate una visita", "Scriveteci su WhatsApp").
- No em dashes.
- Internal unit names (piccolo, grande, verde, giallo) never appear in public text, messages or new links:
  use the slug (86mq) in links and "appartamento di 86 mq" as the label.
- A unit with a single price shows it in its facts (rule of 13 December 2026).

## Adding a property
1. Add its block to `assets/properties.js`: copy an existing block, give it a new key (the folder name), its own
   `code` and `short` (the name used in booked.txt), and for each unit a `slug`, a two-letter `code`, an `accent`
   colour (dark enough for white button text), `label`, `card`, `facts` and `image`.
2. Add its images to `img/`, named `<property>-<slug>.jpg`: square, 1400 x 1400 pixels, JPEG quality 80.
3. Copy the `viazara` folder under the new key and change `data-property` in its index.html. Nothing else changes.
4. The home page lists it on its own (`listed: true`). Add its short name to the header of `assets/booked.txt`.
5. Review, then publish.

## Booked visits and closed days (`assets/booked.txt`)
Edit it on github.com from a phone (open the file, pencil icon, Commit changes); the site updates in a minute or two.
One entry per line:
- `zara 2026-12-16 14:20`: booked at Via Zara. Via Zara blocks that slot; every other property blocks it and the slots
  20 minutes before and after, because Fabrizio accompanies visits at all of them (rule of 12 December 2026).
  A booking off the 20-minute grid (a 10:30 taken by phone) blocks the slots it overlaps at its own property.
- `zara 2026-12-19 11:40 closed`: that slot closed at Via Zara only, with no effect on the other properties.
- `2026-12-16 14:20`: quick entry with no property: blocks the slot and its neighbours everywhere.
- `semeria 2026-12-19`: that property closed that day. `2026-12-19`: every property closed.
- Blocked slots stay on the page, greyed out and marked "non disponibile" (decision of 17 December 2026). A date
  with no free slot left is not shown; the page moves to the next week.
- Lines starting with `#` are ignored. So is any line written another way (`9:00`, `16/12/2026`, a name added after
  the time other than `closed`): it leaves the slot open, so write notes on their own `#` line.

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
