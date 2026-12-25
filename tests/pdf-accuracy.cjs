// Checks that typed answers reach the right box of the official PDF.
// Run with Node 20+ and playwright + pdf-lib available on NODE_PATH.
// Set PW_CHANNEL=chrome to use installed Chrome.
const { chromium } = require('playwright');
const { PDFDocument } = require('pdf-lib');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.pdf': 'application/pdf' };
const server = http.createServer((req, res) => {
  const file = path.resolve(root, '.' + decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) return res.writeHead(404).end();
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
    res.end(data);
  });
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined, headless: true });
  try {
    const context = await browser.newContext();
    await context.route('**/*', route => {
      const url = route.request().url();
      if (url.includes('unpkg.com/pdf-lib@')) return route.fulfill({ path: require.resolve('pdf-lib/dist/pdf-lib.min.js'), contentType: 'text/javascript' });
      return url.startsWith(origin) || url.startsWith('blob:') ? route.continue() : route.abort();
    });

    // The I-485 pages call I485ConditionalFields, which form/i-485/maps/conditional-fields.js
    // does not define yet. The real one replaces this stand-in once it is committed.
    await context.addInitScript(() => { window.I485ConditionalFields = { cleanStorage: () => [] }; });

    // Saves answers, runs the page's own fillForm(), returns the finished PDF.
    async function createPdf(file, saved) {
      const page = await context.newPage();
      page.on('dialog', dialog => dialog.dismiss());
      await page.goto(`${origin}/${file}`);
      await page.evaluate(data => { localStorage.clear(); for (const [key, value] of Object.entries(data)) localStorage.setItem(key, JSON.stringify(value)); }, saved);
      await page.reload();
      const { error, base64 } = await page.evaluate(async () => {
        let error = null, bytes = null;
        window.catchError = problem => { error = problem?.message || String(problem); };
        const save = PDFLib.PDFDocument.prototype.save;
        PDFLib.PDFDocument.prototype.save = async function (...args) { bytes = await save.apply(this, args); return bytes; };
        await fillForm();
        let text = '';
        for (const byte of bytes || []) text += String.fromCharCode(byte);
        return { error, base64: btoa(text) };
      });
      await page.close();
      assert.ok(base64, `${file} did not create a PDF: ${error}`);
      const doc = await PDFDocument.load(Buffer.from(base64, 'base64'));
      const form = doc.getForm();
      return { pages: doc.getPageCount(), text: name => form.getTextField(name).getText() || '', ticked: name => form.getCheckBox(name).isChecked() };
    }

    for (const prefix of ['', 'es/']) {
      let pdf = await createPdf(`${prefix}form/i-90/download.html`, { 'i90-1': { mailing_country: 'Canada', physical_same_no: true, physical_mailing_same_no: true, physical_country: 'Mexico', family_name: 'Wałęsa', given_name: 'Nguyễn', middle_name: 'محمد' }, 'i90-2': { status_lpr: true, reason_2h1_a: true, reason_2h1_a_city: 'Buffalo, NY' } });
      assert.equal(pdf.text('physical_country'), 'Mexico', 'I-90 physical country');
      assert.equal(pdf.ticked('reason_2h1'), true, 'I-90 reason 2.h.1 with a port of entry');
      assert.equal(pdf.text('reason_2h1_a_city'), 'Buffalo, NY');
      assert.deepEqual(['family_name', 'given_name', 'middle_name'].map(pdf.text), ['Wałęsa', 'Nguyễn', 'محمد'], 'non-Latin names');

      pdf = await createPdf(`${prefix}form/i-90/download.html`, { 'i90-2': { status_conditional: true, reason_3e: true } });
      assert.equal(pdf.ticked('reason_3e'), true, 'I-90 reason 3.e');

      const base = { 'n400-2': { last_name: 'Doe', first_name: 'Ana', a_number: '123456789', uscis_number: '123456789012' }, 'n400-3': { hair_color: 'Sandy' }, 'n400-5': { current_marital_married: true, current_spouse_a_number: 'A-123 456 789' } };
      pdf = await createPdf(`${prefix}form/n-400/download.html`, base);
      assert.equal(pdf.text('uscis_number'), '123456789012', 'N-400 12-digit account number');
      assert.equal(pdf.text('a-number-1'), '123456789');
      assert.equal(pdf.ticked('hair_color_Sand'), true, 'N-400 sandy hair');
      const normalPages = pdf.pages;

      const names = [...fs.readFileSync(path.join(root, 'form/n-400/additional-info.html'), 'utf8').matchAll(/id="(\w+)_details"/g)].map(match => match[1]);
      const answers = Object.fromEntries(names.flatMap(name => [[`${name}_yes`, true], [`${name}_details`, `Explanation for ${name}, żółć`]]));
      pdf = await createPdf(`${prefix}form/n-400/download.html`, { ...base, 'n400-9': answers, 'n400-10': answers });
      assert.ok(pdf.text('additional_info_description_12'), 'all 12 boxes are used');
      assert.ok(pdf.pages > normalPages, 'the other explanations are on extra sheets');

      pdf = await createPdf(`${prefix}form/i-485/download.html`, { 'i485-6': { currentspouse_apply: 'no', priorspouse_lastname: 'Doe', priorspouse_country_birth: 'Philippines' }, 'i485-8': { hair_color: 'Sandy' } });
      assert.equal(pdf.ticked('hair_color_Sand'), true, 'I-485 sandy hair');
      assert.equal(pdf.text('priorspouse_country_birth'), 'Philippines', 'I-485 country names over 9 letters');
    }

    const page = await context.newPage();
    await page.goto(`${origin}/form/i-90/info-about-you.html`);
    await page.evaluate(() => localStorage.setItem('i90-1', JSON.stringify({ mailing_postal_code: 'M5V 2T6' })));
    await page.reload();
    assert.equal(await page.inputValue('#mailing_postal_code'), 'M5V 2T6', 'I-90 postal code after a reload');

    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(`${origin}/form/n-400/additional-info.html`);
    await page.evaluate(() => { for (const id of ['arrested_yes', 'arrested_no']) { const el = document.getElementById(id); el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); } });
    assert.deepEqual(errors.filter(message => /resetCrimeRows/.test(message)), []);

    console.log('PASS: I-90, N-400 and I-485 answers reach the PDF (English and Spanish)');
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); server.close(); process.exitCode = 1; });
