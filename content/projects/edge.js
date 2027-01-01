// Edge Case. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'edge',
  name: 'Edge Case',
  date: '2026-12-24',
  status: 'Live',
  kind: 'Daily games',
  accent: '#ee5a3a',
  tagline: 'Everyone says bubble sort. Nobody says sleep sort.',
  body:
    'Four daily games for programmers at playedgecase.com, one round a day each. The first, Edge Case, asks seven "Name a ___" questions with 30 seconds each. Any right answer scores, and the less obvious it is, the more it is worth: bubble sort gets 10 points, sleep sort gets 100. Today\'s first question can be answered right on the home page.',
  points: [
    'Every answer sits in one of four tiers (obvious, solid, obscure, edge case), and at most five answers to a question are worth the full 100. The reveal shows how many answers each tier holds, and after the round you can open every answer',
    'Wrong guesses cost nothing but time, and a guess one typo away from an answer still counts',
    'Three more daily games: Stdout (five short pieces of code a day, type what each prints), Mystery Language (one language a day, six guesses, and every guess tells you something) and Gates (fill in the missing logic gates so the circuit passes eight tests)',
    'One streak runs across all four games, each game has its own page, and Challenge a friend sends a link with your score to beat',
    'Laid out like a code editor: a status bar, a command palette on Ctrl or Cmd with K, and number keys that open a game. It installs to a phone\'s home screen',
    '59 days of Edge Case rounds written so far, and Gates is made by a program, so it never runs out. Scores and streaks are saved only in your browser, with no account',
    'No framework: one page, a shared engine and one small script per game, with the fonts served from the site itself',
  ],
  stack: ['JavaScript', 'No framework', 'Cloudflare Pages', 'Polar licence keys'],
  facts: [['Games', '4'], ['A round of each', 'every day'], ['Edge Case rounds', '59 days']],
  links: [{ label: 'Play it', href: 'https://playedgecase.com/' }], // the repo is private, so no Source link
  media: {
    kind: 'phones',
    shots: [
      ['assets/edge/p-games.jpg', 'The home page, laid out like a code editor: Four quick daily puzzles for programmers, today\'s first Edge Case question with a box to answer it, and the list of games below'],
      ['assets/edge/p-answer.jpg', 'After answering Name a prefix for data sizes with yotta: plus 100, edge case, one of 5 answers in that tier'],
      ['assets/edge/p-result.jpg', 'The result: 420 out of 700, seven coloured squares, Copy result and Challenge a friend buttons, a countdown to round 10, a 1-day streak and links to the other three games'],
      ['assets/edge/p-gates.jpg', 'Gates: a small circuit with inputs a, b and c and four boxes marked with a question mark, eight test rows under it and a Run the tests button'],
    ],
  },
  clip: 'assets/edge/clip.mp4',
  log: { first: '2026-12-23', last: '2027-01-01', commits: 8 }, // put in git on 31 Dec 2026, so the count starts there
});
