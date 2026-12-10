import type { Confidence } from '../baron-matchups/types';

export type Role = 'baron' | 'jungle' | 'mid' | 'dragon' | 'support';
/** Which team comes out ahead: `us` is the team of the player who uploaded the draft. */
export type Edge = 'us' | 'them' | 'even';
export type Question = 'fight' | 'waveclear' | 'siege' | 'priority' | 'laning';

export interface Pick {
  role: Role;
  name: string;
  /** Data Dragon image id; champions newer than the pinned version fall back to initials. */
  img: string;
}

export interface Callout {
  side: 'us' | 'them';
  /** Leave out for a team-wide callout. */
  role?: Role;
  /** Short label, like the captions in the source video: "Farm and scale". */
  label: string;
  text: string;
}

export interface Draft {
  id: string;
  title: string;
  /** Date added, YYYY-MM-DD. */
  added: string;
  patch: string;
  reviewed: boolean;
  confidence: Confidence;
  /** The uploader's role, highlighted in the team rows. */
  you: Role;
  summary: string;
  us: Pick[];
  them: Pick[];
  /** The five questions every draft read answers. */
  reads: Record<Question, { edge: Edge; note: string }>;
  lanes: { role: Role; edge: Edge; note: string }[];
  callouts: Callout[];
  plan: string[];
  /** Pattern ids, each with how it shows up in this draft. */
  patterns: { id: string; note: string }[];
  source?: { label: string; url?: string };
}

/** Something that keeps coming up across drafts. Drafts are grouped under these. */
export interface Pattern {
  id: string;
  name: string;
  group: string;
  /** How to spot it in champ select. */
  spot: string;
  /** What to do about it. */
  plan: string[];
}

export interface DraftData {
  questions: { id: Question; name: string; ask: string }[];
  groups: string[];
  patterns: Pattern[];
  drafts: Draft[];
}
