// Couch Trolls. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'trolls',
  name: 'Couch Trolls',
  date: '2026-12-23',
  status: 'Open to play',
  kind: 'Party game',
  accent: '#5aa820',
  tagline: 'The TV shows the game. Everyone plays on their phone.',
  body:
    'A party game for two to ten people with no app and no accounts: put couchtrolls.com on the TV, scan the code, and the first troll to join runs the room from their phone. Five games, each one explained out loud before it starts, a whole game night with stars and awards, and a server that is plain Node with nothing installed. It was called Couch Goblins until the trolls moved in.',
  points: [
    'Five games: Close Enough (clue a hidden spot on a dial), Don\'t Match (dodge the hidden answer), Twenty Bucks (secret bids to build the worst burrito), Second Guess (stop a clock you cannot see) and Big If True (everyone sizes a polar bear against a fridge with one slider, then the real size climbs past the guesses). Two more were cut after a family night, because they fell flat with real players',
    'How to play: the host troll explains each game a line at a time, in my own recorded voice, while a pretend round plays out on the TV',
    'Game night: every game pays stars into one scoreboard, and everyone who played goes home with at least one award',
    'House packs: write your own cards and boards on a phone and share them by link. Someone far away can watch along with just the room code',
    'The tests play whole games, throw 600 games of random nonsense at the rules, and drive a real Chrome through all five on a TV and three phones',
    'Load test: 200 full rooms, 2,200 screens, 136 MB of memory',
  ],
  stack: ['Node.js', 'No dependencies', 'Server-sent events', 'Docker', 'Fly.io'],
  facts: [['Players', '2 to 10'], ['Games', '5'], ['To install', 'nothing']],
  links: [{ label: 'Play it', href: 'https://couchtrolls.com/' }], // repo is private, so no Source link
  media: {
    kind: 'wide',
    shots: [
      ['assets/trolls/lobby.jpg', 'The TV lobby: the Couch Trolls logo, a QR code with couchtrolls.com and a four-letter room code, and three trolls sitting on a couch'],
      ['assets/trolls/dial.jpg', 'Close Enough on the TV: a hidden dial between Normal chewing and Leave the table, while Bob has to act it out'],
      ['assets/trolls/match.jpg', 'Don\'t Match on the TV: a board of sixteen NFL teams, and Ann has to pick one that is not Dan\'s hidden answer'],
      ['assets/trolls/bucks.jpg', 'Twenty Bucks on the TV: a popcorn machine is up for sale in Build the best dream bedroom, and three trolls on the couch each have money left to bid'],
      ['assets/trolls/big.jpg', 'Big If True on the TV: Bob was closest. A fridge, Bob\'s polar bear at 5 ft 6 in and Ann\'s at 24 ft 6 in, marked 2.5 times too big, against a dashed line for the real 10 ft'],
      ['assets/trolls/how.jpg', 'How to play Second Guess: the host troll in a top hat says No peeking, and no counting out loud, beside a stopwatch with a question mark'],
    ],
    // optional: phone screenshots shown in a row under the wide ones
    phones: [
      ['assets/trolls/phone-games.jpg', 'The phone of whoever is in charge: buttons for Close Enough, Don\'t Match, Twenty Bucks, Second Guess and Big If True'],
      ['assets/trolls/phone-size.jpg', 'A phone in Big If True: How tall is a polar bear standing up? A bear beside a fridge, a slider to size it, and a That big! button'],
      ['assets/trolls/phone-how.jpg', 'A phone during the how-to-play: Look at the TV, with buttons to skip it or see it again'],
    ],
  },
  clip: 'assets/trolls/clip.mp4',
  log: { first: '2026-12-23', last: '2026-12-31', commits: 25 },
});
