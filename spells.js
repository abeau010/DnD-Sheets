const SPELL_CATALOGUE = {
    "Firebolt": {
        level: 0,
        action: "Action",
        range: "120 feet",
        components: "V, S",
        duration: "Instantaneous",
        description: "You hurl a mote of fire at a creature or an object within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 Fire damage. A flammable object hit by this spell starts {burning} if it isn't being worn or carried.\n\nCantrip Upgrade. The damage increases by 1d10 when you reach levels 5 (2d10), 11 (3d10), and 17 (4d10)."
    },
    "Guidance": {
        level: 0,
        action: "Action",
        range: "Touch",
        components: "V, S",
        duration: "Concentration, 1 minute",
        description: "You touch a willing creature and choose a skill. Until the spell ends, the creature adds 1d4 to any ability check using the chosen skill."
    },
    "Sacred Flame": {
        level: 0,
        action: "Action",
        range: "60 feet",
        components: "V, S",
        duration: "Instantaneous",
        description: "Flame-like radiance descends on a creature that you can see within range. The target must succeed on a Dexterity saving throw or take 1d8 Radiant damage. The target gains no benefit from {Half Cover} or {Three-Quarters Cover} for this save.\n\nCantrip Upgrade. The damage increases by 1d8 when you reach levels 5 (2d8), 11 (3d8), and 17 (4d8)."
    },
    "Toll the Dead": {
        level: 0,
        action: "Action",
        range: "60 feet",
        components: "V, S",
        duration: "Instantaneous",
        description: "You point at one creature you can see within range, and the single chime of a dolorous bell is audible within 10 feet of the target. The target must succeed on a Wisdom saving throw or take 1d8 Necrotic damage. If the target is missing any of its Hit Points, it instead takes 1d12 Necrotic damage.\n\nCantrip Upgrade. The damage increases by one die when you reach levels 5 (2d8 or 2d12), 11 (3d8 or 3d12), and 17 (4d8 or 4d12)."
    },
    "True Strike": {
        level: 0,
        action: "Action",
        range: "Self",
        components: "S, M",
        duration: "Instantaneous",
        description: "Guided by a flash of magical insight, you make one attack with the weapon used in the spell's casting. The attack uses your spellcasting ability for the attack and damage rolls instead of using Strength or Dexterity. If the attack deals damage, it can be Radiant damage or the weapon's normal damage type (your choice).\n\nCantrip Upgrade. Whether you deal Radiant damage or the weapon's normal damage type, the attack deals extra Radiant damage when you reach levels 5 (1d6), 11 (2d6), and 17 (3d6)."
    },
    "Test Spell": {
        level: 2,
        action: "Bonus",
        range: "240 feet",
        components: "V, S, M",
        duration: "Instantaneous",
        description: "This spell does nothing."
    }
};
