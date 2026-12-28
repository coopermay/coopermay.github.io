// Clicking a screenshot opens it full size; clicking outside it or on the × closes it. Looks are in css/lightbox.css.
(() => {
  const { $ } = SITE.util;
  const lightbox = $('lightbox');
  document.addEventListener('click', (e) => {
    const zoom = e.target.closest('.zoom');
    if (zoom) {
      $('lightboxImg').src = zoom.dataset.src;
      $('lightboxImg').alt = $('lightboxCap').textContent = zoom.dataset.alt;
      lightbox.showModal();
    } else if (e.target === lightbox || e.target.closest('#lightboxClose')) {
      lightbox.close();
    }
  });
})();
