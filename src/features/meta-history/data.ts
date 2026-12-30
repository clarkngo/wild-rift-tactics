/**
 * Balance history. Facts come from the linked patch notes, wiki pages and articles.
 * `why.by` records who gave the reason, so Riot's words are never mixed with ours:
 * riot = stated in patch notes or a dev post, writer = an article's view, none = no reason found.
 * `effect` is always this site's own reading.
 */
export interface Source {
  label: string;
  url: string;
}

export interface Era {
  id: string;
  game: 'PC' | 'Wild Rift';
  patch: string;
  date: string;
  title: string;
  problem: string;
  changes: string[];
  why: { by: 'riot' | 'writer' | 'none'; text: string };
  effect: string;
  sources: Source[];
}

const WR = 'https://wildrift.leagueoflegends.com/en-us/news/game-updates/';
const WIKI = 'https://wiki.leagueoflegends.com/en-us/';

/** Oldest first. */
export const ERAS: Era[] = [
  {
    id: 'cinderhulk',
    game: 'PC',
    patch: '5.5–5.16',
    date: '2015',
    title: 'Cinderhulk and the first big tank meta',
    problem: 'One jungle item gave tanks health, more health on top, and a damage aura. Pros complained that games revolved around it.',
    changes: [
      'Patch 5.5 (March) added Cinderhulk: 350 health, 25% bonus health and a burn that grew during a fight.',
      'Patch 5.7 (April) cut it to 300 health and raised its price.',
      'Patch 5.16 (August) recast Darius, Garen, Mordekaiser and Skarner as juggernauts. Mordekaiser and Gangplank became standard bans at Worlds.',
    ],
    why: { by: 'none', text: 'The patch pages we read list the changes without a reason.' },
    effect: 'The lesson that keeps coming back: when an item gives health and damage together, it stops being only a tank item.',
    sources: [
      { label: 'Wiki: PC patch 5.5', url: `${WIKI}V5.5` },
      { label: 'Wiki: PC patch 5.7', url: `${WIKI}V5.7` },
      { label: 'PC Gamer, April 2015', url: 'https://www.pcgamer.com/tankbuster-technologies-in-league-of-legends' },
      { label: 'ESPN: Worlds metas', url: 'https://www.espn.com/esports/story/_/id/29906442/how-meta-evolved-league-legends-world-championship' },
    ],
  },
  {
    id: 'tank-ekko',
    game: 'PC',
    patch: '5.15–6.22',
    date: '2015–2016',
    title: 'Tank Ekko: an assassin in tank items',
    problem: 'Ekko could buy Iceborn Gauntlet, Sunfire Cape and Randuin’s Omen, survive everything, and still be a threat, because his abilities hit hard without any AP.',
    changes: [
      'Patch 5.15 roughly halved the base shield on Parallel Convergence (2) and raised its AP scaling from 80% to 150%.',
      'Patch 6.8 cut the base damage of Phase Dive (3) and doubled its AP scaling, from 20% to 40%.',
      'Patch 6.11 moved Chronobreak (Ult) the same way: less base damage, more AP scaling.',
      'The tank items he used were nerfed in 2016, and the assassin update before the 2017 season removed the slow on his passive.',
    ],
    why: { by: 'writer', text: 'A 2017 Dignitas article describes this as Riot taking apart the tank meta. The pages we read don’t quote Riot’s own reason.' },
    effect: 'This is the standard fix for a damage champion in tank items: lower the free damage and raise the scaling, so they have to buy damage.',
    sources: [
      { label: 'Wiki: Ekko patch history', url: `${WIKI}Ekko/Patch_history` },
      { label: 'Dignitas: The Rise and Fall of Tank Ekko', url: 'https://dignitas.gg/articles/the-rise-and-fall-of-tank-ekko' },
    ],
  },
  {
    id: 'early-anti-heal',
    game: 'Wild Rift',
    patch: '3.2',
    date: 'May 2022',
    title: 'Cheaper anti-heal, less stacked tenacity',
    problem: 'Conqueror was the default fighting rune, anti-heal cost too much to buy early, and tenacity stacked so well that crowd control stopped mattering.',
    changes: [
      'Executioner’s Calling and Oblivion Orb dropped from 1,000 to 800 gold, with lower stats.',
      'Tenacity became multiplicative, so each extra source is worth less.',
      'Eight new runes arrived, including Lethal Tempo.',
      'Fleet Footwork healed less from minions.',
    ],
    why: { by: 'riot', text: 'Riot said anti-heal was too expensive to buy just for the anti-heal, that Conqueror had been dominating, and that it wanted stacked tenacity to be weaker.' },
    effect: 'Buying an 800-gold anti-heal piece early became a normal answer to healing lanes, not a sacrifice.',
    sources: [{ label: 'Riot: patch 3.2 notes', url: `${WR}wild-rift-patch-notes-3-2/` }],
  },
  {
    id: 'pc-durability',
    game: 'PC',
    patch: '12.10',
    date: 'May 2022',
    title: 'The PC durability update',
    problem: 'Damage had crept up everywhere until fights ended before anyone could respond.',
    changes: [
      'Champions gained base health, plus more health, armor and magic resist per level.',
      'Healing was cut so that tougher champions didn’t become unkillable, and Grievous Wounds was lowered to match a game with less healing.',
      'Baron and turrets were strengthened to keep up with tougher champions.',
    ],
    why: { by: 'riot', text: 'Riot said there was too much damage in the game and wanted more chances for counterplay. It chose to raise everyone’s durability because no single champion or item was the cause. It also said it did not want tanks to become unkillable.' },
    effect: 'Wild Rift did its own version of this two and a half years later.',
    sources: [
      { label: 'Riot: Quick Gameplay Thoughts', url: 'https://www.leagueoflegends.com/en-us/news/dev/quick-gameplay-thoughts-5-6/' },
      { label: 'Wiki: PC patch 12.10', url: `${WIKI}V12.10` },
    ],
  },
  {
    id: 'tank-items',
    game: 'Wild Rift',
    patch: '4.0–4.1',
    date: 'January–March 2023',
    title: 'Tanks get a new item shelf',
    problem: 'Tanks had few real choices, and some of their items were poor value for the job they did.',
    changes: [
      'Patch 4.0 added Dawnshroud and reworked Randuin’s Omen and Frozen Heart.',
      'Patch 4.1 added Mantle of the Twelfth Hour, Amaranth’s Twinguard and Searing Crown.',
      'Sunfire Aegis, Force of Nature and Abyssal Mask were reworked, and Thornmail dropped from 3,000 to 2,700 gold.',
    ],
    why: { by: 'riot', text: 'Riot wanted Frozen Heart to reward tanks who stay on the attack, Mantle to give tanks an escape at low health, and Thornmail to be affordable as a targeted anti-heal buy.' },
    effect: 'Tank builds became reads on the enemy team instead of one fixed list.',
    sources: [
      { label: 'Riot: patch 4.0 notes', url: `${WR}wild-rift-patch-notes-4-0/` },
      { label: 'Riot: patch 4.1 notes', url: `${WR}wild-rift-patch-notes-4-1/` },
    ],
  },
  {
    id: 'damage-reduction',
    game: 'Wild Rift',
    patch: '5.0',
    date: 'January 2024',
    title: 'Stacked damage reduction gets reined in',
    problem: 'Damage reduction from items and from abilities stacked too well together.',
    changes: [
      'Damage reduction sources were recalculated so that stacking them gives less in total.',
      'Conqueror stacks now fall off one at a time instead of all at once.',
    ],
    why: { by: 'riot', text: 'Riot said the newer damage reduction items on top of damage reduction abilities had become a little too much.' },
    effect: 'A third or fourth defensive effect is worth less than the first. Mix health, resists and utility instead.',
    sources: [{ label: 'Riot: patch 5.0 notes', url: `${WR}wild-rift-patch-notes-5-0/` }],
  },
  {
    id: 'wr-durability',
    game: 'Wild Rift',
    patch: '6.0',
    date: 'January 2025',
    title: 'The Wild Rift durability update',
    problem: 'Low survivability made fights sudden and chaotic. Carries died before they could act.',
    changes: [
      'Health, armor and magic resist went up for all champions, at level 1 and per level.',
      'Most items gave less healing, shielding and durability in return.',
      'Elder Dragon’s burn was raised to match, then cut from 450 to 345 true damage a week later in 6.0a.',
    ],
    why: { by: 'riot', text: 'Riot wanted fights to be less sudden, and cut items at the same time to avoid very long games and unkillable opponents. In April it reported a big drop in one-shot deaths, most of all for late-game marksmen.' },
    effect: 'Toughness moved from items to everyone’s base stats. Squishy champions gained the most, so a tank’s lead in toughness shrank.',
    sources: [
      { label: 'Riot: patch 6.0 notes', url: 'https://wildrift.leagueoflegends.com/en-gb/news/game-updates/wild-rift-patch-notes-6-0' },
      { label: 'Riot: patch 6.0a notes', url: `${WR}wild-rift-patch-notes-6-0a` },
      { label: 'Riot: Look Back at Patch 6.0', url: 'https://wildrift.leagueoflegends.com/en-sg/news/game-updates/look-back-at-patch-6-0' },
    ],
  },
  {
    id: 'boots-and-runes',
    game: 'Wild Rift',
    patch: '7.0–7.1',
    date: 'January–April 2026',
    title: 'Weaker boots, rebuilt runes',
    problem: 'Boots alone could decide early trades, and most champions had one correct rune page.',
    changes: [
      'Patch 7.0 removed Spirit Visage and halved the basic health regen on Warmog’s Armor.',
      'Patch 7.0 stopped players from doubling up on items with the same passive.',
      'Patch 7.1 cut Plated Steelcaps from 35 to 20 armor, removed its block, and dropped the price from 1,350 to 900. Mercury’s Treads got the same treatment for magic resist.',
      'Patch 7.1 reworked the rune system. Guardian and Ice Overlord came in; Aftershock and Glacial Augment went out.',
    ],
    why: { by: 'riot', text: 'Riot said it cut boots to lessen their effect on early combat and open up item choices, and changed runes because setups had become rigid. It gave no reason for the Spirit Visage and Warmog’s changes.' },
    effect: 'Armor boots stopped being a full answer to an AD lane. You needed a real armor item sooner.',
    sources: [
      { label: 'Riot: patch 7.0 notes', url: `${WR}wild-rift-patch-notes-70` },
      { label: 'Riot: patch 7.1 notes', url: `${WR}wild-rift-patch-notes-7-1` },
    ],
  },
  {
    id: 'enchants',
    game: 'Wild Rift',
    patch: '7.2',
    date: 'July 2026',
    title: 'Boot enchants are gone',
    problem: 'Any champion could put a cheap Stasis or Stoneplate on their boots, so everyone had the same escape tools and class weaknesses blurred.',
    changes: [
      'Enchants came off boots. Their effects moved to full items aimed at certain classes, such as Zhonya’s Hourglass for mages and Gargoyle Stoneplate for tanks.',
      'Goredrinker was built to give fighters healing while being harder for tanks to abuse.',
      'Plated Steelcaps went back up a little: 25 armor, 6% less damage from champions’ basic attacks, 1,200 gold. A stronger upgrade unlocks after 10 minutes.',
      'Liandry’s Torment became a flat 2% max health burn instead of 0.6–3% by level.',
    ],
    why: { by: 'riot', text: 'Riot said enchants were cheap and nearly universal, which cut meaningful choices and blurred what each class is good and bad at. It restricted Stasis so that classes keep their intended weaknesses.' },
    effect: 'Every defensive active now costs an item slot. Assassins and divers get punished more for a bad dive, and so do you.',
    sources: [
      { label: 'Riot: 7.2 enchantment rework', url: `${WR}patch-7-2-enchantment-system-rework` },
      { label: 'Riot: patch 7.2 notes', url: `${WR}wild-rift-patch-notes-7-2` },
    ],
  },
  {
    id: 'marksmen',
    game: 'Wild Rift',
    patch: '7.3',
    date: 'September 2026',
    title: 'The marksman overhaul',
    problem: 'Crit and on-hit marksmen both leaned on attack speed and bought nearly the same items.',
    changes: [
      'Base critical strike damage rose from 175% to 200%, and the attack speed cap rose from 2.5 to 3.',
      'New marksman items arrived, including Yun Tal Wildarrows and Fiendhunter Bolts.',
      'Vayne’s Silver Bolts (2) was flattened from 2–11% to 6–9% max health true damage: stronger early, weaker at max rank.',
    ],
    why: { by: 'riot', text: 'Riot said marksmen relied too much on attack speed and their item choices were too alike. It gave no reason for the Silver Bolts change.' },
    effect: 'A farmed crit marksman hits harder, which makes Randuin’s Omen and reaching the back line worth more.',
    sources: [{ label: 'Riot: patch 7.3 notes', url: `${WR}wild-rift-patch-notes-7-3` }],
  },
];

