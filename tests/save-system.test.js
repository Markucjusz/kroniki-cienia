const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const saveSystemSource = fs.readFileSync(
  path.join(__dirname, "..", "save-system.js"),
  "utf8"
);

function createEnvironment(initial = {}) {
  class TestStorage {
    constructor(values = {}) {
      this.values = new Map(Object.entries(values));
    }
    getItem(key) {
      return this.values.has(key) ? this.values.get(key) : null;
    }
    setItem(key, value) {
      this.values.set(String(key), String(value));
    }
    removeItem(key) {
      this.values.delete(key);
    }
  }

  const storage = new TestStorage(initial);
  const elements = new Map();
  const recoverButton = {
    hidden: true,
    classList: {
      toggle(_name, hidden) {
        recoverButton.hidden = hidden;
      }
    },
    addEventListener() {}
  };
  elements.set("recover-save-btn", recoverButton);

  let titleClicks = 0;
  let continueClicks = 0;
  elements.set("defeat-title-btn", { click() { titleClicks++; } });
  elements.set("continue-btn", { click() { continueClicks++; } });

  const document = {
    getElementById(id) {
      return elements.get(id) || null;
    }
  };
  const window = { localStorage: storage };
  const context = vm.createContext({ window, document, Storage: TestStorage });
  vm.runInContext(saveSystemSource, context, { filename: "save-system.js" });

  return {
    storage,
    window,
    recoverButton,
    get titleClicks() { return titleClicks; },
    get continueClicks() { return continueClicks; }
  };
}

function validSave(overrides = {}) {
  return {
    classKey: "warrior",
    className: "Wojownik",
    lvl: 4,
    xp: 25,
    xpNext: 150,
    hp: 100,
    maxHp: 164,
    mp: 20,
    maxMp: 45,
    atk: 22,
    def: 7,
    statPoints: 2,
    gold: 180,
    weaponLvl: 3,
    armorLvl: 2,
    amulet: "vamp",
    ownedAmulets: ["none", "mana", "vamp"],
    bag: { hpPotion: 4, mpPotion: 2, whetstone: 1 },
    atkBuffTurns: 1,
    weakTurns: 0,
    isGuarding: false,
    kills: 12,
    defeatedBosses: { goblin_king: true, fallen_knight: true },
    questIndex: 2,
    usedCampRest: true,
    ...overrides
  };
}

test("zachowuje prawidłowy postęp postaci i znane identyfikatory", () => {
  const env = createEnvironment({
    kroniki_cienia_v5_save: JSON.stringify(validSave())
  });

  const saved = JSON.parse(env.storage.getItem("kroniki_cienia_v5_save"));
  assert.equal(saved.classKey, "warrior");
  assert.equal(saved.lvl, 4);
  assert.equal(saved.gold, 180);
  assert.equal(saved.amulet, "vamp");
  assert.deepEqual(saved.bag, { hpPotion: 4, mpPotion: 2, whetstone: 1 });
  assert.equal(saved.defeatedBosses.goblin_king, true);
  assert.equal(saved.defeatedBosses.fallen_knight, true);
  assert.equal(saved.saveVersion, 1);
});

test("migruje starszy zapis i uzupełnia brakujące pola", () => {
  const env = createEnvironment({
    kroniki_cienia_v5_save: JSON.stringify({
      className: "Mag",
      lvl: 2,
      hp: 50,
      maxHp: 90
    })
  });

  const saved = JSON.parse(env.storage.getItem("kroniki_cienia_v5_save"));
  assert.equal(saved.classKey, "mage");
  assert.equal(saved.className, "Mag");
  assert.equal(saved.lvl, 2);
  assert.equal(saved.maxHp, 90);
  assert.equal(saved.maxMp, 85);
  assert.deepEqual(saved.bag, { hpPotion: 0, mpPotion: 0, whetstone: 0 });
  assert.deepEqual(saved.ownedAmulets, ["none"]);
  assert.equal(saved.saveVersion, 1);
});

test("ogranicza nieprawidłowe ilości i wartości liczbowe", () => {
  const env = createEnvironment({
    kroniki_cienia_v5_save: JSON.stringify(validSave({
      bag: { hpPotion: 1200, mpPotion: -5, whetstone: "2.9" },
      gold: -50,
      hp: 9999
    }))
  });

  const saved = JSON.parse(env.storage.getItem("kroniki_cienia_v5_save"));
  assert.deepEqual(saved.bag, { hpPotion: 999, mpPotion: 0, whetstone: 2 });
  assert.equal(saved.gold, 0);
  assert.equal(saved.hp, saved.maxHp);
});

test("nieznane ID nie trafiają do aktywnego ekwipunku ani postępu bossów", () => {
  const env = createEnvironment({
    kroniki_cienia_v5_save: JSON.stringify(validSave({
      amulet: "unknown",
      ownedAmulets: ["none", "unknown"],
      bag: { hpPotion: 1, mpPotion: 1, whetstone: 1, modItem: 50 },
      defeatedBosses: { goblin_king: true, unknown_boss: true }
    }))
  });

  const saved = JSON.parse(env.storage.getItem("kroniki_cienia_v5_save"));
  assert.equal(saved.amulet, "none");
  assert.deepEqual(saved.ownedAmulets, ["none"]);
  assert.deepEqual(saved.bag, { hpPotion: 1, mpPotion: 1, whetstone: 1 });
  assert.deepEqual(saved.defeatedBosses, { goblin_king: true });
});

test("uszkodzony JSON jest zachowany diagnostycznie, a odczyt zwraca null", () => {
  const broken = "{not valid json";
  const env = createEnvironment({ kroniki_cienia_v5_save: broken });

  assert.equal(env.storage.getItem("kroniki_cienia_v5_save"), null);
  assert.equal(env.storage.getItem("kroniki_cienia_corrupt_save_v1"), broken);
});

test("nieprawidłowy zapis nie może zostać zapisany przez setItem", () => {
  const env = createEnvironment();
  assert.throws(
    () => env.storage.setItem("kroniki_cienia_v5_save", "{broken"),
    /Nie można zapisać nieprawidłowego stanu gry/
  );
});

test("usuwa zapis z kopią odzyskiwania i przywraca ostatni poprawny stan", () => {
  const original = JSON.stringify(validSave({ gold: 275 }));
  const env = createEnvironment({ kroniki_cienia_v5_save: original });

  env.storage.removeItem("kroniki_cienia_v5_save");
  assert.equal(env.storage.getItem("kroniki_cienia_v5_save"), null);
  assert.ok(env.storage.getItem("kroniki_cienia_recovery_v1"));

  env.window.recoverLastSave();
  const restored = JSON.parse(env.storage.getItem("kroniki_cienia_v5_save"));
  assert.equal(restored.gold, 275);
  assert.equal(env.storage.getItem("kroniki_cienia_recovery_v1"), null);
  assert.equal(env.titleClicks, 1);
  assert.equal(env.continueClicks, 1);
});
