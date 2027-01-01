// Lift Tracker. Every field is explained in content/projects/_template.js and in the README.
SITE.project({
  id: 'lift',
  name: 'Lift Tracker',
  date: '2026-09-30',
  status: 'In use',
  kind: 'Web app',
  accent: '#2f7bf6',
  tagline: 'The most reps you have done at each weight, so you know what to beat.',
  body:
    'A gym log that answers one question at the machine: what do I have to do today to beat last time? Point the phone at a machine and it shows your lifts on it. It runs on a computer at home and opens on a phone like an app. Weights are stored exactly as the machine shows them (pounds, kilos or plates per side) and never converted.',
  points: [
    'Scan a machine: hold the phone still on it and the photo takes itself, then every lift you have done there is listed with the goal to beat',
    'Body-map figures light up the muscles you trained, and the home screen queues the groups you have left longest',
    'Insights: a seven-day muscle map, and lifts that have gone three weeks without a new record',
    'Wrapped: from the last day of December the year plays back as a full-screen story, with the days you showed up, everything you lifted added together, your number one exercise and your biggest jump',
    'Each new device needs the owner to approve it from an emailed link before it can log in',
    'Postgres migrations run on start; backup and restore are one script each',
    'Built for bad gym signal: a half-filled set survives a failed refresh, and saving again after a lost reply keeps one set, not two',
  ],
  stack: ['FastAPI', 'SQLModel', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'TanStack Query', 'Docker', 'Tailscale'],
  facts: [['In use since', 'Oct 2026'], ['Runs on', 'a home server'], ['Commits', '64']],
  links: [{ label: 'Source', href: 'https://github.com/coopermay/fitness-tracker' }],
  media: {
    kind: 'phones',
    shots: [
      ['assets/lift/scan-2.mp4', 'Screen recording: from the home screen, Scan a machine opens the camera on a cable machine, and the app lists the lifts done on it with a goal for each', 'assets/lift/scan-2-poster.jpg'],
      ['assets/lift/p-today.jpg', 'Today screen: leg extension with a best of 235 lbs for 10 and a goal of 240 lbs for 10, and a Log set button'],
      ['assets/lift/p-map.jpg', 'Insights screen: front and back body figures shaded by sets in the last seven days, with a table per muscle group'],
    ],
  },
  clip: 'assets/lift/clip.mp4',
  log: { first: '2026-09-30', last: '2026-12-31', commits: 64 },
});
