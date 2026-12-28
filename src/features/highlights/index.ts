import type { Section } from '../../sections';
import { esc } from '../../shared/dom';
import { CHANNEL, CLIPS, KINDS, type Clip, type ClipKind } from './data';

const ROUTE = 'highlights';

/** Comic sound effect shown on each kind of clip. */
const SFX: Record<ClipKind, string> = { moment: 'BAM!', highlight: 'POW!', game: 'GG!' };
const KIND_LABEL: Record<ClipKind, string> = { moment: 'Moment', highlight: 'Highlight', game: 'Full game' };
const MARQUEE = 'PENTAKILL ✦ SMITE STEAL ✦ BACKDOOR ✦ TRIPLE KILL ✦ BASE DEFENSE ✦ COMEBACK ✦ CHALLENGER ✦ ';

const watchUrl = (c: Clip) => `https://www.youtube.com/watch?v=${c.youtube}`;
const thumb = (c: Clip) => `https://i.ytimg.com/vi/${c.youtube}/hqdefault.jpg`;
const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/**
 * The comic display font (Bangers) is only used on the highlights page and the home clip strip,
 * so it's loaded on demand rather than for every page. Impact is the fallback.
 */
export function loadComicFont() {
  if (document.getElementById('comic-font')) return;
  const link = document.createElement('link');
  link.id = 'comic-font';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Bangers&display=swap';
  document.head.append(link);
}

/** A thumbnail button; the YouTube player only loads when tapped, so the page stays light on phones. */
function clipCard(c: Clip) {
  return `
    <article class="hl-clip hlc-${c.kind}" id="${esc(c.youtube)}">
      <span class="hlc-sticker">${KIND_LABEL[c.kind]}</span>
      <button class="hl-play" type="button" data-video="${esc(c.youtube)}" data-title="${esc(c.title)}" aria-label="Play ${esc(c.title)}">
        <img src="${thumb(c)}" alt="" loading="lazy" width="480" height="360" />
        <span class="hl-icon" aria-hidden="true"></span>
        <span class="hlc-sfx" aria-hidden="true">${SFX[c.kind]}</span>
      </button>
      <div class="hl-meta">
        <strong>${esc(c.title)}</strong>
        <small>${esc(c.champion)} · ${fmtDate(c.date)}</small>
        <span class="hl-links">
          <a href="${watchUrl(c)}" rel="noopener" target="_blank">YouTube ↗</a>
          ${c.related ? `<a href="${esc(c.related.href)}">${esc(c.related.label)} →</a>` : ''}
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
  loadComicFont();
  const shown = kind ? CLIPS.filter((c) => c.kind === kind) : CLIPS;
  app.innerHTML = `
    <div class="hl-comic">
      <a class="back" href="#/">← Home</a>
      <section class="hlc-hero">
        <span class="hlc-tag">Clark Ngo · Wild Rift · ${CLIPS.length} clips</span>
        <h1><span>Highlight</span> <span class="hlc-accent">reel!!</span></h1>
        <p class="hlc-bubble">Pentakills, steals, base defenses and full Challenger games. Tap a clip to play it right here.</p>
        <a class="hlc-cta" href="${CHANNEL.url}" rel="noopener" target="_blank">${esc(CHANNEL.name)} on YouTube ↗</a>
        <span class="hlc-boom" aria-hidden="true">BOOM!</span>
      </section>
      <div class="hlc-marquee" aria-hidden="true"><span>${MARQUEE.repeat(2)}</span><span>${MARQUEE.repeat(2)}</span></div>
      <nav class="hlc-filters" aria-label="Kind of clip">
        <a href="#/${ROUTE}" aria-pressed="${!kind}">All <small>${CLIPS.length}</small></a>
        ${KINDS.map((k) => `<a href="#/${ROUTE}/${k.id}" aria-pressed="${kind === k.id}">${esc(k.name)} <small>${CLIPS.filter((c) => c.kind === k.id).length}</small></a>`).join('')}
      </nav>
      ${KINDS.filter((k) => !kind || k.id === kind)
        .map(
          (k) => `
        <h2 class="hlc-title">${esc(k.name)} <span aria-hidden="true">${SFX[k.id]}</span></h2>
        <p class="hlc-note">${esc(k.text)}</p>
        <div class="hl-grid">${shown.filter((c) => c.kind === k.id).map(clipCard).join('')}</div>`,
        )
        .join('')}
      <p class="hlc-note">More on the <a href="${CHANNEL.url}/videos" rel="noopener" target="_blank">channel’s videos page ↗</a></p>
    </div>`;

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
