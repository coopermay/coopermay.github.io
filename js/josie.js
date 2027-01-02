// Josie, the dog in the bottom-left corner of the page. She sits with a tennis ball. Take it and she chases it,
// toss it and she fetches it, and either way she carries it back to her spot.
// Everything she needs is in this one file: her picture is drawn here pixel by pixel, and so are her styles.
(() => {
  const PX = 3;                   // one drawn pixel is this many screen pixels
  const W = 66, H = 50;           // the canvas she is drawn on, in drawn pixels. She stands on row GY, with room around her to lean and stretch
  const K = 1.25;                 // side-on she is drawn this much larger than her numbers say, so she is as big running as she is sitting
  const GY = 41, PVX = 34, PVY = GY - 10 * K;   // the ground row, and her middle (she tips forward and back around this point)
  const HALF = 20 * K * PX;       // half her length
  const HOME = HALF;              // where she sits: her middle, in pixels from the left edge of the page
  const G = 2400;                 // gravity, in pixels per second, per second
  const JUMP = 150;               // how high she can jump, in pixels
  const R = 10.5;                 // the ball's radius, in pixels
  const REACH = 18 * K * PX;          // how far in front of her middle her mouth is when she stands
  const C = { coat: '#f3ead6', curl: '#e9dcc0', gold: '#e0bd89', far: '#c9b48c', shadow: '#dccdac', nose: '#4b3128', eye: '#2a1b14', lid: '#8a7050', collar: '#8db8a4', buckle: '#2c3a35', tongue: '#e8899a', line: '#1c1611' };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  document.head.insertAdjacentHTML('beforeend', `<style>
body { position: relative; padding-bottom: 88px; }
#josie { position: absolute; left: 0; bottom: 0; width: 100%; height: 0; z-index: 3; pointer-events: none; overflow-x: clip; }
#josie canvas { display: block; image-rendering: pixelated; }
.jo-dog { position: absolute; left: 0; bottom: ${(GY - H) * PX}px; padding: 0; border: 0; background: none; pointer-events: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.jo-dog.home { pointer-events: auto; }
.jo-tag { position: absolute; left: 50%; bottom: 100%; margin-bottom: -4px; transform: translateX(-50%); box-sizing: content-box; padding: 4px 6px; background: rgba(0, 0, 0, .6); opacity: 0; }
.jo-dog:hover .jo-tag, .jo-dog:focus-visible .jo-tag, .jo-dog.pet .jo-tag { opacity: 1; }
.jo-ball { position: absolute; left: 0; bottom: 0; width: 36px; height: 36px; display: grid; place-items: center; pointer-events: auto; cursor: grab; touch-action: none; -webkit-tap-highlight-color: transparent; }
.jo-ball.held { cursor: grabbing; }
</style>`);

  const layer = document.createElement('div');
  layer.id = 'josie';
  layer.innerHTML = `<button type="button" class="jo-dog home" aria-label="Josie the dog. Press to pet her."><canvas class="jo-tag"></canvas><canvas width="${W}" height="${H}" style="width:${W * PX}px;height:${H * PX}px;transform-origin:${PVX * PX}px ${PVY * PX}px"></canvas></button><div class="jo-ball" aria-hidden="true"><canvas width="7" height="7" style="width:${7 * PX}px;height:${7 * PX}px"></canvas></div>`;
  document.body.append(layer);
  const dogEl = layer.firstChild, spr = dogEl.lastChild, ballEl = layer.lastChild, ballPic = ballEl.firstChild;
  const g = spr.getContext('2d', { willReadFrequently: true });

  // ---- her name, in the blocky letters of a game nametag ----
  const FONT = {
    J: ['....#', '....#', '....#', '....#', '#...#', '#...#', '.###.'],
    o: ['.....', '.....', '.###.', '#...#', '#...#', '#...#', '.###.'],
    s: ['.....', '.....', '.####', '#....', '.###.', '....#', '####.'],
    i: ['#', '.', '#', '#', '#', '#', '#'],
    e: ['.....', '.....', '.###.', '#...#', '#####', '#....', '.####'],
  };
  (() => {
    const cv = dogEl.firstChild, text = 'Josie', w = [...text].reduce((n, ch) => n + FONT[ch][0].length + 1, -1);
    cv.width = w; cv.height = 7; cv.style.width = w * 2 + 'px'; cv.style.height = '14px';
    const c = cv.getContext('2d'); c.fillStyle = '#fff';
    let x = 0;
    for (const ch of text) { FONT[ch].forEach((row, y) => [...row].forEach((b, i) => b === '#' && c.fillRect(x + i, y, 1, 1))); x += FONT[ch][0].length + 1; }
  })();

  // ---- the ball ----
  const INK = { y: '#cfe23c', s: '#a4b82a', w: '#f3f7d2' };
  // as much of it as shows when it is in her mouth: its top is hidden under her lip. From the front, then from the side
  const HELD = [['yyyyyy', 'ywyyys', 'yywyss', '.ysss.'], ['yyyyyy', 'ywyyyy', 'yywyys', 'yyywss', '.ysss.']];
  (() => {
    const c = ballPic.getContext('2d'), ink = INK;
    ['..yyy..', '.ywyyy.', 'ywyyyys', 'ywyyyws', 'yywyyws', '.yywws.', '..sss..'].forEach((row, y) => [...row].forEach((k, x) => { if (ink[k]) { c.fillStyle = ink[k]; c.fillRect(x, y, 1, 1); } }));
  })();

  // ---- her picture. She is drawn from parts, so her legs, head and tail can move ----
  // Sitting (s.sit) she faces you: s.tail -1 to 1, s.blink, s.breath.
  // Otherwise she is side-on, facing right: s.feet is where her four paws are (near hind, far hind, near front, far front),
  // s.lift how far her middle is raised, s.pitch how far she tips nose-up, s.head lowered (+) or raised (-),
  // s.sh how far her back end is drawn in (a gallop bunches and stretches her), s.ear flying, s.tail, s.back (tail streaming), s.tongue, s.ball (carrying it).
  function paint(s) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
    let k = 1, ox = 0, oy = 0;   // how much larger, and where, the numbers below land on the canvas (side-on she is drawn K times larger)
    const box = (x, y, w, h) => { const x0 = Math.round(ox + x * k), y0 = Math.round(oy + y * k); return [x0, y0, Math.round(ox + (x + w) * k) - x0, Math.round(oy + (y + h) * k) - y0]; };
    const P = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(...box(x, y, w, h)); };
    const T = (x, y, w, h) => { P(x, y, w, h, C.coat); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i * 7 + j * 11 + i * j) % 13 === 0) P(x + i, y + j, 1, 1, C.curl); };   // coat with a few curls
    const L = (x0, y0, x1, y1, c, b) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1; for (let i = 0; i <= n; i++) P(x0 + (x1 - x0) * i / n - b / 2, y0 + (y1 - y0) * i / n - b / 2, b, b, c); };
    const E = (x, y) => g.clearRect(...box(x, y, 1, 1));   // round a corner
    const held = (v, x, y) => HELD[v].forEach((row, j) => [...row].forEach((k, i) => { if (INK[k]) P(x + i, y + j, 1, 1, INK[k]); }));   // the ball, in her mouth
    const edge = () => {   // a dark outline around whatever has been drawn so far
      const d = g.getImageData(0, 0, W, H).data, on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d[(y * W + x) * 4 + 3] > 0;
      g.setTransform(1, 0, 0, 1, 0, 0); k = 1; ox = oy = 0;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!on(x, y) && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) P(x, y, 1, 1, C.line);
    };
    let face;
    if (s.sit) {   // sitting, facing you. Drawn 40 wide and 37 tall, then set in the middle of the canvas with her feet on the ground
      g.setTransform(1, 0, 0, 1, PVX - 20, GY - 35);
      const R = (y, x0, x1) => { P(x0, y, x1 - x0 + 1, 1, C.coat); g.fillStyle = C.curl; for (let x = x0; x <= x1; x++) if ((x * 7 + y * 11 + x * y) % 13 === 0) g.fillRect(x, y, 1, 1); };
      const both = (x, y, w, h, c) => { P(x, y, w, h, c); P(40 - x - w, y, w, h, c); };   // the same thing on her left and her right
      const tx = 34 + s.tail * 2;
      L(30, 32, tx + 1, 27, C.coat, 3); P(tx, 25, 4, 2, C.coat);              // tail, out to one side
      R(12, 14, 25); R(13, 13, 26);                                           // shoulders
      for (let y = 14; y <= 32; y++) R(y, y < 22 ? 12 - s.breath : 12, y < 22 ? 27 + s.breath : 27);   // chest
      for (let y = 24; y <= 34; y++) { const x0 = y < 25 ? 10 : y < 26 || y > 32 ? 9 : 8; R(y, x0, 13); R(y, 26, 39 - x0); }   // her haunches, one each side
      both(13, 26, 1, 7, C.far);                                              // the crease where each thigh meets her body
      both(9, 32, 4, 1, C.shadow); both(10, 34, 1, 1, C.far);                 // back paws, and their toes
      both(15, 21, 4, 14, C.coat); both(14, 33, 5, 2, C.coat);                // front legs and paws
      P(19, 22, 2, 13, C.far);                                                // the gap between her front legs
      both(16, 34, 1, 1, C.far);                                              // toes
      both(14, 12, 2, 1, C.collar); both(15, 13, 2, 1, C.collar); P(17, 14, 6, 1, C.collar); P(19, 14, 2, 1, C.buckle);   // her collar: down each side of her neck, meeting under her chin
      const up = () => g.setTransform(1, 0, 0, 1, PVX - 20, GY - 37);         // her head sits two rows higher than the numbers below say
      up();
      R(1, 15, 24); R(2, 14, 25); for (let y = 3; y <= 10; y++) R(y, 13, 26); R(11, 14, 25); P(17, 0, 6, 1, C.coat);   // head
      R(12, 15, 24); R(13, 15, 24); R(14, 16, 23); R(15, 17, 22);             // her lower jaw and chin, dropped open
      both(10, 3, 4, 9, C.gold); both(12, 2, 2, 1, C.gold); both(11, 12, 3, 1, C.gold);   // ears
      face = () => {
        up();
        if (s.blink) both(15, 4, 2, 1, C.lid); else both(15, 3, 2, 2, C.eye);
        P(18, 5, 4, 2, C.nose); held(0, 17, 8);                               // the ball under her nose, its top cut off by her lip as in the photo
        both(16, 9, 1, 3, C.nose); both(17, 11, 1, 1, C.nose);                // her lips, down each side of it
        P(17, 12, 6, 1, C.eye); P(18, 13, 4, 1, C.eye);                       // and the dark of her open mouth beneath it
      };
    } else {
      const side = () => { k = K; ox = PVX - 26 * K; oy = GY - 34 * K; };   // the numbers below put her middle at 26, 24 and the ground on row 34; this sets her at her real size and place
      side();
      const sh = Math.round(s.sh || 0), cos = Math.cos(s.pitch), sin = Math.sin(s.pitch);
      // a paw is given as a place on the ground (x from her middle, y above the floor), or as .l, a place measured from its hip.
      // Either way it becomes a spot on the canvas, allowing for how far she is lifted and tipped.
      const spot = (f, hx) => { if (f.l) return [hx + f.l[0], 22 + f.l[1]]; const vx = f.x, vy = 10 + s.lift - f.y; return [26 + vx * cos - vy * sin, 24 + vx * sin + vy * cos]; };
      // two bones from a to a point d away (dx, dy), bending toward the front (bend 1) or the back (-1): returns the joint, and the end it could reach
      const bones = (ax, ay, dx, dy, l1, l2, bend) => {
        const m = l1 + l2 - .05; let d = Math.hypot(dx, dy) || 1;
        if (d > m) { dx *= m / d; dy *= m / d; d = m; }
        const a = Math.atan2(dy, dx) - bend * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
        return [ax + Math.cos(a) * l1, ay + Math.sin(a) * l1, ax + dx, ay + dy];
      };
      // a front leg: a short upper arm back from the shoulder to the elbow, then a long straight forearm down to the paw, which folds back when lifted
      const fore = (hx, f, c) => {
        const t = spot(f, hx - 1.5), [jx, jy, ex, ey] = bones(hx, 22, t[0] - hx, t[1] - 2 - 22, 3.4, 7.6, -1);
        L(hx, 22, jx, jy, c, 4); L(jx, jy, ex, ey, c, 3); P(ex - (f.y > 1 ? 3.5 : 1.5), ey, 5, 2, c);
      };
      // a hind leg: thigh forward to the knee, shin back to the hock, then down to the paw. Below the hock the leg leans the way the paw is reaching
      const hind = (hx, f, c) => {
        const t = spot(f, hx), mx = .5 + 2.5 * clamp((t[0] - hx) / 7, -1, 1), my = Math.sqrt(14 - mx * mx);
        const [jx, jy, kx, ky] = bones(hx, 22, t[0] - mx - hx, t[1] - 2 - my - 22, 4.6, 4.6, 1);
        L(hx, 22, jx, jy, c, 4); L(jx, jy, kx, ky, c, 3); L(kx, ky, kx + mx, ky + my, c, 3); P(kx + mx - 1.5, ky + my, 5, 2, c);
      };
      const tx = 8 - 4 * s.back, ty = 7 + 6 * s.back + s.tail * 2;
      L(13 + sh, 16, tx + sh, ty, C.coat, 4); P(tx + sh - 3, ty - 2, 5, 2, C.coat);   // tail: carried high, or streaming behind her at a run
      hind(18 + sh, s.feet[1], C.far); fore(33, s.feet[3], C.far);
      edge(); side();                                                         // so her far legs stay apart from her near ones
      hind(16 + sh, s.feet[0], C.coat); fore(31.5, s.feet[2], C.coat);
      for (let x = 13 + sh; x <= 31; x++) {                                    // body: deep at the chest, tucked up toward her hips
        const h = 7 + Math.round(clamp((x - 15 - sh) / 11, 0, 1) * 4);
        P(x, 15, 1, h, C.coat);
        for (let j = 0; j < h; j++) if (((x - 13) * 7 + j * 11 + (x - 13) * j) % 13 === 0) P(x, 15 + j, 1, 1, C.curl);
      }
      [34, 35, 35, 35, 35, 35, 35, 34, 34, 33, 32, 31].forEach((x1, j) => { for (let i = 0; i <= x1 - 28; i++) P(28 + i, 14 + j, 1, 1, (i * 7 + j * 11 + i * j) % 13 ? C.coat : C.curl); });   // chest: full at the front, curving under to its deepest point behind her front legs
      P(14 + sh, 15, 14 - sh, 2, C.gold); P(15 + sh, 14, 3, 1, C.gold); P(21, 14, 4, 1, C.gold);   // the gold along her back
      if (s.head < 4) P(29, 10, 7, 6, C.coat);                                // neck
      P(29, 11, 1, 2, C.collar); P(30, 12, 1, 2, C.collar); P(31, 13, 2, 2, C.collar); P(33, 14, 2, 2, C.collar); P(35, 15, 1, 2, C.collar);   // her collar: round her neck, from the back of it down to her throat (her ear hangs over the middle)
      const hy = 7 + Math.round(s.head);
      T(31, hy, 10, 8); P(32, hy - 1, 8, 1, C.coat); P(34, hy - 2, 4, 1, C.coat); E(31, hy); E(40, hy);   // head
      if (s.ball) { P(41, hy + 3, 4, 3, C.coat); const b = box(41, hy + 6, 1, 1); k = 1; ox = oy = 0; held(1, b[0], b[1]); side(); P(39, hy + 8, 2, 2, C.coat);   // (the ball itself is not enlarged)
        P(41, hy + 9, 1, 1, C.coat); P(40, hy + 10, 5, 1, C.coat); }   // mouth open round the ball: top jaw, ball, and a slim bottom jaw slanting down under it
      else { P(41, hy + 3, 4, 6, C.coat); P(40, hy + 9, 4, 1, C.coat); }      // or shut: snout and beard
      if (s.tongue) P(42, hy + 9, 2, 3, C.tongue);
      if (s.ear) { P(28, hy + 1, 8, 5, C.gold); P(27, hy + 2, 1, 3, C.gold); } else { P(32, hy + 2, 5, 9, C.gold); P(33, hy + 11, 3, 1, C.gold); }   // ear, flying back at a gallop
      face = () => { side(); P(39, hy + 3, 1, 2, C.eye); P(44, hy + 3, 2, 2, C.nose); if (s.ball) P(40, hy + 6, 1, 3, C.nose); };   // with the ball, the dark corner of her mouth shows behind it
    }
    edge();
    face();
  }

  // ---- where things are. x is pixels from the left edge of the page, y is pixels above the floor (the bottom of the page) ----
  const dog = { x: HOME, y: 0, vx: 0, vy: 0, face: 1 };
  const ball = { x: 0, y: 0, vx: 0, vy: 0, spin: 0, speed: 0, by: 'dog' };   // by: who has it, 'dog', 'hand' or nobody (null)
  let sitting = true, head = 0, phase = 0, gait = 'walk', lift = 0, pitch = 0, squash = 0, wind = 0, jumpAt = 0, graceTo = 0, raf = 0, last = 0;
  let ptr = { x: 0, y: 0 }, pid = 0, trail = [];

  // where her mouth is: under her nose when she sits, and out in front when she stands, allowing for how far she is lifted and tipped
  const mouth = () => {
    if (sitting) return { x: dog.x, y: 26.5 * PX };
    const mx = 18, my = head - 9, c = Math.cos(pitch), n = Math.sin(pitch);
    return { x: dog.x + dog.face * (mx * c + my * n) * K * PX, y: dog.y + (10 + lift - (my * c - mx * n)) * K * PX };
  };

  function place() {
    if (ball.by === 'dog') Object.assign(ball, mouth());
    dogEl.style.transform = `translate(${dog.x - PVX * PX}px,${-dog.y - (sitting ? 0 : lift * K * PX)}px)`;
    spr.style.transform = sitting ? '' : `scaleX(${dog.face}) rotate(${-pitch}rad)`;
    ballEl.style.transform = `translate(${ball.x - 18}px,${18 - ball.y}px)`;
    ballPic.style.transform = `rotate(${ball.spin}rad)`;
    ballPic.style.opacity = ball.by === 'dog' ? 0 : 1;   // in her mouth it is part of her picture, so her lips can close over it
  }

  // ---- how a dog moves its feet. For each gait: how much of a stride each paw spends on the ground (duty), how far it travels
  // there (reach), how high it lifts, and when each paw lands (near hind, far hind, near front, far front; 0 to 1 through the stride).
  const GAITS = {
    walk: { duty: .65, reach: 6, up: 2, land: [0, .5, .25, .75] },      // four beats: each hind paw, then the front paw on the same side
    trot: { duty: .42, reach: 8, up: 3, land: [0, .5, .5, 0] },         // two beats: diagonal pairs together
    gallop: { duty: .24, reach: 11, up: 4, land: [.1, 0, .6, .5] },       // hind pair, stretched out in the air, front pair, gathered up in the air
  };
  const HIPS = [-10, -8, 4, 6];   // each leg's hip, in drawn pixels from her middle
  const stride = (gt, ph, k) => HIPS.map((cx, i) => {
    const p = (ph - gt.land[i] + 1) % 1, S = gt.reach * k;
    if (p < gt.duty) return { x: cx + S / 2 - S * p / gt.duty, y: 0 };                      // on the ground, passing back under her
    const u = (p - gt.duty) / (1 - gt.duty);
    return { x: cx - S / 2 + S * (.5 - .5 * Math.cos(Math.PI * u)), y: gt.up * k * Math.sin(Math.PI * u) };   // lifted and swung forward
  });
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const ease = (dt, tau) => 1 - Math.exp(-dt / tau);

  function step(dt, t) {
    const w = layer.clientWidth, vmax = clamp(w * .33, 300, 500);

    if (ball.by === 'hand') {
      const r = layer.getBoundingClientRect();
      const x = clamp(ptr.x - r.left, R, w - R), y = Math.max(R, r.top - ptr.y);
      ball.speed += (Math.hypot(x - ball.x, y - ball.y) / dt - ball.speed) * ease(dt, .25);   // averaged over a quarter second, so the turn of a sweep does not count as slow
      ball.x = x; ball.y = y;
    } else if (!ball.by) {
      ball.vy -= G * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < R || ball.x > w - R) { ball.x = clamp(ball.x, R, w - R); ball.vx *= -.7; }          // the walls
      if (ball.y < R) { ball.y = R; if (ball.vy < -140) { ball.vy *= -.55; ball.vx *= .85; } else { ball.vy = 0; ball.vx *= 1 - 2 * dt; } }   // the floor: bounce, then roll
      ball.spin += ball.vx * dt / R; ball.speed = Math.hypot(ball.vx, ball.vy);
    }

    // she runs to put her mouth where the ball is, or home once she has it
    const home = ball.by === 'dog', dx = ball.x - dog.x, air = dog.y > 0 || dog.vy > 0;
    let dir = Math.abs(dx) > REACH ? Math.sign(dx) : dog.face;
    if (ball.x - dir * REACH < HALF) dir = -1; else if (ball.x - dir * REACH > w - HALF) dir = 1;   // near a wall she has to come at it from the open side
    const tx = clamp(home ? HOME : ball.x - dir * REACH, HALF, w - HALF);
    const top = home ? Math.min(vmax * .55, 225) : vmax, want = clamp((tx - dog.x) * 8, -top, top);   // she trots home
    const braking = want * dog.vx < 0 && Math.abs(dog.vx) > 60;    // she has to stop before she can turn round
    const rate = (braking ? 2200 : 1200) * dt;
    if (!air) dog.vx += clamp(want - dog.vx, -rate, rate);   // once she is off the ground she is committed: no steering and no turning round until she lands
    dog.x = clamp(dog.x + dog.vx * dt, HALF, w - HALF);
    if (air) ; else if (home) { if (Math.abs(dog.vx) > 60) dog.face = Math.sign(dog.vx); } else if (!braking) dog.face = dir;

    const low = !home && ball.y < 34 && Math.abs(ball.x - dog.x - dog.face * REACH) < 50;   // the ball is on the floor in front of her
    head += clamp((low ? 10 : !home && ball.y - dog.y > 140 ? -2 : 0) - head, -70 * dt, 70 * dt);   // head down to pick it up, up to watch it

    // jumping: a short crouch, then the push
    let m = mouth();
    const up = ball.y - m.y, rise = clamp(up + 8, 30, JUMP), v0 = Math.sqrt(2 * G * rise);
    const tUp = .1 + (v0 - Math.sqrt(v0 * v0 - 2 * G * Math.min(up, rise))) / G;   // how long a jump started now takes to bring her mouth level with the ball, or as high as she can get
    // she cannot steer in the air, so she leaps when the run she is on will carry her mouth to the ball at that moment
    if (!home && !air && !wind && t > jumpAt && Math.abs(ball.x - m.x - dog.vx * tUp) < 40 && up > 24 && up < JUMP * 1.6) { wind = .1; jumpAt = t + .6; }
    if (wind && (wind -= dt) <= 0) { wind = 0; dog.vy = Math.sqrt(2 * G * clamp(ball.y - mouth().y + 8, 30, JUMP)); }
    if (dog.y > 0 || dog.vy > 0) { dog.vy -= G * dt; dog.y = Math.max(0, dog.y + dog.vy * dt); if (!dog.y) { dog.vy = 0; squash = 3.5; } }   // landing presses her down onto her legs

    // how her body rides on her legs
    const speed = Math.abs(dog.vx), k = clamp(speed / 40, 0, 1);
    gait = speed > (gait === 'gallop' ? 225 : 255) ? 'gallop' : speed > (gait === 'walk' ? 100 : 80) ? 'trot' : 'walk';
    const gt = GAITS[gait], TAU = 2 * Math.PI;
    if (!air) phase = braking ? phase : (phase + speed / (K * PX) * dt / (gt.reach / gt.duty)) % 1;
    let feet, wantLift = 0, wantPitch = 0, sh = 0;
    if (dog.y > 0) {   // in the air: tipped up on the way up and down on the way down, hind legs trailing then tucked, front legs tucked then reaching for the ground
      const v = clamp(dog.vy / 500, -1, 1), hind = v > 0 ? mix([1, 7], [-5, 11], v) : mix([1, 7], [2, 11], -v), front = mix([5, 11], [3, 6], (v + 1) / 2);
      feet = [{ l: hind }, { l: [hind[0] + 1, hind[1] - 1] }, { l: front }, { l: [front[0] + 1, front[1] - 1] }];
      wantPitch = clamp(dog.vy / 850, -.55, 1) * .55;
    } else {
      feet = stride(gt, phase, k);
      if (gait === 'trot') wantLift = -.8 * Math.cos(2 * TAU * (phase - .21)) * k;                       // up between each pair of paws
      if (gait === 'gallop') { wantLift = -1.2 * Math.cos(2 * TAU * (phase - .17)); sh = 1.5 * Math.cos(TAU * (phase - .92)); }   // she bunches up then stretches out, and her back stays level
      if (low) wantPitch = -.2 * head / 10;                                                               // a bow to pick the ball up
    }
    squash += ((wind ? 3 : 0) - squash) * ease(dt, wind ? .04 : .09);
    lift += (wantLift - squash - lift) * ease(dt, .03);
    pitch += (wantPitch - pitch) * ease(dt, dog.y > 0 ? .07 : .04);

    m = mouth();
    if (!home && t > graceTo && Math.hypot(ball.x - m.x, ball.y - m.y) < 24 && ball.speed < (ball.by ? clamp(w * .6, 250, 450) : 1100)) {    // got it, unless it is moving too fast to grab
      if (ball.by === 'hand') { try { ballEl.releasePointerCapture(pid); } catch (e) {} ballEl.classList.remove('held'); }
      ball.by = 'dog'; ball.vx = ball.vy = 0;
    }
    if (home && dog.y === 0 && Math.abs(dog.x - HOME) < 2 && speed < 40) return sit();

    const fast = gait === 'gallop' && !air;
    paint({ feet, lift, pitch, head, sh, ear: air ? dog.vy < 0 : fast && Math.cos(TAU * (phase - .8)) > 0, back: clamp((speed - 120) / 250, 0, 1), tail: Math.sin(t * (k ? 9 : 24)) * (k ? .5 : 1), tongue: !home, ball: home });
  }

  function frame(ms) {
    const t = ms / 1000, dt = Math.min(.034, t - last || .016);
    last = t; step(dt, t); place();
    raf = sitting ? 0 : requestAnimationFrame(frame);
  }

  // ---- sitting: breathing, blinking, a slow wag, and being petted ----
  let n = 0, blinkAt = 20, petUntil = 0, timer = 0, seen = true;
  function idle() {
    const pet = performance.now() < petUntil;
    if (!pet) dogEl.classList.remove('pet');
    if (calm && !pet) { paint({ sit: 1, tail: 0, blink: 0, breath: 0 }); return sync(); }
    n++;
    if (n > blinkAt) blinkAt = n + 25 + (Math.random() * 30 | 0);
    paint({ sit: 1, tail: pet ? (n % 2 ? 1 : -1) : [0, 1, 0, -1][(n >> 1) % 4], blink: pet || n === blinkAt, breath: n % 28 < 12 ? 1 : 0 });
  }
  function sync() {   // her sitting animation only runs while she is sitting and on screen
    const want = seen && sitting && (!calm || performance.now() < petUntil);
    if (want && !timer) timer = setInterval(idle, 120);
    if (!want && timer) { clearInterval(timer); timer = 0; }
  }
  function sit() {
    sitting = true; head = lift = pitch = squash = wind = 0; Object.assign(dog, { x: HOME, y: 0, vx: 0, vy: 0, face: 1 });
    dogEl.classList.add('home');
    paint({ sit: 1, tail: 0, blink: 0, breath: 0 }); place(); sync();
  }
  dogEl.addEventListener('click', () => { if (!sitting) return; petUntil = performance.now() + 1400; dogEl.classList.add('pet'); sync(); idle(); });
  new IntersectionObserver((es) => { seen = es[0].isIntersecting; sync(); }).observe(dogEl);

  // ---- taking the ball ----
  ballEl.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    e.preventDefault(); ballEl.setPointerCapture(pid = e.pointerId); ballEl.classList.add('held');
    ptr = { x: e.clientX, y: e.clientY }; trail = [[e.timeStamp, e.clientX, e.clientY]];
    ball.by = 'hand'; ball.vx = ball.vy = ball.speed = 0; graceTo = performance.now() / 1000 + .5;   // a moment before she can take it back
    if (sitting) { sitting = false; dogEl.classList.remove('home', 'pet'); sync(); }
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  });
  ballEl.addEventListener('pointermove', (e) => {
    if (ball.by !== 'hand' || e.pointerId !== pid) return;
    if (!e.buttons) return drop(e);   // the button came up somewhere we could not see
    ptr = { x: e.clientX, y: e.clientY }; trail.push([e.timeStamp, e.clientX, e.clientY]); if (trail.length > 12) trail.shift();
  });
  const drop = (e) => {   // letting go throws it the way the cursor was last moving, unless it had been held still for a while
    if (ball.by !== 'hand' || (e.pointerId !== undefined && e.pointerId !== pid)) return;
    const n = trail.length - 1, z = trail[n], a = trail[Math.min(trail.findIndex((p) => z[0] - p[0] < 100), n - 1)] || z;   // its last tenth of a second of movement, or failing that its last move
    const s = clamp((z[0] - a[0]) / 1000, .008, z[0] - a[0] > 100 ? .034 : .1);   // one move after a pause took about a frame
    const vx = (z[1] - a[1]) / s, vy = (a[2] - z[2]) / s;
    const k = Math.min(1, 2600 / (Math.hypot(vx, vy) || 1)) * clamp(1 - (e.timeStamp - z[0] - 150) / 250, 0, 1);   // a hand stops a moment before its finger lifts, so the throw only fades after 0.15 s of stillness
    ball.vx = vx * k; ball.vy = vy * k; ball.by = null; ballEl.classList.remove('held');
  };
  // every way a hold can end, so the ball is never left hanging: the button comes up (here or anywhere), the hold is taken away, or the window loses focus
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) ballEl.addEventListener(ev, drop);
  for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, drop);

  sit();
})();
