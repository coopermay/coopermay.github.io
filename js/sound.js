// The Sound button and the click a flap makes. Off until the visitor turns it on.
// Gives the rest of the site SITE.sound.tick(), and announces 'sound-on' so the board can flap again and be heard.
(() => {
  const { $ } = SITE.util;
  const PITCH = 1500, PITCH_SPREAD = 900, VOLUME = 0.025; // what one tick sounds like
  let on = false, actx = null, lastTick = 0;

  SITE.sound = {
    tick() {
      if (!on) return;
      const now = performance.now();
      if (now - lastTick < 26) return;
      lastTick = now;
      const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
      o.type = 'square';
      o.frequency.value = PITCH + Math.random() * PITCH_SPREAD;
      g.gain.setValueAtTime(VOLUME, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
      o.connect(g).connect(actx.destination);
      o.start(t);
      o.stop(t + 0.04);
    },
  };

  $('sound').addEventListener('click', () => {
    on = !on;
    if (on && !actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    $('sound').setAttribute('aria-pressed', on);
    $('soundState').textContent = on ? 'on' : 'off';
    if (on) document.dispatchEvent(new Event('sound-on'));
  });
})();