/** The tools Riot uses, and how each one reaches a Baron laner. */
export const LEVERS: { name: string; does: string; you: string }[] = [
  { name: 'Base stats', does: 'Changes how long everyone lives, whatever they buy.', you: 'All-ins take longer. Count whether your full combo still kills before you commit.' },
  { name: 'Base damage vs scaling', does: 'High base damage works in tank items. High scaling forces damage items.', you: 'This decides whether your champion can go tank and still matter.' },
  { name: '% max health damage', does: 'Keeps health stacking from being the answer to everything.', you: 'Into Vayne, Fiora or Gwen, pure health feeds them. Mix in resists where they help, and end fights fast.' },
  { name: 'True damage', does: 'Ignores armor and magic resist completely.', you: 'Resists do nothing against it, so dodge it, block it or win before it stacks.' },
  { name: 'Who can buy it', does: 'Limits an item’s value to one class, as 7.2 did with enchants.', you: 'Plan your defensive active as a full item, not an add-on.' },
  { name: 'Price and timing', does: 'Moves a power spike earlier or later without changing the late game.', you: 'Check boot and first-item prices after every patch. They decide your first back.' },
];

/** Community claims about tanks, checked against the sources above. */
export const CLAIMS: { claim: string; verdict: 'holds' | 'partly' | 'unproven'; text: string; sources: Source[] }[] = [
  {
    claim: 'Assassins built tank items and still did huge damage.',
    verdict: 'partly',
    text: 'True for Ekko, who had a well-known tank build on PC in 2015–2016. We found no source for Fizz, Akali, Diana or Yasuo.',
    sources: [{ label: 'Dignitas', url: 'https://dignitas.gg/articles/the-rise-and-fall-of-tank-ekko' }],
  },
  {
    claim: 'Riot fixed it by lowering base damage and raising scaling.',
    verdict: 'partly',
    text: 'Ekko’s changes in 5.15, 6.8 and 6.11 did exactly that. Fizz went both ways: patch 6.22 raised the base damage of Seastone Trident (2) and lowered its scaling, then 7.10 reversed it.',
    sources: [
      { label: 'Ekko history', url: `${WIKI}Ekko/Patch_history` },
      { label: 'Fizz history', url: `${WIKI}Fizz/Patch_history` },
    ],
  },
  {
    claim: 'Riot kept adding true damage and % max health damage until tanks were unplayable.',
    verdict: 'unproven',
    text: 'Plenty of champions have it, but we found no patch note or dev post that calls it a plan against tanks. Recent changes go both ways: 7.0 removed the true damage burst from Liandry’s Torment, and 7.3 lowered max-rank Silver Bolts (2).',
    sources: [
      { label: 'Patch 7.0', url: `${WR}wild-rift-patch-notes-70` },
      { label: 'Patch 7.3', url: `${WR}wild-rift-patch-notes-7-3` },
    ],
  },
  {
    claim: 'Tank abilities now hit like a bruiser’s. Look at Poppy.',
    verdict: 'holds',
    text: 'The Hammer Shock (1) numbers are right for Wild Rift: 100–220 damage, plus 180% bonus AD, plus 18% of the target’s max health. That is the total of two hits, so stepping out of the zone before it bursts avoids half.',
    sources: [{ label: 'Wiki: Wild Rift Poppy', url: `${WIKI}WR:Poppy` }],
  },
];

export const NEXT = {
  points: [
    'An assassin class update is planned for patch 8.1.',
    'Role Quests will give each role its own goals and rewards.',
    'Two new champions per patch instead of three, to leave more time for updating existing ones. Patch 8.0 includes one major rework.',
    'Items and objectives are being reviewed with the same goal as the enchant change: roles that feel more distinct.',
  ],
  source: { label: 'Riot: Wild Rift in 2027', url: `${WR}looking-ahead-wild-rift-in-2027` },
};
