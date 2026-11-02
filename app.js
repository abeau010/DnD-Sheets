let siteData = {
    "campaignID": "Curse of Strahd",
    "playerID": "Alec",
    "role": "player",
    "characterData": {
        "basics": {
            "name": "Cyrus Corthyn",
            "race": "Reborn",
            "background": "Faceless",
            "class": "Cleric of Ilmater",
            "subclass": "Twilight Domain",
            "level": 3,
        },
        "stats": {
            "str": 15,
            "dex": 14,
            "con": 14,
            "int": 10,
            "wis": 16,
            "cha": 8,
            "proficiency": 2
        },
        "vitals": {
            "hp": { "max": 21, "current": 21, "temp": 0 },
            "ac": 16,
            "initiative": 2,
            "speed": 30
        },
        "resources": {
            "hitDice": { "dieType": "d8", "max": 3, "current": 2 },
            "spellSlots": [
                { "level": 1, "max": 4, "used": 3 },
                { "level": 2, "max": 2, "used": 0 },
                { "level": 3, "max": 0, "used": 0 },
                { "level": 4, "max": 0, "used": 0 },
                { "level": 5, "max": 0, "used": 0 },
                { "level": 6, "max": 0, "used": 0 },
                { "level": 7, "max": 0, "used": 0 },
                { "level": 8, "max": 0, "used": 0 },
                { "level": 9, "max": 0, "used": 0 }
            ],
            "customTrackers": [
                {
                    "name": "Channel Divinity",
                    "max": 2,
                    "current": 0,
                    "shortRest": 1,
                    "longRest": "max"
                }
            ]
        },
        "spells": [
            { "name": "Firebolt", "prepared": true, "alwaysPrepared": true },
            { "name": "Guidance", "prepared": true, "alwaysPrepared": true },
            { "name": "Sacred Flame", "prepared": true, "alwaysPrepared": true },
            { "name": "Toll the Dead", "prepared": true, "alwaysPrepared": true },
            { "name": "True Strike", "prepared": true, "alwaysPrepared": true },
            { "name": "Test Spell", "prepared": false, "alwaysPrepared": false }
        ],
        "actions": [
            "Channel Divinity: Divine Spark",
            "Channel Divinity: Turn Undead",
            "Channel Divinity: Twilight Sanctuary",
            "Eyes of Night",
            "Vigilant Blessing"
        ]
    }
};

// Renders basic UI that doesn't depends on character-specific factors
function renderUI() {
    // Basics Block
    document.getElementById("char-name").innerText = siteData.characterData.basics.name;
    document.getElementById("char-level").innerText = siteData.characterData.basics.level;
    document.getElementById("char-subclass").innerText = siteData.characterData.basics.subclass;
    document.getElementById("char-class").innerText = siteData.characterData.basics.class;
    document.getElementById("char-race").innerHTML = siteData.characterData.basics.race;
    document.getElementById("char-background").innerHTML = siteData.characterData.basics.background;
    // Vitals Block
    document.getElementById("char-hp").innerText = `${siteData.characterData.vitals.hp.current} / ${siteData.characterData.vitals.hp.max}`;
    document.getElementById("char-temphp").innerHTML = siteData.characterData.vitals.hp.temp;
    document.getElementById("char-ac").innerText = siteData.characterData.vitals.ac;
}

function formatDescription(text) {
    return text
        .replace(/\n/g, '<br>')
        .replace(/\b(\d+d\d+)\b/g, '<span class="bluetxt">$1</span>')
        .replace(/(Cantrip Upgrade\.|Using a Higher-Level Spell Slot\.)/g, '<b><i>$1</i></b>')
        .replace(/\{([^}]+)\}/g, '<span class="bluetxt">$1</span>');
}

