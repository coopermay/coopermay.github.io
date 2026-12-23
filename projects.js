// Everything the site shows comes from this file.
// To add a project: copy one object in PROJECTS, change it, drop its images in assets/<id>/,
// then run `node check.js`. The board, the gate, the pass and the flight log all build themselves.

const ME = {
  name: 'Cooper May',
  airport: 'CMY', // three letters on the top sign
  // Edit these two lines freely: they're the only words about you on the page.
  line: 'I build games, trackers and odd little machines, then put them where people can use them.',
  about:
    'Computer science student at Auburn. Most of what is on this board was built in long sessions with Claude Code as a pair: I pick what to build and decide when it is good, and we both write it.',
  links: [
    { label: 'GitHub', href: 'https://github.com/coopermay' },
    // { label: 'Email', href: 'mailto:you@example.com' },
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/...' },
  ],
};

// status: LIVE (anyone can use it now) · IN SERVICE (running at home, used daily)
//         BOARDING (soft launch) · LANDED (finished) · SCHEDULED (not started)
// media.kind: 'wide' (16:9 screenshots), 'phones' (portrait screenshots), 'square'
// media.phones (optional, with 'wide'): portrait screenshots shown in a row under the wide ones
const PROJECTS = [
  {
    id: 'ctc',
    name: 'Crash Test Critters',
    short: 'Crash Critters',
    flight: 'CM 101',
    gate: 'A1',
    date: '2026-12-21', // the day it shipped (or first worked)
    status: 'LIVE',
    alt: 'ON ROBLOX', // the board flips to this now and then
    kind: 'Roblox game',
    accent: '#ff8a00',
    tagline: 'Launch a hamster into a city. Smash as much of it as you can.',
    body:
      'A launch-and-smash simulator on Roblox. You swivel a cannon, time a power meter, and send a critter in a crash-test suit through a town made of bricks. Damage pays cash, cash buys crates, crates hatch stranger critters. The mascot, Dent, pops up after every crash with a thumbs-up. He is always fine.',
    points: [
      'Power meter with GOOD, PERFECT and a one-frame FRAME PERFECT zone, so there is something to get good at',
      'Combo bounces, a slow-motion Crash Cam replay, and a Mega Tower the whole server brings down together',
      'Collector layer: crate tiers, rarities, a Crash Lab that earns while you are away, promo codes',
      'The server decides every payout; launch maths, towns and pacing are covered by Jest-Lua specs',
    ],
    stack: ['Luau', 'Rojo', 'Wally', 'Roblox Studio MCP', 'Jest-Lua', 'Selene', 'StyLua'],
    facts: [['Public since', '21 Dec 2026'], ['Server size', '6 players'], ['Commits', '80']],
    links: [], // add { label: 'Play on Roblox', href: '...' } here
    media: {
      kind: 'wide',
      shots: [
        ['assets/ctc/cover.jpg', 'Store thumbnail: a hamster in a crash helmet and vest flying through a burst of coloured bricks, with a penguin and a frog behind him'],
        ['assets/ctc/hud.jpg', 'In-game view from the cannon: a LAUNCH button, a cash counter, a Mega Tower timer, and a brick town in the distance'],
        ['assets/ctc/lineup.jpg', 'Store thumbnail: five critters in crash gear, with a golden one on a pedestal in the middle'],
        ['assets/ctc/meter.jpg', 'The power meter mid-sweep on a phone'],
        ['assets/ctc/tower.jpg', 'Store thumbnail of the Mega Tower'],
      ],
    },
    log: { first: '2026-12-15', last: '2026-12-23', commits: 80 },
  },
  {
    id: 'trapmaster',
    name: 'Trapmaster',
    flight: 'CM 102',
    gate: 'A2',
    date: '2026-12-14',
    status: 'LIVE',
    alt: 'ON ROBLOX',
    kind: 'Roblox game',
    accent: '#8a3ffc',
    tagline: 'One player runs the traps. Everyone else runs.',
    body:
      'An asymmetric obby. One player sits on a villain throne and fires spikes, fire vents, crumbling tiles and a very large boulder at everyone racing through a lava temple below. Runners score by finishing, the Trapmaster scores by stopping them, and the role moves every round.',
    points: [
      'A new track every round: 5 of 7 sections in random order, 2,520 possible courses',
      'The Trapmaster is drawn by tickets, so your odds climb each round you are not picked, and the lobby shows them',
      'Moving platforms run on each client from server time, so riders are carried smoothly and no server rule depends on where a platform is',
      'Bots that run the course and work the traps, so a solo player still gets a real round',
    ],
    stack: ['Luau', 'Rojo', 'Wally', 'Roblox Studio MCP', 'Jest-Lua'],
    facts: [['First public', '14 Dec 2026'], ['Round', '~2 minutes'], ['Commits', '81']],
    links: [],
    media: {
      kind: 'wide',
      shots: [
        ['assets/trapmaster/cover.jpg', 'Store thumbnail: three explorers running from a huge angry stone boulder while a king watches from a purple tower'],
        ['assets/trapmaster/control.jpg', 'Store thumbnail: a crowned stone fist slams a bridge over lava, with the words You control the traps'],
        ['assets/trapmaster/boulder.jpg', 'Store thumbnail of the boulder ramp'],
        ['assets/trapmaster/spikes.jpg', 'Store thumbnail of the spike traps'],
      ],
    },
    log: { first: '2026-12-14', last: '2026-12-22', commits: 81 },
  },
  {
    id: 'lift',
    name: 'Lift Tracker',
    flight: 'CM 103',
    gate: 'A3',
    date: '2026-09-30',
    status: 'IN SERVICE',
    alt: 'USED DAILY',
    kind: 'Web app',
    accent: '#2f7bf6',
    tagline: 'The most reps you have done at each weight, so you know what to beat.',
    body:
      'A gym log that answers one question at the machine: what do I have to do today to beat last time? It runs on a computer at home and opens on a phone like an app. Weights are stored exactly as the machine shows them (pounds, kilos or plates per side) and never converted.',
    points: [
      'Body-map figures light up the muscles you trained, and the home screen queues the groups you have left longest',
      'Insights: a seven-day muscle map, and lifts that have gone three weeks without a new record',
      'Each new device needs the owner to approve it from an emailed link before it can log in',
      'Postgres migrations run on start; backup and restore are one script each',
    ],
    stack: ['FastAPI', 'SQLModel', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'TanStack Query', 'Docker', 'Tailscale'],
    facts: [['In use since', 'Oct 2026'], ['Runs on', 'a home server'], ['Commits', '38']],
    links: [{ label: 'Source', href: 'https://github.com/coopermay/fitness-tracker' }],
    media: {
      kind: 'phones',
      shots: [
        ['assets/lift/p-home.jpg', 'Home screen: a list of muscle groups, each with a body figure highlighting that muscle in blue'],
        ['assets/lift/p-today.jpg', 'Today screen: leg extension with a best of 235 lbs for 10 and a goal of 240 lbs for 10, and a Log set button'],
        ['assets/lift/p-map.jpg', 'Insights screen: front and back body figures shaded by sets in the last seven days, with a table per muscle group'],
      ],
    },
    log: { first: '2026-09-30', last: '2026-12-23', commits: 38 },
  },
  {
    id: 'vector',
    name: 'Vector Flight Tracker',
    short: 'Flight Tracker',
    flight: 'CM 104',
    gate: 'A4',
    date: '2026-12-12',
    status: 'IN SERVICE',
    alt: 'TRACKING',
    kind: 'Web app',
    accent: '#00a8a8',
    tagline: 'Type a flight number. Ride along in 3D.',
    body:
      'Enter UA 782 or DL 1234 and follow the real aircraft over a night-lights or satellite map, from a chase camera, an orbit, or the cockpit with working instruments. It is one page and a small Python server that shares and caps requests so the public data sources are not hammered.',
    points: [
      'Chase, orbit and cockpit cameras that stay locked on the aircraft, with a model for each aircraft type',
      'The path flown, an arrival estimate, destination weather, nearby traffic, rain radar, the day and night line, and the ISS',
      'With nothing tracked, it tours interesting flights that are in the air right now',
      'Runs in Docker on a homelab and is shared through a Tailscale Funnel link, with no ports opened',
    ],
    stack: ['JavaScript', 'MapLibre GL', 'three.js', 'Python', 'Docker', 'Tailscale Funnel', 'ADS-B open data'],
    facts: [['First flight', '12 Dec 2026'], ['Files', 'one page, one server'], ['Commits', '11']],
    links: [{ label: 'Source', href: 'https://github.com/coopermay/vector-flight-tracker' }],
    media: {
      kind: 'wide',
      shots: [
        ['assets/vector/chase.jpg', 'Chase camera behind a Lufthansa A380 over city lights at night, with its route, altitude, speed, arrival time, destination weather and a nearby-traffic radar in panels around the map'],
        ['assets/vector/cockpit.jpg', 'Cockpit camera: the view through the windscreen at dusk with a head-up display and three working instruments below'],
        ['assets/vector/orbit.jpg', 'Orbit camera circling the aircraft above the lights of a city, with the flight path drawn in pink'],
      ],
    },
    log: { first: '2026-12-12', last: '2026-12-22', commits: 11 },
  },
  {
    id: 'netquest',
    name: 'NetQuest',
    flight: 'CM 105',
    gate: 'A5',
    date: '2026-12-23',
    status: 'LIVE',
    alt: 'PLAY NOW',
    kind: 'Browser game',
    accent: '#12b76a',
    tagline: 'A computer networks course you can walk around in.',
    body:
      'COMP 4320 as a first-person 3D game. You stuff bits on a moving belt, collide frames on a shared cable, carry a packet across a city as its courier, and fill in a TCP handshake by hand. Each zone is a short staged lesson where one rule changes at a time.',
    points: [
      'Three connected worlds, sixteen 3D zones, twelve chapter games on terminals, twelve hidden data shards',
      'Every generated problem is graded by pure functions that are checked against textbook examples',
      'A scripted player finishes all sixteen zones and tries every terminal, lift and portal, as the play-test',
      'Plain HTML and JavaScript with no build step; it lowers its own resolution when the frame rate drops',
    ],
    stack: ['JavaScript', 'three.js', 'No build step', 'GitHub Pages'],
    facts: [['Worlds', '3'], ['Zones', '16'], ['Chapter games', '12']],
    links: [
      { label: 'Play it', href: 'https://coopermay.github.io/netquest/' },
      { label: 'Source', href: 'https://github.com/coopermay/netquest' },
    ],
    media: {
      kind: 'wide',
      shots: [
        ['assets/netquest/homelab.jpg', 'The Homelab world in first person: a dark hall with glowing pedestals labelled The Framer, The Parity Rings, The Divider and The Token Ring'],
        ['assets/netquest/city.jpg', 'The City world at night: towers with lit windows around a ring-shaped plaza, with signs for the Directory and a courier job'],
        ['assets/netquest/parity.jpg', 'Inside the Parity Rings zone: data and parity bits as pillars inside a red ring, with a multiple-choice question about what the receiver can work out'],
        ['assets/netquest/codex.jpg', 'The codex: travel buttons for the three worlds, a list of all sixteen zones, and twelve data shards still hidden'],
      ],
    },
    log: { first: '2026-12-22', last: '2026-12-23', commits: 2 },
  },
  {
    id: 'goblins',
    name: 'Couch Goblins',
    flight: 'CM 106',
    gate: 'A6',
    date: '2026-12-23',
    status: 'BOARDING',
    alt: 'PREVIEW',
    kind: 'Party game',
    accent: '#5aa820',
    tagline: 'The TV shows the game. Everyone plays on their phone.',
    body:
      'A party game for two to ten people with no app and no accounts: put the TV page up, scan the code, and the first goblin to join runs the room from their phone. Four games so far, and the whole server is Node with nothing installed.',
    points: [
      'Close Enough (clue a hidden spot on a dial), Don\'t Match (dodge the hidden answer), Twenty Bucks (secret bids to build the worst burrito), On the Dot (stop a clock you cannot see)',
      'The tests play whole games from start to finish',
      'Players thumb prompts up or down after a round, and liked ones are dealt sooner; no names are stored',
      'Load test: 200 full rooms, 2,200 screens, 136 MB of memory',
    ],
    stack: ['Node.js', 'No dependencies', 'Server-sent events', 'Docker', 'Fly.io'],
    facts: [['Players', '2 to 10'], ['Games', '4'], ['To install', 'nothing']],
    links: [], // repo is private; add the Source link back when it goes public
    media: {
      kind: 'wide',
      shots: [
        ['assets/goblins/lobby.jpg', 'The TV lobby: the Couch Goblins logo, a QR code and room code, and two goblins named Gob and Lin sitting on a couch'],
        ['assets/goblins/dial.jpg', 'Close Enough on the TV: a hidden dial between Gentle knock and Police knock, while Gob has to act it out'],
        ['assets/goblins/title.jpg', 'The Close Enough title card: one goblin sees a secret zone between two extremes'],
      ],
      // optional: phone screenshots shown in a row under the wide ones
      phones: [
        ['assets/goblins/phone-pick.jpg', 'A phone after joining: You are in, Gob, with buttons to pick Close Enough, Don\'t Match, Twenty Bucks or On the Dot'],
        ['assets/goblins/phone-dial.jpg', 'The clue-giver\'s phone: the dial with the secret zone showing, and a Done performing button'],
      ],
    },
    log: { first: '2026-12-23', last: '2026-12-23', commits: 5 },
  },
  {
    id: 'tth',
    name: 'Terminal Treasure Hunter',
    short: 'Treasure Hunter',
    flight: 'CM 107',
    gate: 'A7',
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
    demo: 'hotcold', // a playable pocket version under the gate (see DEMOS in app.js)
    log: { first: '2025-07-24', last: '2026-09-30', commits: 16 },
  },
];

// Rows at the bottom of the board for what is coming. Add a line when an idea gets a name.
const SCHEDULED = [
  { flight: 'CM 108', name: 'To be announced' },
  { flight: 'CM 109', name: 'To be announced' },
];

// The amber ticker under the board.
const ANNOUNCEMENTS = [
  'Dent the hamster is fine. He is always fine',
  'Please do not leave goblins unattended on the couch',
  'Passengers for NetQuest: your packet may be routed through The City',
  'Bombs are not permitted in carry-on. They are already in the grid',
  'The Trapmaster has been chosen. Run',
  'Final call for leg day',
];

if (typeof module !== 'undefined') module.exports = { ME, PROJECTS, SCHEDULED, ANNOUNCEMENTS };
