// Property page: two choices (visit or WhatsApp), then the next visit slots.
// The link ending sets unit and source, e.g. /viazara/?86mq-ig -> "Rif. PZ-IG" in the WhatsApp message.
// An optional third part is a creative code, e.g. /viazara/?86mq-fb-p2 -> "Rif. PZ-FB-P2".
{
  const R = window.REZE;
  const key = document.body.dataset.property;
  const P = R.properties[key];
  // unit and source come from the link ending, written either #piccolo-ig or ?piccolo-ig (Instagram breaks # in bio links)
  // only the leading "unit-source" or "unit-source-creative" is read, so tracking text added by apps (&fbclid=...) is ignored
  const parts = ((location.hash || location.search).slice(1).toLowerCase().match(/^[a-z0-9]+(-[a-z0-9]+){0,2}/) || [''])[0].split('-');
  // a unit can be named by its public slug (86mq) or its internal key (piccolo, kept for links already published)
  const unit = P.units[parts[0]] || Object.values(P.units).find(x => x.slug === parts[0]) || null;
  const src = R.sources[parts[1]] || 'XX';
  const creative = (parts[2] || '').slice(0, 6).toUpperCase();
  const ref = 'Rif. ' + (unit ? unit.code : P.code) + '-' + src + (creative ? '-' + creative : '');
  const what = P.name + (unit ? ' (' + unit.label + ')' : '');
  // anonymous counts (GoatCounter, no cookies, no personal data): page opened, booking button, WhatsApp button, slot tapped,
  // each labelled with the reference code of the link, e.g. 'slot PZ-FB-E3'; if the counter is blocked or slow, the page works as before
  const tag = ref.replace('Rif. ', '');
  const gc = ev => { let n = 0; const go = () => { const g = window.goatcounter; if (g && g.count) { try { g.count(ev ? { path: ev + ' ' + tag, title: tag, event: true } : { path: location.pathname + '?' + tag, title: tag }); } catch (e) {} } else if (n++ < 20) setTimeout(go, 250); }; go(); };
  gc('');
  const $ = id => document.getElementById(id);

  document.title = 'Visita ' + P.name + ' | R.E. ZENA';
  $('title').textContent = P.name + ', ' + P.area;
  $('unit').textContent = (unit ? unit.facts + '. ' : '') + P.visits.text;
  if (unit) document.documentElement.style.setProperty('--acc', unit.accent);
  $('phone').textContent = R.phoneShown;

  const wa = t => 'https://wa.me/' + R.phone + '?text=' + encodeURIComponent(t);
  $('waBtn').href = wa('Buongiorno, vorrei informazioni su ' + what + '. ' + ref);
  $('waSlots').href = $('waBtn').href; // same message from the slot screen (fix F3, 26 December 2026)

  const pad = n => String(n).padStart(2, '0');
  const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const fmt = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' });
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function upcoming() {
    // the next date for each visit weekday that still has bookable slots; on that date the slots already taken stay
    // visible as "non disponibile" (decision of 17 December 2026), while slots too close to now are left out
    const V = P.visits, now = new Date(), limit = now.getTime() + V.minNoticeHours * 3600e3, out = [], found = {};
    const want = Object.keys(V.slots).length;
    for (let i = 0; i < 21 && Object.keys(found).length < want; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
      const times = V.slots[d.getDay()];
      if (!times || found[d.getDay()] || V.blocked.includes(ymd(d)) || closed(ymd(d))) continue;
      const shown = times.filter(t => { const [h, m] = t.split(':').map(Number); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m).getTime() > limit; })
        .map(t => ({ t, free: !(V.booked || []).includes(ymd(d) + ' ' + t) && !taken(ymd(d), t) }));
      if (!shown.some(x => x.free)) continue;
      found[d.getDay()] = 1; out.push({ d, times: shown });
    }
    return out.sort((a, b) => a.d - b.d);
  }
  function render() {
    const list = upcoming();
    $('days').innerHTML = list.length ? list.map(({ d, times }) => {
      const day = fmt.format(d);
      return '<div class="day">' + esc(day.charAt(0).toUpperCase() + day.slice(1)) + '</div><div class="grid">' +
        times.map(({ t, free }) => free
          ? '<a class="slot" href="' + esc(wa('Buongiorno, vorrei prenotare la visita di ' + what + ' per ' + day + ' alle ' + t + '. ' + ref)) + '">' + esc(t) + '</a>'
          : '<span class="slot off" aria-disabled="true">' + esc(t) + '<small>non disponibile</small></span>').join('') + '</div>';
    }).join('') : '<p class="empty">Nessun orario disponibile in questo momento.</p>';
  }
  // taken slots and closed days also come from /assets/booked.txt, so they can be updated from a phone on github.com
  // without touching the code; if the file can't be read, the page still works. One entry per line:
  //   'zara 2026-12-16 14:20'         booked at that property   '2026-12-16 14:20'  booked, property not given (counts as elsewhere)
  //   'zara 2026-12-19 11:40 closed'  that slot closed at that property only, no effect on the other properties
  //   'zara 2026-12-19'               that property closed      '2026-12-19'        every property closed
  // Fabrizio accompanies visits at every property (rule of 12 December 2026), so a booking at another property, or with
  // no property, also blocks the slots 20 minutes before and after it, leaving time to move between them. A booking at a
  // time off the 20-minute grid (a 10:30 taken by phone) blocks the slots it overlaps at its own property.
  // Lines starting with #, and lines in any other form, are ignored.
  const mine = P.short || key;
  const known = Object.entries(R.properties).flatMap(([k, x]) => [k, x.short || k]);
  let entries = [];
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const here = e => e.prop === mine || e.prop === key;
  const closed = day => entries.some(e => e.day === day && !e.time && (!e.prop || here(e)));
  const taken = (day, t) => entries.some(e => e.day === day && e.time && (e.shut
    ? (!e.prop || here(e)) && e.time === t
    : here(e) ? Math.abs(mins(e.time) - mins(t)) < 20 : Math.abs(mins(e.time) - mins(t)) <= 20));
  const loadBooked = () => fetch('/assets/booked.txt?t=' + Date.now(), { cache: 'no-store' })
    .then(r => r.ok ? r.text() : '')
    .then(t => {
      entries = t.split(/\r?\n/).map(x => x.trim().replace(/\s+/g, ' ').toLowerCase()
        .match(/^(?:([a-z]+) )?(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2})( closed)?)?$/))
        .filter(m => m && (!m[1] || known.includes(m[1])))
        .map(m => ({ prop: m[1] || null, day: m[2], time: m[3] || null, shut: !!m[4] }));
    })
    .catch(() => {});
  $('waBtn').addEventListener('click', () => gc('whatsapp'));
  $('waSlots').addEventListener('click', () => gc('whatsapp-orari')); // WhatsApp from the slot screen, counted apart
  $('days').addEventListener('click', e => { if (e.target.closest('a.slot')) gc('slot'); });
  $('bookBtn').addEventListener('click', () => { gc('book'); loadBooked().then(render); $('step1').hidden = true; $('step2').hidden = false; window.scrollTo(0, 0); });
  $('backBtn').addEventListener('click', () => { $('step2').hidden = true; $('step1').hidden = false; });
}
