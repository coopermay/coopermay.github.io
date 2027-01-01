// Crash Test Critters. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'ctc',
  name: 'Crash Test Critters',
  short: 'Crash Critters',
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
  links: [{ label: 'Play on Roblox', href: 'https://www.roblox.com/games/95514073926129/Crash-Test-Critters' }],
  media: {
    kind: 'wide',
    shots: [
      ['assets/ctc/cover.jpg', 'Store thumbnail: a hamster in a crash helmet and vest flying through a burst of coloured bricks, with a penguin and a frog behind him'],
      ['assets/ctc/launch.jpg', 'In-game view from the cannon: a big LAUNCH button, a cash counter, a Mega Tower timer, and a yard of cardboard boxes in front of a town built of toy bricks'],
      ['assets/ctc/power-meter.jpg', 'The power meter mid-sweep, with GOOD and PERFECT zones, the hint TAP IN THE GOLD and a STOP button'],
      ['assets/ctc/flight.jpg', 'A critter mid-flight over the brick town, with a building bursting into pieces and cash numbers popping up'],
      ['assets/ctc/frog.jpg', 'A crate reveal: an Uncommon frog in a hard hat and goggles, damage x1.3, under a banner that reads STRONGER THAN DENT, with EQUIP and LATER buttons'],
      ['assets/ctc/boards.jpg', 'The launch deck seen from behind the cannons, with the This Server, Top Flyers and Top Smashers leaderboards and the crate carousel'],
      ['assets/ctc/lineup.jpg', 'Store thumbnail: five critters in crash gear, with a golden one on a pedestal in the middle'],
      ['assets/ctc/tower.jpg', 'Store thumbnail of the Mega Tower'],
    ],
  },
  log: { first: '2026-12-15', last: '2026-12-24', commits: 86 },
});
