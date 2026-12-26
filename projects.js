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
    id: 'lift',
    name: 'Lift Tracker',
    flight: 'CM 101',
    gate: 'A1',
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
      'Built for bad gym signal: a half-filled set survives a failed refresh, and saving again after a lost reply keeps one set, not two',
    ],
    stack: ['FastAPI', 'SQLModel', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'TanStack Query', 'Docker', 'Tailscale'],
    facts: [['In use since', 'Oct 2026'], ['Runs on', 'a home server'], ['Commits', '51']],
    links: [{ label: 'Source', href: 'https://github.com/coopermay/fitness-tracker' }],
    media: {
      kind: 'phones',
      shots: [
        ['assets/lift/p-home.jpg', 'Home screen: a list of muscle groups, each with a body figure highlighting that muscle in blue'],
        ['assets/lift/p-today.jpg', 'Today screen: leg extension with a best of 235 lbs for 10 and a goal of 240 lbs for 10, and a Log set button'],
        ['assets/lift/p-map.jpg', 'Insights screen: front and back body figures shaded by sets in the last seven days, with a table per muscle group'],
      ],
    },
    log: { first: '2026-09-30', last: '2026-12-25', commits: 51 },
  },
  {
    id: 'netquest',
    name: 'NetQuest',
    flight: 'CM 102',
    gate: 'A2',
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
    log: { first: '2026-12-22', last: '2026-12-23', commits: 3 },
  },
  {
    id: 'vector',
    name: 'Vector Flight Tracker',
    short: 'Flight Tracker',
    flight: 'CM 103',
    gate: 'A3',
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
    links: [
      { label: 'Try it', href: 'https://homelab.taild92ca0.ts.net:8443/' }, // the homelab's Tailscale Funnel address
      { label: 'Source', href: 'https://github.com/coopermay/vector-flight-tracker' },
    ],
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
    id: 'trolls',
    name: 'Couch Trolls',
    flight: 'CM 104',
    gate: 'A4',
    date: '2026-12-23',
    status: 'BOARDING',
    alt: 'PLAY NOW',
    kind: 'Party game',
    accent: '#5aa820',
    tagline: 'The TV shows the game. Everyone plays on their phone.',
    body:
      'A party game for two to ten people with no app and no accounts: put couchtrolls.com on the TV, scan the code, and the first troll to join runs the room from their phone. Six games, a whole game night with stars and awards, and a server that is plain Node with nothing installed. It was called Couch Goblins until the trolls moved in.',
    points: [
      'Six games: Close Enough (clue a hidden spot on a dial), Don\'t Match (dodge the hidden answer), Twenty Bucks (secret bids to build the worst burrito), Second Guess (stop a clock you cannot see), Tier Pressure and Can You Though?',
      'Game night: every game pays stars into one scoreboard, and everyone who played goes home with at least one award',
      'House packs: write your own cards and boards on a phone and share them by link. Someone far away can watch along with just the room code',
      'The tests play whole games, throw 900 games of random nonsense at the rules, and drive a real Chrome through all six on a TV and three phones',
      'Load test: 200 full rooms, 2,200 screens, 136 MB of memory',
    ],
    stack: ['Node.js', 'No dependencies', 'Server-sent events', 'Docker', 'Fly.io'],
    facts: [['Players', '2 to 10'], ['Games', '6'], ['To install', 'nothing']],
    links: [{ label: 'Play it', href: 'https://couchtrolls.com/' }], // repo is private, so no Source link
    media: {
      kind: 'wide',
      shots: [
        ['assets/trolls/lobby.jpg', 'The TV lobby: the Couch Trolls logo, a QR code with couchtrolls.com and a four-letter room code, and three trolls sitting on a couch'],
        ['assets/trolls/dial.jpg', 'Close Enough on the TV: a hidden dial between Normal chewing and Leave the table, while Bob has to act it out'],
        ['assets/trolls/match.jpg', 'Don\'t Match on the TV: a board of sixteen NFL teams, and Ann has to pick one that is not Dan\'s hidden answer'],
        ['assets/trolls/tier.jpg', 'Tier Pressure on the TV: six food textures to sort into Love It, Fine, Nope or Banish It'],
        ['assets/trolls/can.jpg', 'Can You Though? on the TV: how many of us can say three free fleas flee three times'],
      ],
      // optional: phone screenshots shown in a row under the wide ones
      phones: [
        ['assets/trolls/phone-tier.jpg', 'A phone in Tier Pressure: six food textures, each with Love It, Fine, Nope and Banish buttons'],
        ['assets/trolls/phone-can.jpg', 'A phone in Can You Though?: guess how many of the other two can do the tongue twister'],
      ],
    },
    log: { first: '2026-12-23', last: '2026-12-25', commits: 19 },
  },
  {
    id: 'tth',
    name: 'Terminal Treasure Hunter',
    short: 'Treasure Hunter',
    flight: 'CM 105',
    gate: 'A5',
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
  {
    id: 'edge',
    name: 'Edge Case',
    flight: 'CM 106',
    gate: 'A6',
    date: '2026-12-24',
    status: 'LIVE',
    alt: 'DAILY',
    kind: 'Daily trivia game',
    accent: '#ee5a3a',
    tagline: 'Everyone says bubble sort. Nobody says sleep sort.',
    body:
      'A daily computer science trivia game at playedgecase.com. Seven "Name a ___" questions a day, 30 seconds each. Any right answer scores, and the less obvious it is, the more it is worth: bubble sort gets 10 points, sleep sort gets 100.',
    points: [
      'Every answer sits in one of four tiers (obvious, solid, obscure, edge case), and the reveal shows which 100-point answers you missed',
      'Wrong guesses cost nothing but time, and a guess one typo away from an answer still counts',
      '44 days of rounds written so far. Scores and streaks are saved only in your browser, with no account',
      'One page and two scripts with no framework, and the fonts are served from the site itself',
    ],
    stack: ['JavaScript', 'No framework', 'Cloudflare Pages', 'Polar licence keys'],
    facts: [['Questions a day', '7'], ['Per question', '30 seconds'], ['Rounds written', '44 days']],
    links: [{ label: 'Play it', href: 'https://playedgecase.com/' }],
    media: {
      kind: 'phones',
      shots: [
        ['assets/edge/p-home.jpg', 'The start screen: Everyone says bubble sort, nobody says sleep sort, with four example answers worth 10, 30, 60 and 100 points'],
        ['assets/edge/p-reveal.jpg', 'After answering Name a programming language with COBOL: plus 60, obscure, and the 100-point answers LOLCODE, HolyC, Plankalkul and ArnoldC'],
        ['assets/edge/p-score.jpg', 'The result: 260 out of 700, seven coloured squares, a Copy result button and a countdown to the next round'],
      ],
    },
    log: { first: '2026-12-23', last: '2026-12-24', commits: 0 }, // not in git yet; the flight log shows a dash
  },
  {
    id: 'ctc',
    name: 'Crash Test Critters',
    short: 'Crash Critters',
    flight: 'CM 107',
    gate: 'A7',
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
      'Collector layer: crate tiers, rarities, critters that follow you around like pets, a Crash Lab that earns while you are away',
      'Leaderboards on the launch deck: Top Flyers, Top Smashers and This Server',
      'The server decides every payout; launch maths, towns and pacing are covered by Jest-Lua specs',
    ],
    stack: ['Luau', 'Rojo', 'Wally', 'Roblox Studio MCP', 'Jest-Lua', 'Selene', 'StyLua'],
    facts: [['Public since', '21 Dec 2026'], ['Server size', '6 players'], ['Commits', '86']],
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
    log: { first: '2026-12-15', last: '2026-12-24', commits: 86 },
  },
  {
    id: 'trapmaster',
    name: 'Trapmaster',
    flight: 'CM 108',
    gate: 'A8',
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
    id: 'zoo',
    name: 'Petting Zoo After Dark',
    short: 'Petting Zoo',
    flight: 'CM 109',
    gate: 'A9',
    date: '2026-12-23',
    status: 'LIVE',
    alt: 'ON ROBLOX',
    kind: 'Roblox game',
    accent: '#e0314b',
    tagline: 'Feed the animals. Keep it quiet. Do not let Billy see you.',
    body:
      'A co-op night shift on Roblox for one to four friends. You feed crying animals for wages at Billy\'s Petting Zoo. At midnight the lights die, and Billy, the big friendly goat mascot, steps off his stage and hunts whoever he sees or hears. Version 0.2, the Overtime Update, went out on 25 December.',
    points: [
      'Hungry pens cry louder until someone feeds them. Enough noise and Billy speeds up and heads for it; 15 seconds at full noise and the animals break out',
      'Billy sees further when your flashlight is on and hears you sprint. Hay piles hide you, and corner speakers lure him away',
      'Night events from night 2: a power cut, an escaped animal to catch, and Rusty the Rooster, an old animatronic who crows and tells Billy where you are',
      'After night 5 the weeks go into overtime: hungrier animals, a faster Billy and better pay. The staff shop sells pets, trails, flashlight beams and dances',
      'Two bot co-workers, Dale and Pam, fill a quiet server: they fetch feed, cover pens left hungry and run from Billy',
    ],
    stack: ['Luau', 'Rojo', 'ProfileStore'],
    facts: [['Public since', '23 Dec 2026'], ['Players', '1 to 4'], ['A night', '~3.5 minutes']],
    links: [{ label: 'Play on Roblox', href: 'https://www.roblox.com/games/71720574669240/Petting-Zoo-After-Dark' }],
    media: {
      kind: 'wide',
      shots: [
        ['assets/zoo/cover.jpg', 'Store thumbnail: a goat mascot in overalls with his arms up in front of a red barn at night, two zoo workers and a sheep in front of him'],
        ['assets/zoo/dusk.jpg', 'Dusk on night 1: Billy the goat waves from his stage while the task reads Grab feed at the barn'],
        ['assets/zoo/feeding.jpg', 'Feeding the sheep pen for plus 10 wages, with the noise bar reading Quiet'],
        ['assets/zoo/night.jpg', 'After midnight: the noise bar reads Too loud, and Billy is running out of the barn doorway in red light'],
        ['assets/zoo/shop.jpg', 'The staff shop: Big Feed Bag, Running Shoes, Mega Flashlight and Pay Raise upgrades, and a sticker book tab'],
      ],
    },
    log: { first: '2026-12-23', last: '2026-12-25', commits: 20 },
  },
];

// Rows at the bottom of the board for what is coming. Add a line when an idea gets a name.
const SCHEDULED = [
  { flight: 'CM 110', name: 'To be announced' },
  { flight: 'CM 111', name: 'To be announced' },
];

// The amber ticker under the board.
const ANNOUNCEMENTS = [
  'Dent the hamster is fine. He is always fine',
  'Please do not leave trolls unattended on the couch',
  'Billy the goat is not a registered support animal',
  'Would the passenger who answered sleep sort please collect 100 points at gate A6',
  'Passengers for NetQuest: your packet may be routed through The City',
  'Bombs are not permitted in carry-on. They are already in the grid',
  'The Trapmaster has been chosen. Run',
  'Final call for leg day',
];

if (typeof module !== 'undefined') module.exports = { ME, PROJECTS, SCHEDULED, ANNOUNCEMENTS };
