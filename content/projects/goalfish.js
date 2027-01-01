// Goalfish. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'goalfish',
  name: 'Goalfish',
  date: '2026-12-26',
  status: 'IN SERVICE',
  alt: 'IPHONE APP',
  kind: 'Arcade game',
  accent: '#6d5ae6',
  tagline: 'One-on-one soccer, played by flopping a ragdoll fish at the ball.',
  body:
    'An arcade soccer game for the phone where both players are floppy ragdoll fish. Hold anywhere to slow time, swipe towards the ball to aim, and let go to launch your goldfish. First to three goals beats the bot. It began as a fan remake of the 2019 iPhone game Soccer Fish, and has since been given its own name and colours.',
  points: [
    'Each fish is a chain of six linked parts. A launch pushes the middle, so the head and tail whip after it',
    'The bot sketches a spread of launches, rehearses the best few on a copy of the match, then fumbles its pick a little so it can be beaten',
    'Three arenas: Classic, Low gravity and Bumpers',
    'Every third win earns three keys to a room of nine chests. The coins buy six fish and six balls, which change looks only',
    'The physics and the bot have no drawing in them, so a test file runs kickoffs, the physics and the bot without a screen',
    'The whole game is one HTML file with its font built in, so it works offline. The iPhone app is a 77-line Swift wrapper that keeps the save where iOS will not clear it',
  ],
  stack: ['JavaScript', 'Canvas', 'No dependencies', 'Swift', 'WKWebView'],
  facts: [['To win', '3 goals'], ['Arenas', '3'], ['Game file', '950 lines']],
  links: [], // the repo is private, so no Source link
  media: {
    kind: 'phones',
    shots: [
      ['assets/goalfish/p-menu.jpg', 'The menu: the Goalfish logo over an orange and lavender pitch, a goldfish marked You facing a teal fish, and Store and Play buttons'],
      ['assets/goalfish/p-match.jpg', 'A match at 0 to 0 with 59 seconds left: the teal bot fish and the goldfish both in the air, chasing the ball towards the left goal'],
      ['assets/goalfish/p-store.jpg', 'The store: six fish from Goldie to Fish stick and six balls from Soccer to Starfish, each with a price in coins'],
    ],
  },
  log: { first: '2026-12-26', last: '2026-12-31', commits: 1 }, // put in git whole on 31 Dec 2026, so the count starts there
});
