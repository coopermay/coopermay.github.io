// node check.js
// Checks the content before you publish: prints "ok", or a list of what to fix and where.
// It loads the same content files the page does, in the order index.html lists them.
const fs = require('fs'), path = require('path'), vm = require('vm');
const here = (f) => path.join(__dirname, f);
const exists = (f) => fs.existsSync(here(f));
const read = (f) => fs.readFileSync(here(f), 'utf8');
const errors = [], warnings = [];

// --- every file index.html asks for exists, and every file in css/ and js/ is asked for
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
for (const f of [...scripts, ...styles]) if (!exists(f)) errors.push(`index.html asks for ${f}, which does not exist`);
for (const dir of ['css', 'js', 'js/demos', 'content']) {
  for (const name of fs.readdirSync(here(dir))) {
    const f = dir + '/' + name;
    if (/\.(js|css)$/.test(name) && ![...scripts, ...styles].includes(f)) warnings.push(`${f} is not listed in index.html, so the page does not use it`);
  }
}

// --- load the content the way the browser does
const ctx = vm.createContext({ console: { warn() {} } }); // the checks below say the same things more precisely
const run = (f) => {
  if (!exists(f)) return;
  try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { errors.push(`${f} could not be read: ${e.message}${/:\d+/.test(String(e.stack).split('\n')[0]) ? ' (' + String(e.stack).split('\n')[0] + ')' : ''}`); }
};
const order = () => { try { return vm.runInContext('SITE.board.order', ctx) || []; } catch { return []; } };
for (const f of scripts) {
  if (f === 'js/load-projects.js') {
    for (const id of order()) {
      if (exists(`content/projects/${id}.js`)) run(`content/projects/${id}.js`);
      else errors.push(`content/board.js lists "${id}" in order, but there is no file content/projects/${id}.js`);
    }
  } else if (f === 'js/core.js' || f === 'js/flights.js' || f.startsWith('content/') || f.startsWith('js/demos/')) run(f);
  else if (exists(f)) { try { new vm.Script(read(f), { filename: f }); } catch (e) { errors.push(`${f} has a typing mistake: ${e.message}`); } } // the other scripts need a browser: only check they parse
}
let SITE;
try { SITE = vm.runInContext('SITE', ctx); } catch (e) { errors.push('js/core.js did not load, so nothing else can be checked'); }

