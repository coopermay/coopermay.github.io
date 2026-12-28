// The departures board: one row per flight, then one per held gate. Looks are in css/board.css.
(() => {
  const { $, esc, statusClass } = SITE.util;
  const reduced = SITE.util.reducedMotion();
  const board = $('board'), rowsEl = $('boardRows');

  // The columns, as [key, width in cells, heading]. `dest` is the project name; its width is set in layout().
  const GATE_LEN = Math.max(2, ...SITE.flights.map((p) => p.gate.length)); // grows to 3 by itself at gate A10
  const WIDE_COLS = (dest) => [['flight', 6, 'Flight'], ['dest', dest, 'Destination'], ['gate', GATE_LEN, 'Gt'], ['remarks', 10, 'Remarks']];
  const NARROW_COLS = (dest) => [['dest', dest, 'Destination'], ['flight', 6, 'Flight'], ['remarks', 10, 'Remarks']]; // phones: name on one line, the rest under it
  const WIDE_FROM = 700;  // the board switches to the wide layout when its inside is at least this many px
  const DEST_WIDE = 24;   // letters of the project name that fit; a longer name uses the project's `short`
  const DEST_NARROW = 17;
  const MAX_CELL = 28, MIN_CELL = 11; // limits on one flap's width in px

  const ROWS = SITE.flights.map((p) => ({ p, href: '#gate-' + p.id, flight: p.flight, name: p.name, short: p.short, gate: p.gate, status: p.status }))
    .concat(SITE.held.map((s) => ({ href: '#scheduled', flight: s.flight, name: s.name, gate: '--', status: s.status })));
  let cols = [], destLen = 0;

  // Pick the columns and the cell size that fit the board's current width.
  function layout() {
    const cs = getComputedStyle(board);
    const inner = board.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const wide = inner >= WIDE_FROM;
    destLen = wide ? DEST_WIDE : DEST_NARROW;
    cols = wide ? WIDE_COLS(destLen) : NARROW_COLS(destLen);
    // widths are in cells; a gap between groups is about one cell, the lamp about one and a half
    const units = wide ? cols.reduce((n, c) => n + c[1], 0) + (cols.length - 1) + 1.6 : destLen + 0.2;
    const unit = Math.min(MAX_CELL, inner / units);
    board.style.setProperty('--cell', Math.max(MIN_CELL, unit - 2).toFixed(2) + 'px');
    board.classList.toggle('narrow', !wide);
  }

  // Draw the headings and every row with blank cells.
  function build() {
    layout();
    $('boardHead').innerHTML = cols.map(([k, n, label]) => `<span class="h h-${k}" style="--n:${n}">${label}</span>`).join('');
    rowsEl.innerHTML = ROWS.map((r, i) => {
      const groups = cols.map(([k, n]) => `<span class="g g-${k}" data-k="${k}" style="--n:${n}">${'<span class="c"></span>'.repeat(n)}</span>`).join('');
      const label = `${r.name}, flight ${r.flight}, ${r.gate === '--' ? 'no gate yet' : 'gate ' + r.gate}, ${r.status.toLowerCase()}`;
      return `<a class="row ${statusClass(r.status)}" role="row" href="${r.href}" data-i="${i}" aria-label="${esc(label)}"><i class="lamp" aria-hidden="true"></i><span class="cells" aria-hidden="true">${groups}</span></a>`;
    }).join('');
  }

  // What one column of one row should read.
  function rowText(r, k) {
    if (k === 'dest') return r.name.length > destLen && r.short ? r.short : r.name;
    return { flight: r.flight, gate: r.gate, remarks: r.showAlt && r.p ? r.p.alt : r.status }[k];
  }

  // Flap every row to its text, top row first. `instant` skips the animation.
  function flapRows(instant) {
    rowsEl.querySelectorAll('.row').forEach((el, i) => {
      el.querySelectorAll('.g').forEach((g, c) => SITE.flap.setText(g, rowText(ROWS[i], g.dataset.k), instant ? -1 : i * 110 + c * 60));
    });
  }

  build();
  flapRows();

  // rebuild when the board's width changes (a rotated phone, a resized window)
  let lastW = board.clientWidth, rz;
  addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => {
      if (board.clientWidth === lastW) return;
      lastW = board.clientWidth;
      build();
      flapRows(true);
    }, 150);
  });

  // turning the sound on blanks the board and flaps it again, so there is something to hear
  document.addEventListener('sound-on', () => { build(); flapRows(); });

  // Every few seconds one flight flips its remark to its `alt` words, or back.
  setInterval(() => {
    if (document.hidden || reduced) return;
    const live = ROWS.filter((r) => r.p && r.p.alt);
    const r = live[Math.floor(Math.random() * live.length)];
    r.showAlt = !r.showAlt;
    const g = rowsEl.querySelector(`.row[data-i="${ROWS.indexOf(r)}"] .g-remarks`);
    if (g) SITE.flap.setText(g, rowText(r, 'remarks'), 0, 30);
  }, SITE.settings.remarkFlipSeconds * 1000);
})();
