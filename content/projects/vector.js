// Vector Flight Tracker. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'vector',
  name: 'Vector Flight Tracker',
  short: 'Flight Tracker',
  date: '2026-12-12',
  status: 'IN SERVICE',
  alt: 'TRACKING',
  kind: 'Web app',
  accent: '#00a8a8',
  tagline: 'Type a flight number. Ride along in 3D.',
  body:
    'Enter UA 782 or DL 1234 and follow the real aircraft over a night-lights or satellite map, from a chase camera, an orbit, or the cockpit with working instruments. If you do not know the number, find the flight by where it is coming from and going to. It is one page and a small Python server that shares and caps requests so the public data sources are not hammered.',
  points: [
    'Chase, orbit and cockpit cameras that stay locked on the aircraft, and 352 aircraft types drawn with their own shape',
    'One line across the bottom shows the whole flight, with altitude, speed, distance to go, arrival estimate and destination weather under it',
    'Flight finder: give it from, to and a landing time and it lists the flights in the air on that route. Airports are suggested busiest first, with their passengers a year',
    'When a flight has no listed route, it works out where an airliner is likely going from its heading, height, climb and the airports its airline uses, and says how sure it is',
    'Browse plane types: pick a maker and a model to see every one that is flying, on the map and in a list',
    'Nearby traffic, rain radar, the day and night line and the ISS, and a tour of interesting live flights when nothing is tracked',
    'Runs in Docker on a homelab and is shared through a Tailscale Funnel link, with no ports opened',
  ],
  stack: ['JavaScript', 'MapLibre GL', 'three.js', 'Python', 'Docker', 'Tailscale Funnel', 'ADS-B open data'],
  facts: [['First flight', '12 Dec 2026'], ['Files', 'one page, one server'], ['Commits', '21']],
  links: [
    { label: 'Try it', href: 'https://homelab.taild92ca0.ts.net:8443/' }, // the homelab's Tailscale Funnel address
    { label: 'Source', href: 'https://github.com/coopermay/vector-flight-tracker' },
  ],
  media: {
    kind: 'wide',
    shots: [
      ['assets/vector/chase-newyork.jpg', 'Chase camera behind an American Airlines A321 over New York on the satellite map, lined up on LaGuardia, with the whole flight from Tampa drawn as one line along the bottom and its altitude, speed, distance to go and arrival time under it'],
      ['assets/vector/cockpit-chicago.jpg', 'Cockpit camera on a Delta A320 descending over Chicago: the city through the windscreen, a head-up display, three working instruments below and a tag marking the Space Station'],
      ['assets/vector/orbit-seattle.jpg', 'Orbit camera circling an Alaska Airlines 737 over the Seattle waterfront on the satellite map, with the path it has flown drawn behind it'],
      ['assets/vector/types-a380.jpg', 'Browse plane types: every Airbus A380 in the air, 25 of them, marked on a world map and listed with altitude and speed'],
      ['assets/vector/find-route.jpg', 'Flight finder: London to New York lists four flights in the air with their landing times, soonest first'],
    ],
  },
  log: { first: '2026-12-12', last: '2026-12-31', commits: 21 },
});
