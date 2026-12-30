// A blank project to copy. This file is never shown on the site (its id is not in content/board.js).
//
// To add a project:
//   1. Copy this file to content/projects/<id>.js, where <id> is a short lower-case word, for example  maze.js
//   2. Fill it in. `id` must be the same word as the file name.
//   3. Add the id to `order` in content/board.js, where you want it on the board.
//   4. Run  node check.js
SITE.project({
  id: 'template',            // same as the file name. Also used in the page address (#gate-template); its first 3 letters are the "To" code on the boarding pass
  name: 'Project Name',      // 24 letters at most, unless you also give `short`. Capitals, digits, space and / : - . & ! only (the board has no other flaps)
  // short: 'Short Name',    // 17 letters at most. Used on the board when `name` does not fit (always needed on phones if name is over 17)
  date: '2026-01-31',        // year-month-day. Shown as the date on the boarding pass stub
  status: 'LIVE',            // one of the names in content/statuses.js: LIVE, IN SERVICE, BOARDING, LANDED
  alt: 'PLAY NOW',           // 10 letters at most. The board flips the status to these words now and then. Delete the line to never flip
  kind: 'Browser game',      // a few words, shown small above the title. If it contains the word "game" the flight log counts it as a game
  accent: '#12b76a',         // this project's own colour: the stripe, picture shadow, bullet squares, and its bar in the flight log
  tagline: 'One short line under the title.',
  body:
    'A paragraph or two saying what it is and why it exists. This is the main text on the boarding pass.',
  points: [                  // bullet points; as many or as few as you like, or [] for none
    'One thing worth knowing about it',
    'Another thing',
  ],
  stack: ['JavaScript', 'No framework'], // the small rounded labels: what it is built with
  facts: [['Levels', '12'], ['Commits', '40']], // up to three [label, value] pairs shown in a row; more wrap onto a second row
  links: [                   // buttons. The first is the solid one. [] for none
    { label: 'Play it', href: 'https://example.com/' },
    { label: 'Source', href: 'https://github.com/you/project' },
  ],
  media: {
    // kind: 'wide'   one big 16:9 screenshot with thumbnails under it (the first shot is the one shown first)
    // kind: 'phones' up to three tall phone screenshots side by side, no thumbnails
    // kind: 'square' one square picture or gif
    kind: 'wide',
    // each picture is [file, description]. The description is read out by screen readers and shown under the full-size picture.
    // a video is [file.mp4, description, poster picture]: ['assets/template/demo.mp4', 'What the film shows', 'assets/template/poster.jpg']
    shots: [
      ['assets/template/one.jpg', 'What is in this picture, in a sentence'],
      ['assets/template/two.jpg', 'What is in this other picture'],
    ],
    // phones: [['assets/template/phone.jpg', 'What the phone shows']], // only with kind 'wide': a row of phone screenshots under the big one
  },
  // demo: 'hotcold',        // puts a playable demo under the gate. The name is a file in js/demos/
  log: { first: '2026-01-01', last: '2026-01-31', commits: 40 }, // first and latest commit dates and the commit count, for the flight log. commits: 0 shows a dash
});
