import type { Confidence, Rating } from '../baron-matchups/types';

export interface StackPlan {
  id: string;
  name: string;
  when: string;
  steps: string[];
  confidence: Confidence;
}

/** A type of enemy lane, rated from the guide champion's point of view. */
export interface LaneMatchup {
  id: string;
  name: string;
  examples: string;
  confidence: Confidence;
  rating: Rating;
  /** Which stacking plan (Smolder) or build path (Mundo) to use. */
  plan: string;
  tips: string[];
}

export interface TeamMatchup {
  id: string;
  name: string;
  /** Optional one-line itemization for this comp. */
  build?: string;
  tips: string[];
}

/** One item choice with when to buy it. Names must exist in the current Wild Rift shop. */
export interface ItemChoice {
  name: string;
  slot: 'core' | 'boots' | 'situational';
  /** When to buy it, e.g. "Into heavy AD and crit". */
  when: string;
  why: string;
  confidence: Confidence;
}

/** One camp on a jungle route, drawn on a 200×200 schematic map (your base bottom-left). */
export interface RouteStep {
  camp: string;
  x: number;
  y: number;
  note: string;
}

export interface JungleRoute {
  title: string;
  intro: string;
  confidence: Confidence;
  steps: RouteStep[];
  /** What to do after the last camp. */
  after: string;
  /** The mirrored route, in words. */
  alt: string;
}

export interface Guide {
  id: string;
  name: string;
  /** Data Dragon image id. */
  img: string;
  role: string;
  patch: string;
  reviewed: boolean;
  summary: string;
  /** key: Passive, 1, 2, 3 or Ult (Wild Rift has no Q/W/E/R). icon: Data Dragon path, e.g. spell/AmumuQ.png. */
  kit: { key: string; icon?: string; name: string; text: string }[];
  /** Stacking champions only (e.g. Smolder). */
  tiers?: { stacks: number; name: string; text: string }[];
  stackRules?: string[];
  plans?: StackPlan[];
  /** Heading for `plans`; defaults to "Stack plans". */
  plansTitle?: string;
  /** Heading for `lanes`; defaults to "Lane matchups" (e.g. "Jungle matchups"). */
  lanesTitle?: string;
  /** Labels for good / neutral / bad; default Easy lane / Even lane / Hard lane. */
  ratingLabels?: Record<Rating, string>;
  /** Label for LaneMatchup.plan; defaults to "Stack plan". */
  planLabel?: string;
  /** Intro above the lane matchups. */
  lanesNote: string;
  /** Jungle clear route with a schematic map (junglers only). */
  route?: JungleRoute;
  /** Itemization table: core, boots and situational items. */
  items?: ItemChoice[];
  lanes: LaneMatchup[];
  teams: TeamMatchup[];
  builds: string[];
  remember: string[];
  sources: { label: string; url: string }[];
}
