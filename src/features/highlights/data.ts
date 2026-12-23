/**
 * Clips from Clark Ngo's YouTube channel (https://www.youtube.com/@clarkngo7138).
 * Titles and dates come from the channel's video list; `youtube` is the video id.
 * Newest first within each kind.
 */
export type ClipKind = 'moment' | 'highlight' | 'game';

export interface Clip {
  youtube: string;
  title: string;
  champion: string;
  date: string;
  kind: ClipKind;
  /** Optional link to a related part of the site. */
  related?: { label: string; href: string };
}

export const CHANNEL = { name: 'Clark Ngo', url: 'https://www.youtube.com/@clarkngo7138' };

export const KINDS: { id: ClipKind; name: string; text: string }[] = [
  { id: 'moment', name: 'Moments', text: 'One play: a steal, a multi-kill, a base defense.' },
  { id: 'highlight', name: 'Highlights', text: 'The best fights from one game.' },
  { id: 'game', name: 'Full games', text: 'Whole games, some with commentary or study notes.' },
];

export const CLIPS: Clip[] = [
  { youtube: 'EEBlYp0_J20', title: 'Master Yi Alpha Strike Smite steal', champion: 'Master Yi', date: '2026-11-25', kind: 'moment', related: { label: 'Objectives', href: '#/objectives' } },
  { youtube: 'fto8UfVoWIg', title: 'Backdoor Teemo', champion: 'Teemo', date: '2026-11-20', kind: 'moment', related: { label: 'Teemo Baron matchups', href: '#/baron-matchups/teemo' } },
  { youtube: 'Eta37SOhDdY', title: 'Double kill with Lux ult', champion: 'Lux', date: '2026-10-31', kind: 'moment' },
  { youtube: 'KYPFpVlA-Ho', title: 'The most insane Nami base defense, with commentary', champion: 'Nami', date: '2026-10-17', kind: 'moment' },
  { youtube: 'h5GloUXsgvk', title: 'Pantheon feint, then push to Baron', champion: 'Pantheon', date: '2026-08-06', kind: 'moment', related: { label: 'Baron objective', href: '#/objectives/baron' } },
  { youtube: '0g_xAPQ4OeI', title: 'Ahri: two triple kills', champion: 'Ahri', date: '2026-06-04', kind: 'moment' },
  { youtube: 'Es2ny2_P9q0', title: 'Amumu triple kill gank response', champion: 'Amumu', date: '2026-03-24', kind: 'moment' },
  { youtube: 'N2HejDpAOes', title: 'Twitch pentakill', champion: 'Twitch', date: '2026-02-09', kind: 'moment', related: { label: 'Farm and scale pattern', href: '#/drafts/pattern/farm-and-scale' } },
  { youtube: 'l5YffE4ERPA', title: 'Master Yi: two pentakills vs Elder buff', champion: 'Master Yi', date: '2025-12-01', kind: 'moment' },

  { youtube: 'zLuuSmAEFMk', title: 'Legendary ranked Nami', champion: 'Nami', date: '2026-10-17', kind: 'highlight' },
  { youtube: '9BHBFLGj31c', title: 'Ezreal 11 kills, 0 deaths in Grandmaster', champion: 'Ezreal', date: '2026-09-19', kind: 'highlight' },
  { youtube: 'qwqETUP_Kng', title: 'Jinx and Lulu combo', champion: 'Jinx', date: '2026-08-23', kind: 'highlight' },
  { youtube: '70kjmlhMmV0', title: 'Brand (Chibbyjuz)', champion: 'Brand', date: '2026-07-03', kind: 'highlight' },
  { youtube: 'X26lU1v2oGQ', title: 'Ahri', champion: 'Ahri', date: '2026-06-04', kind: 'highlight' },
  { youtube: 'zkxz9iIkarY', title: 'Malphite', champion: 'Malphite', date: '2026-04-14', kind: 'highlight', related: { label: 'Malphite Baron matchups', href: '#/baron-matchups/malphite' } },

  { youtube: 'uE37ru3gJmA', title: 'Study: Katarina in Challenger', champion: 'Katarina', date: '2026-12-12', kind: 'game' },
  { youtube: 'hJur2QHW8qA', title: 'Ranked Challenger MVP Lulu', champion: 'Lulu', date: '2026-12-11', kind: 'game' },
  { youtube: 'RZDXy7gX0uw', title: 'Masters Brand with a pentakill (Chibbyjuz)', champion: 'Brand', date: '2026-08-19', kind: 'game' },
  { youtube: '5_2aoVFWUQI', title: 'Vayne top comeback', champion: 'Vayne', date: '2026-05-15', kind: 'game', related: { label: 'Vayne Baron matchups', href: '#/baron-matchups/vayne' } },
  { youtube: 'VXP3sBRC9GQ', title: 'Amumu basic pathing', champion: 'Amumu', date: '2026-04-16', kind: 'game' },
  { youtube: 'H26Fw8R7rbo', title: 'Comeback win against a fed ADC and a hard-CC team, with commentary', champion: 'Team', date: '2026-04-10', kind: 'game' },
];
