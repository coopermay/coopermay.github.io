// Petting Zoo After Dark. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'zoo',
  name: 'Petting Zoo After Dark',
  short: 'Petting Zoo',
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
});
