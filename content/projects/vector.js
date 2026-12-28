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
    'Enter UA 782 or DL 1234 and follow the real aircraft over a night-lights or satellite map, from a chase camera, an orbit, or the cockpit with working instruments. It is one page and a small Python server that shares and caps requests so the public data sources are not hammered.',
  points: [
    'Chase, orbit and cockpit cameras that stay locked on the aircraft, with a model for each aircraft type',
    'The path flown, an arrival estimate, destination weather, nearby traffic, rain radar, the day and night line, and the ISS',
    'With nothing tracked, it tours interesting flights that are in the air right now',
    'Runs in Docker on a homelab and is shared through a Tailscale Funnel link, with no ports opened',
  ],
  stack: ['JavaScript', 'MapLibre GL', 'three.js', 'Python', 'Docker', 'Tailscale Funnel', 'ADS-B open data'],
  facts: [['First flight', '12 Dec 2026'], ['Files', 'one page, one server'], ['Commits', '11']],
  links: [
    { label: 'Try it', href: 'https://homelab.taild92ca0.ts.net:8443/' }, // the homelab's Tailscale Funnel address
    { label: 'Source', href: 'https://github.com/coopermay/vector-flight-tracker' },
  ],
  media: {
    kind: 'wide',
    shots: [
      ['assets/vector/chase.jpg', 'Chase camera behind a Lufthansa A380 over city lights at night, with its route, altitude, speed, arrival time, destination weather and a nearby-traffic radar in panels around the map'],
      ['assets/vector/cockpit.jpg', 'Cockpit camera: the view through the windscreen at dusk with a head-up display and three working instruments below'],
      ['assets/vector/orbit.jpg', 'Orbit camera circling the aircraft above the lights of a city, with the flight path drawn in pink'],
    ],
  },
  log: { first: '2026-12-12', last: '2026-12-22', commits: 11 },
});
