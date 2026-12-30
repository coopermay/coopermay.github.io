// Edge Case. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'edge',
  name: 'Edge Case',
  date: '2026-12-24',
  status: 'LIVE',
  alt: 'DAILY',
  kind: 'Daily trivia game',
  accent: '#ee5a3a',
  tagline: 'Everyone says bubble sort. Nobody says sleep sort.',
  body:
    'A daily computer science trivia game at playedgecase.com. Seven "Name a ___" questions a day, 30 seconds each. Any right answer scores, and the less obvious it is, the more it is worth: bubble sort gets 10 points, sleep sort gets 100. Three more daily games now share the site.',
  points: [
    'Every answer sits in one of four tiers (obvious, solid, obscure, edge case). The reveal shows how many answers each tier holds, and after the round you can open every answer',
    'Wrong guesses cost nothing but time, and a guess one typo away from an answer still counts',
    'Three more daily games: Stdout (read a few lines of JavaScript and type what it prints), Mystery Language (one language a day, six guesses) and Gates (fill in four missing logic gates so the circuit passes eight tests)',
    '44 days of rounds written so far. Scores and streaks are saved only in your browser, with no account',
    'No framework: one page, a shared engine and one small script per game, with the fonts served from the site itself',
  ],
  stack: ['JavaScript', 'No framework', 'Cloudflare Pages', 'Polar licence keys'],
  facts: [['Questions a day', '7'], ['Per question', '30 seconds'], ['Rounds written', '44 days']],
  links: [{ label: 'Play it', href: 'https://playedgecase.com/' }],
  media: {
    kind: 'phones',
    shots: [
      ['assets/edge/p-home.jpg', 'The start screen, laid out like a code editor: Everyone says bubble sort, nobody says sleep sort, with four example answers worth 10, 30, 60 and 100 points'],
      ['assets/edge/p-reveal.jpg', 'After answering Name a programming language that existed before 1980 with SNOBOL: plus 100, edge case, one of 63 answers in that tier'],
      ['assets/edge/p-score.jpg', 'The result: 290 out of 700, seven coloured squares, a Copy result button, a countdown to the next round and each question with its answer'],
    ],
  },
  log: { first: '2026-12-23', last: '2026-12-27', commits: 0 }, // not in git yet; the flight log shows a dash
});
