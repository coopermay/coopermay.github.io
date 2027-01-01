// Trapmaster. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'trapmaster',
  name: 'Trapmaster',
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
  links: [{ label: 'Play on Roblox', href: 'https://www.roblox.com/games/77634838861649/Trapmaster' }],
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
});
