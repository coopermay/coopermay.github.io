// The footer: the words about you, your links, and the copyright year (all from content/me.js). Looks are in css/info.css.
(() => {
  const { $, esc, ext } = SITE.util;
  $('about').textContent = SITE.me.about;
  $('links').innerHTML = SITE.me.links
    .map((l) => `<li><a href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-out"/></svg></a></li>`)
    .join('');
  $('copy').textContent = '© ' + new Date().getFullYear() + ' ' + SITE.me.name;
})();
