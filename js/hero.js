// The big Departures sign: your name, your one-line description, and the range of gates.
// (The word "Departures" itself is plain HTML in index.html.)
(() => {
  const { $ } = SITE.util;
  $('heroName').textContent = SITE.me.name;
  $('heroLine').textContent = SITE.me.line;
  $('gateRange').textContent = SITE.flights[0].gate + '–' + SITE.flights[SITE.flights.length - 1].gate;
})();