// Renders race and class actions - depends on character
function renderActions() {
    // Create empty action list
    const actionContainer = document.getElementById("action-list");
    actionContainer.innerHTML = "";
    
    // No actions
    if (!siteData.characterData.actions) return;

    // Loop through all actions and add them to the list
    siteData.characterData.actions.forEach((actionName) => {
        const action = ACTION_CATALOGUE[actionName];
        if (!action) return;

        let actionItem = document.createElement("details");
        actionItem.className = "action-item";

        let actionSummary = document.createElement("summary");
        actionSummary.className = "action-summary";

        actionSummary.innerHTML = `<span class="action-name">${actionName}</span>`;

        let detailsBlock = document.createElement("div");
        detailsBlock.className = "action-details";

        detailsBlock.innerHTML = `<p>${formatDescription(action.description)}</p>`;

        actionItem.appendChild(actionSummary);
        actionItem.appendChild(detailsBlock);
        actionContainer.appendChild(actionItem);
    });
}

// Renders the character's spellbook (if applicable)
function renderSpells() {
    const container = document.getElementById("spell-list");
    const showPreparedOnly = document.getElementById("filter-prepared")?.checked || false;
    container.innerHTML = "";
    
    if (!siteData.characterData.spells) return;

    const preparedCount = siteData.characterData.spells.filter(
        s => s.prepared && !s.alwaysPrepared
    ).length;

    const wisMod = Math.floor((siteData.characterData.stats.wis - 10) / 2);
    const maxPrepared = siteData.characterData.basics.level + wisMod;

    const counterEl = document.getElementById("prep-counter");
    if (counterEl) {
        counterEl.innerText = `Prepared: ${preparedCount} / ${maxPrepared}`;
    }

    for (let lvl = 0; lvl <= 9; lvl++) {
        const levelSpells = siteData.characterData.spells.filter(entry => {
            const spellData = SPELL_CATALOGUE[entry.name];
            if (!spellData || spellData.level !== lvl) return false;
            if (showPreparedOnly && !entry.prepared && !entry.alwaysPrepared) return false;
            return true;
        });

        const slotObj = lvl > 0 ? siteData.characterData.resources.spellSlots.find(s => s.level === lvl) : null;
        const hasSlots = slotObj && slotObj.max > 0;

        if (levelSpells.length === 0 && !hasSlots) continue;

        const groupHeader = document.createElement("div");
        groupHeader.className = "spell-level-header";

        const titleSpan = document.createElement("span");
        titleSpan.innerText = lvl === 0 ? "Cantrips" :  `Level ${lvl}`;
        groupHeader.appendChild(titleSpan);

        if (hasSlots) {
            const slotsContainer = document.createElement("div");
            slotsContainer.className = "slot-tracker";

            for (let i = 0; i < slotObj.max; i++) {
                const slotBox = document.createElement("input");
                slotBox.type = "checkbox";
                slotBox.className = "slot-checkbox";
                slotBox.checked = i < slotObj.used;

                slotBox.addEventListener("change", () => {
                    const allBoxes = slotsContainer.querySelectorAll(".slot-checkbox");
                    slotObj.used = Array.from(allBoxes).filter(box => box.checked).length;
                    saveData();
                });

                slotsContainer.appendChild(slotBox);
            }
            groupHeader.appendChild(slotsContainer);
        }
        container.appendChild(groupHeader);

        levelSpells.forEach((spellEntry) => {
            const spell = SPELL_CATALOGUE[spellEntry.name];

            let spellItem = document.createElement("details");
            spellItem.className = "spell-item";
            if (!spellEntry.prepared) {
                spellItem.classList.add("unprepared-spell");
            }

            let summary = document.createElement("summary");
            summary.className = "spell-summary";

            let levelText = spell.level === 0 ? "Cantrip" : `Level ${spell.level}`;

            /* let prepControlHTML = "";
            if (spell.level === 0) {
                prepControlHTML = `<span class="prep-badge">Cantrip</span>`;
            } else if (spellEntry.alwaysPrepared) {
                prepControlHTML = `<span class="prep-badge">Domain</span>`;
            } else {
                prepControlHTML = `<input type="checkbox" class="prep-checkbox" ${spellEntry.prepared ? "checked" : ""}>`;
            } */

            summary.innerHTML = `<span class="spell-name">${spellEntry.name}</span>`;

            /* const checkbox = summary.querySelector(".prep-checkbox");
            if (checkbox) {
                checkbox.addEventListener("click", (e) => {
                    e.stopPropagation();

                    spellEntry.prepared = checkbox.checked;
                    saveData();
                    renderSpells();
                });
            } */

            let detailsBlock = document.createElement("div");
            detailsBlock.className = "spell-details";

            detailsBlock.innerHTML = `
                <p><strong>Casting Time:</strong> ${spell.action}</p>
                <p><strong>Range:</strong> ${spell.range}</p>
                <p><strong>Components:</strong> ${spell.components}</p>
                <p><strong>Duration:</strong> ${spell.duration}</p>
                <hr class="spell-divider">
                <p>${formatDescription(spell.description)}</p>
            `;

            spellItem.appendChild(summary);
            spellItem.appendChild(detailsBlock);
            container.appendChild(spellItem);
        });
    }
}

