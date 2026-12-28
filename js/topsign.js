// The top bar: your airport code and name, the clock, and the plane that moves as the page scrolls.
// (The sound button is in js/sound.js. The menu links are plain HTML in index.html.)
(() => {
  const { $ } = SITE.util;

  $('airport').textContent = SITE.me.airport;
  $('brandName').textContent = SITE.me.name;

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
})();
