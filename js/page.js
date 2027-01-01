// The front page: your name and links, the projects, the commits list and the footer.
// Looks are in css/site.css. Words come from content/.
(() => {
  const { $, esc, isVideo, small, still, on, link } = SITE.util, me = SITE.me, ps = SITE.projects;

  // --- top and bottom: who this is, and how to reach them
  $('name').textContent = me.name;
  $('line').textContent = me.line || '';
  const reach = me.links.map((l) => link(/^mailto:/.test(l.href) ? { ...l, label: l.href.slice(7) } : l)).join('');
  $('reach').innerHTML = $('reach2').innerHTML = reach;
  $('foot').textContent = `© ${new Date().getFullYear()} ${me.name}. Built with Claude Code.`;

  // --- a project's tile: its first picture (or first three phone screens) on its own colour.
  // The pictures are the small copies; a project's `clip` plays where the tile's video is, or in place of the first picture if it has none.
  // `first` marks the tiles at the top of the page: their pictures are fetched straight away, the rest only when scrolled near.
  const tile = (p, first) => {
    const load = first ? 'fetchpriority="high"' : 'loading="lazy"';
    const shown = p.media.shots.slice(0, p.tall ? 3 : 1), at = Math.max(0, shown.findIndex((s) => isVideo(s[0])));
    const pics = shown.map((s, i) => {
      const film = i === at && (p.clip || (isVideo(s[0]) && s[0]));
      return film
        ? `<video muted loop playsinline preload="none" poster="${small(still(s))}" src="${film}"></video>`
        : `<img src="${small(still(s))}" alt="${esc(s[1])}" decoding="async" ${load}>`;
    });
    return `<a class="tile${p.tall ? ' tall' : ''}" href="#${p.id}" tabindex="-1" aria-hidden="true"><span>${pics.join('')}</span></a>`;
  };
  const meta = (p) => `${esc(p.kind)} <span>${p.year}</span> <span>${esc(p.status)}</span>`;

  // --- the projects. The first one that passes the filter is shown big; the rest go in the grid.
  const groups = [['All', () => true], ['Games', (p) => p.game], ['Apps', (p) => !p.game]];
  function draw(which) {
    $('filters').innerHTML = groups.map(([name, f]) => `<button aria-pressed="${name === which}">${name}<span>${ps.filter(f).length}</span></button>`).join('');
    const [first, ...rest] = ps.filter(groups.find((g) => g[0] === which)[1]);
    $('lead').innerHTML = !first ? '' : `
      <article class="proj lead" data-id="${first.id}" style="--accent:${first.accent};--on:${on(first.accent)}">
        ${tile(first, true)}
        <div>
          <p class="meta">${meta(first)}</p>
          <h3><a href="#${first.id}">${esc(first.name)}</a></h3>
          <p class="tag">${esc(first.tagline)}</p>
          <p class="body">${esc(first.body)}</p>
          <p class="d-links">${first.links.map((l, n) => link(l, n ? 'btn ghost' : 'btn')).join('')}<a class="btn ghost" href="#${first.id}">Details</a></p>
        </div>
      </article>`;
    $('grid').innerHTML = rest.map((p, n) => `
      <article class="proj" data-id="${p.id}" style="--accent:${p.accent}">
        ${tile(p, n < 2)}
        <h3><a href="#${p.id}">${esc(p.name)}</a></h3>
        <p class="tag">${esc(p.tagline)}</p>
        <p class="meta">${meta(p)}</p>
        ${p.links.length ? `<p class="links">${p.links.map((l) => link(l)).join('')}</p>` : ''}
      </article>`).join('');
    SITE.motion();
  }
  $('filters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) draw(b.firstChild.textContent); });
  draw('All');

  // --- commits: one bar per project, longest first. A project with  commits: 0  is left out.
  const counted = ps.filter((p) => p.log.commits > 0).sort((a, b) => b.log.commits - a.log.commits);
  const most = counted.length ? counted[0].log.commits : 1;
  $('nums').innerHTML = counted.map((p) => `<li style="--accent:${p.accent}"><a href="#${p.id}">${esc(p.name)}</a><span><i style="width:${(p.log.commits / most) * 100}%"></i></span><b>${p.log.commits}</b></li>`).join('');

  SITE.detail.start();
})();
