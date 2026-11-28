const fs = require('node:fs');
const path = require('node:path');
const homeLocales = require('./homeLocales');
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8'));

module.exports = () => {
  const english = read('../content/i907/en.json');
  const form = read('../../form/form-data.json').find(item => item.slug === 'i-907');
  if (!form) throw new Error('I-907 is missing from the shared form registry');
  return homeLocales().map(home => {
    const locale = home.locale;
    const landing = read(`../content/i907/${locale}.json`);
    for (const key of Object.keys(english)) {
      if (typeof landing[key] !== 'string' || !landing[key].trim()) throw new Error(`I-907 ${locale}: missing ${key}`);
    }
    for (const key of Object.keys(landing)) if (!(key in english)) throw new Error(`I-907 ${locale}: unknown ${key}`);
    const rootPath = locale === 'es' ? '../../../' : '../../';
    const homePath = rootPath + (locale === 'es' ? 'es/' : '');
    const catalogPath = `${homePath}form/`;
    const canonical = `https://fillvisa.com/${locale === 'es' ? 'es/' : ''}form/i-907/`;
    let edition = null;
    if (form.editionDate) {
      const match = /^(\d{2})\/(\d{2})\/(\d{2})$/.exec(form.editionDate);
      if (!match) throw new Error('Unexpected I-907 edition date format');
      const date = new Date(Date.UTC(2000 + Number(match[3]), Number(match[1]) - 1, Number(match[2])));
      if (date.getUTCMonth() !== Number(match[1]) - 1 || date.getUTCDate() !== Number(match[2])) throw new Error('Invalid I-907 edition date');
      edition = {iso: date.toISOString().slice(0, 10), label: date.toLocaleDateString(locale === 'es' ? 'es' : 'en-US', {year:'numeric', month:'short', day:'numeric', timeZone:'UTC'})};
    }
    return {...home, landing, rootPath, homePath, catalogPath, canonical, edition,
      output: locale === 'es' ? 'es/form/i-907/index.html' : 'form/i-907/index.html',
      runtime: {
        formPrefix: 'i907-', validPrefix: 'i907Valid-',
        applicationUrl: `${homePath}form/i-907/person-filling.html`,
        confirmReset: landing.confirm_reset,
        referral: {form:'i-907', placement:'intro_support', campaign:'i907_intro', target:'#i907IntroSimpleCitizenReferral',
          copy: {title:landing.referral_title, body:landing.referral_body, eyebrow:landing.referral_eyebrow, note:landing.referral_note, cta:landing.referral_cta, freeNote:landing.referral_free_note}}
      },
      schema: {'@context':'https://schema.org', '@type':'WebPage', '@id':`${canonical}#webpage`, url:canonical,
        name:landing["meta.title"], description:landing["meta.description"], inLanguage:locale,
        isPartOf:{'@id':'https://fillvisa.com/#website'},
        breadcrumb:{'@type':'BreadcrumbList', itemListElement:[
          {'@type':'ListItem',position:1,name:home.copy.home,item:`https://fillvisa.com/${locale === 'es' ? 'es/' : ''}`},
          {'@type':'ListItem',position:2,name:home.copy.all_forms,item:`https://fillvisa.com/${locale === 'es' ? 'es/' : ''}form/`},
          {'@type':'ListItem',position:3,name:'I-907',item:canonical}
        ]}
      }
    };
  });
};
