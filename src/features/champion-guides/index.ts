import type { Section } from '../../sections';
import type { Rating } from '../baron-matchups/types';
import { esc, portrait } from '../../shared/dom';
import type { Guide, ItemChoice } from './types';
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
const conf = (c: string) => `<span class="tag tag-${c}" title="Confidence in this advice">${c}</span>`;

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

function renderGuide(app: HTMLElement, g: Guide) {
  const jumps = [
    g.tiers && ['stacks', 'Stacking'],
    g.plans && ['plans', g.plansTitle ?? 'Stack plans'],
    g.items && ['items', 'Items'],
    ['lanes', g.lanesTitle ?? 'Lane matchups'],
    ['teams', 'Team matchups'],
    ['build', 'Build'],
  ].filter((j): j is string[] => !!j);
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
    <nav class="filters" aria-label="On this page">${jumps.map(([id, l]) => `<a class="filter" href="#/${ROUTE}/${g.id}/${id}">${esc(l)}</a>`).join('')}</nav>

    <section class="threats">
      <h2>Kit at a glance</h2>
      <dl class="cg-kit">${g.kit.map((k) => `<div><dt><span class="cg-key">${esc(k.key)}</span> ${esc(k.name)}</dt><dd>${esc(k.text)}</dd></div>`).join('')}</dl>
    </section>

    ${
      g.tiers
        ? `<h2 class="section-title" id="stacks">How stacking works</h2>
    ${tierLadder(g.tiers)}
    <section class="threats">${list(g.stackRules ?? [])}</section>`
        : ''
    }

    ${g.plans ? `<h2 class="section-title" id="plans">${esc(g.plansTitle ?? 'Stack plans')}</h2>` : ''}
    ${(g.plans ?? [])
      .map(
        (p) => `
      <details class="matchup cg-plan" id="plan-${p.id}">
        <summary><span class="matchup-name">${esc(p.name)}</span>${conf(p.confidence)}</summary>
        <div class="matchup-body">
          <p class="why">${esc(p.when)}</p>
          ${list(p.steps, 'ol')}
        </div>
      </details>`,
      )
      .join('')}

    ${
      g.items
        ? `<h2 class="section-title" id="items">Items: what to buy and when</h2>
    <section class="threats cg-itemize">${itemTable(g.items)}</section>`
        : ''
    }

    <h2 class="section-title" id="lanes">${esc(g.lanesTitle ?? 'Lane matchups')}</h2>
    <p class="loop-note">${esc(g.lanesNote)}</p>
    ${g.lanes
      .map(
        (l) => `
      <details class="matchup matchup-${l.rating}" id="lane-${l.id}">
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
      .join('')}

    <h2 class="section-title" id="teams">Team matchups</h2>
    ${g.teams
      .map(
        (t) => `
      <details class="matchup cg-plan" id="team-${t.id}">
        <summary><span class="matchup-name">${esc(t.name)}</span></summary>
        <div class="matchup-body">${t.build ? `<p class="remember"><strong>Build:</strong> ${esc(t.build)}</p>` : ''}${list(t.tips, 'ol')}</div>
      </details>`,
      )
      .join('')}

    <section class="threats" id="build">
      <h2>Build</h2>
      ${list(g.builds)}
    </section>
    <section class="threats">
      <h2>Remember</h2>
      ${list(g.remember)}
    </section>
    <p class="loop-note">${g.reviewed ? '' : 'Draft: not yet checked by a high-elo player. '}Numbers change between patches; check the in-game ability text. Sources:
      ${g.sources.map((s) => `<a href="${esc(s.url)}" rel="noopener">${esc(s.label)}</a>`).join(' · ')}.</p>`;
}

export const championGuides: Section = {
  route: ROUTE,
  title: 'Champion Guides',
  navLabel: 'Guides',
  description: 'Smolder, Dr. Mundo, Nami, Soraka, Morgana and a beginner Amumu jungle guide: what to build, how to play each matchup, and how to play into different team comps.',
  render(app, [id, part]) {
    const g = GUIDES.find((x) => x.id === id);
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
