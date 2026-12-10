import type { Section } from '../../sections';
import { esc, portrait } from '../../shared/dom';
import type { Draft, DraftData, Edge, Pattern, Pick, Role } from './types';
import data from './drafts.json';

const ROUTE = 'drafts';
const { questions: QUESTIONS, groups: GROUPS, patterns: PATTERNS } = data as DraftData;
/** Newest first. */
const DRAFTS = [...(data as DraftData).drafts].sort((a, b) => b.added.localeCompare(a.added));
const SUBMIT_URL = 'https://github.com/clarkngo/wild-rift-tactics/issues/new?template=draft-read.yml';

const ROLE_LABEL: Record<Role, string> = { baron: 'Baron', jungle: 'Jungle', mid: 'Mid', dragon: 'Dragon', support: 'Support' };
const EDGE_LABEL: Record<Edge, string> = { us: 'Us', them: 'Them', even: 'Even' };

const pic = (p: Pick, size: number) => portrait({ id: p.name.toLowerCase(), name: p.name, img: p.img }, size);
const edge = (e: Edge) => `<span class="dr-edge dr-edge-${e}">${EDGE_LABEL[e]}</span>`;
const conf = (c: string) => `<span class="tag tag-${c}" title="Confidence in this read">${c}</span>`;
const list = (items: string[], tag: 'ul' | 'ol' = 'ul') => `<${tag}>${items.map((s) => `<li>${esc(s)}</li>`).join('')}</${tag}>`;
const draftsWith = (id: string) => DRAFTS.filter((d) => d.patterns.some((p) => p.id === id));
const patternChip = (p: Pattern) =>
  `<a class="chip" href="#/${ROUTE}/pattern/${p.id}">${esc(p.name)} <small>${draftsWith(p.id).length}</small></a>`;

function draftCard(d: Draft) {
  return `
    <a class="dr-card" href="#/${ROUTE}/${d.id}">
      <span class="dr-mini">${d.us.map((p) => pic(p, 32)).join('')}</span>
      <span class="dr-mini-vs">vs</span>
      <span class="dr-mini">${d.them.map((p) => pic(p, 32)).join('')}</span>
      <strong>${esc(d.title)}</strong>
      <small>${esc(d.added)} · ${d.patterns.length} patterns</small>
    </a>`;
}

function submitBox() {
  return `
    <section class="threats" id="add">
      <h2>Add a draft</h2>
      <p>Post the loading screen (both teams) and your read of it. New drafts get the same five questions, and anything that matches an existing pattern is filed under it.</p>
      <p><a class="filter" href="${SUBMIT_URL}" rel="noopener">Submit a draft on GitHub</a></p>
    </section>`;
}

function renderIndex(app: HTMLElement) {
  app.innerHTML = `
    <a class="back" href="#/">← Home</a>
    <section class="hero">
      <h1>5v5 draft reads</h1>
      <p>Real loading screens, read the same way every time. Patterns that keep coming up are grouped together, so you can spot them in your own champ select.</p>
    </section>

    <section class="threats">
      <h2>Five questions for every draft</h2>
      <ol class="dr-questions">${QUESTIONS.map((q) => `<li><strong>${esc(q.name)}:</strong> ${esc(q.ask)}</li>`).join('')}</ol>
    </section>

    <h2 class="section-title" id="patterns">Patterns</h2>
    <p class="loop-note">The number is how many drafts show it.</p>
    ${GROUPS.map((g) => {
      const ps = PATTERNS.filter((p) => p.group === g).sort((a, b) => draftsWith(b.id).length - draftsWith(a.id).length);
      return ps.length ? `<h3 class="dr-group">${esc(g)}</h3><div class="chips">${ps.map(patternChip).join('')}</div>` : '';
    }).join('')}

    <h2 class="section-title" id="drafts">Drafts</h2>
    <div class="dr-cards">${DRAFTS.map(draftCard).join('')}</div>
    ${submitBox()}`;
}

function teamRow(label: string, picks: Pick[], you?: Role) {
  return `
    <div class="dr-team">
      <h3>${esc(label)}</h3>
      <ol class="dr-picks">${picks
        .map(
          (p) => `
        <li${p.role === you ? ' class="dr-you"' : ''}>
          ${pic(p, 48)}
          <strong>${esc(p.name)}</strong>
          <small>${p.role === you ? 'You · ' : ''}${ROLE_LABEL[p.role]}</small>
        </li>`,
        )
        .join('')}</ol>
    </div>`;
}

