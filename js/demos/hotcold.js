// A pocket round of Terminal Treasure Hunter: same thermometer, flattened to 2D, digging instead of walking.
// A project gets it under its gate by saying  demo: 'hotcold'. Looks are in css/demo-hotcold.css.
SITE.demos.hotcold = (el) => {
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
    cells.forEach((c) => { c.className = ''; c.textContent = ''; c.removeAttribute('aria-disabled'); });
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
      c.setAttribute('aria-disabled', true);
      if (i === treasure) { c.textContent = '★'; c.classList.add('win'); } else if (bombs.has(i)) { c.textContent = '✹'; c.classList.add('bomb'); }
    });
  }
  function dig(i) {
    if (over || cells[i].hasAttribute('aria-disabled')) return;
    if (treasure < 0) deal(i);
    digs++;
    cells[i].setAttribute('aria-disabled', true); // not  disabled , which would throw the keyboard out of the grid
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
};
