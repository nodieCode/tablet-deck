// Builds the Flight Deck layouts from the HUD layouts: a Now panel whose buttons follow
// the phase of flight, and a Checklist panel, in front of the HUD's own panels. Run it
// after changing layouts/hud.json or layouts/hud-phone.json (tools/make-phone-layout.js).
//
//   node tools/make-flight-deck.js
//
// Writes layouts/flight-deck.json and layouts/flight-deck-phone.json. What the panels do
// with this data is in public/flight.js; the phases come from flightPhase() in server.js.
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const read = (file) => JSON.parse(fs.readFileSync(path.join(ROOT, "layouts", file), "utf8"));
const tablet = read("hud.json"), phone = read("hud-phone.json");

const byId = new Map();
(function scan(node) {
  if (Array.isArray(node)) { node.forEach(scan); return; }
  if (!node || typeof node !== "object") return;
  if (typeof node.id === "string" && typeof node.keys === "string") byId.set(node.id, node);
  for (const v of Object.values(node)) if (v && typeof v === "object") scan(v);
})(tablet);

// A copy of a HUD button under a new id (a layout can't use one twice), without its place
// on the HUD. Voice stays with the original, which is in these layouts too.
function copy(id, src, changes = {}) {
  const from = byId.get(src);
  if (!from) throw new Error(`No button "${src}" in the HUD layout`);
  const { x, y, w, h, when, style, type, verify, voice, voiceMs, ...rest } = JSON.parse(JSON.stringify(from));
  return { ...rest, ...changes, id, voice: false };
}

// ---------- checklists ----------

// Steps in flying order. "done" is what the game must report ("group:on", "group:off", or
// one of the checks in public/flight.js); a step without it counts once it's tapped. Steps
// that set something use the game's own on/off actions, not toggles, so tapping one twice
// can't undo it.
const set = (group, on) => ({ group, set: on });
const step = (id, label, yes, no, rest) => ({ id, label, yes, no, ...rest, ...(rest.button ? { button: { ...rest.button, id: `ck-${id}`, label } } : {}) });
const button = (src, changes) => copy("", src, { anim: "flash", ...changes });
const checklists = [
  { id: "takeoff", name: "Take-off", steps: [
    step("to-power", "Power on", "Power plant is running", "Power plant is off", { done: "power:on", button: button("qt-pwr", { gameAction: "v_power_set_on", state: set("power", true) }) }),
    step("to-thrusters", "Thrusters on", "Engines have power", "Engines have no power", { done: "thruster-power:on", button: button("qt-thr", { gameAction: "v_power_set_thrusters_on", state: set("thruster-power", true) }) }),
    step("to-doors", "Close doors", "Doors are closed", "Doors are open", { done: "doors:off", button: button("cr-doors-close") }),
    step("to-shields", "Shields on", "Shield generators have power", "Shield generators are off", { done: "shield-power:on", button: button("qt-shld", { gameAction: "v_power_set_shields_on", state: set("shield-power", true) }) }),
    step("to-atc", "Call ATC", "You called ATC", "Ask for take-off", { button: button("top-atc", { icon: "request-landing" }) }),
    step("to-liftoff", "Lift off", "You're in the air", "Ticks itself when you leave the pad", { done: "airborne" }),
    step("to-gear", "Gear up", "Landing gear is up", "Landing gear is down", { done: "gear:off", button: button("pl-gear", { gameAction: "v_retract_landing_system", state: set("gear", false) }) }),
  ] },
  { id: "quantum", name: "Quantum", steps: [
    step("qt-gear", "Gear up", "Landing gear is up", "Landing gear is down", { done: "gear:off", button: button("pl-gear", { gameAction: "v_retract_landing_system", state: set("gear", false) }) }),
    step("qt-nav", "Master: NAV", "In NAV", "Not in NAV", { done: "master-nav:on", button: button("fa-nav") }),
    step("qt-fuel", "Quantum fuel", "Enough for a jump", "Low: check your range", { done: "fuel" }),
    step("qt-map", "Pick a destination", "Destination set", "Choose it on the star map", { done: "destination", button: button("top-starmap") }),
    step("qt-engage", "Engage quantum", "Jump started", "Line up, then hold", { done: "jumped", button: button("qt-engage", { state: undefined }) }),
    step("qt-arrive", "Arrive", "You've arrived", "Ticks itself when the jump ends", { done: "arrived" }),
  ] },
  { id: "landing", name: "Landing", steps: [
    step("ld-scm", "Master: SCM", "In SCM", "Not in SCM", { done: "master-scm:on", button: button("fa-scm") }),
    step("ld-atc", "Call ATC", "You called ATC", "Ask for a landing pad", { button: button("top-atc", { icon: "request-landing" }) }),
    step("ld-gear", "Gear down", "Landing gear is down", "Landing gear is up", { done: "gear:on", button: button("pl-gear", { gameAction: "v_deploy_landing_system", state: set("gear", true) }) }),
    step("ld-lights", "Lights on", "Lights are on", "Lights are off", { done: "lights:on", button: button("fa-lights", { gameAction: "v_lights_on", state: set("lights", true) }) }),
    step("ld-touchdown", "Touch down", "You're on the pad", "Ticks itself when you're on the pad", { done: "landed" }),
    step("ld-doors", "Open doors", "Doors are open", "Doors are closed", { done: "doors:on", button: button("cr-doors-open") }),
    step("ld-power", "Power off", "Power plant is off", "Power plant is running", { done: "power:off", button: button("qt-pwr", { gameAction: "v_power_set_off", state: set("power", false) }) }),
  ] },
  { id: "mining", name: "Mining", steps: [
    step("mi-mode", "Mining mode", "In mining mode", "Not in mining mode", { done: "mode-mining:on", button: button("mn-mode", { state: undefined }) }),
    step("mi-ping", "Ping for rocks", "You pinged", "Find a rock worth breaking", { button: button("ut-ping") }),
    step("mi-fire", "Fire laser", "You fired the laser", "Keep the charge in the green", { button: button("mn-fire") }),
    step("mi-extract", "Switch to extract", "You switched the laser", "Once the rock has broken", { button: button("mn-type") }),
    step("mi-flight", "Back to flight mode", "In flight mode", "When you're done here", { done: "mode-flight:on", button: button("op-flight", { state: undefined }) }),
  ] },
];

