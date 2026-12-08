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
        text: 'Visite solo il mercoledì 14-15 e il sabato 9-12. Posti limitati.',
        slots: { 3: ['14:00', '14:30'], 6: ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30'] }, // 3 = Wednesday, 6 = Saturday
        blocked: [],                // dates with no visits, 'YYYY-MM-DD'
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
