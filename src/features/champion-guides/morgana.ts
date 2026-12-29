import type { Guide } from './types';

/**
 * Morgana (catcher/mage support). Kit, items, runes and spells checked on 28 Dec 2026 against
 * the Wild Rift wiki. V7.0 changed her Soul Shackles (Ult) to flat damage (no longer max-HP based) and made its
 * move speed scale by rank. The wiki loadouts list Stasis Enchant and Bandle Fantasy (both
 * removed in 7.2), so they aren't copied. Not in lanes.json's support examples; ratings use
 * its Morgana exception (Black Shield blocks hooks) and her kit.
 */
export const morgana: Guide = {
  id: 'morgana',
  name: 'Morgana',
  img: 'Morgana',
  role: 'Catcher and mage support',
  patch: '7.3',
  reviewed: false,
  summary:
    'A pick support with one of the longest roots in the game and a shield that blocks crowd control. Dark Binding (1) wins fights on its own when it lands; Black Shield (3) denies the enemy’s engage or hook. She doesn’t heal allies, so she wins lane by catching people, not by sustaining.',
  kit: [
    { key: 'Passive', icon: 'passive/FallenAngel_Empathize.png', name: 'Soul Siphon', text: 'Heals you for part of the damage your abilities deal to champions, large minions and bigger monsters.' },
    { key: '1', icon: 'spell/MorganaQ.png', name: 'Dark Binding', text: 'Long-range bolt that damages and roots the first enemy hit for about 2–2.75 seconds. Your main tool: a landed Dark Binding (1) is usually a kill.' },
    { key: '2', icon: 'spell/MorganaW.png', name: 'Tormented Shadow', text: 'A pool that damages enemies standing in it for a few seconds, more the lower their HP. Healing from your passive lowers its cooldown.' },
    { key: '3', icon: 'spell/MorganaE.png', name: 'Black Shield', text: 'Shields you or an ally against magic damage and blocks crowd control while it holds. Use it on the ally the enemy is about to hook, stun or knock up.' },
    { key: 'Ult', icon: 'spell/MorganaR.png', name: 'Soul Shackles', text: 'Unlocks at level 5. Tethers nearby enemy champions, damages and slows them, and gives you move speed. If they stay in range until the end, they are stunned.' },
  ],
  items: [
    { name: 'Spectral Sickle', slot: 'core', when: 'Starting item', why: 'Support starter with AP or AD that gives gold through charges and upgrades through a quest. Fits Morgana’s trading. Leave minions to your marksman.', confidence: 'medium' },
    { name: 'Imperial Mandate', slot: 'core', when: 'First item in most games', why: 'Haste for crowd control abilities, and rooted targets take extra damage from your team. Every Dark Binding (1) you land turns into burst.', confidence: 'medium' },
    { name: 'Zhonya’s Hourglass', slot: 'core', when: 'Second item when you want to walk into the enemy team with Soul Shackles (Ult)', why: 'Flash or walk in, cast Soul Shackles (Ult), then Zhonya’s so they can’t kill you while the tether runs out. Replaced the old Stasis enchant in 7.2.', confidence: 'medium' },
    { name: 'Ionian Boots of Lucidity', slot: 'boots', when: 'Default', why: 'Haste and shorter Flash cooldown, which you need for Flash + Soul Shackles (Ult).', confidence: 'high' },
    { name: 'Boots of Mana', slot: 'boots', when: 'When you play for damage and poke', why: 'AP, magic penetration and mana regen.', confidence: 'medium' },
    { name: 'Rylai’s Crystal Scepter', slot: 'situational', when: 'When enemies keep escaping your Soul Shackles (Ult)', why: 'HP and AP; your damaging spells slow, so tethered enemies can’t walk out before the stun.', confidence: 'medium' },
    { name: 'Morellonomicon', slot: 'situational', when: 'Into healers (Soraka, Nami) or lifesteal carries', why: 'AP, HP and haste; your magic damage applies Grievous Wounds to champions.', confidence: 'medium' },
    { name: 'Locket of the Iron Solari', slot: 'situational', when: 'Into heavy burst', why: 'Armor, magic resist and HP; active shields nearby allies. Black Shield only blocks magic damage, so this covers physical burst too.', confidence: 'medium' },
    { name: 'Liandry’s Torment', slot: 'situational', when: 'Into tanky frontlines', why: 'Your abilities burn for a share of the target’s max HP; Tormented Shadow (2) ticks keep it on.', confidence: 'low' },
    { name: 'Mikael’s Blessing', slot: 'situational', when: 'When the enemy has more crowd control than one shield can cover', why: 'Black Shield protects one ally at a time; Mikael’s removes crowd control from a second ally after it lands.', confidence: 'low' },
  ],
  plansTitle: 'Game plan',
  plans: [
    {
      id: 'lane',
      name: 'Lane phase (levels 1–4)',
      when: 'Fish for Dark Binding (1) and deny their engage with Black Shield (3).',
      steps: [
        'Throw Dark Binding (1) from fog or past their minions’ side; a minion in the way blocks it.',
        'When Dark Binding (1) lands, follow with Tormented Shadow (2) on the rooted target and ping your marksman to auto them.',
        'Keep Black Shield (3) ready for your marksman when the enemy goes for a hook, stun or knock-up. Don’t spend it on poke.',
        'Put Tormented Shadow (2) on the enemy marksman’s wave when they last-hit: it damages them and heals you through your passive.',
      ],
      confidence: 'medium',
    },
    {
      id: 'level5',
      name: 'Level 5 and roaming',
      when: 'Soul Shackles (Ult) unlocks at 5. It works best when you walk in after a landed Dark Binding (1) or Flash in from fog.',
      steps: [
        'Land Dark Binding (1), walk up, cast Soul Shackles (Ult): the rooted target can’t walk out of the tether before the stun.',
        'Roam mid after a back: a Dark Binding (1) from the side lane’s fog sets up your mid laner and jungler.',
        'Ward dragon and the river so you can land Dark Binding (1) on enemies walking toward the objective.',
      ],
      confidence: 'medium',
    },
    {
      id: 'fights',
      name: 'Team fights',
      when: 'Your shield is worth more than your damage.',
      steps: [
        'Give Black Shield (3) to your most important carry before the enemy engages, so their first crowd control fails.',
        'Throw Dark Binding (1) at whoever dives your carry, not at the frontline.',
        'Cast Soul Shackles (Ult) when three or more enemies are in range, then Zhonya’s if they focus you.',
      ],
      confidence: 'medium',
    },
  ],
  planLabel: 'Build',
  lanesNote:
    'Grouped by the enemy support’s type. Easy, even or hard is from Morgana’s point of view. Black Shield blocks the crowd control engage and catch supports rely on.',
  lanes: [
    {
      id: 'engage',
      name: 'Engage tanks',
      examples: 'Leona, Nautilus, Alistar',
      confidence: 'medium',
      rating: 'good',
      plan: 'Imperial Mandate, Ionian Boots; Locket of the Iron Solari if their damage is physical.',
      tips: [
        'Shield whoever they’re about to engage; a blocked engage leaves them standing in your lane with cooldowns down.',
        'Use Dark Binding (1) on them right after their engage fails. They have no escape.',
        'Black Shield only absorbs magic damage: physical hits go straight through, but the crowd control stays blocked while the shield holds.',
      ],
    },
    {
      id: 'catcher',
      name: 'Catchers',
      examples: 'Blitzcrank, Thresh, Pyke',
      confidence: 'medium',
      rating: 'good',
      plan: 'Imperial Mandate; Zhonya’s Hourglass if they dive you.',
      tips: [
        'Your Black Shield (3) blocks hooks while it holds. Shield your marksman when the catcher steps up to throw.',
        'After their hook is down, it’s your turn: Use Dark Binding (1) on them, they have nothing to answer with.',
        'Bait the hook with Black Shield (3) on yourself if they focus you instead.',
      ],
    },
    {
      id: 'enchanter',
      name: 'Enchanters',
      examples: 'Nami, Soraka, Lulu, Janna',
      confidence: 'low',
      rating: 'neutral',
      plan: 'Imperial Mandate, then Morellonomicon early to cut their healing.',
      tips: [
        'They out-sustain you in long trades. Look for Dark Binding (1) on the enchanter or the marksman instead.',
        'Morellonomicon’s anti-heal cuts most of their value.',
        'Use Tormented Shadow (2) on the enemy marksman’s last-hits to keep pressure without trading.',
      ],
    },
    {
      id: 'mage',
      name: 'Mage and artillery supports',
      examples: 'Lux, Vel’Koz, Zyra, Karma',
      confidence: 'low',
      rating: 'neutral',
      plan: 'Imperial Mandate; Ionian Boots for more Dark Binding (1) casts.',
      tips: [
        'Shield your marksman against their root or stun; their damage is magic, so the shield absorbs it too.',
        'Out-range their poke with Dark Binding (1): if they walk up to cast, they’re in your root range.',
        'Don’t fight in their area damage; trade after their main spell is used.',
      ],
    },
  ],
  teams: [
    { id: 'engage', name: 'Heavy engage and CC teams', build: 'Imperial Mandate, Locket of the Iron Solari; Mikael’s Blessing.', tips: ['Keep Black Shield (3) for your carry; one blocked engage wins the fight.', 'Use Dark Binding (1) on the engager right after they bounce off your shield.'] },
    { id: 'poke', name: 'Poke and siege teams', build: 'Imperial Mandate, Zhonya’s Hourglass.', tips: ['Flank from fog with Dark Binding (1) instead of walking through their poke.', 'Flash + Soul Shackles (Ult) when they clump while sieging.'] },
    { id: 'healing', name: 'Healing-heavy enemies', build: 'Morellonomicon by your second item.', tips: ['Your Tormented Shadow (2) and Dark Binding (1) apply Grievous Wounds once you have Morellonomicon.'] },
    { id: 'squishy', name: 'Squishy carries with dashes', build: 'Rylai’s Crystal Scepter, Imperial Mandate.', tips: ['Wait for their dash to be used, then cast Dark Binding (1); a rooted carry can’t dodge.', 'Rylai’s slow keeps them in your Soul Shackles (Ult) tether.'] },
  ],
  builds: [
    'Runes: Aery or Electrocute for lane damage (both Wild Rift keystones). The wiki’s Morgana loadout uses First Strike with Bone Plating.',
    'Summoner spells: Flash and Ignite; Exhaust into assassins.',
    'Default: Spectral Sickle, Ionian Boots, Imperial Mandate, Zhonya’s Hourglass, then situational.',
    'Stasis Enchant and Bandle Fantasy from older guides were removed in 7.2. Zhonya’s Hourglass is the replacement.',
  ],
  remember: [
    'Save Black Shield (3) for their engage or hook, not for poke.',
    'Cast Dark Binding (1) from fog or around minions; minions block it.',
    'Land Dark Binding (1) before you cast Soul Shackles (Ult).',
    'Black Shield blocks crowd control and magic damage only.',
  ],
  sources: [
    { label: 'Wild Rift wiki: Morgana', url: 'https://wiki.leagueoflegends.com/en-us/WR:Morgana' },
    { label: 'Wild Rift wiki: Zhonya’s Hourglass', url: 'https://wiki.leagueoflegends.com/en-us/WR:Zhonya%27s_Hourglass' },
    { label: 'Wild Rift wiki: runes', url: 'https://wiki.leagueoflegends.com/en-us/WR:Rune' },
  ],
};
