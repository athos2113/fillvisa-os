const fs = require('node:fs');
const path = require('node:path');
const homeLocales = require('./homeLocales');
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8'));

module.exports = () => {
  const english = read('../content/n400/en.json');
  const form = read('../../form/form-data.json').find(item => item.slug === 'n-400');
  if (!form) throw new Error('N-400 is missing from the shared form registry');
  return homeLocales().map(home => {
    const locale = home.locale;
    const landing = read(`../content/n400/${locale}.json`);
    for (const key of Object.keys(english)) {
      if (typeof landing[key] !== 'string' || !landing[key].trim()) throw new Error(`N-400 ${locale}: missing ${key}`);
    }
    for (const key of Object.keys(landing)) if (!(key in english)) throw new Error(`N-400 ${locale}: unknown ${key}`);
    const rootPath = locale === 'es' ? '../../../' : '../../';
    const homePath = rootPath + (locale === 'es' ? 'es/' : '');
    const catalogPath = `${homePath}form/`;
    const canonical = `https://fillvisa.com/${locale === 'es' ? 'es/' : ''}form/n-400/`;
    let edition = null;
    if (form.editionDate) {
      const match = /^(\d{2})\/(\d{2})\/(\d{2})$/.exec(form.editionDate);
      if (!match) throw new Error('Unexpected N-400 edition date format');
      const date = new Date(Date.UTC(2000 + Number(match[3]), Number(match[1]) - 1, Number(match[2])));
      if (date.getUTCMonth() !== Number(match[1]) - 1 || date.getUTCDate() !== Number(match[2])) throw new Error('Invalid N-400 edition date');
      edition = {iso: date.toISOString().slice(0, 10), label: date.toLocaleDateString(locale === 'es' ? 'es' : 'en-US', {year:'numeric', month:'short', day:'numeric', timeZone:'UTC'})};
    }
    return {...home, landing, rootPath, homePath, catalogPath, canonical, edition,
      output: locale === 'es' ? 'es/form/n-400/index.html' : 'form/n-400/index.html',
      runtime: {
        formPrefix: 'n400-', validPrefix: 'n400Valid-',
        applicationUrl: `${homePath}form/n-400/eligibility-info.html`,
        confirmReset: landing.confirm_reset,
        referral: {form:'n-400', placement:'intro_support', campaign:'n400_intro', target:'#n400IntroSimpleCitizenReferral',
          copy: {title:landing.referral_title, body:landing.referral_body, eyebrow:landing.referral_eyebrow, note:landing.referral_note, cta:landing.referral_cta, freeNote:landing.referral_free_note}}
      },
      schema: {'@context':'https://schema.org', '@type':'WebPage', '@id':`${canonical}#webpage`, url:canonical,
        name:landing["meta.title"], description:landing["meta.description"], inLanguage:locale,
        isPartOf:{'@id':'https://fillvisa.com/#website'},
        breadcrumb:{'@type':'BreadcrumbList', itemListElement:[
          {'@type':'ListItem',position:1,name:home.copy.home,item:`https://fillvisa.com/${locale === 'es' ? 'es/' : ''}`},
          {'@type':'ListItem',position:2,name:home.copy.all_forms,item:`https://fillvisa.com/${locale === 'es' ? 'es/' : ''}form/`},
          {'@type':'ListItem',position:3,name:'N-400',item:canonical}
        ]}
      }
    };
  });
};
