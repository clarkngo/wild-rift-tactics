import { SECTIONS } from '../sections';
import { esc } from '../shared/dom';
import { CLIPS } from '../features/highlights/data';
import { loadComicFont } from '../features/highlights';

/** The newest clips across all kinds, shown as a strip under the hero. */
const latestClips = () =>
  [...CLIPS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3)
    .map(
      (c) => `
      <a class="home-clip" href="#/highlights/${c.youtube}">
        <img src="https://i.ytimg.com/vi/${c.youtube}/mqdefault.jpg" alt="" loading="lazy" width="320" height="180" />
        <span>${esc(c.title)}</span>
      </a>`,
    )
    .join('');

export function renderHome(app: HTMLElement) {
  loadComicFont();
  app.innerHTML = `
    <section class="hero">
      <h1>Wild Rift Tactics</h1>
      <p>Quick, practical guides you can check between games.</p>
    </section>
    <section class="home-clips" aria-labelledby="home-clips-title">
      <h2 id="home-clips-title">Latest clips <a href="#/highlights">All highlights →</a></h2>
      <div class="home-clip-row">${latestClips()}</div>
    </section>
    <div class="cards">
      ${SECTIONS.map(
        (s) => `
        <a class="card" href="#/${s.route}">
          <h2>${esc(s.title)}</h2>
          <p>${esc(s.description)}</p>
        </a>`,
      ).join('')}
    </div>`;
}
