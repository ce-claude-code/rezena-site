// R.E. ZENA: the homes on sale, one entry per property.
// To add a property: copy the "viazara" block, change the facts, add its images to /img,
// and create a folder with the property's name holding a copy of viazara/index.html
// (only the data-property value changes). Set "listed: false" to keep a property off the home page.
// Unit keys (piccolo, verde...) are internal: everything the public sees uses slug, label, card and facts.
// caption: the label on the home-page picture; without it the picture is labelled "Rendering di progetto".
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
      short: 'zara',                // this property's prefix in assets/booked.txt, e.g. 'zara 2026-12-16 14:20'
      visits: {
        text: 'Visite il mercoledì 14-16 e il sabato 10-12. Posti limitati.',
        slots: { 3: ['14:00', '14:20', '14:40', '15:00', '15:20', '15:40'], 6: ['10:00', '10:20', '10:40', '11:00', '11:20', '11:40'] }, // 3 = Wednesday, 6 = Saturday; 20-minute visits
        blocked: [],                // dates with no visits, 'YYYY-MM-DD'
        booked: [],                 // slots already taken, 'YYYY-MM-DD HH:MM', e.g. '2026-12-16 14:20': hidden on the page
        minNoticeHours: 12
      },
      units: {
        piccolo: {
          slug: '86mq',             // public name used in links: rezena.it/viazara/?86mq-ig
          code: 'PZ', accent: '#5f7f69',
          label: 'appartamento di 86 mq',
          card: 'Appartamento di 86 mq, 2 camere',
          facts: '86 mq · 2 camere · 380.000 € · consegna aprile 2027', // single price: shown upfront (rule of 13 December 2026)
          image: 'img/viazara-piccolo.jpg'
        },
        grande: {
          slug: '141mq',
          code: 'GZ', accent: '#1e2d48',
          label: 'appartamento di 141 mq',
          card: 'Appartamento di 141 mq',
          facts: '141 mq · 3 camere · 495.000 €', // the house as it is, same offer as immobiliare.it and the visit brochure (17 December 2026)
          image: 'img/viazara-141mq-arredato.jpg', // real living room, virtually furnished: the brochure cover
          caption: 'Arredi e cucina a titolo illustrativo'
        }
      },
      offers: []                    // optional offer levels; empty = not shown (decision of 7 December 2026)
    },
    semeria: {
      name: 'Via Semeria 27A',
      area: 'Albaro',
      listed: true,
      code: 'S',
      short: 'semeria',
      visits: {
        text: 'Visite il mercoledì 14-16 e il sabato 10-12. Posti limitati.',
        slots: { 3: ['14:00', '14:20', '14:40', '15:00', '15:20', '15:40'], 6: ['10:00', '10:20', '10:40', '11:00', '11:20', '11:40'] },
        blocked: [],
        booked: [],
        minNoticeHours: 12
      },
      units: {
        verde: {
          slug: '53mq',             // rezena.it/semeria/?53mq-fb
          code: 'VS', accent: '#9a5656',
          label: 'appartamento di 53 mq',
          card: 'Appartamento di 53 mq con loggia',
          facts: '53 mq · 1 camera · loggia 9 mq · 210.000 € · consegna giugno 2027',
          image: 'img/semeria-53mq.jpg'
        },
        giallo: {
          slug: '51mq',
          code: 'GS', accent: '#3b716b',
          label: 'appartamento di 51 mq',
          card: 'Appartamento di 51 mq con loggia',
          facts: '51 mq · 1 camera · loggia 6 mq · 200.000 € · consegna giugno 2027',
          image: 'img/semeria-51mq.jpg'
        }
      },
      offers: []
    }
  }
};
