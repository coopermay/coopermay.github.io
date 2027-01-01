// Hand Fishing. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'hand',
  name: 'Hand Fishing',
  date: '2026-12-27',
  status: 'In use',
  kind: 'Mac game',
  accent: '#d9539b',
  tagline: 'Wind up, throw and reel. No rod, no controller, just your hands.',
  body:
    'A fishing game for the Mac that you play with your bare hands in front of the webcam. You wind up and throw to cast, jerk your hand up to set the hook, and circle your hand to reel. When the fish is in, you hold it up in your own two hands. It is one native app with no server, no network and no game engine.',
  points: [
    'Three places to fish (a lake, a beach and a jungle river), each with its own eight fish. One you have not caught yet is only a shadow',
    'Hands are found on the Mac itself by MediaPipe models running in ONNX Runtime, on Intel and Apple silicon with macOS 14 or later. Your video never leaves your Mac',
    'The lake\'s heron gives new players a lesson. A camera check before the first game looks at the light, your hands and your distance, and asks which hand holds the rod, so left-handed players are covered',
    'A full day passes in 20 minutes, with weather, and the fishing changes a little with both',
    'Every sound is computed sample by sample, from the splash to the birds. There are no audio files',
    'Herons, turtles, monkeys, otters and a caiman move on bones, and keep out of your water',
    'Tested by replaying recorded hands, and by a picture tester that photographs every place. A 32-page wiki explains how it all works',
  ],
  stack: ['Swift', 'SceneKit', 'SwiftUI', 'AVFoundation', 'ONNX Runtime', 'MediaPipe models'],
  facts: [['Places', '3'], ['Fish', '24'], ['Controller', 'your hands']],
  links: [{ label: 'Download for Mac', icon: 'apple', href: 'https://may.lc/assets/hand/Hand-Fishing.dmg' }], // the repo is private, so no Source link
  media: {
    kind: 'wide',
    shots: [
      ['assets/hand/demo.mp4', 'A 44-second film of Hand Fishing: casting, fighting and holding up fish at the jungle river, the beach and the lake, with the webcam view of the hands in the corner', 'assets/hand/poster.jpg'],
      ['assets/hand/lake.jpg', 'The lake at sunset: the line is out 52 feet, the rod is bent, and the tension bar on the left says Too tight'],
      ['assets/hand/beach.jpg', 'The beach: two cartoon hands hold up a bonefish of 4 lb 13 oz, with the row of eight beach fish along the bottom'],
      ['assets/hand/jungle.jpg', 'The jungle river: a fish thrashes at 12 feet under a waterfall while the game says Wind'],
      ['assets/hand/map.jpg', 'The map, unrolled by hand: the Lake with 8 of 8 fish, the Beach with 8 of 8 and the Jungle with 7 of 8'],
    ],
  },
  clip: 'assets/hand/clip.mp4',
  log: { first: '2026-12-27', last: '2027-01-01', commits: 127 },
});
