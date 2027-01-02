// The front page: your name and links, the projects and the footer.
// Looks are in css/site.css. Words come from content/.
(() => {
  const { $, esc, isVideo, small, still, on, link } = SITE.util, me = SITE.me, ps = SITE.projects;

  // --- top and bottom: who this is, and how to reach them
  $('name').textContent = me.name;
  $('line').textContent = me.line || '';
  $('line').hidden = !me.line;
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
  $('filters').innerHTML = groups.map(([name, f]) => `<button>${name} <span>${ps.filter(f).length}</span></button>`).join('');
  const buttons = [...$('filters').children];
  function draw(which) {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === which));
    const [first, ...rest] = ps.filter(groups[which][1]);
    // the big project's solid button is its link to play or try it. If all it links to is its source code, that is Details instead
    const open = first && first.links.length && first.links[0].label !== 'Source';
    const links = first && first.links.map((l, n) => link(l, open && !n ? 'btn' : 'btn ghost')).join('');
    const details = first && `<a class="btn${open ? ' ghost' : ''}" href="#${first.id}">Details</a>`;
    $('lead').innerHTML = !first ? '' : `
      <article class="proj lead" data-id="${first.id}" style="--accent:${first.accent};--on:${on(first.accent)}">
        ${tile(first, true)}
        <div>
          <p class="meta">${meta(first)}</p>
          <h3><a href="#${first.id}">${esc(first.name)}</a></h3>
          <p class="tag">${esc(first.tagline)}</p>
          <p class="body">${esc(first.body)}</p>
          <p class="d-links">${open ? links + details : details + links}</p>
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
  $('filters').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) draw(buttons.indexOf(b)); });
  draw(0);

  SITE.detail.start();
})();
