import type { Section } from '../../sections';
import type { Rating } from '../baron-matchups/types';
import { confLegend, confTag, esc, portrait } from '../../shared/dom';
import { abilityIconUrl } from '../../shared/champions';
import type { Guide, ItemChoice, JungleRoute } from './types';
import { smolder } from './smolder';
import { drmundo } from './drmundo';
import { nami } from './nami';
import { soraka } from './soraka';
import { morgana } from './morgana';
import { amumu } from './amumu';

const ROUTE = 'guides';
const GUIDES: Guide[] = [smolder, drmundo, nami, soraka, morgana, amumu];

/** Whether a champion has a guide; lets other sections link to it. */
export const hasGuide = (id: string) => GUIDES.some((g) => g.id === id);
export const guideUrl = (id: string) => `#/${ROUTE}/${id}`;

const RATING_LABEL: Record<Rating, string> = { good: 'Easy lane', neutral: 'Even lane', bad: 'Hard lane' };

const champ = (g: Guide, size: number) => portrait({ id: g.id, name: g.name, img: g.img }, size);
const list = (items: string[], tag: 'ul' | 'ol' = 'ul') => `<${tag}>${items.map((s) => `<li>${esc(s)}</li>`).join('')}</${tag}>`;
const conf = confTag;

function renderIndex(app: HTMLElement) {
  app.innerHTML = `
    <a class="back" href="#/">← Home</a>
    <section class="hero">
      <h1>Champion guides</h1>
      <p>How to play one champion through every kind of lane and team: what to do, and in what order.</p>
    </section>
    <div class="chips">${GUIDES.map((g) => `<a class="chip" href="#/${ROUTE}/${g.id}">${champ(g, 28)}${esc(g.name)} <small>${esc(g.role)}</small></a>`).join('')}</div>`;
}

const SLOT_LABEL: Record<ItemChoice['slot'], string> = { core: 'Core', boots: 'Boots', situational: 'Situational' };

function itemTable(items: ItemChoice[]) {
  return (['core', 'boots', 'situational'] as const)
    .map((slot) => {
      const rows = items.filter((i) => i.slot === slot);
      if (!rows.length) return '';
      return `
      <h3 class="cg-slot">${SLOT_LABEL[slot]}</h3>
      <ul class="cg-items">${rows
        .map(
          (i) => `
        <li><span class="cg-item-head"><strong>${esc(i.name)}</strong>${conf(i.confidence)}</span>
          <span class="cg-when">${esc(i.when)}</span>${esc(i.why)}</li>`,
        )
        .join('')}</ul>`;
    })
    .join('');
}

function tierLadder(tiers: NonNullable<Guide['tiers']>) {
  const max = tiers[tiers.length - 1].stacks;
  return `
    <ol class="cg-tiers">${tiers
      .map(
        (t) => `
      <li style="--fill:${Math.round((t.stacks / max) * 100)}%">
        <span class="cg-stacks">${t.stacks}</span>
        <span><strong>${esc(t.name)}</strong><span class="cg-bar" aria-hidden="true"></span>${esc(t.text)}</span>
      </li>`,
      )
      .join('')}</ol>`;
}

/** Schematic Summoner's Rift: your base bottom-left, as Wild Rift always shows it. */
function routeMap(r: JungleRoute) {
  const pts = r.steps;
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
  return `
    <figure class="cg-route">
      <svg viewBox="0 0 200 200" role="img" aria-label="Map of the route: ${esc(pts.map((p) => p.camp).join(', then '))}">
        <rect x="1" y="1" width="198" height="198" rx="10" class="rt-ground" />
        <path d="M0 4 C30 26 50 38 66 47 C92 70 110 104 130 123 C150 142 175 170 200 196" class="rt-river" />
        <path d="M22 178 L22 22 L178 22" class="rt-lane" />
        <path d="M22 178 L178 178 L178 22" class="rt-lane" />
        <path d="M22 178 L178 22" class="rt-lane" />
        <circle cx="16" cy="184" r="13" class="rt-base" />
        <circle cx="184" cy="16" r="13" class="rt-base rt-enemy" />
        <text x="8" y="112" class="rt-label" transform="rotate(-90 8 112)">BARON LANE</text>
        <text x="100" y="196" class="rt-label" text-anchor="middle">DRAGON LANE</text>
        <text x="30" y="196" class="rt-label">YOU</text>
        <text x="146" y="9" class="rt-label">ENEMY</text>
        <circle cx="66" cy="47" r="9" class="rt-pit" /><text x="66" y="34" class="rt-label" text-anchor="middle">BARON</text>
        <circle cx="130" cy="123" r="9" class="rt-pit" /><text x="146" y="118" class="rt-label">DRAGON</text>
        <g class="rt-scuttle"><ellipse cx="88" cy="70" rx="14" ry="5" transform="rotate(48 88 70)" /><circle cx="88" cy="70" r="3.5" /></g>
        <g class="rt-scuttle"><ellipse cx="150" cy="143" rx="14" ry="5" transform="rotate(46 150 143)" /><circle cx="150" cy="143" r="3.5" /></g>
        <text x="96" y="64" class="rt-label">SCUTTLE</text>
        <text x="160" y="164" class="rt-label">SCUTTLE</text>
        <path d="${path}" class="rt-path" marker-end="url(#rt-arrow)" />
        <defs><marker id="rt-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="rt-arrowhead" /></marker></defs>
        ${pts
          .map(
            (p, i) => `<g class="rt-camp"><circle cx="${p.x}" cy="${p.y}" r="8" /><text x="${p.x}" y="${p.y + 3.5}" text-anchor="middle">${i + 1}</text></g>`,
          )
          .join('')}
      </svg>
      <figcaption>Camp positions traced from the in-game Rift Guide map. Wild Rift always shows your base at the bottom-left, so this works on both teams.</figcaption>
    </figure>`;
}

