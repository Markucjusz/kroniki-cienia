(() => {
    "use strict";

    const SAVE_KEY = "kroniki_cienia_v5_save";
    const RECOVERY_KEY = "kroniki_cienia_recovery_v1";
    const CORRUPT_KEY = "kroniki_cienia_corrupt_save_v1";
    const SAVE_VERSION = 1;
    const validClasses = new Set(["warrior", "mage", "rogue"]);
    const validAmulets = new Set(["none", "mana", "vamp", "thorns"]);
    const validBosses = new Set(["goblin_king", "fallen_knight", "shadowlord"]);
    const validBagItems = new Set(["hpPotion", "mpPotion", "whetstone"]);
    const storage = window.localStorage;
    const originalGet = Storage.prototype.getItem;
    const originalSet = Storage.prototype.setItem;
    const originalRemove = Storage.prototype.removeItem;

    function normalizeSave(value) {
        if (!value || typeof value !== "object" || Array.isArray(value)) return null;
        const classKey = validClasses.has(value.classKey)
            ? value.classKey
            : ({ Wojownik: "warrior", Mag: "mage", "Łowca Cieni": "rogue" })[value.className];
        if (!classKey || !Number.isFinite(Number(value.lvl)) || Number(value.lvl) < 1) return null;

        const defaults = {
            warrior: { hp: 140, mp: 30, atk: 14, def: 4 },
            mage: { hp: 90, mp: 85, atk: 11, def: 1 },
            rogue: { hp: 110, mp: 50, atk: 13, def: 2 }
        }[classKey];
        const number = (key, fallback, min = 0, max = 1000000) => {
            const candidate = value[key];
            if (candidate === null || candidate === undefined || candidate === "") return fallback;
            const parsed = Number(candidate);
            return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
        };
        const maxHp = Math.max(1, number("maxHp", defaults.hp));
        const maxMp = Math.max(0, number("maxMp", defaults.mp));
        const normalized = {
            ...value,
            saveVersion: SAVE_VERSION,
            classKey,
            className: value.className || ({ warrior: "Wojownik", mage: "Mag", rogue: "Łowca Cieni" })[classKey],
            lvl: Math.max(1, number("lvl", 1)),
            xp: Math.max(0, number("xp", 0)),
            xpNext: Math.max(1, number("xpNext", 100)),
            maxHp,
            hp: Math.max(0, Math.min(maxHp, number("hp", maxHp))),
            maxMp,
            mp: Math.max(0, Math.min(maxMp, number("mp", maxMp))),
            atk: number("atk", defaults.atk),
            def: number("def", defaults.def),
            statPoints: Math.max(0, number("statPoints", 0)),
            gold: Math.max(0, number("gold", 0)),
            weaponLvl: Math.max(1, number("weaponLvl", 1)),
            armorLvl: Math.max(1, number("armorLvl", 1)),
            amulet: validAmulets.has(value.amulet) ? value.amulet : "none",
            ownedAmulets: Array.isArray(value.ownedAmulets)
                ? [...new Set(value.ownedAmulets.filter(id => validAmulets.has(id)))].concat("none").filter((id, index, list) => list.indexOf(id) === index)
                : ["none"],
            bag: { hpPotion: 0, mpPotion: 0, whetstone: 0 },
            atkBuffTurns: Math.max(0, number("atkBuffTurns", 0)),
            weakTurns: Math.max(0, number("weakTurns", 0)),
            isGuarding: Boolean(value.isGuarding),
            kills: Math.max(0, number("kills", 0)),
            defeatedBosses: value.defeatedBosses && typeof value.defeatedBosses === "object" && !Array.isArray(value.defeatedBosses)
                ? Object.fromEntries(Object.entries(value.defeatedBosses).filter(([id, defeated]) => validBosses.has(id) && defeated === true))
                : {},
            questIndex: Math.max(0, number("questIndex", 0)),
            usedCampRest: Boolean(value.usedCampRest)
        };
        const bag = value.bag && typeof value.bag === "object" && !Array.isArray(value.bag) ? value.bag : {};
        for (const key of validBagItems) {
            const count = Number(bag[key]);
            normalized.bag[key] = Number.isFinite(count) ? Math.min(999, Math.max(0, Math.floor(count))) : 0;
        }
        return normalized;
    }

    function parseSave(raw) {
        try {
            return normalizeSave(JSON.parse(raw));
        } catch (_error) {
            return null;
        }
    }

    Storage.prototype.getItem = function (key) {
        const raw = originalGet.call(this, key);
        if (this !== storage || key !== SAVE_KEY || raw === null) return raw;
        const save = parseSave(raw);
        if (!save) {
            try { originalSet.call(this, CORRUPT_KEY, raw); } catch (_error) { /* storage may be full */ }
            originalRemove.call(this, SAVE_KEY);
            return null;
        }
        const migrated = JSON.stringify(save);
        if (migrated !== raw) {
            try { originalSet.call(this, SAVE_KEY, migrated); } catch (_error) { /* odczyt nadal zwraca poprawny stan */ }
        }
        return migrated;
    };

    Storage.prototype.setItem = function (key, value) {
        if (this === storage && key === SAVE_KEY) {
            const save = parseSave(String(value));
            if (!save) throw new TypeError("Nie można zapisać nieprawidłowego stanu gry.");
            originalRemove.call(this, RECOVERY_KEY);
            return originalSet.call(this, key, JSON.stringify(save));
        }
        return originalSet.call(this, key, value);
    };

    Storage.prototype.removeItem = function (key) {
        if (this === storage && key === SAVE_KEY) {
            const raw = originalGet.call(this, SAVE_KEY);
            if (raw && parseSave(raw)) {
                try { originalSet.call(this, RECOVERY_KEY, raw); } catch (_error) { /* keep normal deletion behavior */ }
            }
            const result = originalRemove.call(this, key);
            // Ekran porażki musi od razu pokazać przycisk odzyskiwania.
            refreshRecoveryButton();
            return result;
        }
        return originalRemove.call(this, key);
    };

    function recoveryButton() {
        return document.getElementById("recover-save-btn");
    }

    function refreshRecoveryButton() {
        const button = recoveryButton();
        if (button) button.classList.toggle("hidden", !originalGet.call(storage, RECOVERY_KEY));
    }

    window.recoverLastSave = function () {
        const raw = originalGet.call(storage, RECOVERY_KEY);
        const save = raw && parseSave(raw);
        if (!save) {
            originalRemove.call(storage, RECOVERY_KEY);
            refreshRecoveryButton();
            return;
        }
        originalSet.call(storage, SAVE_KEY, JSON.stringify(save));
        originalRemove.call(storage, RECOVERY_KEY);
        document.getElementById("defeat-title-btn")?.click();
        document.getElementById("continue-btn")?.click();
    };

    document.getElementById("recover-save-btn")?.addEventListener("click", window.recoverLastSave);
    refreshRecoveryButton();
})();
