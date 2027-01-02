// What moves on the front page. page.js calls SITE.motion() each time it draws the projects.
//   - a project with a video in its tile: the big project's plays by itself, the others while pointed at
//     (or, on a touch screen, while in the middle of the screen)
//   - a project without one: its pictures step through while pointed at (a gif plays while pointed at)
// Nothing moves if the visitor asked for less motion or to save data.
SITE.motion = () => {
  const { small, still, calm } = SITE.util;
  if (calm) return;
  const touch = matchMedia('(hover: none)').matches;
  document.querySelectorAll('.proj').forEach((card) => {
    const v = card.querySelector('video'), p = SITE.projects.find((x) => x.id === card.dataset.id);
    const play = () => v.play().catch(() => {}); // a browser may refuse to play: then the still picture simply stays

    if (v && (touch || card.matches('.lead'))) {
      // wait until the page has finished loading, so the video never slows the first pictures; stop when scrolled away
      const area = card.matches('.lead') ? '0px' : '-45% 0px'; // the whole screen, or only a band across its middle
      const watch = () => new IntersectionObserver((es) => (es[es.length - 1].isIntersecting ? play() : v.pause()), { rootMargin: area }).observe(v);
      if (document.readyState === 'complete') watch(); else addEventListener('load', watch, { once: true });
      return;
    }
    if (v) { card.onmouseenter = play; card.onmouseleave = () => v.pause(); return; }

    const imgs = [...card.querySelectorAll('.tile img')], shots = p.media.shots.map(still);
    const srcs = shots.length === 1 && /\.gif$/i.test(shots[0]) ? [small(shots[0]), shots[0]] : shots.map(small);
    if (srcs.length < 2) return;
    let n = 0, timer;
    const show = () => imgs.forEach((im, i) => { im.src = srcs[(i + n) % srcs.length]; });
    const step = () => { n++; show(); };
    card.onmouseenter = () => {
      srcs.forEach((u) => { new Image().src = u; }); // fetch them now, so each step is instant
      if (srcs.length === 2 && imgs.length === 1) step(); else timer = setInterval(step, 1000);
    };
    card.onmouseleave = () => { clearInterval(timer); n = 0; show(); };
  });
};
