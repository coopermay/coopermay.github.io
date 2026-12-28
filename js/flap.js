// The split-flap effect: one cell steps through the alphabet until it reaches its letter.
// Gives the rest of the site SITE.flap.setText(group, text). Knows nothing about flights or the board.
(() => {
  const CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/:-.&!'; // the only characters a flap has, in the order it turns through them
  const MAX_FLIPS = 9;   // a real board would spin through all 43; this keeps a row under a second
  const STEP_MS = 42;    // pause between two flips of one cell (plus up to STEP_JITTER_MS at random)
  const STEP_JITTER_MS = 30;
  const FLIP_MS = 95;    // how long one flip's fold-down animation lasts
  const FLIP = [{ transform: 'rotateX(-88deg)', filter: 'brightness(.45)' }, { transform: 'rotateX(0)', filter: 'none' }];
  const reduced = SITE.util.reducedMotion();

  // Send one cell to `target`. A negative delay, or a visitor who asked for less motion, sets it at once.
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
      cell.animate(FLIP, FLIP_MS);
      SITE.sound.tick();
      setTimeout(step, STEP_MS + Math.random() * STEP_JITTER_MS);
    }, delay);
  }

  SITE.flap = {
    CHARS,
    // Write `text` across a group of cells, each starting `stagger` ms after the one before.
    setText(group, text, delay = 0, stagger = 16) {
      const cells = group.children;
      const t = String(text).toUpperCase().padEnd(cells.length).slice(0, cells.length);
      for (let i = 0; i < cells.length; i++) flap(cells[i], t[i], delay < 0 ? -1 : delay + i * stagger);
    },
  };
})();