// ---------- the Now panel ----------

// Each phase's four buttons, and the big one: the next open step of a checklist
// ("list"), or "button" when that list has no step to press (or there's no list).
const phases = {
  foot: { button: "ft-inventory", buttons: ["ut-helmet", "ut-flashlight", "ut-visor", "ft-camera"] },
  landed: { list: true, button: "top-atc", buttons: ["qt-flight-ready", "top-atc", "qt-pwr", "fa-exit"] },
  flight: { list: true, button: "ut-ping", buttons: ["pl-gear", "qt-scm-nav", "fa-limiter", "ut-ping"] },
  quantum: { list: true, button: "fa-scm", buttons: ["pl-gear", "ut-ping", "top-atc", "qt-shld"] },
  combat: { button: "cb-decoy", buttons: ["cb-noise", "pw-shd-max", "op-missile", "pw-wep-max"] },
  landing: { list: true, button: "pl-autoland", buttons: ["pl-gear", "pl-vtol", "top-atc", "pl-dock-cam"] },
  mining: { list: true, button: "mn-fire", buttons: ["mn-power-down", "mn-power-up", "mn-type", "mn-module-1"] },
  salvage: { button: "sv-fracture", buttons: ["sv-disintegrate", "sv-mod-left", "sv-mod-right", "sv-spacing-up"] },
};
// What the HUD shows as a bare icon or abbreviation needs its own look here.
const LOOK = {
  "qt-pwr": { label: "Power" }, "qt-shld": { label: "Shields" }, "top-atc": { icon: "request-landing" },
  "qt-flight-ready": { label: "Flight Ready", icon: "flight-ready" }, "pl-gear": { icon: "gear" }, "pl-vtol": { icon: "vtol" },
  "pl-dock-cam": { icon: "camera" }, "pl-autoland": { icon: "request-landing", anim: "flash" }, "qt-scm-nav": { icon: "swap" },
  "pw-shd-max": { icon: "power-shields", color: "green" }, "pw-wep-max": { icon: "power-weapons", color: "red" },
  "fa-exit": { icon: "exit-seat", anim: "flash" }, "cb-decoy": { icon: "decoy" }, "cb-noise": { icon: "noise" },
};
const now = {
  phases: Object.fromEntries(Object.entries(phases).map(([id, p]) => [id, {
    ...(p.list ? { list: true } : {}),
    button: copy(`nw-${id}-next`, p.button, { ...LOOK[p.button], anim: "flash", state: undefined }),
    buttons: p.buttons.map((src, i) => copy(`nw-${id}-${i + 1}`, src, LOOK[src])),
  }])),
  fixed: [["fa-lights", {}], ["top-starmap", {}], ["top-mobiglas", {}]].map(([src, look], i) => copy(`nw-always-${i + 1}`, src, look)),
};

// ---------- output ----------

function flightDeck(base, name) {
  const small = base.canvas[1] < 500;
  const size = { x: 0, y: small ? 0 : 8, w: base.regions[0].w, h: base.regions[0].h - (small ? 44 : 60) };
  const first = [["now"], ["checklist", "flight-data"]];
  return {
    name,
    notes: "Generated by tools/make-flight-deck.js from the HUD layout; edit that script, not this file.",
    adapts: true, // it follows the game itself: no Follow the game or Layout by ship
    canvas: base.canvas, chrome: base.chrome,
    regions: base.regions.map((r, i) => ({ ...r, panels: [...first[i], ...r.panels.filter((id) => !first[i].includes(id))] })),
    checklists,
    panels: {
      now: { title: "Now", elements: [{ type: "now", ...size, ...now }] },
      checklist: { title: "Checklist", elements: [{ type: "checklist", ...size }] },
      ...base.panels,
    },
  };
}
for (const [file, layout] of [["flight-deck.json", flightDeck(tablet, "Flight Deck")], ["flight-deck-phone.json", flightDeck(phone, "Flight Deck (iPhone)")]]) {
  fs.writeFileSync(path.join(ROOT, "layouts", file), JSON.stringify(layout, null, 2) + "\n");
  console.log(`Wrote layouts/${file}: ${layout.regions.map((r) => r.panels.length).join(" + ")} panels.`);
}
