import type { Guide } from './types';

/**
 * Nami (enchanter support). Kit, items, runes and spells checked on 28 Dec 2026 against the
 * Wild Rift wiki (WR: pages). The wiki's Nami loadouts still list Veil Enchant, which was removed
 * in 7.2, so they aren't copied. Lane ratings follow the support-lane calls in
 * src/features/class-matchups/lanes.json (enchanters beat mages, lose to engage and catchers).
 */
export const nami: Guide = {
  id: 'nami',
  name: 'Nami',
  img: 'Nami',
  role: 'Enchanter support',
  patch: '7.3',
  reviewed: false,
  summary:
    'An enchanter who wins lane by making her marksman’s trades stronger, not by healing after losing them. Tidecaller’s Blessing (3) on your marksman before they trade, Ebb and Flow (2) bounces for heal and damage, and Aqua Prison (1) and Tidal Wave (Ult) are the crowd control that starts fights. Weak if the enemy reaches her first.',
  kit: [
    { key: 'Passive', icon: 'passive/NamiPassive.png', name: 'Surging Tides', text: 'Allies hit by your abilities gain a short burst of move speed, bigger from Tidal Wave (Ult).' },
    { key: '1', icon: 'spell/NamiQ.png', name: 'Aqua Prison', text: 'A bubble that lands after a short delay, deals magic damage and suspends enemies (a short airborne stun). Aim where they will be, not where they are.' },
    { key: '2', icon: 'spell/NamiW.png', name: 'Ebb and Flow', text: 'A stream that bounces up to twice between champions: heals allies, damages enemies. Each bounce is weaker. Cast it on your marksman next to an enemy, or on an enemy next to your marksman, to get both.' },
    { key: '3', icon: 'spell/NamiE.png', name: 'Tidecaller’s Blessing', text: 'Empowers your or an ally’s next 3 basic attacks for a few seconds: bonus magic damage and a slow on each hit. This is your main lane trading tool.' },
    { key: 'Ult', icon: 'spell/NamiR.png', name: 'Tidal Wave', text: 'Unlocks at level 5. A slow, very long-range wave that damages, briefly knocks up and slows every enemy it passes. The slow is longer the further it has traveled.' },
  ],
  items: [
    { name: 'Relic Shield or Spectral Sickle', slot: 'core', when: 'Starting item', why: 'Wild Rift’s support starters: they give gold through charges instead of last hits, and a quest upgrades them. Leave minions to your marksman, since the item cuts your gold from them. Relic Shield for HP; Spectral Sickle for AP and more trade damage.', confidence: 'medium' },
    { name: 'Ardent Censer', slot: 'core', when: 'First item with an auto-attack marksman', why: 'Healing or shielding an ally gives both of you attack speed and bonus magic damage on hit. Your Ebb and Flow (2) and Tidecaller’s Blessing (3) make it trigger every trade.', confidence: 'medium' },
    { name: 'Harmonic Echo', slot: 'core', when: 'First or second item in long fights', why: 'HP, haste and mana regen; your heals chain to the most-wounded ally nearby, so Ebb and Flow (2) heals two people in team fights.', confidence: 'medium' },
    { name: 'Imperial Mandate', slot: 'core', when: 'With a burst or poke team', why: 'Haste for crowd control abilities, and enemies you immobilize take more damage for a few seconds. Aqua Prison (1) and Tidal Wave (Ult) both trigger it.', confidence: 'medium' },
    { name: 'Ionian Boots of Lucidity', slot: 'boots', when: 'Default', why: 'Ability haste, mana regen and shorter summoner spell cooldowns, so Flash is up more often.', confidence: 'high' },
    { name: 'Boots of Mana', slot: 'boots', when: 'When you’re trading a lot in lane', why: 'AP, magic penetration and lots of mana regen.', confidence: 'medium' },
    { name: 'Mercury’s Treads', slot: 'boots', when: 'Into heavy CC or magic engage', why: 'Magic resist, HP and tenacity, so you can still cast after being caught.', confidence: 'high' },
    { name: 'Staff of Flowing Waters', slot: 'situational', when: 'With a mage or AP carry', why: 'Healing or shielding an ally gives both of you AP and haste for a few seconds.', confidence: 'medium' },
    { name: 'Redemption', slot: 'situational', when: 'Long team fights and objective fights', why: 'Active heals allies in an area after a short delay and deals true damage to enemies there. Works while you’re dead.', confidence: 'medium' },
    { name: 'Mikael’s Blessing', slot: 'situational', when: 'When the enemy keeps locking down your carry', why: 'Active removes most crowd control from an ally (not knock-ups or suppression) and heals them.', confidence: 'medium' },
    { name: 'Locket of the Iron Solari', slot: 'situational', when: 'Into burst and dive', why: 'Armor, magic resist and HP; active shields you and nearby allies.', confidence: 'medium' },
    { name: 'Shurelya’s Battlesong', slot: 'situational', when: 'To start or escape fights', why: 'Active gives you and nearby allies a burst of move speed.', confidence: 'medium' },
    { name: 'Zhonya’s Hourglass', slot: 'situational', when: 'Into assassins who dive you', why: 'Active makes you invulnerable but unable to act for a moment. It replaced the old Stasis boot enchant in 7.2.', confidence: 'medium' },
  ],
  plansTitle: 'Game plan',
  plans: [
    {
      id: 'lane',
      name: 'Lane phase (levels 1–4)',
      when: 'Your job is to win trades for your marksman, not to heal after bad ones.',
      steps: [
        'Put Tidecaller’s Blessing (3) on your marksman when they walk up to auto the enemy. Three empowered hits plus the slow win most early trades.',
        'Cast Ebb and Flow (2) on an enemy standing next to your marksman so it bounces to heal them, or on your marksman next to an enemy so it bounces to damage.',
        'Throw Aqua Prison (1) when an enemy is locked into an animation (last-hitting, casting) or at the end of a dash. It has a delay; aiming at a moving target mostly misses.',
        'Stand slightly behind and to the side of your marksman so a hook or engage has to go through them first.',
      ],
      confidence: 'medium',
    },
    {
      id: 'level5',
      name: 'Level 5 and mid game',
      when: 'Tidal Wave (Ult) unlocks at 5. Tidal Wave is long range and slow, so it’s best from fog or as follow-up.',
      steps: [
        'Cast Tidal Wave (Ult) from behind your team or from the side; the slow is longer the further the wave has traveled.',
        'Use it to start a fight on a clumped enemy team, or to stop a dive by hitting everyone chasing your carry.',
        'Ward the river and dragon side with your marksman before objectives spawn.',
      ],
      confidence: 'medium',
    },
    {
      id: 'fights',
      name: 'Team fights',
      when: 'Stay with your best damage dealer.',
      steps: [
        'Use Tidecaller’s Blessing (3) on your marksman or best auto-attacker as the fight starts, not yourself.',
        'Hold Aqua Prison (1) for the enemy diver who jumps on your carry; a suspended diver can’t finish the kill.',
        'Save Ebb and Flow (2) to heal the carry when they’re hit, and aim it so it bounces through an enemy.',
      ],
      confidence: 'medium',
    },
  ],
  planLabel: 'Build',
  lanesNote: 'Grouped by the enemy support’s type. Easy, even or hard is from Nami’s point of view and follows the site’s support-lane calls.',
  lanes: [
    {
      id: 'engage',
      name: 'Engage tanks',
      examples: 'Leona, Nautilus, Alistar',
      confidence: 'medium',
      rating: 'bad',
      plan: 'Ionian Boots, Ardent Censer, then Locket of the Iron Solari or Mikael’s Blessing if they keep landing engage.',
      tips: [
        'Stay out of their engage range; they want to land crowd control on you or your marksman and kill one of you.',
        'Use Aqua Prison (1) on them the moment they commit: a suspended Leona or Nautilus can’t follow up.',
        'Don’t trade with Tidecaller’s Blessing (3) during their engage window; save Ebb and Flow (2) to heal your marksman after they dive.',
        'Ask your jungler to come bot: engage supports overextend, and your Aqua Prison (1) sets up the gank.',
      ],
    },
    {
      id: 'catcher',
      name: 'Catchers',
      examples: 'Blitzcrank, Thresh, Pyke',
      confidence: 'low',
      rating: 'bad',
      plan: 'Ionian Boots for Flash, Ardent Censer; Mikael’s Blessing if they keep landing hooks on your carry.',
      tips: [
        'Stand behind minions. A hook needs a clear line; minions block it.',
        'When they miss a hook, that’s your window: walk up, use Tidecaller’s Blessing (3) on your marksman and trade.',
        'If your marksman is hooked, use Aqua Prison (1) on the catcher right away so they can’t follow up.',
      ],
    },
    {
      id: 'enchanter',
      name: 'Enchanters',
      examples: 'Soraka, Lulu, Janna',
      confidence: 'medium',
      rating: 'neutral',
      plan: 'Ardent Censer first; your marksman builds anti-heal or you add Imperial Mandate for burst.',
      tips: [
        'Whoever trades better with their marksman wins. Use Tidecaller’s Blessing (3) on your marksman every time the enemy carry walks up.',
        'Hit the enemy enchanter with Ebb and Flow (2) bounces when they stand near their marksman.',
        'Track their heal or shield cooldown and start trades right after they use it.',
      ],
    },
    {
      id: 'mage',
      name: 'Mage and artillery supports',
      examples: 'Lux, Vel’Koz, Zyra, Karma',
      confidence: 'medium',
      rating: 'good',
      plan: 'Ardent Censer or Harmonic Echo; Mercury’s Treads only if their poke is heavy.',
      tips: [
        'They have no escape once you reach them. Walk up with your marksman, Tidecaller’s Blessing (3) and force short trades.',
        'Heal through their poke with Ebb and Flow (2) and don’t stand in the line of their skill shots.',
        'Use Aqua Prison (1) on them after they cast their main skill shot; they’re out of tools to stop you.',
      ],
    },
  ],
  teams: [
    { id: 'dive', name: 'Dive and engage teams', build: 'Locket of the Iron Solari, Mikael’s Blessing, Zhonya’s Hourglass.', tips: ['Stand behind your frontline, next to your marksman.', 'Hold Aqua Prison (1) and Tidal Wave (Ult) for the dive, not to start the fight.', 'A slow Tidal Wave (Ult) that hits everyone chasing your carry turns a lost fight.'] },
    { id: 'poke', name: 'Poke and siege teams', build: 'Harmonic Echo, Redemption.', tips: ['Heal through poke between waves with Ebb and Flow (2), and use Redemption before you engage.', 'Engage with Tidal Wave (Ult) from fog when they’re clumped, so your team can close the distance.'] },
    { id: 'assassins', name: 'Assassins', build: 'Zhonya’s Hourglass or Locket; Mercury’s Treads.', tips: ['Ward your flanks; assassins come from fog.', 'Save Aqua Prison (1) for the assassin who jumps your carry, not for the frontline.'] },
    { id: 'healing', name: 'Healing-heavy enemies', build: 'Ask your marksman or mid for anti-heal; you don’t build it as Nami.', tips: ['Burst one target with Aqua Prison (1) and Tidecaller’s Blessing (3) on your carry so the heal never lands.'] },
  ],
  builds: [
    'Runes: Aery keystone (also in Wild Rift: Guardian for peel). Secondaries from the wiki loadout: Font of Life, Bone Plating, Revitalize, Manaflow Band.',
    'Summoner spells: Flash, plus Ignite to win lane kills or Exhaust against divers.',
    'Default: Relic Shield or Spectral Sickle, Ionian Boots, Ardent Censer, Harmonic Echo, then situational.',
    'Veil Enchant and Ancient Coin from older guides are gone (Veil removed in 7.2, Ancient Coin in 7.0).',
  ],
  remember: [
    'Use Tidecaller’s Blessing (3) on your marksman before they trade, not after.',
    'Aqua Prison (1) has a delay: aim at enemies who are casting, last-hitting or ending a dash.',
    'Ebb and Flow (2) bounces: aim it so it hits both an ally and an enemy.',
    'Tidal Wave (Ult) cast from far away slows longer.',
  ],
  sources: [
    { label: 'Wild Rift wiki: Nami', url: 'https://wiki.leagueoflegends.com/en-us/WR:Nami' },
    { label: 'Wild Rift wiki: Ardent Censer', url: 'https://wiki.leagueoflegends.com/en-us/WR:Ardent_Censer' },
    { label: 'Wild Rift wiki: runes', url: 'https://wiki.leagueoflegends.com/en-us/WR:Rune' },
  ],
};
