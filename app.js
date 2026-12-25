// Builds the whole page from projects.js. No framework, no build step.
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const day = (d) => new Date(d + 'T12:00:00');
  const fmt = (d, o = { day: 'numeric', month: 'short', year: 'numeric' }) => day(d).toLocaleDateString('en-GB', o);
  const statusClass = (s) => 's-' + s.toLowerCase().replace(/\s+/g, '-');
  const STATUS = {
    'LIVE': 'anyone can use it right now',
    'IN SERVICE': 'running at home, used every day',
    'BOARDING': 'soft launch, doors still open',
    'LANDED': 'finished and parked',
    'SCHEDULED': 'not started yet',
  };

  /* ---------- words about me ---------- */
  $('airport').textContent = ME.airport;
  $('brandName').textContent = $('heroName').textContent = ME.name;
  $('heroLine').textContent = ME.line;
  $('about').textContent = ME.about;
  $('gateRange').textContent = PROJECTS[0].gate + '–' + PROJECTS[PROJECTS.length - 1].gate;
  $('copy').textContent = '© ' + new Date().getFullYear() + ' ' + ME.name;
  $('links').innerHTML = ME.links
    .map((l) => `<li><a href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-out"/></svg></a></li>`)
    .join('');
  function ext(href) { return /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''; }

  /* ---------- split-flap board ---------- */
  const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/:-.&!';
  const FLIP = [{ transform: 'rotateX(-88deg)', filter: 'brightness(.45)' }, { transform: 'rotateX(0)', filter: 'none' }];
  const MAX_FLIPS = 9; // a real board would spin through all 43 letters; this keeps a row under a second

  let soundOn = false, actx = null, lastTick = 0;
  function tick() {
    if (!soundOn) return;
    const now = performance.now();
    if (now - lastTick < 26) return;
    lastTick = now;
    const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
    o.type = 'square';
    o.frequency.value = 1500 + Math.random() * 900;
    g.gain.setValueAtTime(0.025, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    o.connect(g).connect(actx.destination);
    o.start(t);
    o.stop(t + 0.04);
  }
  $('sound').addEventListener('click', () => {
    soundOn = !soundOn;
    if (soundOn && !actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    $('sound').setAttribute('aria-pressed', soundOn);
    $('soundState').textContent = soundOn ? 'on' : 'off';
    if (soundOn) { buildBoard(); flapRows(); } // blank the board and flap it again, so turning sound on makes a noise
  });

  function flap(cell, target, delay) {
    if (!CHARS.includes(target)) target = ' ';
    cell._to = target; // the latest target wins, even mid-spin
    if (reduced || delay < 0) { cell._c = cell.textContent = target; return; }
    if (cell._busy) return;
    cell._busy = true;
    setTimeout(function step() {
      const cur = cell._c || ' ';
      if (cur === cell._to) { cell._busy = false; return; }
      const n = CHARS.length, j = CHARS.indexOf(cell._to);
      let i = CHARS.indexOf(cur);
      i = (j - i + n) % n > MAX_FLIPS ? (j - MAX_FLIPS + n) % n : (i + 1) % n;
      cell._c = cell.textContent = CHARS[i];
      cell.animate(FLIP, 95);
      tick();
      setTimeout(step, 42 + Math.random() * 30);
    }, delay);
  }
  function setText(group, text, delay = 0, stagger = 16) {
    const cells = group.children;
    const t = String(text).toUpperCase().padEnd(cells.length).slice(0, cells.length);
    for (let i = 0; i < cells.length; i++) flap(cells[i], t[i], delay < 0 ? -1 : delay + i * stagger);
  }

  const board = $('board'), rowsEl = $('boardRows');
  const ROWS = PROJECTS.map((p) => ({ p, href: '#gate-' + p.id, flight: p.flight, name: p.name, short: p.short, gate: p.gate, status: p.status }))
    .concat(SCHEDULED.map((s) => ({ href: '#scheduled', flight: s.flight, name: s.name, gate: '--', status: 'SCHEDULED' })));
  let cols = [], destLen = 0;

  function layout() {
    const cs = getComputedStyle(board);
    const inner = board.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const wide = inner >= 700;
    // widths are in cells; a gap between groups is about one cell, the lamp about one and a half
    destLen = wide ? 24 : 17;
    cols = wide
      ? [['flight', 6, 'Flight'], ['dest', destLen, 'Destination'], ['gate', 2, 'Gt'], ['remarks', 10, 'Remarks']]
      : [['dest', destLen, 'Destination'], ['flight', 6, 'Flight'], ['remarks', 10, 'Remarks']];
    const units = wide ? 6 + destLen + 2 + 10 + 3 + 1.6 : destLen + 0.2;
    const unit = Math.min(28, inner / units);
    board.style.setProperty('--cell', Math.max(11, unit - 2).toFixed(2) + 'px');
    board.classList.toggle('narrow', !wide);
    return wide;
  }

  function buildBoard() {
    layout();
    $('boardHead').innerHTML = cols.map(([k, n, label]) => `<span class="h h-${k}" style="--n:${n}">${label}</span>`).join('');
    rowsEl.innerHTML = ROWS.map((r, i) => {
      const groups = cols.map(([k, n]) => `<span class="g g-${k}" data-k="${k}" style="--n:${n}">${'<span class="c"></span>'.repeat(n)}</span>`).join('');
      const label = `${r.name}, flight ${r.flight}, ${r.gate === '--' ? 'no gate yet' : 'gate ' + r.gate}, ${r.status.toLowerCase()}`;
      return `<a class="row ${statusClass(r.status)}" role="row" href="${r.href}" data-i="${i}" aria-label="${esc(label)}"><i class="lamp" aria-hidden="true"></i><span class="cells" aria-hidden="true">${groups}</span></a>`;
    }).join('');
  }

  function rowText(r, k) {
    if (k === 'dest') return r.name.length > destLen && r.short ? r.short : r.name;
    return { flight: r.flight, gate: r.gate, remarks: r.showAlt && r.p ? r.p.alt : r.status }[k];
  }
  function flapRows(instant) {
    rowsEl.querySelectorAll('.row').forEach((el, i) => {
      el.querySelectorAll('.g').forEach((g, c) => setText(g, rowText(ROWS[i], g.dataset.k), instant ? -1 : i * 110 + c * 60));
    });
  }

  buildBoard();
  flapRows();
  let lastW = board.clientWidth, rz;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      if (board.clientWidth === lastW) return;
      lastW = board.clientWidth;
      buildBoard();
      flapRows(true);
    }, 150);
  });

  // Every few seconds one flight flips its remark to something more specific, then back.
  setInterval(() => {
    if (document.hidden || reduced) return;
    const live = ROWS.filter((r) => r.p && r.p.alt);
    const r = live[Math.floor(Math.random() * live.length)];
    r.showAlt = !r.showAlt;
    const g = rowsEl.querySelector(`.row[data-i="${ROWS.indexOf(r)}"] .g-remarks`);
    if (g) setText(g, rowText(r, 'remarks'), 0, 30);
  }, 3200);

  /* ---------- ticker and legend ---------- */
  const run = ANNOUNCEMENTS.map((a) => `<span>${esc(a)}</span>`).join('');
  $('ticker').innerHTML = run + run; // twice, so the loop has no seam
  $('ticker').style.animationDuration = ANNOUNCEMENTS.join('').length * 0.22 + 's';
  $('legend').innerHTML = Object.keys(STATUS)
    .filter((s) => ROWS.some((r) => r.status === s))
    .map((s) => `<li class="${statusClass(s)}"><i class="lamp"></i><b>${s}</b> ${STATUS[s]}</li>`)
    .join('');

  /* ---------- gates ---------- */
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

  function media(p) {
    const shots = p.media.shots;
    if (!shots.length) {
      return `<div class="media media-empty" aria-hidden="true"><span>${esc(p.gate)}</span><b>${esc(p.name)}</b><svg viewBox="0 0 32 32"><use href="#i-plane"/></svg></div>`;
    }
    const phones = (list) => list.map(([src, alt]) => `<button type="button" class="phone zoom" data-src="${esc(src)}" data-alt="${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>`).join('');
    if (p.media.kind === 'phones') return `<div class="media media-phones">${phones(shots)}</div>`;
    const [src, alt] = shots[0];
    const thumbs = shots.length < 2 ? '' : `<div class="thumbs" role="group" aria-label="More screenshots of ${esc(p.name)}">${shots
      .map(([s, a], i) => `<button type="button" class="thumb" aria-pressed="${i === 0}" data-src="${esc(s)}" data-alt="${esc(a)}"><img src="${esc(s)}" alt="${esc(a)}" loading="lazy"></button>`)
      .join('')}</div>`;
    return `<div class="media media-${p.media.kind}"><button type="button" class="shot zoom" data-src="${esc(src)}" data-alt="${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>${thumbs}${p.media.phones ? `<div class="media-phones with-wide">${phones(p.media.phones)}</div>` : ''}</div>`;
  }

  $('gates').innerHTML = PROJECTS.map((p, i) => `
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
          ${media(p)}
          <div class="pass">
            <div class="pass-band"><span>Boarding pass</span><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#i-plane"/></svg><span>${esc(p.flight)}</span></div>
            <div class="pass-body">
              <p class="pass-text">${esc(p.body)}</p>
              <ul class="points">${p.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              <dl class="facts">${p.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
              <ul class="chips" aria-label="Built with">${p.stack.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
              ${p.links.length ? `<p class="pass-links">${p.links.map((l, n) => `<a class="btn${n ? ' btn-ghost' : ''}" href="${esc(l.href)}"${ext(l.href)}>${esc(l.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-out"/></svg></a>`).join('')}</p>` : ''}
            </div>
            <div class="pass-stub" aria-hidden="true">
              <div><small>From</small><b>${esc(ME.airport)}</b></div>
              <svg viewBox="0 0 32 32"><use href="#i-plane"/></svg>
              <div><small>To</small><b>${esc(p.id.slice(0, 3).toUpperCase())}</b></div>
              <div><small>Date</small><b>${fmt(p.date, { day: '2-digit', month: 'short' }).toUpperCase()}</b></div>
              <div><small>Seat</small><b>${i + 1}A</b></div>
              <i class="barcode" ${barcode(p.id + p.flight)}></i>
            </div>
          </div>
        </div>
        ${p.demo ? `<div class="demo" data-demo="${p.demo}"></div>` : ''}
      </div>
    </article>`).join('');

  /* ---------- playable demos: a project with `demo: 'hotcold'` gets one under its gate ---------- */
  const DEMOS = {
    // A pocket round of Terminal Treasure Hunter: same thermometer, flattened to 2D, digging instead of walking.
    hotcold(el) {
      const N = 12, BOMBS = 14, LEVELS = ['FREEZING', 'COLD', 'COOL', 'MILD', 'WARM', 'HOT', 'SCORCHING'];
      el.innerHTML = `<div class="demo-bar" aria-hidden="true"><i></i><i></i><i></i><span>./px --pocket</span></div>
        <div class="demo-body">
          <div class="demo-grid" role="group" aria-label="Treasure grid, ${N} by ${N}">${Array.from({ length: N * N }, (_, i) => `<button type="button" aria-label="Row ${Math.floor(i / N) + 1}, column ${(i % N) + 1}"></button>`).join('')}</div>
          <div class="demo-side">
            <p class="demo-title">Play a round right here</p>
            <p>A pocket version of the real thing: the same hot and cold thermometer, flattened to two dimensions. One square hides the treasure, ${BOMBS} hide bombs. Dig.</p>
            <p class="demo-out" aria-live="polite"></p>
            <div class="thermo" aria-hidden="true"><i></i></div>
            <button type="button" class="demo-new">New map</button>
          </div>
        </div>`;
      const cells = [...el.querySelectorAll('.demo-grid button')], out = el.querySelector('.demo-out'), bar = el.querySelector('.thermo i');
      const dist = (a, b) => Math.hypot((a % N) - (b % N), Math.floor(a / N) - Math.floor(b / N));
      const pick = () => Math.floor(Math.random() * N * N);
      let treasure, bombs, digs, over;
      function reset() {
        treasure = -1; digs = 0; over = false;
        cells.forEach((c) => { c.className = ''; c.textContent = ''; c.disabled = false; });
        bar.style.width = '0';
        out.textContent = '> pick any square to start digging';
      }
      function deal(start) { // dealt after the first dig, so the first dig is never a bomb and never a win
        do treasure = pick(); while (dist(treasure, start) < 4);
        bombs = new Set();
        while (bombs.size < BOMBS) { const b = pick(); if (b !== start && dist(b, treasure) > 1.5) bombs.add(b); }
      }
      function end(text) {
        over = true;
        out.textContent = text;
        cells.forEach((c, i) => {
          c.disabled = true;
          if (i === treasure) { c.textContent = '★'; c.classList.add('win'); } else if (bombs.has(i)) { c.textContent = '✹'; c.classList.add('bomb'); }
        });
      }
      function dig(i) {
        if (over || cells[i].disabled) return;
        if (treasure < 0) deal(i);
        digs++;
        cells[i].disabled = true;
        if (i === treasure) { bar.style.width = '100%'; return end(`> TREASURE. ${digs} digs. Fewer is better.`); }
        if (bombs.has(i)) { cells[i].classList.add('hit'); return end(`> BOOM. Dig ${digs} was a bomb.`); }
        const level = Math.max(0, 6 - Math.floor(dist(i, treasure) / 1.7));
        cells[i].className = 'l' + level;
        bar.style.width = ((level + 1) / 8) * 100 + '%';
        out.textContent = `> dig ${digs}: ${LEVELS[level]}`;
      }
      el.querySelector('.demo-grid').addEventListener('click', (e) => { const i = cells.indexOf(e.target); if (i >= 0) dig(i); });
      el.querySelector('.demo-new').addEventListener('click', reset);
      reset();
    },
  };
  document.querySelectorAll('.demo').forEach((el) => DEMOS[el.dataset.demo](el));

  // thumbnails swap the big picture; the big picture opens the lightbox
  const lightbox = $('lightbox');
  document.addEventListener('click', (e) => {
    const thumb = e.target.closest('.thumb');
    if (thumb) {
      const m = thumb.closest('.media'), shot = m.querySelector('.shot'), img = shot.firstElementChild;
      m.querySelectorAll('.thumb').forEach((t) => t.setAttribute('aria-pressed', t === thumb));
      img.src = shot.dataset.src = thumb.dataset.src;
      img.alt = shot.dataset.alt = thumb.dataset.alt;
      return;
    }
    const zoom = e.target.closest('.zoom');
    if (zoom) {
      $('lightboxImg').src = zoom.dataset.src;
      $('lightboxImg').alt = $('lightboxCap').textContent = zoom.dataset.alt;
      lightbox.showModal();
    } else if (e.target === lightbox || e.target.closest('#lightboxClose')) {
      lightbox.close();
    }
  });

  /* ---------- flight log ---------- */
  const total = PROJECTS.reduce((n, p) => n + p.log.commits, 0);
  const first = PROJECTS.map((p) => p.log.first).sort()[0], last = PROJECTS.map((p) => p.log.last).sort().pop();
  const months = (day(last).getFullYear() - day(first).getFullYear()) * 12 + day(last).getMonth() - day(first).getMonth();
  const games = PROJECTS.filter((p) => /game/i.test(p.kind)).length;
  $('tiles').innerHTML = [[PROJECTS.length, 'flights on the board'], [total, 'commits logged'], [games, 'of them are games'], [months, 'months since the first one']]
    .map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join('');
  const most = Math.max(...PROJECTS.map((p) => p.log.commits));
  $('logtable').innerHTML =
    '<thead><tr><th scope="col">Flight</th><th scope="col">Project</th><th scope="col">First commit</th><th scope="col">Latest</th><th scope="col">Commits</th></tr></thead><tbody>' +
    [...PROJECTS].sort((a, b) => a.log.first.localeCompare(b.log.first)).map((p) =>
      `<tr style="--accent:${p.accent}"><td class="mono">${esc(p.flight)}</td><th scope="row"><a href="#gate-${p.id}">${esc(p.name)}</a></th><td>${fmt(p.log.first)}</td><td>${fmt(p.log.last)}</td><td class="bar"><i style="width:${Math.max(2, (p.log.commits / most) * 100)}%"></i><b>${p.log.commits || "–"}</b></td></tr>`).join('') +
    '</tbody>';

  /* ---------- scheduled ---------- */
  $('schedGrid').innerHTML = SCHEDULED.map((s, i) =>
    `<div class="hold"><div class="gate-sign"><small>Gate</small><b>A${PROJECTS.length + i + 1}</b></div><p class="mono">${esc(s.flight)}</p><h3>${esc(s.name)}</h3><p>Gate held. Aircraft not yet built.</p></div>`).join('');

  /* ---------- colour schemes: ?themes shows the picker, ?theme=blue opens in one ---------- */
  const THEMES = ['yellow', 'blue', 'green', 'tangerine', 'subway', 'sky', 'pink'];
  const query = new URLSearchParams(location.search);
  if (query.has('themes') || query.has('theme')) {
    const bar = document.createElement('div');
    bar.className = 'themes';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Colour scheme');
    bar.innerHTML = THEMES.map((t) => `<button type="button" data-theme="${t}" aria-label="${t}"></button>`).join('') + '<output></output>';
    const pick = (t) => {
      document.documentElement.dataset.theme = t;
      bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.theme === t));
      bar.querySelector('output').textContent = t;
      document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--sign').trim();
      history.replaceState(null, '', '?theme=' + t + location.hash);
    };
    bar.addEventListener('click', (e) => e.target.dataset.theme && pick(e.target.dataset.theme));
    document.body.append(bar);
    pick(THEMES.includes(query.get('theme')) ? query.get('theme') : 'yellow');
  }

  /* ---------- clock, scroll plane, reveal ---------- */
  const clock = $('clock');
  const tock = () => { clock.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); };
  tock();
  setInterval(tock, 10000);

  const plane = $('routePlane');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    plane.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.gate, .log, .sched').forEach((el) => io.observe(el));
})();
