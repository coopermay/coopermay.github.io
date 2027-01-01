// A blank project to copy. This file is never shown on the site (index.html does not list it).
//
// To add a project:
//   1. Copy this file to content/projects/<id>.js, where <id> is a short lower-case word, for example  maze.js
//   2. Fill it in. `id` must be the same word as the file name.
//   3. Put its pictures in assets/<id>/ and run  node small.js
//   4. Add a line for it in index.html, among the other projects, where you want it to show.
//   5. Run  node check.js
SITE.project({
  id: 'template',            // same as the file name. Also the page address of its write-up: may.lc/#template
  name: 'Project Name',
  date: '2026-01-31',        // year-month-day. Only the year is shown
  status: 'Live',            // a word or two, shown small: Live, In use, Open to play, Finished, or your own
  kind: 'Browser game',      // a few words, shown small. If it contains the word "game" the project counts as a game in the filter
  accent: '#12b76a',         // this project's own colour: behind its pictures, on its buttons, and its bar in the commits list
  tagline: 'One short line under the title.',
  body:
    'A paragraph or two saying what it is and why it exists. This is the main text of the write-up.',
  points: [                  // bullet points; as many or as few as you like, or [] for none
    'One thing worth knowing about it',
    'Another thing',
  ],
  stack: ['JavaScript', 'No framework'], // what it is built with, shown as one line
  facts: [['Levels', '12'], ['Commits', '40']], // [label, value] pairs shown in a row, or [] for none
  links: [                   // the first is the solid button. [] for none. Add  icon: 'apple'  to show the Apple logo
    { label: 'Play it', href: 'https://example.com/' },
    { label: 'Source', href: 'https://github.com/you/project' },
  ],
  media: {
    // kind: 'wide'   screenshots wider than tall. The front page shows the first one
    // kind: 'phones' tall phone screenshots. The front page shows the first three side by side
    // kind: 'square' one square picture or gif
    kind: 'wide',
    // each picture is [file, description]. The description is read out by screen readers.
    // a video is [file.mp4, description, poster picture]: ['assets/template/demo.mp4', 'What the film shows', 'assets/template/poster.jpg']
    shots: [
      ['assets/template/one.jpg', 'What is in this picture, in a sentence'],
      ['assets/template/two.jpg', 'What is in this other picture'],
    ],
    // phones: [['assets/template/phone.jpg', 'What the phone shows']], // extra phone screenshots, shown after the shots in the write-up only
  },
  // clip: 'assets/template/clip.mp4', // a short silent video the front page plays in place of the first picture while the project is pointed at
  // demo: 'hotcold',        // puts a playable demo at the end of the write-up. The name is a file in js/demos/ and one in css/demos/
  log: { first: '2026-01-01', last: '2026-01-31', commits: 40 }, // the commit count is the project's bar in the commits list. commits: 0 leaves it out
});
