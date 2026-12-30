// What the board shows, and in what order.
SITE.board = {
  // The projects, top to bottom, on the board and down the page. Each name is a project's `id`
  // (the same as its file name in content/projects/). Flight numbers, gates and seats follow this
  // order by themselves. A project that is not in this list is not shown anywhere.
  order: ['lift', 'hand', 'netquest', 'vector', 'trolls', 'tth', 'edge', 'goalfish', 'touchbar', 'ctc', 'trapmaster', 'zoo'],

  // Empty gates held for what comes next: one name per gate, 17 letters at most.
  held: ['To be announced', 'To be announced'],

  // The amber line that scrolls along the bottom of the board. One sentence per line, no full stop.
  announcements: [
    'Dent the hamster is fine. He is always fine',
    'Please do not leave trolls unattended on the couch',
    'Billy the goat is not a registered support animal',
    'Would the passenger who answered sleep sort please collect 100 points at gate A7', // names Edge Case's gate: change the number if Edge Case moves in `order`
    'Passengers for NetQuest: your packet may be routed through The City',
    'Hand Fishing passengers: a peacock bass does not count as a carry-on',
    'Bombs are not permitted in carry-on. They are already in the grid',
    'The Trapmaster has been chosen. Run',
    'Final call for leg day',
  ],
};
