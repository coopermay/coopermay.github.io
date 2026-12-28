// The amber announcements scrolling under the board. The sentences are in content/board.js.
(() => {
  const { $, esc } = SITE.util;
  const lines = SITE.board.announcements;
  const run = lines.map((a) => `<span>${esc(a)}</span>`).join('');
  $('ticker').innerHTML = run + run; // twice, so the loop has no seam
  $('ticker').style.animationDuration = lines.join('').length * SITE.settings.tickerSpeed + 's';
})();