if (SITE && SITE.flights) {
  const BOARD = /^[ A-Z0-9/:\-.&!]*$/; // the only characters the flaps have (js/flap.js)
  const DATE = /^\d{4}-\d{2}-\d{2}$/;
  const onBoard = (where, text) => { if (!BOARD.test(String(text).toUpperCase())) errors.push(`${where}: "${text}" has a character the board cannot show (letters, digits, space and / : - . & ! only)`); };
  const link = (where, l) => { if (!l || !l.label || !/^(https:\/\/|mailto:)/.test(l.href || '')) errors.push(`${where}: every link needs a label and an href that starts with https:// or mailto:`); };
  let images = 0, videos = 0;
  const isVideo = (src) => /\.(mp4|webm)$/i.test(src || '');

  // --- content/me.js
  const me = SITE.me || {};
  for (const k of ['name', 'airport', 'line', 'about']) if (!me[k]) errors.push(`content/me.js: ${k} is missing`);
  if (me.airport && !/^[A-Z]{3}$/.test(me.airport)) errors.push('content/me.js: airport should be three capital letters');
  (me.links || []).forEach((l) => link('content/me.js', l));

  // --- content/settings.js
  const s = SITE.settings;
  const lastFlight = `${s.flightPrefix} ${s.firstFlight + SITE.flights.length + SITE.held.length - 1}`;
  if (lastFlight.length > 6) errors.push(`content/settings.js: flight numbers like "${lastFlight}" are longer than the 6 flaps the board has for them`);
  onBoard('content/settings.js flightPrefix', s.flightPrefix);
  onBoard('content/settings.js gateLetter', s.gateLetter);

  // --- content/statuses.js and css/status.css
  const statuses = Object.keys(SITE.statuses);
  if (!statuses.includes('SCHEDULED')) errors.push('content/statuses.js: SCHEDULED is missing; the held gates use it');
  const statusCss = exists('css/status.css') ? read('css/status.css') : '';
  for (const name of statuses) {
    onBoard('content/statuses.js', name);
    if (name.length > 10) errors.push(`content/statuses.js: "${name}" is longer than the 10 flaps of the remarks column`);
    const cls = '.s-' + name.toLowerCase().replace(/\s+/g, '-');
    if (!statusCss.includes(cls + ' ')) errors.push(`css/status.css has no colour for ${name}: add a line starting  ${cls} { --c: ...; }`);
  }

  // --- content/board.js
  SITE.held.forEach((h) => {
    if (!h.name || h.name.length > 17) errors.push(`content/board.js held: "${h.name}" must be 1 to 17 letters`);
    onBoard('content/board.js held', h.name);
  });
  if (!SITE.board.announcements.length) errors.push('content/board.js: announcements is empty');
  if (new Set(SITE.board.order).size !== SITE.board.order.length) errors.push('content/board.js: order lists the same project twice');
  if (!SITE.flights.length) errors.push('content/board.js: order has no projects');

  // --- project files that exist but are not on the board
  for (const name of fs.readdirSync(here('content/projects'))) {
    const id = name.replace(/\.js$/, '');
    if (name.endsWith('.js') && !name.startsWith('_') && !SITE.board.order.includes(id)) warnings.push(`content/projects/${name} is not in order in content/board.js, so it is not shown`);
  }

  // --- each project on the board
  for (const id of SITE.board.order) {
    const p = SITE.projects[id], at = `content/projects/${id}.js`;
    if (!p) { if (exists(at)) errors.push(`${at}: its id must be '${id}', the same as the file name`); continue; }
    for (const k of ['name', 'date', 'status', 'kind', 'accent', 'tagline', 'body']) if (!p[k]) errors.push(`${at}: ${k} is missing`);
    for (const k of ['points', 'stack', 'facts', 'links']) if (!Array.isArray(p[k])) errors.push(`${at}: ${k} must be a list in [ ] (use [] for none)`);
    if (p.date && !DATE.test(p.date)) errors.push(`${at}: date must look like 2026-01-31`);
    if (p.status && (!statuses.includes(p.status) || p.status === 'SCHEDULED')) errors.push(`${at}: status "${p.status}" is not one of ${statuses.filter((x) => x !== 'SCHEDULED').join(', ')}`);
    if (p.accent && !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(p.accent)) errors.push(`${at}: accent must be a colour like #12b76a`);
    if (p.name && p.name.length > 24 && !p.short) errors.push(`${at}: name is over 24 letters, so it needs a short name too`);
    if (p.name && p.name.length > 17 && !p.short) warnings.push(`${at}: name is over 17 letters and has no short name, so phones cut it off`);
    if (p.short && p.short.length > 17) errors.push(`${at}: short must be 17 letters or fewer`);
    if (p.alt && p.alt.length > 10) errors.push(`${at}: alt must be 10 letters or fewer`);
    for (const k of ['name', 'short', 'alt']) if (p[k]) onBoard(`${at} ${k}`, p[k]);
    (Array.isArray(p.links) ? p.links : []).forEach((l) => link(at, l));
    (Array.isArray(p.facts) ? p.facts : []).forEach((f) => { if (!Array.isArray(f) || f.length !== 2) errors.push(`${at}: each fact is a pair like ['Label', 'value']`); });
    if (p.demo && !SITE.demos[p.demo]) errors.push(`${at}: there is no demo called "${p.demo}" (it needs js/demos/${p.demo}.js, listed in index.html)`);
    const m = p.media || {};
    if (!['wide', 'phones', 'square'].includes(m.kind)) errors.push(`${at}: media.kind must be 'wide', 'phones' or 'square'`);
    if (!Array.isArray(m.shots)) errors.push(`${at}: media.shots must be a list in [ ] (use [] for none)`);
    for (const shot of [...(Array.isArray(m.shots) ? m.shots : []), ...(m.phones || [])]) {
      const [src, alt, poster] = Array.isArray(shot) ? shot : [];
      if (isVideo(src)) videos++; else images++;
      if (!src || !exists(src)) errors.push(`${at}: picture ${src} does not exist`);
      if (!alt || alt.length <= 10) errors.push(`${at}: picture ${src} needs a description of more than 10 letters`);
      if (isVideo(src)) {
        if (!poster || isVideo(poster) || !exists(poster)) errors.push(`${at}: video ${src} needs a poster picture that exists, as the third item: ['file.mp4', 'description', 'poster.jpg']`);
        if (exists(src) && fs.statSync(here(src)).size > 25e6) warnings.push(`${at}: video ${src} is over 25 MB, which is slow to load (GitHub refuses files over 100 MB)`);
      } else if (src && !/\.(jpe?g|png|gif|webp|svg)$/i.test(src)) errors.push(`${at}: ${src} is not a kind of picture or video the page can show (jpg, png, gif, webp, mp4, webm)`);
    }
    const log = p.log || {};
    if (!DATE.test(log.first || '') || !DATE.test(log.last || '') || typeof log.commits !== 'number') errors.push(`${at}: log needs first and last dates like 2026-01-31 and a commits number`);
  }

  if (!errors.length) console.log(`ok: ${SITE.flights.length} projects, ${images} images, ${videos} videos, ${SITE.held.length} held gates`);
}

for (const w of warnings) console.log('note: ' + w);
for (const e of errors) console.log('FIX: ' + e);
process.exit(errors.length ? 1 : 0);
