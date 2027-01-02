# may.lc

Cooper May's portfolio: one dark page with every project on it, each with pictures, a write-up and links.

Live at https://may.lc/ (the address is set by the `CNAME` file; https://coopermay.github.io/ forwards to it)

It is plain HTML, CSS and JavaScript. There is nothing to install: you edit a file, save it, and reload the page. The one command you sometimes run is `node small.js`, after adding a picture.

This guide is written so you can change anything without help. Find what you want to do below and follow the steps.

**Contents**

1. [How the site is put together](#1-how-the-site-is-put-together)
2. [The three things you do every time: preview, check, publish](#2-the-three-things-you-do-every-time)
3. [Changing the words and the projects](#3-changing-the-words-and-the-projects)
4. [Pictures, videos and clips](#4-pictures-videos-and-clips)
5. [Changing the look](#5-changing-the-look)
6. [Why it is fast, and how to keep it fast](#6-why-it-is-fast-and-how-to-keep-it-fast)
7. [Every file, and what it is for](#7-every-file-and-what-it-is-for)
8. [When something goes wrong](#8-when-something-goes-wrong)
9. [The old Departures site](#9-the-old-departures-site)

---

## 1. How the site is put together

| Folder | Question it answers | You edit it when |
|---|---|---|
| `content/` | **What does the site say?** | You change words or add a project |
| `css/` | **What does it look like?** | You change a colour, a font, a size, spacing |
| `js/` | **How does it work?** | You change how something behaves |
| `assets/` | The pictures and videos | You add or replace one |

Plus four files at the top level:

- `index.html` is the skeleton of the page, and the list of files to load. **The order of the project lines in it is the order the projects show.**
- `small.js` makes the small copies of pictures that the front page shows.
- `check.js` looks for mistakes before you publish.
- `README.md` is this guide.

Two rules hold everywhere:

1. **Words about you never live in the code.** Everything about you and your projects is in `content/`. You can rewrite the whole site's content without opening `css/` or `js/`.
2. **One file, one job.** The front page is `js/page.js`, a project's write-up is `js/detail.js`, what moves is `js/motion.js`, and every look is in `css/site.css`.

What a visitor sees, top to bottom:

- Your name, one line about you, and your links.
- **Projects.** The first project is big, the next two are medium, the rest are small. `All / Games / Apps` filters them.
- Your links again, and the small print.

Clicking a project opens its **write-up** in a panel from the right. The address becomes `may.lc/#lift`, so you can send someone straight to a project. Esc or a click outside closes it; the left and right arrow keys step to the previous and next project.

---

## 2. The three things you do every time

### Preview it on your computer

Open Terminal, go to the site's folder, and run:

```bash
python3 -m http.server 8642
```

Then open http://localhost:8642 in your browser. Leave Terminal open while you work. After you save a file, reload the page. Press Control-C in Terminal to stop.

(Opening `index.html` by double-clicking it also works, but the preview is closer to the real site.)

### Check it

```bash
node check.js
```

It prints `ok: 12 projects, ...` or a list of lines starting with `FIX:`, each naming the file and what is wrong. Lines starting with `note:` are worth reading but do not stop you.

### Publish it

```bash
git add -A
```

```bash
git commit -m "Say what you changed"
```

```bash
git push origin main
```

The live site updates about a minute later. If you still see the old version, hard-reload (Command-Shift-R): browsers keep the old files for about ten minutes.

---

## 3. Changing the words and the projects

### Change the words about me

Open `content/me.js`.

| Field | Where it shows |
|---|---|
| `name` | The big name at the top, and the copyright line |
| `line` | The sentence under your name. Use `''` for none |
| `links` | Under the line, and again in the footer. A `mailto:` link is shown as the address itself |

The browser tab's title and the description search engines show are in `index.html`, near the top (`<title>` and `<meta name="description">`). Just below them is what a link to the site shows when you send it to someone: a title, a line, and the picture `assets/preview.jpg` (1200 by 630). If you change that picture, give it a new name.

### Change a project's words

Open its file in `content/projects/`. Every field is explained in `content/projects/_template.js`. The ones you will change most:

| Field | What it is |
|---|---|
| `name`, `tagline`, `body` | The title, the one line under it, and the main paragraph |
| `status` | A word or two shown small: `Live`, `Open to play`, `Free download`, `Personal use`, `Unreleased`, `Finished`, or your own |
| `kind` | A few words shown small, like `Browser game`. If it contains the word "game", the project is under **Games** in the filter; otherwise under **Apps** |
| `accent` | The project's colour, like `#12b76a` |
| `points` | The bullet points in the write-up |
| `facts` | Pairs like `['Levels', '12']`, shown in a row |
| `stack` | What it is built with |
| `links` | Its buttons. The first is the solid one (for the big project at the top, Details is the solid one if the first is called Source). Each `href` must start with `https://` or `mailto:`. Add `icon: 'apple'` for the Apple logo |

### Reorder the projects

Open `index.html` and find the block that starts `THE PROJECTS, IN THE ORDER THEY SHOW`. Move the lines. The first is the big one, the next two are medium.

### Add a project

1. Copy `content/projects/_template.js` to `content/projects/<id>.js`, where `<id>` is a short lower-case word, for example `maze.js`.
2. Fill it in. `id` inside the file must be the same word as the file name.
3. Put its pictures in `assets/<id>/` (see the next section) and run `node small.js`.
4. In `index.html`, add a line among the other projects, where you want it to show:
   ```html
   <script src="content/projects/maze.js"></script>
   ```
5. Run `node check.js`, preview, publish.

### Hide or remove a project

Delete its line from `index.html`. The file can stay in `content/projects/` for later (`check.js` will mention it in a `note:`).

---

## 4. Pictures, videos and clips

Everything goes in `assets/<id>/`. A project lists its pictures in `media.shots`, each as `[file, description]`.

| `media.kind` | Use it for | The front page shows |
|---|---|---|
| `'wide'` | Screenshots wider than tall, about 1600 px wide | The first shot |
| `'phones'` | Tall phone screenshots, about 780 px wide | The first three, side by side |
| `'square'` | One square picture or gif | It |

The write-up shows every shot at full size, in a row you can scroll sideways.

### After adding or replacing a picture: `node small.js`

The front page never shows the full-size pictures. It shows small copies, which `small.js` makes into a `small/` folder beside them (`assets/lift/p-today.jpg` becomes `assets/lift/small/p-today.jpg`). Run it whenever you add or replace a picture:

```bash
node small.js
```

`check.js` tells you if you forgot. Commit the `small/` folders along with the pictures.

If you **replace** a picture, give the new file a **new name** (and change the name in the project file). Browsers keep an old file for ten minutes, so a new name is the only way everyone sees the new picture at once.

### A video in the write-up

A video is a shot with three parts: the file, a description, and a poster picture (what shows before it plays):

```js
['assets/hand/demo.mp4', 'A 44-second film of Hand Fishing: ...', 'assets/hand/poster.jpg'],
```

Keep it under about 20 MB. GitHub refuses any file over 100 MB.

### A clip on the front page

```js
clip: 'assets/netquest/clip.mp4',
```

A clip is a short, silent video. On the front page it plays in place of the project's first picture (or, if one of the pictures the tile shows is a video, in that video's place): by itself for the big project at the top, and while the mouse is over any other project. Phones have no mouse, so there a clip plays while it is in the middle of the screen. Make it:

- **the same shape as the picture it takes the place of**, so nothing jumps when it starts
- **short and small**: 8 to 12 seconds, about 720 px wide, under 1 MB, because phones fetch it too (`check.js` notes anything over 3 MB)
- an `.mp4` (H.264), which every browser plays

A project without a clip steps through its pictures while the mouse is over it. Nothing plays by itself for a visitor whose device is set to reduce motion or save data.

### A playable demo

`demo: 'hotcold'` puts a playable demo at the end of a project's write-up. A demo is two files with the same name: `js/demos/hotcold.js` and `css/demos/hotcold.css`. They are fetched only when that project is opened. To write another, copy those two and keep the first line's shape: `SITE.demos.<name> = (el) => { ... }`, where `el` is the box to draw in.

---

## 5. Changing the look

Every look is in `css/site.css`. The top of it is the part you will want:

| Name | What it is |
|---|---|
| `--bg` | The page colour. It also appears twice in `index.html` (the note there says where) |
| `--tile` | What is behind pictures, mixed with the project's colour |
| `--line` | Thin rules |
| `--ink`, `--soft`, `--mute` | Text: main, bullet points, secondary |
| `--r` | The one corner size |
| `--sans`, `--mono` | The fonts. `--sans` is IBM Plex Sans, a file kept in `assets/fonts/`; `--mono` is whatever code font the visitor's device has |
| `--s1` to `--s5` | The five text sizes, small to huge. Nothing uses any other size |
| `--fast` | How long anything takes to respond to the mouse, and the panel to open |

**To change the font:** put the new `.woff2` file in `assets/fonts/`, then name it in three places: the `@font-face` line at the very top of `css/site.css`, `--sans` just below it, and the `preload` line near the top of `index.html`. To go back to no font file at all, delete the `@font-face` and `preload` lines and take the first name out of `--sans`.

The rest of the file is in the order of the page, each part under a heading comment: the basics, the top, section headings, tiles, buttons, footer, the write-up, narrower screens.

The design has a few rules that keep it from looking generic. If you change it, keep them or break them on purpose:

- The page has no colour of its own. Colour belongs to projects (and to Josie).
- No gradients, glows, shadows or blur. One corner size.
- Things are grouped with space and thin rules, not boxes.
- One solid button per project; everything else is outlined or an underlined link.

### Josie

The pixel dog at the bottom-left of the page is `js/josie.js`, and nothing else on the site knows about her. She sits with a tennis ball; click her to pet her, or drag the ball away and she chases it, jumps for it, fetches it when you throw it, and carries it back. Her name shows above her when you point at her.

She is not a picture file: the script draws her pixel by pixel, and adds her own styles and the room she needs under the footer. The numbers at the top of the file are the ones worth changing: `PX` is her size, `JUMP` how high she jumps, and the `vmax` line in `step` how fast she runs. Her colours are the line that starts `const C =`.

**To take her off the site,** delete the `js/josie.js` line near the bottom of `index.html`. Nothing else needs to change.

---

## 6. Why it is fast, and how to keep it fast

- **Small pictures on the front page.** About 1 MB in all, where the full-size ones would be about 3.6 MB. Only the pictures at the top are fetched at once; the rest wait until you scroll near them.
- **Everything is named in `index.html`.** The browser sees every file it needs in one look and fetches them together. No file loads another file.
- **A write-up costs nothing to open.** Its words are already in memory, so the panel opens in the same instant as the click. Pointing at a project fetches its first full-size picture, so that is ready too.
- **Videos wait.** A clip is not fetched until it is about to play, and the top one starts only after the page has finished loading.
- **One small font, no libraries, no trackers.** The font is a single 40 KB file kept on this site and fetched alongside the style. The page, its style, its scripts and all the words are about 90 KB together, before compression. Josie is 27 KB of that; her script is the last thing on the page, and she only moves while she is on screen.

To keep it that way: run `node small.js` after adding pictures, keep clips short, and do not add a second font or a library without a reason worth a slower page.

---

## 7. Every file, and what it is for

```
index.html              the page's skeleton; lists every file, and the projects in the order they show
check.js                node check.js: finds mistakes before you publish
small.js                node small.js: makes the small copies of pictures
CNAME                   the site's address, may.lc. Do not delete
README.md               this guide

content/
  me.js                 your name, the line under it, your links
  projects/
    _template.js        a blank project to copy, with every field explained
    <id>.js             one file per project

css/
  site.css              every look. Colours, fonts and sizes are at the top
  demos/hotcold.css     the playable demo's looks

js/
  start.js              SITE, which every other file adds to, and small helpers (links, small picture names, text colour on a colour)
  motion.js             what moves on the front page: clips and stepping pictures
  detail.js             a project's write-up: the panel, its address, the arrow keys, fetching ahead
  page.js               the front page: name, links, filter, projects, footer
  josie.js              Josie, the dog in the bottom-left corner. Everything about her is in this one file
  demos/hotcold.js      the playable pocket game in Terminal Treasure Hunter's write-up

assets/<id>/            a project's pictures and videos
assets/<id>/small/      their small copies, made by small.js
assets/fonts/           the site's font (IBM Plex Sans) and its licence
assets/hand/Hand-Fishing.dmg   the Hand Fishing download. Do not move or rename: the link points at it
```

---

## 8. When something goes wrong

**The page is blank, or projects are missing.** Run `node check.js`. A typing mistake in one content file (a missing comma or quote) stops that file from loading; the check names the file and the line.

**A picture does not show on the front page.** Run `node small.js`, then `node check.js`.

**I published but the site has not changed.** Wait a minute, then hard-reload (Command-Shift-R). To see whether the build finished, open the repository on GitHub and look at the Actions tab.

**A clip does not play.** It plays only while the mouse is over the project (or by itself for the top one), never on a device set to reduce motion, and it must be an `.mp4`. Open the file's address directly (`http://localhost:8642/assets/<id>/clip.mp4`) to see whether the browser can play it at all.

**I broke something and want the last published version back.** To throw away every change since the last commit:

```bash
git checkout -- .
```

---

## 9. The old Departures site

The site used to be an airport departures board. That version is kept in the repository's history under the tag `departures`. To look at it without changing anything:

```bash
git worktree add ../portfolio-departures departures
```

That makes a folder beside this one holding the old site; preview it the same way as this one.
