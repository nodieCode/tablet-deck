// The Flight Deck's thinking: which phase of flight it is, which checklist belongs to it
// and which steps are done. canvas.js draws the Now and Checklist panels from this, and
// app.js feeds it what the PC sends. It only ever decides what to show; every press is the
// player's own tap.
//
// Without Star Citizen connected, the player picks the phase and steps tick when tapped.
(() => {
  const PHASES = ["foot", "landed", "flight", "quantum", "combat", "landing", "mining"];
  const NAMES = { foot: "On foot", landed: "Landed", flight: "Flight", quantum: "Quantum", combat: "Combat", landing: "Landing", mining: "Mining", salvage: "Salvage" };
  const LOW_FUEL = 15; // % quantum fuel, as for the low fuel alert

  let lists = [];                                   // the layout's checklists
  let states = {}, context = null, flight = null;   // the latest from the PC
  let pinned = null;     // a phase the player picked, or null to follow the game
  let picked = null;     // a checklist the player picked; the next phase lets go of it
  let phase = "";        // the phase last seen
  let arrived = false;   // on the pad after a flight: finish the landing list first
  let departing = false; // in the air after a take-off: finish the take-off list first
  let traveling = false, quantum = false; // mid-jump; lining up or jumping
  const started = {};    // checklist id -> when it last began; older ticks don't count
  const taps = {};       // what a button does -> when it was last tapped
  const skips = {};      // step id -> when its box was tapped
  const happened = {};   // "jumped", "arrived" -> when

  const actionOf = (btn) => btn.gameAction || btn.scAction || btn.keys;
  const listById = (id) => lists.find((l) => l.id === id);
  const begin = (id) => { started[id] = Date.now(); };
  const since = (time, list) => (time || 0) > (started[list.id] || 0);

  const gamePhase = () => (context && context.phase) || "";
  const current = () => pinned || gamePhase() || "landed";

  // The checks that aren't just a button group's on or off.
  const CHECKS = {
    airborne: () => !["landed", "foot", ""].includes(gamePhase()),
    landed: () => gamePhase() === "landed",
    fuel: () => !flight || flight.quantumFuel === undefined || flight.quantumFuel >= LOW_FUEL,
    // The game forgets the destination on arrival; having jumped still counts.
    destination: (list) => Boolean(states.quantum || (flight && flight.destination)) || CHECKS.jumped(list),
    jumped: (list) => traveling || since(happened.jumped, list),
    arrived: (list) => !traveling && since(happened.arrived, list),
  };
  function reported(step, list) {
    if (!context || !step.done) return false;
    const group = /^(.+):(on|off)$/.exec(step.done);
    return group ? Boolean(states[group[1]]) === (group[2] === "on") : Boolean(CHECKS[step.done](list));
  }

  // How a step got done: "game" (reported), "tap" or "skip"; "" while it's open. A tap is
  // only proof where the game can't tell us better.
  function status(step, list) {
    if (reported(step, list)) return "game";
    if (since(skips[step.id], list)) return "skip";
    if (step.button && (!context || !step.done) && since(taps[actionOf(step.button)], list)) return "tap";
    return "";
  }
  const open = (list) => list.steps.find((s) => !status(s, list)) || null;
  const complete = (id) => { const l = listById(id); return !l || !open(l); };

  // The checklist for the phase. Landing runs on into the shutdown, and take-off until the
  // gear is up, so neither is cut off when the phase changes halfway.
  function phaseList() {
    const p = current();
    if (p === "landing" || (p === "landed" && arrived && !complete("landing"))) return "landing";
    if (p === "landed" || (p === "flight" && departing && !complete("takeoff"))) return "takeoff";
    if (p === "mining") return "mining";
    return "quantum";
  }

  function enter(next) {
    const before = phase;
    phase = next;
    if (next === before) return;
    picked = null;
    const ground = (p) => p === "landed" || p === "foot" || p === "";
    if (next === "landed" && before && before !== "foot") arrived = true;
    if (next === "foot") arrived = departing = false;
    if (next === "landed") begin("takeoff");
    if (!ground(next) && before === "landed") { departing = true; arrived = false; begin("landing"); begin("quantum"); }
    if (next === "quantum" || next === "landing") departing = false;
    if (next === "mining") begin("mining");
  }

  window.DeckFlight = {
    PHASES, NAMES,
    // A layout was opened; its checklists, or none.
    load(layout) { lists = layout.checklists || []; },
    // Everything the PC last sent.
    update(nextStates, nextContext, nextFlight) {
      states = nextStates; context = nextContext; flight = nextFlight;
      const going = Boolean(flight && flight.qt === "traveling");
      if (going && !traveling) happened.jumped = Date.now();
      if (!going && traveling) happened.arrived = Date.now();
      // Lining up again after a jump starts the quantum list over.
      if (!quantum && states.quantum && since(happened.arrived, { id: "quantum" })) begin("quantum");
      traveling = going;
      quantum = Boolean(states.quantum);
      enter(gamePhase());
    },
    tapped(btn) { taps[actionOf(btn)] = Date.now(); },
    // The PC or the game turned a press down: it doesn't tick anything.
    refused(btn) { delete taps[actionOf(btn)]; },

    connected: () => Boolean(context),
    following: () => Boolean(gamePhase()) && !pinned,
    phase: current,
    // Tapping the phase the game is in goes back to following it.
    pin(p) { pinned = p === gamePhase() ? null : p; picked = null; },
    follow() { pinned = null; picked = null; },

    lists: () => lists,
    list: () => listById(picked || phaseList()) || lists[0] || null,
    // Picks a checklist, or starts the one showing over.
    pick(id) {
      if (this.list() && this.list().id === id) begin(id);
      picked = id;
    },
    status, open,
    // A tap on a step's box: skip it, or take that back.
    skip(step, list) {
      if (since(skips[step.id], list)) delete skips[step.id];
      else if (!status(step, list)) skips[step.id] = Date.now();
    },
    // The button to press next in this phase's checklist, or null.
    next() {
      const list = listById(phaseList()), step = list && open(list);
      return (step && step.button) || null;
    },

    // What matters in this phase, as [text, tone, ...values for the text].
    facts() {
      if (!context) return [["Not connected: pick your phase", ""]];
      const p = current(), on = (g) => Boolean(states[g]), out = [];
      const gear = () => out.push(on("gear") ? ["Gear down", p === "landing" ? "ok" : p === "landed" ? "" : "warn"] : ["Gear up", p === "landing" ? "warn" : ""]);
      const speed = () => flight && flight.speed !== undefined && out.push(["{0} m/s", "", flight.speed]);
      const master = () => (on("master-scm") || on("master-nav")) && out.push([on("master-nav") ? "NAV" : "SCM", ""]);
      if (p === "foot") out.push(["Out of the seat", ""]);
      if (p === "landed") {
        out.push(on("power") ? ["Powered", "ok"] : ["No power", "warn"]);
        gear();
        out.push(on("doors") ? ["Doors open", "warn"] : ["Doors closed", ""]);
      }
      if (p === "flight" || p === "landing") { master(); speed(); gear(); }
      if (p === "quantum" && flight) {
        if (flight.destination) out.push(["To {0}", "", flight.destination]);
        if (flight.eta !== undefined) out.push([`${Math.floor(flight.eta / 60)}:${String(flight.eta % 60).padStart(2, "0")}`, "ok"]);
        else out.push(["Lining up", ""]);
      }
      if (p === "combat" || p === "mining" || p === "salvage") {
        if (flight && flight.shields !== undefined) out.push(["Shields {0}%", flight.shields < 50 ? "warn" : "ok", flight.shields]);
        if (on("warn-hit")) out.push(["Hit", "bad"]);
        if (on("warn-misl")) out.push(["Missile incoming", "bad"]);
        if (p !== "combat") speed();
      }
      return out;
    },
  };
})();
