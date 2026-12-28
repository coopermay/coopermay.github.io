// The Flight log section: four number tiles, and a table of every project's commits, oldest first.
// Reads each project's `log` and `kind`. Looks are in css/flightlog.css.
(() => {
  const { $, esc, day, fmt } = SITE.util;
  const flights = SITE.flights;

  const total = flights.reduce((n, p) => n + p.log.commits, 0);
  const first = flights.map((p) => p.log.first).sort()[0], last = flights.map((p) => p.log.last).sort().pop();
  const months = (day(last).getFullYear() - day(first).getFullYear()) * 12 + day(last).getMonth() - day(first).getMonth();
  const games = flights.filter((p) => /game/i.test(p.kind)).length; // any project whose `kind` contains the word "game"

  // the four tiles, as [number, words under it]
  $('tiles').innerHTML = [[flights.length, 'flights on the board'], [total, 'commits logged'], [games, 'of them are games'], [months, 'months since the first one']]
    .map(([n, l]) => `<div class="tile"><b>${n}</b><span>${l}</span></div>`).join('');

  const most = Math.max(...flights.map((p) => p.log.commits));
  $('logtable').innerHTML =
    '<thead><tr><th scope="col">Flight</th><th scope="col">Project</th><th scope="col">First commit</th><th scope="col">Latest</th><th scope="col">Commits</th></tr></thead><tbody>' +
    [...flights].sort((a, b) => a.log.first.localeCompare(b.log.first)).map((p) =>
      `<tr style="--accent:${p.accent}"><td class="mono">${esc(p.flight)}</td><th scope="row"><a href="#gate-${p.id}">${esc(p.name)}</a></th><td>${fmt(p.log.first)}</td><td>${fmt(p.log.last)}</td><td class="bar"><i style="width:${Math.max(2, (p.log.commits / most) * 100)}%"></i><b>${p.log.commits || '–'}</b></td></tr>`).join('') +
    '</tbody>';
})();
