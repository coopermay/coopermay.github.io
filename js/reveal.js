// Adds the class `in` to each gate, the flight log and the scheduled section the first time it scrolls into view.
// css/reveal.css does the sliding. Loaded last, so everything it watches already exists.
(() => {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.gate, .log, .sched').forEach((el) => io.observe(el));
})();
