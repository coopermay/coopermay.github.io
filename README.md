# Departures

A portfolio site that looks like an airport. Every project is a flight on the departures board, with its own gate and boarding pass further down the page.

Live at https://may.lc/ (the address may.lc is set by the `CNAME` file; https://coopermay.github.io/ forwards to it)

It is plain HTML, CSS and JavaScript. There is nothing to install and nothing to build: you edit a file, save it, and reload the page.

This guide is written so you can change anything without help. Find what you want to do in the list below and follow the steps.

**Contents**

1. [How the site is put together](#1-how-the-site-is-put-together)
2. [The three things you do every time: preview, check, publish](#2-the-three-things-you-do-every-time)
3. [Changing the words and the projects](#3-changing-the-words-and-the-projects)
4. [Changing the look](#4-changing-the-look)
5. [Changing how the board behaves](#5-changing-how-the-board-behaves)
6. [Bigger changes](#6-bigger-changes)
7. [Every file, and what it is for](#7-every-file-and-what-it-is-for)
8. [When something goes wrong](#8-when-something-goes-wrong)

---

## 1. How the site is put together

There are four folders. Each one answers a different question.

| Folder | Question it answers | You edit it when |
|---|---|---|
| `content/` | **What does the site say?** | You change words, add a project, reorder the board |
| `css/` | **What does it look like?** | You change a colour, a font, a size, spacing |
| `js/` | **How does it work?** | You change how something behaves |
| `assets/` | The pictures | You add or replace a screenshot |

Plus three files at the top level:

- `index.html` is the skeleton of the page, and the list of every CSS and JS file to load.
- `check.js` looks for mistakes in your content before you publish.
- `README.md` is this guide.

Two rules hold everywhere, and they are what make the site easy to change:

1. **One file, one job.** The board's looks are in `css/board.css` and nowhere else. The board's behaviour is in `js/board.js` and nowhere else. If you want to change the footer, you open the file with "info" in its name. Each file starts with a comment that says what it does.
2. **Words about you never live in the code.** Everything about you and your projects is in `content/`. You can rewrite the whole site's content without opening `css/` or `js/`.

Most changes you will ever make are in `content/`. Start there.

---

## 2. The three things you do every time

### Preview it on your computer

Open Terminal, go to the site's folder, and run:

```bash
python3 -m http.server 8642
```

Then open http://localhost:8642 in your browser. Leave Terminal open while you work. After you save a file, reload the page to see the change. Press Control-C in Terminal to stop.

If a change does not show up, your browser is showing a saved copy. Hard-reload with Command-Shift-R.

Double-clicking `index.html` also opens the site, with no Terminal needed.

### Check it

```bash
node check.js
```

It prints `ok: 12 projects, 51 images, 2 videos, 2 held gates` when everything is fine. Otherwise it prints one line per problem, saying which file to open and what is wrong:

```
FIX: content/projects/tth.js: status "FLYING" is not one of LIVE, IN SERVICE, BOARDING, LANDED
```

Lines that start with `note:` are not mistakes, only things you may have forgotten (for example a project file that is not on the board).

Run this every time before you publish. It catches missing commas, misspelt file names, pictures that do not exist, names too long for the board, and letters the board cannot show.

### Publish it

The site is the GitHub repository `coopermay/coopermay.github.io`. Whatever is on its `main` branch is what the world sees.

```bash
git add -A
```

```bash
git commit -m "Say what you changed"
```

```bash
git push
```

The live site updates about a minute later. If you still see the old version, hard-reload (Command-Shift-R): browsers keep the old files for about ten minutes.

To work on another computer, or in a folder that is easier to find, get your own copy first:

```bash
git clone https://github.com/coopermay/coopermay.github.io.git
```

### Undo a mistake

Before you have committed, this puts every changed file back to how it was at the last commit:

```bash
git checkout .
```

After you have published something you regret, this publishes a new change that reverses the last one:

```bash
git revert --no-edit HEAD
```

```bash
git push
```

---

## 3. Changing the words and the projects

### A note on editing these files

The content files are JavaScript, but you only need four rules:

- Text goes inside quotes: `'like this'`.
- If the text itself contains an apostrophe, put a backslash before it: `'Billy\'s senses'`.
- Every line in a list ends with a comma.
- Anything after `//` on a line is a note for you. The site ignores it.

If you break one of these, `node check.js` tells you the file and the line.

### Change the words about me

Open `content/me.js`.

| Field | Where it shows |
|---|---|
| `name` | Top bar, the big sign, the copyright line |
| `airport` | Three capital letters. Top left, and "From" on every boarding pass |
| `line` | The sentence on the right of the big Departures sign |
| `about` | A paragraph in the footer. Optional: leave it as `''` for none |
| `links` | The big links in the footer |

To add a footer link, add a line to `links`:

```js
{ label: 'Email', href: 'mailto:you@example.com' },
```

Anything you put here is public.

### Edit a project

Each project is one file: `content/projects/<id>.js`. The twelve there now are `lift`, `hand`, `netquest`, `vector`, `trolls`, `tth`, `edge`, `goalfish`, `touchbar`, `ctc`, `trapmaster` and `zoo`.

Open the file and change the words. Every field:

| Field | What it is | Limits |
|---|---|---|
| `id` | Short lower-case word. Must be the same as the file name | No spaces |
| `name` | The title, and the name on the board | 24 letters, or give `short` too. Board letters only (see below) |
| `short` | Shorter name the board uses when `name` does not fit | 17 letters. Needed on phones whenever `name` is over 17 |
| `date` | Shown on the boarding pass stub | `'2026-01-31'` |
| `status` | The coloured remark on the board | `LIVE`, `IN SERVICE`, `BOARDING` or `LANDED` |
| `alt` | Words the board flips the status to now and then | 10 letters. Delete the line to never flip |
| `kind` | Small label above the title, for example `'Browser game'` | If it contains "game", the flight log counts it as a game |
| `accent` | This project's own colour | `'#12b76a'` |
| `tagline` | One line under the title | |
| `body` | The main paragraph on the boarding pass | |
| `points` | Bullet points | `[]` for none |
| `stack` | The small rounded labels (what it is built with) | `[]` for none |
| `facts` | The row of label and value pairs | Three fit on a row |
| `links` | Buttons. The first is the solid one. `icon: 'apple'` puts the Apple logo in front instead of the arrow behind | `[]` for none. Must start with `https://` |
| `media` | The pictures (see [Change a project's pictures](#change-a-projects-pictures)) | |
| `demo` | A playable demo under the gate | Only `'hotcold'` exists |
| `log` | First commit date, latest commit date, number of commits | Feeds the flight log. `commits: 0` shows a dash |

**Board letters.** The board is made of flaps, and a flap only has capitals, digits, space and `/ : - . & !`. So `name`, `short` and `alt` cannot contain anything else (no apostrophes, commas, brackets or accents). Lower-case is fine; the board capitalises it.

**You never type a flight number or a gate.** They come from the order of the board (next recipe).

### Reorder the board

Open `content/board.js` and change the order of the names in `order`:

```js
order: ['lift', 'netquest', 'vector', 'trolls', 'tth', 'edge', 'ctc', 'trapmaster', 'zoo'],
```

The first name is the top row and the first gate down the page. Flight numbers (CM 101, CM 102, ...), gates (A1, A2, ...) and seats follow by themselves.

One thing to check after a reorder: one announcement in the same file says "gate A7", which is Edge Case's gate. If Edge Case moves, change the number.

### Add a project

1. **Pick an id.** A short lower-case word, for example `maze`.
2. **Copy the template.** Copy `content/projects/_template.js` to `content/projects/maze.js`.
3. **Fill it in.** Set `id: 'maze'` and replace the rest. Every line in the template has a note saying what it is.
4. **Add the pictures.** Make a folder `assets/maze/` and put the screenshots in it. List them under `media` (see the next recipe).
5. **Put it on the board.** In `content/board.js`, add `'maze'` to `order` where you want it.
6. **Check.** Run `node check.js`.
7. **Look.** Preview it, at full width and with the window made narrow.
8. **Publish.**

You do not need to touch `index.html`, `css/` or `js/`.

### Change a project's pictures

Pictures live in `assets/<id>/`. They are listed in the project's file under `media`:

```js
media: {
  kind: 'wide',
  shots: [
    ['assets/maze/one.jpg', 'The start of level one, with the exit in the top right'],
    ['assets/maze/two.jpg', 'The level editor with a half-built maze'],
  ],
},
```

Each picture is a pair: the file, then a sentence describing it. The description is read aloud by screen readers and shown under the picture when it is opened full size. It must be longer than ten letters.

`kind` chooses the layout:

| `kind` | Layout | Best picture shape |
|---|---|---|
| `'wide'` | One big screenshot, thumbnails under it. The first in the list is shown first | 16:9, about 1600 px wide |
| `'phones'` | Up to three phone screens side by side | Tall phone screenshots, about 780 px wide |
| `'square'` | One square picture or gif | Square |

With `kind: 'wide'` you can also add a row of phone screenshots under the big picture:

```js
phones: [['assets/maze/phone.jpg', 'The game on a phone, mid-level']],
```

With no pictures at all (`shots: []`), the gate shows a coloured poster with the project's name.

Keep pictures small (under about 300 KB each) so the page stays fast. JPG for screenshots.

### Add a video

A video goes in the same list as the pictures. It has a third item: a **poster**, the picture shown until the video plays.

```js
shots: [
  ['assets/maze/demo.mp4', 'A 30-second film of the maze being solved', 'assets/maze/poster.jpg'],
  ['assets/maze/level.jpg', 'Level three, half solved'],
],
```

What it does depends on the layout:

| `kind` | What a video does |
| --- | --- |
| `'wide'` or `'square'` | Shows the poster with a round play badge. Clicking it opens the video full size, with sound and controls |
| `'phones'` (and the `phones` row) | Plays inside the phone frame, silently, on a loop, while it is on screen. Clicking it opens it full size with controls |

Three things to get right:

1. **The file must be an `.mp4` in H.264.** An iPhone screen recording is usually HEVC, which Chrome and Firefox will not play. Convert it first: open it in QuickTime Player, then File, Export As, 1080p, and untick "Use HEVC". Or in Terminal: `avconvert --source in.MOV --preset Preset1280x720 --output out.mp4`.
2. **Keep it small.** Under about 20 MB, and much less for a phone clip. The file is only fetched when a visitor reaches it, but it still has to arrive. GitHub refuses any file over 100 MB.
3. **Make the poster a frame from the video**, the same shape as the video, so nothing jumps when it starts. Pause the video, take a screenshot, save it as a JPG.

Visitors who have asked their device for less motion get the poster in the phone frame and can still click to play.

### Remove or hide a project

- **Hide it:** delete its name from `order` in `content/board.js`. The file stays, so you can bring it back by adding the name again.
- **Remove it for good:** also delete `content/projects/<id>.js` and the folder `assets/<id>/`.

### Change a project's status

In the project's file, set `status` to `LIVE`, `IN SERVICE`, `BOARDING` or `LANDED`. The lamp colour, the board and the key under the board all follow.

To change what the key says a status means, edit `content/statuses.js`.

### Change the empty "held" gates

In `content/board.js`:

```js
held: ['To be announced', 'To be announced'],
```

One name per held gate, 17 letters at most. Add a name to hold another gate. Use `held: []` for none.

When you build the project, delete one name from `held` and add the real project (see [Add a project](#add-a-project)).

### Change the scrolling announcements

In `content/board.js`, edit `announcements`. One sentence per line, each in quotes, each line ending with a comma. Leave off the full stop at the end.

### Change other words on the page

A few fixed words are not in `content/`, because they are part of the page's furniture:

| Words | File |
|---|---|
| The browser tab title, and the description search engines show | `index.html`, near the top |
| "Departures" on the big sign, "all projects", "gates" | `index.html` |
| The menu: Departures, Gates, Flight log, Information | `index.html` |
| Section titles: "Flight log", "Scheduled", "Information" | `index.html` |
| "The hangar is never empty..." | `index.html` |
| "No frameworks, no build step, no trackers..." | `index.html` |
| Board headings: Flight, Destination, Gt, Remarks | `js/board.js` |
| "Boarding pass", From, To, Date, Seat | `js/pass.js` |
| The four tile labels and the table headings in the flight log | `js/flightlog.js` |
| "Gate held. Aircraft not yet built." | `js/scheduled.js` |
| The words in the mini-game | `js/demos/hotcold.js` |

If you cannot find some words, search every file for them:

```bash
grep -rn "words you are looking for" index.html content js
```

---

## 4. Changing the look

### Change the colours

Open `css/tokens.css`. Every colour the site is themed with is named there, with a note saying where it is used. Change the value and the whole site follows.

The two that matter most:

| Name | What it colours |
|---|---|
| `--sign` | Every sign: the top bar, the big Departures sign, section signs, gate squares, the footer |
| `--glow` | The bright colour on dark surfaces: flight numbers on the board, the big numbers in the flight log, button text |

They are both sky blue (`#9bdcff`) now. To recolour the site, change both to your new colour.

If your new sign colour is dark, also change `--on-sign` (the text on signs) to a light colour such as `#ffffff`, or the signs will be unreadable.

Then make two matching changes in `index.html`, near the top, so the phone browser bar and the tab icon match:

1. `<meta name="theme-color" content="#9bdcff">`: put your colour here.
2. In the line starting `<link rel="icon"`, find `fill='%239bdcff'` and put your colour after the `%23`. (`%23` is how a `#` is written there. Keep it.)

Other colours:

| To change | Where |
|---|---|
| Page background, text colour, boarding pass background | `--paper`, `--ink`, `--card` in `css/tokens.css` |
| One project's colour | `accent` in that project's file |
| A status's lamp colour | `--live`, `--service`, `--boarding`, `--landed`, `--scheduled` in `css/tokens.css` |
| The colour of the scrolling announcements | `--boarding` (shared with the BOARDING status). To separate them, edit `color` in `css/ticker.css` |
| The board's black and the flap letters | `--board`, `--flap` in `css/tokens.css` |
| Small one-off greys (table lines, the flap's own shading) | Written directly in the file for that part |
| The mini-game's colours | `css/demo-hotcold.css` |

### Change the fonts

In `css/tokens.css`:

- `--sans` is used for everything you read.
- `--mono` is used for the board, labels and small capitals.

Each is a list: the browser uses the first font in the list that the visitor's computer has. The site loads no fonts from the internet, which is why it is fast. Using a font that is not already on most computers means adding the font file to the site, which is a bigger job than this guide covers.

### Change a size, a gap, a border or a corner

Open the CSS file for that part of the page:

| Part of the page | File |
|---|---|
| Top bar | `css/topsign.css` |
| Big Departures sign | `css/hero.css` |
| The board | `css/board.css` |
| Scrolling announcements | `css/ticker.css` |
| Key under the board | `css/legend.css` |
| Small section signs | `css/signs.css` |
| A project's title block and layout | `css/gates.css` |
| Screenshots, thumbnails, phone frames | `css/media.css` |
| Boarding pass | `css/pass.css` |
| Flight log | `css/flightlog.css` |
| Scheduled cards | `css/scheduled.css` |
| Footer | `css/info.css` |
| Full-size picture | `css/lightbox.css` |
| Slide-in when scrolling | `css/reveal.css` |
| The box around a playable demo | `css/demo.css` |
| The mini-game inside it | `css/demo-hotcold.css` |
| Things used everywhere (page width, focus outline) | `css/base.css` |

**How to find the exact line.** In your browser, right-click the thing you want to change and choose Inspect. The panel that opens shows the rule that styles it and the file it came from, for example `pass.css:14`. You can change values right there to try them out (nothing is saved), then copy the one you like into the file.

**Phones and tablets.** At the bottom of most CSS files are one or two blocks like this:

```css
@media (max-width: 600px) {
  .pass-body { padding: 20px 18px; }
}
```

That means "on screens 600 px wide or narrower, use this instead". 900 px and below is tablets and small windows; 600 px and below is phones. If you change a size, check whether the same thing is also set in one of these blocks, and look at the page with the window made narrow.

**Common requests:**

| I want to | Change |
|---|---|
| Make the page wider or narrower | `.wrap` in `css/base.css` (`1240px`) |
| Change the space between projects | `padding` on `.gate` in `css/gates.css` |
| Make the corners squarer or rounder | `border-radius` in the file for that part |
| Make outlines thinner | `3px solid` in the file for that part |
| Turn off the slide-in animation | Delete the `css/reveal.css` line from `index.html` |
| Stop the pictures from sticking while you scroll | `position: sticky` on `.media` in `css/media.css` |

---

## 5. Changing how the board behaves

### The simple switches

`content/settings.js`:

| Setting | What it does |
|---|---|
| `flightPrefix` | The letters in flight numbers (`CM` gives CM 101) |
| `firstFlight` | The first flight number |
| `gateLetter` | The letter in gate names (`A` gives A1) |
| `remarkFlipSeconds` | How often one row flips its remark to its `alt` words |
| `tickerSpeed` | Seconds per letter for the announcements. Bigger is slower |

The flight number has six flaps on the board, so prefix plus space plus number must be six characters or fewer. `check.js` tells you if it is not.

### Finer control

These are numbers at the top of the file that does the job, each with a note beside it:

| To change | File | Name |
|---|---|---|
| How fast a flap turns | `js/flap.js` | `STEP_MS`, `FLIP_MS` |
| How many letters a flap spins through | `js/flap.js` | `MAX_FLIPS` |
| The biggest and smallest a flap can be | `js/board.js` | `MAX_CELL`, `MIN_CELL` |
| How many letters of a name fit | `js/board.js` | `DEST_WIDE`, `DEST_NARROW` |
| When the board switches to its phone layout | `js/board.js` | `WIDE_FROM` |
| The columns and their headings | `js/board.js` | `WIDE_COLS`, `NARROW_COLS` |
| The pitch and volume of the click | `js/sound.js` | `PITCH`, `VOLUME` |

---

## 6. Bigger changes

### Remove a whole section

Say you no longer want the flight log. Three deletions, all in `index.html`:

1. The block from `<section class="log" id="log"` to its closing `</section>`.
2. The line `<script src="js/flightlog.js"></script>`.
3. The line `<link rel="stylesheet" href="css/flightlog.css">`.

Also delete its menu link (`<a href="#log">Flight log</a>`) near the top. You can then delete the two files, or leave them; `check.js` will only note that they are unused.

Always remove the HTML block and the script line together. A script whose block is gone stops the scripts after it.

The same steps remove:

- the scheduled section: the `<section class="sched"` block, `js/scheduled.js`, `css/scheduled.css`. Also set `held: []` in `content/board.js`, or the board will still list the held gates.
- the announcements: the `<div class="ticker"` line, `js/ticker.js`, `css/ticker.css`.
- the key under the board: the `<ul class="legend"` line, `js/legend.js`, `css/legend.css`.

The parts depend on each other only in these ways, so nothing else breaks:

- Everything needs `js/core.js`, the `content/` files, `js/load-projects.js` and `js/flights.js`.
- `js/board.js` needs `js/flap.js`, which needs `js/sound.js`.
- `js/gates.js` needs `js/media.js` and `js/pass.js`.

### Add a new status

Say you want `DELAYED`.

1. `content/statuses.js`: add a line `'DELAYED': 'what it means',`. Ten letters at most, board letters only.
2. `css/tokens.css`: add a colour, `--delayed: #ff5d52;`.
3. `css/status.css`: add `.s-delayed { --c: var(--delayed); }`. The class is `.s-` plus the name in lower case, with spaces turned into dashes.
4. Use it: `status: 'DELAYED'` in a project's file.

`check.js` tells you if you forgot step 3.

### Add a playable demo

A demo is a small interactive thing under one project's gate. The one that exists, `hotcold`, is the pattern to copy.

1. Create `js/demos/yourdemo.js`:

   ```js
   // What this demo is.
   SITE.demos.yourdemo = (el) => {
     // `el` is an empty box under the gate. Fill it and make it work.
     el.innerHTML = '<button type="button">Press me</button>';
     el.querySelector('button').addEventListener('click', () => alert('Pressed'));
   };
   ```

2. Create `css/demo-yourdemo.css` for its looks. The dark box around it is already drawn by `css/demo.css`.
3. In `index.html`, add `<script src="js/demos/yourdemo.js"></script>` on the line above `js/gates.js`, and `<link rel="stylesheet" href="css/demo-yourdemo.css">` after the other CSS lines.
4. In the project's file, add `demo: 'yourdemo',`.

### Add a whole new section

1. `index.html`: add a `<section class="yours" id="yours">` where you want it, with an empty element for the script to fill, and a menu link if you want one.
2. `css/yours.css`: its looks. Add a `<link>` line for it in `index.html`.
3. `js/yours.js`: fills it in. Add a `<script>` line for it in `index.html`, before `js/reveal.js`.

Copy `js/scheduled.js` as a starting point. It is the smallest one: six lines that read a list and write some HTML.

What a script can read:

| Name | What it holds |
|---|---|
| `SITE.me` | `content/me.js` |
| `SITE.flights` | The projects on the board, in order. Each has every field from its file, plus `flight`, `gate` and `seat` |
| `SITE.held` | The held gates, each with `name`, `flight`, `gate` |
| `SITE.board.announcements` | The announcement sentences |
| `SITE.statuses` | Status names and meanings |
| `SITE.settings` | `content/settings.js` |
| `SITE.util` | Small helpers: `$` (find by id), `esc` (make text safe for HTML), `fmt` (format a date), `statusClass`, `ext` |

Always wrap text from `content/` in `esc(...)` when you put it into HTML, as the existing files do.

---

## 7. Every file, and what it is for

```
index.html              the page's skeleton, and the list of every css and js file

content/                WHAT THE SITE SAYS
  me.js                 your name, airport code, one-liner, about paragraph, footer links
  board.js              the order of the projects, the held gates, the announcements
  statuses.js           the statuses and what the key says each means
  settings.js           flight prefix, gate letter, timings
  projects/
    _template.js        a blank project to copy (never shown)
    lift.js             one file per project
    netquest.js
    vector.js
    trolls.js
    tth.js
    edge.js
    ctc.js
    trapmaster.js
    zoo.js

css/                    WHAT IT LOOKS LIKE
  tokens.css            every colour and font, by name
  base.css              page-wide basics: resets, page width, focus outline
  status.css            the status lamp and which colour each status gets
  signs.css             the small section signs
  topsign.css           the top bar
  hero.css              the big Departures sign
  board.css             the departures board
  ticker.css            the scrolling announcements
  legend.css            the key under the board
  gates.css             a project's section: title block and two-column layout
  media.css             screenshots, thumbnails, phone frames
  pass.css              the boarding pass
  reveal.css            the slide-in when a section scrolls into view
  flightlog.css         the flight log
  scheduled.css         the held-gate cards
  info.css              the footer
  lightbox.css          the full-size picture
  demo.css              the box around a playable demo
  demo-hotcold.css      the mini-game

js/                     HOW IT WORKS
  core.js               creates SITE, the one shared object, and the small helpers
  load-projects.js      loads content/projects/<id>.js for every id on the board
  flights.js            numbers the flights and gates from the board order
  topsign.js            top bar: name, clock, the plane that tracks scrolling
  hero.js               big sign: name, one-liner, gate range
  sound.js              the Sound button and the click
  flap.js               the split-flap effect for one cell
  board.js              the board: columns, rows, sizing, remark flipping
  ticker.js             the scrolling announcements
  legend.js             the key under the board
  media.js              a gate's pictures, and thumbnail swapping
  pass.js               the boarding pass and its barcode
  gates.js              one section per project, built from media.js and pass.js
  lightbox.js           opening a picture full size
  flightlog.js          the tiles and the commits table
  scheduled.js          the held-gate cards
  info.js               the footer
  reveal.js             marks sections as they scroll into view
  demos/
    hotcold.js          the mini-game

assets/<id>/            each project's pictures
check.js                node check.js: finds mistakes before you publish
```

### How the scripts fit together

The browser runs the scripts in the order `index.html` lists them:

1. `js/core.js` creates one object called `SITE`. Everything shared hangs on it, so no file can accidentally clash with another.
2. The `content/` files fill it in: `SITE.me`, `SITE.settings`, `SITE.statuses`, `SITE.board`.
3. `js/load-projects.js` reads `SITE.board.order` and loads one project file per name. Each project file calls `SITE.project({...})`.
4. `js/flights.js` gives each project its flight number, gate and seat, and makes `SITE.flights` and `SITE.held`.
5. Every file after that draws one part of the page from that data.

Each of those files is wrapped in `(() => { ... })();`. That keeps everything inside it private, so a name used in one file never collides with the same name in another. Leave the first and last line of each file as they are.

To add a file, add a line to `index.html`. To take a part of the page away, remove its lines. Nothing else lists the files.

---

## 8. When something goes wrong

**First, always:** run `node check.js`. It finds most mistakes and names the file.

**The page is blank, or half of it is missing.** There is a mistake in a JavaScript file. In Chrome, press Command-Option-J. The red line names the file and the line number. It is nearly always a missing comma, a missing quote, or an apostrophe inside quotes that needs a backslash.

**A project is missing from the page.** Its name is not in `order` in `content/board.js`, or the name there does not match the file name and the `id` inside the file. All three must be the same word.

**I changed something and nothing happened.** Your browser is showing a saved copy. Hard-reload with Command-Shift-R. On the live site, also wait a minute after `git push`.

**A name is cut off on the board.** It is longer than the board has flaps for. Add a `short` name of 17 letters or fewer.

**A letter on the board shows as a blank.** The board only has capitals, digits, space and `/ : - . & !`. Reword the name.

**A video does not play, or shows only in Safari.** It is HEVC, not H.264. Convert it (see [Add a video](#add-a-video)).

**A picture does not show.** The file name in the project's file does not match the real file exactly. Capital letters count: `Cover.jpg` is not `cover.jpg`. It may work on your Mac and still fail on the live site for this reason.

**The colours look wrong on my phone's browser bar or the tab icon.** You changed `--sign` but not the two places in `index.html`. See [Change the colours](#change-the-colours).

**`git push` is refused.** A newer version is already on GitHub, pushed from another computer. Run `git pull`, then `git push` again.

**I broke it and cannot find how.** `git checkout .` puts every changed file back to how it was at the last commit.
