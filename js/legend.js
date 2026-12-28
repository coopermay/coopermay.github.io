// The key under the board: each status that is on the board right now, and what it means (content/statuses.js).
(() => {
  const { $, statusClass } = SITE.util;
  const inUse = new Set([...SITE.flights, ...SITE.held].map((r) => r.status));
  $('legend').innerHTML = Object.keys(SITE.statuses)
    .filter((s) => inUse.has(s))
    .map((s) => `<li class="${statusClass(s)}"><i class="lamp"></i><b>${s}</b> ${SITE.statuses[s]}</li>`)
    .join('');
})();