function renderDraft(app: HTMLElement, d: Draft) {
  const byRole = (side: 'us' | 'them', role?: Role) => (role ? d[side].find((p) => p.role === role) : undefined);
  app.innerHTML = `
    <a class="back" href="#/${ROUTE}">← All drafts</a>
    <section class="hero">
      <p class="eyebrow">Draft read · ${esc(d.added)} · patch ${esc(d.patch)}</p>
      <h1>${esc(d.title)}</h1>
      <p>${esc(d.summary)}</p>
    </section>

    <section class="dr-board">
      ${teamRow('Your team', d.us, d.you)}
      ${teamRow('Enemy team', d.them)}
    </section>

    <h2 class="section-title" id="reads">The five questions ${conf(d.confidence)}</h2>
    <dl class="dr-reads">${QUESTIONS.map(
      (q) => `<div><dt>${esc(q.name)} ${edge(d.reads[q.id].edge)}</dt><dd>${esc(d.reads[q.id].note)}</dd></div>`,
    ).join('')}</dl>

    <h2 class="section-title" id="lanes">Lane by lane</h2>
    <dl class="dr-reads">${d.lanes
      .map((l) => {
        const a = byRole('us', l.role)!;
        const b = byRole('them', l.role)!;
        return `<div><dt>${ROLE_LABEL[l.role]}: ${esc(a.name)} vs ${esc(b.name)} ${edge(l.edge)}</dt><dd>${esc(l.note)}</dd></div>`;
      })
      .join('')}</dl>

    <h2 class="section-title" id="callouts">Callouts</h2>
    <ul class="dr-callouts">${d.callouts
      .map((c) => {
        const p = byRole(c.side, c.role);
        return `<li class="dr-side-${c.side}">${p ? pic(p, 36) : ''}<div><strong>${esc(c.label)}</strong>
          <small>${c.side === 'us' ? 'Your team' : 'Enemy'}${p ? ` · ${esc(p.name)}` : ''}</small><p>${esc(c.text)}</p></div></li>`;
      })
      .join('')}</ul>

    <section class="threats" id="plan">
      <h2>Game plan</h2>
      ${list(d.plan, 'ol')}
    </section>

    <h2 class="section-title" id="patterns">Patterns in this draft</h2>
    <dl class="dr-reads">${d.patterns
      .map((x) => {
        const p = PATTERNS.find((q) => q.id === x.id)!;
        const others = draftsWith(p.id).length - 1;
        return `<div><dt><a href="#/${ROUTE}/pattern/${p.id}">${esc(p.name)}</a> <small>${others ? `also in ${others} other draft${others > 1 ? 's' : ''}` : 'first time seen'}</small></dt><dd>${esc(x.note)}</dd></div>`;
      })
      .join('')}</dl>

    <p class="loop-note">${d.reviewed ? '' : 'Draft read: not yet checked by a high-elo player. '}${
      d.source ? `Source: ${d.source.url ? `<a href="${esc(d.source.url)}" rel="noopener">${esc(d.source.label)}</a>` : esc(d.source.label)}.` : ''
    }</p>`;
}

function renderPattern(app: HTMLElement, p: Pattern) {
  const ds = draftsWith(p.id);
  app.innerHTML = `
    <a class="back" href="#/${ROUTE}">← All drafts</a>
    <section class="hero">
      <p class="eyebrow">Pattern · ${esc(p.group)}</p>
      <h1>${esc(p.name)}</h1>
      <p>${esc(p.spot)}</p>
    </section>
    <section class="threats">
      <h2>What to do</h2>
      ${list(p.plan, 'ol')}
    </section>
    <h2 class="section-title">Seen in ${ds.length} draft${ds.length === 1 ? '' : 's'}</h2>
    ${ds
      .map(
        (d) => `${draftCard(d)}<p class="dr-note">${esc(d.patterns.find((x) => x.id === p.id)!.note)}</p>`,
      )
      .join('')}`;
}

export const draftReads: Section = {
  route: ROUTE,
  title: '5v5 Draft Reads',
  navLabel: 'Drafts',
  description: 'Real 5v5 loading screens read on five questions (fights, wave clear, siege, priority, stronger side), with repeating patterns grouped together.',
  render(app, [id, sub]) {
    if (!id) return renderIndex(app);
    if (id === 'pattern') {
      const p = PATTERNS.find((x) => x.id === sub);
      if (p) return renderPattern(app, p);
    } else {
      const d = DRAFTS.find((x) => x.id === id);
      if (d) {
        renderDraft(app, d);
        if (sub) {
          const el = app.querySelector<HTMLElement>(`#${CSS.escape(sub)}`);
          if (el) requestAnimationFrame(() => el.scrollIntoView());
        }
        return;
      }
    }
    app.innerHTML = `<p class="empty">Nothing here yet. <a href="#/${ROUTE}">All drafts</a></p>`;
  },
};
