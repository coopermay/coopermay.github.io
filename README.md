# Departures

A portfolio site built like an airport: every project is a flight on a split-flap board, with its own gate and boarding pass. Plain HTML, CSS and JavaScript. No build step, no dependencies, no fonts or scripts loaded from anywhere else.

## Look at it

```bash
python3 -m http.server 8642
```

Then open http://localhost:8642. (Opening `index.html` straight from the folder works too.)

## Add a project

Everything on the page comes from `projects.js`.

1. Copy one object in `PROJECTS` and change it. Give it the next `flight` and `gate`.
2. Put its pictures in `assets/<id>/` and list them in `media.shots` with a sentence describing each (that sentence is what screen readers and the lightbox show). Pictures around 1440 px wide are plenty.
   - `media.kind: 'wide'` for 16:9 screenshots, `'phones'` for portrait phone screenshots, `'square'` for one square picture.
   - No pictures yet? Leave `shots: []` and the gate shows a poster in the project's colour.
3. Run the checker:

   ```bash
   node check.js
   ```

The board row, the gate, the boarding pass, the flight log and the totals all build themselves.

Things the checker enforces because the board would break otherwise: names over 24 letters need a `short` (17 letters or fewer, used on phones too), `alt` remarks are 10 letters or fewer, and board text can only use letters, digits and `/ : - . & !`.

`SCHEDULED` holds the empty rows at the bottom of the board. When one gets built, delete its line and add a real project.

`ME` at the top of the file holds your name, the two lines of text about you, and the footer links.

## Put it online

It is a folder of static files, so any static host works. With GitHub Pages: push this folder to a repository, then Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Files

| File | What it is |
|---|---|
| `projects.js` | The content: you, the projects, the scheduled rows, the ticker lines |
| `index.html` | The page skeleton and the icons |
| `app.js` | Builds the page from `projects.js`; the split-flap board, lightbox, clock, sound |
| `style.css` | The look |
| `check.js` | Checks `projects.js` |
| `assets/` | Pictures, one folder per project |
