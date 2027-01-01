// Touch Bar Art. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'touchbar',
  name: 'Touch Bar Art',
  date: '2026-12-24',
  status: 'IN SERVICE',
  alt: 'ALWAYS ON',
  kind: 'Mac app',
  accent: '#1e3a8a',
  tagline: 'A tiny living landscape on the MacBook Touch Bar. Touch anything.',
  body:
    'A Mac app that fills the Touch Bar with a landscape 30 points tall. It scrolls past city skylines, lakes and farms while trains, planes, balloons and boats cross it, and whatever you touch reacts. It stays up while other apps are in front, and leaves the brightness and volume buttons alone.',
  points: [
    '19 cities, among them New York, Chicago, San Francisco, Seattle and Las Vegas. Each is a small Python program that draws the skyline, its lights for the night, and the spots that react to a finger',
    'The sun and the moon cross the bar once a day, so where they are tells you the time',
    'Thirteen kinds of things move by themselves, from a freight train to a UFO, and each does a trick when touched',
    'Two more screens: eight shape patterns that ripple when touched, and a Claude usage meter drawn as tanks of liquid',
    'Showing a bar over every app hides the real Esc key, so a separate helper app presses Esc. Keeping it separate means rebuilding the art never loses its Accessibility permission',
    'A render mode draws any moment to a picture without a Touch Bar. That is how the pictures here were made',
  ],
  stack: ['Swift', 'AppKit', 'Python', 'SVG'],
  facts: [['Cities', '19'], ['Height', '30 points'], ['Moving things', '13 kinds']],
  links: [], // the repo is private, so no Source link
  media: {
    kind: 'wide',
    shots: [
      ['assets/touchbar/cities.jpg', 'Close-ups of five cities on the bar: New York by day with an airliner, Chicago at dusk with a banner saying Touch anything, San Francisco, Las Vegas and Seattle at night'],
      ['assets/touchbar/usage.jpg', 'The Claude usage screen, with sample numbers: three tanks of liquid for the 5-hour limit and the two weekly limits, then tokens written today and a bar for each of the last seven days'],
      ['assets/touchbar/bars.jpg', 'Six whole bars: a freight train and a helicopter in New York at night, fireworks over Chicago, a lake with a sailboat and jet skis, a farm at dusk, San Francisco and Las Vegas'],
      ['assets/touchbar/daynight.jpg', 'New York on the bar at four times of day: dawn with a freight train, midday with a white express, sunset, and night with the moon over the skyline'],
      ['assets/touchbar/shapes.jpg', 'The eight shape patterns: triangles, beads on strings, cubes, curls, polygons, twisted ribbons, hexagons and chevrons, all in rainbow colours'],
    ],
  },
  log: { first: '2026-12-24', last: '2026-12-31', commits: 1 }, // put in git whole on 31 Dec 2026, so the count starts there
});
