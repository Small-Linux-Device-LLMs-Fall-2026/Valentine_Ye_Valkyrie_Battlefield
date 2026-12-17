// Run with "node tests/gameplay.cjs". No dependencies or user saves required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '..', 'Valkyrie_Battlefield.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
for (const script of scripts) new vm.Script(script);
const game = scripts.find(script => script.includes('function newSave()'));
function section(start, stop) {
  const first = game.indexOf(start);
  const last = game.indexOf(stop, first + start.length);
  assert(first >= 0 && last > first, 'Check source boundaries for ' + start);
  return game.slice(first, last);
}

// Exercise the actual store listener and arrival prompt without constructing WebGL.
const storage = new Map();
let onClick, actions;
const context = vm.createContext({
  localStorage: {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value)
  },
  document: { getElementById: id => {
    assert.equal(id, 'station-panel');
    return { addEventListener: (event, listener) => { onClick = listener; } };
  }},
  showPrompt: (title, text, buttons) => { actions = buttons; },
  toast() {}, showTab() {}
});
const run = code => vm.runInContext(code, context, { timeout: 1000 });
run([
  'let mode, stationTab, pendingNote, offers; const world = {systemId:"tallow", tollPaid:false};',
  section('const FACTIONS =', 'function slotSummary('),
  section('const maxHull =', '/* ==='),
  section('function arrivalEvents()', '// ---------- mining'),
  section('function settleMission()', 'function showTab('),
  section('byId("station-panel").addEventListener', 'byId("button-launch").addEventListener')
].join('\n'));
function click(action, key, count) {
  const dataset = { do: action, key, count, index: action === "accept" ? key : undefined };
  onClick({target: {closest: () => ({ dataset })}});
}
function trade(pay) {
  run('save = newSave(); world.tollPaid = false;');
  assert.equal(run('save.credits'), 8000);
  assert.equal(run('priceOf(save.system, "chips")'), 605);
  click('buy', 'chips', 10);
  assert.equal(run('cargoUsed()'), 10);
  assert.equal(run('save.credits'), 1950);
  run('save.system = "tallow"; arrivalEvents()');
  actions[pay ? 0 : 1].action();
  assert.equal(run('world.tollPaid'), pay);
  click('sell', 'chips', 999);
  assert.equal(run('cargoUsed()'), 0);
  return run('save.credits');
}
assert.equal(trade(true), 8590);
assert.equal(trade(false), 10090);
run('save.missiles = 0');
for (let n = 0; n < 4; n++) click('missile');
assert.equal(run('save.missiles'), 4);
assert.equal(run('save.credits'), 8490);
console.log('PASS  Trade, toll and missile costs');

run('save = newSave()');
click('upgrade', 'cargo');
assert.equal(run('cargoCapacity()'), 70);
assert.equal(run('save.credits'), 4000);
run('save = newSave()');
click('upgrade', 'laser');
assert.equal(run('laserDamage()'), 18);
assert.equal(run('save.credits'), 2000);
console.log('PASS  Cargo and laser upgrades');

// Fix the offer roll to select the first destination and the lightest package.
run('save = newSave(); save.system = "tallow"; Math.random = () => 0; const PIRATE_NAMES = ["Pilot"]; offers = makeOffers()');
click("accept", run('offers.findIndex(job => job.type === "courier")'));
assert.equal(run('save.destination'), 'aurel');
assert.equal(run('cargoUsed()'), 10);
run('settleMission()');
assert.equal(run('save.credits'), 8000);
run('save.system = "aurel"; settleMission(); settleMission()');
assert.equal(run('save.credits'), 11900);
assert.equal(run('cargoUsed()'), 0);
assert.equal(run('standing("drift")'), 6);
assert.equal(run('standing("lumen")'), -6);
console.log('PASS  Courier capacity, one payout and rival standings');

run('writeSlot(1); save.credits = 50; writeSave()');
assert.equal(run('readSlot(1).credits'), 11900);
assert.equal(run('readSave().credits'), 50);
assert.equal(run('readSlot(2)'), null);
console.log('PASS  Autosave and manual slots with in-memory storage');