document.getElementById("filter-prepared")?.addEventListener("change", renderSpells);

document.getElementById("btn-damage").addEventListener("click", () => {
    if (siteData.characterData.vitals.hp.current > 0) {
        siteData.characterData.vitals.hp.current -= 1;
        renderUI();
        saveData();
    }
});

document.getElementById("btn-heal").addEventListener("click", () => {
    if (siteData.characterData.vitals.hp.current < siteData.characterData.vitals.hp.max) {
        siteData.characterData.vitals.hp.current += 1;
        renderUI();
        saveData();
    }
});

document.getElementById("btn-tempdown").addEventListener("click", () => {
    if (siteData.characterData.vitals.hp.temp > 0) {
        siteData.characterData.vitals.hp.temp -= 1;
        renderUI();
        saveData();
    }
});

document.getElementById("btn-tempup").addEventListener("click", () => {
    siteData.characterData.vitals.hp.temp += 1;
    renderUI();
    saveData();
});

document.getElementById("btn-acdown").addEventListener("click", () => {
    if (siteData.characterData.vitals.ac > 0) {
        siteData.characterData.vitals.ac -= 1;
        renderUI();
        saveData();
    }
});

document.getElementById("btn-acup").addEventListener("click", () => {
    siteData.characterData.vitals.ac += 1;
    renderUI();
    saveData();
});

function saveData() {
    const liveState = {
        level: siteData.characterData.basics.level,
        currentHp: siteData.characterData.vitals.hp.current,
        tempHp: siteData.characterData.vitals.hp.temp,
        ac: siteData.characterData.vitals.ac,
        hitDiceCurrent: siteData.characterData.resources.hitDice.current,
        spellSlots: siteData.characterData.resources.spellSlots,
        customTrackers: siteData.characterData.resources.customTrackers,
        spells: siteData.characterData.spells
    };
    
    localStorage.setItem("Cyrus_LiveState", JSON.stringify(liveState));
}

function loadData() {
    const saved = localStorage.getItem("Cyrus_LiveState");
    if (saved) {
        const liveState = JSON.parse(saved);

        siteData.characterData.basics.level = liveState.level ?? siteData.characterData.basics.level;
        siteData.characterData.vitals.hp.current = liveState.currentHp ?? siteData.characterData.vitals.hp.current;
        siteData.characterData.vitals.hp.temp = liveState.tempHp ?? 0;
        siteData.characterData.vitals.ac = liveState.ac ?? siteData.characterData.vitals.ac;

        if (liveState.hitDiceCurrent !== undefined) {
            siteData.characterData.resources.hitDice.current = liveState.hitDiceCurrent;
        }
        if (liveState.spellSlots) {
            siteData.characterData.resources.spellSlots = liveState.spellSlots;
        }
        if (liveState.customTrackers) {
            siteData.characterData.resources.customTrackers = liveState.customTrackers;
        }
        if (liveState.spells) {
            siteData.characterData.spells.forEach(codeSpell => {
                const savedSpell = liveState.spells.find(s => s.name === codeSpell.name);
                if (savedSpell && !codeSpell.alwaysPrepared) {
                    codeSpell.prepared = savedSpell.prepared;
                }
            });
        }
    }
    renderUI();
    renderActions();
    renderSpells();
}

loadData();
