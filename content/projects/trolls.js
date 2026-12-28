// Couch Trolls. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'trolls',
  name: 'Couch Trolls',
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
});
