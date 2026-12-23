import type { Section } from '../../sections';
import { esc } from '../../shared/dom';
import { CHANNEL, CLIPS, KINDS, type Clip, type ClipKind } from './data';

const ROUTE = 'highlights';

const watchUrl = (c: Clip) => `https://www.youtube.com/watch?v=${c.youtube}`;
const thumb = (c: Clip) => `https://i.ytimg.com/vi/${c.youtube}/hqdefault.jpg`;
const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/** A thumbnail button; the YouTube player only loads when tapped, so the page stays light on phones. */
function clipCard(c: Clip) {
  return `
    <article class="hl-clip" id="${esc(c.youtube)}">
      <button class="hl-play" type="button" data-video="${esc(c.youtube)}" data-title="${esc(c.title)}" aria-label="Play ${esc(c.title)}">
        <img src="${thumb(c)}" alt="" loading="lazy" width="480" height="360" />
        <span class="hl-icon" aria-hidden="true"></span>
      </button>
      <div class="hl-meta">
        <strong>${esc(c.title)}</strong>
        <small>${esc(c.champion)} · ${fmtDate(c.date)}</small>
        <span class="hl-links">
          <a href="${watchUrl(c)}" rel="noopener" target="_blank">Watch on YouTube</a>
          ${c.related ? `<a href="${esc(c.related.href)}">${esc(c.related.label)}</a>` : ''}
        </span>
      </div>
    </article>`;
}

function play(btn: HTMLButtonElement) {
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.video}?autoplay=1&rel=0&playsinline=1`;
  iframe.title = btn.dataset.title ?? 'YouTube video';
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  iframe.className = 'hl-frame';
  btn.replaceWith(iframe);
}

function render(app: HTMLElement, kind: ClipKind | undefined, focus?: string) {
  const shown = kind ? CLIPS.filter((c) => c.kind === kind) : CLIPS;
  app.innerHTML = `
    <a class="back" href="#/">← Home</a>
    <section class="hero">
      <h1>Highlights</h1>
      <p>Plays and full games from <a href="${CHANNEL.url}" rel="noopener" target="_blank">${esc(CHANNEL.name)} on YouTube</a>. Tap a clip to play it here.</p>
    </section>
    <nav class="filters" aria-label="Kind of clip">
      <a class="filter" href="#/${ROUTE}" aria-pressed="${!kind}">All <small>${CLIPS.length}</small></a>
      ${KINDS.map((k) => `<a class="filter" href="#/${ROUTE}/${k.id}" aria-pressed="${kind === k.id}">${esc(k.name)} <small>${CLIPS.filter((c) => c.kind === k.id).length}</small></a>`).join('')}
    </nav>
    ${KINDS.filter((k) => !kind || k.id === kind)
      .map(
        (k) => `
      <h2 class="section-title">${esc(k.name)}</h2>
      <p class="loop-note">${esc(k.text)}</p>
      <div class="hl-grid">${shown.filter((c) => c.kind === k.id).map(clipCard).join('')}</div>`,
      )
      .join('')}
    <p class="loop-note">More on the <a href="${CHANNEL.url}/videos" rel="noopener" target="_blank">channel’s videos page</a>.</p>`;

  app.querySelectorAll<HTMLButtonElement>('.hl-play').forEach((b) => b.addEventListener('click', () => play(b)));
  if (focus) {
    const el = app.querySelector<HTMLElement>(`#${CSS.escape(focus)}`);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }
}

export const highlights: Section = {
  route: ROUTE,
  title: 'Highlights',
  navLabel: 'Highlights',
  description: 'Pentakills, steals, base defenses and full Challenger games from Clark Ngo’s YouTube channel, playable right on the page.',
  render(app, [first]) {
    const kind = KINDS.find((k) => k.id === first)?.id;
    // `#/highlights/<video-id>` deep-links to one clip.
    render(app, kind, kind ? undefined : first);
  },
};
