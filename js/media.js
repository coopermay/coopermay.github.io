// A gate's pictures and videos: phone frames, or one big screenshot with thumbnails, or a coloured poster when there are none.
// Gives js/gates.js SITE.parts.media(project). Looks are in css/media.css.
// A shot is [file, description]. A video is [file, description, poster picture]: the poster is what shows until it plays.
(() => {
  const { esc, isVideo } = SITE.util;

  const still = ([src, , poster]) => (isVideo(src) ? poster : src); // the picture to show for a shot
  const data = ([src, alt, poster]) => `data-src="${esc(src)}" data-alt="${esc(alt)}"${poster ? ` data-poster="${esc(poster)}"` : ''}`;

  // a phone frame holds a screenshot, or a video that plays silently on a loop while it is on screen
  const phones = (list) => list.map((shot) => `<button type="button" class="phone zoom" ${data(shot)}>${isVideo(shot[0])
    ? `<video src="${esc(shot[0])}" poster="${esc(shot[2])}" aria-label="${esc(shot[1])}" muted loop playsinline preload="none"></video>`
    : `<img src="${esc(shot[0])}" alt="${esc(shot[1])}" loading="lazy">`}</button>`).join('');

  SITE.parts.media = (p) => {
    const shots = p.media.shots;
    if (!shots.length) {
      return `<div class="media media-empty" aria-hidden="true"><span>${esc(p.gate)}</span><b>${esc(p.name)}</b><svg viewBox="0 0 32 32"><use href="#i-plane"/></svg></div>`;
    }
    if (p.media.kind === 'phones') return `<div class="media media-phones">${phones(shots)}</div>`;
    const video = (shot) => (isVideo(shot[0]) ? ' is-video' : ''); // adds the play badge; clicking plays it full size
    const thumbs = shots.length < 2 ? '' : `<div class="thumbs" role="group" aria-label="More screenshots of ${esc(p.name)}">${shots
      .map((shot, i) => `<button type="button" class="thumb${video(shot)}" aria-pressed="${i === 0}" ${data(shot)}><img src="${esc(still(shot))}" alt="${esc(shot[1])}" loading="lazy"></button>`)
      .join('')}</div>`;
    return `<div class="media media-${p.media.kind}"><button type="button" class="shot zoom${video(shots[0])}" ${data(shots[0])}><img src="${esc(still(shots[0]))}" alt="${esc(shots[0][1])}" loading="lazy"></button>${thumbs}${p.media.phones ? `<div class="media-phones with-wide">${phones(p.media.phones)}</div>` : ''}</div>`;
  };

  // clicking a thumbnail swaps the big picture
  document.addEventListener('click', (e) => {
    const thumb = e.target.closest('.thumb');
    if (!thumb) return;
    const m = thumb.closest('.media'), shot = m.querySelector('.shot'), img = shot.firstElementChild;
    m.querySelectorAll('.thumb').forEach((t) => t.setAttribute('aria-pressed', t === thumb));
    shot.dataset.src = thumb.dataset.src;
    shot.dataset.poster = thumb.dataset.poster || '';
    shot.classList.toggle('is-video', isVideo(thumb.dataset.src));
    img.src = thumb.dataset.poster || thumb.dataset.src;
    img.alt = shot.dataset.alt = thumb.dataset.alt;
  });

  // phone videos play only while they are on screen, and not at all for visitors who asked for less motion
  document.addEventListener('DOMContentLoaded', () => {
    if (SITE.util.reducedMotion()) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      e.target.muted = true; // browsers only let a video start by itself when it is silent
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.25 });
    document.querySelectorAll('.phone video').forEach((v) => io.observe(v));
  });
})();
