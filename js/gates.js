// One section ("gate") per project, in board order: gate sign, title, pictures, boarding pass, and a playable demo if it has one.
// The pictures come from js/media.js, the pass from js/pass.js, demos from js/demos/. Looks are in css/gates.css.
(() => {
  const { $, esc, statusClass } = SITE.util;

  $('gates').innerHTML = SITE.flights.map((p, i) => `
    <article class="gate${i % 2 ? ' flip' : ''}" id="gate-${p.id}" style="--accent:${p.accent}" aria-labelledby="t-${p.id}">
      <div class="wrap">
        <header class="gate-head">
          <div class="gate-sign" aria-hidden="true"><small>Gate</small><b>${esc(p.gate)}</b></div>
          <div class="gate-title">
            <p class="kicker"><span>${esc(p.flight)}</span><span>${esc(p.kind)}</span><span class="status ${statusClass(p.status)}"><i class="lamp"></i>${esc(p.status)}</span></p>
            <h2 id="t-${p.id}">${esc(p.name)}</h2>
            <p class="tagline">${esc(p.tagline)}</p>
          </div>
        </header>
        <div class="gate-grid">
          ${SITE.parts.media(p)}
          ${SITE.parts.pass(p)}
        </div>
        ${p.demo ? `<div class="demo" data-demo="${esc(p.demo)}"></div>` : ''}
      </div>
    </article>`).join('');

  // start each playable demo: a project with `demo: 'hotcold'` gets SITE.demos.hotcold
  document.querySelectorAll('.demo').forEach((el) => {
    const start = SITE.demos[el.dataset.demo];
    if (start) start(el);
    else { el.remove(); console.warn(`No demo called "${el.dataset.demo}". Is its file in js/demos/ and listed in index.html?`); }
  });
})();
