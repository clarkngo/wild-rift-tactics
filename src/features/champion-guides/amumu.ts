import type { Guide } from './types';

/**
 * Amumu (tank jungler), written as a beginner jungle guide. Kit, Smite, monsters, items and runes
 * checked on 28 Dec 2026 against the Wild Rift wiki (WR:Amumu, WR:Smite, WR:Monster). The wiki's
 * Amumu loadouts list Aftershock (not a Wild Rift keystone), Stoneplate and Protobelt-era
 * enchants, Awakened Soulstealer (Adventure mode only since 7.2) and Searing Crown (unchecked), so
 * they aren't copied. Smite upgrade wording differs between wiki pages, so the guide says
 * "after a few uses". Spawn timers are left out on purpose: they change between patches.
 * Matchup ratings follow the jungle calls in src/features/class-matchups/lanes.json.
 */
export const amumu: Guide = {
  id: 'amumu',
  name: 'Amumu',
  img: 'Amumu',
  role: 'Tank jungler · beginner guide',
  patch: '7.3',
  reviewed: false,
  summary:
    'The easiest jungler to learn: a tank with a healthy clear, two chances per gank to land a stun, and one of the best team fight ultimates in the game. This guide covers the jungle basics through his kit: how to clear, when to gank, how to take objectives, and what to do in fights.',
  kit: [
    { key: 'Passive', icon: 'passive/Amumu_Passive.png', name: 'Cursed Touch', text: 'Your basic attacks and Curse of the Sad Mummy (Ult) curse enemies for a few seconds. Cursed enemies take bonus true damage from all magic damage, so your team’s mages hit harder.' },
    { key: '1', icon: 'spell/BandageToss.png', name: 'Bandage Toss', text: 'Throw a bandage: the first enemy hit is damaged, stunned for 1 second, and you pull yourself to them. Holds 2 charges, so a miss isn’t the end of the gank. You can turn on Despair (2) during the dash.' },
    { key: '2', icon: 'spell/AuraofDespair.png', name: 'Despair', text: 'Toggle. Damages nearby enemies every half second, including a slice of their max HP. Drains mana every second while on, so turn it off between camps.' },
    { key: '3', icon: 'spell/Tantrum.png', name: 'Tantrum', text: 'Passive: you take less damage from every physical hit. Active: damages and briefly slows enemies around you. Each basic attack that hits you lowers its cooldown, so it comes back fast while you tank.' },
    { key: 'Ult', icon: 'spell/CurseoftheSadMummy.png', name: 'Curse of the Sad Mummy', text: 'Unlocks at level 5. Damages and stuns every enemy around you for 1.5 seconds. Your team fight win condition.' },
  ],
  route: {
    title: 'First clear route',
    intro: 'A full clear of your own jungle, starting at blue because Amumu needs mana for Despair (2). Clear all six camps, then one Scuttle Crab: that puts you at level 5, when Curse of the Sad Mummy (Ult) unlocks. Camp positions are traced from the in-game Rift Guide map.',
    confidence: 'high',
    steps: [
      { camp: 'Blue Sentinel', x: 53, y: 83, note: 'Start here with your laners’ help. Turn Despair (2) on and Smite it.' },
      { camp: 'Gromp', x: 36, y: 74, note: 'Despair on, and use Tantrum (3) every time it’s back.' },
      { camp: 'Wolves', x: 47, y: 104, note: 'Turn Despair off for the walk over to save mana.' },
      { camp: 'Raptors', x: 94, y: 120, note: 'Cross mid lane into your Dragon-side jungle.' },
      { camp: 'Red Brambleback', x: 103, y: 139, note: 'Smite it. Red buff slows with your attacks, which helps your first gank.' },
      { camp: 'Krugs', x: 130, y: 149, note: 'Last camp of the clear.' },
      { camp: 'Scuttle Crab', x: 150, y: 143, note: 'Take the Dragon-side Scuttle, since you finish next to it. It wanders along the river, so look up and down for it. This kill gets you to level 5.' },
    ],
    after: 'You’re level 5 with your ult. Look at Dragon lane and mid: gank whichever enemy is pushed up with no escape ready. If nobody is, back to buy and start the second clear.',
    alt: 'Red start runs the same route backwards: Red Brambleback, Krugs, Raptors, Wolves, Blue Sentinel, Gromp, then the Baron-side Scuttle Crab for level 5, then look at Baron lane and mid.',
  },
  items: [
    { name: 'Plated Steelcaps', slot: 'boots', when: 'Default, and into physical damage', why: 'HP, armor and less damage from basic attacks. Stacks with Tantrum (3)’s physical damage reduction.', confidence: 'high' },
    { name: 'Mercury’s Treads', slot: 'boots', when: 'Into mages or lots of crowd control', why: 'Magic resist, HP and tenacity.', confidence: 'high' },
    { name: 'Sunfire Aegis', slot: 'core', when: 'First item in most games', why: 'HP and armor plus a damage aura that’s stronger against monsters, so your clear speeds up. Pairs with Despair (2).', confidence: 'medium' },
    { name: 'Frozen Heart', slot: 'situational', when: 'Into auto-attack carries (marksmen, Master Yi)', why: 'Armor, mana and haste, and nearby enemies attack slower. Amumu uses mana, so none of it is wasted.', confidence: 'medium' },
    { name: 'Thornmail', slot: 'situational', when: 'Into healers and auto-attackers', why: 'Armor and HP; attackers take damage and get Grievous Wounds (less healing).', confidence: 'high' },
    { name: 'Randuin’s Omen', slot: 'situational', when: 'Into crit marksmen', why: 'Armor and HP, and critical strikes deal less damage to you.', confidence: 'medium' },
    { name: 'Hollow Radiance', slot: 'situational', when: 'Into mages', why: 'HP, magic resist and haste, plus a damage aura like Sunfire’s.', confidence: 'medium' },
    { name: 'Force of Nature', slot: 'situational', when: 'Into heavy magic damage', why: 'HP and magic resist that grows as abilities hit you.', confidence: 'medium' },
    { name: 'Abyssal Mask', slot: 'situational', when: 'When your team has two or more mages', why: 'HP, magic resist and haste; enemies near you take more magic damage. Stacks with your passive’s true damage.', confidence: 'medium' },
    { name: 'Unending Despair', slot: 'situational', when: 'Long team fights', why: 'Armor, magic resist and HP; every few seconds in a fight it drains nearby enemies and heals you.', confidence: 'medium' },
    { name: 'Amaranth’s Twinguard', slot: 'situational', when: 'Mixed damage late game', why: 'HP, armor and magic resist; after a few seconds in a fight you get tenacity and more resists.', confidence: 'medium' },
    { name: 'Dead Man’s Plate', slot: 'situational', when: 'When you struggle to reach targets for ganks', why: 'HP, armor and move speed that builds as you walk.', confidence: 'medium' },
  ],
  plansTitle: 'Jungle basics',
  plans: [
    {
      id: 'clear',
      name: '1. Your first clear',
      when: 'The jungle is your lane. Full clears give you gold and levels: all six camps plus one Scuttle Crab gets you to level 5, so your first gank has Curse of the Sad Mummy (Ult).',
      steps: [
        'Start at your blue buff (Blue Sentinel): it gives haste and mana, and Amumu uses mana for Despair (2). Your laners help you hit it, then go to lane.',
        'At each camp: turn Despair (2) on, auto, and use Tantrum (3) often. Every attack a monster lands on you lowers Tantrum (3)’s cooldown.',
        'Turn Despair (2) off when you walk between camps. It drains mana every second it’s on.',
        'Use Smite on the buff camps. It heals you, and after a few uses it upgrades to Chilling Smite, which you can also use on champions.',
        'Finish with a Scuttle Crab. There’s one in the Baron river and one in the Dragon river, and they wander, so take the one on the side where your clear ends.',
        'Don’t take lane minions early. Jungle Smite reduces your gold and XP from them for the first few minutes.',
      ],
      confidence: 'medium',
    },
    {
      id: 'gank',
      name: '2. Ganking',
      when: 'Gank a lane whose enemy has pushed up, has no escape ready, or is low. Your laner should have crowd control to follow up.',
      steps: [
        'Walk in through fog or the river brush, not down the lane in front of them.',
        'Cast Bandage Toss (1) when they can’t dodge: while they last-hit, after they dash, or when your laner has slowed them.',
        'If the first Bandage Toss (1) misses, you have a second charge. Walk closer before throwing it.',
        'Once you land Bandage Toss (1), turn on Despair (2) and use Tantrum (3); your laner finishes the kill.',
        'With Chilling Smite, Smite the enemy to slow them and speed yourself up for the second Bandage Toss (1).',
        'Red buff (Red Brambleback) makes your attacks slow and burn, so ganks are easier with it.',
      ],
      confidence: 'medium',
    },
    {
      id: 'objectives',
      name: '3. Objectives',
      when: 'Dragons, Rift Herald and Baron decide games more than kills. Check the timers on the map.',
      steps: [
        'Before an objective spawns, back to buy, then ward around it with your support.',
        'Take it when the enemy jungler was just seen on the other side of the map, or after your team wins a fight.',
        'Save Smite for the last hit: Smite does a big chunk of true damage, so use it when the monster’s HP is below that.',
        'Rift Herald refunds most of the killer’s cooldowns, including your ultimate, so fight right after taking it.',
        'If the enemy has priority and you can’t contest, take a camp or a gank on the other side instead.',
      ],
      confidence: 'medium',
    },
    {
      id: 'fights',
      name: '4. Team fights',
      when: 'From level 5, your Curse of the Sad Mummy (Ult) stuns everyone near you. Your job is to start the fight well.',
      steps: [
        'Wait for the enemy to group up or for their carries to walk forward.',
        'Cast Bandage Toss (1) onto a target near the middle of their team, turn on Despair (2), then cast Curse of the Sad Mummy (Ult). Flash into Curse of the Sad Mummy (Ult) catches people who think they’re safe.',
        'Don’t engage alone. Ping first and check your team is close enough to follow.',
        'After Curse of the Sad Mummy (Ult), use Tantrum (3) and keep Despair (2) on; you’re the frontline while your team deals damage.',
      ],
      confidence: 'medium',
    },
  ],
  lanesTitle: 'Jungle matchups',
  ratingLabels: { good: 'Favored', neutral: 'Even', bad: 'Unfavored' },
  planLabel: 'Build',
  lanesNote:
    'Grouped by the enemy jungler’s type. Favored, even or unfavored is from Amumu’s point of view and follows the site’s jungle calls. Jungle matchups are about invades, ganks and fights, not lanes.',
  lanes: [
    {
      id: 'fighter',
      name: 'Fighters and divers',
      examples: 'Lee Sin, Vi, Xin Zhao, Jarvan IV',
      confidence: 'low',
      rating: 'neutral',
      plan: 'Plated Steelcaps, Sunfire Aegis, then Thornmail or Frozen Heart.',
      tips: [
        'They’re stronger early. Don’t fight them 1v1 in your jungle before level 5; ping and back off if they invade.',
        'Gank the lane they just left: if they show bot, you go top.',
        'In fights, they dive your carries. Use Bandage Toss (1) on the diver to peel instead of engaging on the back line.',
      ],
    },
    {
      id: 'tank',
      name: 'Tanks',
      examples: 'Rammus, Gragas',
      confidence: 'low',
      rating: 'neutral',
      plan: 'Boots for their damage type, Sunfire Aegis; Abyssal Mask if your team has mages.',
      tips: [
        'Neither of you kills the other. The jungler who ganks first and takes the first objectives wins.',
        'Track their side of the map and take objectives when they’re ganking the other side.',
        'In fights, compare ultimates: start the fight when theirs is down.',
      ],
    },
    {
      id: 'assassin',
      name: 'Assassins',
      examples: 'Kha’Zix, Evelynn, Rengar, Ekko',
      confidence: 'medium',
      rating: 'good',
      plan: 'Steelcaps or Mercury’s for their damage type, Sunfire Aegis, then resist items.',
      tips: [
        'They can’t kill a tank. Stay near your squishy laners and use Bandage Toss (1) on the assassin the moment they show.',
        'Ward your jungle entrances; they gank from fog and look for picks.',
        'Your Curse of the Sad Mummy (Ult) ruins their engage: when they jump onto your carry, cast Curse of the Sad Mummy (Ult) on top of them.',
      ],
    },
    {
      id: 'farmer',
      name: 'Farmers',
      examples: 'Master Yi, Shyvana, Graves',
      confidence: 'medium',
      rating: 'good',
      plan: 'Plated Steelcaps, Sunfire Aegis, Frozen Heart against auto-attack farmers.',
      tips: [
        'They want to farm until they’re strong. Gank more often than they do and win your lanes early.',
        'Take objectives early while they’re weak in fights.',
        'Frozen Heart slows their attack speed, which hits Master Yi and Graves hard.',
      ],
    },
  ],
  teams: [
    { id: 'ad-heavy', name: 'Heavy physical damage', build: 'Plated Steelcaps, Sunfire Aegis, Frozen Heart, Thornmail; Randuin’s Omen into crit.', tips: ['Your Tantrum (3) already cuts physical damage; armor makes you very hard to kill.'] },
    { id: 'ap-heavy', name: 'Heavy magic damage', build: 'Mercury’s Treads, Hollow Radiance, Force of Nature.', tips: ['Wait for their crowd control before you use Bandage Toss (1) to go in; you have no way out once stunned.'] },
    { id: 'grouped', name: 'Teams that group up', build: 'Sunfire Aegis, Abyssal Mask.', tips: ['This is your best case: a Flash + Curse of the Sad Mummy (Ult) onto three or more enemies wins the fight.', 'Hold Curse of the Sad Mummy (Ult) until they clump around an objective.'] },
    { id: 'split', name: 'Split-push and pick teams', build: 'Dead Man’s Plate, Unending Despair.', tips: ['Group with your team around objectives; don’t chase a split-pusher alone.', 'Use Bandage Toss (1) to catch the enemy when they walk into your vision.'] },
  ],
  builds: [
    'Spells: Smite and Flash.',
    'Runes: Grasp of the Undying for a tank build, Electrocute for the AP build. Secondaries from the wiki loadouts: Nullifying Orb, Second Wind, Overgrowth, Transcendence.',
    'Beginner build: Plated Steelcaps or Mercury’s Treads, Sunfire Aegis, then one armor item and one magic resist item based on the enemy team.',
    'Ability order: Despair (2) at level 1 for the clear, Bandage Toss (1) at 2, Tantrum (3) at 3; max Despair (2) or Tantrum (3) first for clearing, and take Curse of the Sad Mummy (Ult) whenever you can.',
    'Older guides list Aftershock (not in Wild Rift), Stoneplate Enchant (removed 7.2) and Protector’s Vow (removed 7.1).',
  ],
  remember: [
    'Six camps plus one Scuttle Crab = level 5.',
    'Turn Despair (2) off between camps.',
    'Two Bandage Toss (1) charges: if one misses, walk closer before the second.',
    'Gank pushed lanes with crowd control to follow up.',
    'Smite the objective when its HP is in Smite range.',
    'Look for a Flash + Curse of the Sad Mummy (Ult) on three or more enemies.',
  ],
  sources: [
    { label: 'Wild Rift wiki: Amumu', url: 'https://wiki.leagueoflegends.com/en-us/WR:Amumu' },
    { label: 'Wild Rift wiki: Smite', url: 'https://wiki.leagueoflegends.com/en-us/WR:Smite' },
    { label: 'Wild Rift wiki: monsters', url: 'https://wiki.leagueoflegends.com/en-us/WR:Monster' },
  ],
};
