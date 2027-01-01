// The start of everything: SITE, which every other file adds to or reads from, and a few small helpers.
const SITE = {
  projects: [], // in the order index.html lists their files
  project(p) {
    p.year = p.date.slice(0, 4);
    p.game = /game/i.test(p.kind);          // the Games filter
    p.tall = p.media.kind === 'phones';     // phone screens: shown three in a row
    SITE.projects.push(p);
  },
  demos: {}, // playable demos add themselves here (js/demos/)
};

SITE.util = (() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isVideo = (f) => /\.(mp4|webm)$/i.test(f);
  // a link that leaves this site opens in a new tab and gets an arrow
  const leaves = (href) => /^https?:/.test(href) && new URL(href).host !== location.host;
  return {
    $: (id) => document.getElementById(id),
    esc,
    isVideo,
    // the small copy of a picture, made by  node small.js :  assets/x/name.png  ->  assets/x/small/name.jpg
    small: (f) => f.replace(/([^/]+)\.\w+$/, 'small/$1.jpg'),
    // the still picture for a shot: the shot itself, or a video's poster
    still: (shot) => (isVideo(shot[0]) ? shot[2] : shot[0]),
    // white text on a colour if it is readable there (a contrast of 3.6 or more), near-black if not
    on(hex) {
      const h = hex.length === 4 ? '#' + [...hex.slice(1)].map((c) => c + c).join('') : hex;
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) >= 3.6 ? '#fff' : '#14141a';
    },
    // one link. cls is 'btn', 'btn ghost' or '' for a plain underlined link
    link(l, cls = '') {
      const icon = l.icon ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${esc(l.icon)}"/></svg>` : '';
      return `<a${cls ? ` class="${cls}"` : ''} href="${esc(l.href)}"${leaves(l.href) ? ' target="_blank" rel="noopener"' : ''}>${icon}${esc(l.label)}${leaves(l.href) && !cls ? ' ↗' : ''}</a>`;
    },
    // true if the visitor asked their device for less motion, or to save data: then nothing plays by itself
    calm: matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator.connection && navigator.connection.saveData),
  };
})();
