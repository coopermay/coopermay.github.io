// Loaded first. Makes SITE, the one shared object every other file hangs things on, plus a few helpers.
// The files in content/ fill in SITE.me, SITE.board, SITE.statuses, SITE.settings and, through SITE.project(), SITE.projects.
// Each file in js/ after this one builds one part of the page and touches nothing else.
const SITE = {
  projects: {}, // every project by id, whether or not it is on the board
  demos: {},    // playable demos by name, added by js/demos/*.js
  parts: {},    // pieces of a gate's HTML, added by js/media.js and js/pass.js

  // content/projects/*.js call this once each
  project(p) { SITE.projects[p.id] = p; },

  util: {
    $: (id) => document.getElementById(id),
    // makes text safe to drop into HTML
    esc: (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
    // links to other sites open in a new tab
    ext: (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''),
    day: (d) => new Date(d + 'T12:00:00'),
    fmt: (d, o = { day: 'numeric', month: 'short', year: 'numeric' }) => SITE.util.day(d).toLocaleDateString('en-GB', o),
    // 'IN SERVICE' -> 's-in-service', the class css/status.css colours
    statusClass: (s) => 's-' + s.toLowerCase().replace(/\s+/g, '-'),
    reducedMotion: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    // a shot is a video when its file name ends in .mp4 or .webm
    isVideo: (src) => /\.(mp4|webm)$/i.test(src),
  },
};
