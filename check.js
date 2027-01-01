// node check.js
// Checks the site before you publish: prints "ok", or a list of what to fix and where.
// It reads the same files the page does, in the order index.html lists them.
const fs = require('fs'), path = require('path'), vm = require('vm');
const here = (f) => path.join(__dirname, f);
const exists = (f) => fs.existsSync(here(f));
const read = (f) => fs.readFileSync(here(f), 'utf8');
const errors = [], warnings = [];

// --- every file index.html asks for exists, and every file in js/ and content/ is asked for
const html = read('index.html');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
const preloads = [...html.matchAll(/<link rel="preload" href="([^"]+)"/g)].map((m) => m[1]);
for (const f of [...scripts, ...styles, ...preloads]) if (!exists(f)) errors.push(`index.html asks for ${f}, which does not exist`);
// files the stylesheets name, such as the font
for (const css of styles.filter(exists)) for (const m of read(css).matchAll(/url\(([^)]+)\)/g)) {
  const f = path.join(path.dirname(css), m[1].replace(/["']/g, ''));
  if (!exists(f)) errors.push(`${css} asks for ${f}, which does not exist`);
}
for (const name of fs.readdirSync(here('js'))) if (name.endsWith('.js') && !scripts.includes('js/' + name)) warnings.push(`js/${name} is not listed in index.html, so the page does not use it`);
for (const name of fs.readdirSync(here('content/projects'))) {
  if (name.endsWith('.js') && !name.startsWith('_') && !scripts.includes('content/projects/' + name)) warnings.push(`content/projects/${name} is not listed in index.html, so it is not shown`);
}

// --- load the words the way the browser does; only check that the other scripts have no typing mistakes (they need a browser to run)
const ctx = vm.createContext({});
vm.runInContext('var SITE = { projects: [], demos: {}, project(p) { this.projects.push(p); } };', ctx);
for (const f of scripts.filter(exists)) {
  try {
    if (f.startsWith('content/')) vm.runInContext(read(f), ctx, { filename: f }); else new vm.Script(read(f), { filename: f });
  } catch (e) { errors.push(`${f} has a typing mistake: ${e.message}`); }
}
const SITE = vm.runInContext('SITE', ctx);

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isVideo = (src) => /\.(mp4|webm)$/i.test(src || '');
const small = (f) => f.replace(/([^/]+)\.\w+$/, 'small/$1.jpg');
const link = (where, l) => { if (!l || !l.label || !/^(https:\/\/|mailto:)/.test(l.href || '')) errors.push(`${where}: every link needs a label and an href that starts with https:// or mailto:`); };
let images = 0, videos = 0, stale = false;

// --- content/me.js
const me = SITE.me || {};
if (!me.name) errors.push('content/me.js: name is missing');
if (!Array.isArray(me.links)) errors.push('content/me.js: links must be a list in [ ] (use [] for none)');
(me.links || []).forEach((l) => link('content/me.js', l));

// --- each project
if (!SITE.projects.length) errors.push('index.html lists no project files');
const seen = new Set();
for (const p of SITE.projects) {
  const at = `content/projects/${p.id}.js`;
  if (!p.id || !scripts.includes(at)) { errors.push(`a project's id is "${p.id}", but there is no file ${at} in index.html: the id must be the same as the file name`); continue; }
  if (seen.has(p.id)) errors.push(`${at} is listed twice in index.html`);
  seen.add(p.id);
  for (const k of ['name', 'date', 'status', 'kind', 'accent', 'tagline', 'body']) if (!p[k]) errors.push(`${at}: ${k} is missing`);
  for (const k of ['points', 'stack', 'facts', 'links']) if (!Array.isArray(p[k])) errors.push(`${at}: ${k} must be a list in [ ] (use [] for none)`);
  if (p.date && !DATE.test(p.date)) errors.push(`${at}: date must look like 2026-01-31`);
  if (p.accent && !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(p.accent)) errors.push(`${at}: accent must be a colour like #12b76a`);
  (Array.isArray(p.links) ? p.links : []).forEach((l) => {
    link(at, l);
    if (l && l.icon && !html.includes(`id="i-${l.icon}"`)) errors.push(`${at}: there is no icon called "${l.icon}" in index.html`);
  });
  (Array.isArray(p.facts) ? p.facts : []).forEach((f) => { if (!Array.isArray(f) || f.length !== 2) errors.push(`${at}: each fact is a pair like ['Label', 'value']`); });
  if (p.demo && !(exists(`js/demos/${p.demo}.js`) && exists(`css/demos/${p.demo}.css`))) errors.push(`${at}: the demo "${p.demo}" needs js/demos/${p.demo}.js and css/demos/${p.demo}.css`);
  if (p.clip && !(isVideo(p.clip) && exists(p.clip))) errors.push(`${at}: clip ${p.clip} must be an mp4 or webm file that exists`);
  if (p.clip && exists(p.clip) && fs.statSync(here(p.clip)).size > 3e6) warnings.push(`${at}: clip ${p.clip} is over 3 MB; it plays on the front page, so keep it short and small`);
  const m = p.media || {};
  if (!['wide', 'phones', 'square'].includes(m.kind)) errors.push(`${at}: media.kind must be 'wide', 'phones' or 'square'`);
  if (!Array.isArray(m.shots) || !m.shots.length) { errors.push(`${at}: media.shots needs at least one picture`); continue; }
  m.shots.forEach((shot) => check(at, shot, true));
  (m.phones || []).forEach((shot) => check(at, shot, false));
  const log = p.log || {};
  if (!DATE.test(log.first || '') || !DATE.test(log.last || '') || typeof log.commits !== 'number') errors.push(`${at}: log needs first and last dates like 2026-01-31 and a commits number`);
}

// one picture or video. The front page shows small copies of `shots`, so those need one each (node small.js makes them)
function check(at, shot, onFront) {
  const [src, alt, poster] = Array.isArray(shot) ? shot : [];
  if (isVideo(src)) videos++; else images++;
  if (!src || !exists(src)) return errors.push(`${at}: picture ${src} does not exist`);
  if (!alt || alt.length <= 10) errors.push(`${at}: picture ${src} needs a description of more than 10 letters`);
  let still = src;
  if (isVideo(src)) {
    if (!poster || isVideo(poster) || !exists(poster)) return errors.push(`${at}: video ${src} needs a poster picture that exists, as the third item: ['file.mp4', 'description', 'poster.jpg']`);
    if (fs.statSync(here(src)).size > 25e6) warnings.push(`${at}: video ${src} is over 25 MB, which is slow to load (GitHub refuses files over 100 MB)`);
    still = poster;
  } else if (!/\.(jpe?g|png|gif|webp)$/i.test(src)) errors.push(`${at}: ${src} is not a kind of picture or video the page can show (jpg, png, gif, webp, mp4, webm)`);
  if (onFront && (!exists(small(still)) || fs.statSync(here(small(still))).mtimeMs < fs.statSync(here(still)).mtimeMs)) stale = true;
}
if (stale) errors.push('some small pictures are missing or out of date: run  node small.js');

if (!errors.length) console.log(`ok: ${SITE.projects.length} projects, ${images} images, ${videos} videos, ${SITE.projects.filter((p) => p.clip).length} clips`);
for (const w of warnings) console.log('note: ' + w);
for (const e of errors) console.log('FIX: ' + e);
process.exit(errors.length ? 1 : 0);
