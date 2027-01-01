// The boarding pass beside a gate's pictures: description, bullet points, facts, tech chips, links, and the stub with its barcode.
// Gives js/gates.js SITE.parts.pass(project). Looks are in css/pass.css.
(() => {
  const { esc, ext, fmt } = SITE.util;

  // Stripes that look like a barcode. The same seed always draws the same stripes.
  function barcode(seed) {
    let h = 2166136261, x = 0;
    for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const stops = [];
    for (let i = 0; i < 56; i++) {
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      const w = 1 + ((h >>> 9) & 3);
      stops.push(`${i % 2 ? 'transparent' : 'currentColor'} ${x}px ${x + w}px`);
      x += w;
    }
    return `style="width:${x}px;background:linear-gradient(90deg,${stops.join(',')})"`;
  }

  SITE.parts.pass = (p) => `
          <div class="pass">
            <div class="pass-band"><span>Boarding pass</span><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#i-plane"/></svg><span>${esc(p.flight)}</span></div>
            <div class="pass-body">
              <p class="pass-text">${esc(p.body)}</p>
              <ul class="points">${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              <dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
              <ul class="chips" aria-label="Built with">${p.stack.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              ${p.links.length ? `<p class="pass-links">${p.links.map((l, n) => `<a class="btn${n ? ' btn-ghost' : ''}" href="${esc(l.href)}"${ext(l.href)}>${l.icon ? `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${esc(l.icon)}"/></svg>` : ''}${esc(l.label)}${l.icon ? '' : '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-out"/></svg>'}</a>`).join('')}</p>` : ''}
            </div>
            <div class="pass-stub" aria-hidden="true">
              <div><small>From</small><b>${esc(SITE.me.airport)}</b></div>
              <svg viewBox="0 0 32 32"><use href="#i-plane"/></svg>
              <div><small>To</small><b>${esc(p.id.slice(0, 3).toUpperCase())}</b></div>
              <div><small>Date</small><b>${fmt(p.date, { day: '2-digit', month: 'short' }).toUpperCase()}</b></div>
              <div><small>Seat</small><b>${esc(p.seat)}</b></div>
              <i class="barcode" ${barcode(p.id + p.flight)}></i>
            </div>
          </div>`;
})();
