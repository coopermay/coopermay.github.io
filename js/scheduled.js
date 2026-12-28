// The Scheduled section: one dashed card per held gate (content/board.js, `held`). Looks are in css/scheduled.css.
(() => {
  const { $, esc } = SITE.util;
  $('schedGrid').innerHTML = SITE.held.map((s) =>
    `<div class="hold"><div class="gate-sign"><small>Gate</small><b>${esc(s.gate)}</b></div><p class="mono">${esc(s.flight)}</p><h3>${esc(s.name)}</h3><p>Gate held. Aircraft not yet built.</p></div>`).join('');
})();
