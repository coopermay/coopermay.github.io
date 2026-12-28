// Numbers the flights. Turns the order in content/board.js into:
//   SITE.flights  the projects on the board, in order, each given its flight number, gate and seat
//   SITE.held     the empty gates that follow them
// Loaded after everything in content/ and before every file that draws something.
(() => {
  const { flightPrefix, firstFlight, gateLetter } = SITE.settings;
  const number = (i) => ({ flight: `${flightPrefix} ${firstFlight + i}`, gate: gateLetter + (i + 1), seat: i + 1 + 'A' });

  SITE.flights = SITE.board.order
    .filter((id) => {
      if (!SITE.projects[id]) console.warn(`content/board.js lists "${id}", but content/projects/${id}.js is missing or its id is different`);
      return SITE.projects[id]; // a missing project is skipped, so one typo does not blank the page
    })
    .map((id, i) => Object.assign(SITE.projects[id], number(i)));

  SITE.held = SITE.board.held.map((name, i) => ({ name, status: 'SCHEDULED', ...number(SITE.flights.length + i) }));
})();
