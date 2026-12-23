// node check.js — catches the mistakes that would break the page after editing projects.js
const fs = require('fs');
const assert = require('assert');
const { ME, PROJECTS, SCHEDULED } = require('./projects.js');

const STATUSES = ['LIVE', 'IN SERVICE', 'BOARDING', 'LANDED'];
const BOARD = /^[ A-Z0-9/:\-.&!]*$/; // the only characters the flaps have
const seen = new Set();

assert(/^[A-Z]{3}$/.test(ME.airport), 'ME.airport must be three capital letters');
for (const p of PROJECTS) {
  const at = `project "${p.id}": `;
  for (const k of ['id', 'name', 'flight', 'gate', 'date', 'status', 'kind', 'accent', 'tagline', 'body']) assert(p[k], at + 'missing ' + k);
  for (const k of [p.id, p.flight, p.gate]) { assert(!seen.has(k), at + 'duplicate ' + k); seen.add(k); }
  assert(STATUSES.includes(p.status), at + 'status must be one of ' + STATUSES.join(', '));
  assert(/^\d{4}-\d\d-\d\d$/.test(p.date) && /^\d{4}-\d\d-\d\d$/.test(p.log.first) && /^\d{4}-\d\d-\d\d$/.test(p.log.last), at + 'dates must be YYYY-MM-DD');
  const onBoard = p.name.length <= 24 ? p.name : p.short;
  assert(onBoard && onBoard.length <= 24, at + 'name is over 24 letters, so it needs a `short`');
  assert(!p.short || p.short.length <= 17, at + '`short` must fit a phone: 17 letters');
  assert(p.name.length <= 17 || p.short, at + 'name is over 17 letters, so phones need a `short`');
  for (const t of [onBoard, p.short || '', p.alt || '', p.flight]) assert(BOARD.test(t.toUpperCase()), at + `"${t}" has a character the board cannot show`);
  assert(!p.alt || p.alt.length <= 10, at + '`alt` must be 10 letters or fewer');
  assert(['wide', 'phones', 'square'].includes(p.media.kind), at + 'media.kind');
  for (const [src, alt] of p.media.shots.concat(p.media.phones || [])) {
    assert(fs.existsSync(src), at + 'no such image: ' + src);
    assert(alt && alt.length > 10, at + 'image needs a description: ' + src);
  }
  for (const l of p.links) assert(l.label && /^https:\/\//.test(l.href), at + 'bad link');
}
for (const s of SCHEDULED) assert(s.flight && s.name && s.name.length <= 17, 'scheduled rows need a flight and a name of 17 letters or fewer');
console.log(`ok: ${PROJECTS.length} projects, ${PROJECTS.reduce((n, p) => n + p.media.shots.length, 0)} images, ${SCHEDULED.length} scheduled`);
