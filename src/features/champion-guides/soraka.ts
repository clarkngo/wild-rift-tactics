import type { Guide } from './types';

/**
 * Soraka (enchanter support). Kit, items, runes and spells checked on 28 Dec 2026 against the
 * Wild Rift wiki. In Wild Rift her Astral Infusion (2) costs mana only: the HP cost was removed
 * in V4.3. The wiki loadouts list Ancient Coin (removed 7.0) and Locket Enchant (removed 7.2),
 * so they aren't copied. Lane ratings follow the support-lane calls in lanes.json.
 */
export const soraka: Guide = {
  id: 'soraka',
  name: 'Soraka',
  img: 'Soraka',
  role: 'Enchanter support',
  patch: '7.3',
  reviewed: false,
  summary:
    'The strongest pure healer: she wins long lanes and long fights by healing more than the enemy can deal. Her heal gets shorter cooldowns every time her Starcall (1) hits a champion, so landing Starcall (1) is the skill. Very weak if caught: she has no dash and only one crowd control spell.',
  kit: [
    { key: 'Passive', icon: 'passive/Soraka_Passive.png', name: 'Salvation', text: 'Large bonus move speed while moving toward nearby allied champions who are low on HP.' },
    { key: '1', icon: 'spell/SorakaQ.png', name: 'Starcall', text: 'A star that lands after a delay, damages and slows. Hitting a champion lowers Astral Infusion (2)’s cooldown and heals you over time. After three heals on damaged allies, the next Starcall (1) is bigger and hits harder.' },
    { key: '2', icon: 'spell/SorakaW.png', name: 'Astral Infusion', text: 'Heals an ally; overhealing becomes a short shield. In Wild Rift it costs mana only (the old HP cost was removed), so you can heal freely as long as your mana lasts.' },
    { key: '3', icon: 'spell/SorakaE.png', name: 'Equinox', text: 'A zone that silences enemies inside it, then erupts to root anyone still there. Most cleanses don’t remove the silence, and spell shields don’t block it.' },
    { key: 'Ult', icon: 'spell/SorakaR.png', name: 'Wish', text: 'Unlocks at level 5. Heals you and every allied champion on the map; low allies are healed more.' },
  ],
  items: [
    { name: 'Relic Shield', slot: 'core', when: 'Starting item', why: 'Support starter with HP that gives gold through charges and upgrades through a quest. Leave minions to your marksman.', confidence: 'medium' },
    { name: 'Harmonic Echo', slot: 'core', when: 'First item in most games', why: 'HP, haste and mana regen, and your heals chain to the most-wounded ally nearby, so each Astral Infusion (2) heals two people.', confidence: 'medium' },
    { name: 'Ardent Censer', slot: 'core', when: 'With an auto-attack marksman', why: 'Healing an ally gives both of you attack speed and on-hit magic damage. Astral Infusion (2) is on a short cooldown, so it’s almost always active.', confidence: 'medium' },
    { name: 'Staff of Flowing Waters', slot: 'core', when: 'With mages and AP carries', why: 'Healing an ally gives both of you AP and haste for a few seconds.', confidence: 'medium' },
    { name: 'Ionian Boots of Lucidity', slot: 'boots', when: 'Default', why: 'Haste and mana regen for more heals, and shorter summoner spell cooldowns.', confidence: 'high' },
    { name: 'Mercury’s Treads', slot: 'boots', when: 'Into engage and catchers', why: 'Magic resist, HP and tenacity. You die to one stun, so this matters more for Soraka than most.', confidence: 'medium' },
    { name: 'Redemption', slot: 'situational', when: 'Objective and team fights', why: 'Area heal after a short delay that also damages enemies; usable while you’re dead.', confidence: 'medium' },
    { name: 'Mikael’s Blessing', slot: 'situational', when: 'When your carry keeps getting locked down', why: 'Removes most crowd control from an ally (not knock-ups or suppression) and heals them.', confidence: 'medium' },
    { name: 'Locket of the Iron Solari', slot: 'situational', when: 'Into burst', why: 'Armor, magic resist and HP; active shields nearby allies when burst lands too fast to heal.', confidence: 'medium' },
    { name: 'Zhonya’s Hourglass', slot: 'situational', when: 'When assassins dive you first', why: 'A moment of invulnerability so you survive and keep healing. Replaced the Stasis enchant in 7.2.', confidence: 'medium' },
  ],
  plansTitle: 'Game plan',
  plans: [
    {
      id: 'lane',
      name: 'Lane phase (levels 1–4)',
      when: 'You win by staying in lane longer than them, not by trading.',
      steps: [
        'Land Starcall (1) on the enemy marksman or support whenever they step up: it pokes and lowers your Astral Infusion (2) cooldown.',
        'Heal your marksman with Astral Infusion (2) after they take a trade, not at full HP: overhealing only gives a short shield.',
        'Watch your mana. Astral Infusion (2) costs mana only now, but running dry means no heals when the all-in comes.',
        'Hold Equinox (3) for their engage: a silenced Leona or Nautilus can’t finish their combo.',
      ],
      confidence: 'medium',
    },
    {
      id: 'wish',
      name: 'Using Wish (Ult)',
      when: 'Global heal, unlocked at level 5. Low allies get more.',
      steps: [
        'Check the scoreboard and other lanes: a Wish on a low Baron laner in a duel wins the fight.',
        'In team fights, cast it after the enemy burst lands, not before; it heals more on low allies.',
        'Ping before you use it so allies know they can keep fighting.',
      ],
      confidence: 'medium',
    },
    {
      id: 'fights',
      name: 'Team fights',
      when: 'Stand at the back and keep your carries alive.',
      steps: [
        'Stay behind your frontline. You have no dash; being caught is the only way you lose fights.',
        'Put Equinox (3) between your carry and the diver: silence stops their follow-up.',
        'Spread Astral Infusion (2) across whoever is taking damage; Harmonic Echo chains it to a second ally.',
      ],
      confidence: 'medium',
    },
  ],
  planLabel: 'Build',
  lanesNote: 'Grouped by the enemy support’s type. Easy, even or hard is from Soraka’s point of view and follows the site’s support-lane calls.',
  lanes: [
    {
      id: 'engage',
      name: 'Engage tanks',
      examples: 'Leona, Nautilus, Alistar',
      confidence: 'medium',
      rating: 'bad',
      plan: 'Mercury’s Treads, Harmonic Echo, then Locket of the Iron Solari or Mikael’s Blessing.',
      tips: [
        'They want to stun you and kill you before you heal. Stand out of their engage range, behind your marksman.',
        'Drop Equinox (3) on them when they commit, so they can’t cast the rest of the combo.',
        'Heal through the first trade, then back off. Don’t try to win the all-in yourself.',
      ],
    },
    {
      id: 'catcher',
      name: 'Catchers',
      examples: 'Blitzcrank, Thresh, Pyke',
      confidence: 'low',
      rating: 'bad',
      plan: 'Mercury’s Treads, Harmonic Echo; Mikael’s Blessing if they keep catching your carry.',
      tips: [
        'Stand behind minions so hooks can’t reach you. One hook on Soraka usually means a kill.',
        'When they miss a hook, step up and cast Starcall (1): you have a few seconds where they can’t catch you.',
        'Drop Equinox (3) on the hooked ally’s position to silence the catcher’s follow-up.',
      ],
    },
    {
      id: 'enchanter',
      name: 'Enchanters',
      examples: 'Nami, Lulu, Janna',
      confidence: 'medium',
      rating: 'neutral',
      plan: 'Harmonic Echo or Ardent Censer; your marksman builds anti-heal against healing.',
      tips: [
        'You out-heal most enchanters in long trades. Keep your marksman topped up and farm.',
        'Use Starcall (1) on the enemy enchanter when they walk up to empower their marksman.',
        'Don’t race damage: whoever runs out of mana first loses the lane.',
      ],
    },
    {
      id: 'mage',
      name: 'Mage and artillery supports',
      examples: 'Lux, Vel’Koz, Zyra, Karma',
      confidence: 'medium',
      rating: 'good',
      plan: 'Harmonic Echo, Ionian Boots; Redemption later to beat siege.',
      tips: [
        'You heal through poke faster than they deal it. Stay in lane and let them waste mana.',
        'Use Starcall (1) on them when they walk up to cast; it slows them for your marksman.',
        'Avoid their root or stun (Lux’s Light Binding (1), Zyra’s Grasping Roots (3), Karma’s Focused Resolve (2)); that’s their only way to burst you.',
      ],
    },
  ],
  teams: [
    { id: 'dive', name: 'Dive and engage teams', build: 'Mercury’s Treads, Locket of the Iron Solari, Mikael’s Blessing.', tips: ['Place Equinox (3) where the dive lands, not on the frontline.', 'Wish after the engage lands, when your team is low.'] },
    { id: 'poke', name: 'Poke and siege teams', build: 'Harmonic Echo, Redemption.', tips: ['This is your best matchup: heal everyone back up between poke rounds.', 'Keep your mana for the real fight; don’t top off people at 90%.'] },
    { id: 'assassins', name: 'Assassins', build: 'Zhonya’s Hourglass, Mercury’s Treads.', tips: ['You’re their first target. Ward around you and stay next to a tank.', 'Silence the assassin with Equinox (3) the moment they appear.'] },
    { id: 'healing', name: 'Enemy has anti-heal', build: 'Locket of the Iron Solari for shields; Mikael’s Blessing.', tips: ['Grievous Wounds cuts your heals. Locket’s shield and Mikael’s cleanse give you other ways to keep allies alive.', 'Play for picks with Equinox (3) instead of long fights.'] },
  ],
  builds: [
    'Runes: Aery keystone. Secondaries: Font of Life and Revitalize (more healing and shielding).',
    'Summoner spells: Flash and Heal (from the wiki loadout); Exhaust into divers.',
    'Default: Relic Shield, Ionian Boots, Harmonic Echo, Ardent Censer or Staff of Flowing Waters, then situational.',
    'Ancient Coin was removed in 7.0 and Locket Enchant in 7.2; older guides that list them are out of date.',
  ],
  remember: [
    'Land Starcall (1) on champions: it lowers your heal’s cooldown.',
    'Astral Infusion (2) costs mana, not HP, in Wild Rift.',
    'Save Equinox (3) for their engage.',
    'Wish after the burst, not before.',
  ],
  sources: [
    { label: 'Wild Rift wiki: Soraka', url: 'https://wiki.leagueoflegends.com/en-us/WR:Soraka' },
    { label: 'Wild Rift wiki: Harmonic Echo', url: 'https://wiki.leagueoflegends.com/en-us/WR:Harmonic_Echo' },
    { label: 'Wild Rift wiki: runes', url: 'https://wiki.leagueoflegends.com/en-us/WR:Rune' },
  ],
};
