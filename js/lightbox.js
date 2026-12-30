// Clicking a screenshot opens it full size; a video opens with its controls and starts playing.
// Clicking outside it or on the × closes it. Looks are in css/lightbox.css.
(() => {
  const { $, isVideo } = SITE.util;
  const lightbox = $('lightbox'), img = $('lightboxImg'), video = $('lightboxVideo');

  document.addEventListener('click', (e) => {
    const zoom = e.target.closest('.zoom');
    if (zoom) {
      const playing = isVideo(zoom.dataset.src);
      img.hidden = playing;
      video.hidden = !playing;
      if (playing) {
        video.src = zoom.dataset.src;
        video.poster = zoom.dataset.poster || '';
        video.setAttribute('aria-label', zoom.dataset.alt);
        video.play().catch(() => {}); // if the browser refuses, the play button is still there
      } else {
        img.src = zoom.dataset.src;
        img.alt = zoom.dataset.alt;
      }
      $('lightboxCap').textContent = zoom.dataset.alt;
      lightbox.showModal();
    } else if (e.target === lightbox || e.target.closest('#lightboxClose')) {
      lightbox.close();
    }
  });

  // however it is closed (the ×, a click outside, the Escape key), stop the video and let go of the file
  lightbox.addEventListener('close', () => {
    if (lightbox.open) return; // the close event can arrive late, after the next one has already been opened
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
})();
