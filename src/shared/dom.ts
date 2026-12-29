import type { Champion } from './types';
import { portraitUrl } from './champions';

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function portrait(c: Champion, size = 56) {
  return `<img class="portrait" src="${portraitUrl(c)}" alt="" width="${size}" height="${size}"
    loading="lazy" data-initials="${esc(c.name.slice(0, 2))}" />`;
}

/** Swap broken portraits for initials so a missing image never breaks the layout. */
export function installPortraitFallback() {
  document.addEventListener(
    'error',
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement) || !img.classList.contains('portrait')) return;
      const span = document.createElement('span');
      span.className = 'portrait portrait-fallback';
      span.textContent = img.dataset.initials ?? '?';
      img.replaceWith(span);
    },
    true,
  );
}

type Confidence = 'high' | 'medium' | 'low';

const CONF_LABEL: Record<Confidence, string> = { high: 'Confident', medium: 'Likely right', low: 'Unverified' };
const CONF_HELP: Record<Confidence, string> = {
  high: 'Matches current Wild Rift kits and items, and is standard high-elo play.',
  medium: 'Standard advice we believe is current, not yet checked by a high-elo player.',
  low: 'May be out of date for Wild Rift or is a judgment call. Check it in game.',
};

/** Confidence tag with a plain-English label instead of high / medium / low. */
export const confTag = (c: Confidence) =>
  `<span class="tag tag-${c}" title="${esc(CONF_HELP[c])}">${CONF_LABEL[c]}</span>`;

/** Collapsible key explaining the confidence tags; show once per page that uses them. */
export const confLegend = () => `
  <details class="conf-legend">
    <summary>What do the tags mean?</summary>
    <dl>${(['high', 'medium', 'low'] as Confidence[])
      .map((c) => `<div><dt>${confTag(c)}</dt><dd>${esc(CONF_HELP[c])}</dd></div>`)
      .join('')}</dl>
  </details>`;
