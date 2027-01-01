// NetQuest. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'netquest',
  name: 'NetQuest',
  date: '2026-12-23',
  status: 'Live',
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
    { label: 'Play it', href: 'https://may.lc/netquest/' },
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
  clip: 'assets/netquest/clip.mp4',
  log: { first: '2026-12-22', last: '2026-12-23', commits: 3 },
});
