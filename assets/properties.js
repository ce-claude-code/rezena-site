// R.E. ZENA: the homes on sale, one entry per property.
// To add a property: copy the "viazara" block, change the facts, add its images to /img,
// and create a folder with the property's name holding a copy of viazara/index.html
// (only the data-property value changes). Set "listed: false" to keep a property off the home page.
window.REZE = {
  phone: '393500590953',          // WhatsApp, international format without + or spaces
  phoneShown: '+39 350 059 0953',
  email: 'info@rezena.it',
  sources: { fb: 'FB', ig: 'IG', wa: 'WA', yt: 'YT', im: 'IM', web: 'WB' }, // link endings -> reference code
  properties: {
    viazara: {
      name: 'Via Zara 19',
      area: 'Albaro',
      listed: true,
      code: 'Z',                    // reference code when no unit is given
      visits: {
        text: 'Visite solo il mercoledì 14-16 e il sabato 10-12. Posti limitati.',
        slots: { 3: ['14:00', '14:20', '14:40', '15:00', '15:20', '15:40'], 6: ['10:00', '10:20', '10:40', '11:00', '11:20', '11:40'] }, // 3 = Wednesday, 6 = Saturday; 20-minute visits
        blocked: [],                // dates with no visits, 'YYYY-MM-DD'
        booked: [],                 // slots already taken, 'YYYY-MM-DD HH:MM', e.g. '2026-12-16 14:20': hidden on the page
        minNoticeHours: 12
      },
      units: {
        piccolo: {
          slug: '86mq',             // public name used in links: rezena.it/viazara/?86mq-ig
          code: 'PZ', accent: '#5f7f69',
          label: 'appartamento piccolo, 86 mq',
          card: 'Appartamento di 86 mq, 2 camere',
          facts: '86 mq · 2 camere · consegna aprile 2027',
          image: 'img/viazara-piccolo.jpg'
        },
        grande: {
          slug: '141mq',
          code: 'GZ', accent: '#1e2d48',
          label: 'appartamento grande, 141 mq',
          card: 'Appartamento di 141 mq',
          facts: '141 mq · consegna aprile 2027',
          image: 'img/viazara-grande.jpg'
        }
      },
      offers: []                    // optional offer levels; empty = not shown (decision of 7 December 2026)
    }
  }
};
