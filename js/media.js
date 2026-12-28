// A gate's pictures: phone frames, or one big screenshot with thumbnails, or a coloured poster when there are none.
// Gives js/gates.js SITE.parts.media(project). Looks are in css/media.css.
(() => {
  const { esc } = SITE.util;

  const phones = (list) => list.map(([src, alt]) => `<button type="button" class="phone zoom" data-src="${esc(src)}" data-alt="${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>`).join('');

  SITE.parts.media = (p) => {
    const shots = p.media.shots;
    if (!shots.length) {
      return `<div class="media media-empty" aria-hidden="true"><span>${esc(p.gate)}</span><b>${esc(p.name)}</b><svg viewBox="0 0 32 32"><use href="#i-plane"/></svg></div>`;
    }
    if (p.media.kind === 'phones') return `<div class="media media-phones">${phones(shots)}</div>`;
    const [src, alt] = shots[0];
    const thumbs = shots.length < 2 ? '' : `<div class="thumbs" role="group" aria-label="More screenshots of ${esc(p.name)}">${shots
      .map(([s, a], i) => `<button type="button" class="thumb" aria-pressed="${i === 0}" data-src="${esc(s)}" data-alt="${esc(a)}"><img src="${esc(s)}" alt="${esc(a)}" loading="lazy"></button>`)
      .join('')}</div>`;
    return `<div class="media media-${p.media.kind}"><button type="button" class="shot zoom" data-src="${esc(src)}" data-alt="${esc(alt)}"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></button>${thumbs}${p.media.phones ? `<div class="media-phones with-wide">${phones(p.media.phones)}</div>` : ''}</div>`;
  };

  // clicking a thumbnail swaps the big picture
  document.addEventListener('click', (e) => {
    const thumb = e.target.closest('.thumb');
    if (!thumb) return;
    const m = thumb.closest('.media'), shot = m.querySelector('.shot'), img = shot.firstElementChild;
    m.querySelectorAll('.thumb').forEach((t) => t.setAttribute('aria-pressed', t === thumb));
    img.src = shot.dataset.src = thumb.dataset.src;
    img.alt = shot.dataset.alt = thumb.dataset.alt;
  });
})();
