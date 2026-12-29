"use strict";

(() => {
  const art = window.ArcadeArt;
  const world = document.querySelector("#world");
  const viewport = document.querySelector("#viewport");
  const ctx = world.getContext("2d", { alpha: false });
  const radar = document.querySelector("#radar");
  const radarCtx = radar.getContext("2d");
  const score = document.querySelector("#score");
  const demolished = document.querySelector("#demolished");
  const threatName = document.querySelector("#threat-name");
  const threatPips = [...document.querySelectorAll("#threat-pips i")];
  const districtName = document.querySelector("#district");
  const lockWarning = document.querySelector("#lock-warning");
  const pauseButton = document.querySelector("#pause");
  const soundButton = document.querySelector("#sound");
  const pauseOverlay = document.querySelector("#pause-overlay");
  const resumeButton = document.querySelector("#resume");
  const controlButtons = [...document.querySelectorAll("[data-action]")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const height = 266;
  const ground = 240;
  const blockWidth = 672;
  const railHeight = 90;
  const railY = ground - railHeight;
  const railSpan = 152;
  const roadsideFire = 309;
  const districts = [
    { name: "市中心", styles: ["glassOffice", "office", "hotel", "clockTower", "bank", "glassOffice", "tower", "cinema", "diner"] },
    { name: "住宅區", styles: ["apartments", "apartments", "townhouse", "school", "mart", "diner", "garage"] },
    { name: "城市公園", styles: ["gazebo", "fountain", "greenhouse"] },
    { name: "透天厝區", styles: ["taiwanRow"] },
    { name: "廟口夜市", styles: ["taiwanTemple", "nightMarket", "taiwanRow"] },
    { name: "商業大道", styles: ["glassOffice", "mall", "arcade", "cinema", "tower", "bank", "mart", "gasStation"] },
    { name: "工業區", styles: ["petrochem", "oilTank", "manufacturing", "factory", "oilTank", "petrochem", "manufacturing", "gasStation"] },
    { name: "河畔街區", styles: ["warehouse", "lighthouse", "apartments", "diner", "warehouse", "cinema", "bank"] }
  ];
  const buildingHeights = {
    office: [105, 163], glassOffice: [154, 204], apartments: [146, 192], tower: [137, 181], factory: [70, 111],
    bank: [77, 103], diner: [53, 67], mart: [48, 63], cinema: [101, 126], gasStation: [51, 65], garage: [99, 135],
    oilTank: [58, 74], petrochem: [114, 148], manufacturing: [66, 82],
    hotel: [132, 172], clockTower: [144, 180], school: [68, 84], townhouse: [66, 84], taiwanRow: [68, 96],
    mall: [92, 118], arcade: [68, 84], warehouse: [66, 84], lighthouse: [128, 156],
    fountain: [44, 52], gazebo: [62, 72], greenhouse: [70, 84],
    taiwanTemple: [106, 120], nightMarket: [74, 86], construction: [130, 158], towerCrane: [176, 192]
  };
  const buildingWidths = {
    glassOffice: [88, 118], apartments: [102, 132],
    oilTank: [76, 94], petrochem: [88, 110], manufacturing: [94, 116],
    hotel: [82, 102], clockTower: [66, 78], school: [92, 110], townhouse: [84, 104], taiwanRow: [46, 54],
    mall: [98, 118], arcade: [78, 94], warehouse: [86, 104], lighthouse: [58, 68],
    fountain: [82, 94], gazebo: [78, 92], greenhouse: [96, 114],
    taiwanTemple: [114, 130], nightMarket: [98, 118], construction: [112, 128], towerCrane: [34, 34]
  };
  const levels = [
    { name: "警車", at: 0, lead: "police", interval: 5.8 },
    { name: "SWAT 特警", at: 1, lead: "swat", escort: "riotApc", interval: 5 },
    { name: "警用・黑鷹", at: 3, lead: "policeHeli", escort: "blackHawk", crew: "officer", interval: 4.6 },
    { name: "坦克・步兵", at: 5, lead: "tank", altLead: "mlrs", escort: "troopTruck", airEscort: "blackHawk", crew: "infantry", interval: 4.1 },
    { name: "武裝直升機", at: 8, lead: "gunship", escort: "blackHawk", altEscort: "mlrs", crew: "infantry", interval: 3.6 },
    { name: "F-16 戰機", at: 11, lead: "jet", interval: 3.1 }
  ];
  const unitSpecs = {
    police: { hp: 40, speed: 48, range: 101, halfWidth: 25, height: 19, vehicle: true },
    swat: { hp: 72, speed: 63, range: 118, halfWidth: 24, height: 24, vehicle: true, crew: "officer", seats: 4 },
    riotApc: { hp: 88, speed: 54, range: 138, attackRange: 185, halfWidth: 28, height: 24, vehicle: true },
    officer: { hp: 33, speed: 43, range: 86, halfWidth: 8, height: 18 },
    policeHeli: { hp: 66, speed: 58, range: 125, halfWidth: 25, height: 19, altitude: 119 },
    blackHawk: { hp: 96, speed: 74, range: 130, attackRange: 215, halfWidth: 30, height: 20, altitude: 124 },
    newsHeli: { hp: 52, speed: 66, range: 185, halfWidth: 25, height: 19, altitude: 136, civilian: true },
    tank: { hp: 125, speed: 31, range: 136, halfWidth: 24, height: 22, vehicle: true },
    mlrs: { hp: 98, speed: 42, range: 235, attackRange: 340, halfWidth: 30, height: 24, vehicle: true },
    troopTruck: { hp: 106, speed: 52, range: 155, halfWidth: 29, height: 25, vehicle: true, crew: "infantry", seats: 5 },
    infantry: { hp: 25, speed: 37, range: 75, halfWidth: 8, height: 18 },
    gunship: { hp: 110, speed: 68, range: 110, attackRange: 174, halfWidth: 26, height: 20, altitude: 133 },
    jet: { hp: 105, speed: 370, range: 100, attackRange: 420, halfWidth: 27, height: 17, altitude: 143 },
    sedan: { hp: 28, speed: 49, halfWidth: 21, height: 17, vehicle: true, civilian: true },
    hatchback: { hp: 24, speed: 57, halfWidth: 17, height: 18, vehicle: true, civilian: true },
    wagon: { hp: 34, speed: 38, halfWidth: 23, height: 19, vehicle: true, civilian: true },
    ambulance: { hp: 48, speed: 110, halfWidth: 25, height: 23, vehicle: true, civilian: true },
    policeBoat: { hp: 58, speed: 46, range: 96, attackRange: 245, halfWidth: 26, height: 18, boat: true },
    motorboat: { hp: 28, speed: 36, halfWidth: 20, height: 14, boat: true, civilian: true },
    fishingBoat: { hp: 40, speed: 24, halfWidth: 25, height: 20, boat: true, civilian: true }
  };
  const enemyPatterns = {
    policeHeli: ["heliGun"], blackHawk: ["blackHawkGun"], riotApc: ["waterJet"],
    tank: ["shell"], mlrs: ["mlrsRocket"],
    gunship: ["minigun", "missile"], jet: ["autocannon", "guided"], policeBoat: ["boatGun"]
  };
  const roofRiflePattern = ["roofRifle"];
  const roofRocketPattern = ["roofRifle", "rpg", "roofRifle"];
  const enemyWeapons = {
    sidearm: { rounds: 1, speed: 214, life: 1.7, flash: .08, rest: .85, jitter: .8 },
    roofRifle: { rounds: 3, cadence: .09, spread: .12, speed: 247, life: 1.85, flash: .084, rest: 1.36, jitter: .44 },
    heliGun: { rounds: 5, cadence: .105, spread: .12, speed: 228, life: 1.7, flash: .1, rest: 1.3 },
    blackHawkGun: { rounds: 7, cadence: .075, spread: .15, speed: 256, life: 1.75, flash: .085, rest: 1.05 },
    boatGun: { rounds: 3, cadence: .11, spread: .11, speed: 235, life: 1.85, flash: .09, rest: 1.25, jitter: .45 },
    waterJet: { rounds: 14, cadence: .055, spread: .08, speed: 248, life: 1.35, flash: .06, rest: .75 },
    minigun: { rounds: 15, cadence: .052, spread: .24, speed: 272, life: 1.6, flash: .075, rest: .65 },
    autocannon: { rounds: 9, cadence: .035, spread: .13, speed: 440, life: 1.5, flash: .075, rest: .18 },
    shell: { rounds: 1, warmup: .24, speed: 184, life: 2.4, flash: .19, impact: 16, rest: 2.1 },
    missile: { rounds: 1, warmup: .28, speed: 161, life: 2.8, flash: .16, impact: 21, rest: 1.45 },
    mlrsRocket: { rounds: 6, cadence: .14, warmup: .55, speed: 175, life: 3.3, flash: .14, impact: 19, rest: 2.6 },
    guided: { rounds: 1, warmup: .46, speed: 245, life: 2.9, flash: .16, impact: 23, rest: .7 },
    rpg: { rounds: 1, warmup: .48, speed: 153, life: 2.8, flash: .18, impact: 24, rest: 2.4 }
  };
  const enemySounds = {
    heliGun: { duration: .095, start: 170, end: 49, gain: .023, noise: .051, cutoff: 1100 },
    blackHawkGun: { duration: .09, start: 136, end: 42, gain: .03, noise: .064, cutoff: 1380 },
    boatGun: { duration: .095, start: 195, end: 54, gain: .028, noise: .056, cutoff: 1220 },
    waterJet: { duration: .08, start: 170, end: 115, gain: .005, noise: .038, cutoff: 1350 },
    minigun: { duration: .1, start: 101, end: 35, gain: .035, noise: .072, cutoff: 1500 },
    autocannon: { duration: .095, start: 244, end: 64, gain: .032, noise: .069, cutoff: 1760 },
    shell: { duration: .4, start: 115, end: 30, gain: .15, noise: .18, cutoff: 930 },
    missile: { duration: .34, start: 158, end: 71, gain: .056, noise: .1, cutoff: 1860 },
    lock: { duration: .34, start: 490, end: 860, gain: .037, noise: 0 },
    splash: { duration: .3, start: 140, end: 46, gain: .028, noise: .14, cutoff: 760 },
    megaExplosion: { duration: 1.25, start: 76, end: 17, gain: .25, noise: .29, cutoff: 760 }
  };
  const carModels = ["sedan", "hatchback", "wagon"];
  const boatModels = ["motorboat", "fishingBoat"];
  const bindings = new Map([
    ["KeyA", "left"], ["ArrowLeft", "left"], ["KeyD", "right"], ["ArrowRight", "right"],
    ["KeyW", "jump"], ["ArrowUp", "jump"], ["Space", "jump"],
    ["KeyJ", "missile"], ["KeyK", "flame"]
  ]);
  const keyboard = new Set();
  const pointers = new Map();
  const tapped = new Map();
  let aimPointer = null;
  let flamePointer = null;
  let width = 672;
  let paused = false;
  let muted = false;
  let audio = null;
  let noiseBuffer = null;
  let lastFrame = performance.now();
  let run;

  function resize() {
    width = Math.round(height * viewport.clientWidth / Math.max(1, viewport.clientHeight));
    world.width = width;
    world.height = height;
    ctx.imageSmoothingEnabled = false;
    if (run) run.camera = run.player.x - width * .41;
  }

  function makeBuilding(x, width, height, style, seed) {
    const maxHp = 105 + height * .7 + width * .23;
    const bridge = style === "overpass";
    const ramp = bridge ? art.bridgeRamp(width) : 0;
    const roof = ground - height;
    const occupants = bridge ? 0 : 2 + Math.floor(art.hash(seed + 13) * 2) + Number(height > 115);
    const parts = [{ left: x + ramp, top: roof, right: x + width - ramp, bottom: bridge ? roof + 15 : ground }];
    if (bridge) {
      for (const column of art.bridgeColumns(width)) {
        const top = ground - art.bridgeLift(column, width, height, ramp) + 10;
        parts.push({ left: x + column - 9, top, right: x + column + 9, bottom: ground });
      }
      for (let start = 0; start < ramp; start += 6) {
        const end = Math.min(ramp, start + 6);
        const top = ground - art.bridgeLift((start + end) / 2, width, height, ramp);
        const bottom = Math.min(ground, top + 14);
        parts.push({ left: x + start, top, right: x + end, bottom });
        parts.push({ left: x + width - end, top, right: x + width - start, bottom });
      }
    }
    return { x, width, height, style, seed, hp: maxHp, maxHp, occupants, ramp, parts, collapse: 0, destroyed: false };
  }

  function overlapsBuilding(building, left, right, top, bottom) {
    return building.hp > 0 && building.parts.some((part) =>
      part.left <= right && part.right >= left && part.top <= bottom && part.bottom >= top);
  }

  function districtOrderForCycle(cycle) {
    if (run.districtCycles.has(cycle)) return run.districtCycles.get(cycle);
    const pool = districts.slice();
    const seed = run.citySeed + cycle * 137.41;
    if (cycle === 0) {
      // Block 0 is always 市中心 (spawn), shuffle the other 7 districts randomly every new run!
      const rest = pool.slice(1);
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(art.hash(seed + i * 19.3) * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      const order = [pool[0], ...rest];
      run.districtCycles.set(cycle, order);
      return order;
    }
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(art.hash(seed + i * 23.7) * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    // Avoid repeating the exact same district across cycle boundaries.
    if (cycle > 0) {
      const prev = districtOrderForCycle(cycle - 1);
      if (pool[0] === prev[prev.length - 1]) [pool[0], pool[1]] = [pool[1], pool[0]];
    } else if (cycle < 0) {
      const next = districtOrderForCycle(cycle + 1);
      if (pool[pool.length - 1] === next[0]) [pool[pool.length - 1], pool[pool.length - 2]] = [pool[pool.length - 2], pool[pool.length - 1]];
    }
    run.districtCycles.set(cycle, pool);
    return pool;
  }

  function districtAt(index) {
    const len = districts.length;
    const cycle = Math.floor(index / len);
    const slot = ((index % len) + len) % len;
    return districtOrderForCycle(cycle)[slot];
  }

  function powerPoles(index, lamps) {
    const origin = index * blockWidth;
    const seed = run.citySeed + index * 71.17;
    const zones = index === 0 ? [[218, 229], [368, 393], [618, 627]] : [[68, 158], [218, 324], [380, 475], [536, 635]];
    const poles = [];
    for (let slot = 0; slot < zones.length; slot++) {
      const poleSeed = seed + slot * 15.7;
      if (index !== 0 && slot !== 1 && art.hash(poleSeed) < .32) continue;
      const [left, right] = zones[slot];
      let x = origin + Math.round(left + art.hash(poleSeed + 1) * (right - left));
      if (lamps.some((lamp) => Math.abs(lamp - x) < 13)) x += 24;
      poles.push({ x, height: 48 + Math.round(art.hash(poleSeed + 2) * 16), kind: "pole", hp: 40 });
    }
    return poles;
  }

  function makeTree(x, height, seed, autumn = false) {
    return { x: Math.round(x), height: Math.round(height), seed, autumn, hp: 22, kind: "tree" };
  }

  function streetTrees(index, obstacles, park, districtName) {
    const origin = index * blockWidth;
    const seed = run.citySeed + index * 59.12;
    const trees = [];
    const clear = (x) => !obstacles.some((nearby) => Math.abs(nearby - x) < 22) &&
      !trees.some((t) => Math.abs(t.x - x) < 28);

    if (districtName === "城市公園") {
      // Lush park grove with green & autumn-dusk trees.
      for (let i = 0; i < 8; i++) {
        const ts = seed + i * 19.7;
        const x = origin + 28 + i * 82 + Math.round((art.hash(ts + 1) - .5) * 32);
        if (!clear(x)) continue;
        trees.push(makeTree(x, 36 + art.hash(ts + 2) * 18, ts, art.hash(ts + 5) > .62));
      }
      return trees;
    }

    if (index === 0) {
      return [
        makeTree(200, 34, seed, false),
        makeTree(421, 38, seed + 7.4, true),
        makeTree(624, 33, seed + 14.1, false)
      ];
    }

    if (park) {
      // Neighborhood pocket park trees.
      for (let i = 0; i < 3; i++) {
        const ts = seed + 40 + i * 13.3;
        const x = park.left + 26 + i * ((park.right - park.left - 52) / 2);
        if (clear(x)) trees.push(makeTree(x, 34 + art.hash(ts + 2) * 14, ts, art.hash(ts + 4) > .65));
      }
    }

    if (districtName === "工業區" || districtName === "透天厝區" || districtName === "廟口夜市") {
      if (districtName === "廟口夜市") return trees;
      const chance = districtName === "透天厝區" ? .55 : .35;
      if (art.hash(seed + 2) < chance) {
        const x = origin + 120 + Math.round(art.hash(seed + 9) * 420);
        if (clear(x)) trees.push(makeTree(x, 26 + art.hash(seed + 3) * 10, seed + 9, districtName === "工業區"));
      }
      return trees;
    }

    // Occasional tree-lined boulevard (65% chance) vs sparse occasional sidewalk trees.
    const boulevard = art.hash(seed + 3.1) < .65;
    if (boulevard) {
      const autumnRow = art.hash(seed + 6.7) > .66;
      const spacing = 112 + Math.round(art.hash(seed + 8.2) * 32);
      for (let x = origin + 48; x < origin + blockWidth - 36; x += spacing) {
        const ts = seed + x * .13;
        const jitter = Math.round((art.hash(ts + 1) - .5) * 24);
        if (!clear(x + jitter)) continue;
        trees.push(makeTree(x + jitter, 32 + art.hash(ts + 2) * 16, ts, autumnRow || art.hash(ts + 4) > .82));
      }
    } else {
      const count = Math.floor(art.hash(seed + 3) * 3);
      for (let slot = 0; slot < count; slot++) {
        const ts = seed + slot * 22.3;
        const x = origin + 62 + slot * 296 + Math.round(art.hash(ts + 1) * 185);
        if (!clear(x)) continue;
        trees.push(makeTree(x, 28 + art.hash(ts + 2) * 15, ts, art.hash(ts + 5) > .72));
      }
    }
    return trees;
  }

  function pickStyle(styles, seed, avoid = null, noLighthouse = false) {
    const pool = styles.filter((s) => (!noLighthouse || s !== "lighthouse") && (styles.length < 2 || s !== avoid));
    const list = pool.length ? pool : styles;
    return list[Math.floor(art.hash(seed) * list.length)];
  }

  function styleSize(style, seed, maxWidth) {
    const [wLow, wHigh] = buildingWidths[style] || [69, 107];
    const [hLow, hHigh] = buildingHeights[style];
    const w = Math.min(maxWidth, Math.round(wLow + art.hash(seed + 3) * (wHigh - wLow)));
    const h = Math.round(hLow + art.hash(seed + 10) * (hHigh - hLow));
    return [w, h];
  }

  function makeTaiwanRowHouse(x, w, baseH, seed) {
    // ~58% chance of iconic Taiwanese illegal rooftop extension (頂樓加蓋).
    let addOn = null;
    if (art.hash(seed + 11.3) < .58) {
      const roll = art.hash(seed + 12.7);
      const type = roll < .45 ? 0 : roll < .75 ? 1 : 2;
      const height = 15 + Math.round(art.hash(seed + 13.9) * 6);
      const color = Math.floor(art.hash(seed + 15.1) * 3);
      const slope = art.hash(seed + 16.9) < .5 ? 1 : -1;
      addOn = { type, height, color, slope };
    }
    const b = makeBuilding(x, w, baseH + (addOn ? addOn.height : 0), "taiwanRow", seed);
    b.addOn = addOn;
    return b;
  }

  function addScooterRow(scooters, startX, count, seed, dir = 1) {
    for (let i = 0; i < count; i++) {
      scooters.push({
        x: Math.round(startX + i * 16), hp: 10, dir: art.hash(seed + i * 4.3) < .82 ? dir : -dir,
        seed: seed + i * 9.7, destroyedAt: 0, fallDirection: dir
      });
    }
  }

  function block(index) {
    if (run.blocks.has(index)) return run.blocks.get(index);
    const origin = index * blockWidth;
    const buildings = [];
    const lamps = [];
    const scooters = [];
    let bridge;
    let river;
    let park = null;
    let nightMarket = null;
    if (index === 0) {
      const landmark = "glassOffice";
      const landmarkW = 94;
      const landmarkH = 172;
      for (const [x, w, h, style] of [
        [4, landmarkW, landmarkH, landmark], [118, 86, 64, "diner"], [333, 77, 58, "gasStation"], [429, 85, 96, "bank"],
        [534, 83, 119, "cinema"], [631, 39, 54, "mart"]
      ]) {
        buildings.push(makeBuilding(x, w, h, style, x + 8));
      }
      lamps.push(103, 327, 412, 521);
    } else {
      const seed = run.citySeed * .17 + index * 83.13;
      const district = districtAt(index);
      const { styles } = district;
      let offset = 18 + art.hash(seed + 1) * 24;
      let lastStyle = null;
      let hasLighthouse = false;
      if (district.name === "城市公園") {
        // Dedicated urban park block with lawn hills, pond, gazebo, fountain & glass conservatory!
        park = {
          left: origin + 10, right: origin + blockWidth - 10, seed,
          gates: [origin + 156, origin + 362, origin + 530],
          benches: [origin + 188, origin + 332, origin + 506],
          lamps: [origin + 40, origin + 206, origin + 382, origin + 556, origin + 644],
          pond: { x: origin + 392, width: 118 }
        };
        const order = art.hash(seed + 7.1) < .5
          ? [["gazebo", 56], ["fountain", 238], ["greenhouse", 538]]
          : [["greenhouse", 46], ["fountain", 242], ["gazebo", 554]];
        for (const [slot, [style, relX]] of order.entries()) {
          const [w, h] = styleSize(style, seed + slot * 11, 116);
          buildings.push(makeBuilding(origin + relX, w, h, style, seed + slot * 13));
        }
        offset = blockWidth;
      } else if (district.name === "透天厝區") {
        // Connected weathered Taiwanese terraced row-houses (連棟透天厝) split by narrow alleys (巷口).
        const plans = [[4, 4, 4], [4, 5, 3], [3, 5, 4], [5, 3, 4]];
        const rows = plans[Math.floor(art.hash(seed + 2.7) * plans.length)];
        const alleyW = 24;
        const margin = 14;
        const usable = blockWidth - margin * 2 - alleyW * (rows.length - 1);
        const totalHouses = rows.reduce((sum, n) => sum + n, 0);
        const avgW = usable / totalHouses;
        let cursor = origin + margin;
        let houseIndex = 0;

        for (let r = 0; r < rows.length; r++) {
          const count = rows[r];
          // Each connected row shares a typical 3F or 4F baseline with minor organic variation.
          const rowStories = art.hash(seed + 17 + r * 5.3) < .54 ? 3 : 4;
          const rowBase = rowStories === 3 ? 72 : 90;
          for (let i = 0; i < count; i++) {
            const hSeed = seed + 31 + houseIndex * 19.37;
            const remain = totalHouses - houseIndex;
            const remainingAlleys = (rows.length - 1 - r) * alleyW;
            const targetRight = origin + blockWidth - margin - remainingAlleys;
            const rawW = Math.round(avgW + (art.hash(hSeed + 2.1) - .5) * 6);
            const w = remain === 1
              ? Math.max(44, Math.min(58, targetRight - cursor))
              : Math.max(45, Math.min(54, rawW));
            // Occasional individual house rebuilt 1 story taller/shorter inside the row.
            const storyShift = art.hash(hSeed + 4.9) < .2 ? (rowStories === 3 ? 16 : -16) : 0;
            const baseH = rowBase + storyShift + Math.round((art.hash(hSeed + 6.3) - .5) * 4);
            buildings.push(makeTaiwanRowHouse(cursor, w, baseH, hSeed));
            cursor += w; // Flush 0px gap for true connected 連棟 wall-to-wall row houses!
            houseIndex++;
          }
          if (r < rows.length - 1) {
            lamps.push(Math.round(cursor + alleyW / 2));
            cursor += alleyW;
          }
        }
        lamps.push(origin + 8, origin + blockWidth - 8);
        addScooterRow(scooters, origin + 258, 5, seed + 88, 1);
        offset = blockWidth;
      } else if (district.name === "廟口夜市") {
        // Taiwanese Temple-Front & Night Market District (台式廟宇 + 夜市牌樓 + 攤販群 + 燈籠串 + 整排機車)!
        nightMarket = { left: origin + 10, right: origin + blockWidth - 10, seed };
        buildings.push(
          makeTaiwanRowHouse(origin + 12, 48, 76, seed + 2.1),
          makeBuilding(origin + 72, 112, 82, "nightMarket", 1), // Archway variant (hash(1 + 1.4) < .52 -> verify!)
          makeBuilding(origin + 202, 126, 114, "taiwanTemple", seed + 5.4),
          makeBuilding(origin + 346, 118, 80, "nightMarket", 3), // Multi-stall neon variant
          makeBuilding(origin + 478, 114, 78, "nightMarket", 6), // Second festive stall cluster
          makeTaiwanRowHouse(origin + 608, 48, 80, seed + 8.7)
        );
        // Sidewalk rows of parked Taiwanese scooters (domino chain explosion!).
        addScooterRow(scooters, origin + 84, 6, seed + 31, 1);
        addScooterRow(scooters, origin + 486, 6, seed + 67, -1);
        lamps.push(origin + 66, origin + 338, origin + 600);
        offset = blockWidth;
      } else if (district.name === "河畔街區") {
        const leftPool = ["warehouse", "lighthouse", "apartments", "diner"];
        const rightPool = ["lighthouse", "warehouse", "apartments", "diner", "cinema"];
        const leftStyle = pickStyle(leftPool, seed + 2.3);
        const rightStyle = pickStyle(rightPool, seed + 6.7, leftStyle, leftStyle === "lighthouse");
        const [leftW, leftH] = styleSize(leftStyle, seed + 4, 104);
        const [rightW, rightH] = styleSize(rightStyle, seed + 8, 108);
        const bridgeX = origin + 132;
        const bridgeW = 408;
        bridge = makeBuilding(bridgeX, bridgeW, 50, "overpass", seed + 2);
        river = {
          left: bridgeX + 84, right: bridgeX + bridgeW - 84,
          waterY: ground + 4, bedY: ground + 13, bridge, index, populated: false, spawnWait: 7
        };
        bridge.river = river;
        const leftX = leftStyle === "lighthouse" ? origin + 106 - leftW : origin + 10;
        buildings.push(
          makeBuilding(leftX, leftW, leftH, leftStyle, seed + 3),
          bridge,
          makeBuilding(origin + 558, rightW, rightH, rightStyle, seed + 6)
        );
        lamps.push(origin + 120, origin + 550);
        offset = blockWidth;
      } else if (district.name === "工業區") {
        const withOverpass = Math.floor(index / districts.length) % 2 !== 0;
        const featured = ["oilTank", "petrochem", "manufacturing"];
        if (withOverpass) {
          bridge = makeBuilding(origin + 14, 284, 48, "overpass", seed + 2);
          buildings.push(bridge);
          lamps.push(origin + 6, origin + 306);
          offset = 316;
        }
        const shift = Math.floor(art.hash(seed + 5.1) * featured.length);
        for (let lot = 0; offset + 72 < blockWidth; lot++) {
          const lotSeed = seed + lot * 14.2;
          const style = lot < featured.length
            ? featured[(shift + lot) % featured.length]
            : pickStyle(styles, lotSeed + 1.9, lastStyle);
          const [w, h] = styleSize(style, lotSeed, blockWidth - offset - 10);
          buildings.push(makeBuilding(origin + Math.round(offset), w, h, style, lotSeed));
          lastStyle = style;
          const gap = 14 + art.hash(lotSeed + 26) * 24;
          if (offset + w + 8 < blockWidth) lamps.push(origin + offset + w + 8);
          offset += w + gap;
        }
      } else {
        // Large Construction Site & Towering Yellow Tower Crane in Commercial Avenue!
        const hasConstruction = district.name === "商業大道" && (Math.floor(index / districts.length) === 0 || art.hash(seed + 4.8) < .65);
        if (hasConstruction) {
          const siteH = 136 + Math.round(art.hash(seed + 5.2) * 20);
          const site = makeBuilding(origin + 16, 118, siteH, "construction", seed + 6.1);
          const craneH = 180 + Math.round(art.hash(seed + 7.3) * 12);
          const crane = makeBuilding(origin + 160, 34, craneH, "towerCrane", seed + 8.4);
          crane.craneDir = -1;
          crane.jibLen = 138;
          crane.neighbor = site;
          crane.hp = 125;
          crane.maxHp = 125;
          buildings.push(site, crane);
          lamps.push(origin + 214);
          offset = 228;
        }
        const pocketLot = !hasConstruction && (district.name === "住宅區" || district.name === "市中心") && art.hash(seed + 9.4) < .48 ? 2 : -1;
        for (let lot = 0; offset + 70 < blockWidth; lot++) {
          const lotSeed = seed + lot * 14.2;
          if (lot === pocketLot && offset + 168 < blockWidth) {
            const parkW = 158;
            const px = origin + Math.round(offset);
            park = {
              left: px, right: px + parkW, seed: lotSeed,
              gates: [px + Math.round(parkW / 2)],
              benches: [px + 34, px + parkW - 34],
              lamps: [px + 18, px + parkW - 18],
              pond: null
            };
            const feature = art.hash(lotSeed + 4) < .5 ? "fountain" : "gazebo";
            const [fw, fh] = styleSize(feature, lotSeed + 6, 86);
            buildings.push(makeBuilding(px + Math.round((parkW - fw) / 2), fw, fh, feature, lotSeed + 7));
            offset += parkW + 22;
            continue;
          }
          const style = pickStyle(styles, lotSeed + 1.7, lastStyle, hasLighthouse);
          if (style === "lighthouse") hasLighthouse = true;
          const [w, h] = styleSize(style, lotSeed, blockWidth - offset - 10);
          buildings.push(makeBuilding(origin + Math.round(offset), w, h, style, lotSeed));
          lastStyle = style;
          const gap = 18 + art.hash(lotSeed + 26) * 56;
          if (offset + w + 8 < blockWidth) lamps.push(origin + offset + w + 8);
          offset += w + gap;
        }
      }
    }
    const isFullPark = districtAt(index).name === "城市公園";
    const isTaiwanRow = districtAt(index).name === "透天厝區";
    const isNightMarket = districtAt(index).name === "廟口夜市";
    const signalPositions = index === 0 ? [103, 521] : (isFullPark || isNightMarket) ? [] : lamps.filter((_, slot) => slot === 1 || slot === 3);
    const signals = signalPositions.map((x, slot) => ({
      x: Math.round(x), height: 49, kind: "signal", hp: 32, arm: slot % 2 === 0 ? -1 : 1,
      phase: art.hash(x) * 8
    }));
    const signs = index === 0 ? [
      { x: 253, height: 106, width: 62, kind: "billboard", hp: 54 },
      { x: 463, height: 46, width: 28, kind: "roadSign", hp: 24 },
      { x: 606, height: 47, width: 28, kind: "roadSign", hp: 24 }
    ] : (isFullPark || isNightMarket) ? [] : isTaiwanRow ? [
      { x: origin + 218, height: 46, width: 28, kind: "roadSign", hp: 24 }
    ] : [
      { x: origin + 394 + Math.round(art.hash(origin + 3) * 138), height: 106, width: 62, kind: "billboard", hp: 54 },
      { x: origin + 157, height: 47, width: 28, kind: "roadSign", hp: 24 },
      { x: origin + 576, height: 46, width: 28, kind: "roadSign", hp: 24 }
    ];
    const clearOfBridge = (fixture) => !bridge || fixture.x < bridge.x - 8 || fixture.x > bridge.x + bridge.width + 8;
    const clearOfPark = (fixture) => !park || fixture.x < park.left - 4 || fixture.x > park.right + 4;
    const poles = (isFullPark || isNightMarket) ? [] : powerPoles(index, lamps).filter((p) => clearOfBridge(p) && clearOfPark(p));
    const filteredSigns = signs.filter((s) => clearOfBridge(s) && clearOfPark(s));
    const trees = streetTrees(index, [...lamps, ...poles.map((pole) => pole.x), ...filteredSigns.map((sign) => sign.x)],
      park, districtAt(index).name).filter(clearOfBridge);
    const result = {
      origin, buildings, bridge, river, park, nightMarket, scooters, lamps: lamps.filter((x) => !signalPositions.includes(x)),
      poles, signals, signs: filteredSigns, trees, wrecks: [], casualties: [], populated: false
    };
    run.blocks.set(index, result);
    return result;
  }

  function metroLineForCycle(cycle) {
    if (run.metroLines.has(cycle)) return run.metroLines.get(cycle);
    const seed = run.citySeed + cycle * 47.3;
    if (cycle !== 0 && art.hash(seed) > .74) {
      run.metroLines.set(cycle, null);
      return null;
    }
    const base = cycle * districts.length;
    const mrtOk = (name) => name === "市中心" || name === "住宅區" || name === "商業大道" || name === "工業區";

    // Dynamically find safe dry urban blocks in this shuffled cycle (avoiding Rivers, Park, Night Market, Row Houses & Cranes).
    const candidates = [];
    for (let slot = 0; slot < districts.length; slot++) {
      const idx = base + slot;
      const name = districtAt(idx).name;
      if (!mrtOk(name)) continue;
      const nextOk = slot + 1 < districts.length && mrtOk(districtAt(idx + 1).name) && districtAt(idx + 1).name !== "商業大道";
      if (nextOk && name !== "商業大道") {
        // 5-span (760px) elevated MRT crossing two consecutive dry urban blocks.
        candidates.push({ startX: Math.round(idx * blockWidth + 40 + art.hash(seed + slot * 7.1) * 240), middleSpans: 1 });
      } else if (nextOk && name === "商業大道") {
        // Starts past Commercial Avenue's left-half construction site/crane into the next dry urban block.
        candidates.push({ startX: Math.round(idx * blockWidth + 286 + art.hash(seed + slot * 7.1) * 90), middleSpans: 1 });
      } else if (name !== "商業大道") {
        // 4-span (608px) elevated MRT fitting cleanly inside a single 672px dry urban block!
        candidates.push({ startX: idx * blockWidth + 32, middleSpans: 0 });
      }
    }
    if (!candidates.length) {
      run.metroLines.set(cycle, null);
      return null;
    }
    const pick = candidates[Math.floor(art.hash(seed + 3.4) * candidates.length)];
    const { startX, middleSpans } = pick;

    // Build [rampLeft, station1, ...middleTrackSpans, station2, rampRight].
    const kinds = ["rampLeft", "station", ...Array(middleSpans).fill("track"), "station", "rampRight"];
    const spans = kinds.map((kind, slot) => {
      const rx = startX + slot * railSpan;
      const station = kind === "station";
      const maxHp = station ? 185 : 115;
      return {
        kind, station, slot, x: rx, width: railSpan, y: railY, pillarX: rx + railSpan / 2,
        overRiver: false, hp: maxHp, maxHp, collapse: 0, destroyed: false, seed: cycle * 71 + slot * 13
      };
    });
    const line = {
      cycle, startX, endX: startX + spans.length * railSpan, spans,
      trainWait: 2.3, trainCount: 0
    };
    run.metroLines.set(cycle, line);
    return line;
  }

  function metroLinesInRange(left, right) {
    const first = Math.floor(Math.floor(left / blockWidth) / districts.length) - 1;
    const last = Math.floor(Math.floor(right / blockWidth) / districts.length) + 1;
    const lines = [];
    for (let cycle = first; cycle <= last; cycle++) {
      const line = metroLineForCycle(cycle);
      if (line && line.endX > left && line.startX < right) lines.push(line);
    }
    return lines;
  }

  function railDeckY(rail, x) {
    if (rail.kind === "rampLeft") {
      const t = Math.max(0, Math.min(1, (x - (rail.x + 24)) / (rail.width - 24)));
      return ground - t * railHeight;
    }
    if (rail.kind === "rampRight") {
      const t = Math.max(0, Math.min(1, ((rail.x + rail.width - 24) - x) / (rail.width - 24)));
      return ground - t * railHeight;
    }
    return rail.y;
  }

  function railTiltAt(rail, x) {
    if (rail.kind === "rampLeft" && x > rail.x + 24 && x < rail.x + rail.width) {
      return -Math.atan2(railHeight, rail.width - 24);
    }
    if (rail.kind === "rampRight" && x > rail.x && x < rail.x + rail.width - 24) {
      return Math.atan2(railHeight, rail.width - 24);
    }
    return 0;
  }

  function spanAtOnLine(line, x) {
    if (x < line.startX || x >= line.endX) return null;
    const slot = Math.floor((x - line.startX) / railSpan);
    return line.spans[slot] || null;
  }

  function hasTrackOnLine(line, x) {
    const span = spanAtOnLine(line, x);
    return Boolean(span && span.hp > 0);
  }

  function around(left, right) {
    const nearby = [];
    const last = Math.floor(right / blockWidth);
    for (let index = Math.floor(left / blockWidth); index <= last; index++) nearby.push(block(index));
    return nearby;
  }

  function onBridge(bridge, x) {
    return x > bridge.x && x < bridge.x + bridge.width;
  }

  function activeBridgeAt(x) {
    const { bridge } = block(Math.floor(x / blockWidth));
    return bridge && bridge.hp > 0 && onBridge(bridge, x) ? bridge : null;
  }

  function riverAt(x) {
    const { river } = block(Math.floor(x / blockWidth));
    return river && x > river.left && x < river.right ? river : null;
  }

  function overlapsRail(rail, left, right, top, bottom) {
    if (rail.hp <= 0) return false;
    if (rail.kind === "rampLeft" || rail.kind === "rampRight") {
      if (rail.x > right || rail.x + rail.width < left) return false;
      const sampleX = Math.max(rail.x, Math.min(rail.x + rail.width, (left + right) / 2));
      const deckY = railDeckY(rail, sampleX);
      const hitsRamp = deckY - 6 <= bottom && deckY + 12 >= top;
      const hitsPier = rail.pillarX - 9 <= right && rail.pillarX + 9 >= left && railDeckY(rail, rail.pillarX) <= bottom && ground >= top;
      return hitsRamp || hitsPier;
    }
    const deckTop = rail.station ? rail.y - 28 : rail.y - 5;
    const hitsDeck = rail.x <= right && rail.x + rail.width >= left && deckTop <= bottom && rail.y + 12 >= top;
    const hitsPillar = rail.pillarX - 10 <= right && rail.pillarX + 10 >= left && rail.y + 10 <= bottom && ground >= top;
    return hitsDeck || hitsPillar;
  }

  function openRiverNear(x, pad = 0) {
    for (const chunk of around(x - pad, x + pad)) {
      const river = chunk.river;
      if (river && river.bridge.hp <= 0 && x > river.left - pad && x < river.right + pad) return river;
    }
    return null;
  }

  function riverDepthAt(river, x) {
    const edge = Math.min(x - river.left, river.right - x);
    if (edge <= 0) return 0;
    return (river.bedY - ground) * Math.min(1, edge / 18);
  }

  function surfaceHeight(x, canWade = false) {
    const bridge = activeBridgeAt(x);
    if (bridge) return ground - art.bridgeLift(x - bridge.x, bridge.width, bridge.height, bridge.ramp);
    if (canWade) {
      const river = riverAt(x);
      if (river) return ground + riverDepthAt(river, x);
    }
    return ground;
  }

  function roadHeight(x) {
    return surfaceHeight(x, false);
  }

  function roadTilt(x, halfWheelbase, canWade = false) {
    const left = surfaceHeight(x - halfWheelbase, canWade);
    const right = surfaceHeight(x + halfWheelbase, canWade);
    return Math.atan2(right - left, halfWheelbase * 2);
  }

  function clampToRiverBank(fromX, toX, pad) {
    const river = openRiverNear(toX, pad);
    if (!river) return { x: toX, blocked: null };
    const mid = (river.left + river.right) / 2;
    return { x: fromX <= mid ? river.left - pad : river.right + pad, blocked: river };
  }

  function safeGroundSpawn(entry, dir) {
    const river = openRiverNear(entry, 34);
    if (!river) return entry;
    return dir < 0 ? river.right + 36 : river.left - 36;
  }

  function alignBoat(unit) {
    unit.y = unit.river.waterY + (unit.civilian ? 2 : 4) + Math.sin(run.clock * 3.4 + unit.seed) * 1.2;
    unit.roadTilt = Math.cos(run.clock * 3.4 + unit.seed) * .04;
  }

  function alignGroundUnit(unit) {
    if (!unit.vehicle) {
      unit.y = roadHeight(unit.x) + unit.lane;
      return;
    }
    const halfWheelbase = unit.halfWidth * .56;
    const rear = roadHeight(unit.x - halfWheelbase);
    const front = roadHeight(unit.x + halfWheelbase);
    unit.y = (rear + front) / 2 + unit.lane;
    unit.roadTilt = Math.atan2(front - rear, halfWheelbase * 2);
  }

  function clearInput() {
    keyboard.clear();
    pointers.clear();
    tapped.clear();
    aimPointer = null;
    flamePointer = null;
    for (const button of controlButtons) button.classList.remove("pressed");
    if (run) run.firing = false;
  }

  function restart() {
    run = {
      player: { x: 275, y: 0, floor: 0, vx: 0, vy: 0, facing: 1, step: 0, recoil: 0, hit: 0 },
      camera: 275 - width * .41,
      blocks: new Map(),
      districtCycles: new Map(),
      metroLines: new Map(),
      citySeed: Math.random() * 10000,
      units: [],
      people: [],
      roadblocks: [],
      trains: [],
      shots: [],
      returnFire: [],
      crashes: [],
      particles: [],
      blasts: [],
      secondaryBlasts: [],
      craneLoads: [],
      scooterChain: [],
      collapsing: new Set(),
      collapsingRails: new Set(),
      burning: new Set(),
      evacuating: new Set(),
      clock: 0,
      score: 0,
      demolished: 0,
      level: 0,
      spawn: 6.5,
      spawnCount: 0,
      roofDelay: 0,
      roofTeams: 0,
      blackHawkDrops: 0,
      newsWait: 6.5,
      trafficSpawn: 2.6,
      trafficCount: 0,
      ambulanceWait: 3.8 + Math.random() * 1.8,
      missileWait: 0,
      flameWait: 0,
      flameSoundWait: 0,
      firing: false,
      shake: 0,
      flash: 0,
      district: null
    };
    run.units.push(
      createUnit("police", 395, -1),
      { ...createUnit("sedan", 213, 1), speed: 0 },
      createUnit("wagon", 451, 1),
      createUnit("hatchback", 557, -1)
    );
    clearInput();
    setPaused(false);
    lockWarning.hidden = true;
    updateHud();
  }

  function updateHud() {
    score.value = String(Math.floor(run.score)).padStart(6, "0");
    demolished.value = String(run.demolished).padStart(2, "0");
    threatName.value = levels[run.level].name;
    threatPips.forEach((pip, index) => pip.classList.toggle("active", index <= run.level));
  }

  function setPaused(next) {
    paused = next;
    pauseOverlay.hidden = !paused;
    pauseButton.setAttribute("aria-pressed", String(paused));
    const label = paused ? "繼續遊戲" : "暫停遊戲";
    pauseButton.setAttribute("aria-label", label);
    pauseButton.title = label + "（P）";
    drawIcon(pauseButton.querySelector("canvas"), paused ? "play" : "pause");
    if (paused) {
      clearInput();
      resumeButton.focus({ preventScroll: true });
    } else if (document.activeElement === resumeButton) {
      pauseButton.focus({ preventScroll: true });
    }
  }

  function drawIcon(canvas, name = canvas.dataset.icon) {
    art.icon(canvas, name, getComputedStyle(canvas).color);
  }

  function unlockAudio() {
    if (muted) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!audio) {
        audio = new Audio();
        noiseBuffer = audio.createBuffer(1, Math.floor(audio.sampleRate * .5), audio.sampleRate);
        const samples = noiseBuffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      }
      if (audio.state === "suspended") audio.resume().catch(() => {});
    } catch {
      audio = null;
    }
  }

  function jetFlybySound() {
    if (!audio || muted || audio.state !== "running" || !noiseBuffer) return;
    const now = audio.currentTime;
    const duration = 1.35;

    // Doppler jet turbine whine dropping in pitch as it screams overhead.
    const whine = audio.createOscillator();
    whine.type = "sawtooth";
    whine.frequency.setValueAtTime(360, now);
    whine.frequency.exponentialRampToValueAtTime(118, now + duration);
    const whineFilter = audio.createBiquadFilter();
    whineFilter.type = "bandpass";
    whineFilter.frequency.setValueAtTime(620, now);
    whineFilter.frequency.exponentialRampToValueAtTime(220, now + duration);
    const whineGain = audio.createGain();
    whineGain.gain.setValueAtTime(.002, now);
    whineGain.gain.linearRampToValueAtTime(.026, now + .48);
    whineGain.gain.exponentialRampToValueAtTime(.001, now + duration);
    whine.connect(whineFilter).connect(whineGain).connect(audio.destination);
    whine.start(now);
    whine.stop(now + duration);

    // Sweeping supersonic afterburner roar (lowpass swells up then plunges into deep rumble).
    const roar = audio.createBufferSource();
    roar.buffer = noiseBuffer;
    roar.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(2350, now + .46);
    filter.frequency.exponentialRampToValueAtTime(175, now + duration);
    const gain = audio.createGain();
    gain.gain.setValueAtTime(.01, now);
    gain.gain.linearRampToValueAtTime(.19, now + .48);
    gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    roar.connect(filter).connect(gain).connect(audio.destination);
    roar.start(now);
    roar.stop(now + duration);
  }

  function collapseStartSound(style, height, duration) {
    if (!audio || muted || audio.state !== "running" || !noiseBuffer) return;
    const now = audio.currentTime;
    const glassy = style === "glassOffice" || style === "greenhouse" || style === "mall" || style === "office" || style === "tower" || style === "bank";
    const scale = Math.min(1.4, .75 + height / 180);

    // 1. Sharp structural crack / glass shatter onset.
    const snap = audio.createBufferSource();
    snap.buffer = noiseBuffer;
    const snapFilter = audio.createBiquadFilter();
    snapFilter.type = "highpass";
    snapFilter.frequency.setValueAtTime(glassy ? 2600 : 1400, now);
    const snapGain = audio.createGain();
    snapGain.gain.setValueAtTime((glassy ? .11 : .09) * scale, now);
    snapGain.gain.exponentialRampToValueAtTime(.001, now + (glassy ? .32 : .22));
    snap.connect(snapFilter).connect(snapGain).connect(audio.destination);
    snap.start(now);
    snap.stop(now + .34);

    if (glassy) {
      for (const [delay, freq] of [[0, 1950], [.05, 2720], [.11, 2280]]) {
        const ping = audio.createOscillator();
        ping.type = "triangle";
        ping.frequency.setValueAtTime(freq, now + delay);
        ping.frequency.exponentialRampToValueAtTime(freq * .58, now + delay + .14);
        const pg = audio.createGain();
        pg.gain.setValueAtTime(.022, now + delay);
        pg.gain.exponentialRampToValueAtTime(.001, now + delay + .14);
        ping.connect(pg).connect(audio.destination);
        ping.start(now + delay);
        ping.stop(now + delay + .15);
      }
    }

    // 2. Rolling low-frequency structural crumbling rumble matching collapse duration.
    const rumbleDur = Math.max(.55, duration * .92);
    const rumble = audio.createBufferSource();
    rumble.buffer = noiseBuffer;
    rumble.loop = true;
    const rumbleFilter = audio.createBiquadFilter();
    rumbleFilter.type = "bandpass";
    rumbleFilter.Q.value = 1.2;
    rumbleFilter.frequency.setValueAtTime(160, now);
    rumbleFilter.frequency.linearRampToValueAtTime(360, now + rumbleDur * .35);
    rumbleFilter.frequency.exponentialRampToValueAtTime(95, now + rumbleDur);
    const rumbleGain = audio.createGain();
    rumbleGain.gain.setValueAtTime(.02, now);
    rumbleGain.gain.linearRampToValueAtTime(.14 * scale, now + .14);
    rumbleGain.gain.exponentialRampToValueAtTime(.001, now + rumbleDur);
    rumble.connect(rumbleFilter).connect(rumbleGain).connect(audio.destination);
    rumble.start(now);
    rumble.stop(now + rumbleDur);
  }

  function collapseThudSound(height) {
    if (!audio || muted || audio.state !== "running" || !noiseBuffer) return;
    const now = audio.currentTime;
    const scale = Math.min(1.45, .75 + height / 150);

    // 3. Heavy ground-slam sub-bass thump + dust-wave whoosh.
    const sub = audio.createOscillator();
    sub.type = "triangle";
    sub.frequency.setValueAtTime(72, now);
    sub.frequency.exponentialRampToValueAtTime(21, now + .46);
    const subGain = audio.createGain();
    subGain.gain.setValueAtTime(.19 * scale, now);
    subGain.gain.exponentialRampToValueAtTime(.001, now + .46);
    sub.connect(subGain).connect(audio.destination);
    sub.start(now);
    sub.stop(now + .48);

    const whoosh = audio.createBufferSource();
    whoosh.buffer = noiseBuffer;
    whoosh.loop = true;
    const wf = audio.createBiquadFilter();
    wf.type = "lowpass";
    wf.frequency.setValueAtTime(520, now);
    wf.frequency.exponentialRampToValueAtTime(85, now + .62);
    const wg = audio.createGain();
    wg.gain.setValueAtTime(.16 * scale, now);
    wg.gain.exponentialRampToValueAtTime(.001, now + .62);
    whoosh.connect(wf).connect(wg).connect(audio.destination);
    whoosh.start(now);
    whoosh.stop(now + .64);
  }

  function effect(type) {
    if (!audio || muted || audio.state !== "running") return;
    const now = audio.currentTime;
    const large = type === "largeExplosion" || type === "megaExplosion";
    const blast = large || type === "blast" || type === "collapse";
    const flame = type === "fire";
    const sound = enemySounds[type];
    const duration = sound?.duration ?? (large ? .72 : type === "collapse" ? .44 : blast ? .27 : flame ? .14 : .12);
    const gain = audio.createGain();
    const tone = audio.createOscillator();
    tone.type = blast || type === "shell" || type === "lock" ? "triangle" : "square";
    tone.frequency.setValueAtTime(sound?.start ?? (blast ? 95 : flame ? 51 : 270), now);
    tone.frequency.exponentialRampToValueAtTime(sound?.end ?? (blast ? 32 : flame ? 38 : 65), now + duration);
    gain.gain.setValueAtTime(sound?.gain ?? (large ? .17 : blast ? .11 : flame ? .014 : .035), now);
    gain.gain.exponentialRampToValueAtTime(.001, now + duration);
    tone.connect(gain).connect(audio.destination);
    tone.start(now);
    tone.stop(now + duration);
    if (sound?.noise === 0) return;

    const sand = audio.createBufferSource();
    sand.buffer = noiseBuffer;
    sand.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(sound?.cutoff ?? (blast ? 940 : flame ? 560 : 1600), now);
    filter.frequency.exponentialRampToValueAtTime(130, now + duration);
    const volume = audio.createGain();
    volume.gain.setValueAtTime(sound?.noise ?? (blast ? .18 : flame ? .10 : .055), now);
    volume.gain.exponentialRampToValueAtTime(.001, now + duration);
    sand.connect(filter).connect(volume).connect(audio.destination);
    sand.start(now);
    sand.stop(now + duration);
  }

  function active(action) {
    for (const code of keyboard) if (bindings.get(code) === action) return true;
    for (const pointer of pointers.values()) if (pointer === action) return true;
    return (tapped.get(action) || 0) > run.clock;
  }

  function hookControls() {
    document.addEventListener("keydown", (event) => {
      if ((event.code === "KeyP" || event.code === "Escape") && !event.repeat) {
        event.preventDefault();
        setPaused(!paused);
        return;
      }
      if (!bindings.has(event.code) || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.code === "Space" && event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      if (paused) return;
      unlockAudio();
      keyboard.add(event.code);
      if (!event.repeat) tapped.set(bindings.get(event.code), run.clock + .06);
    });
    document.addEventListener("keyup", (event) => keyboard.delete(event.code));
    window.addEventListener("blur", clearInput);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearInput();
    });

    for (const button of controlButtons) {
      button.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || paused) return;
        event.preventDefault();
        unlockAudio();
        button.setPointerCapture(event.pointerId);
        const action = button.dataset.action;
        pointers.set(event.pointerId, action);
        tapped.set(action, run.clock + .08);
      });
      for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
        button.addEventListener(event, (pointer) => pointers.delete(pointer.pointerId));
      }
      button.addEventListener("click", (event) => {
        if (event.detail !== 0 || paused) return;
        unlockAudio();
        tapped.set(button.dataset.action, run.clock + .13);
      });
    }

    world.addEventListener("contextmenu", (event) => event.preventDefault());
    world.addEventListener("pointerdown", (event) => {
      if (paused || event.pointerType === "touch") return;
      if (event.button === 0) {
        unlockAudio();
        world.setPointerCapture(event.pointerId);
        aimPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
        if (run.missileWait <= 0) launchMissile();
      } else if (event.button === 2) {
        event.preventDefault();
        unlockAudio();
        world.setPointerCapture(event.pointerId);
        flamePointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }
    });
    world.addEventListener("pointermove", (event) => {
      if (aimPointer?.id === event.pointerId) {
        aimPointer.x = event.clientX;
        aimPointer.y = event.clientY;
      }
      if (flamePointer?.id === event.pointerId) {
        flamePointer.x = event.clientX;
        flamePointer.y = event.clientY;
      }
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
      world.addEventListener(event, (pointer) => {
        if (aimPointer?.id === pointer.pointerId) aimPointer = null;
        if (flamePointer?.id === pointer.pointerId) flamePointer = null;
      });
    }

    pauseButton.addEventListener("click", () => setPaused(!paused));
    resumeButton.addEventListener("click", () => setPaused(false));
    document.querySelector("#restart").addEventListener("click", restart);
    soundButton.addEventListener("click", () => {
      muted = !muted;
      if (!muted) unlockAudio();
      const label = muted ? "開啟音效" : "關閉音效";
      soundButton.setAttribute("aria-label", label);
      soundButton.title = label;
      soundButton.setAttribute("aria-pressed", String(muted));
      drawIcon(soundButton.querySelector("canvas"), muted ? "muted" : "sound");
    });
  }

  function createUnit(type, x, dir) {
    const spec = unitSpecs[type];
    const lane = spec.civilian ? (dir > 0 ? 6 : 1) : 0;
    const unit = {
      ...spec, type, x, y: ground - (spec.altitude || 0), dir, lane,
      transport: spec.crew ? { remaining: spec.seats, phase: "approach", wait: 0 } : null,
      shootWait: type === "jet" ? .3 : .9 + Math.random() * 1.1, volley: 0, age: 0, seed: Math.random() * 20
    };
    if (!spec.altitude && !spec.boat) alignGroundUnit(unit);
    return unit;
  }

  function createBoat(type, river, x, dir) {
    const unit = createUnit(type, x, dir);
    unit.river = river;
    alignBoat(unit);
    return unit;
  }

  function populateRiver(river) {
    const span = river.right - river.left;
    if (river.index === 1) {
      run.units.push(
        createBoat("motorboat", river, river.left + span * .28, 1),
        createBoat("policeBoat", river, river.left + span * .68, -1)
      );
      return;
    }
    const roll = art.hash(river.index * 31.7 + run.citySeed);
    const civilianType = boatModels[Math.abs(river.index) % boatModels.length];
    if (roll < .55) {
      run.units.push(
        createBoat(civilianType, river, river.left + span * .28, 1),
        createBoat("policeBoat", river, river.left + span * .72, -1)
      );
    } else if (roll < .8) {
      run.units.push(
        createBoat("motorboat", river, river.left + span * .3, 1),
        createBoat("fishingBoat", river, river.left + span * .7, -1)
      );
    } else {
      run.units.push(
        createBoat("policeBoat", river, river.left + span * .27, 1),
        createBoat("policeBoat", river, river.left + span * .73, -1)
      );
    }
  }

  function updateRivers(dt, chunks) {
    for (const chunk of chunks) {
      const river = chunk.river;
      if (!river) continue;
      if (!river.populated) {
        river.populated = true;
        populateRiver(river);
        continue;
      }
      const nearScreen = river.right > run.camera - 140 && river.left < run.camera + width + 140;
      if (!nearScreen) continue;
      const boats = run.units.filter((unit) => unit.hp > 0 && unit.river === river);
      if (boats.length > 0) {
        river.spawnWait = 8 + Math.random() * 4;
        continue;
      }
      river.spawnWait -= dt;
      if (river.spawnWait <= 0) {
        const type = Math.random() < .58 ? "policeBoat" : boatModels[Math.floor(Math.random() * boatModels.length)];
        const fromLeft = Math.random() < .5;
        const margin = unitSpecs[type].halfWidth + 10;
        const x = fromLeft ? river.left + margin : river.right - margin;
        run.units.push(createBoat(type, river, x, fromLeft ? 1 : -1));
        waterSplash(x, river.waterY, 8, false);
        river.spawnWait = 10 + Math.random() * 5;
      }
    }
  }

  function createBlackHawk(entry, direction, crew) {
    const unit = createUnit("blackHawk", entry, direction);
    const playerX = run.player.x;
    const dropIndex = run.blackHawkDrops++;
    const preferRoof = dropIndex % 3 !== 1;
    const roofCount = (b) => run.units.filter((u) => u.hp > 0 && (u.roof === b || u.rappel?.building === b)).length;
    const roofCandidates = around(run.camera - 20, run.camera + width + 20)
      .flatMap((chunk) => chunk.buildings)
      .filter((b) => b.hp > 0 && b.height <= 176 && roofCount(b) < 2)
      .map((building) => ({
        building,
        posts: art.roofPosts(building).filter((x) => x > run.camera + 18 && x < run.camera + width - 18 &&
          Math.abs(x - playerX) > 36 && Math.abs(x - playerX) < 320)
      }))
      .filter(({ posts }) => posts.length >= 1)
      .sort((a, b) => roofCount(a.building) - roofCount(b.building) ||
        Math.abs(a.posts[Math.floor(a.posts.length / 2)] - playerX) -
        Math.abs(b.posts[Math.floor(b.posts.length / 2)] - playerX));

    if (preferRoof && roofCandidates.length) {
      const { building, posts } = roofCandidates[0];
      const center = posts[Math.floor(posts.length / 2)];
      const targetY = ground - building.height;
      const slots = posts.length >= 3 ? [posts[0], center, posts[posts.length - 1]]
        : posts.length === 2 ? [posts[0], posts[1]] : [center, center + 12];
      unit.airDrop = {
        crew, mode: "roof", phase: "approach", building, posts: slots,
        dropX: center, targetY, hoverY: Math.max(30, targetY - 46),
        remaining: slots.length, total: slots.length, wait: .3, ropeLength: 0, overwatch: 9.5
      };
    } else {
      const side = direction < 0 ? 1 : -1;
      let dropX = playerX + side * (118 + Math.random() * 68);
      const river = riverAt(dropX);
      if (river) {
        dropX = Math.abs(dropX - river.left) < Math.abs(dropX - river.right) ? river.left - 36 : river.right + 36;
      }
      const targetY = roadHeight(dropX);
      unit.airDrop = {
        crew, mode: "ground", phase: "approach", building: null, posts: [],
        dropX, targetY, hoverY: Math.max(58, targetY - 92),
        remaining: 4, total: 4, wait: .3, ropeLength: 0, overwatch: 9.5
      };
    }
    unit.y = Math.min(unit.y, unit.airDrop.hoverY);
    return unit;
  }

  function spawnRoadblock(x, dir) {
    if (riverAt(x) || activeBridgeAt(x)) return;
    if (run.roadblocks.some((rb) => rb.hp > 0 && Math.abs(rb.x - x) < 88)) return;
    if (run.roadblocks.length >= 6) run.roadblocks.shift();
    run.roadblocks.push({ x, y: ground, hp: 36, dir, seed: Math.random() * 20 });
    smoke(x, ground - 2, 3, 12);
  }

  function smashRoadblock(rb, direction = 1) {
    if (rb.hp <= 0) return;
    rb.hp = 0;
    run.score += 60;
    const colors = ["#e6ae53", "#e66c45", "#f5e9dc", "#3a3247"];
    for (let i = 0; i < 16; i++) {
      particle(rb.x + (Math.random() - .5) * 24, rb.y - 6,
        direction * (32 + Math.random() * 95) + (Math.random() - .5) * 45,
        -35 - Math.random() * 88, 2 + Math.random() * 3, .28 + Math.random() * .55,
        colors[i % colors.length], "debris");
    }
    smoke(rb.x, rb.y - 5, 4, 14);
    run.shake = Math.max(run.shake, 1.8);
    effect("blast");
    updateHud();
  }

  function spawnEnemies() {
    const wave = run.spawnCount++;
    const support = run.level > 0 && wave % 2 !== 0;
    const rank = support ? Math.floor(wave / 2) % run.level : run.level;
    const { lead, altLead, escort, altEscort, airEscort, crew: levelCrew } = levels[rank];
    const direction = wave % 4 === 3 ? 1 : -1;
    let entry = direction < 0 ? run.camera + width + 28 : run.camera - 28;
    run.spawn = levels[run.level].interval;
    const alternate = Math.floor(wave / 2) % 2 === 1;
    const chosenLead = altLead && alternate ? altLead : lead;
    if (canDispatch(chosenLead)) {
      const leadEntry = unitSpecs[chosenLead].altitude ? entry : safeGroundSpawn(entry, direction);
      if (chosenLead === "jet") {
        const jetEntry = direction < 0 ? run.camera + width + 48 : run.camera - 48;
        const leadJet = createUnit("jet", jetEntry, direction);
        leadJet.altitude = 154;
        leadJet.y = ground - leadJet.altitude;
        leadJet.shootWait = .08;
        leadJet.formationLead = true;
        const wingman = createUnit("jet", jetEntry - direction * 64, direction);
        wingman.altitude = 134;
        wingman.y = ground - wingman.altitude;
        wingman.formationLag = .16;
        wingman.shootWait = .12;
        wingman.volley = 1;
        run.units.push(leadJet, wingman);
      } else {
        run.units.push(createUnit(chosenLead, leadEntry, direction));
      }
    }
    const chosenEscort = airEscort && alternate ? airEscort
      : altEscort && alternate ? altEscort : escort;
    if (chosenEscort && canDispatch(chosenEscort)) {
      if (chosenEscort === "blackHawk") {
        const bhCrew = levelCrew || (run.level >= 3 ? "infantry" : "officer");
        run.units.push(createBlackHawk(entry - 32 * direction, direction, bhCrew));
      } else {
        const escortEntry = unitSpecs[chosenEscort].altitude
          ? entry - 45 * direction : safeGroundSpawn(entry - 45 * direction, direction);
        run.units.push(createUnit(chosenEscort, escortEntry, direction));
      }
    }
    const crew = unitSpecs[chosenLead].crew || unitSpecs[chosenEscort]?.crew;
    if (crew) dispatchRoofTeam(crew);
  }

  function dispatchRoofTeam(type) {
    if (run.roofDelay > 0) {
      run.roofDelay--;
      return;
    }
    const posted = run.units.filter((unit) => unit.roof && unit.hp > 0);
    if (posted.length >= 4) return;

    const playerX = run.player.x;
    const candidates = around(run.camera, run.camera + width).flatMap((chunk) => chunk.buildings)
      .filter((b) => b.hp > 0 && !posted.some((unit) => unit.roof === b))
      .map((building) => ({
        building,
        posts: art.roofPosts(building).filter((x) => x > run.camera + 9 && x < run.camera + width - 9 &&
          Math.abs(x - playerX) < 288 && Math.abs(x - playerX) > 30)
      }))
      .filter(({ posts }) => posts.length)
      .sort((a, b) => Math.abs(a.posts[0] - playerX) - Math.abs(b.posts[0] - playerX));
    if (!candidates.length) return;

    const { building, posts } = candidates[Math.floor(Math.random() * Math.min(2, candidates.length))];
    const rocket = run.roofTeams++ % 2 === 0;
    const positions = posts.length > 1 && posted.length < 3 ? [posts[0], posts[posts.length - 1]] : [posts[0]];
    for (const [index, x] of positions.entries()) {
      const unit = createUnit(type, x, Math.sign(playerX - x));
      unit.y = ground - building.height;
      unit.roof = building;
      unit.roofRocket = rocket && index === positions.length - 1;
      unit.attackRange = 304;
      unit.shootWait = .45 + index * .4;
      run.units.push(unit);
    }
    run.roofDelay = 1 + Math.floor(Math.random() * 2);
  }

  function canDispatch(type) {
    const { crew, seats } = unitSpecs[type];
    const count = run.units.filter((unit) => unit.type === type && unit.hp > 0).length;
    if (type === "jet" || type === "blackHawk" || type === "mlrs" || type === "riotApc") return count === 0;
    if (count >= 2) return false;
    if (!crew) return true;
    const squad = run.units.filter((unit) => unit.type === crew && unit.hp > 0).length;
    return squad < seats * 3;
  }

  function spawnTraffic() {
    const model = carModels[run.trafficCount % carModels.length];
    const direction = run.trafficCount % 3 === 1 ? 1 : -1;
    const rawEntry = direction < 0 ? run.camera + width + 28 : run.camera - 28;
    const entry = safeGroundSpawn(rawEntry, direction);
    run.units.push(createUnit(model, entry, direction));
    run.trafficCount++;
    run.trafficSpawn = 2.5 + Math.random() * 1.4;
  }

  function pedestrian(x, direction, emerging = 0) {
    const seed = Math.random();
    const lane = Math.floor(seed * 3) - 1;
    const floor = roadHeight(x) + lane;
    return {
      x, y: floor, floor, dir: direction, seed, lane,
      pace: 12 + seed * 10, step: seed * 6, turnIn: 1.8 + seed * 4,
      panic: 0, alert: 0, emerging, airborne: false, vx: 0, vy: 0, angle: 0
    };
  }

  function populateCrowd(chunks) {
    for (const chunk of chunks) {
      if (chunk.populated) continue;
      chunk.populated = true;
      if (chunk.origin === 0) {
        for (const [index, x] of [77, 156, 233, 352, 420, 484, 572, 641].entries()) {
          run.people.push(pedestrian(x, index % 2 === 0 ? -1 : 1));
        }
      } else {
        const count = (chunk.park && chunk.park.pond) || chunk.nightMarket ? 7 : 5;
        const step = Math.floor(600 / count);
        for (let i = 0; i < count; i++) {
          const offset = 34 + i * step + art.hash(chunk.origin + i * 19 + run.citySeed) * 62;
          run.people.push(pedestrian(chunk.origin + offset, i % 2 === 0 ? 1 : -1));
        }
      }
    }
  }

  function frighten(person, sourceX) {
    if (person.airborne) return;
    if (person.panic <= 0) person.alert = .6;
    person.dir = Math.sign(person.x - sourceX) || person.dir;
    person.panic = 2.9 + person.seed;
  }

  function alarmCrowd(x, radius) {
    for (const person of run.people) {
      if (Math.abs(person.x - x) < radius) frighten(person, x);
    }
  }

  function launchPedestrian(person, sourceX, force = 1) {
    if (person.airborne) return;
    frighten(person, sourceX);
    person.airborne = true;
    person.angle = 0;
    person.vx = person.dir * (75 + person.seed * 43) * force;
    person.vy = -(102 + person.seed * 34) * force;
  }

  function leaveCasualty(person) {
    person.y = person.floor;
    person.airborne = false;
    person.downed = true;
    person.emerging = 0;
    block(Math.floor(person.x / blockWidth)).casualties.push(person);
  }

  function updateEvacuations(dt) {
    for (const building of run.evacuating) {
      if (building.hp <= 0) {
        run.evacuating.delete(building);
        continue;
      }
      building.exitIn -= dt;
      if (building.exitIn > 0) continue;

      const exit = art.entrance(building);
      const direction = building.occupants % 2 === 0 ? -1 : 1;
      const person = pedestrian(exit, direction, .16);
      frighten(person, exit - direction);
      run.people.push(person);
      building.occupants--;
      building.exitIn = .24 + Math.random() * .12;
      if (building.occupants === 0) run.evacuating.delete(building);
    }
  }

  function updateCrowd(dt) {
    run.people = run.people.filter((person) => {
      if (Math.abs(person.x - run.player.x) > width * 2 + 180) return false;
      person.alert = Math.max(0, person.alert - dt);
      person.emerging = Math.max(0, person.emerging - dt);
      if (person.airborne) {
        person.x += person.vx * dt;
        person.y += person.vy * dt;
        person.vy += 396 * dt;
        person.angle += person.dir * (7 + person.seed * 3) * dt;
        const river = openRiverNear(person.x, 0);
        if (river && person.y >= river.waterY && person.vy > 0) {
          waterSplash(person.x, river.waterY, 8, false);
          effect("splash");
          return false;
        }
        person.floor = roadHeight(person.x) + person.lane;
        if (person.y >= person.floor && person.vy > 0) {
          leaveCasualty(person);
          smoke(person.x, person.floor, 2, 5);
          return false;
        }
      } else {
        const speed = person.panic > 0 ? person.pace + 51 : person.pace;
        const moved = clampToRiverBank(person.x, person.x + person.dir * speed * dt, 8);
        person.x = moved.x;
        if (moved.blocked) person.dir *= -1;
        person.floor = roadHeight(person.x) + person.lane;
        person.y = person.floor;
        person.step += speed * dt / 3.6;
        if (person.panic > 0) {
          person.panic = Math.max(0, person.panic - dt);
        } else {
          person.turnIn -= dt;
          if (person.turnIn <= 0) {
            person.dir *= -1;
            person.turnIn = 2.6 + Math.random() * 4.3;
          }
        }
      }
      return true;
    });
  }

  function particle(x, y, vx, vy, size, life, color, kind, extra = null) {
    if (run.particles.length >= 820) return;
    const entry = { x, y, vx, vy, size, life, maxLife: life, color, kind };
    if (extra) Object.assign(entry, extra);
    run.particles.push(entry);
  }

  function spawnDustWall(cx, span, intensity = 1, pushDir = 0) {
    const count = Math.round((6 + span * .07) * intensity);
    for (let i = 0; i < count; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const bias = pushDir ? pushDir * (12 + Math.random() * 22) : 0;
      const spread = (Math.random() - .5) * span * .82;
      const vx = side * (24 + Math.random() * 68) * intensity + bias;
      const vy = -(4 + Math.random() * 18) * intensity;
      const size = (7 + Math.random() * 9) * (.8 + intensity * .18);
      particle(cx + spread, ground - 2 - Math.random() * 7, vx, vy, size,
        .52 + Math.random() * .62, "#6b4f62", "dust");
    }
  }

  function spawnBuildingChunks(b, x, y, count, pushDir = 0, includeHero = false) {
    const style = b.style;
    const glassy = style === "glassOffice" || style === "greenhouse" || style === "mall" || style === "bank" || style === "office" || style === "tower" || style === "hotel";
    const metal = style === "oilTank" || style === "petrochem" || style === "manufacturing" || style === "factory" || style === "warehouse" || style === "overpass";
    const signage = style === "diner" || style === "cinema" || style === "arcade" || style === "mart" || style === "gasStation";

    if (includeHero && style === "taiwanRow") {
      // Launch the iconic Taiwanese stainless steel water tower (不鏽鋼水塔) & rooftop tin sheets!
      const roofY = ground - b.height;
      const dir = pushDir || (Math.random() < .5 ? 1 : -1);
      particle(b.x + b.width * .5, roofY - 4, dir * (48 + Math.random() * 44), -(85 + Math.random() * 45),
        10, 1.85, "#cfd7dc", "chunk", { chunkType: "waterTower", angle: 0, spin: dir * 6.5, smoking: false });
      if (b.addOn) {
        const tinCols = [["#395956", "#64877d"], ["#784148", "#a66460"], ["#48586c", "#74889a"]];
        const [c1, c2] = tinCols[b.addOn.color % tinCols.length];
        for (let i = 0; i < 2; i++) {
          particle(b.x + b.width * (.3 + i * .4), roofY + 4, dir * (35 + Math.random() * 65) + (i - .5) * 35,
            -(65 + Math.random() * 55), 11, 1.55, c1, "chunk",
            { chunkType: "tinSheet", color2: c2, angle: Math.random() * 3, spin: (Math.random() - .5) * 14 });
        }
      }
      // Flying Taiwanese iron window cages (鐵窗框)!
      for (let i = 0; i < 2; i++) {
        particle(b.x + b.width * (.25 + i * .5), ground - b.height * (.35 + i * .3),
          dir * (38 + Math.random() * 55) + (Math.random() - .5) * 45, -(45 + Math.random() * 55),
          9, 1.5, i % 2 ? "#aba1a6" : "#425b5a", "chunk",
          { chunkType: "ironGrille", angle: Math.random() * 3, spin: (Math.random() - .5) * 12 });
      }
    }

    for (let i = 0; i < count; i++) {
      const r = Math.random();
      let chunkType = "concrete";
      let c1 = "#78606d";
      let c2 = "#c4a398";
      let smoking = false;

      if (style === "taiwanTemple") {
        if (r < .55) chunkType = "templeTile";
        else if (r < .78) { chunkType = "rebar"; c1 = "#c43f48"; }
      } else if (style === "towerCrane") {
        if (r < .72) chunkType = "craneTruss";
        else { chunkType = "rebar"; c1 = "#e6b14c"; }
      } else if (style === "construction") {
        if (r < .48) { chunkType = "rebar"; c1 = "#a6645e"; }
        else if (r < .74) { chunkType = "tinSheet"; c1 = "#2f6b5c"; c2 = "#7fa699"; }
      } else if (style === "nightMarket") {
        if (r < .52) { chunkType = "signChunk"; c1 = r < .26 ? "#c73a5c" : "#2d787a"; c2 = "#ffe6a3"; }
        else if (r < .76) { chunkType = "tinSheet"; c1 = "#c4444e"; c2 = "#f5d7b5"; }
      } else if (style === "taiwanRow") {
        if (r < .28) { chunkType = "ironGrille"; c1 = r < .14 ? "#aba1a6" : "#3f5958"; }
        else if (r < .54) { chunkType = "tinSheet"; c1 = r < .41 ? "#395956" : "#784148"; c2 = "#9aa6a0"; }
        else if (r < .70) { chunkType = "signChunk"; c1 = "#9e4852"; c2 = "#ffe3b0"; }
      } else if (glassy) {
        if (r < (style === "greenhouse" || style === "glassOffice" ? .68 : .42)) chunkType = "glass";
        else if (r < .68) { chunkType = "rebar"; c1 = "#9b8b9e"; }
      } else if (metal) {
        if (r < .42) { chunkType = "tinSheet"; c1 = "#6a5c72"; c2 = "#b89fa6"; smoking = style === "oilTank" || style === "petrochem"; }
        else if (r < .74) { chunkType = "rebar"; c1 = "#a88f96"; smoking = style === "oilTank"; }
        else { chunkType = "signChunk"; c1 = "#bd4b4e"; c2 = "#f2b878"; smoking = true; }
      } else if (signage) {
        if (r < .35) { chunkType = "signChunk"; c1 = "#ab4f69"; c2 = "#ffe3b2"; }
        else if (r < .58) chunkType = "glass";
      } else if (r < .32) {
        chunkType = "rebar";
      }

      const vx = pushDir * (22 + Math.random() * 72) + (Math.random() - .5) * 96;
      const vy = -(32 + Math.random() * 88);
      particle(x + (Math.random() - .5) * Math.min(48, b.width * .7), y + (Math.random() - .5) * 18,
        vx, vy, 7, 1.0 + Math.random() * .85, c1, "chunk", {
          chunkType, color2: c2, angle: Math.random() * 6.28,
          spin: (Math.random() - .5) * 14, smoking
        });
    }
  }

  function smoke(x, y, amount, size, dark = false) {
    for (let i = 0; i < amount; i++) {
      particle(x + (Math.random() - .5) * size, y + Math.random() * 5,
        (Math.random() - .37) * (dark ? 14 : 18), -(dark ? 18 : 8) - Math.random() * (dark ? 26 : 22),
        (dark ? 5 : 3) + Math.random() * size * .45, (dark ? 1.1 : .6) + Math.random() * 1.4,
        dark ? (i % 2 ? "#25172a" : "#3b253c") : "#3b243b", "smoke");
    }
  }

  function waterSplash(x, y, amount = 10, strong = false) {
    const colors = ["#e4f4f7", "#b5d9e2", "#7da9bd", "#ffe4c2"];
    for (let i = 0; i < amount; i++) {
      const vx = (Math.random() - .5) * (strong ? 110 : 62);
      const vy = -(34 + Math.random() * (strong ? 102 : 52));
      particle(x + (Math.random() - .5) * (strong ? 22 : 12), y, vx, vy,
        1 + Math.random() * (strong ? 3 : 2), .22 + Math.random() * .42,
        colors[i % colors.length], "splash");
    }
  }

  function burst(x, y, radius, strong = false) {
    const large = radius > 50;
    run.blasts.push({ x, y, radius, age: 0, life: large ? .79 : .48 });
    run.shake = Math.max(run.shake, strong ? 6 : 2.6);
    alarmCrowd(x, radius * 4 + 55);
    for (const person of run.people) {
      if (Math.hypot(person.x - x, person.y - 9 - y) < radius * 1.45 + 12) {
        launchPedestrian(person, x, large ? 1.35 : 1);
      }
    }
    const colors = ["#fff1bb", "#ffb358", "#ff7751", "#da4a59", "#7e4d58"];
    for (let i = 0; i < (strong ? 42 : 22); i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 27 + Math.random() * (strong ? 160 : 111);
      particle(x, y, Math.cos(a) * speed, Math.sin(a) * speed - 14,
        1 + Math.random() * (strong ? 5 : 3), .15 + Math.random() * .85, colors[i % colors.length], "debris");
    }
    smoke(x, y, strong ? 13 : 7, radius);
    effect(large ? "largeExplosion" : strong ? "collapse" : "blast");
  }

  function largeExplosion(x, y) {
    const radius = 112;
    burst(x, y, 64, true);
    run.shake = Math.max(run.shake, 11);
    for (let i = 0; i < 28; i++) {
      const offset = (Math.random() - .5) * 58;
      particle(x + offset, y - Math.random() * 18, offset * 2, -20 - Math.random() * 105,
        6 + Math.random() * 16, .44 + Math.random() * .52, "#ffdb93", "fire");
    }
    for (const unit of run.units) {
      const dx = unit.x - x;
      const centerY = unit.altitude ? unit.y : unit.y - unit.height / 2;
      const distance = Math.hypot(dx, centerY - y);
      if (unit.hp <= 0 || distance >= radius) continue;
      const force = 1 - distance / radius;
      const direction = Math.sign(dx) || unit.dir;
      unit.attack = null;
      unit.flash = null;
      if (unit.roof) leaveRoof(unit);
      unit.launch = {
        floor: unit.launch?.floor ?? unit.y,
        vx: direction * (83 + force * 99),
        vy: -104 - force * 86,
        angle: 0,
        damage: (unit.launch?.damage ?? 0) + 53 + force * 57
      };
    }
  }

  function megaExplosion(x, y, source) {
    const radius = 192;
    run.blasts.push({ x, y, radius: 108, age: 0, life: 1.22, mega: true });
    run.shake = Math.max(run.shake, 22);
    run.flash = Math.max(run.flash, .34);
    alarmCrowd(x, 420);
    effect("megaExplosion");

    for (const person of run.people) {
      if (Math.hypot(person.x - x, person.y - 9 - y) < 220) {
        launchPedestrian(person, x, 1.75);
      }
    }
    for (let i = 0; i < 56; i++) {
      const offset = (Math.random() - .5) * 96;
      particle(x + offset, y - Math.random() * 34, offset * 2.3, -45 - Math.random() * 175,
        8 + Math.random() * 22, .56 + Math.random() * .74, "#fff0ad", "fire");
    }
    const colors = ["#fff4c4", "#ffbd59", "#ff6e42", "#d93b4f", "#5e3346"];
    for (let i = 0; i < 54; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = 45 + Math.random() * 220;
      particle(x, y - 6, Math.cos(a) * speed, Math.sin(a) * speed - 40,
        2 + Math.random() * 6, .28 + Math.random() * 1.15, colors[i % colors.length], "debris");
    }
    smoke(x, y - 14, 26, 98);

    for (const unit of run.units) {
      const dx = unit.x - x;
      const centerY = unit.altitude ? unit.y : unit.y - unit.height / 2;
      const distance = Math.hypot(dx, centerY - y);
      if (unit.hp <= 0 || distance >= radius) continue;
      const force = 1 - distance / radius;
      const direction = Math.sign(dx) || unit.dir;
      unit.attack = null;
      unit.flash = null;
      if (unit.roof) leaveRoof(unit);
      unit.launch = {
        floor: unit.launch?.floor ?? unit.y,
        vx: direction * (120 + force * 145),
        vy: -148 - force * 120,
        angle: 0,
        damage: (unit.launch?.damage ?? 0) + 105 + force * 110
      };
    }

    const nearbyChunks = around(x - radius, x + radius);
    for (const chunk of nearbyChunks) {
      for (const fixture of [...chunk.poles, ...chunk.signals, ...chunk.signs]) {
        if (fixture.hp > 0 && Math.abs(fixture.x - x) < 175) {
          damageFixture(fixture, fixture.hp, Math.sign(fixture.x - x) || 1);
        }
      }
      for (const tree of chunk.trees) {
        if (tree.hp > 0 && Math.abs(tree.x - x) < 175) {
          damageTree(tree, tree.hp, Math.sign(tree.x - x) || 1, true);
        }
      }
      for (const s of chunk.scooters) {
        if (s.hp > 0 && Math.abs(s.x - x) < 175) {
          smashScooter(s, chunk, Math.sign(s.x - x) || 1);
        }
      }
      for (const building of chunk.buildings) {
        if (building === source || building.hp <= 0) continue;
        const dist = Math.max(building.x - x, 0, x - (building.x + building.width));
        if (dist < 145) {
          const hitX = Math.max(building.x, Math.min(building.x + building.width, x));
          damageBuilding(building, Math.round((1 - dist / 145) * 140 + 45), hitX, ground - 24,
            Math.sign(building.x + building.width / 2 - x) || 1);
        }
      }
    }

    for (const rb of run.roadblocks) {
      if (rb.hp > 0 && Math.abs(rb.x - x) < 175) smashRoadblock(rb, Math.sign(rb.x - x) || 1);
    }
    for (const line of metroLinesInRange(x - radius, x + radius)) {
      for (const rail of line.spans) {
        if (rail.hp <= 0) continue;
        const dist = Math.max(rail.x - x, 0, x - (rail.x + rail.width));
        if (dist < 160) damageRail(rail, 150, Math.max(rail.x, Math.min(rail.x + rail.width, x)), rail.y + 5);
      }
    }

    for (const [wait, dx, dy, r] of [
      [.14, -26, -18, 66], [.29, 28, -36, 72], [.46, -10, -56, 68], [.65, 18, -24, 60]
    ]) {
      run.secondaryBlasts.push({ wait, x: x + dx, y: y + dy, radius: r });
    }
  }

  function dropBridgeTraffic(bridge) {
    const river = bridge.river;
    for (const unit of run.units) {
      if (unit.hp <= 0 || unit.altitude || unit.boat || unit.launch || !onBridge(bridge, unit.x)) continue;
      const drop = ground + unit.lane - unit.y;
      const overRiver = river && unit.x > river.left - unit.halfWidth && unit.x < river.right + unit.halfWidth;
      if (drop < 3 && !overRiver) continue;
      unit.attack = null;
      unit.flash = null;
      unit.launch = {
        vx: unit.dir * Math.min(unit.speed, 49) * .65, vy: 0, angle: unit.roadTilt || 0,
        spin: unit.dir * 1.75, damage: Math.floor(Math.max(drop, 12) * .83)
      };
    }
    for (const person of run.people) {
      if (person.airborne || !onBridge(bridge, person.x)) continue;
      const overRiver = river && person.x > river.left && person.x < river.right;
      if (ground + person.lane - person.y < 4 && !overRiver) continue;
      launchPedestrian(person, bridge.x + bridge.width / 2, .35);
      person.vy = 0;
    }
    const chunk = block(Math.floor(bridge.x / blockWidth));
    if (river) {
      chunk.casualties = chunk.casualties.filter((person) => !(person.x > river.left && person.x < river.right));
      chunk.wrecks = chunk.wrecks.filter((wreck) => wreck.boat || !(wreck.x > river.left && wreck.x < river.right));
      for (let i = 0; i < 4; i++) {
        const sx = river.left + (river.right - river.left) * (.15 + i * .23);
        waterSplash(sx, river.waterY, 10, true);
      }
      effect("splash");
    }
    for (const person of chunk.casualties) {
      if (onBridge(bridge, person.x)) person.floor = person.y = ground + person.lane;
    }
    for (const wreck of chunk.wrecks) {
      if (!wreck.boat && onBridge(bridge, wreck.x)) wreck.y = ground;
    }
  }

  function collapseModeFor(b) {
    if (b.style === "overpass") return "bridge";
    if (b.style === "towerCrane") return "craneTopple";
    if (b.style === "clockTower" || b.style === "lighthouse" || b.style === "tower" || b.style === "petrochem" ||
        (b.height >= 125 && b.height / b.width >= 1.65)) return "topple";
    if (b.style === "taiwanRow" || b.style === "townhouse" || b.style === "diner" || b.style === "mart" ||
        b.style === "arcade" || b.style === "gasStation" || b.style === "oilTank" ||
        b.style === "greenhouse" || b.style === "gazebo" || b.style === "fountain" ||
        b.style === "nightMarket" || b.style === "taiwanTemple") return "burst";
    return "pancake";
  }

  function damageBuilding(building, damage, x, y, pushDir = 0) {
    if (building.hp <= 0) return;
    const dealt = Math.min(building.hp, damage);
    building.hp -= dealt;
    if (building.hp < .001) building.hp = 0;
    run.score += dealt * 2;
    if (building.hp === 0) {
      const mode = collapseModeFor(building);
      const center = building.x + building.width / 2;
      const fallDir = mode === "craneTopple" ? (building.craneDir || -1)
        : (pushDir || Math.sign(center - x) || (building.seed % 2 > 1 ? 1 : -1));
      const hitRatio = Math.max(.18, Math.min(.84, (ground - y) / Math.max(24, building.height)));
      building.collapse = .001;
      building.collapseMode = mode;
      building.collapseDuration = mode === "craneTopple" ? 1.45 : mode === "topple" ? 1.22 : mode === "pancake" ? 1.10 : mode === "bridge" ? .92 : .94;
      building.fallDir = fallDir;
      building.hitRatio = hitRatio;
      building.collapseStep = 0;
      if (building.burn > 0) building.smolder = 11;
      if (building.style === "towerCrane" && !building.loadDropped) {
        building.loadDropped = true;
        const loadPos = art.craneLoadPos(building, run.clock);
        run.craneLoads.push({
          x: loadPos.x, y: loadPos.y, vx: fallDir * 24, vy: 8,
          angle: 0, spin: fallDir * 1.45, life: 3
        });
      }
      run.collapsing.add(building);
      run.demolished++;
      run.score += 800;
      if (building.style === "overpass") dropBridgeTraffic(building);
      if (building.style === "fountain") {
        waterSplash(center, ground - 10, 22, true);
        effect("splash");
      }
      collapseStartSound(building.style, building.height, building.collapseDuration);
      spawnBuildingChunks(building, x, Math.min(ground - 12, Math.max(ground - building.height, y)), 8, fallDir, true);
      if (building.style === "oilTank") megaExplosion(center, ground - 28, building);
      else if (building.style === "gasStation" || building.style === "petrochem") {
        largeExplosion(center, ground - 23);
      } else burst(x, y, 29, true);

      const next = run.level + 1;
      if (next < levels.length && run.demolished >= levels[next].at) {
        run.level = next;
        run.spawnCount = 0;
        run.spawn = .15;
      }
    } else if (building.hp <= building.maxHp * .78 && building.occupants > 0 && !run.evacuating.has(building)) {
      building.exitIn = .1;
      run.evacuating.add(building);
    }
    updateHud();
  }

  function damageRail(rail, damage, x, y) {
    if (rail.hp <= 0) return;
    const dealt = Math.min(rail.hp, damage);
    rail.hp -= dealt;
    if (rail.hp < .001) rail.hp = 0;
    run.score += dealt * 2;
    if (rail.hp === 0) {
      rail.collapse = .001;
      run.collapsingRails.add(rail);
      run.demolished++;
      run.score += rail.station ? 1000 : 650;
      burst(x, rail.y + 5, 34, true);
      for (let i = 0; i < 12; i++) {
        particle(rail.x + Math.random() * rail.width, rail.y + 4, (Math.random() - .5) * 90,
          -20 - Math.random() * 60, 2 + Math.random() * 3, .35 + Math.random() * .6,
          i % 3 ? "#9c8999" : "#b5ecff", "debris");
      }
      if (rail.station && !rail.overRiver) {
        for (const dir of [-1, 1]) {
          const exit = rail.pillarX + 18;
          const person = pedestrian(exit, dir, .14);
          frighten(person, exit - dir);
          run.people.push(person);
        }
      }
      const next = run.level + 1;
      if (next < levels.length && run.demolished >= levels[next].at) {
        run.level = next;
        run.spawnCount = 0;
        run.spawn = .15;
      }
    }
    updateHud();
  }

  function spawnTrainOnLine(line) {
    let dir = line.trainCount % 2 === 0 ? 1 : -1;
    const leftOpen = line.spans[0].hp > 0;
    const rightOpen = line.spans[line.spans.length - 1].hp > 0;
    if (dir > 0 && !leftOpen) dir = -1;
    if (dir < 0 && !rightOpen) dir = 1;
    if ((dir > 0 && !leftOpen) || (dir < 0 && !rightOpen)) {
      line.trainWait = 6;
      return;
    }
    const entry = dir > 0 ? line.startX + 18 : line.endX - 18;
    const cars = [];
    for (let i = 0; i < 3; i++) {
      cars.push({
        index: i, x: entry - dir * i * 58, y: ground - 1, tilt: 0,
        vx: 0, vy: 0, angle: 0, spin: 0, dir,
        lead: i === 0, tail: i === 2, hp: 75,
        state: "rail", airborne: false, seed: Math.random() * 20
      });
    }
    run.trains.push({
      line, dir, speed: 128, stopWait: 0, stoppedAt: null, derailing: false, cars, trailIn: 0
    });
    line.trainCount++;
  }

  function derailCar(train, car, boostVy = -28) {
    if (car.state !== "rail") return;
    car.state = "airborne";
    car.airborne = true;
    const moving = Math.abs(train.speed) > 18;
    const spd = moving ? Math.max(92, Math.abs(train.speed) * 1.08) : 22;
    const slopeVy = car.tilt ? Math.sin(car.tilt) * train.dir * spd : 0;
    car.vx = train.dir * spd * (1 - car.index * .05);
    car.vy = moving ? Math.min(boostVy, slopeVy - 16) - Math.random() * 14 : 0;
    car.angle = car.tilt || 0;
    car.spin = train.dir * (1.25 + car.index * .22);
    train.derailing = true;
    for (let i = 0; i < 12; i++) {
      particle(car.x, car.y - 4, train.dir * (25 + Math.random() * 65), -20 - Math.random() * 65,
        2, .24 + Math.random() * .35, i % 2 ? "#aeeeff" : "#ffe09e", "spark");
    }
    smoke(car.x, car.y - 5, 4, 16);
    effect("blast");
  }

  function updateTrains(dt) {
    for (const line of metroLinesInRange(run.camera - 260, run.camera + width + 260)) {
      const activeOnLine = run.trains.some((t) => t.line === line && t.cars.some((c) => c.state === "rail"));
      if (activeOnLine) continue;
      line.trainWait -= dt;
      if (line.trainWait <= 0) {
        spawnTrainOnLine(line);
        line.trainWait = 6.5 + Math.random() * 3.5;
      }
    }
    run.trains = run.trains.filter((train) => {
      const line = train.line;
      const railCars = train.cars.filter((c) => c.state === "rail");
      if (railCars.length > 0) {
        const lead = railCars[0];
        if (train.derailing) {
          train.speed = Math.max(96, train.speed - 24 * dt);
          if (Math.random() < dt * 26) {
            particle(lead.x, lead.y - 1, -train.dir * 45, -18 - Math.random() * 25, 2, .22, "#ffe09e", "spark");
          }
        } else {
          if (train.stopWait > 0) {
            if (!train.stoppedAt || train.stoppedAt.hp <= 0) {
              train.stopWait = 0;
            } else {
              train.speed = Math.max(0, train.speed - 190 * dt);
              train.stopWait -= dt;
            }
          } else {
            const ahead = spanAtOnLine(line, lead.x + train.dir * 38);
            if (ahead && ahead.station && ahead.hp > 0 && train.stoppedAt !== ahead) {
              const stopX = ahead.x + ahead.width / 2 + train.dir * 32;
              const dist = (stopX - lead.x) * train.dir;
              if (dist <= 6 && dist >= -24) {
                train.speed = 0;
                train.stopWait = 1.8;
                train.stoppedAt = ahead;
              } else if (dist > 6 && dist < 85) {
                const desired = Math.max(26, dist * 1.6);
                train.speed += (desired - train.speed) * Math.min(1, dt * 5);
              } else {
                train.speed += (134 - train.speed) * Math.min(1, dt * 2.5);
              }
            } else {
              train.speed += (134 - train.speed) * Math.min(1, dt * 2.5);
            }
          }
        }
        for (const car of railCars) {
          car.x += train.dir * train.speed * dt;
          if ((train.dir > 0 && car.x > line.endX + 42) || (train.dir < 0 && car.x < line.startX - 42)) {
            car.state = "crashed";
            continue;
          }
          const span = spanAtOnLine(line, car.x);
          car.y = span ? railDeckY(span, car.x) - 1 : ground - 1;
          car.tilt = span ? railTiltAt(span, car.x) : 0;
          const insideOpenLine = car.x > line.startX + 26 && car.x < line.endX - 26;
          if (car.hp <= 0) {
            derailCar(train, car, -72);
          } else if (insideOpenLine && (!hasTrackOnLine(line, car.x + train.dir * 10) || !hasTrackOnLine(line, car.x))) {
            derailCar(train, car);
          }
        }
      }

      train.trailIn -= dt;
      const emitTrail = train.trailIn <= 0;
      if (emitTrail) train.trailIn = .045;
      for (const car of train.cars) {
        if (car.state !== "airborne") continue;
        car.x += car.vx * dt;
        car.y += car.vy * dt;
        car.vy += 350 * dt;
        car.angle += car.spin * dt;
        if (emitTrail) {
          smoke(car.x, car.y - 6, 2, 16);
          particle(car.x, car.y - 6, -car.vx * .2, -Math.random() * 30, 2, .32, "#ffb366", "spark");
        }
        const openRiver = openRiverNear(car.x, 0);
        const floor = openRiver ? openRiver.waterY : roadHeight(car.x);
        if (car.y >= floor - 3) {
          car.state = "crashed";
          largeExplosion(car.x, floor - (openRiver ? 12 : 18));
          if (openRiver) {
            waterSplash(car.x, openRiver.waterY, 28, true);
            effect("splash");
          } else {
            block(Math.floor(car.x / blockWidth)).wrecks.push({
              x: car.x, y: floor, dir: car.dir, type: "metroCar",
              halfWidth: 27, seed: car.seed, angle: car.angle, destroyedAt: run.clock
            });
          }
          run.score += 350;
          updateHud();
        }
      }
      train.cars = train.cars.filter((c) => c.state !== "crashed");
      if (!train.cars.length) return false;
      return train.cars.some((c) => Math.abs(c.x - run.player.x) < width * 2.2);
    });
  }

  function damageTree(tree, amount, direction, fiery = false) {
    if (tree.hp <= 0) return;
    tree.hp = Math.max(0, tree.hp - amount);
    if (tree.hp > 0) return;
    tree.destroyedAt = run.clock;
    tree.fallDirection = direction || 1;
    tree.burning = fiery;
    run.score += 50;
    const leaves = tree.autumn
      ? ["#d98d6c", "#bf6d5c", "#8f4e52", "#75535b"]
      : ["#8e966c", "#5e755b", "#4b6254", "#75535b"];
    const topY = ground - tree.height * .65;
    for (let i = 0; i < 14; i++) {
      particle(tree.x + (Math.random() - .5) * 16, topY + (Math.random() - .5) * 10,
        (Math.random() - .5) * 95 + (direction || 1) * 28, -28 - Math.random() * 62,
        2 + Math.random() * 2, .25 + Math.random() * .55, leaves[i % leaves.length], "debris");
    }
    smoke(tree.x, topY, 3, 10);
    effect("blast");
    updateHud();
  }

  function damageFixture(fixture, amount, direction) {
    if (fixture.hp <= 0) return;
    fixture.hp = Math.max(0, fixture.hp - amount);
    if (fixture.hp > 0) return;
    fixture.destroyedAt = run.clock;
    fixture.fallDirection = direction || 1;
    run.score += 100;
    const x = fixture.x + (fixture.arm || 0) * 12;
    const y = ground - fixture.height + 7;
    for (let i = 0; i < 16; i++) {
      const speed = (Math.random() - .5) * 125;
      particle(x, y, speed, -22 - Math.random() * 53, 1 + Math.random() * 2,
        .18 + Math.random() * .46, i % 3 ? "#ffe0a0" : "#a6cfff", "debris");
    }
    smoke(x, y, 5, 11);
    run.shake = Math.max(run.shake, 1.8);
    effect("blast");
    updateHud();
  }

  function fixturePanel(fixture) {
    if (fixture.kind === "signal") return { x: fixture.x + fixture.arm * 14, halfWidth: 6, height: 22 };
    if (fixture.width) {
      return { x: fixture.x, halfWidth: fixture.width / 2, height: fixture.kind === "billboard" ? 23 : 12 };
    }
    return null;
  }

  function damageUnit(unit, amount, stomped = false) {
    if (unit.hp <= 0) return;
    if (unit.launch) {
      unit.launch.damage += amount;
      return;
    }
    unit.hp = Math.max(0, unit.hp - amount);
    if (unit.hp > 0) return;
    const onFoot = unit.type === "infantry" || unit.type === "officer";
    const helicopter = unit.type === "policeHeli" || unit.type === "gunship" || unit.type === "blackHawk" || unit.type === "newsHeli";
    if (helicopter) {
      const { x, y, dir, type, halfWidth, seed, airDrop } = unit;
      run.crashes.push({
        x, y, dir, type, halfWidth, seed, crashing: true,
        airDrop: airDrop ? { crew: airDrop.crew } : null,
        spinPhase: 0, spinRate: 9.5 + (seed % 3) * 1.4,
        vx: dir * (26 + (seed % 10) * 1.6), vy: -18, age: 0, trailIn: 0
      });
      burst(x, y, 22);
    } else if (unit.boat) {
      const { x, dir, type, halfWidth, seed, river } = unit;
      block(Math.floor(x / blockWidth)).wrecks.push({
        x, y: river.waterY + 3, dir, type, halfWidth, seed, boat: true, destroyedAt: run.clock
      });
      waterSplash(x, river.waterY, 16, true);
      effect("splash");
    } else if (unit.vehicle) {
      const { x, y, dir, type, halfWidth, seed } = unit;
      block(Math.floor(x / blockWidth)).wrecks.push({ x, y, dir, type, halfWidth, seed, destroyedAt: run.clock });
      if (unit.type === "mlrs") {
        // Loaded rocket truck ammo cook-off detonation!
        largeExplosion(x, y - 14);
        for (let i = 0; i < 8; i++) {
          particle(x + (Math.random() - .5) * 18, y - 14, (Math.random() - .5) * 140,
            -90 - Math.random() * 140, 3, .45 + Math.random() * .4, "#ffe09e", "fire");
        }
      }
    } else if (onFoot) {
      const casualty = pedestrian(unit.x, unit.dir);
      casualty.lane = unit.lane;
      casualty.uniform = unit.type;
      if (unit.roof || unit.rappel) {
        casualty.y = unit.y;
        casualty.airborne = true;
        casualty.vx = unit.dir * 34;
        casualty.vy = -38;
        run.people.push(casualty);
      } else {
        casualty.floor = unit.y;
        leaveCasualty(casualty);
      }
    }
    if (!helicopter && unit.type !== "mlrs") {
      burst(unit.x, unit.y - (unit.vehicle || unit.boat ? 8 : 4), stomped ? 23 : onFoot ? 8 : 17, stomped);
    }
    run.score += unit.civilian ? 120 : onFoot ? 80 : unit.type === "mlrs" ? 380 : 260;
    updateHud();
  }

  function smashScooter(s, chunk, dir = 1) {
    if (s.hp <= 0) return;
    s.hp = 0;
    s.destroyedAt = run.clock;
    s.fallDirection = dir || 1;
    run.score += 80;
    burst(s.x, ground - 6, 14);
    for (let i = 0; i < 8; i++) {
      particle(s.x, ground - 5, dir * (20 + Math.random() * 55) + (Math.random() - .5) * 40,
        -24 - Math.random() * 58, 2, .24 + Math.random() * .4, i % 2 ? "#ffd98c" : "#ff7e57", "spark");
    }
    // Trigger rapid domino chain explosion down the sidewalk scooter row!
    for (const neighbor of chunk.scooters) {
      if (neighbor !== s && neighbor.hp > 0 && Math.abs(neighbor.x - s.x) <= 24) {
        const push = Math.sign(neighbor.x - s.x) || dir;
        run.scooterChain.push({ wait: .085, scooter: neighbor, chunk, dir: push });
      }
    }
    updateHud();
  }

  function updateCraneLoads(dt) {
    run.scooterChain = run.scooterChain.filter((item) => {
      item.wait -= dt;
      if (item.wait > 0) return true;
      smashScooter(item.scooter, item.chunk, item.dir);
      return false;
    });
    run.craneLoads = run.craneLoads.filter((load) => {
      load.life -= dt;
      if (load.life <= 0) return false;
      load.x += load.vx * dt;
      load.y += load.vy * dt;
      load.vy += 340 * dt;
      load.angle += load.spin * dt;
      if (Math.random() < dt * 20) {
        particle(load.x, load.y, -load.vx * .2, -20, 2, .25, "#ffe099", "spark");
      }
      // Heavy falling steel girder crushes any vehicles or roadblocks underneath!
      for (const unit of run.units) {
        if (unit.hp <= 0 || unit.altitude || unit.launch) continue;
        if (Math.abs(unit.x - load.x) < unit.halfWidth + 20 && Math.abs((unit.y - unit.height / 2) - load.y) < 18) {
          damageUnit(unit, 240);
          burst(unit.x, unit.y - 8, 28, true);
        }
      }
      for (const rb of run.roadblocks) {
        if (rb.hp > 0 && Math.abs(rb.x - load.x) < 34 && Math.abs(rb.y - 8 - load.y) < 16) {
          smashRoadblock(rb, Math.sign(load.vx) || 1);
        }
      }
      const openRiver = openRiverNear(load.x, 0);
      const floor = openRiver ? openRiver.waterY : roadHeight(load.x);
      if (load.y >= floor - 3) {
        if (openRiver) {
          waterSplash(load.x, openRiver.waterY, 26, true);
          effect("splash");
        } else {
          burst(load.x, floor - 6, 36, true);
          collapseThudSound(125);
          run.shake = Math.max(run.shake, 8.5);
          spawnDustWall(load.x, 54, .9, Math.sign(load.vx) || 0);
          for (let i = 0; i < 6; i++) {
            particle(load.x + (Math.random() - .5) * 26, floor - 6, (Math.random() - .5) * 110,
              -40 - Math.random() * 75, 7, 1.1, "#9c5f5d", "chunk",
              { chunkType: "rebar", angle: Math.random() * 6, spin: (Math.random() - .5) * 14 });
          }
          for (const chunk of around(load.x - 40, load.x + 40)) {
            for (const s of chunk.scooters) {
              if (s.hp > 0 && Math.abs(s.x - load.x) < 42) smashScooter(s, chunk, Math.sign(s.x - load.x) || 1);
            }
          }
        }
        return false;
      }
      return true;
    });
  }

  function stompVehicles() {
    const player = run.player;
    const feetY = ground + player.y;
    for (const chunk of around(player.x - 36, player.x + 36)) {
      for (const s of chunk.scooters) {
        if (s.hp > 0 && Math.abs(player.x - s.x) < 26 && feetY >= ground - 14 && feetY <= ground + 10) {
          smashScooter(s, chunk, Math.sign(player.vx) || player.facing);
        }
      }
    }
    for (const rb of run.roadblocks) {
      if (rb.hp > 0 && Math.abs(player.x - rb.x) < 35 && feetY >= rb.y - 18 && feetY <= rb.y + 10) {
        smashRoadblock(rb, Math.sign(player.vx) || player.facing);
      }
    }
    if (player.vy < 0) return;
    for (const unit of run.units) {
      if ((!unit.vehicle && !unit.boat) || unit.launch || unit.hp <= 0 || Math.abs(player.x - unit.x) >= unit.halfWidth + 23) continue;
      if (feetY >= unit.y - unit.height + 2 && feetY <= unit.y + 10) damageUnit(unit, unit.hp, true);
    }
  }

  function launchMissile() {
    const player = run.player;
    let angle = player.facing > 0 ? 0 : Math.PI;
    if (aimPointer) {
      const bounds = world.getBoundingClientRect();
      const targetX = run.camera + (aimPointer.x - bounds.left) * width / bounds.width;
      const targetY = (aimPointer.y - bounds.top) * height / bounds.height;
      player.facing = targetX >= player.x ? 1 : -1;
      const displacement = targetX - player.x - player.facing * 49;
      if (displacement * player.facing > 4) angle = Math.atan2(targetY - ground - player.y + 43, displacement);
      else angle = player.facing > 0 ? 0 : Math.PI;
    }
    const muzzleX = player.x + player.facing * 49;
    const muzzleY = ground + player.y - 43;
    const speed = 327;
    run.shots.push({ x: muzzleX, y: muzzleY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0 });
    run.missileWait = .31;
    player.recoil = .15;
    alarmCrowd(muzzleX, 143);
    effect("missile");
  }

  function igniteBuilding(b, hitX, hitY, power = .05) {
    if (b.hp <= 0 || b.style === "fountain") return;
    b.burn = Math.min(1, Math.max(.14, (b.burn || 0) + power));
    if (!b.flames) b.flames = [];
    const maxFlames = Math.min(8, Math.max(3, Math.floor(b.width / 16) + Math.floor(b.height / 38)));
    const rx = Math.max(8, Math.min(b.width - 8, hitX - b.x));
    const ry = Math.max(10, Math.min(b.height - 10, ground - hitY));
    const near = b.flames.some((f) => Math.hypot(f.rx - rx, f.ry - ry) < 16);
    if (!near && b.flames.length < maxFlames) {
      b.flames.push({ rx, ry, size: 11 + Math.random() * 6, seed: Math.random() * 60 });
    }
    if (b.spreadWait == null) b.spreadWait = 1.9 + Math.random() * .8;
    if (b.burnTick == null) b.burnTick = .22;
    run.burning.add(b);
    if (b.occupants > 0 && !run.evacuating.has(b)) {
      b.exitIn = .18;
      run.evacuating.add(b);
    }
    if (Math.random() < .45) smoke(b.x + rx, ground - ry - 6, 1, 10 + b.burn * 6, true);
  }

  function updateBurning(dt) {
    for (const b of run.burning) {
      if (b.hp <= 0) {
        if (b.destroyed) {
          b.smolder = Math.max(0, (b.smolder || 0) - dt);
          if (Math.random() < dt * 7) {
            const sx = b.x + b.width * (.15 + Math.random() * .7);
            smoke(sx, ground - 8, 1, 14, true);
            if (Math.random() < .45) {
              particle(sx, ground - 6, (Math.random() - .5) * 18, -28 - Math.random() * 24,
                1 + Math.random(), .45 + Math.random() * .45, "#ffa756", "spark");
            }
          }
          if (b.smolder <= 0) run.burning.delete(b);
        } else if (Math.random() < dt * 16) {
          smoke(b.x + Math.random() * b.width, ground - b.height * .4, 1, 16, true);
        }
        continue;
      }

      // Fire starts small, gradually intensifies into a roaring blaze, and spreads upward/across stories.
      const volatile = b.style === "gasStation" || b.style === "oilTank" || b.style === "petrochem";
      b.burn = Math.min(1, (b.burn || .14) + dt * (volatile ? .058 : .036));
      b.spreadWait -= dt;
      const maxFlames = Math.min(8, Math.max(3, Math.floor(b.width / 16) + Math.floor(b.height / 38)));
      if (b.spreadWait <= 0 && b.flames.length < maxFlames) {
        b.spreadWait = Math.max(1.05, 2.35 - b.burn * 1.15) + Math.random() * .6;
        const src = b.flames[Math.floor(Math.random() * b.flames.length)] || { rx: b.width / 2, ry: 22 };
        const rx = Math.max(8, Math.min(b.width - 8, src.rx + (Math.random() - .5) * Math.min(54, b.width * .72)));
        const ry = Math.max(10, Math.min(b.height - 10, src.ry + 8 + Math.random() * 26));
        if (!b.flames.some((f) => Math.hypot(f.rx - rx, f.ry - ry) < 13)) {
          b.flames.push({ rx, ry, size: 10 + Math.random() * 7, seed: Math.random() * 60 });
          smoke(b.x + rx, ground - ry - 6, 2, 12 + b.burn * 8, true);
          particle(b.x + rx, ground - ry - 4, (Math.random() - .5) * 32, -32 - Math.random() * 34,
            2, .45 + Math.random() * .4, "#ffd58a", "spark");
        }
      }

      // Emit rising dark fire smoke plumes & drifting orange embers scaling with fire size.
      for (const f of b.flames) {
        const fx = b.x + f.rx;
        const fy = ground - f.ry;
        if (Math.random() < dt * (2.6 + b.burn * 5.8)) {
          smoke(fx, fy - f.size * (.45 + b.burn * .5), 1, 10 + b.burn * 11, true);
        }
        if (Math.random() < dt * (1.4 + b.burn * 4.2)) {
          particle(fx + (Math.random() - .5) * 10, fy - f.size * .45,
            (Math.random() - .4) * 24, -34 - Math.random() * 38,
            1 + Math.random(), .45 + Math.random() * .55, Math.random() < .5 ? "#ffae57" : "#ffe299", "spark");
        }
      }

      // Progressive structural burn damage: gentle while fire is small, severe once a raging inferno!
      b.burnTick -= dt;
      if (b.burnTick <= 0) {
        b.burnTick = .22;
        const hot = b.flames[Math.floor(Math.random() * b.flames.length)];
        const fx = hot ? b.x + hot.rx : b.x + b.width / 2;
        const fy = hot ? ground - hot.ry : ground - b.height * .4;
        const dps = (1.5 + b.burn * b.burn * 14 + b.flames.length * 1.0) * (volatile ? 1.85 : 1);
        damageBuilding(b, dps * .22, fx, fy);
      }
    }
  }

  function flame(dt, buildings, fixtures, rails, trees) {
    const player = run.player;
    let pitch = 0;
    if (flamePointer) {
      const bounds = world.getBoundingClientRect();
      const targetX = run.camera + (flamePointer.x - bounds.left) * width / bounds.width;
      const targetY = (flamePointer.y - bounds.top) * height / bounds.height;
      player.facing = targetX >= player.x ? 1 : -1;
      const dx = Math.max(24, Math.abs(targetX - (player.x + player.facing * 48)));
      pitch = Math.max(-.58, Math.min(.36, Math.atan2(targetY - (ground + player.y - 43), dx)));
    }
    const muzzle = player.x + player.facing * 48;
    const y = ground + player.y - 43;
    const dirX = Math.cos(pitch) * player.facing;
    const dirY = Math.sin(pitch);
    const reach = 128;

    for (let i = 0; i < 6; i++) {
      const speed = 135 + Math.random() * 145;
      const spread = (Math.random() - .5) * .22;
      const a = pitch + spread;
      particle(muzzle, y + (Math.random() - .5) * 6,
        Math.cos(a) * player.facing * speed, Math.sin(a) * speed - 6,
        5 + Math.random() * 8, .26 + Math.random() * .26, "#ffdc8c", "fire");
    }
    if (Math.random() < .42) {
      const tipX = muzzle + dirX * (reach * .72);
      const tipY = y + dirY * (reach * .72);
      smoke(tipX, tipY, 1, 10, true);
      particle(tipX, tipY, dirX * 45 + (Math.random() - .5) * 28, -28 - Math.random() * 28,
        1 + Math.random(), .35 + Math.random() * .35, "#ffe099", "spark");
    }

    run.flameWait -= dt;
    run.flameSoundWait -= dt;
    if (run.flameSoundWait <= 0) {
      run.flameSoundWait = .12;
      effect("fire");
    }
    if (run.flameWait > 0) return;
    run.flameWait = .09;
    alarmCrowd(muzzle, 175);
    const tipX = muzzle + dirX * reach;
    const tipY = y + dirY * reach;
    const minX = Math.min(muzzle, tipX);
    const maxX = Math.max(muzzle, tipX);
    const minY = Math.min(y, tipY) - 16;
    const maxY = Math.max(y, tipY) + 16;
    const bridgeBelow = player.y > player.floor - 14 ? activeBridgeAt(player.x) : null;
    for (const b of buildings) {
      if (overlapsBuilding(b, minX, maxX, minY, maxY)) {
        const hitX = player.facing > 0 ? Math.max(muzzle, b.x + 8) : Math.min(muzzle, b.x + b.width - 8);
        const t = Math.max(0, Math.min(1, Math.abs(hitX - muzzle) / Math.max(1, reach)));
        const hitY = Math.max(ground - b.height + 8, Math.min(ground - 8, y + dirY * reach * t));
        damageBuilding(b, 1.5, hitX, hitY, player.facing);
        igniteBuilding(b, hitX, hitY, .048);
      } else if (b === bridgeBelow && b.x < maxX && b.x + b.width > minX) {
        const hitX = Math.max(b.x, Math.min(b.x + b.width, muzzle + player.facing * 24));
        const surface = roadHeight(hitX);
        damageBuilding(b, 1.5, hitX, surface - 2, player.facing);
        igniteBuilding(b, hitX, surface - 6, .045);
        particle(hitX, surface - 2, player.facing * 16, -35, 3, .22, "#ffbb77", "spark");
        smoke(hitX, surface - 1, 1, 6, true);
      }
    }
    for (const rail of rails) {
      if (overlapsRail(rail, minX, maxX, minY, maxY)) {
        damageRail(rail, 6, rail.pillarX, Math.min(y, rail.y + 8));
        smoke(rail.pillarX, rail.y + 4, 1, 9, true);
      }
    }
    for (const train of run.trains) {
      for (const car of train.cars) {
        if (car.state === "rail" && car.x + 27 > minX && car.x - 27 < maxX && car.y > minY - 18 && car.y < maxY + 18) {
          car.hp -= 20;
        }
      }
    }
    for (const fixture of fixtures) {
      const top = ground - fixture.height;
      const panel = fixturePanel(fixture);
      const postInReach = fixture.x + 3 > minX && fixture.x - 3 < maxX && maxY > top && minY < ground;
      const panelInReach = panel && panel.x + panel.halfWidth > minX && panel.x - panel.halfWidth < maxX &&
        maxY > top && minY < top + panel.height;
      if (postInReach || panelInReach) {
        damageFixture(fixture, 18, player.facing);
      }
    }
    for (const tree of trees) {
      if (tree.hp > 0 && tree.x + 12 > minX && tree.x - 12 < maxX && maxY > ground - tree.height && minY < ground) {
        damageTree(tree, 16, player.facing, true);
      }
    }
    for (const chunk of around(minX - 16, maxX + 16)) {
      for (const s of chunk.scooters) {
        if (s.hp > 0 && s.x + 8 > minX && s.x - 8 < maxX && maxY > ground - 16 && minY < ground) {
          smashScooter(s, chunk, player.facing);
        }
      }
    }
    for (const unit of run.units) {
      if (unit.x + unit.halfWidth > minX && unit.x - unit.halfWidth < maxX && unit.y > minY - 12 && unit.y - unit.height < maxY + 12) {
        if (!shieldedByCover(unit, player.x)) damageUnit(unit, 19);
      }
    }
    for (const rb of run.roadblocks) {
      if (rb.hp > 0 && rb.x + 20 > minX && rb.x - 20 < maxX && rb.y > minY - 10 && rb.y - 16 < maxY + 10) {
        smashRoadblock(rb, player.facing);
      }
    }
    for (const person of run.people) {
      if (person.x + 3 > minX && person.x - 3 < maxX && person.y > minY - 10 && person.y - 16 < maxY + 10) {
        launchPedestrian(person, muzzle);
      }
    }
  }

  function impact(shot, buildings, fixtures, rails, trees, target, hitUnit, hitFixture, hitRail, hitCar) {
    burst(shot.x, shot.y, 17);
    if (hitUnit) damageUnit(hitUnit, 80);
    if (hitCar) hitCar.hp -= 80;
    for (const rail of rails) {
      if (rail.hp <= 0) continue;
      if (rail === hitRail) {
        damageRail(rail, 95, shot.x, shot.y);
      } else if (overlapsRail(rail, shot.x - 36, shot.x + 36, shot.y - 36, shot.y + 36)) {
        damageRail(rail, 45, shot.x, shot.y);
      }
    }
    const shotDir = Math.sign(shot.vx) || run.player.facing;
    for (const b of buildings) {
      if (b === target) {
        damageBuilding(b, 100, shot.x, shot.y, shotDir);
        continue;
      }
      const nearby = b.parts.some((part) => {
        const dx = Math.max(part.left - shot.x, 0, shot.x - part.right);
        const dy = Math.max(part.top - shot.y, 0, shot.y - part.bottom);
        return Math.hypot(dx, dy) < 36;
      });
      if (nearby) damageBuilding(b, 43, shot.x, shot.y, Math.sign(b.x + b.width / 2 - shot.x) || shotDir);
    }
    for (const fixture of fixtures) {
      const dy = Math.max(ground - fixture.height - shot.y, 0, shot.y - ground);
      if (fixture === hitFixture || Math.hypot(fixture.x - shot.x, dy) < 29) {
        damageFixture(fixture, 60, Math.sign(fixture.x - shot.x) || Math.sign(shot.vx));
      }
    }
    for (const tree of trees) {
      const dy = Math.max(ground - tree.height - shot.y, 0, shot.y - ground);
      if (tree.hp > 0 && Math.hypot(tree.x - shot.x, dy) < 34) {
        damageTree(tree, 30, Math.sign(tree.x - shot.x) || Math.sign(shot.vx), true);
      }
    }
    for (const chunk of around(shot.x - 42, shot.x + 42)) {
      for (const s of chunk.scooters) {
        if (s.hp > 0 && Math.hypot(s.x - shot.x, ground - 6 - shot.y) < 38) {
          smashScooter(s, chunk, Math.sign(s.x - shot.x) || Math.sign(shot.vx));
        }
      }
    }
    for (const rb of run.roadblocks) {
      if (rb.hp > 0 && Math.hypot(rb.x - shot.x, rb.y - 8 - shot.y) < 38) {
        smashRoadblock(rb, Math.sign(rb.x - shot.x) || Math.sign(shot.vx));
      }
    }
    for (const unit of run.units) {
      if (unit !== hitUnit && Math.hypot(unit.x - shot.x, unit.y - 8 - shot.y) < 39) {
        if (!shieldedByCover(unit, run.player.x)) damageUnit(unit, 47);
      }
    }
  }

  function updateShots(dt, buildings, fixtures, rails, trees) {
    run.shots = run.shots.filter((shot) => {
      shot.age += dt;
      const previousX = shot.x;
      const previousY = shot.y;
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      if (shot.age > 2.2 || shot.y < -45) return false;
      if (Math.random() < .8) smoke(shot.x - shot.vx * .025, shot.y, 1, 5);
      const hitUnit = run.units.find((unit) => unit.hp > 0 &&
        Math.abs(unit.x - shot.x) < unit.halfWidth &&
        shot.y > unit.y - unit.height - 5 && shot.y < unit.y + 5);
      let hitCar = null;
      for (const train of run.trains) {
        hitCar = train.cars.find((car) => car.state === "rail" &&
          Math.abs(car.x - shot.x) < 28 && shot.y >= car.y - 20 && shot.y <= car.y + 3);
        if (hitCar) break;
      }
      const hitRail = rails.find((rail) => overlapsRail(rail, shot.x, shot.x, shot.y, shot.y));
      const target = buildings.find((b) => overlapsBuilding(b, shot.x, shot.x, shot.y, shot.y));
      const crosses = (x, top, bottom, halfWidth) => {
        const left = Math.min(previousX, shot.x) - halfWidth;
        const right = Math.max(previousX, shot.x) + halfWidth;
        if (x < left || x > right) return false;
        const fraction = shot.x === previousX ? 1 : Math.max(0, Math.min(1, (x - previousX) / (shot.x - previousX)));
        const y = previousY + (shot.y - previousY) * fraction;
        return y >= top && y <= bottom;
      };
      const hitFixture = fixtures.find((fixture) => {
        if (fixture.hp <= 0) return false;
        const top = ground - fixture.height;
        const panel = fixturePanel(fixture);
        return crosses(fixture.x, top, ground, 4) ||
          (panel && crosses(panel.x, top, top + panel.height, panel.halfWidth));
      });
      const hitPerson = run.people.some((person) => !person.airborne &&
        Math.abs(shot.x - person.x) < 5 && shot.y >= person.y - 16 && shot.y <= person.y);
      const river = riverAt(shot.x);
      const hitFloor = river ? river.waterY + 2 : ground;
      if (!hitUnit && !hitCar && !hitRail && !target && !hitFixture && !hitPerson && shot.y < hitFloor) return true;
      impact(shot, buildings, fixtures, rails, trees, target, hitUnit, hitFixture, hitRail, hitCar);
      if (river && !target && !hitRail && !hitFixture && shot.y >= river.waterY - 6) {
        waterSplash(shot.x, river.waterY, 14, true);
        effect("splash");
      }
      return false;
    });
  }

  function fireEnemyWeapon(unit, kind, weapon) {
    const player = run.player;
    const { x, y } = art.weaponOrigin(unit, kind);
    let angle = Math.atan2(ground + player.y - 38 - y, player.x - x) +
      (Math.random() - .5) * (weapon.spread || 0);
    let vx = Math.cos(angle) * weapon.speed;
    let vy = Math.sin(angle) * weapon.speed;
    let gravity = 0;
    if (kind === "mlrsRocket") {
      gravity = 175;
      const dx = player.x - x;
      const dy = ground + player.y - 30 - y;
      const flight = Math.max(1.0, Math.min(2.05, Math.abs(dx) / 145)) + (Math.random() - .5) * .18;
      vx = dx / flight + (Math.random() - .5) * 34;
      vy = (dy - .5 * gravity * flight * flight) / flight;
      angle = Math.atan2(vy, vx);
    } else if (kind === "waterJet") {
      gravity = 170;
      const dx = player.x - x;
      const dy = ground + player.y - 42 - y;
      const flight = Math.max(.32, Math.min(.78, Math.abs(dx) / 235));
      vx = dx / flight + (Math.random() - .5) * 18;
      vy = (dy - .5 * gravity * flight * flight) / flight + (Math.random() - .5) * 14;
      angle = Math.atan2(vy, vx);
    }
    run.returnFire.push({
      kind, x, y, angle, vx, vy, gravity,
      speed: weapon.speed, life: weapon.life, impact: weapon.impact
    });
    unit.flash = { kind, angle, life: weapon.flash, duration: weapon.flash };
    if (unit.attack.remaining === weapon.rounds) alarmCrowd(x, weapon.impact ? 145 : 105);
    if (weapon.impact) smoke(x, y, kind === "shell" ? 5 : kind === "mlrsRocket" ? 4 : 2, kind === "shell" ? 17 : 11);
    if (kind === "shell" && x > run.camera && x < run.camera + width) run.shake = Math.max(run.shake, 2.4);
    if (kind !== "sidearm" && unit.attack.remaining % 2 === weapon.rounds % 2) {
      if (kind === "guided" || kind === "rpg" || kind === "mlrsRocket") effect("missile");
      else effect(kind === "roofRifle" ? "heliGun" : kind);
    }
  }

  function updateEnemyAttack(unit, dt, gap) {
    if (unit.flash) {
      unit.flash.life -= dt;
      if (unit.flash.life <= 0) unit.flash = null;
    }
    if (!unit.attack) {
      unit.shootWait -= dt;
      if (unit.shootWait > 0 || Math.abs(gap) > (unit.attackRange ?? unit.range + 22)) return;

      const pattern = unit.roof ? (unit.roofRocket ? roofRocketPattern : roofRiflePattern) : enemyPatterns[unit.type];
      const kind = pattern ? pattern[unit.volley++ % pattern.length] : "sidearm";
      const weapon = enemyWeapons[kind];
      unit.attack = { kind, remaining: weapon.rounds, wait: weapon.warmup || 0 };
      if (kind === "guided") effect("lock");
    }

    const attack = unit.attack;
    attack.wait -= dt;
    if (attack.wait > 0) return;
    const weapon = enemyWeapons[attack.kind];
    fireEnemyWeapon(unit, attack.kind, weapon);
    attack.remaining--;
    if (attack.remaining > 0) {
      attack.wait += weapon.cadence;
    } else {
      unit.attack = null;
      unit.shootWait = weapon.rest + Math.random() * (weapon.jitter || 0);
    }
  }

  function updateUnitLaunch(unit, dt) {
    const launch = unit.launch;
    unit.x += launch.vx * dt;
    unit.y += launch.vy * dt;
    launch.vy += 390 * dt;
    launch.angle += dt * (launch.spin ?? Math.sign(launch.vx) * (unit.vehicle || unit.boat ? 5.7 : 8.3));
    if (unit.boat) {
      const floor = unit.river.waterY + 3;
      if (unit.y < floor || launch.vy <= 0) return;
      unit.x = Math.max(unit.river.left + unit.halfWidth + 8, Math.min(unit.river.right - unit.halfWidth - 8, unit.x));
      unit.y = floor;
      unit.launch = null;
      alignBoat(unit);
      waterSplash(unit.x, unit.river.waterY, 12, true);
      effect("splash");
      damageUnit(unit, launch.damage);
      return;
    }
    const openRiver = !unit.altitude ? openRiverNear(unit.x, 0) : null;
    const floor = unit.altitude ? launch.floor : openRiver ? openRiver.waterY + 2 : roadHeight(unit.x) + unit.lane;
    if (unit.y < floor || launch.vy <= 0) return;
    if (openRiver) {
      unit.launch = null;
      unit.hp = 0;
      waterSplash(unit.x, openRiver.waterY, 16, true);
      effect("splash");
      run.score += unit.civilian ? 120 : 220;
      updateHud();
      return;
    }
    unit.y = floor;
    unit.launch = null;
    if (!unit.altitude) alignGroundUnit(unit);
    smoke(unit.x, unit.y, 3, unit.halfWidth);
    damageUnit(unit, launch.damage);
  }

  function leaveRoof(unit) {
    unit.roof = null;
    unit.roofRocket = false;
    unit.attackRange = undefined;
  }

  function updateRoofUnit(unit, dt) {
    if (unit.roof.hp > 0) {
      if (unit.roofTargetX !== undefined) {
        const delta = unit.roofTargetX - unit.x;
        if (Math.abs(delta) > 2) {
          unit.dir = Math.sign(delta);
          unit.x += unit.dir * Math.min(Math.abs(delta), unit.speed * dt);
          return;
        }
        unit.x = unit.roofTargetX;
        unit.roofTargetX = undefined;
      }
      unit.dir = Math.sign(run.player.x - unit.x) || unit.dir;
      return;
    }

    leaveRoof(unit);
    unit.attack = null;
    unit.flash = null;
    unit.launch = {
      vx: unit.dir * 22, vy: -9, angle: 0, spin: unit.dir * 4.1,
      damage: Math.round((roadHeight(unit.x) - unit.y) * .62)
    };
  }

  function updateCrashes(dt) {
    run.crashes = run.crashes.filter((crash) => {
      crash.age += dt;
      crash.spinRate = Math.min(22, crash.spinRate + 7.5 * dt);
      crash.spinPhase += crash.spinRate * dt;
      const yaw = Math.cos(crash.spinPhase);
      crash.x += (crash.vx + Math.sin(crash.spinPhase) * 24) * dt;
      crash.y += crash.vy * dt;
      crash.vy += 175 * dt;
      crash.trailIn -= dt;
      if (crash.trailIn <= 0) {
        const tailX = crash.x - yaw * crash.dir * 26;
        smoke(tailX, crash.y - 4, 2, 13);
        smoke(crash.x, crash.y, 1, 10);
        particle(tailX, crash.y - 4, -crash.vx * .3, -Math.random() * 22, 2, .36, "#ffa664", "spark");
        crash.trailIn = .048;
      }
      const openRiver = openRiverNear(crash.x, 0);
      const floor = openRiver ? openRiver.waterY : roadHeight(crash.x);
      if (crash.y < floor - 4) return true;

      const { x, dir, type, halfWidth, seed } = crash;
      const finalDir = yaw >= 0 ? dir : -dir;
      largeExplosion(x, floor - (openRiver ? 14 : 23));
      if (openRiver) {
        waterSplash(x, openRiver.waterY, 26, true);
        effect("splash");
      } else {
        block(Math.floor(x / blockWidth)).wrecks.push({ x, y: floor, dir: finalDir, type, halfWidth, seed, destroyedAt: run.clock });
      }
      return false;
    });
  }

  function shieldedByCover(unit, attackerX) {
    const cover = unit.cover;
    if (!cover || cover.hp <= 0 || cover.launch) return false;
    return Math.sign(attackerX - cover.x) !== Math.sign(unit.x - cover.x) &&
      Math.abs(unit.x - cover.x) <= cover.halfWidth + 56;
  }

  function updateBlackHawk(unit, dt, dismounted) {
    const drop = unit.airDrop;
    const player = run.player;
    if (drop.building && drop.building.hp <= 0) {
      drop.building = null;
      drop.mode = "ground";
      drop.targetY = roadHeight(drop.dropX);
      drop.hoverY = Math.max(58, drop.targetY - 92);
      if (riverAt(drop.dropX)) drop.phase = "overwatch";
    }
    if (drop.phase === "approach") {
      const dx = drop.dropX - unit.x;
      const step = Math.min(Math.abs(dx), unit.speed * dt);
      unit.x += Math.sign(dx) * step;
      unit.y += (drop.hoverY - unit.y) * Math.min(1, dt * 3.5);
      unit.dir = Math.abs(dx) < 34 ? (Math.sign(player.x - unit.x) || unit.dir) : (Math.sign(dx) || unit.dir);
      if (Math.abs(dx) <= 4 && Math.abs(unit.y - drop.hoverY) <= 8) {
        unit.x = drop.dropX;
        drop.phase = "drop";
        drop.wait = .25;
      }
      return true;
    }
    if (drop.phase === "drop") {
      const currentTargetY = drop.building ? ground - drop.building.height : roadHeight(drop.dropX);
      drop.targetY = currentTargetY;
      unit.dir = Math.sign(player.x - unit.x) || unit.dir;
      unit.y = drop.hoverY + Math.sin(unit.age * 3.2 + unit.seed) * 2.4;
      const desiredRope = Math.max(0, currentTargetY - unit.y);
      drop.ropeLength = Math.min(desiredRope, drop.ropeLength + 240 * dt);
      if (Math.random() < dt * 9) smoke(drop.dropX + (Math.random() - .5) * 14, currentTargetY - 1, 1, 8);

      drop.wait -= dt;
      if (drop.wait <= 0) {
        if (drop.remaining > 0) {
          const order = drop.total - drop.remaining;
          const soldier = createUnit(drop.crew, unit.x, unit.dir);
          soldier.y = unit.y + 8;
          const postX = drop.mode === "roof" ? (drop.posts[order] ?? drop.dropX) : drop.dropX + (order - 1.5) * 14;
          soldier.rappel = {
            heli: unit,
            targetY: currentTargetY,
            building: drop.building,
            postX,
            rocket: drop.mode === "roof" && order === drop.total - 1
          };
          dismounted.push(soldier);
          drop.remaining--;
          drop.wait = drop.remaining ? .46 : .2;
        } else if (!run.units.some((u) => u.hp > 0 && u.rappel?.heli === unit)) {
          drop.ropeLength = 0;
          drop.phase = "overwatch";
        }
      }
      return true;
    }
    if (drop.phase === "overwatch") {
      const gap = player.x - unit.x;
      if (Math.abs(gap) > 4) unit.dir = Math.sign(gap);
      if (Math.abs(gap) > unit.range) unit.x += unit.dir * unit.speed * .85 * dt;
      else unit.x += Math.cos(unit.age * 2 + unit.seed) * 18 * dt;
      const targetY = ground - unit.altitude + Math.sin(unit.age * 2.2 + unit.seed) * 7;
      unit.y += (targetY - unit.y) * Math.min(1, dt * 3);
      drop.overwatch -= dt;
      if (drop.overwatch <= 0) {
        drop.phase = "depart";
        unit.dir = unit.x >= player.x ? 1 : -1;
      }
      return true;
    }
    // Depart offscreen after completing air assault support.
    unit.x += unit.dir * (unit.speed * 1.35) * dt;
    unit.y -= 18 * dt;
    return unit.x >= run.camera - 140 && unit.x <= run.camera + width + 140 && unit.y > -40;
  }

  function updateRappel(unit, dt) {
    const rappel = unit.rappel;
    if (rappel.building && rappel.building.hp <= 0) {
      rappel.building = null;
      rappel.targetY = roadHeight(unit.x);
    }
    if (!rappel.heli || rappel.heli.hp <= 0 || rappel.heli.launch) {
      unit.rappel = null;
      unit.launch = {
        vx: unit.dir * 16, vy: 12, angle: 0, spin: unit.dir * 3.8,
        damage: Math.max(0, Math.round((roadHeight(unit.x) - unit.y) * .35))
      };
      return;
    }
    unit.x = rappel.heli.x;
    unit.dir = Math.sign(run.player.x - unit.x) || unit.dir;
    unit.y += 98 * dt;
    const targetY = rappel.building ? ground - rappel.building.height : roadHeight(unit.x);
    if (unit.y < targetY) return;

    unit.y = targetY;
    unit.rappel = null;
    smoke(unit.x, targetY, 2, 7);
    if (rappel.building && rappel.building.hp > 0) {
      unit.roof = rappel.building;
      unit.roofTargetX = rappel.postX;
      unit.roofRocket = rappel.rocket;
      unit.attackRange = 304;
      unit.shootWait = .35;
    } else {
      unit.dir = Math.sign(rappel.postX - unit.x) || Math.sign(run.player.x - unit.x) || 1;
      unit.disembark = .24;
      unit.shootWait = .35;
    }
  }

  function updateTransport(unit, dt, dismounted) {
    const transport = unit.transport;
    if (transport.phase === "parked") return true;
    if (transport.phase === "approach") {
      const gap = run.player.x - unit.x;
      unit.dir = Math.sign(gap) || unit.dir;
      if (Math.abs(gap) > unit.range) {
        const moved = clampToRiverBank(unit.x, unit.x + unit.dir * unit.speed * dt, unit.halfWidth + 6);
        unit.x = moved.x;
        if (!moved.blocked) return true;
      }
      transport.phase = "unload";
      transport.wait = .2;
    }
    transport.wait -= dt;
    if (transport.wait > 0) return true;
    if (!transport.remaining) {
      transport.phase = "parked";
      return true;
    }

    const rear = unit.x - (unit.halfWidth - 3) * unit.dir;
    const soldier = createUnit(unit.crew, rear, -unit.dir);
    const order = unit.seats - transport.remaining;
    soldier.range += (order - (unit.seats - 1) / 2) * 11;
    soldier.speed *= .93 + soldier.seed * .007;
    soldier.disembark = .26;
    soldier.cover = unit;
    soldier.coverSlot = order;
    soldier.attackRange = 230;
    dismounted.push(soldier);
    transport.remaining--;
    transport.wait = transport.remaining ? .24 : .39;
    return true;
  }

  function dispatchAmbulance(chunks, dt) {
    run.ambulanceWait = Math.max(0, run.ambulanceWait - dt);
    if (run.ambulanceWait > 0 || run.units.some((unit) => unit.pickup && unit.hp > 0)) return;

    let pickup;
    let closest = Infinity;
    for (const chunk of chunks) {
      for (const patient of chunk.casualties) {
        if (patient.x < run.camera - 24 || patient.x > run.camera + width + 24 || riverAt(patient.x)) continue;
        const distance = Math.abs(patient.x - run.player.x);
        const priority = distance < 78 ? distance + 180 : distance;
        if (priority < closest) {
          closest = priority;
          pickup = { patient, chunk, progress: 0 };
        }
      }
    }
    if (!pickup) return;

    const pathBlocked = (fromX, toX) => {
      const left = Math.min(fromX, toX);
      const right = Math.max(fromX, toX);
      return around(left, right).some((chunk) => chunk.river && chunk.river.bridge.hp <= 0 &&
        chunk.river.right > left && chunk.river.left < right);
    };
    let dir = pickup.patient.x < run.player.x ? 1 : -1;
    let entry = dir > 0 ? run.camera - 32 : run.camera + width + 32;
    if (pathBlocked(entry, pickup.patient.x)) {
      dir = -dir;
      entry = dir > 0 ? run.camera - 32 : run.camera + width + 32;
      if (pathBlocked(entry, pickup.patient.x)) return;
    }
    const ambulance = createUnit("ambulance", safeGroundSpawn(entry, dir), dir);
    ambulance.pickup = pickup;
    run.units.push(ambulance);
    run.ambulanceWait = 8 + Math.random() * 5;
  }

  function updateAmbulance(unit, dt) {
    const pickup = unit.pickup;
    const stop = pickup.patient.x + unit.dir * 26;
    const remaining = stop - unit.x;
    const step = (unit.speed / 2 + Math.min(55, Math.abs(remaining) * 2.2)) * dt;
    if (Math.abs(remaining) > step) {
      const moved = clampToRiverBank(unit.x, unit.x + Math.sign(remaining) * step, unit.halfWidth + 6);
      unit.x = moved.x;
      if (moved.blocked) {
        unit.pickup = null;
        unit.dir *= -1;
      }
      return;
    }
    unit.x = stop;
    pickup.progress += dt / 1.25;
    if (pickup.progress >= 1) {
      pickup.chunk.casualties = pickup.chunk.casualties.filter((person) => person !== pickup.patient);
      unit.pickup = null;
    }
  }

  function updateUnits(dt, chunks) {
    const player = run.player;
    const dismounted = [];
    run.spawn -= dt;
    run.trafficSpawn -= dt;
    if (run.spawn <= 0) spawnEnemies();
    if (run.trafficSpawn <= 0 && run.units.filter((unit) => unit.civilian && unit.vehicle && unit.type !== "ambulance" && unit.hp > 0).length < 6) spawnTraffic();
    dispatchAmbulance(chunks, dt);
    if (!run.units.some((u) => u.type === "newsHeli" && u.hp > 0)) {
      run.newsWait -= dt;
      if (run.newsWait <= 0) {
        const side = Math.random() < .5 ? 1 : -1;
        const entry = side > 0 ? run.camera + width + 32 : run.camera - 32;
        const news = createUnit("newsHeli", entry, -side);
        news.orbitSide = side;
        run.units.push(news);
        run.newsWait = 18 + Math.random() * 8;
      }
    }
    run.roadblocks = run.roadblocks.filter((rb) => rb.hp > 0 && Math.abs(rb.x - player.x) < width * 2);

    run.units = run.units.filter((unit) => {
      if (unit.hp <= 0) return false;
      if (unit.launch) {
        updateUnitLaunch(unit, dt);
        return unit.hp > 0;
      }
      if (unit.boat) {
        if (Math.abs(unit.x - player.x) > width * 2 + 240) {
          unit.river.populated = false;
          return false;
        }
        const minX = unit.river.left + unit.halfWidth + 8;
        const maxX = unit.river.right - unit.halfWidth - 8;
        if (unit.civilian) {
          unit.x += unit.dir * unit.speed * dt;
          if (unit.x <= minX) {
            unit.x = minX;
            unit.dir = 1;
          } else if (unit.x >= maxX) {
            unit.x = maxX;
            unit.dir = -1;
          }
        } else {
          unit.age += dt;
          const gap = player.x - unit.x;
          if (Math.abs(gap) < 310) {
            if (Math.abs(gap) > 6) unit.dir = Math.sign(gap);
            if (Math.abs(gap) > unit.range) unit.x += unit.dir * unit.speed * dt;
            else if (Math.abs(gap) < 56) unit.x -= unit.dir * unit.speed * .55 * dt;
          } else {
            unit.x += unit.dir * unit.speed * .55 * dt;
            if (unit.x <= minX) unit.dir = 1;
            else if (unit.x >= maxX) unit.dir = -1;
          }
          unit.x = Math.max(minX, Math.min(maxX, unit.x));
        }
        return true;
      }
      if (unit.type === "newsHeli") {
        if (Math.abs(unit.x - player.x) > width * 2) return false;
        unit.age += dt;
        const targetX = player.x + (unit.orbitSide || 1) * (175 + Math.sin(unit.age * .6 + unit.seed) * 30);
        const dx = targetX - unit.x;
        unit.x += Math.sign(dx) * Math.min(Math.abs(dx), unit.speed * dt);
        unit.dir = Math.sign(player.x - unit.x) || unit.dir;
        unit.y = ground - unit.altitude + Math.sin(unit.age * 1.9 + unit.seed) * 9;
        return true;
      }
      if (unit.pickup) {
        if (Math.abs(unit.x - player.x) > width * 2 + 210) return false;
        updateAmbulance(unit, dt);
        return true;
      }
      if (unit.civilian) {
        if (!unit.speed) return true;
        const nextX = unit.x + unit.dir * unit.speed * dt;
        const hitBarricade = run.roadblocks.some((rb) => rb.hp > 0 &&
          Math.abs(nextX - rb.x) < unit.halfWidth + 24 && Math.sign(rb.x - unit.x) === unit.dir);
        if (hitBarricade) {
          unit.dir *= -1;
        } else {
          const moved = clampToRiverBank(unit.x, nextX, unit.halfWidth + 6);
          unit.x = moved.x;
          if (moved.blocked) unit.dir *= -1;
        }
        return unit.x >= run.camera - 230 && unit.x <= run.camera + width + 230;
      }
      const parkedTransport = unit.transport?.phase === "parked";
      if (parkedTransport) {
        if (Math.abs(unit.x - player.x) > width * 1.25) return false;
      } else if (unit.age > 75 || Math.abs(unit.x - player.x) > width * 2) {
        return false;
      }
      unit.age += dt;
      if (unit.roof) {
        updateRoofUnit(unit, dt);
        return true;
      }
      if (unit.rappel) {
        updateRappel(unit, dt);
        return true;
      }
      if (unit.airDrop) return updateBlackHawk(unit, dt, dismounted);
      if (unit.transport) return updateTransport(unit, dt, dismounted);
      if (unit.disembark > 0) {
        unit.disembark -= dt;
        unit.x = clampToRiverBank(unit.x, unit.x + unit.dir * unit.speed * dt, unit.halfWidth + 6).x;
        return true;
      }
      const gap = player.x - unit.x;
      if (unit.type === "jet") {
        unit.x += unit.dir * unit.speed * dt;
        unit.y = ground - unit.altitude + Math.sin((unit.age - (unit.formationLag || 0)) * 2.4) * 9;
        if (unit.formationLead && !unit.roared && unit.x > run.camera - 40 && unit.x < run.camera + width + 40) {
          unit.roared = true;
          jetFlybySound();
        }
        if (!unit.passed && Math.sign(unit.x - player.x) === unit.dir && Math.abs(unit.x - player.x) < 110) {
          unit.passed = true;
          run.shake = Math.max(run.shake, 4.4);
          alarmCrowd(unit.x, 180);
          for (let i = 0; i < 6; i++) {
            particle(unit.x - unit.dir * 12, unit.y + (Math.random() - .5) * 14,
              -unit.dir * (60 + Math.random() * 80), (Math.random() - .5) * 32,
              14 + Math.random() * 14, .18 + Math.random() * .14, "#fff0dc", "contrail");
          }
        }
        particle(unit.x - unit.dir * 28, unit.y + 2, -unit.dir * 24, 0,
          20 + Math.random() * 12, .26, "#ffe6cc", "contrail");
        if (Math.random() < .55) {
          particle(unit.x - unit.dir * 10, unit.y - 2, -unit.dir * 18, -2,
            14 + Math.random() * 8, .22, "#e8c4c8", "contrail");
        }
        if (unit.age > (width + 420) / unit.speed) return false;
      } else {
        unit.inCover = false;
        if (unit.cover) {
          if (unit.cover.hp <= 0 || unit.cover.launch || Math.abs(player.x - unit.cover.x) > 260) {
            unit.cover = null;
            unit.attackRange = undefined;
          }
        }
        if (unit.cover) {
          const cover = unit.cover;
          const safeSide = -Math.sign(player.x - cover.x) || -cover.dir;
          const rawSpot = cover.x + safeSide * (cover.halfWidth + 7 + unit.coverSlot * 10);
          const targetX = clampToRiverBank(cover.x, rawSpot, unit.halfWidth + 6).x;
          const delta = targetX - unit.x;
          if (Math.abs(delta) > 3) {
            unit.dir = Math.sign(delta);
            const step = Math.min(Math.abs(delta), unit.speed * dt);
            unit.x = clampToRiverBank(unit.x, unit.x + unit.dir * step, unit.halfWidth + 6).x;
          } else {
            unit.x = targetX;
            unit.dir = Math.sign(player.x - unit.x) || -safeSide;
            unit.inCover = true;
          }
        } else {
          if (Math.abs(gap) > 3) unit.dir = Math.sign(gap);
          if (unit.type === "mlrs") {
            const aiming = Math.abs(gap) <= unit.attackRange || Boolean(unit.attack);
            unit.launcherLift = (unit.launcherLift || 0) + ((aiming ? 1 : 0) - (unit.launcherLift || 0)) * Math.min(1, dt * 3.8);
          }
          if (unit.type === "riotApc" && !unit.droppedBarricade && Math.abs(gap) <= unit.range + 16) {
            unit.droppedBarricade = true;
            spawnRoadblock(unit.x + unit.dir * (unit.halfWidth + 20), unit.dir);
          }
          if (Math.abs(gap) > unit.range) {
            const nextX = unit.x + unit.dir * unit.speed * dt;
            unit.x = unit.altitude ? nextX : clampToRiverBank(unit.x, nextX, unit.halfWidth + 6).x;
          }
          if (unit.altitude) {
            unit.y = ground - unit.altitude + Math.sin(unit.age * 2 + unit.seed) * 8;
            if (Math.abs(gap) <= unit.range) unit.x += Math.cos(unit.age * 2 + unit.seed) * 18 * dt;
          }
        }
      }
      return true;
    });
    run.units.push(...dismounted);
    for (const unit of run.units) {
      if (unit.launch) continue;
      if (unit.boat) alignBoat(unit);
      else if (!unit.altitude && !unit.roof && !unit.rappel) alignGroundUnit(unit);
      if (!unit.civilian && !unit.transport && !(unit.disembark > 0) && !unit.rappel) {
        updateEnemyAttack(unit, dt, player.x - unit.x);
      }
    }

    const bodyY = ground + player.y;
    run.returnFire = run.returnFire.filter((shot) => {
      const priorX = shot.x;
      const priorY = shot.y;
      if (shot.kind === "guided") {
        const desired = Math.atan2(bodyY - 38 - shot.y, player.x - shot.x);
        const delta = Math.atan2(Math.sin(desired - shot.angle), Math.cos(desired - shot.angle));
        shot.angle += Math.max(-3.4 * dt, Math.min(3.4 * dt, delta));
        shot.vx = Math.cos(shot.angle) * shot.speed;
        shot.vy = Math.sin(shot.angle) * shot.speed;
      } else if (shot.gravity) {
        shot.vy += shot.gravity * dt;
        shot.angle = Math.atan2(shot.vy, shot.vx);
      }
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      shot.life -= dt;
      if (shot.life <= 0) return false;
      if (shot.impact && Math.random() < dt * (shot.kind === "shell" ? 11 : shot.kind === "mlrsRocket" ? 48 : 37)) {
        smoke(shot.x - shot.vx * .055, shot.y - shot.vy * .055, 1, shot.kind === "shell" ? 4 : 8);
      }
      const hitMech = Math.abs(shot.x - player.x) <= 31 && shot.y >= bodyY - 76 && shot.y <= bodyY - 6;
      const bridgeHere = activeBridgeAt(shot.x);
      const surface = roadHeight(shot.x);
      const hitDeck = Boolean(bridgeHere) && priorY <= roadHeight(priorX) && shot.y >= surface;
      const river = riverAt(shot.x);
      const floorY = river ? river.waterY : ground;
      const hitRoad = shot.y >= floorY || hitDeck;
      if (!hitMech && !hitRoad) return true;
      const contact = hitDeck ? surface : Math.min(shot.y, floorY);
      if (shot.kind === "waterJet") {
        if (hitMech) player.hit = Math.max(player.hit, .07);
        waterSplash(shot.x, hitMech ? shot.y : contact, 4, false);
        return false;
      }
      if (hitMech) player.hit = shot.impact ? .34 : .25;
      if (!hitMech && !hitDeck && river) {
        waterSplash(shot.x, river.waterY, shot.impact ? 12 : 4, Boolean(shot.impact));
        if (shot.impact) burst(shot.x, contact, shot.impact);
      } else if (shot.impact) {
        burst(shot.x, contact, shot.impact);
      } else {
        particle(shot.x, contact, -shot.vx * .13, -22, 3, .2, "#ffd79e", "spark");
      }
      return false;
    });
  }

  function updateParticles(dt) {
    for (const b of run.collapsing) {
      b.collapse += dt;
      const dur = b.collapseDuration || .96;
      const p = Math.min(1, b.collapse / dur);
      const dir = b.fallDir || 1;
      const center = b.x + b.width / 2;
      const shudderEnd = b.collapseMode === "topple" ? .22 : b.collapseMode === "pancake" ? .20 : .15;

      // Stage 1: Internal structural blasts along fracture seams while building shudders.
      if (b.collapseStep === 0 && p >= .06) {
        b.collapseStep = 1;
        const fx = b.x + b.width * (.25 + Math.random() * .5);
        const fy = ground - b.height * (b.hitRatio || .48);
        run.blasts.push({ x: fx, y: fy, radius: 18, age: 0, life: .34 });
        spawnBuildingChunks(b, fx, fy, 4, dir);
      } else if (b.collapseStep === 1 && p >= shudderEnd) {
        b.collapseStep = 2;
        const fx = center + dir * b.width * .18;
        const fy = ground - b.height * .32;
        run.blasts.push({ x: fx, y: fy, radius: 24, age: 0, life: .42 });
        run.shake = Math.max(run.shake, 4.6);
        spawnBuildingChunks(b, fx, fy, 5, dir);
        spawnDustWall(center, b.width, .48, dir);
        effect("blast");
      } else if (b.collapseStep === 2 && p >= .58) {
        b.collapseStep = 3;
        const fx = center - dir * b.width * .15;
        const fy = ground - b.height * .22;
        run.blasts.push({ x: fx, y: fy, radius: 22, age: 0, life: .38 });
        spawnBuildingChunks(b, fx, fy, 4, dir);
        spawnDustWall(center, b.width, .56, dir);
      }

      // Toppling yellow tower crane jib smashes straight into the adjacent construction building!
      if (b.collapseMode === "craneTopple" && !b.smashedNeighbor && p >= .54) {
        b.smashedNeighbor = true;
        const reachLeft = dir < 0 ? b.x - (b.jibLen || 138) : b.x + b.width;
        const reachRight = dir < 0 ? b.x : b.x + b.width + (b.jibLen || 138);
        for (const chunk of around(reachLeft - 20, reachRight + 20)) {
          for (const other of chunk.buildings) {
            if (other === b || other.hp <= 0) continue;
            if (other.x + other.width > reachLeft && other.x < reachRight) {
              const hitX = dir < 0 ? other.x + other.width - 14 : other.x + 14;
              const hitY = ground - Math.min(other.height * .65, 92);
              burst(hitX, hitY, 38, true);
              run.shake = Math.max(run.shake, 9.5);
              spawnBuildingChunks(b, hitX, hitY, 6, dir);
              damageBuilding(other, 185, hitX, hitY, dir);
              break;
            }
          }
        }
      }

      // Continuous falling debris, shear-seam dust & river splashes during collapse.
      if (Math.random() < .68) {
        const x = b.x + Math.random() * b.width + dir * p * 8;
        const y = ground - b.height * Math.max(.08, 1 - p * .92);
        if (Math.random() < .65) smoke(x, y, 1, 13);
        particle(x, y, dir * 24 + (Math.random() - .5) * 76, -18 - Math.random() * 24,
          2 + Math.random() * 4, .48, "#9b5e65", "debris");
        if (Math.random() < .28) spawnBuildingChunks(b, x, y, 1, dir);
        if (Math.random() < .16) {
          particle(b.x + Math.random() * b.width, ground - 4 - Math.random() * 12,
            dir * (16 + Math.random() * 28) + (Math.random() - .5) * 26, -6 - Math.random() * 12,
            7 + Math.random() * 7, .45 + Math.random() * .38, "#6b4f62", "dust");
        }
        if (b.river && x > b.river.left && x < b.river.right) {
          waterSplash(x, b.river.waterY, 2, false);
        }
      }

      // Stage 3: Final ground-slam impact, camera shake & billowing horizontal dust wall!
      if (b.collapse >= dur) {
        b.destroyed = true;
        run.collapsing.delete(b);
        run.shake = Math.max(run.shake, Math.min(11, 4.4 + b.height * .042));
        collapseThudSound(b.height);
        spawnDustWall(center, b.width, Math.min(1.12, .72 + b.height / 240), dir);
        spawnBuildingChunks(b, center, ground - 10, 5, dir);
        smoke(center, ground - 6, 5, b.width * .45);
      }
    }

    for (const r of run.collapsingRails) {
      r.collapse += dt;
      if (Math.random() < .68) {
        const x = r.x + Math.random() * r.width;
        const y = r.y + r.collapse * 70;
        smoke(x, y, 1, 16);
        particle(x, y, (Math.random() - .5) * 80, -10, 2 + Math.random() * 4, .48, "#8c7a8d", "debris");
        if (r.overRiver) waterSplash(x, ground + 4, 2, false);
      }
      if (r.collapse >= .72) {
        r.destroyed = true;
        run.collapsingRails.delete(r);
        smoke(r.pillarX, ground - 6, 8, 60);
      }
    }

    run.particles = run.particles.filter((p) => {
      p.life -= dt;
      if (p.life <= 0) return false;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === "splash") {
        p.vy += 260 * dt;
        if (p.y > height) return false;
      } else if (p.kind === "dust") {
        p.vx *= Math.max(0, 1 - dt * 1.55);
        p.vy *= Math.max(0, 1 - dt * 1.15);
        p.vy -= 4 * dt;
      } else if (p.kind === "chunk") {
        p.vy += 245 * dt;
        p.angle += p.spin * dt;
        if (p.smoking && Math.random() < dt * 14) smoke(p.x, p.y, 1, 8);
        const river = riverAt(p.x);
        if (river && p.y > river.waterY + 2) {
          waterSplash(p.x, river.waterY, 4, false);
          return false;
        }
        if (!river && p.y > ground + 1) {
          p.y = ground + 1;
          p.vy = -Math.abs(p.vy) * .36;
          p.vx *= .62;
          p.spin *= .66;
          if (Math.abs(p.vy) < 14) {
            p.vy = 0;
            p.spin *= .4;
          }
        }
      } else if (p.kind === "debris") {
        p.vy += 168 * dt;
        const river = riverAt(p.x);
        if (river && p.y > river.waterY + 2) return false;
        if (!river && p.y > ground + 1) {
          p.y = ground + 1;
          p.vy = -Math.abs(p.vy) * .29;
          p.vx *= .58;
        }
      }
      return true;
    });
    run.blasts = run.blasts.filter((blast) => {
      blast.age += dt;
      return blast.age < blast.life;
    });
  }

  function update(dt) {
    run.clock += dt;
    const player = run.player;
    const move = Number(active("right")) - Number(active("left"));
    const prevWater = Boolean(player.inWater);
    const maxSpeed = prevWater ? 88 : 123;
    player.vx += (move * maxSpeed - player.vx) * Math.min(1, dt * 10);
    player.x += player.vx * dt;
    player.step += Math.abs(player.vx) * dt / (prevWater ? 10.5 : 9);
    if (move) player.facing = move;
    const floor = surfaceHeight(player.x, true) - ground;
    const stayedOnRoad = player.y === player.floor && player.vy === 0 && floor - player.floor <= 5;
    if (stayedOnRoad || player.y > floor) {
      player.y = floor;
      player.vy = 0;
    }
    player.floor = floor;
    player.roadTilt = roadTilt(player.x, 15, true);
    const river = riverAt(player.x);
    const openWater = river && river.bridge.hp <= 0;
    if (active("jump") && player.y >= floor) {
      player.vy = -235;
      player.y = floor - .1;
      if (openWater && ground + floor > river.waterY) {
        waterSplash(player.x, river.waterY, 12, true);
        effect("splash");
      } else {
        smoke(player.x, ground + floor - 3, 3, 12);
      }
    }
    if (player.y < floor) {
      const prevY = player.y;
      player.vy += 434 * dt;
      player.y = Math.min(floor, player.y + player.vy * dt);
      if (openWater && ground + prevY < river.waterY && ground + player.y >= river.waterY) {
        waterSplash(player.x, river.waterY, 20, true);
        effect("splash");
      }
      if (player.y === floor) {
        player.vy = 0;
        run.shake = Math.max(run.shake, 1.8);
        if (openWater && ground + floor > river.waterY) {
          waterSplash(player.x, river.waterY, 14, true);
        } else {
          smoke(player.x, ground + floor - 2, 4, 15);
        }
      }
    }
    player.inWater = Boolean(openWater && ground + player.y > river.waterY);
    if (player.inWater && !prevWater && Math.abs(player.vy) < 40) {
      waterSplash(player.x, river.waterY, 8, false);
      effect("splash");
    }
    if (player.inWater && Math.abs(player.vx) > 12 && Math.random() < dt * 22) {
      waterSplash(player.x + (Math.random() - .5) * 26, river.waterY, 1, false);
    }

    run.camera += (player.x - width * .41 - run.camera) * Math.min(1, dt * 6);
    run.missileWait -= dt;
    player.recoil = Math.max(0, player.recoil - dt);
    player.hit = Math.max(0, player.hit - dt);
    run.shake = Math.max(0, run.shake - dt * 23);
    run.flash = Math.max(0, run.flash - dt * 1.4);
    run.firing = active("flame") || Boolean(flamePointer);
    run.secondaryBlasts = run.secondaryBlasts.filter((blast) => {
      blast.wait -= dt;
      if (blast.wait > 0) return true;
      burst(blast.x, blast.y, blast.radius, true);
      run.shake = Math.max(run.shake, 12);
      for (let i = 0; i < 16; i++) {
        const offset = (Math.random() - .5) * 44;
        particle(blast.x + offset, blast.y - Math.random() * 14, offset * 1.8, -32 - Math.random() * 115,
          6 + Math.random() * 16, .42 + Math.random() * .55, "#ffe49e", "fire");
      }
      smoke(blast.x, blast.y - 10, 10, 48);
      return false;
    });

    const chunks = around(run.camera - 300, run.camera + width + 300);
    populateCrowd(chunks);
    updateRivers(dt, chunks);
    const buildings = chunks.flatMap((chunk) => chunk.buildings);
    const fixtures = chunks.flatMap((chunk) => [...chunk.poles, ...chunk.signals, ...chunk.signs]);
    const trees = chunks.flatMap((chunk) => chunk.trees);
    const rails = metroLinesInRange(run.camera - 300, run.camera + width + 300).flatMap((line) => line.spans);
    if ((active("missile") || aimPointer) && run.missileWait <= 0) launchMissile();
    if (run.firing) flame(dt, buildings, fixtures, rails, trees);
    else run.flameWait = 0;

    updateShots(dt, buildings, fixtures, rails, trees);
    updateBurning(dt);
    updateCraneLoads(dt);
    updateUnits(dt, chunks);
    updateTrains(dt);
    updateCrashes(dt);
    stompVehicles();
    updateEvacuations(dt);
    updateCrowd(dt);
    updateParticles(dt);

    if (Math.floor(run.clock * 9) !== Math.floor((run.clock - dt) * 9) &&
        run.camera < roadsideFire + 35 && run.camera + width > roadsideFire - 35) {
      const offset = Math.random() * 12;
      smoke(roadsideFire - 5 + offset, ground - 12, 1, 9);
      particle(roadsideFire + 9 - offset, ground - 9, 4 + Math.random() * 13, -35 - Math.random() * 21,
        1 + Math.random(), .38 + Math.random() * .7, "#ff9957", "spark");
    }

    const district = Math.floor(player.x / blockWidth);
    if (run.district !== district) {
      run.district = district;
      districtName.textContent = districtAt(district).name;
    }
    for (const button of controlButtons) {
      const pressed = button.dataset.action === "flame" ? run.firing : active(button.dataset.action);
      button.classList.toggle("pressed", pressed);
    }
  }

  function drawParticle(p, camera) {
    const ratio = p.life / p.maxLife;
    const x = p.x - camera;
    if (p.kind === "fire") {
      const size = p.size * (1.3 - ratio * .28);
      const color = ratio > .73 ? "#fff3b9" : ratio > .46 ? "#ffbb60" : ratio > .2 ? "#ff773f" : "#c84c4d";
      ctx.globalAlpha = Math.min(1, ratio * 3.4);
      art.poly(ctx, color, [x - size, p.y, x - size * .4, p.y - size * .56, x + size * .75, p.y - size * .3,
        x + size, p.y + size * .22, x + size * .43, p.y + size * .6, x - size * .52, p.y + size * .56]);
    } else if (p.kind === "contrail") {
      ctx.globalAlpha = ratio * .46;
      art.rect(ctx, x - p.size * .5, p.y, p.size, 1, p.color);
    } else if (p.kind === "chunk") {
      art.debrisChunk(ctx, p, x);
      return;
    } else if (p.kind === "dust") {
      const expand = 1.45 - ratio * .52;
      const size = p.size * expand;
      ctx.globalAlpha = Math.min(.46, ratio * .72);
      art.rect(ctx, x - size * .55, p.y - size * .36, size * 1.1, size * .72, "#39243b");
      art.rect(ctx, x - size * .42, p.y - size * .56, size * .84, size * .9, "#694d60");
      art.rect(ctx, x - size * .3, p.y - size * .6, size * .6, size * .26, "#cf9689");
    } else if (p.kind === "smoke") {
      const size = p.size * (1.6 - ratio * .71);
      ctx.globalAlpha = ratio * .52;
      art.rect(ctx, x - size * .5, p.y - size * .4, size, size * .78, p.color);
      art.rect(ctx, x - size * .31, p.y - size * .57, size * .62, size * 1.1, p.color);
    } else {
      ctx.globalAlpha = Math.min(1, ratio * 2);
      art.rect(ctx, x, p.y, p.size, p.kind === "spark" ? 1 : p.size, p.color);
    }
    ctx.globalAlpha = 1;
  }

  function drawBlast(blast, camera) {
    const fade = 1 - blast.age / blast.life;
    const x = blast.x - camera;
    const r = blast.radius * (1.45 - fade * .61);
    const glow = ctx.createRadialGradient(x, blast.y, 0, x, blast.y, r * 1.7);
    glow.addColorStop(0, "#ffc86caa");
    glow.addColorStop(.35, "#fb6f4566");
    glow.addColorStop(1, "#f4503700");
    ctx.globalAlpha = fade;
    ctx.fillStyle = glow;
    ctx.fillRect(x - r * 2, blast.y - r * 2, r * 4, r * 4);
    if (blast.radius > 50) {
      ctx.beginPath();
      ctx.strokeStyle = blast.mega ? "#fff2c4cc" : "#ffca8ca0";
      ctx.lineWidth = blast.mega ? 3 : 2;
      ctx.ellipse(x, blast.y + 12, 21 + blast.age * (blast.mega ? 230 : 150),
        12 + blast.age * (blast.mega ? 132 : 89), 0, 0, Math.PI * 2);
      ctx.stroke();
      if (blast.mega) {
        ctx.beginPath();
        ctx.strokeStyle = "#ff8552b0";
        ctx.lineWidth = 2;
        ctx.ellipse(x, blast.y + 8, 12 + blast.age * 165, 8 + blast.age * 96, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    if (fade > .42) {
      const points = [x - r, blast.y, x - r * .74, blast.y - r * .53, x - r * .27, blast.y - r * .5,
        x - r * .2, blast.y - r, x + r * .31, blast.y - r * .63, x + r * .72, blast.y - r * .66,
        x + r * .62, blast.y - r * .23, x + r, blast.y + r * .13, x + r * .5, blast.y + r * .63,
        x + r * .14, blast.y + r * .59, x - r * .27, blast.y + r * .83, x - r * .57, blast.y + r * .41];
      art.poly(ctx, "#ef653e", points);
      const core = points.map((point, index) => {
        const center = index % 2 ? blast.y : x;
        return center + (point - center) * .67;
      });
      art.poly(ctx, fade > .66 ? "#fff0ad" : "#ffa757", core);
    }
    ctx.globalAlpha = 1;
  }

  function drawRadar() {
    const w = radar.width;
    const h = radar.height;
    const index = Math.floor(run.player.x / blockWidth);
    const marker = (x) => 5 + (x - index * blockWidth) / blockWidth * (w - 10);
    art.rect(radarCtx, 0, 0, w, h, "#17101e");
    for (let x = 6; x < w; x += 8) art.rect(radarCtx, x, 3, 1, h - 6, "#281b34");
    art.rect(radarCtx, 5, 18, w - 10, 1, "#5f466b");
    const currentBlock = block(index);
    if (currentBlock.park) {
      const px = marker(currentBlock.park.left);
      const pw = Math.max(4, marker(currentBlock.park.right) - px);
      art.rect(radarCtx, px, 16, pw, 3, "#416b55");
      art.rect(radarCtx, px, 16, pw, 1, "#7db087");
    }
    if (currentBlock.nightMarket) {
      const mx = marker(currentBlock.nightMarket.left);
      const mw = Math.max(4, marker(currentBlock.nightMarket.right) - mx);
      art.rect(radarCtx, mx, 16, mw, 3, "#9c3548");
      art.rect(radarCtx, mx, 16, mw, 1, "#ffd27a");
    }
    if (currentBlock.river) {
      const rx = marker(currentBlock.river.left);
      const rw = Math.max(3, marker(currentBlock.river.right) - rx);
      art.rect(radarCtx, rx, 18, rw, 3, "#386b8a");
      art.rect(radarCtx, rx, 18, rw, 1, "#74b6cc");
    }
    for (const b of currentBlock.buildings) {
      const roof = b.hp > 0 ? Math.round(b.height / 12) : 2;
      const x = marker(b.x);
      const width = Math.max(2, marker(b.x + b.width) - x);
      art.rect(radarCtx, x, 18 - roof, width, roof, b.hp > 0 ? "#654b77" : "#483247");
      art.rect(radarCtx, x, 18 - roof, width, 1, b.hp > 0 ? "#9774a6" : "#714a62");
    }
    for (const unit of run.units) {
      const x = marker(unit.x);
      if (unit.hp > 0 && x > 3 && x < w - 3) {
        const color = unit.type === "newsHeli" ? "#f2e4e8"
          : unit.boat ? (unit.civilian ? "#7cc3d4" : "#ff8568")
          : unit.civilian ? "#819fa0" : "#dda374";
        art.rect(radarCtx, x - 1, unit.altitude ? 4 : unit.boat ? 18 : 16, 3, 2, color);
      }
    }
    const blockLeft = index * blockWidth;
    const blockRight = blockLeft + blockWidth;
    for (const line of metroLinesInRange(blockLeft, blockRight)) {
      for (const r of line.spans) {
        if (r.hp <= 0 || r.x + r.width <= blockLeft || r.x >= blockRight) continue;
        const rx = marker(Math.max(blockLeft, r.x));
        const rw = Math.max(2, marker(Math.min(blockRight, r.x + r.width)) - rx);
        art.rect(radarCtx, rx, 11, rw, 1, r.station ? "#78cbc6" : "#7e6f91");
        if (r.station) art.rect(radarCtx, rx + 2, 9, Math.max(2, rw - 4), 2, "#5ea8a8");
      }
    }
    for (const train of run.trains) {
      for (const car of train.cars) {
        const cx = marker(car.x);
        if (cx > 3 && cx < w - 3) art.rect(radarCtx, cx - 2, car.airborne ? 14 : 10, 4, 2, "#a8f2ea");
      }
    }
    const x = marker(run.player.x);
    art.rect(radarCtx, x - 2, 7, 5, 12, "#ff59767a");
    art.poly(radarCtx, "#ff8da4", [x, 5, x + 3, 9, x, 12, x - 3, 9]);
    art.rect(radarCtx, x, 12, 1, 7, "#ffc2cd");
  }

  function drawMissileLock(camera) {
    const incoming = run.returnFire.some((shot) => shot.kind === "guided");
    let launcher;
    for (const unit of run.units) {
      if (unit.hp > 0 && unit.attack?.kind === "guided" && (!launcher || unit.attack.wait < launcher.attack.wait)) {
        launcher = unit;
      }
    }
    lockWarning.hidden = !launcher && !incoming;
    if (lockWarning.hidden) return;
    const progress = incoming ? 1 : 1 - launcher.attack.wait / enemyWeapons.guided.warmup;
    const state = incoming ? "incoming" : progress >= .76 ? "locked" : "acquiring";
    if (lockWarning.dataset.state !== state) {
      lockWarning.dataset.state = state;
      lockWarning.textContent = { incoming: "F-16 飛彈來襲", locked: "F-16 已鎖定", acquiring: "F-16 鎖定中" }[state];
    }
    const source = launcher && art.weaponOrigin(launcher, "guided");
    art.lockTarget(ctx, run.player.x - camera, ground + run.player.y - 40, progress,
      source && { x: source.x - camera, y: source.y });
  }

  function render() {
    const player = run.player;
    const time = run.clock;
    const shake = reducedMotion.matches ? 0 : run.shake;
    const camera = Math.round(run.camera + Math.sin(time * 101) * shake);
    art.background(ctx, width, height, camera);
    const chunks = around(camera - 170, camera + width + 170);
    for (const chunk of chunks) {
      if (chunk.park && chunk.park.right > camera - 20 && chunk.park.left < camera + width + 20) {
        art.parkBackdrop(ctx, chunk.park, camera, ground, time);
      }
      if (chunk.nightMarket && chunk.nightMarket.right > camera - 20 && chunk.nightMarket.left < camera + width + 20) {
        art.nightMarketBackdrop(ctx, chunk.nightMarket, camera, ground, time);
      }
      for (const b of chunk.buildings) {
        const pad = b.style === "towerCrane" ? 165 : 14;
        if (b.x + b.width + pad > camera && b.x - pad < camera + width) art.building(ctx, b, b.x - camera, ground, time);
      }
    }
    art.street(ctx, width, ground, height, camera);
    for (const chunk of chunks) {
      if (chunk.river && chunk.river.right > camera - 20 && chunk.river.left < camera + width + 20) {
        art.riverBack(ctx, chunk.river, camera, ground, height, time);
      }
    }
    for (const chunk of chunks) {
      for (const b of chunk.buildings) {
        if (b.x + b.width <= camera - 20 || b.x >= camera + width + 20) continue;
        if (b.destroyed) {
          art.buildingDebris(ctx, b, b.x - camera, ground, 1, time);
        } else if (b.collapse > 0) {
          const p = b.collapse / (b.collapseDuration || .96);
          if (p > .28) art.buildingDebris(ctx, b, b.x - camera, ground, (p - .28) / .70, time);
        }
      }
    }
    const visibleLines = metroLinesInRange(camera - 40, camera + width + 40);
    for (const line of visibleLines) {
      for (let i = 0; i < line.spans.length; i++) {
        const rail = line.spans[i];
        if (rail.x + rail.width <= camera - 20 || rail.x >= camera + width + 20) continue;
        const leftBroken = i > 0 && line.spans[i - 1].hp <= 0;
        const rightBroken = i < line.spans.length - 1 && line.spans[i + 1].hp <= 0;
        art.metroViaduct(ctx, rail, leftBroken, rightBroken, camera, ground, time);
      }
    }
    for (const line of visibleLines) {
      const lineTrains = run.trains.filter((t) => t.line === line);
      if (!lineTrains.length) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.round(line.startX + 24 - camera), 0, Math.round(line.endX - line.startX - 48), height);
      ctx.clip();
      for (const train of lineTrains) {
        for (const car of train.cars) {
          if (car.state === "rail" && car.x > camera - 45 && car.x < camera + width + 45) {
            art.metroCar(ctx, car, car.x - camera, car.y, time);
          }
        }
      }
      ctx.restore();
    }
    const poles = around(camera - 260, camera + width + 260).flatMap((chunk) => chunk.poles);
    for (let i = 1; i < poles.length; i++) {
      const left = poles[i - 1];
      const right = poles[i];
      if (right.x >= camera && left.x <= camera + width && right.x - left.x < 260) {
        art.powerWire(ctx, left, right, camera, ground);
      }
    }
    for (const pole of poles) {
      if (pole.x > camera - 70 && pole.x < camera + width + 70) {
        art.powerPole(ctx, pole, pole.x - camera, ground, time);
      }
    }
    for (const chunk of chunks) {
      for (const lamp of chunk.lamps) {
        if (lamp > camera - 22 && lamp < camera + width + 22) {
          art.streetLamp(ctx, lamp - camera, ground, time, art.hash(lamp));
        }
      }
      for (const tree of chunk.trees) {
        if (tree.x > camera - 48 && tree.x < camera + width + 48) {
          art.streetTree(ctx, tree, tree.x - camera, ground, time);
        }
      }
      for (const signal of chunk.signals) {
        if (signal.x > camera - 68 && signal.x < camera + width + 68) {
          art.streetSignal(ctx, signal, signal.x - camera, ground, time);
        }
      }
      for (const sign of chunk.signs) {
        if (sign.x > camera - 115 && sign.x < camera + width + 115) {
          art.streetSign(ctx, sign, sign.x - camera, ground, time);
        }
      }
      for (const s of chunk.scooters) {
        if (s.x > camera - 24 && s.x < camera + width + 24) {
          art.scooter(ctx, s, s.x - camera, ground, time);
        }
      }
    }
    if (camera < roadsideFire + 35 && camera + width > roadsideFire - 35) {
      art.rubble(ctx, roadsideFire - 12 - camera, 28, ground, 72, .72);
      art.rubble(ctx, 226 - camera, 19, ground, 12, .52);
      art.fire(ctx, roadsideFire - camera, ground - 1, 17, time, 7);
      art.fire(ctx, roadsideFire + 10 - camera, ground - 1, 10, time, 3);
    }

    for (const chunk of chunks) {
      for (const wreck of chunk.wrecks) {
        if (wreck.x > camera - 30 && wreck.x < camera + width + 30) {
          art.wreck(ctx, wreck, wreck.x - camera, wreck.y, time);
        }
      }
      for (const person of chunk.casualties) {
        if (person.x > camera - 18 && person.x < camera + width + 18) {
          art.pedestrian(ctx, person, person.x - camera);
        }
      }
    }
    for (const rb of run.roadblocks) {
      if (rb.hp > 0 && rb.x > camera - 32 && rb.x < camera + width + 32) {
        art.roadblock(ctx, rb, rb.x - camera, rb.y, time);
      }
    }
    for (const person of run.people) {
      if (person.x > camera - 18 && person.x < camera + width + 18) {
        art.pedestrian(ctx, person, person.x - camera);
      }
    }
    for (const crash of run.crashes) art.enemy(ctx, crash, crash.x - camera, crash.y, time);
    for (const load of run.craneLoads) art.craneLoad(ctx, load, load.x - camera);
    for (const train of run.trains) {
      for (const car of train.cars) {
        if (car.state === "airborne" && car.x > camera - 45 && car.x < camera + width + 45) {
          art.metroCar(ctx, car, car.x - camera, car.y, time);
        }
      }
    }
    for (const unit of [...run.units].sort((a, b) => a.y - b.y)) {
      if (unit.hp <= 0) continue;
      art.enemy(ctx, unit, unit.x - camera, unit.y, time);
      if (unit.flash) art.enemyFlash(ctx, unit, camera);
    }
    for (const shot of run.returnFire) art.enemyProjectile(ctx, shot, shot.x - camera, shot.y);
    for (const shot of run.shots) art.missile(ctx, shot, shot.x - camera, shot.y);
    for (const p of run.particles) if (p.kind === "smoke" || p.kind === "dust") drawParticle(p, camera);
    art.mech(ctx, player, player.x - camera, ground + player.y, ground + player.floor, time, run.firing);
    for (const chunk of chunks) {
      const river = chunk.river;
      if (river && river.right > camera - 20 && river.left < camera + width + 20) {
        const boats = run.units.filter((u) => u.hp > 0 && u.river === river);
        art.riverFront(ctx, river, camera, ground, height, time, player, boats);
      }
    }
    for (const p of run.particles) if (p.kind !== "smoke" && p.kind !== "dust") drawParticle(p, camera);
    for (const blast of run.blasts) drawBlast(blast, camera);
    drawMissileLock(camera);
    art.ambient(ctx, width, height, camera, time);
    if (run.flash > 0 && !reducedMotion.matches) {
      ctx.globalAlpha = Math.min(.42, run.flash * .62);
      art.rect(ctx, 0, 0, width, height, "#ffe3b3");
      ctx.globalAlpha = 1;
    }
    drawRadar();
  }

  function frame(now) {
    const dt = Math.min(1 / 24, (now - lastFrame) / 1000);
    lastFrame = now;
    if (!paused) {
      update(dt);
      render();
    }
    requestAnimationFrame(frame);
  }

  document.querySelectorAll("[data-icon]").forEach((canvas) => drawIcon(canvas));
  resize();
  restart();
  hookControls();
  new ResizeObserver(() => {
    resize();
    render();
  }).observe(viewport);
  requestAnimationFrame(frame);
})();
