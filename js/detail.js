// One project's write-up. It opens in the <dialog id="detail"> as a panel from the right, and the page address
// gets #id (may.lc/#lift), so a project can be linked to. Everything it shows is already in memory, so it opens at once.
//   Esc or a click outside closes it.  Left and right arrow keys go to the previous and next project.
SITE.detail = (() => {
  const { $, esc, isVideo, still, on, link } = SITE.util, ps = SITE.projects;
  const dlg = $('detail');

  const shot = (s) => (isVideo(s[0])
    ? `<video controls playsinline preload="none" poster="${s[2]}" src="${s[0]}" aria-label="${esc(s[1])}"></video>`
    : `<img src="${s[0]}" alt="${esc(s[1])}" decoding="async">`);

  const html = (p) => {
    const i = ps.indexOf(p), prev = ps[(i + ps.length - 1) % ps.length], next = ps[(i + 1) % ps.length];
    return `<article>
      <button class="d-close" aria-label="Close">Close</button>
      <header class="d-head">
        <p class="d-kind">${esc(p.kind)} <span>${p.year}</span> <span>${esc(p.status)}</span></p>
        <h2>${esc(p.name)}</h2>
        <p class="d-tag">${esc(p.tagline)}</p>
        ${p.links.length ? `<p class="d-links">${p.links.map((l, n) => link(l, n ? 'btn ghost' : 'btn')).join('')}</p>` : ''}
      </header>
      <div class="d-shots${p.tall ? ' tall' : ''}" tabindex="0" role="group" aria-label="Pictures">${[...p.media.shots, ...(p.media.phones || [])].map(shot).join('')}</div>
      <div class="d-text">
        <p class="d-body">${esc(p.body)}</p>
        ${p.points.length ? `<ul class="d-points">${p.points.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${p.facts.length ? `<dl class="d-facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
        ${p.stack.length ? `<p class="d-stack">${p.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
      </div>
      ${p.demo ? '<div class="demo" id="demo"></div>' : ''}
      <nav class="d-nav" aria-label="Other projects"><a href="#${prev.id}" rel="prev">← ${esc(prev.name)}</a><a href="#${next.id}" rel="next">${esc(next.name)} →</a></nav>
    </article>`;
  };

  // a playable demo's two files are fetched the first time a project that has one is opened
  const loaded = {};
  function demo(name) {
    const run = () => { const el = $('demo'); if (el && SITE.demos[name]) SITE.demos[name](el); };
    if (loaded[name]) return run();
    loaded[name] = true;
    document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="css/demos/${name}.css">`);
    const s = document.createElement('script');
    s.src = `js/demos/${name}.js`; s.onload = run;
    document.head.append(s);
  }

  // shows the project the address names, or closes the panel if it names none.  #gate-lift is the old site's form of #lift
  const current = () => ps.find((x) => x.id === location.hash.slice(1).replace(/^gate-/, ''));
  let shown; // the id on show now, so the same project is never drawn twice in a row
  function show() {
    const p = current();
    if (!p) { shown = ''; if (dlg.open) dlg.close(); return; }
    if (p.id === shown && dlg.open) return;
    shown = p.id;
    dlg.style.setProperty('--accent', p.accent);
    dlg.style.setProperty('--on', on(p.accent));
    dlg.innerHTML = html(p);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    dlg.querySelector('.d-close').focus({ preventScroll: true }); // the old contents are gone, so put the keyboard back inside
    if (p.demo) demo(p.demo);
  }
  // a project opened from the page is marked in the history, so closing it can step back instead of leaving a Back press that does nothing
  const go = (id, replace) => { history[replace ? 'replaceState' : 'pushState'](replace ? history.state : 'opened', '', '#' + id); show(); };

  function start() {
    // a click on any link to a project opens it straight away, without waiting for the browser to follow the link
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || !ps.some((p) => '#' + p.id === a.getAttribute('href'))) return;
      e.preventDefault();
      go(a.getAttribute('href').slice(1), dlg.open); // moving between projects inside the panel does not pile up Back steps
    });
    // pointing at a project fetches its first full-size picture, so the panel opens with it already there
    const warm = new Set();
    document.addEventListener('mouseover', (e) => {
      const card = e.target.closest && e.target.closest('.proj');
      if (!card || warm.has(card.dataset.id)) return;
      warm.add(card.dataset.id);
      new Image().src = still(ps.find((p) => p.id === card.dataset.id).media.shots[0]);
    });
    dlg.addEventListener('close', () => {
      shown = '';
      dlg.querySelectorAll('video').forEach((v) => v.pause()); // a closed panel would go on playing, sound and all
      if (!current()) return; // closed by Back: the address is already right
      if (history.state === 'opened') history.back(); else history.replaceState(null, '', location.pathname + location.search);
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.d-close')) dlg.close(); });
    document.addEventListener('keydown', (e) => {
      if (!dlg.open || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.metaKey || e.altKey || e.ctrlKey) return;
      if (e.target.closest('video, .d-shots, .demo, input, textarea')) return; // leave the arrows to a video, the row of pictures or a demo
      const i = ps.indexOf(current());
      go(ps[(i + (e.key === 'ArrowRight' ? 1 : ps.length - 1)) % ps.length].id, true);
      e.preventDefault();
    });
    addEventListener('popstate', show);   // Back and Forward
    addEventListener('hashchange', show); // an address typed or pasted by hand
    show();
  }
  return { start };
})();
