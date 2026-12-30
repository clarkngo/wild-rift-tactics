import { baronMatchups } from './features/baron-matchups';
import { strategyCards } from './features/strategy-cards';
import { classMatchups } from './features/class-matchups';
import { objectives } from './features/objectives';
import { worlds2026 } from './features/worlds-2026';
import { championGuides } from './features/champion-guides';
import { draftReads } from './features/draft-reads';
import { metaHistory } from './features/meta-history';
import { highlights } from './features/highlights';

/** A top-level part of the site, mounted at `#/<route>/...`. */
export interface Section {
  route: string;
  title: string;
  navLabel: string;
  description: string;
  /** `params` are the hash path segments after the route. */
  render(app: HTMLElement, params: string[]): void;
}

/** Add new sections here; they appear in the header nav and on the home page. */
export const SECTIONS: Section[] = [baronMatchups, classMatchups, objectives, championGuides, draftReads, metaHistory, highlights, strategyCards, worlds2026];