type Part = { id: string; label: string; html: string };

function guideParts(g: Guide): Part[] {
  const parts: (Part | false | undefined)[] = [
    {
      id: 'kit',
      label: 'Kit',
      html: `
    <section class="threats">
      <h2 class="cg-part-title" id="kit">Kit at a glance</h2>
      <dl class="cg-kit">${g.kit
        .map(
          (k) => `<div class="cg-ability">
            <dt>${k.icon ? `<img class="cg-icon" src="${abilityIconUrl(k.icon)}" alt="" width="40" height="40" loading="lazy" />` : ''}<span class="cg-key">${esc(k.key)}</span> ${esc(k.name)}</dt>
            <dd>${esc(k.text)}</dd></div>`,
        )
        .join('')}</dl>
      <p class="loop-note">Wild Rift has no Q/W/E/R: abilities are 1, 2, 3 and Ult. Icons are from Riot’s PC art and may look slightly different in game.</p>
    </section>`,
    },
    g.tiers && {
      id: 'stacks',
      label: 'Stacking',
      html: `<h2 class="section-title" id="stacks">How stacking works</h2>
    ${tierLadder(g.tiers)}
    <section class="threats">${list(g.stackRules ?? [])}</section>`,
    },
    g.plans && {
      id: 'plans',
      label: g.plansTitle ?? 'Stack plans',
      html: `<h2 class="section-title" id="plans">${esc(g.plansTitle ?? 'Stack plans')}</h2>
    ${g.plans
      .map(
        (p) => `
      <details class="matchup cg-plan" id="plan-${p.id}" name="${g.id}-plans">
        <summary><span class="matchup-name">${esc(p.name)}</span>${conf(p.confidence)}</summary>
        <div class="matchup-body">
          <p class="why">${esc(p.when)}</p>
          ${list(p.steps, 'ol')}
        </div>
      </details>`,
      )
      .join('')}`,
    },
    g.route && {
      id: 'route',
      label: 'Route',
      html: `<h2 class="section-title" id="route">${esc(g.route.title)} ${conf(g.route.confidence)}</h2>
    <p class="loop-note">${esc(g.route.intro)}</p>
    ${routeMap(g.route)}
    <section class="threats">
      <ol class="cg-route-steps">${g.route.steps.map((s) => `<li><strong>${esc(s.camp)}</strong> ${esc(s.note)}</li>`).join('')}</ol>
      <p class="remember"><strong>Then:</strong> ${esc(g.route.after)}</p>
      <p class="remember"><strong>Other side:</strong> ${esc(g.route.alt)}</p>
    </section>`,
    },
    g.items && {
      id: 'items',
      label: 'Items',
      html: `<h2 class="section-title" id="items">Items: what to buy and when</h2>
    <section class="threats cg-itemize">${itemTable(g.items)}</section>`,
    },
    {
      id: 'lanes',
      label: g.lanesTitle ?? 'Lane matchups',
      html: `<h2 class="section-title" id="lanes">${esc(g.lanesTitle ?? 'Lane matchups')}</h2>
    <p class="loop-note">${esc(g.lanesNote)}</p>
    ${g.lanes
      .map(
        (l) => `
      <details class="matchup matchup-${l.rating}" id="lane-${l.id}" name="${g.id}-lanes">
        <summary>
          <span class="cg-lane"><span class="matchup-name">${esc(l.name)}</span><small>${esc(l.examples)}</small>
            <span class="cg-meta"><span class="cg-rating">${esc((g.ratingLabels ?? RATING_LABEL)[l.rating])}</span>${conf(l.confidence)}</span></span>
        </summary>
        <div class="matchup-body">
          <p class="remember"><strong>${esc(g.planLabel ?? 'Stack plan')}:</strong> ${esc(l.plan)}</p>
          <h4>How to play it</h4>
          ${list(l.tips, 'ol')}
        </div>
      </details>`,
      )
      .join('')}`,
    },
    {
      id: 'teams',
      label: 'Team matchups',
      html: `<h2 class="section-title" id="teams">Team matchups</h2>
    ${g.teams
      .map(
        (t) => `
      <details class="matchup cg-plan" id="team-${t.id}" name="${g.id}-teams">
        <summary><span class="matchup-name">${esc(t.name)}</span></summary>
        <div class="matchup-body">${t.build ? `<p class="remember"><strong>Build:</strong> ${esc(t.build)}</p>` : ''}${list(t.tips, 'ol')}</div>
      </details>`,
      )
      .join('')}`,
    },
    {
      id: 'build',
      label: 'Build',
      html: `<section class="threats">
      <h2 class="cg-part-title" id="build">Build</h2>
      ${list(g.builds)}
    </section>
    <section class="threats">
      <h2>Remember</h2>
      ${list(g.remember)}
    </section>
    <p class="loop-note">${g.reviewed ? '' : 'Draft: not yet checked by a high-elo player. '}Numbers change between patches; check the in-game ability text. Sources:
      ${g.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>`).join(' · ')}.</p>`,
    },
  ];
  return parts.filter((p): p is Part => !!p);
}

let stopTocTracking: (() => void) | undefined;

/** Keep the sticky table of contents in sync with the section on screen. */
function trackToc(app: HTMLElement) {
  stopTocTracking?.();
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  const toc = app.querySelector<HTMLElement>('.cg-toc');
  if (!toc) return;
  const links = [...toc.querySelectorAll<HTMLAnchorElement>('a')];
  const parts = [...app.querySelectorAll<HTMLElement>('.cg-part')];
  let frame = 0;
  const update = () => {
    frame = 0;
    if (!toc.isConnected) return stopTocTracking?.();
    const line = toc.getBoundingClientRect().bottom + 12;
    let current = parts[0];
    for (const p of parts) if (p.getBoundingClientRect().top <= line) current = p;
    links.forEach((a) => {
      const on = a.dataset.part === current?.dataset.part;
      if (on && !a.hasAttribute('aria-current')) {
        a.setAttribute('aria-current', 'true');
        toc.scrollTo({ left: a.offsetLeft - toc.clientWidth / 2 + a.offsetWidth / 2 });
      } else if (!on) a.removeAttribute('aria-current');
    });
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  addEventListener('scroll', onScroll, { passive: true });
  stopTocTracking = () => {
    removeEventListener('scroll', onScroll);
    if (frame) cancelAnimationFrame(frame);
    stopTocTracking = undefined;
  };
  update();
}

function renderGuide(app: HTMLElement, g: Guide) {
  const parts = guideParts(g);
  const href = (id: string) => `#/${ROUTE}/${g.id}/${id}`;
  const pager = (i: number) => {
    const prev = parts[i - 1];
    const next = parts[i + 1];
    if (!prev && !next) return '';
    return `<nav class="cg-pager" aria-label="Next and previous section">
      ${prev ? `<a class="cg-prev" href="${href(prev.id)}">← ${esc(prev.label)}</a>` : '<span></span>'}
      ${next ? `<a class="cg-next" href="${href(next.id)}">Next: ${esc(next.label)} →</a>` : ''}
    </nav>`;
  };
  app.innerHTML = `
    <a class="back" href="#/${ROUTE}">← All guides</a>
    <section class="enemy">
      ${champ(g, 72)}
      <div>
        <p class="eyebrow">${esc(g.role)} · patch ${esc(g.patch)}</p>
        <h1>${esc(g.name)}</h1>
        <p>${esc(g.summary)}</p>
      </div>
    </section>
    <nav class="cg-toc" aria-label="Sections of this guide">${parts
      .map((p) => `<a class="filter" data-part="${p.id}" href="${href(p.id)}">${esc(p.label)}</a>`)
      .join('')}</nav>
    ${confLegend()}
    ${parts.map((p, i) => `<div class="cg-part" data-part="${p.id}">${p.html}${pager(i)}</div>`).join('')}`;
  trackToc(app);
}

export const championGuides: Section = {
  route: ROUTE,
  title: 'Champion Guides',
  navLabel: 'Guides',
  description: 'Smolder, Dr. Mundo, Nami, Soraka, Morgana and a beginner Amumu jungle guide: what to build, how to play each matchup, and how to play into different team comps.',
  render(app, [id, part]) {
    const g = GUIDES.find((x) => x.id === id);
    stopTocTracking?.();
    if (!id) return renderIndex(app);
    if (!g) {
      app.innerHTML = `<p class="empty">No guide for that champion yet. <a href="#/${ROUTE}">All guides</a></p>`;
      return;
    }
    renderGuide(app, g);
    if (part) {
      const el = app.querySelector<HTMLElement>(`#${CSS.escape(part)}`);
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    }
  },
};
