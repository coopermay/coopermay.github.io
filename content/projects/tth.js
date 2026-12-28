// Terminal Treasure Hunter. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'tth',
  name: 'Terminal Treasure Hunter',
  short: 'Treasure Hunter',
  date: '2025-07-24',
  status: 'LANDED',
  alt: 'CI PASSING',
  kind: 'Terminal game',
  accent: '#d4a106',
  tagline: 'Hot. Cold. Boom.',
  body:
    'A 3D treasure hunt played in a terminal. You move through a 59 by 59 by 59 grid with only a thermometer that runs from "absolutely freezing" to "SCORCHING", there are bombs you cannot see, and when it ends a Python script replays your path as an animated 3D plot.',
  points: [
    '10 to 40 bombs a game, each with a 3 by 3 by 3 kill zone, always placed so the map can be won',
    'Every game prints its seed, and the same seed always makes the same map',
    'Key handling returns an outcome without doing any input or output, so the rules are tested on their own',
    'Catch2 tests generate 500 seeded worlds; GitHub Actions builds on Linux and macOS with warnings as errors',
  ],
  stack: ['C++17', 'Catch2', 'Make', 'GitHub Actions', 'Python', 'matplotlib'],
  facts: [['World', '59 × 59 × 59'], ['Thermometer', '11 levels'], ['Commits', '16']],
  links: [{ label: 'Source', href: 'https://github.com/coopermay/terminal-treasure-hunter' }],
  media: {
    kind: 'square',
    shots: [['assets/tth/demo.gif', 'Animated 3D replay of a game: a path winding past red bombs toward a gold star']],
  },
  demo: 'hotcold', // a playable pocket version under the gate (js/demos/hotcold.js)
  log: { first: '2025-07-24', last: '2026-09-30', commits: 16 },
});
