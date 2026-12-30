import type { Section } from '../../sections';
import { esc } from '../../shared/dom';
import { CLAIMS, ERAS, LEVERS, NEXT, type Era, type Source } from './data';

const ROUTE = 'meta-history';

const WHY_LABEL: Record<Era['why']['by'], string> = {
  riot: 'Why, according to Riot',
  writer: 'Why, according to a writer',
  none: 'Why',
};
const VERDICT = {
  holds: { label: 'Checks out', tag: 'high' },
  partly: { label: 'Partly true', tag: 'medium' },
  unproven: { label: 'No source found', tag: 'low' },
} as const;

const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const links = (s: Source[]) =>
  `<p class="mh-sources">Sources: ${s.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join(' · ')}</p>`;

const era = (e: Era) => `
  <li class="mh-era">
    <details class="matchup" id="${e.id}">
      <summary>
        <span class="mh-head">
          <span class="mh-when">${esc(e.date)} · ${e.game} ${esc(e.patch)}</span>
          <span class="matchup-name">${esc(e.title)}</span>
        </span>
      </summary>
      <div class="matchup-body">
        <p class="why">${esc(e.problem)}</p>
        <h3>What changed</h3>
        ${list(e.changes)}
        <dl class="phases">
          <div><dt>${WHY_LABEL[e.why.by]}</dt><dd>${esc(e.why.text)}</dd></div>
          <div><dt>What it meant (our read)</dt><dd>${esc(e.effect)}</dd></div>
        </dl>
        ${links(e.sources)}
      </div>
    </details>
  </li>`;

function render(app: HTMLElement) {
  app.innerHTML = `
    <a class="back" href="#/">← Home</a>
    <section class="hero">
      <h1>Why the meta changes</h1>
      <p>How tanks, assassins and items got to where they are, patch by patch, and the reasons Riot gave.</p>
    </section>
    <section class="threats">
      <h2>The short version</h2>
      <p>Balance swings between two complaints: “everyone dies too fast” and “nobody dies”. When damage gets too high, Riot makes everyone tougher. When toughness gets too cheap, damage champions buy it too, and Riot makes it cost more or limits who can use it.</p>
      <p>Wild Rift has done both recently. Patch 6.0 made every champion tougher, and patches 7.1 and 7.2 took cheap defense out of boots.</p>
    </section>
    <h2 class="section-title">Timeline</h2>
    <p class="loop-note">PC entries are here because Wild Rift inherits many of its champions and items from PC.</p>
    <ol class="mh-timeline">${ERAS.map(era).join('')}</ol>
    <h2 class="section-title" id="levers">The tools Riot uses</h2>
    <dl class="phases mh-levers">${LEVERS.map(
      (l) => `<div><dt>${esc(l.name)}</dt><dd>${esc(l.does)} <strong>For you:</strong> ${esc(l.you)}</dd></div>`,
    ).join('')}</dl>
    <h2 class="section-title" id="claims">“Tanks are just juggernauts now”: is it true?</h2>
    <p class="loop-note">A common explanation on r/wildrift, split into its claims and checked.</p>
    ${CLAIMS.map(
      (c) => `<section class="threats mh-claim">
        <h3>${esc(c.claim)}</h3>
        <span class="tag tag-${VERDICT[c.verdict].tag}">${VERDICT[c.verdict].label}</span>
        <p>${esc(c.text)}</p>
        ${links(c.sources)}
      </section>`,
    ).join('')}
    <section class="threats" id="next">
      <h2>What’s next in 2027</h2>
      ${list(NEXT.points)}
      ${links([NEXT.source])}
    </section>
    <p class="loop-note">Covers the major patches up to 7.3, checked December 2026. The smaller letter patches after 7.3 are not included, so check current numbers in game.</p>`;
}

export const metaHistory: Section = {
  route: ROUTE,
  title: 'Why the Meta Changes',
  navLabel: 'Meta',
  description: 'A patch-by-patch history of tanks, assassins and items: what was wrong, what Riot changed and why, and what it means for you.',
  render(app, [id]) {
    render(app);
    const el = id ? app.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
    if (!el) return;
    if (el instanceof HTMLDetailsElement) el.open = true;
    // The router scrolls to the top after render, so scroll on the next frame.
    requestAnimationFrame(() => el.scrollIntoView());
  },
};
