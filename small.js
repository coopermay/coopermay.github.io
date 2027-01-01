// node small.js
// Makes the small copy of every picture, which the front page shows so it loads fast:
//   assets/lift/p-today.jpg  ->  assets/lift/small/p-today.jpg
// Run it after adding or replacing a picture. It only makes copies that are missing or older than their picture.
// Wide pictures become 800 px wide, phone screens 360 px wide. It uses sips, which every Mac has.
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
process.chdir(__dirname);
const ctx = vm.createContext({});
vm.runInContext('var SITE = { projects: [], project(p) { this.projects.push(p); } };', ctx);
for (const [, f] of fs.readFileSync('index.html', 'utf8').matchAll(/<script src="(content\/projects\/[^"]+)"/g)) vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
let made = 0;
for (const p of vm.runInContext('SITE.projects', ctx)) {
  for (const s of p.media.shots) { // the front page only shows shots, never the extra `phones` row
    const src = /\.(mp4|webm)$/i.test(s[0]) ? s[2] : s[0];
    const out = src.replace(/([^/]+)\.\w+$/, 'small/$1.jpg');
    if (!fs.existsSync(src) || (fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs)) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '58', '--resampleWidth', p.media.kind === 'phones' ? '360' : '800', src, '--out', out], { stdio: 'ignore' });
    console.log('made', out, Math.round(fs.statSync(out).size / 1024) + ' KB');
    made++;
  }
}
console.log(made ? `${made} small pictures made` : 'every small picture is up to date');
