"use strict";

window.ArcadeArt = (() => {
  const skyline = new Image();
  skyline.src = "assets/dusk-city.png";
  const tau = Math.PI * 2;
  const palettes = {
    office: ["#201b31", "#292438", "#40354e", "#53445e", "#765b73", "#ffd08c"],
    apartments: ["#251c34", "#3d273c", "#5b3c4c", "#79515b", "#a57470", "#ffbc82"],
    tower: ["#211d33", "#2e293e", "#49405a", "#605574", "#83718a", "#ffe09b"],
    factory: ["#241c2c", "#392736", "#573943", "#774c4c", "#aa6e5c", "#ffd17b"]
  };
  const signLetters = {
    A: ["010", "101", "111", "101", "101"], B: ["110", "101", "110", "101", "110"],
    C: ["011", "100", "100", "100", "011"], D: ["110", "101", "101", "101", "110"],
    E: ["111", "100", "110", "100", "111"], F: ["111", "100", "110", "100", "100"],
    H: ["101", "101", "111", "101", "101"], I: ["111", "010", "010", "010", "111"],
    G: ["011", "100", "101", "101", "011"], L: ["100", "100", "100", "100", "111"],
    S: ["011", "100", "010", "001", "110"],
    K: ["101", "101", "110", "101", "101"], M: ["10001", "11011", "10101", "10001", "10001"],
    N: ["1001", "1101", "1011", "1001", "1001"], O: ["010", "101", "101", "101", "010"],
    P: ["1110", "1001", "1110", "1000", "1000"], R: ["110", "101", "110", "101", "101"],
    T: ["111", "010", "010", "010", "010"], V: ["101", "101", "101", "101", "010"],
    W: ["10001", "10001", "10101", "11011", "10001"],
    X: ["101", "101", "010", "101", "101"]
  };
  const storefronts = {
    bank, diner, mart, cinema, gasStation, garage, overpass,
    oilTank, petrochem, manufacturing, hotel, apartments, glassOffice, clockTower, school, townhouse, taiwanRow, mall, arcade, warehouse, lighthouse,
    fountain, gazebo, greenhouse, taiwanTemple, nightMarket, construction, towerCrane
  };
  const coats = [
    ["#659eaa", "#acd7d2", "#355463"], ["#b16b89", "#e9a3b1", "#6d405e"],
    ["#c58757", "#ffcc91", "#855754"], ["#756cbd", "#b3a6ea", "#473960"],
    ["#769b74", "#b4c899", "#465b59"], ["#a46f63", "#e4ad9a", "#634258"]
  ];
  const skinColors = ["#ffcfab", "#d8997c", "#ae746a", "#f4b5a4"];
  const uniforms = {
    officer: ["#505575", "#9eacd0", "#343b57"],
    infantry: ["#66685e", "#aa9b80", "#3b4046"]
  };
  const storefrontDebris = {
    bank: ["#806370", "#d7ac98"], diner: ["#95465b", "#eeb194"], mart: ["#486d70", "#9cae90"],
    cinema: ["#795064", "#d4828d"], gasStation: ["#647366", "#dab791"],
    garage: ["#665e77", "#ad9eab"], overpass: ["#62566c", "#b69d9c"],
    oilTank: ["#6b5868", "#d99d73"], petrochem: ["#5c5268", "#c29284"],
    manufacturing: ["#615367", "#c4a399"], hotel: ["#7d5866", "#d9a999"],
    apartments: ["#7d5663", "#d6a899"], glassOffice: ["#46687d", "#a8e0e3"],
    clockTower: ["#7a626f", "#cfa899"], school: ["#8a545e", "#dfb29d"],
    townhouse: ["#7d636e", "#d6ad98"], taiwanRow: ["#735d66", "#bfa08e"], mall: ["#546175", "#b8cbd1"],
    arcade: ["#5c3c68", "#e38ca6"], warehouse: ["#566473", "#a8b3b5"],
    lighthouse: ["#a1555e", "#dfc4b0"],
    fountain: ["#7e7180", "#d4c3c0"], gazebo: ["#4f6f75", "#d9c2b2"], greenhouse: ["#577b84", "#b5d9d1"],
    taiwanTemple: ["#a34344", "#f2b86d"], nightMarket: ["#8f465c", "#f5c284"],
    construction: ["#5f596b", "#b89f8e"], towerCrane: ["#b8823c", "#ffe08c"]
  };
  const tracerArt = {
    sidearm: { length: 6, width: 1, edge: "#a86769", core: "#ffe7b3" },
    roofRifle: { length: 12, width: 1.25, edge: "#9c5368", core: "#fff0bd" },
    heliGun: { length: 13, width: 1.2, edge: "#8a567c", core: "#ffe0bd" },
    blackHawkGun: { length: 17, width: 1.45, edge: "#9e535d", core: "#ffecad" },
    boatGun: { length: 14, width: 1.3, edge: "#5c7ca6", core: "#ffe8b8" },
    minigun: { length: 23, width: 1.75, edge: "#b44b5c", core: "#fff3b1" },
    autocannon: { length: 24, width: 1.5, edge: "#7481bc", core: "#ecf6ff" }
  };

  function hash(seed) {
    const n = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return n - Math.floor(n);
  }

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }

  function poly(ctx, color, points) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(Math.round(points[0]), Math.round(points[1]));
    for (let i = 2; i < points.length; i += 2) {
      ctx.lineTo(Math.round(points[i]), Math.round(points[i + 1]));
    }
    ctx.closePath();
    ctx.fill();
  }

  function stroke(ctx, color, points, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
    ctx.stroke();
  }

  function background(ctx, width, height, camera) {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, "#39102e");
    gradient.addColorStop(.58, "#bb3857");
    gradient.addColorStop(.9, "#ff8960");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    if (!skyline.complete || !skyline.naturalWidth) return;

    const tileWidth = 702;
    const tileHeight = height - 12;
    const drift = camera * .16 + (672 - width) * .38;
    const start = Math.floor(drift / tileWidth);
    for (let tile = start; tile * tileWidth < drift + width; tile++) {
      const left = Math.round(tile * tileWidth - drift);
      ctx.save();
      ctx.translate(left, -3);
      if (tile % 2 !== 0) {
        ctx.translate(tileWidth, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(skyline, 0, 0, tileWidth, tileHeight);
      ctx.restore();
    }
    rect(ctx, 0, 0, width, height, "#35204213");
  }

  function street(ctx, width, ground, height, camera) {
    rect(ctx, 0, ground - 3, width, height - ground + 3, "#1e192b");
    rect(ctx, 0, ground - 2, width, 3, "#796078");
    rect(ctx, 0, ground + 1, width, 2, "#382b42");
    rect(ctx, 0, ground + 4, width, 1, "#0e1021");
    rect(ctx, 0, ground + 5, width, 8, "#282235");
    rect(ctx, 0, ground + 13, width, 1, "#32283d");
    rect(ctx, 0, ground + 19, width, 2, "#100f1c");
    for (let x = -((camera * .96) % 49); x < width; x += 49) {
      rect(ctx, x, ground + 12, 21, 1, "#85605f");
      rect(ctx, x + 2, ground + 13, 17, 1, "#4a394a");
    }
    for (let x = -(camera % 28); x < width; x += 28) {
      rect(ctx, x, ground - 2, 1, 3, "#48384b");
      rect(ctx, x + 8, ground + 6, 3, 1, "#4a3850");
      rect(ctx, x + 22, ground + 8, 5, 1, "#1b1627");
    }
  }

  function streetLamp(ctx, x, y, time, seed) {
    const glow = ctx.createRadialGradient(x + 10, y - 31, 0, x + 10, y - 31, 17);
    glow.addColorStop(0, "#ffba7750");
    glow.addColorStop(1, "#ffae6600");
    rect(ctx, x - 2, y - 3, 5, 3, "#39253e");
    rect(ctx, x, y - 31, 2, 30, "#2e2439");
    rect(ctx, x + 1, y - 29, 1, 27, "#76526a");
    rect(ctx, x + 1, y - 34, 11, 3, "#39283e");
    rect(ctx, x + 7, y - 31, 6, 2, seed > .16 ? "#ffd1a1" : "#8b5a70");
    if (seed > .16 && Math.sin(time * 8 + seed) > -.97) {
      ctx.fillStyle = glow;
      ctx.fillRect(x - 8, y - 47, 36, 31);
    }
  }

  function streetTree(ctx, tree, x, y, time = 0) {
    const h = tree.height;
    const spread = Math.round(h * .38);
    const lean = Math.round((hash(tree.seed + 3) - .5) * 7);
    const broken = tree.hp <= 0;
    const autumn = Boolean(tree.autumn);
    const deep = autumn ? "#3c2334" : "#24323f";
    const mid = autumn ? "#8f4e52" : "#4b6254";
    const hi1 = autumn ? "#d98d6c" : "#8e966c";
    const hi2 = autumn ? "#bf6d5c" : "#738564";
    const hi3 = autumn ? "#a35a57" : "#5e755b";

    ctx.save();
    ctx.translate(Math.round(x), y);
    // Stone/soil tree planter box along sidewalk.
    rect(ctx, -8, -2, 16, 4, "#493742");
    rect(ctx, -6, -1, 12, 2, "#6b5058");

    if (broken) {
      const fall = Math.min(1, (time - (tree.destroyedAt || 0)) / .44);
      // Splintered stump left in planter.
      poly(ctx, "#523846", [-3, 0, -3, -6, -1, -9, 1, -6, 3, -8, 3, 0]);
      rect(ctx, -2, -5, 2, 2, "#bd8972");
      ctx.translate((tree.fallDirection || 1) * 3, -4);
      ctx.rotate((tree.fallDirection || 1) * fall * fall * 1.52);
    }

    const trunkH = Math.max(16, Math.round(h * .58));
    rect(ctx, -2, -trunkH, 4, trunkH, "#553b48");
    rect(ctx, 0, -trunkH + 2, 1, trunkH - 4, "#96715f");
    stroke(ctx, "#6e4e58", [-1, -Math.round(trunkH * .7), -6, -Math.round(trunkH * .95), -8, -trunkH], 2);
    stroke(ctx, "#6e4e58", [1, -Math.round(trunkH * .65), 6, -Math.round(trunkH * .92)], 1.5);

    const sway = broken ? 0 : Math.round(Math.sin(time * 1.6 + tree.seed) * .9);
    poly(ctx, deep, [-spread + sway, -h + 10, -spread + sway, -h + 6, lean - 8 + sway, -h + 6, lean - 8 + sway, -h + 2,
      lean - 3 + sway, -h + 2, lean - 3 + sway, -h, lean + 5 + sway, -h, lean + 5 + sway, -h + 3, spread - 2 + sway, -h + 3,
      spread - 2 + sway, -h + 8, spread + 3 + sway, -h + 8, spread + 3 + sway, -h + 14, spread + sway, -h + 14,
      spread + sway, -h + 18, 5 + sway, -h + 18, 5 + sway, -h + 22, -6 + sway, -h + 22, -6 + sway, -h + 18, -spread + sway, -h + 18]);
    poly(ctx, mid, [-spread + 1 + sway, -h + 10, lean - 7 + sway, -h + 7, lean - 7 + sway, -h + 4, lean - 2 + sway, -h + 4,
      lean - 2 + sway, -h + 2, lean + 4 + sway, -h + 2, lean + 4 + sway, -h + 5, spread - 4 + sway, -h + 5,
      spread - 4 + sway, -h + 9, spread + sway, -h + 9, spread + sway, -h + 13, spread - 4 + sway, -h + 13, 1 + sway, -h + 17,
      -spread + 2 + sway, -h + 15]);
    rect(ctx, lean - 4 + sway, -h + 4, 9, 2, hi1);
    rect(ctx, lean - 8 + sway, -h + 7, 8, 2, hi2);
    rect(ctx, spread - 7 + sway, -h + 9, 5, 2, hi2);
    rect(ctx, -spread + 3 + sway, -h + 13, 8, 1, hi3);
    rect(ctx, 0 + sway, -h + 14, 6, 2, deep);
    ctx.restore();

    if (broken && tree.burning && time - tree.destroyedAt < 3.6) {
      const fade = 1 - (time - tree.destroyedAt) / 3.6;
      fire(ctx, x + (tree.fallDirection || 1) * 14, y - 3, 11 * fade, time, tree.seed);
    }
  }

  function parkBackdrop(ctx, park, camera, ground, time) {
    const left = Math.round(park.left - camera);
    const right = Math.round(park.right - camera);
    const span = right - left;
    if (span <= 0) return;

    ctx.save();
    // Rolling twilight park lawn hills behind the park fence.
    const hillPoints = [left, ground];
    const steps = Math.max(8, Math.round(span / 42));
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const hx = left + span * f;
      const rise = Math.sin(f * Math.PI) * (15 + Math.sin(f * 11 + park.seed) * 6);
      hillPoints.push(hx, ground - rise);
    }
    hillPoints.push(right, ground);
    poly(ctx, "#23333c", hillPoints);

    const midPoints = [left, ground];
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const hx = left + span * f;
      const rise = Math.sin(f * Math.PI) * (10 + Math.cos(f * 9 + park.seed) * 4);
      midPoints.push(hx, ground - rise);
    }
    midPoints.push(right, ground);
    poly(ctx, "#3b524c", midPoints);
    rect(ctx, left + 4, ground - 6, span - 8, 6, "#4d6656");
    rect(ctx, left + 8, ground - 6, span - 16, 1, "#84946d");

    // Soft background park tree silhouettes along the distant lawn.
    for (let tx = park.left + 26; tx < park.right - 26; tx += 46) {
      const s = hash(tx * .13 + park.seed);
      if (s < .28) continue;
      const sx = Math.round(tx - camera);
      const th = 22 + Math.round(s * 18);
      const tw = 11 + Math.round(hash(tx * .27) * 7);
      rect(ctx, sx - 1, ground - th + 8, 2, th - 8, "#31293a");
      poly(ctx, s > .74 ? "#4a2c3d" : "#243740", [sx - tw, ground - th + 10, sx - tw + 3, ground - th + 3,
        sx, ground - th, sx + tw - 3, ground - th + 3, sx + tw, ground - th + 10, sx + tw - 2, ground - th + 15,
        sx - tw + 2, ground - th + 15]);
      rect(ctx, sx - Math.round(tw * .5), ground - th + 3, tw, 2, s > .74 ? "#a86662" : "#6c8065");
    }

    // Scenic park pond with sunset reflections & tiny wooden bridge (on full park blocks).
    if (park.pond) {
      const px = Math.round(park.pond.x - camera);
      const pw = park.pond.width;
      poly(ctx, "#2b3b4c", [px - 4, ground - 2, px + 6, ground - 8, px + pw - 6, ground - 8, px + pw + 4, ground - 2]);
      poly(ctx, "#26405c", [px, ground - 2, px + 8, ground - 7, px + pw - 8, ground - 7, px + pw, ground - 2]);
      for (let i = 0; i < 6; i++) {
        const drift = Math.sin(time * 2 + i * 2.1) * 3;
        rect(ctx, px + 10 + i * ((pw - 24) / 6) + drift, ground - 6 + (i % 2) * 2, 10, 1,
          i % 2 ? "#e8977899" : "#89b7c488");
      }
      // Little arched wooden park footbridge over the pond.
      const bx = px + Math.round(pw * .5);
      stroke(ctx, "#6e4e52", [bx - 16, ground - 4, bx, ground - 11, bx + 16, ground - 4], 2);
      stroke(ctx, "#c2937c", [bx - 15, ground - 7, bx, ground - 14, bx + 15, ground - 7], 1);
      for (const post of [-12, -5, 0, 5, 12]) rect(ctx, bx + post, ground - 13 + Math.abs(post) * .35, 1, 5, "#876161");
    }

    // Wrought-iron low park fence with stone gate posts & open entrances.
    for (let fx = left + 2; fx < right - 4; fx += 7) {
      const worldX = fx + camera;
      const inGate = park.gates.some((gx) => Math.abs(worldX - gx) < 22);
      if (inGate) continue;
      rect(ctx, fx, ground - 9, 1, 9, "#2d2538");
      rect(ctx, fx, ground - 10, 1, 1, "#826f82");
    }
    rect(ctx, left, ground - 8, span, 1, "#4a3c52");
    rect(ctx, left, ground - 3, span, 1, "#4a3c52");
    for (const gx of park.gates) {
      const screenGx = Math.round(gx - camera);
      // Clear fence rails across the open gate entrance & add twin stone pillars.
      rect(ctx, screenGx - 21, ground - 10, 42, 10, "#4d6656");
      rect(ctx, screenGx - 18, ground - 5, 36, 5, "#786675"); // Paved park footpath entrance.
      for (const side of [-22, 17]) {
        rect(ctx, screenGx + side, ground - 16, 6, 16, "#5c4d63");
        rect(ctx, screenGx + side, ground - 16, 2, 16, "#a8929e");
        rect(ctx, screenGx + side - 1, ground - 18, 8, 3, "#c4a8a8");
      }
    }

    // Cozy wooden park benches & warm globe park lamps along the park path.
    for (const bx of park.benches) {
      const sx = Math.round(bx - camera);
      rect(ctx, sx - 9, ground - 4, 18, 2, "#875c54");
      rect(ctx, sx - 9, ground - 7, 18, 2, "#a87464");
      rect(ctx, sx - 8, ground - 7, 2, 7, "#362b3f");
      rect(ctx, sx + 6, ground - 7, 2, 7, "#362b3f");
    }
    for (const lx of park.lamps) {
      const sx = Math.round(lx - camera);
      rect(ctx, sx - 2, ground - 3, 5, 3, "#36293d");
      rect(ctx, sx, ground - 26, 2, 24, "#2d2438");
      rect(ctx, sx, ground - 24, 1, 20, "#756178");
      rect(ctx, sx - 2, ground - 31, 6, 5, "#ffe4a3");
      rect(ctx, sx - 1, ground - 30, 4, 3, "#fff6d6");
      const glow = ctx.createRadialGradient(sx + 1, ground - 29, 0, sx + 1, ground - 29, 15);
      glow.addColorStop(0, "#ffd28a55");
      glow.addColorStop(1, "#ffba7000");
      ctx.fillStyle = glow;
      ctx.fillRect(sx - 14, ground - 44, 30, 30);
    }
    ctx.restore();
  }

  function fountain(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const mid = x + w / 2;

    // Animated sparkling fountain water arcs & mist!
    if (!b || b.hp > 0) {
      const jetH = 12 + Math.round(Math.sin(time * 8 + (b?.seed || 0)) * 2);
      rect(ctx, mid - 2, y + 6 - jetH + 10, 4, jetH, "#b8e6ed");
      rect(ctx, mid - 1, y + 6 - jetH + 10, 2, jetH, "#eefaff");
      for (const dir of [-1, 1]) {
        stroke(ctx, "#8ec9d6", [mid, y + 10, mid + dir * 13, y + 14, mid + dir * 22, floor - 14], 1.5);
        stroke(ctx, "#d8f5fa", [mid, y + 20, mid + dir * 18, y + 24, mid + dir * 27, floor - 13], 1);
      }
    }

    // Ornate carved stone tiered fountain bowls.
    rect(ctx, mid - 4, y + 14, 8, floor - y - 24, "#7a6d7e");
    rect(ctx, mid - 3, y + 14, 3, floor - y - 24, "#c9b5b8");
    poly(ctx, "#524659", [mid - 16, y + 20, mid + 16, y + 20, mid + 10, y + 26, mid - 10, y + 26]);
    rect(ctx, mid - 15, y + 19, 30, 2, "#d8c3c2");
    poly(ctx, "#524659", [mid - 25, y + 30, mid + 25, y + 30, mid + 17, y + 36, mid - 17, y + 36]);
    rect(ctx, mid - 24, y + 29, 48, 2, "#d8c3c2");

    // Wide stone basin filled with shimmering blue water.
    rect(ctx, x + 2, floor - 14, w - 4, 14, "#4b3e52");
    rect(ctx, x + 4, floor - 12, w - 8, 12, "#877787");
    rect(ctx, x + 2, floor - 14, w - 4, 3, "#d6c2c0");
    rect(ctx, x + 6, floor - 13, w - 12, 3, "#548ca3");
    const ripple = Math.round(Math.sin(time * 6) * 4);
    rect(ctx, mid - 12 + ripple, floor - 13, 10, 1, "#d8f5fa");
    rect(ctx, mid + 6 - ripple, floor - 12, 8, 1, "#ffe3b8");
    rect(ctx, x, floor - 3, w, 3, "#6b5a6e");
  }

  function gazebo(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const mid = x + w / 2;
    const eavesY = y + 22;

    // Scalloped copper-teal Victorian pavilion cupola roof.
    poly(ctx, "#2c404a", [x - 2, eavesY, x + 12, y + 9, mid, y + 3, x + w - 12, y + 9, x + w + 2, eavesY]);
    poly(ctx, "#4e757a", [x + 3, eavesY, x + 15, y + 10, mid, y + 5, x + w - 15, y + 10, x + w - 3, eavesY]);
    poly(ctx, "#7fa8a3", [x + 12, eavesY, mid - 4, y + 8, mid + 3, y + 8, mid + 4, eavesY]);
    rect(ctx, mid - 1, y - 4, 2, 8, "#dfc0a3");
    rect(ctx, x, eavesY, w, 3, "#d9c2b2");

    // Warm hanging pavilion lantern & glowing interior backdrop.
    const glow = ctx.createRadialGradient(mid, eavesY + 12, 0, mid, eavesY + 12, 24);
    glow.addColorStop(0, "#ffd98c66");
    glow.addColorStop(1, "#ffba7000");
    ctx.fillStyle = glow;
    ctx.fillRect(mid - 24, eavesY, 48, 36);
    rect(ctx, mid - 1, eavesY + 3, 2, 5, "#3a2e42");
    rect(ctx, mid - 3, eavesY + 8, 6, 6, "#ffe6a6");

    // Slender cream wooden columns, ornate railings & elevated bandstand deck.
    for (const cx of [x + 7, x + Math.round(w * .32), x + Math.round(w * .68), x + w - 10]) {
      rect(ctx, cx, eavesY + 3, 3, floor - eavesY - 12, "#87727d");
      rect(ctx, cx, eavesY + 3, 1, floor - eavesY - 12, "#ebd7cb");
    }
    rect(ctx, x + 6, floor - 20, w - 12, 2, "#ebd7cb");
    for (let rx = x + 9; rx < x + w - 10; rx += 5) {
      if (Math.abs(rx - mid) < 9) continue;
      rect(ctx, rx, floor - 18, 1, 9, "#c4abaa");
    }
    rect(ctx, x + 3, floor - 10, w - 6, 10, "#5e4656");
    rect(ctx, x + 2, floor - 10, w - 4, 2, "#d4b5a5");
    rect(ctx, mid - 11, floor - 7, 22, 3, "#9c7e84");
    rect(ctx, mid - 13, floor - 4, 26, 4, "#7a616d");
  }

  function greenhouse(ctx, x, y, w, h) {
    const floor = y + h;
    const mid = x + w / 2;
    const archY = y + 24;

    // Arched Victorian glass-and-iron botanical conservatory dome!
    poly(ctx, "#324757", [x + 2, archY, x + 10, y + 10, mid - 18, y + 2, mid + 18, y + 2, x + w - 10, y + 10, x + w - 2, archY]);
    poly(ctx, "#5b8996", [x + 5, archY, x + 13, y + 11, mid - 16, y + 4, mid + 16, y + 4, x + w - 13, y + 11, x + w - 5, archY]);
    rect(ctx, mid - 14, y + 4, 28, 3, "#b3e0dc");
    rect(ctx, x, archY, w, floor - archY, "#2e3d4f");
    rect(ctx, x + 2, archY + 1, w - 4, floor - archY - 11, "#547f8c");

    // Warm interior conservatory glow & lush tropical foliage silhouettes inside glass!
    rect(ctx, x + 5, archY + 8, w - 10, floor - archY - 18, "#d9ae7e44");
    for (const px of [x + 20, mid, x + w - 20]) {
      rect(ctx, px - 1, floor - 34, 2, 24, "#3b4744");
      poly(ctx, "#3b594d", [px - 11, floor - 28, px - 4, floor - 38, px + 4, floor - 38, px + 11, floor - 28, px, floor - 24]);
      rect(ctx, px - 6, floor - 35, 10, 2, "#739972");
    }

    // Fine cream-white iron glass mullions & central arched doorway.
    for (let gx = x + 12; gx < x + w - 6; gx += 12) {
      rect(ctx, gx, y + 8, 1, floor - y - 18, "#c2d9d4");
    }
    rect(ctx, x + 2, archY, w - 4, 2, "#d8e6df");
    rect(ctx, x + 2, floor - 24, w - 4, 1, "#a6c7c4");
    rect(ctx, mid - 10, floor - 26, 20, 26, "#314452");
    rect(ctx, mid - 8, floor - 23, 16, 23, "#e6b885");
    rect(ctx, mid - 1, floor - 23, 2, 23, "#415463");
    // Low stone foundation wall.
    rect(ctx, x, floor - 10, w, 10, "#5e5063");
    rect(ctx, x, floor - 10, w, 2, "#c9b3b5");
  }

  function nightMarketBackdrop(ctx, market, camera, ground, time) {
    const left = Math.round(market.left - camera);
    const right = Math.round(market.right - camera);
    const span = right - left;
    if (right < -20 || left > ctx.canvas.width + 20) return;

    // Warm temple-plaza tiled sidewalk band.
    rect(ctx, left, ground - 4, span, 4, "#4b2c3d");
    for (let tx = left; tx < right; tx += 12) {
      rect(ctx, tx, ground - 3, 10, 2, ((tx - left) / 12) % 2 ? "#7a444f" : "#613646");
    }

    // Overhead festive red & gold Taiwanese temple/night-market lantern garlands (紅黃燈籠串)!
    const posts = [];
    for (let px = market.left + 12; px <= market.right - 12; px += 108) posts.push(Math.round(px - camera));
    for (const px of posts) {
      rect(ctx, px - 1, ground - 90, 2, 90, "#3a2538");
      rect(ctx, px, ground - 88, 1, 86, "#8c5761");
    }
    for (let i = 0; i < posts.length - 1; i++) {
      const x1 = posts[i];
      const x2 = posts[i + 1];
      const topY = ground - 86;
      const sag = 13;
      ctx.beginPath();
      ctx.strokeStyle = "#331e33";
      ctx.lineWidth = 1;
      ctx.moveTo(x1, topY);
      ctx.quadraticCurveTo((x1 + x2) / 2, topY + sag, x2, topY);
      ctx.stroke();

      const count = 7;
      for (let k = 1; k <= count; k++) {
        const t = k / (count + 1);
        const lx = x1 + (x2 - x1) * t;
        const ly = topY + 2 * t * (1 - t) * sag;
        const sway = Math.round(Math.sin(time * 2.8 + i * 2 + k) * .9);
        const gold = (k + i) % 3 === 0;
        const glow = ctx.createRadialGradient(lx + sway, ly + 4, 0, lx + sway, ly + 4, 10);
        glow.addColorStop(0, gold ? "#ffd87a55" : "#ff665450");
        glow.addColorStop(1, "#ff665400");
        ctx.fillStyle = glow;
        ctx.fillRect(lx - 10, ly - 6, 20, 20);
        rect(ctx, lx + sway, ly, 1, 2, "#2c1d2e");
        rect(ctx, lx + sway - 2, ly + 2, 5, 5, gold ? "#f2b857" : "#d94346");
        rect(ctx, lx + sway - 1, ly + 3, 3, 3, gold ? "#fff0ad" : "#ff9b7a");
        rect(ctx, lx + sway - 1, ly + 1, 3, 1, "#331d2c");
        rect(ctx, lx + sway - 1, ly + 7, 3, 1, "#ffd27a");
        rect(ctx, lx + sway, ly + 8, 1, 2, "#e89456");
      }
    }
  }

  function taiwanTemple(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    const mid = x + w / 2;
    const topEaveY = y + 26;
    const mainEaveY = y + 54;

    // Upper tier sweeping Minnan swallowtail roof (重簷燕尾脊 / 飛簷翹角)!
    const uW = Math.round(w * .66);
    const uL = mid - uW / 2;
    const uR = mid + uW / 2;
    // Ornate central ridge finial (雙龍搶珠).
    rect(ctx, mid - 12, y + 4, 24, 3, "#e8a554");
    rect(ctx, mid - 2, y + 1, 4, 4, "#fff0ad");
    poly(ctx, "#d95b43", [mid - 16, y + 6, mid - 11, y + 2, mid - 6, y + 6]);
    poly(ctx, "#d95b43", [mid + 6, y + 6, mid + 11, y + 2, mid + 16, y + 6]);
    // Sweeping upturned swallowtail upper roof body.
    poly(ctx, "#4a1f2d", [uL - 8, topEaveY - 5, uL - 2, topEaveY + 3, uR + 2, topEaveY + 3,
      uR + 8, topEaveY - 5, mid + 16, y + 6, mid - 16, y + 6]);
    poly(ctx, "#d66d40", [uL - 6, topEaveY - 4, uL, topEaveY + 1, uR, topEaveY + 1,
      uR + 6, topEaveY - 4, mid + 14, y + 8, mid - 14, y + 8]);
    // Glazed golden ridge trim & ceramic tile ribs.
    stroke(ctx, "#ffcf78", [uL - 7, topEaveY - 5, uL + 6, topEaveY - 1, mid - 14, y + 8,
      mid + 14, y + 8, uR - 6, topEaveY - 1, uR + 7, topEaveY - 5], 1.5);
    for (let tx = uL + 4; tx < uR - 3; tx += 5) {
      rect(ctx, tx, y + 12, 1, topEaveY - y - 11, "#9c3e38");
    }
    rect(ctx, uL, topEaveY + 1, uW, 2, "#4b8c80");

    // Upper clerestory hall (二樓鐘鼓樓/藻井窗).
    rect(ctx, uL + 6, topEaveY + 3, uW - 12, mainEaveY - topEaveY - 12, "#6b2635");
    rect(ctx, uL + 8, topEaveY + 5, uW - 16, 3, "#49877b");
    for (let wx = uL + 12; wx < uR - 14; wx += 11) {
      rect(ctx, wx, topEaveY + 9, 7, 9, "#361829");
      rect(ctx, wx + 1, topEaveY + 10, 5, 7, "#ffcf85");
      rect(ctx, wx + 3, topEaveY + 10, 1, 7, "#9e3740");
    }

    // Lower sweeping main swallowtail roof (主殿大飛簷)!
    poly(ctx, "#401a28", [x - 7, mainEaveY - 6, x - 2, mainEaveY + 4, x + w + 2, mainEaveY + 4,
      x + w + 7, mainEaveY - 6, uR + 2, mainEaveY - 14, uL - 2, mainEaveY - 14]);
    poly(ctx, "#d97343", [x - 5, mainEaveY - 5, x, mainEaveY + 2, x + w, mainEaveY + 2,
      x + w + 5, mainEaveY - 5, uR, mainEaveY - 12, uL, mainEaveY - 12]);
    stroke(ctx, "#ffd47d", [x - 6, mainEaveY - 6, x + 8, mainEaveY - 1, uL, mainEaveY - 12,
      uR, mainEaveY - 12, x + w - 8, mainEaveY - 1, x + w + 6, mainEaveY - 6], 1.5);
    for (let tx = x + 5; tx < x + w - 4; tx += 5) {
      rect(ctx, tx, mainEaveY - 10, 1, 12, "#9c3e38");
    }
    // Ornate carved beam fascia (彩繪斗拱橫樑).
    rect(ctx, x + 3, mainEaveY + 2, w - 6, 4, "#3b756d");
    rect(ctx, x + 3, mainEaveY + 6, w - 6, 3, "#e3a654");
    for (let dx = x + 6; dx < x + w - 6; dx += 6) rect(ctx, dx, mainEaveY + 3, 2, 3, "#d94a48");

    // Main hall recessed warm sanctuary interior & ornate red doors.
    rect(ctx, x + 5, mainEaveY + 9, w - 10, floor - mainEaveY - 18, "#381828");
    rect(ctx, x + 8, mainEaveY + 11, w - 16, floor - mainEaveY - 22, "#6e2938");
    // Glowing central sanctuary altar doorway.
    rect(ctx, mid - 15, floor - 34, 30, 26, "#2c1220");
    rect(ctx, mid - 12, floor - 32, 24, 24, "#eb9d5b");
    rect(ctx, mid - 8, floor - 28, 16, 18, "#ffdf99");
    rect(ctx, mid - 3, floor - 21, 6, 11, "#7d2c38");
    // Illuminated gold-framed central temple plaque (廟匾).
    rect(ctx, mid - 17, mainEaveY + 10, 34, 10, "#ffcf75");
    rect(ctx, mid - 15, mainEaveY + 12, 30, 6, "#5c1b29");
    for (let gx = mid - 10; gx <= mid + 8; gx += 6) rect(ctx, gx, mainEaveY + 13, 4, 4, "#ffe7a3");

    // 4 bold vermilion lacquered dragon pillars (大紅朱柱) + hanging temple lanterns!
    const pillars = [x + 8, mid - 20, mid + 16, x + w - 12];
    for (const px of pillars) {
      rect(ctx, px, mainEaveY + 9, 4, floor - mainEaveY - 17, "#9e2e3b");
      rect(ctx, px, mainEaveY + 9, 2, floor - mainEaveY - 17, "#e06c63");
      rect(ctx, px - 1, floor - 11, 6, 3, "#b8a19a");
    }
    for (const lx of [x + 17, mid - 11, mid + 11, x + w - 17]) {
      const sway = Math.round(Math.sin(time * 3 + lx) * .6);
      rect(ctx, lx + sway - 2, mainEaveY + 11, 4, 5, "#e04044");
      rect(ctx, lx + sway - 1, mainEaveY + 12, 2, 3, "#ffcf7d");
      rect(ctx, lx + sway, mainEaveY + 16, 1, 2, "#ffd985");
    }

    // Raised granite stone steps (石階), twin guardian stone lions (石獅) & bronze incense burner (天公爐)!
    rect(ctx, x + 2, floor - 9, w - 4, 9, "#6e5c6b");
    rect(ctx, x + 2, floor - 9, w - 4, 2, "#ccb5ad");
    rect(ctx, mid - 18, floor - 6, 36, 3, "#a89296");
    rect(ctx, mid - 22, floor - 3, 44, 3, "#87737d");
    for (const sx of [mid - 28, mid + 22]) {
      rect(ctx, sx, floor - 14, 6, 5, "#9c888f");
      rect(ctx, sx + 1, floor - 18, 4, 4, "#c9b3ad");
      rect(ctx, sx - 1, floor - 10, 8, 2, "#594859");
    }
    // Bronze incense burner cauldron (天公爐) with gently rising incense smoke!
    rect(ctx, mid - 5, floor - 15, 10, 6, "#8c5c3e");
    rect(ctx, mid - 4, floor - 14, 8, 2, "#e0a960");
    rect(ctx, mid - 6, floor - 16, 2, 3, "#c48b4b");
    rect(ctx, mid + 4, floor - 16, 2, 3, "#c48b4b");
    rect(ctx, mid - 4, floor - 9, 2, 3, "#543734");
    rect(ctx, mid + 2, floor - 9, 2, 3, "#543734");
    if (!b || b.hp > 0) {
      for (let i = 0; i < 3; i++) {
        const rise = ((time * 12 + i * 7) % 18);
        const drift = Math.sin(time * 2.5 + i * 2) * 2.5;
        ctx.globalAlpha = Math.max(0, .48 - rise / 38);
        rect(ctx, mid - 1 + drift, floor - 17 - rise, 2, 2, "#e8d9cf");
      }
      ctx.globalAlpha = 1;
    }
  }

  function nightMarket(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    const seed = b?.seed || 5;
    const mid = x + w / 2;
    const isArch = hash(seed + 1.4) < .52;

    if (isArch) {
      // Variant A: Towering Taiwanese Night Market Entrance Archway (夜市牌樓) + flanking food stalls!
      const pillarL = x + 12;
      const pillarR = x + w - 18;
      const beamY = y + 20;

      // Sweeping curved tiled mini-roof over the archway.
      poly(ctx, "#3d1b2c", [x - 4, beamY - 2, x + 4, y + 6, x + w - 4, y + 6, x + w + 4, beamY - 2,
        x + w, beamY + 4, x, beamY + 4]);
      poly(ctx, "#cf6042", [x - 2, beamY - 1, x + 6, y + 8, x + w - 6, y + 8, x + w + 2, beamY - 1,
        x + w - 1, beamY + 2, x + 1, beamY + 2]);
      stroke(ctx, "#ffd47d", [x - 3, beamY - 2, x + 6, y + 8, x + w - 6, y + 8, x + w + 3, beamY - 2], 1.4);
      rect(ctx, mid - 8, y + 3, 16, 5, "#f0b45b");

      // Bright illuminated neon night-market plaque board!
      rect(ctx, x + 8, beamY + 3, w - 16, 18, "#291833");
      rect(ctx, x + 10, beamY + 5, w - 20, 14, "#8c2444");
      rect(ctx, x + 10, beamY + 5, w - 20, 2, "#ff99a8");
      rect(ctx, x + 10, beamY + 17, w - 20, 2, "#ffd980");
      sign(ctx, "NIGHT", mid, beamY + 7, 2, "#fff0bd");
      // Flashing neon chase bulbs around the plaque.
      for (let bx = x + 11; bx < x + w - 11; bx += 6) {
        const lit = Math.floor(time * 6 + bx) % 2 === 0;
        rect(ctx, bx, beamY + 4, 2, 1, lit ? "#7ef0e8" : "#ff85a1");
      }

      // Twin ornate vermilion archway columns.
      for (const px of [pillarL, pillarR]) {
        rect(ctx, px, beamY + 20, 6, floor - beamY - 20, "#9c2e3d");
        rect(ctx, px + 1, beamY + 20, 2, floor - beamY - 20, "#e66f67");
        rect(ctx, px - 1, floor - 8, 8, 8, "#7d6875");
        rect(ctx, px - 1, floor - 8, 8, 2, "#d1bab2");
      }
      // Hanging glowing red lanterns inside the arch opening.
      for (const lx of [pillarL + 11, mid, pillarR - 5]) {
        rect(ctx, lx - 2, beamY + 22, 4, 5, "#e04044");
        rect(ctx, lx - 1, beamY + 23, 2, 3, "#ffe396");
      }

      // Lively Taiwanese food vendor stalls tucked under/beside the archway!
      for (const [sx, sw, colA, colB] of [
        [x + 2, Math.round(w * .42), "#c4444e", "#f2d6b6"],
        [x + Math.round(w * .54), Math.round(w * .44), "#3c7a72", "#e8d9b5"]
      ]) {
        const sy = floor - 26;
        // Striped tarp awning.
        for (let ax = sx; ax < sx + sw; ax += 4) {
          rect(ctx, ax, sy, Math.min(4, sx + sw - ax), 5, ((ax - sx) / 4) % 2 ? colB : colA);
        }
        rect(ctx, sx + 2, sy + 5, 2, 21, "#453447");
        rect(ctx, sx + sw - 4, sy + 5, 2, 21, "#453447");
        // Glowing bare vendor lightbulbs & warm food counter.
        rect(ctx, sx + 5, sy + 7, sw - 10, 12, "#ffca7836");
        rect(ctx, sx + 7, sy + 6, 2, 2, "#fff4c2");
        rect(ctx, sx + sw - 10, sy + 6, 2, 2, "#fff4c2");
        rect(ctx, sx + 4, floor - 11, sw - 8, 11, "#6b4752");
        rect(ctx, sx + 4, floor - 11, sw - 8, 2, "#e3b488");
        // Tiny red Taiwanese plastic stools (紅色塑膠椅).
        for (let st = sx + 6; st < sx + sw - 8; st += 8) {
          rect(ctx, st, floor - 4, 4, 4, "#c93f4b");
          rect(ctx, st, floor - 4, 4, 1, "#ff8785");
        }
      }
    } else {
      // Variant B: Bustling multi-stall night market row + vivid projecting Taiwanese neon signboards!
      const stallCount = 3;
      const stallW = Math.floor((w - 4) / stallCount);
      const neonCols = [
        ["#c73a5c", "#ffe6a3"], ["#2d787a", "#9cf2ea"], ["#b86c35", "#fff2bd"], ["#633d8c", "#ff9ec4"]
      ];
      // Background low market arcade roof & tangled neon lightbox rack!
      rect(ctx, x + 2, y + 18, w - 4, h - 18, "#332238");
      rect(ctx, x + 4, y + 20, w - 8, h - 48, "#4c354c");
      // Projecting neon signboards stacked above the stalls (立體霓虹招牌群)!
      for (let i = 0; i < 4; i++) {
        const [bg, fg] = neonCols[(i + Math.floor(seed)) % neonCols.length];
        const sx = x + 4 + i * Math.floor((w - 14) / 4);
        const sy = y + 2 + (i % 2) * 6;
        const sw = i % 2 === 0 ? 18 : 11;
        const sh = i % 2 === 0 ? 13 : 22;
        const flicker = Math.sin(time * 9 + seed + i * 3) > -.92;
        rect(ctx, sx - 1, sy - 1, sw + 2, sh + 2, "#21162b");
        rect(ctx, sx, sy, sw, sh, flicker ? bg : "#3c2b42");
        if (flicker) {
          if (sw > sh) {
            rect(ctx, sx + 2, sy + 3, sw - 4, 2, fg);
            rect(ctx, sx + 3, sy + 7, sw - 6, 2, fg);
          } else {
            for (let dy = 3; dy < sh - 3; dy += 4) rect(ctx, sx + 3, sy + dy, sw - 6, 2, fg);
          }
        }
      }
      // 3 vibrant food & game stalls along the street front.
      const awnings = [["#c7424c", "#f5d7b5"], ["#3b7870", "#e6d8b0"], ["#c9853e", "#fff0be"]];
      for (let i = 0; i < stallCount; i++) {
        const sx = x + 2 + i * stallW;
        const sw = i === stallCount - 1 ? w - 4 - i * stallW : stallW - 1;
        const sy = floor - 28;
        const [a1, a2] = awnings[(i + Math.floor(seed)) % 3];
        for (let ax = sx; ax < sx + sw; ax += 4) {
          rect(ctx, ax, sy, Math.min(4, sx + sw - ax), 6, ((ax - sx) / 4) % 2 ? a2 : a1);
        }
        rect(ctx, sx + 1, sy + 6, sw - 2, 22, "#2f1e33");
        rect(ctx, sx + 3, sy + 7, sw - 6, 13, "#f0b978");
        rect(ctx, sx + 3, sy + 14, sw - 6, 6, "#b86b5c");
        // Glowing bare bulb & menu sign.
        rect(ctx, sx + Math.round(sw / 2) - 1, sy + 7, 2, 2, "#fff5c7");
        rect(ctx, sx + 2, floor - 10, sw - 4, 10, "#5e3e4c");
        rect(ctx, sx + 2, floor - 10, sw - 4, 2, "#e0ae82");
        // Rising hot-food cooking steam wisps!
        if (!b || b.hp > 0) {
          const rise = ((time * 14 + i * 5) % 12);
          ctx.globalAlpha = .38 - rise / 34;
          rect(ctx, sx + Math.round(sw / 2) + Math.sin(time * 3 + i) * 2, sy + 11 - rise, 2, 3, "#f5e9dc");
          ctx.globalAlpha = 1;
        }
        // Red plastic stools.
        rect(ctx, sx + 5, floor - 4, 4, 4, "#cc3f4c");
        rect(ctx, sx + sw - 10, floor - 4, 4, 4, "#cc3f4c");
      }
    }
  }

  function scooter(ctx, s, x, ground, time) {
    const colors = [
      ["#c9444e", "#ff968f"], // crimson red scooter
      ["#4f8c87", "#9cd1c6"], // mint-teal scooter
      ["#d4c2b2", "#fff0db"], // cream-white scooter
      ["#485e85", "#93aed1"], // navy-blue scooter
      ["#cf9a48", "#ffe08c"]  // ochre-yellow scooter
    ];
    const [body, hi] = colors[Math.floor(hash(s.seed) * colors.length)];
    const broken = s.hp <= 0;
    ctx.save();
    ctx.translate(Math.round(x), ground);
    if (broken) {
      const fall = Math.min(1, (time - s.destroyedAt) / .3);
      ctx.translate(s.fallDirection * Math.round(fall * 4), -2);
      ctx.rotate(s.fallDirection * fall * 1.48);
    }
    ctx.scale(s.dir || 1, 1);
    // Wheels.
    rect(ctx, -6, -3, 3, 3, "#1b1626");
    rect(ctx, 3, -3, 3, 3, "#1b1626");
    // Scooter body, curved front fairing, seat & handlebars!
    poly(ctx, "#20182b", [-7, -3, -6, -7, 1, -7, 3, -10, 6, -10, 7, -3]);
    rect(ctx, -6, -6, 7, 3, broken ? "#4e4052" : body);
    rect(ctx, 2, -9, 3, 6, broken ? "#59495c" : body);
    rect(ctx, 3, -9, 2, 3, broken ? "#806e7a" : hi);
    rect(ctx, -5, -7, 5, 2, "#2c2438"); // black scooter seat
    rect(ctx, 2, -11, 4, 1, "#9c8d9c"); // handlebars & mirror
    rect(ctx, 5, -9, 1, 2, broken ? "#524354" : "#fff0b3"); // headlight
    rect(ctx, -6, -6, 1, 2, broken ? "#4a2c38" : "#ff5a5f"); // taillight
    ctx.restore();
    if (broken && time - s.destroyedAt < 6) {
      fire(ctx, Math.round(x), ground - 3, 6, time, s.seed);
    }
  }

  function construction(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    const seed = b?.seed || 11;
    const floorPitch = 20;
    const hoistH = 22;
    const topFloors = Math.floor(h * .42);
    const netTop = y + topFloors;

    // Upper unfinished open steel H-beam skeleton (鋼骨結構) visible against the dusk sky!
    for (let fy = y; fy < floor - hoistH; fy += floorPitch) {
      rect(ctx, x + 2, fy, w - 4, 3, "#452938");
      rect(ctx, x + 2, fy, w - 4, 1, "#a6645e");
    }
    const cols = 4;
    const colStep = (w - 8) / cols;
    for (let i = 0; i <= cols; i++) {
      const cx = Math.round(x + 3 + i * colStep);
      rect(ctx, cx, y - 5, 3, floor - y + 5, "#3d2638");
      rect(ctx, cx, y - 5, 1, floor - y + 5, "#9c5f5d");
    }
    // Diagonal steel X-bracing on upper exposed stories.
    for (let fy = y; fy < netTop; fy += floorPitch) {
      for (let i = 0; i < cols; i++) {
        if ((i + Math.floor(fy / floorPitch)) % 2 !== 0) continue;
        const lx = x + 4 + i * colStep;
        stroke(ctx, "#6b4352", [lx, fy + 2, lx + colStep, fy + floorPitch], 1.2);
        stroke(ctx, "#6b4352", [lx + colStep, fy + 2, lx, fy + floorPitch], 1.2);
      }
    }

    // Lower poured concrete slabs & translucent green construction safety netting (綠色鷹架防護網)!
    rect(ctx, x + 4, netTop, w - 8, floor - netTop - hoistH, "#574d5e");
    for (let fy = netTop; fy < floor - hoistH; fy += floorPitch) {
      rect(ctx, x + 4, fy, w - 8, 4, "#7a6f7d");
      rect(ctx, x + 4, fy, w - 8, 1, "#b5a6ad");
      // Bright construction site work floodlights inside lower floors!
      for (let lx = x + 16; lx < x + w - 16; lx += 32) {
        rect(ctx, lx, fy + 5, 5, 2, "#fff1bd");
        ctx.globalAlpha = .24;
        poly(ctx, "#ffe19e", [lx + 2, fy + 7, lx - 9, fy + floorPitch, lx + 14, fy + floorPitch]);
        ctx.globalAlpha = 1;
      }
    }
    // Translucent emerald-green safety netting & outer scaffolding poles!
    ctx.globalAlpha = .56;
    rect(ctx, x + 1, netTop - 4, w - 2, floor - netTop - hoistH + 4, "#2f6b5c");
    ctx.globalAlpha = 1;
    for (let sx = x + 1; sx <= x + w - 2; sx += 11) {
      rect(ctx, sx, netTop - 6, 1, floor - netTop - hoistH + 8, "#7fa699");
    }
    for (let sy = netTop - 2; sy < floor - hoistH; sy += 9) {
      rect(ctx, x + 1, sy, w - 2, 1, "#4e8a7a");
    }
    // Vertical material hoist cage along right side of construction tower.
    rect(ctx, x + w - 9, y + 10, 7, floor - y - hoistH - 10, "#3a3245");
    for (let hy = y + 14; hy < floor - hoistH; hy += 6) rect(ctx, x + w - 8, hy, 5, 1, "#c49658");
    const liftY = y + 20 + Math.round((Math.sin(time * .9 + seed) * .5 + .5) * Math.max(12, floor - y - hoistH - 42));
    rect(ctx, x + w - 10, liftY, 9, 12, "#d99d43");
    rect(ctx, x + w - 8, liftY + 2, 5, 5, "#ffe4a3");

    // Ground floor: yellow/black striped metal construction hoarding fence (工地圍籬) & site office.
    rect(ctx, x, floor - hoistH, w, hoistH, "#3b4c5e");
    rect(ctx, x, floor - hoistH, w, 2, "#9cb8c4");
    for (let fx = x + 6; fx < x + w - 4; fx += 8) rect(ctx, fx, floor - hoistH + 2, 1, hoistH - 8, "#293545");
    // Yellow/black hazard stripe band along the hoarding wall.
    for (let sx = x + 2; sx < x + w - 6; sx += 8) {
      rect(ctx, sx, floor - 7, 4, 4, "#e6b14c");
      rect(ctx, sx + 4, floor - 7, 4, 4, "#221a2b");
    }
    // Site warning sign plaque & rebar stack.
    rect(ctx, x + 10, floor - hoistH + 4, 28, 9, "#e6b14c");
    rect(ctx, x + 11, floor - hoistH + 5, 26, 7, "#2a2033");
    sign(ctx, "WORK", x + 24, floor - hoistH + 6, 1, "#ffe08c");
  }

  function craneLoadPos(b, time = 0) {
    const dir = b.craneDir || -1;
    const mastX = b.x + b.width / 2;
    const jibY = groundYRef - b.height + 16;
    const jibLen = b.jibLen || 132;
    const trolleyT = .34 + (.5 + Math.sin(time * .55 + (b.seed || 1)) * .36) * .52;
    const tx = mastX + dir * (22 + trolleyT * (jibLen - 34));
    const cableLen = 36 + Math.sin(time * .8 + (b.seed || 1)) * 10;
    const sway = Math.sin(time * 1.9 + (b.seed || 1)) * 4;
    return { tx, jibY, x: tx + sway, y: jibY + 6 + cableLen, cableLen };
  }

  let groundYRef = 240;

  function towerCrane(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    groundYRef = floor;
    const dir = b?.craneDir || -1;
    const mastX = x + Math.round(w / 2);
    const mastW = 14;
    const mastL = mastX - 7;
    const jibY = y + 16;
    const jibLen = b?.jibLen || 132;
    const tailLen = 50;
    const yellow = "#e6b14c";
    const hi = "#ffe394";
    const shade = "#a66c32";
    const dark = "#2a1f32";

    // Concrete ballast base with hazard stripes.
    rect(ctx, mastX - 15, floor - 10, 30, 10, "#4c4154");
    rect(ctx, mastX - 15, floor - 10, 30, 2, "#a3919c");
    for (let sx = mastX - 13; sx < mastX + 11; sx += 6) {
      rect(ctx, sx, floor - 6, 3, 3, yellow);
      rect(ctx, sx + 3, floor - 6, 3, 3, dark);
    }

    // Tall yellow steel lattice mast with X-truss cross-bracing!
    rect(ctx, mastL - 1, jibY, 3, floor - jibY - 10, dark);
    rect(ctx, mastL, jibY, 2, floor - jibY - 10, yellow);
    rect(ctx, mastL + mastW - 2, jibY, 3, floor - jibY - 10, dark);
    rect(ctx, mastL + mastW - 1, jibY, 2, floor - jibY - 10, shade);
    for (let my = jibY + 4; my < floor - 16; my += 14) {
      rect(ctx, mastL, my, mastW, 2, shade);
      stroke(ctx, yellow, [mastL + 1, my, mastL + mastW - 1, my + 14], 1.4);
      stroke(ctx, shade, [mastL + mastW - 1, my, mastL + 1, my + 14], 1.2);
    }

    // Top A-frame apex (塔尖) + blinking aviation warning beacon!
    const peakY = y - 16;
    stroke(ctx, dark, [mastL, jibY, mastX, peakY, mastL + mastW, jibY], 3);
    stroke(ctx, yellow, [mastL, jibY, mastX, peakY, mastL + mastW, jibY], 1.6);
    rect(ctx, mastX - 2, peakY - 4, 4, 3, Math.sin(time * 5 + (b?.seed || 0)) > 0 ? "#ff685f" : "#6b2f44");

    // Diagonal tension guy-cables from A-frame peak to jib & counterweight booms.
    const jibEnd = mastX + dir * jibLen;
    const tailEnd = mastX - dir * tailLen;
    stroke(ctx, "#35283d", [mastX, peakY + 2, mastX + dir * (jibLen * .58), jibY], 1.3);
    stroke(ctx, "#9e8b98", [mastX, peakY + 2, mastX + dir * (jibLen * .92), jibY], 1);
    stroke(ctx, "#9e8b98", [mastX, peakY + 2, tailEnd + dir * 6, jibY], 1.2);

    // Long yellow horizontal lattice jib arm & counterweight rear boom!
    const leftX = Math.min(jibEnd, tailEnd);
    const rightX = Math.max(jibEnd, tailEnd);
    rect(ctx, leftX, jibY, rightX - leftX, 2, dark);
    rect(ctx, leftX, jibY + 7, rightX - leftX, 2, dark);
    rect(ctx, leftX, jibY + 1, rightX - leftX, 2, hi);
    rect(ctx, leftX, jibY + 6, rightX - leftX, 2, yellow);
    for (let bx = leftX + 4; bx < rightX - 6; bx += 10) {
      stroke(ctx, yellow, [bx, jibY + 2, bx + 5, jibY + 7, bx + 10, jibY + 2], 1.3);
    }

    // Heavy concrete counterweight blocks on the rear tail boom.
    const cwX = dir > 0 ? tailEnd + 2 : tailEnd - 22;
    rect(ctx, cwX, jibY + 1, 20, 10, "#3a3245");
    rect(ctx, cwX + 1, jibY + 2, 18, 8, "#7e7282");
    rect(ctx, cwX + 1, jibY + 2, 18, 2, "#b8a9b0");
    rect(ctx, cwX + 7, jibY + 2, 1, 8, "#4c4257");
    rect(ctx, cwX + 13, jibY + 2, 1, 8, "#4c4257");

    // Sleek glass operator cab perched beside the top of the mast!
    const cabX = dir > 0 ? mastX + 6 : mastX - 20;
    rect(ctx, cabX, jibY + 7, 14, 13, dark);
    rect(ctx, cabX + 1, jibY + 8, 12, 11, yellow);
    rect(ctx, cabX + (dir > 0 ? 5 : 2), jibY + 10, 7, 6, "#467085");
    rect(ctx, cabX + (dir > 0 ? 6 : 3), jibY + 11, 4, 3, "#a8e0e6");

    // Animated sliding trolley & suspended heavy steel girder (懸吊巨型鋼樑)!
    if (b && !b.loadDropped && b.hp > 0) {
      const trolleyT = .34 + (.5 + Math.sin(time * .55 + (b.seed || 1)) * .36) * .52;
      const tx = mastX + dir * (22 + trolleyT * (jibLen - 34));
      const cableLen = 36 + Math.sin(time * .8 + (b.seed || 1)) * 10;
      const sway = Math.sin(time * 1.9 + (b.seed || 1)) * 4;
      const lx = tx + sway;
      const ly = jibY + 6 + cableLen;
      rect(ctx, tx - 5, jibY + 6, 10, 4, "#33283d");
      rect(ctx, tx - 4, jibY + 7, 8, 2, "#d97543");
      // Steel hoist cables & hook block.
      stroke(ctx, "#35283d", [tx - 1, jibY + 10, lx - 1, ly - 8], 1.2);
      stroke(ctx, "#a394a1", [tx + 1, jibY + 10, lx + 1, ly - 8], 1);
      rect(ctx, lx - 3, ly - 10, 6, 4, yellow);
      stroke(ctx, "#7a6d7d", [lx, ly - 6, lx - 11, ly - 1], 1);
      stroke(ctx, "#7a6d7d", [lx, ly - 6, lx + 11, ly - 1], 1);
      // Heavy suspended steel H-beam girder!
      rect(ctx, lx - 18, ly - 2, 36, 7, "#2a1d2d");
      rect(ctx, lx - 17, ly - 1, 34, 5, "#8c4b4e");
      rect(ctx, lx - 17, ly - 1, 34, 2, "#d17e6c");
      rect(ctx, lx - 15, ly + 1, 30, 1, "#522b38");
    }
  }

  function craneLoad(ctx, load, x) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(load.y));
    ctx.rotate(load.angle || 0);
    // Snapped dangling hoist cable & heavy tumbling steel H-beam girder!
    stroke(ctx, "#9c8d99", [0, -2, -6, -13, 3, -19], 1);
    rect(ctx, -18, -4, 36, 8, "#261a2b");
    rect(ctx, -17, -3, 34, 6, "#8f4c4f");
    rect(ctx, -17, -3, 34, 2, "#d9846f");
    rect(ctx, -15, 0, 30, 1, "#4d2735");
    ctx.restore();
  }

  function powerWire(ctx, left, right, camera, ground) {
    const x1 = left.x - camera;
    const x2 = right.x - camera;
    const y1 = ground - left.height + 7;
    const y2 = ground - right.height + 7;
    if (left.hp <= 0 && right.hp <= 0) return;
    for (const offset of [0, 4]) {
      ctx.beginPath();
      ctx.strokeStyle = offset ? "#332139a6" : "#24182fce";
      ctx.lineWidth = 1;
      if (left.hp > 0 && right.hp > 0) {
        ctx.moveTo(x1, y1 + offset + .5);
        ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 13 + offset, x2, y2 + offset + .5);
      } else {
        const x = left.hp > 0 ? x1 : x2;
        const y = left.hp > 0 ? y1 : y2;
        const direction = left.hp > 0 ? 1 : -1;
        ctx.moveTo(x, y + offset);
        ctx.quadraticCurveTo(x + 14 * direction, y + 3 + offset, x + 17 * direction, y + 12 + offset * 2);
      }
      ctx.stroke();
    }
  }

  function poleFrame(ctx, h) {
    poly(ctx, "#281d2d", [-3, 0, -2, -h, 2, -h, 3, 0]);
    rect(ctx, -1, -h + 1, 2, h - 2, "#815766");
    rect(ctx, 1, -h + 3, 1, h - 5, "#aa6d6c");
    rect(ctx, -10, -h + 5, 20, 3, "#352637");
    rect(ctx, -9, -h + 5, 18, 1, "#b08281");
    stroke(ctx, "#493044", [-7, -h + 8, 0, -h + 14, 7, -h + 8], 1.3);
    for (const pin of [-8, 0, 7]) {
      rect(ctx, pin, -h + 2, 2, 3, "#67576b");
      rect(ctx, pin - 1, -h + 1, 4, 1, "#c9a5a8");
    }
    rect(ctx, -4, -h + 15, 7, 7, "#584959");
    rect(ctx, -4, -h + 16, 2, 5, "#a68289");
    rect(ctx, -3, -13, 6, 2, "#503747");
  }

  function powerPole(ctx, pole, x, ground, time) {
    ctx.save();
    ctx.translate(Math.round(x), ground);
    if (pole.hp > 0) {
      rect(ctx, -5, -2, 11, 4, "#3f2a40");
      poleFrame(ctx, pole.height);
      if (pole.hp < 25) rect(ctx, -2, -29, 4, 2, "#e79874");
    } else {
      const progress = Math.min(1, (time - pole.destroyedAt) / .48);
      poly(ctx, "#4f3442", [-3, 1, -3, -7, -1, -10, 0, -6, 2, -8, 3, 1]);
      rect(ctx, -2, -6, 2, 2, "#d09579");
      ctx.translate(pole.fallDirection * 2, -4);
      ctx.rotate(pole.fallDirection * progress * progress * 1.58);
      poleFrame(ctx, pole.height - 7);
    }
    ctx.restore();
  }

  function streetSignal(ctx, signal, x, ground, time) {
    const h = signal.height;
    const broken = signal.hp <= 0;
    const phase = (time + signal.phase) % 8;
    const lit = phase < 3.5 ? 0 : phase < 7 ? 2 : 1;
    ctx.save();
    ctx.translate(Math.round(x), ground);
    if (broken) {
      const fall = Math.min(1, (time - signal.destroyedAt) / .38);
      rect(ctx, -3, -5, 6, 6, "#453447");
      rect(ctx, -2, -6, 4, 2, "#ae8587");
      ctx.translate(signal.fallDirection * 2, -5);
      ctx.rotate(signal.fallDirection * fall * fall * 1.57);
    }
    ctx.scale(signal.arm, 1);
    rect(ctx, -3, -2, 7, 3, "#302437");
    rect(ctx, -1, -h, 3, h, "#463747");
    rect(ctx, -1, -h, 1, h - 2, "#ae868b");
    rect(ctx, 0, -h, 15, 3, "#473448");
    rect(ctx, 1, -h, 13, 1, "#ab808b");
    rect(ctx, 10, -h + 1, 10, 21, "#292039");
    rect(ctx, 10, -h + 2, 1, 19, "#796478");
    const colors = ["#ff655f", "#ffd069", "#86e9a9"];
    const dim = ["#694655", "#69534d", "#3e635c"];
    for (let light = 0; light < 3; light++) {
      const y = -h + 4 + light * 5;
      const on = light === lit && !broken;
      rect(ctx, 12, y, 5, 4, on ? colors[light] : dim[light]);
      if (on) {
        ctx.globalAlpha = .19;
        rect(ctx, 9, y - 2, 11, 8, colors[light]);
        ctx.globalAlpha = 1;
        rect(ctx, 13, y, 3, 1, "#fff0bf");
      }
    }
    ctx.restore();
  }

  function streetSign(ctx, fixture, x, ground, time) {
    const { width, height, kind } = fixture;
    const top = -height;
    const left = -Math.round(width / 2);
    const broken = fixture.hp <= 0;
    const billboard = kind === "billboard";
    const panelHeight = billboard ? 23 : 12;
    ctx.save();
    ctx.translate(Math.round(x), ground);
    rect(ctx, -5, -2, 10, 4, "#3f2a40");
    if (broken) {
      const fall = Math.min(1, (time - fixture.destroyedAt) / .48);
      rect(ctx, -2, -7, 4, 7, "#574254");
      ctx.translate(fixture.fallDirection * 3, -4);
      ctx.rotate(fixture.fallDirection * fall * fall * 1.48);
    }
    rect(ctx, -2, top + panelHeight, 4, height - panelHeight, "#45364c");
    rect(ctx, -1, top + panelHeight, 1, height - panelHeight, "#a7868c");
    rect(ctx, left - 2, top - 2, width + 4, panelHeight + 4, "#292138");
    if (billboard) {
      rect(ctx, left, top, width, panelHeight, broken ? "#413448" : "#24354a");
      rect(ctx, left + 1, top + 1, width - 2, 1, "#a389a2");
      if (broken) {
        stroke(ctx, "#ba8b8e", [left + 7, top + 2, left + 17, top + 11, left + 14, top + 19,
          left + 31, top + 21], 2);
        rect(ctx, left + width - 11, top + 10, 5, 3, "#5e4b62");
      } else {
        const alternate = (time + fixture.x * .02) % 7 > 3.9;
        const color = alternate ? "#ff9aa7" : "#8cdacf";
        rect(ctx, left + 2, top + 3, width - 4, 3, alternate ? "#64344f" : "#305968");
        sign(ctx, alternate ? "NOVA" : "METRO", 0, top + 6, 2, color);
        for (let dot = 4; dot < width - 3; dot += 3) rect(ctx, left + dot, top + 19, 1, 1, color);
      }
    } else {
      rect(ctx, left, top, width, panelHeight, broken ? "#3a4c58" : "#38666c");
      rect(ctx, left + 1, top + 1, width - 2, 1, "#a3b59f");
      sign(ctx, "EXIT", -3, top + 4, 1, broken ? "#9fa398" : "#fff0cb");
      poly(ctx, "#cddbbd", [left + width - 8, top + 4, left + width - 3, top + 6,
        left + width - 8, top + 9]);
    }
    ctx.restore();
  }

  function rubble(ctx, x, width, ground, seed, scale = 1) {
    const m = x + width / 2;
    const height = 9 * scale;
    poly(ctx, "#261b2b", [
      x - 3, ground, x + 3, ground - height * .35, x + width * .24, ground - height * .55,
      m - 6, ground - height, m + 1, ground - height * .7, m + 8, ground - height * 1.2,
      x + width * .81, ground - height * .62, x + width + 3, ground
    ]);
    for (let i = 0; i < Math.floor(width / 4); i++) {
      const offset = hash(seed + i * 3.12);
      const top = Math.sin(offset * Math.PI) * hash(i + seed) * height * .74;
      const col = ["#523a4c", "#6b4352", "#3b293d", "#9c5e55"][i % 4];
      rect(ctx, x + width * offset, ground - top - 1, 2 + hash(i * 9) * 5, 1 + hash(i + 75) * 3, col);
    }
  }

  function buildingDebris(ctx, building, x, ground, progress = 1, time = 0) {
    if (progress <= .02) return;
    const { width, height, style, seed } = building;
    const scale = Math.min(1, progress);
    ctx.save();
    if (scale < 1) {
      const ease = 1 - (1 - scale) * (1 - scale);
      const cx = x + width / 2;
      ctx.translate(cx, ground + 2);
      ctx.scale(.86 + ease * .14, ease);
      ctx.translate(-cx, -(ground + 2));
    }
    if (building.river) {
      const leftSpan = Math.max(24, building.river.left - building.x);
      const rightStart = building.river.right - building.x;
      const rightSpan = Math.max(24, width - rightStart);
      for (const [bankX, span, s] of [[x, leftSpan, seed], [x + rightStart, rightSpan, seed + 11]]) {
        rubble(ctx, bankX - 3, span + 4, ground + 2, s, .82);
        poly(ctx, "#443044", [bankX + 6, ground + 1, bankX + span * .65, ground - 8,
          bankX + span * .78, ground - 5, bankX + 12, ground + 2]);
        stroke(ctx, "#b69d9c", [bankX + 8, ground, bankX + span * .65, ground - 7], 1.2);
      }
      ctx.restore();
      return;
    }
    const peak = Math.min(22, 6 + height * .1);
    const [stone, edge] = storefrontDebris[style] || palettes[style].slice(2, 4);
    poly(ctx, "#191421", [x - 9, ground + 5, x + 8, ground - 1, x + width - 7, ground - 2,
      x + width + 11, ground + 5, x + width * .77, ground + 8, x + width * .23, ground + 8]);
    rubble(ctx, x - 4, width + 8, ground + 3, seed, peak / 12);

    for (let i = 0; i < 5; i++) {
      const roll = hash(seed + i * 17);
      const left = x + width * (.06 + i * .175);
      const span = width * (.18 + roll * .07);
      const base = ground + 1 + (i % 2) * 2;
      const rise = peak * (.39 + roll * .61);
      const bend = span * (.32 + roll * .4);
      poly(ctx, "#2a1e30", [left - 4, base + 1, left, base - 5, left + bend, base - rise - 2,
        left + span, base - rise * .49, left + span + 5, base + 2]);
      poly(ctx, stone, [left, base - 2, left + bend, base - rise,
        left + span - 2, base - rise * .48, left + span + 2, base - 1]);
      stroke(ctx, edge, [left + 1, base - 4, left + bend, base - rise, left + span - 3, base - rise * .55]);
      rect(ctx, left + bend * .8, base - rise * .45, 3 + roll * 3, 2, "#463249");
    }
    const beamX = x + width * .42;
    poly(ctx, "#443044", [beamX - 12, ground + 3, beamX - 13, ground,
      beamX + 16, ground - 12, beamX + 20, ground - 8]);
    stroke(ctx, edge, [beamX - 10, ground, beamX + 15, ground - 10], 1.2);
    for (let i = 0; i < 12; i++) {
      const left = x - 7 + hash(seed * 3 + i) * (width + 15);
      rect(ctx, left, ground + 2 + hash(seed + i * 3) * 6, 1 + hash(i + 27) * 4, 1, i % 3 ? stone : edge);
    }
    if (building.smolder > 0 && scale > .7) {
      const power = Math.min(1, building.smolder / 3.5);
      const count = Math.min(3, Math.max(1, Math.floor(width / 34)));
      for (let i = 0; i < count; i++) {
        const fx = x + width * (.22 + i * .28);
        fire(ctx, fx, ground - 4 - (i % 2) * 3, (8 + (i % 2) * 4) * power, time, seed + i * 7);
      }
    }
    ctx.restore();
  }

  function debrisChunk(ctx, chunk, x) {
    const ratio = chunk.life / chunk.maxLife;
    ctx.save();
    ctx.globalAlpha = Math.min(1, ratio * 3.2);
    ctx.translate(Math.round(x), Math.round(chunk.y));
    ctx.rotate(chunk.angle || 0);
    const t = chunk.chunkType;
    if (t === "waterTower") {
      // Tumbling Taiwanese stainless steel cylindrical water tower (不鏽鋼水塔)!
      rect(ctx, -5, -4, 10, 9, "#2a2335");
      rect(ctx, -4, -3, 8, 7, "#8e96a3");
      rect(ctx, -3, -3, 3, 7, "#d7dfe3");
      rect(ctx, 2, -3, 2, 7, "#5a6173");
      rect(ctx, -4, 0, 8, 1, "#6b7382");
      poly(ctx, "#c6cfd6", [-5, -3, 0, -7, 5, -3]);
      rect(ctx, -3, 4, 1, 3, "#4f465c");
      rect(ctx, 2, 4, 1, 3, "#4f465c");
    } else if (t === "tinSheet") {
      // Flying corrugated iron roof sheet (鐵皮浪板).
      rect(ctx, -6, -3, 12, 6, "#251c2e");
      rect(ctx, -5, -2, 10, 4, chunk.color || "#3e5f5b");
      rect(ctx, -5, -2, 10, 1, chunk.color2 || "#799b91");
      for (let rx = -3; rx <= 3; rx += 3) rect(ctx, rx, -2, 1, 4, "#24353c");
    } else if (t === "ironGrille") {
      // Flying Taiwanese iron window cage (鐵窗框).
      const c = chunk.color || "#9ea0a8";
      rect(ctx, -5, -3, 10, 1, c);
      rect(ctx, -5, 2, 10, 1, c);
      rect(ctx, -5, -3, 1, 6, c);
      rect(ctx, 4, -3, 1, 6, c);
      rect(ctx, -2, -3, 1, 6, c);
      rect(ctx, 1, -3, 1, 6, c);
      rect(ctx, -5, -1, 10, 1, "#7c4c44");
    } else if (t === "glass") {
      // Shimmering tumbling glass shard.
      const glint = Math.abs(Math.sin(chunk.angle * 3)) > .55;
      poly(ctx, glint ? "#ffffff" : "#9fe3e0", [-3, -2, 3, -3, 2, 3, -2, 2]);
      if (!glint) rect(ctx, -1, -1, 2, 1, "#e8fffe");
    } else if (t === "rebar") {
      // Bent steel girder / rebar beam.
      rect(ctx, -6, -2, 12, 3, "#2a2033");
      rect(ctx, -5, -1, 10, 1, chunk.color || "#9c838c");
      rect(ctx, 2, 1, 3, 1, "#5c4a5f");
    } else if (t === "templeTile") {
      // Glazed amber-orange & gold Taiwanese temple curved roof tile!
      poly(ctx, "#3d1a28", [-5, -2, 0, -4, 5, -2, 4, 3, -4, 3]);
      poly(ctx, "#e07744", [-4, -1, 0, -3, 4, -1, 3, 2, -3, 2]);
      rect(ctx, -3, -2, 6, 1, "#ffd97d");
    } else if (t === "craneTruss") {
      // Yellow construction-crane steel lattice truss beam!
      rect(ctx, -7, -2, 14, 5, "#281d2f");
      rect(ctx, -6, -1, 12, 3, "#e6b14c");
      rect(ctx, -6, -1, 12, 1, "#ffe394");
      for (let rx = -4; rx <= 4; rx += 4) rect(ctx, rx, -1, 1, 3, "#8a562a");
    } else if (t === "signChunk") {
      // Broken shop/neon sign panel or burning metal plate.
      rect(ctx, -5, -3, 10, 6, "#291f33");
      rect(ctx, -4, -2, 8, 4, chunk.color || "#9e4852");
      rect(ctx, -3, -1, 6, 1, chunk.color2 || "#ffe2ad");
    } else {
      // Jagged concrete masonry chunk with protruding rebar wires.
      poly(ctx, "#251c2d", [-5, -3, 1, -4, 5, -1, 4, 3, -2, 4, -5, 1]);
      poly(ctx, chunk.color || "#78606d", [-4, -2, 1, -3, 4, -1, 3, 2, -2, 3, -4, 1]);
      rect(ctx, -3, -2, 4, 1, chunk.color2 || "#c2a198");
      rect(ctx, 4, -1, 3, 1, "#4e4157");
      rect(ctx, -7, 1, 3, 1, "#4e4157");
    }
    ctx.restore();
  }

  function sign(ctx, label, center, y, scale, color) {
    const glyphs = [...label].map((letter) => signLetters[letter]);
    const width = glyphs.reduce((size, glyph) => size + glyph[0].length + 1, -1);
    let x = Math.round(center - width * scale / 2);
    for (const glyph of glyphs) {
      for (let row = 0; row < glyph.length; row++) {
        for (let dot = 0; dot < glyph[row].length; dot++) {
          if (glyph[row][dot] === "1") rect(ctx, x + dot * scale, y + row * scale, scale, scale, color);
        }
      }
      x += (glyph[0].length + 1) * scale;
    }
  }

  function bank(ctx, x, y, w, h) {
    const face = w - 10;
    const mid = x + face / 2;
    rect(ctx, x + 2, y + 21, w - 2, h - 21, "#594557");
    rect(ctx, x + 2, y + 19, face, h - 19, "#ac8b89");
    poly(ctx, "#624657", [x, y + 22, mid, y, x + w - 2, y + 20, x + w - 2, y + 25, x, y + 25]);
    poly(ctx, "#e3bca3", [x, y + 22, mid, y, x + face + 3, y + 22]);
    poly(ctx, "#8a6673", [x + 8, y + 20, mid, y + 5, x + face - 5, y + 20]);
    rect(ctx, mid - 19, y + 10, 38, 12, "#714e5f");
    sign(ctx, "BANK", mid, y + 11, 2, "#fff0c3");
    rect(ctx, x, y + 22, face + 5, 3, "#d0a393");
    rect(ctx, x + 3, y + 27, face - 2, 3, "#765769");
    const bay = (face - 11) / 3;
    for (let i = 0; i < 3; i++) {
      const left = x + 9 + i * bay;
      const door = i === 1;
      const top = y + h - (door ? 37 : 43);
      rect(ctx, left, top + 5, bay - 6, door ? 27 : 20, "#604757");
      rect(ctx, left + 3, top + 2, bay - 12, 5, "#614352");
      rect(ctx, left + 2, top + 8, bay - 10, door ? 23 : 14, door ? "#735d73" : "#dfad83");
      rect(ctx, left + (bay - 7) / 2, top + 8, 1, door ? 22 : 15, "#4e3d55");
      rect(ctx, left + 2, top + 12, bay - 10, 1, "#755968");
    }
    for (let i = 0; i < 4; i++) {
      const left = x + 5 + i * bay;
      rect(ctx, left, y + 32, 5, h - 39, "#c39d93");
      rect(ctx, left, y + 32, 2, h - 39, "#edc1a7");
      rect(ctx, left + 4, y + 32, 2, h - 39, "#836776");
      rect(ctx, left - 1, y + 30, 8, 3, "#dfb59e");
      rect(ctx, left - 1, y + h - 9, 8, 3, "#e0b39b");
    }
    rect(ctx, x + 3, y + h - 7, face, 3, "#735665");
    rect(ctx, x + 1, y + h - 4, face + 4, 2, "#ac8384");
    rect(ctx, x, y + h - 2, face + 7, 2, "#8b6975");
  }

  function diner(ctx, x, y, w, h) {
    const face = w - 8;
    const floor = y + h;
    const mid = x + face / 2;
    rect(ctx, x, y + 16, w, h - 16, "#553947");
    rect(ctx, x + 2, y + 15, face, h - 15, "#e0a097");
    rect(ctx, x + 2, y + 15, face + 1, 3, "#ffd9b6");
    rect(ctx, mid - 25, y, 50, 18, "#6d293e");
    rect(ctx, mid - 23, y + 2, 46, 14, "#a44251");
    rect(ctx, mid - 21, y + 3, 42, 1, "#ff948a");
    sign(ctx, "DINER", mid, y + 5, 2, "#ffe2b7");
    rect(ctx, x + 4, y + 24, face - 4, 2, "#9c4854");
    rect(ctx, x + 5, floor - 26, face - 6, 20, "#613c50");
    for (let pane = 0; pane < 3; pane++) {
      const left = x + 8 + pane * (face - 12) / 3;
      const span = (face - 15) / 3;
      rect(ctx, left, floor - 23, span, 13, "#e2a77c");
      rect(ctx, left, floor - 13, span, 3, "#a86565");
      rect(ctx, left + 2, floor - 16, 4, 4, "#824760");
      rect(ctx, left + 6, floor - 14, 7, 1, "#ffcf9b");
    }
    rect(ctx, mid - 6, floor - 23, 13, 23, "#694455");
    rect(ctx, mid - 4, floor - 21, 9, 14, "#ffd097");
    rect(ctx, mid + 2, floor - 13, 2, 2, "#8b5965");
    const strips = Math.ceil(face / 6);
    for (let i = 0; i < strips; i++) {
      const left = x + i * 6;
      const span = Math.min(6, face - i * 6 + 2);
      poly(ctx, i % 2 ? "#f3c4a9" : "#b74758", [left + 2, floor - 34, left + span + 2, floor - 34,
        left + span, floor - 25, left, floor - 25]);
    }
    rect(ctx, x, floor - 25, face + 3, 2, "#793d53");
    rect(ctx, x + 3, floor - 4, face - 2, 2, "#fbc0a1");
  }

  function mart(ctx, x, y, w, h) {
    const face = w - 7;
    const floor = y + h;
    const mid = x + face / 2;
    rect(ctx, x, y + 4, w, h - 4, "#383143");
    rect(ctx, x + 2, y + 2, face, h - 2, "#6b7776");
    rect(ctx, x, y, face + 4, 4, "#405962");
    rect(ctx, x + 2, y, face + 1, 1, "#b4b5a0");
    rect(ctx, x + 3, y + 8, face - 1, 16, "#385b61");
    rect(ctx, x + 3, y + 8, face - 1, 2, "#82b8a6");
    sign(ctx, "MART", mid + 1, y + 12, w < 53 ? 1 : 2, "#fff3ce");
    rect(ctx, x + 3, y + 24, face - 1, 3, "#cead76");
    rect(ctx, x + 5, floor - 20, face - 8, 16, "#3c4556");
    rect(ctx, x + 7, floor - 18, face - 12, 11, "#99ba99");
    for (let i = 0; i < face - 13; i += 4) {
      rect(ctx, x + 8 + i, floor - 13, 2, 4, ["#a5cabc", "#f3d894", "#ce8b86"][i % 3]);
    }
    rect(ctx, mid + 2, floor - 22, 11, 22, "#3b4e57");
    rect(ctx, mid + 4, floor - 19, 7, 15, "#739e91");
    rect(ctx, mid + 7, floor - 15, 1, 8, "#b4ccc1");
    rect(ctx, x + 3, floor - 3, face - 1, 2, "#c8ad91");
  }

  function cinema(ctx, x, y, w, h) {
    const face = w - 9;
    const mid = x + face / 2;
    const floor = y + h;
    poly(ctx, "#302238", [x, y + 13, x + 9, y + 8, mid - 12, y + 8, mid - 12, y,
      mid + 13, y, mid + 13, y + 8, x + face, y + 8, x + w, y + 15, x + w, floor, x, floor]);
    rect(ctx, x + 3, y + 15, face - 1, h - 15, "#674653");
    rect(ctx, mid - 11, y + 2, 23, h - 10, "#8d5d67");
    rect(ctx, mid - 10, y + 2, 21, 2, "#c18b8b");
    for (const offset of [-7, 0, 7]) {
      rect(ctx, mid + offset, y + 8, 2, h - 44, "#d18888");
    }
    for (let window = 10; window < face - 11; window += 10) {
      rect(ctx, x + window, y + 25, 4, h - 62, "#3b2b43");
      rect(ctx, x + window, y + 26, 1, h - 64, "#916175");
    }
    rect(ctx, x, floor - 35, face + 4, 16, "#5d2d49");
    rect(ctx, x + 2, floor - 34, face, 13, "#ab4f69");
    rect(ctx, x + 2, floor - 34, face, 1, "#ff999e");
    sign(ctx, "CINEMA", mid + 2, floor - 32, 2, "#ffe3b2");
    rect(ctx, x, floor - 20, face + 4, 3, "#ed858d");
    for (let step = 3; step < face + 1; step += 5) rect(ctx, x + step, floor - 19, 2, 1, "#ffe9a5");
    rect(ctx, mid - 10, floor - 16, 22, 16, "#3b2c42");
    rect(ctx, mid - 8, floor - 14, 7, 10, "#e9aa85");
    rect(ctx, mid + 3, floor - 14, 7, 10, "#e9aa85");
    for (const poster of [x + 6, x + face - 12]) {
      rect(ctx, poster, floor - 14, 7, 11, "#362840");
      rect(ctx, poster + 1, floor - 13, 5, 8, "#e79295");
      rect(ctx, poster + 2, floor - 9, 3, 1, "#ffe0b3");
    }
  }

  function gasStation(ctx, x, y, w, h) {
    const floor = y + h;
    const face = w - 6;
    const signX = x + 18;
    const shop = x + Math.round(w * .64);
    rect(ctx, shop, y + 21, x + w - shop, h - 21, "#41404d");
    rect(ctx, shop + 2, y + 22, x + face - shop, h - 22, "#769484");
    rect(ctx, shop + 3, floor - 18, x + face - shop - 4, 14, "#455769");
    rect(ctx, shop + 6, floor - 16, x + face - shop - 9, 9, "#e2c483");
    rect(ctx, x + w - 15, floor - 18, 8, 18, "#40626b");
    rect(ctx, x + w - 13, floor - 15, 4, 10, "#a8c2a3");

    rect(ctx, x + 3, floor - 3, w - 4, 3, "#8d767e");
    rect(ctx, x + 5, y + 23, 4, h - 25, "#849f99");
    rect(ctx, shop - 2, y + 24, 3, h - 26, "#668584");
    for (const pump of [x + 15, x + 32]) {
      rect(ctx, pump - 2, floor - 2, 14, 3, "#69515e");
      rect(ctx, pump, floor - 17, 9, 15, "#963f51");
      rect(ctx, pump, floor - 17, 9, 7, "#e5ac87");
      rect(ctx, pump + 2, floor - 15, 5, 3, "#515569");
      rect(ctx, pump + 1, floor - 7, 6, 1, "#f2b29f");
      stroke(ctx, "#392a42", [pump + 8, floor - 14, pump + 11, floor - 15,
        pump + 12, floor - 7, pump + 8, floor - 6], 1.2);
    }

    poly(ctx, "#485a63", [x, y + 12, x + face, y + 12, x + w, y + 17, x + w, y + 25, x, y + 25]);
    rect(ctx, x + 1, y + 13, face, 4, "#aac4a9");
    rect(ctx, x + 1, y + 17, face, 4, "#cc675f");
    rect(ctx, x + 1, y + 21, face, 3, "#f8d8aa");
    rect(ctx, x + 7, y + 24, face - 11, 2, "#e3b280");
    rect(ctx, signX - 15, y, 31, 15, "#38555e");
    rect(ctx, signX - 13, y + 1, 27, 1, "#95bba5");
    sign(ctx, "GAS", signX + 1, y + 3, 2, "#fff0bc");
  }

  function garage(ctx, x, y, w, h) {
    const face = w - 12;
    const end = x + face;
    const floor = y + h;
    const levels = Math.round((h - 22) / 21);
    rect(ctx, x, y, w, h, "#30283e");
    rect(ctx, x + 2, y + 2, face, h - 2, "#827081");
    rect(ctx, x - 2, y, face + 5, 3, "#b6949a");
    rect(ctx, end + 1, y + 4, 8, h - 4, "#57465e");
    for (let level = 0; level < levels; level++) {
      const top = y + 9 + level * 21;
      rect(ctx, x + 6, top, face - 9, 15, "#3b3049");
      rect(ctx, x + 9, top + 2, face - 14, 1, "#e3ab8b");
      for (let bay = x + 12; bay < end - 27; bay += 23) {
        const paint = ["#987581", "#5b8b8b", "#bc9a78"][Math.floor(hash(bay + level * 7) * 3)];
        poly(ctx, paint, [bay - 1, top + 13, bay, top + 9, bay + 3, top + 9, bay + 6, top + 6,
          bay + 12, top + 6, bay + 16, top + 10, bay + 19, top + 11, bay + 19, top + 13]);
        rect(ctx, bay + 6, top + 7, 7, 2, "#56455e");
        rect(ctx, bay + 3, top + 12, 3, 2, "#251e34");
        rect(ctx, bay + 13, top + 12, 3, 2, "#251e34");
      }
      stroke(ctx, "#ae898c", [end - 27, top + 14, end - 5, top + 6], 3);
      rect(ctx, x + 4, top + 15, face - 4, 3, "#a58a90");
    }
    rect(ctx, x + 3, floor - 16, face - 1, 16, "#5f4c62");
    rect(ctx, end - 28, floor - 11, 22, 11, "#281e35");
    for (let i = 0; i < 6; i++) rect(ctx, end - 27 + i * 3, floor - 12, 2, 2, i % 2 ? "#dca875" : "#473246");
    rect(ctx, x + 5, y + 4, 18, 19, "#365675");
    rect(ctx, x + 6, y + 5, 16, 1, "#a6c6d7");
    sign(ctx, "P", x + 14, y + 7, 2, "#fff0ce");
  }

  function oilTank(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const tankW = Math.round(w * .56);
    const tankH = Math.round(h * .72);
    const tankTop = floor - tankH - 8;
    const rightX = x + tankW + 6;
    const rightW = w - tankW - 10;

    // Connecting elevated catwalk and steel pipe bridge.
    rect(ctx, x + tankW - 2, tankTop + 6, 12, 3, "#362b40");
    rect(ctx, x + tankW - 2, tankTop + 6, 12, 1, "#b49da4");
    stroke(ctx, "#8c7482", [x + tankW - 4, tankTop + 18, rightX + 4, tankTop + 18, rightX + 4, floor - 14], 2);

    // Secondary pressurized vertical/spherical tank on the right.
    if (rightW >= 18) {
      const sTop = floor - Math.round(tankH * .82) - 8;
      poly(ctx, "#2c2337", [rightX, floor - 6, rightX, sTop + 6, rightX + 5, sTop,
        rightX + rightW - 5, sTop, rightX + rightW, sTop + 6, rightX + rightW, floor - 6]);
      rect(ctx, rightX + 2, sTop + 6, rightW - 4, floor - sTop - 13, "#74687b");
      rect(ctx, rightX + 3, sTop + 6, Math.max(4, Math.round(rightW * .3)), floor - sTop - 13, "#b29da4");
      rect(ctx, rightX + 2, sTop + 14, rightW - 4, 4, "#c95854");
      rect(ctx, rightX + 2, sTop + 16, rightW - 4, 1, "#f2b878");
      rect(ctx, rightX + 5, sTop - 4, rightW - 10, 4, "#4b3e54");
      rect(ctx, rightX + Math.round(rightW / 2) - 1, sTop - 9, 2, 6, "#3a2e45");
      rect(ctx, rightX + Math.round(rightW / 2) - 1, sTop - 10, 2, 2, Math.sin(time * 5 + (b?.seed || 0)) > 0 ? "#ff7a6b" : "#703848");
    }

    // Primary large cylindrical domed oil storage tank.
    poly(ctx, "#251d32", [x + 2, floor - 6, x + 2, tankTop + 6, x + 10, tankTop,
      x + tankW - 10, tankTop, x + tankW - 2, tankTop + 6, x + tankW - 2, floor - 6]);
    poly(ctx, "#8c7f8f", [x + 4, floor - 7, x + 4, tankTop + 6, x + 11, tankTop + 2,
      x + tankW - 11, tankTop + 2, x + tankW - 4, tankTop + 6, x + tankW - 4, floor - 7]);
    rect(ctx, x + 7, tankTop + 6, Math.round(tankW * .26), floor - tankTop - 13, "#c4b0b1");
    rect(ctx, x + tankW - 13, tankTop + 6, 9, floor - tankTop - 13, "#5d5066");
    // Rivet seam rings and hazard warning band.
    rect(ctx, x + 4, tankTop + 13, tankW - 8, 1, "#52465b");
    rect(ctx, x + 4, tankTop + Math.round(tankH * .44), tankW - 8, 7, "#bd4b4e");
    rect(ctx, x + 4, tankTop + Math.round(tankH * .44), tankW - 8, 2, "#f0b46e");
    sign(ctx, "OIL", x + tankW / 2, tankTop + Math.round(tankH * .44) + 1, 1, "#fff1c7");
    rect(ctx, x + 4, tankTop + Math.round(tankH * .76), tankW - 8, 1, "#52465b");
    // Top handrail, hatch and side steel ladder.
    stroke(ctx, "#a88f98", [x + 9, tankTop - 4, x + tankW - 9, tankTop - 4], 1);
    for (let px = x + 10; px <= x + tankW - 10; px += 7) rect(ctx, px, tankTop - 4, 1, 5, "#6e5d70");
    rect(ctx, x + tankW - 9, tankTop + 5, 1, floor - tankTop - 12, "#2f2438");
    rect(ctx, x + tankW - 6, tankTop + 5, 1, floor - tankTop - 12, "#2f2438");
    for (let rung = tankTop + 8; rung < floor - 8; rung += 4) rect(ctx, x + tankW - 9, rung, 4, 1, "#a9929b");

    // Concrete containment wall with yellow/black industrial hazard stripes.
    rect(ctx, x, floor - 8, w, 8, "#4b3e52");
    rect(ctx, x, floor - 8, w, 2, "#9a8492");
    for (let sx = x + 4; sx < x + w - 6; sx += 8) {
      rect(ctx, sx, floor - 5, 4, 2, "#e0a55a");
      rect(ctx, sx + 4, floor - 5, 4, 2, "#261d2e");
    }
  }

  function petrochem(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const t1X = x + 10;
    const t1W = 20;
    const t2X = x + Math.round(w * .46);
    const t2W = 16;
    const flareX = x + w - 12;

    // Steel structural scaffolding & cross-bracing.
    rect(ctx, x + 5, y + 32, w - 14, h - 32, "#241d31");
    for (let level = y + 38; level < floor - 18; level += 20) {
      rect(ctx, x + 4, level, w - 12, 2, "#6c596e");
      rect(ctx, x + 5, level - 4, w - 14, 1, "#9a818f");
      stroke(ctx, "#46374f", [x + 6, level, x + w - 10, level + 18], 1);
    }

    // Tall fractional distillation columns.
    for (const [tx, tw, topOff] of [[t1X, t1W, 12], [t2X, t2W, 24]]) {
      const top = y + topOff;
      poly(ctx, "#352b42", [tx - 1, floor - 18, tx - 1, top + 5, tx + 3, top,
        tx + tw - 3, top, tx + tw + 1, top + 5, tx + tw + 1, floor - 18]);
      rect(ctx, tx + 1, top + 4, tw - 2, floor - top - 22, "#7f7083");
      rect(ctx, tx + 2, top + 4, 5, floor - top - 22, "#bda6ac");
      rect(ctx, tx + tw - 5, top + 4, 4, floor - top - 22, "#51435a");
      for (let band = top + 12; band < floor - 24; band += 16) {
        rect(ctx, tx - 2, band, tw + 4, 2, "#463850");
        rect(ctx, tx - 1, band, tw + 2, 1, "#c79a85");
      }
    }

    // Horizontal pressure drums & orange/steel interconnecting pipes.
    rect(ctx, t1X + t1W - 2, floor - 44, t2X - t1X - t1W + 4, 10, "#915d60");
    rect(ctx, t1X + t1W, floor - 43, t2X - t1X - t1W, 3, "#d69478");
    stroke(ctx, "#cf916c", [t1X + t1W, y + 32, t2X, y + 32, t2X + t2W, y + 48, flareX, y + 48], 2);
    stroke(ctx, "#8ea1a8", [t1X + 4, floor - 26, t2X + 8, floor - 26, t2X + 8, y + 54], 1.5);

    // Tall flare stack pipe with live flickering gas flame!
    rect(ctx, flareX - 2, y + 10, 4, h - 10, "#382c42");
    rect(ctx, flareX - 1, y + 10, 2, h - 10, "#9c828d");
    rect(ctx, flareX - 4, y + 10, 8, 2, "#5b4861");
    if (!b || b.hp > 0) fire(ctx, flareX, y + 9, 10, time, (b?.seed || 3) + 1);

    // Base refinery control block with warm glowing windows.
    rect(ctx, x + 2, floor - 22, w - 6, 22, "#3c3147");
    rect(ctx, x + 4, floor - 20, w - 12, 20, "#66556b");
    rect(ctx, x + 4, floor - 20, w - 12, 2, "#a98e96");
    for (let wx = x + 9; wx < x + w - 26; wx += 12) {
      rect(ctx, wx, floor - 14, 7, 5, "#ffcf8c");
      rect(ctx, wx, floor - 11, 7, 2, "#c87b64");
    }
    rect(ctx, x + w - 22, floor - 14, 10, 14, "#2d2339");
    rect(ctx, x + w - 20, floor - 12, 6, 9, "#8a6d7b");
  }

  function manufacturing(ctx, x, y, w, h) {
    const floor = y + h;
    const face = w - 8;
    const teeth = 3;
    const toothW = face / teeth;
    const roofH = 16;

    // Signature sawtooth factory roof with glowing north-light skylights.
    for (let i = 0; i < teeth; i++) {
      const lx = x + i * toothW;
      poly(ctx, "#35293e", [lx, y + roofH, lx + 4, y, lx + toothW + 2, y + roofH]);
      poly(ctx, "#6c596e", [lx + 4, y + 1, lx + toothW, y + roofH, lx + 4, y + roofH]);
      rect(ctx, lx + 1, y + 3, 4, roofH - 3, "#ffe09e");
      rect(ctx, lx + 1, y + 10, 4, roofH - 10, "#d48c6a");
    }
    // Side industrial exhaust / cyclone vent.
    rect(ctx, x + face - 2, y + 8, 8, h - 8, "#3e3147");
    rect(ctx, x + face, y + 10, 4, 14, "#856e80");
    rect(ctx, x + face - 1, y + 7, 10, 3, "#b19396");

    // Corrugated main factory body.
    rect(ctx, x, y + roofH, face + 2, h - roofH, "#2d2438");
    rect(ctx, x + 2, y + roofH + 1, face - 2, h - roofH - 1, "#625368");
    rect(ctx, x + 2, y + roofH + 1, face - 2, 2, "#b39498");
    for (let rib = x + 6; rib < x + face - 4; rib += 6) {
      rect(ctx, rib, y + roofH + 4, 1, h - roofH - 26, "#4d4056");
    }

    // Industrial nameplate & upper clerestory strip windows.
    rect(ctx, x + 8, y + roofH + 6, 36, 9, "#362a40");
    sign(ctx, "WORKS", x + 26, y + roofH + 8, 1, "#ffd99a");
    for (let wx = x + 50; wx < x + face - 12; wx += 11) {
      rect(ctx, wx, y + roofH + 7, 7, 7, "#362c44");
      rect(ctx, wx + 1, y + roofH + 8, 5, 5, "#efb87f");
    }

    // Twin loading bays (one open with warm glow, one shuttered) + crates.
    const bay1 = x + 10;
    const bay2 = x + Math.round(face * .52);
    for (const [bx, open] of [[bay1, true], [bay2, false]]) {
      rect(ctx, bx - 1, floor - 24, 26, 24, "#2d2338");
      if (open) {
        rect(ctx, bx + 1, floor - 22, 22, 22, "#46354d");
        rect(ctx, bx + 2, floor - 16, 20, 16, "#d9926b");
        rect(ctx, bx + 4, floor - 11, 6, 11, "#6d4859");
        rect(ctx, bx + 1, floor - 22, 22, 6, "#8c7b8d");
      } else {
        rect(ctx, bx + 1, floor - 22, 22, 22, "#7c6b7e");
        for (let slat = floor - 20; slat < floor - 2; slat += 3) rect(ctx, bx + 1, slat, 22, 1, "#4a3e55");
      }
      rect(ctx, bx - 3, floor - 6, 2, 6, "#e3aa5c");
      rect(ctx, bx + 25, floor - 6, 2, 6, "#e3aa5c");
    }
    rect(ctx, x + face - 16, floor - 9, 9, 9, "#9e7054");
    rect(ctx, x + face - 15, floor - 8, 7, 2, "#d4a47b");
  }

  function hotel(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const face = w - 10;
    const mid = x + face / 2;

    // Stepped Art-Deco crown and glowing rooftop HOTEL sign.
    rect(ctx, x + 8, y + 8, face - 14, 12, "#4e364c");
    rect(ctx, x + 10, y + 9, face - 18, 2, "#d8a89a");
    const litSign = Math.sin(time * 6 + (b?.seed || 0)) > -.92;
    rect(ctx, mid - 24, y, 48, 13, "#4f253e");
    rect(ctx, mid - 22, y + 1, 44, 11, "#873350");
    sign(ctx, "HOTEL", mid, y + 3, 2, litSign ? "#ffe6b3" : "#b87a86");

    // Main hotel tower shaft.
    rect(ctx, x, y + 18, w, h - 18, "#332238");
    rect(ctx, x + 2, y + 18, face, h - 18, "#7c5667");
    rect(ctx, x + 4, y + 20, face - 6, h - 20, "#9c707a");
    rect(ctx, x + face + 1, y + 20, 7, h - 20, "#4c364c");
    rect(ctx, x - 1, y + 18, face + 4, 3, "#d9ae9e");

    // Rows of warm hotel guestroom windows.
    let row = 0;
    for (let wy = y + 28; wy < floor - 32; wy += 13) {
      let col = 0;
      for (let wx = x + 8; wx + 7 < x + face - 4; wx += 13) {
        const roll = hash((b?.seed || 5) + row * 17 + col * 9);
        rect(ctx, wx - 1, wy - 1, 9, 8, "#583c51");
        rect(ctx, wx, wy, 7, 6, roll > .34 ? "#ffcf8c" : "#3a2d47");
        if (roll > .34) rect(ctx, wx, wy + 4, 7, 2, "#cc7c66");
        col++;
      }
      row++;
    }

    // Grand lobby and glowing entrance canopy.
    rect(ctx, x + 2, floor - 26, face, 26, "#55384d");
    rect(ctx, mid - 18, floor - 22, 36, 5, "#b3445a");
    rect(ctx, mid - 18, floor - 22, 36, 1, "#ff9e9d");
    rect(ctx, mid - 14, floor - 17, 28, 17, "#3a273c");
    rect(ctx, mid - 10, floor - 15, 20, 15, "#f0b47c");
    rect(ctx, mid - 1, floor - 15, 2, 15, "#593b4f");
  }

  function apartments(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    const seed = b?.seed || 3;
    const side = 12;
    const face = w - side - 2;
    const mid = x + 2 + face / 2;
    const damage = b ? 1 - b.hp / b.maxHp : 0;

    // 3 warm dusk residential tower color schemes.
    const schemes = [
      ["#7f5764", "#543749", "#c99b91", "#9b6c75", "#36253a"], // warm terracotta & cream
      ["#8a7069", "#5a464e", "#d6b59f", "#a6877c", "#3a2c3c"], // warm sandstone & taupe
      ["#696176", "#443d54", "#b8a8b2", "#83788e", "#2d263b"]  // dusk slate & ivory
    ];
    const [wall, shade, trim, accent, dark] = schemes[Math.floor(hash(seed + 1.7) * schemes.length)];

    // Rooftop elevator penthouse (電梯機房) & safety parapet railing.
    const phW = Math.min(34, Math.max(24, Math.round(face * .32)));
    const phX = x + 10 + Math.round(hash(seed + 2.3) * Math.max(6, face - phW - 20));
    rect(ctx, phX - 1, y - 12, phW + 2, 14, "#241b2f");
    rect(ctx, phX, y - 11, phW - 5, 13, wall);
    rect(ctx, phX + phW - 5, y - 11, 5, 13, shade);
    rect(ctx, phX - 1, y - 12, phW, 2, trim);
    for (let lx = phX + 4; lx < phX + phW - 9; lx += 5) rect(ctx, lx, y - 7, 3, 4, dark);
    // Red aviation warning beacon on penthouse.
    rect(ctx, phX + 3, y - 17, 1, 5, "#4a3b52");
    rect(ctx, phX + 2, y - 18, 3, 2, Math.sin(time * 4.5 + seed) > 0 ? "#ff7b72" : "#6e384b");
    // Rooftop safety railing.
    rect(ctx, x + 2, y - 3, face, 1, trim);
    for (let rx = x + 5; rx < x + 2 + face; rx += 8) rect(ctx, rx, y - 3, 1, 4, shade);

    // Main grand residential tower body & 3D shaded side wall.
    rect(ctx, x, y, w, h, "#251c33");
    rect(ctx, x + 2, y + 3, face, h - 3, wall);
    poly(ctx, shade, [x + 2 + face, y + 1, x + w, y + 6, x + w, floor, x + 2 + face, floor]);
    rect(ctx, x + 2 + face, y + 4, 1, h - 4, trim);
    rect(ctx, x + 2, y + 3, 2, h - 3, accent);
    // Roof parapet cornice.
    rect(ctx, x - 1, y, face + 5, 4, shade);
    rect(ctx, x - 1, y, face + 4, 2, trim);

    // Side-wall stairwell windows.
    for (let sy = y + 14; sy < floor - 28; sy += 19) {
      rect(ctx, x + 2 + face + 3, sy, 5, 8, dark);
      if (hash(seed + sy * .31) > .45) rect(ctx, x + 2 + face + 4, sy + 1, 3, 6, "#d99d73");
    }

    // Properly scaled residential stories (19px per story) with balconies & sliding glass doors!
    const lobbyTop = floor - 26;
    const bays = face >= 104 ? 4 : 3;
    const bayW = Math.floor((face - 10) / bays);
    const startX = x + 2 + Math.round((face - bays * bayW) / 2);
    const usableH = lobbyTop - (y + 8);
    const stories = Math.max(5, Math.floor(usableH / 19));
    const storyH = usableH / stories;

    // Vertical structural piers between apartment units.
    for (let i = 0; i <= bays; i++) {
      const px = startX + i * bayW - 1;
      rect(ctx, px, y + 6, 3, lobbyTop - (y + 6), accent);
      rect(ctx, px + 2, y + 6, 1, lobbyTop - (y + 6), shade);
    }

    for (let row = 0; row < stories; row++) {
      const fy = Math.round(y + 8 + row * storyH);
      const nextFy = Math.round(y + 8 + (row + 1) * storyH);
      // Continuous floor slab band.
      rect(ctx, x + 2, nextFy - 2, face, 2, shade);
      rect(ctx, x + 2, nextFy - 2, face, 1, trim);

      for (let col = 0; col < bays; col++) {
        const bx = startX + col * bayW + 2;
        const bw = bayW - 4;
        const winH = Math.min(12, nextFy - fy - 4);
        const wy = nextFy - 2 - winH;
        const roll = hash(seed + row * 37.3 + col * 13.7);
        const broken = damage > .22 && hash(seed + row * 9.1 + col * 19.3) < damage * .82;

        // Recessed balcony shadow alcove & sliding glass door (落地窗).
        rect(ctx, bx, wy, bw, winH, dark);
        if (!broken) {
          const lit = roll > .46;
          const glass = lit ? (roll > .72 ? "#ffd18e" : "#e3a581") : "#39304a";
          rect(ctx, bx + 1, wy + 1, bw - 2, winH - 2, glass);
          if (lit) {
            rect(ctx, bx + 1, wy + Math.floor(winH * .62), bw - 2, Math.ceil(winH * .3), roll > .72 ? "#c47964" : "#8f5963");
          } else {
            rect(ctx, bx + 2, wy + 2, Math.max(3, Math.floor(bw * .3)), 2, "#615370");
          }
          // Sliding door mullion.
          rect(ctx, bx + Math.floor(bw / 2), wy + 1, 1, winH - 2, shade);
        } else {
          rect(ctx, bx + 1, wy + 1, bw - 2, winH - 2, "#191321");
          rect(ctx, bx + bw - 4, wy + 1, 2, 2, "#9c707a");
        }

        // Balcony railing (陽台欄杆) across lower 5px of each unit.
        const railY = nextFy - 6;
        rect(ctx, bx - 1, railY, bw + 2, 1, trim);
        rect(ctx, bx - 1, railY + 1, bw + 2, 3, "#3b2c43a8");
        for (let rx = bx; rx <= bx + bw; rx += 4) rect(ctx, rx, railY + 1, 1, 3, trim);
        // Occasional small balcony planter or AC unit.
        if (!broken && hash(seed + row * 21 + col * 7) < .32 && bw >= 16) {
          rect(ctx, bx + bw - 6, railY - 1, 5, 3, "#a89d9b");
        } else if (!broken && hash(seed + row * 19 + col * 11) > .78 && bw >= 16) {
          rect(ctx, bx + 2, railY - 2, 4, 2, "#6a8a67");
        }
      }
    }

    // Grand ground-floor residential lobby (26px tall, properly scaled for pedestrians & cars).
    rect(ctx, x + 2, lobbyTop, face, 26, shade);
    rect(ctx, x + 2, lobbyTop, face, 2, trim);
    // Side lobby lounge windows.
    for (const sx of [x + 7, x + 2 + face - 21]) {
      if (sx + 14 >= mid - 18 && sx <= mid + 18) continue;
      rect(ctx, sx, floor - 18, 14, 13, dark);
      rect(ctx, sx + 1, floor - 17, 12, 11, "#ebb382");
      rect(ctx, sx + 1, floor - 10, 12, 4, "#9c5f63");
      rect(ctx, sx + 7, floor - 17, 1, 11, shade);
    }
    // Cantilevered residential entrance canopy & tall double glass lobby doors.
    const entW = Math.min(34, face - 20);
    rect(ctx, mid - entW / 2 - 4, floor - 22, entW + 8, 4, dark);
    rect(ctx, mid - entW / 2 - 4, floor - 22, entW + 8, 2, trim);
    rect(ctx, mid - entW / 2, floor - 18, entW, 18, dark);
    rect(ctx, mid - entW / 2 + 2, floor - 16, entW - 4, 16, "#f2be85");
    rect(ctx, mid - entW / 2 + 2, floor - 9, entW - 4, 9, "#b87467");
    rect(ctx, mid - 1, floor - 16, 2, 16, shade);
    rect(ctx, mid - entW / 2 + 6, floor - 16, 1, 16, "#785364");
    rect(ctx, mid + entW / 2 - 7, floor - 16, 1, 16, "#785364");
    // Entry planters flanking the lobby.
    for (const px of [mid - entW / 2 - 6, mid + entW / 2 + 2]) {
      rect(ctx, px, floor - 4, 5, 4, accent);
      rect(ctx, px - 1, floor - 7, 7, 3, "#58785d");
    }
  }

  function glassOffice(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    const seed = b?.seed || 7;
    const side = 13;
    const face = w - side - 2;
    const mid = x + 2 + face / 2;
    const damage = b ? 1 - b.hp / b.maxHp : 0;

    // 3 sleek modern curtain-wall glass tints harmonizing with the dusk sunset.
    const tints = [
      ["#243d57", "#385f7d", "#6294ad", "#1a2438", "#8be4e0"], // steel-blue architectural glass
      ["#1f4352", "#316573", "#5c9ca3", "#162635", "#9be8d8"], // emerald-teal curtain wall
      ["#2a3554", "#425278", "#6f86ab", "#1b2036", "#ffd494"]  // deep indigo twilight glass
    ];
    const [glassDark, glassMid, glassLight, frame, ledCol] = tints[Math.floor(hash(seed + 1.9) * tints.length)];

    // Sleek rooftop twin spire / communications mast + stepped glass mechanical crown.
    const crownH = 12;
    rect(ctx, mid - 1, y - 16, 2, 17, "#27334a");
    rect(ctx, mid, y - 16, 1, 16, "#9cc2cf");
    rect(ctx, mid + 8, y - 10, 1, 11, "#394861");
    rect(ctx, mid - 2, y - 18, 4, 2, Math.sin(time * 4.8 + seed) > 0 ? "#ff746b" : "#6e3248");

    // Outer architectural outline & main curtain-wall silhouette.
    rect(ctx, x + 5, y, face - 6, crownH + 2, frame);
    rect(ctx, x + 7, y + 2, face - 10, crownH - 2, glassMid);
    rect(ctx, x + 7, y + 2, face - 10, 2, ledCol);
    rect(ctx, x, y + crownH, w, h - crownH, frame);
    // 3D mirrored side curtain wall.
    poly(ctx, "#1f2c42", [x + 2 + face, y + crownH, x + w, y + crownH + 6, x + w, floor, x + 2 + face, floor]);
    poly(ctx, glassDark, [x + 3 + face, y + crownH + 2, x + w - 1, y + crownH + 7, x + w - 1, floor, x + 3 + face, floor]);

    // Front full-glass curtain wall background (dusk gradient reflection).
    const cwTop = y + crownH + 2;
    const lobbyTop = floor - 26;
    const cwH = lobbyTop - cwTop;
    const grad = ctx.createLinearGradient(0, cwTop, 0, lobbyTop);
    grad.addColorStop(0, glassDark);
    grad.addColorStop(.42, glassMid);
    grad.addColorStop(.78, "#586882");
    grad.addColorStop(1, glassDark);
    ctx.fillStyle = grad;
    ctx.fillRect(Math.round(x + 2), Math.round(cwTop), Math.round(face), Math.round(cwH));

    // Clip to front glass facade for crisp diagonal sunset/sky mirror reflections!
    ctx.save();
    ctx.beginPath();
    ctx.rect(Math.round(x + 2), Math.round(cwTop), Math.round(face), Math.round(cwH));
    ctx.clip();

    // Diagonal glossy sunset & sky reflection ribbons sweeping across the glass.
    ctx.globalAlpha = .26;
    poly(ctx, "#ff9975", [x - 10, cwTop + cwH * .65, x + face + 14, cwTop + cwH * .18,
      x + face + 14, cwTop + cwH * .44, x - 10, cwTop + cwH * .92]);
    ctx.globalAlpha = .28;
    poly(ctx, "#ffe1a6", [x - 10, cwTop + cwH * .76, x + face + 14, cwTop + cwH * .29,
      x + face + 14, cwTop + cwH * .38, x - 10, cwTop + cwH * .85]);
    ctx.globalAlpha = .24;
    poly(ctx, "#9ee6eb", [x - 10, cwTop + cwH * .26, x + face + 14, cwTop - cwH * .18,
      x + face + 14, cwTop - cwH * .04, x - 10, cwTop + cwH * .40]);
    ctx.globalAlpha = .18;
    poly(ctx, glassLight, [x - 10, cwTop + cwH * .46, x + face + 14, cwTop + cwH * .02,
      x + face + 14, cwTop + cwH * .08, x - 10, cwTop + cwH * .52]);
    ctx.globalAlpha = 1;

    // Visible open-plan office interiors glowing softly through the curtain wall!
    const floorPitch = 16;
    const paneW = 10;
    let row = 0;
    for (let fy = cwTop; fy < lobbyTop - 4; fy += floorPitch) {
      const spandrelH = 4;
      const glassY = fy + spandrelH;
      const glassH = Math.min(floorPitch - spandrelH, lobbyTop - glassY);
      const warmFloor = hash(seed + row * 17.3) < .58;
      let col = 0;
      for (let px = x + 3; px < x + 2 + face - 2; px += paneW) {
        const pw = Math.min(paneW - 1, x + 2 + face - px - 1);
        const broken = damage > .22 && hash(seed + row * 11.7 + col * 23.1) < damage * .84;
        if (broken) {
          rect(ctx, px, glassY, pw, glassH, "#141826");
          rect(ctx, px, glassY, 2, 2, "#c8f2f5");
          rect(ctx, px + pw - 2, glassY + glassH - 2, 2, 2, "#87c9d4");
        } else {
          // Group contiguous lit office suites (2-3 panes wide) for authentic corporate floors.
          const suite = Math.floor(col / 2);
          const litRoll = hash(seed + row * 31.1 + suite * 9.7);
          if (litRoll > .44) {
            ctx.globalAlpha = litRoll > .7 ? .78 : .52;
            rect(ctx, px, glassY, pw, glassH, warmFloor ? "#ffd28f" : "#9fe3df");
            ctx.globalAlpha = .45;
            rect(ctx, px, glassY + glassH - 4, pw, 4, warmFloor ? "#b86b5c" : "#447885");
            // Tiny interior office desk / partition silhouette behind glass.
            if (hash(seed + row * 5 + col * 13) > .4) {
              ctx.globalAlpha = .55;
              rect(ctx, px + 2, glassY + glassH - 5, Math.max(3, pw - 4), 3, "#2a2b42");
            }
            ctx.globalAlpha = 1;
          }
        }
        col++;
      }
      // Horizontal aluminum spandrel band & structural mullion line.
      rect(ctx, x + 2, fy, face, spandrelH, frame);
      rect(ctx, x + 2, fy, face, 1, glassLight);
      row++;
    }

    // Crisp vertical aluminum curtain-wall mullions from crown to lobby.
    for (let mx = x + 2; mx <= x + 2 + face; mx += paneW) {
      rect(ctx, mx, cwTop, 1, cwH, frame);
      if (mx + 1 < x + 2 + face) {
        ctx.globalAlpha = .25;
        rect(ctx, mx + 1, cwTop, 1, cwH, "#cbeff2");
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();

    // Side facade horizontal spandrels & faint reflections.
    for (let fy = cwTop; fy < lobbyTop; fy += floorPitch) {
      rect(ctx, x + 2 + face, fy + 2, side, 2, frame);
      if (hash(seed + fy * .41) > .55) {
        ctx.globalAlpha = .35;
        rect(ctx, x + 4 + face, fy + 5, side - 5, 8, "#ffd494");
        ctx.globalAlpha = 1;
      }
    }

    // Glowing architectural top trim line along curtain wall top.
    rect(ctx, x, y + crownH, face + 4, 2, ledCol);
    rect(ctx, x + 2 + face, y + crownH, 1, h - crownH, "#8dbcc7");

    // Double-height transparent glass atrium lobby (26px tall).
    rect(ctx, x + 2, lobbyTop, face, 26, frame);
    rect(ctx, x + 4, lobbyTop + 2, face - 4, 24, "#2a445e");
    // Warm lit corporate lobby interior visible through full-height glass.
    rect(ctx, x + 6, lobbyTop + 4, face - 8, 22, "#ebb882");
    rect(ctx, x + 6, lobbyTop + 15, face - 8, 11, "#b87a68");
    // Lobby glass sheen & structural steel columns.
    ctx.globalAlpha = .32;
    poly(ctx, "#b8f0f2", [x + 6, lobbyTop + 26, x + 24, lobbyTop + 2, x + 36, lobbyTop + 2, x + 18, lobbyTop + 26]);
    ctx.globalAlpha = 1;
    for (let cx = x + 14; cx < x + face - 6; cx += 18) {
      rect(ctx, cx, lobbyTop + 2, 2, 24, frame);
      rect(ctx, cx, lobbyTop + 2, 1, 24, "#8dbcc7");
    }
    // Cantilevered silver-glass entrance canopy & tall double glass entrance doors.
    rect(ctx, mid - 18, lobbyTop + 6, 36, 3, "#a8d8de");
    rect(ctx, mid - 18, lobbyTop + 9, 36, 1, frame);
    rect(ctx, mid - 11, lobbyTop + 10, 22, 16, "#2c4e66");
    rect(ctx, mid - 9, lobbyTop + 11, 18, 15, "#ffe0a3");
    rect(ctx, mid - 1, lobbyTop + 11, 2, 15, frame);
  }

  function clockTower(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const face = w - 8;
    const mid = x + face / 2;
    const spireH = 38;
    const belfryY = y + spireH;

    // Pointed copper-teal spire roof.
    poly(ctx, "#2c3d49", [x + 3, belfryY + 2, mid, y, x + face - 3, belfryY + 2]);
    poly(ctx, "#4a6c73", [x + 6, belfryY + 2, mid, y + 3, mid + 6, belfryY + 2]);
    rect(ctx, mid - 1, y - 6, 2, 8, "#d4aa90");

    // Stone tower shaft with corner pilasters.
    rect(ctx, x + 3, belfryY, w - 5, h - spireH, "#3f3045");
    rect(ctx, x + 5, belfryY + 2, face - 8, h - spireH - 2, "#876975");
    rect(ctx, x + 5, belfryY + 2, 5, h - spireH - 2, "#c29994");
    rect(ctx, x + face - 9, belfryY + 2, 5, h - spireH - 2, "#61495b");
    rect(ctx, x + 1, belfryY, face, 4, "#cfa497");
    rect(ctx, x + 2, belfryY + 34, face - 2, 3, "#c49891");

    // Illuminated golden clock face with slowly moving hands.
    const cy = belfryY + 18;
    rect(ctx, mid - 13, cy - 13, 26, 26, "#36273c");
    rect(ctx, mid - 11, cy - 11, 22, 22, "#ffe3a3");
    rect(ctx, mid - 9, cy - 9, 18, 18, "#fff2c9");
    for (const [dx, dy] of [[0, -9], [9, 0], [0, 9], [-9, 0]]) rect(ctx, mid + dx - 1, cy + dy - 1, 2, 2, "#4c3547");
    const minute = time * .28 + (b?.seed || 0);
    const hour = minute * .15;
    stroke(ctx, "#312237", [mid, cy, mid + Math.cos(minute) * 8, cy + Math.sin(minute) * 8], 1.5);
    stroke(ctx, "#4a2c3d", [mid, cy, mid + Math.cos(hour) * 5, cy + Math.sin(hour) * 5], 2);
    rect(ctx, mid - 1, cy - 1, 2, 2, "#c95858");

    // Vertical arched stone windows down the shaft & arched ground portal.
    for (let wy = belfryY + 44; wy < floor - 30; wy += 18) {
      for (const wx of [mid - 11, mid + 5]) {
        rect(ctx, wx, wy, 6, 11, "#372940");
        rect(ctx, wx + 1, wy + 2, 4, 8, "#ebb282");
      }
    }
    rect(ctx, mid - 10, floor - 22, 20, 22, "#39293f");
    rect(ctx, mid - 7, floor - 18, 14, 18, "#584259");
    rect(ctx, mid - 5, floor - 15, 10, 11, "#e8ae7f");
  }

  function school(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const face = w - 8;
    const mid = x + face / 2;

    // Warm brick main block + central pediment gable.
    rect(ctx, x, y + 14, w, h - 14, "#4b2c3d");
    rect(ctx, x + 2, y + 14, face, h - 14, "#9c5e66");
    rect(ctx, x + 1, y + 13, face + 2, 3, "#e3b9a0");
    poly(ctx, "#6e3d4c", [mid - 26, y + 15, mid, y, mid + 26, y + 15]);
    poly(ctx, "#b87474", [mid - 22, y + 15, mid, y + 3, mid + 22, y + 15]);
    rect(ctx, mid - 4, y + 6, 8, 7, "#ffe4aa");
    rect(ctx, mid - 1, y + 8, 2, 3, "#3c293e");
    rect(ctx, mid - 24, y + 17, 48, 8, "#523246");
    sign(ctx, "SCHOOL", mid, y + 19, 1, "#fff0c4");

    // Symmetrical two-story classroom windows.
    for (const wy of [y + 29, floor - 25]) {
      for (let wx = x + 8; wx + 10 < x + face - 4; wx += 16) {
        if (wy > y + 35 && Math.abs(wx + 5 - mid) < 16) continue;
        rect(ctx, wx - 1, wy - 1, 11, 13, "#603c4d");
        rect(ctx, wx, wy, 9, 11, "#ffd08e");
        rect(ctx, wx + 4, wy, 1, 11, "#704958");
        rect(ctx, wx, wy + 5, 9, 1, "#704958");
      }
    }

    // Front steps, arched double entrance & waving flagpole.
    rect(ctx, mid - 11, floor - 22, 22, 22, "#59384a");
    rect(ctx, mid - 8, floor - 19, 7, 16, "#855a68");
    rect(ctx, mid + 1, floor - 19, 7, 16, "#855a68");
    rect(ctx, mid - 13, floor - 3, 26, 3, "#d6ab97");
    const wave = Math.round(Math.sin(time * 5 + (b?.seed || 0)));
    rect(ctx, x + face - 6, y + 2, 1, h - 2, "#cfc0ba");
    poly(ctx, "#d95f66", [x + face - 5, y + 3, x + face + 5, y + 4 + wave, x + face + 5, y + 9 + wave, x + face - 5, y + 9]);
  }

  function townhouse(ctx, x, y, w, h, b) {
    const floor = y + h;
    const units = 3;
    const unitW = Math.floor((w - 4) / units);
    const walls = ["#628080", "#ab7e68", "#805e75"];
    const roofs = ["#3d4a57", "#5c3d4d", "#453954"];
    const trims = ["#a8c2b3", "#e3b899", "#c99eb0"];
    const shift = Math.floor(hash((b?.seed || 1) + 3) * 3);

    for (let i = 0; i < units; i++) {
      const ux = x + 2 + i * unitW;
      const uw = i === units - 1 ? w - 4 - i * unitW : unitW;
      const drop = (i % 2) * 5;
      const top = y + drop;
      const idx = (i + shift) % 3;

      // Pitched gable roof + brick chimney.
      rect(ctx, ux + uw - 8, top + 2, 4, 12, "#593b49");
      poly(ctx, roofs[idx], [ux - 1, top + 16, ux + uw / 2, top, ux + uw + 1, top + 16]);
      stroke(ctx, trims[idx], [ux, top + 16, ux + uw / 2, top + 1, ux + uw, top + 16], 1.2);
      rect(ctx, ux, top + 16, uw, floor - top - 16, walls[idx]);
      rect(ctx, ux + uw - 2, top + 16, 2, floor - top - 16, "#2c2237");

      // Warm lit bay windows and cozy front porch stoop.
      for (const wy of [top + 23, floor - 34]) {
        if (wy + 10 >= floor - 14) continue;
        rect(ctx, ux + 5, wy, uw - 10, 10, "#372b42");
        rect(ctx, ux + 6, wy + 1, uw - 12, 8, (i + wy) % 2 ? "#ffd08e" : "#c78e78");
        rect(ctx, ux + Math.round(uw / 2), wy + 1, 1, 8, "#4b384e");
        rect(ctx, ux + 4, wy + 10, uw - 8, 2, trims[idx]);
      }
      rect(ctx, ux + 6, floor - 16, 9, 16, "#3b2c42");
      rect(ctx, ux + 7, floor - 15, 7, 13, "#6d4c5b");
      rect(ctx, ux + 10, floor - 18, 2, 2, "#ffe59e");
      rect(ctx, ux + 4, floor - 3, 13, 3, trims[idx]);
    }
  }

  function taiwanRow(ctx, x, y, w, h, b, time = 0) {
    const floor = y + h;
    const seed = b?.seed || 1;
    const addOn = b?.addOn || null;
    const addH = addOn ? addOn.height : 0;
    const baseTop = y + addH;
    const baseH = floor - baseTop;

    // 6 weathered old Taiwanese facade finishes (old tiles, mosaic, washed-pebble, aged stucco).
    const schemes = [
      ["#8d7770", "#635156", "#bba090", "#443645", "#7a6362"],
      ["#617371", "#44525b", "#8ea399", "#313c48", "#506165"],
      ["#726875", "#50475a", "#9d8f97", "#393144", "#5f5665"],
      ["#895c62", "#5d3d4c", "#b48581", "#412a3b", "#734b55"],
      ["#8c7464", "#604d49", "#bca088", "#43353d", "#755e54"],
      ["#5b6778", "#3f485c", "#8795a5", "#2f3549", "#4c5669"]
    ];
    const [wall, shade, trim, grime, tile] = schemes[Math.floor(hash(seed + 1.3) * schemes.length)];

    // Main old concrete/tile row-house shaft (flush party walls for tight connected rows).
    rect(ctx, x, baseTop, w, baseH, "#281e31");
    rect(ctx, x + 1, baseTop + 2, w - 2, baseH - 2, wall);
    rect(ctx, x + w - 3, baseTop + 2, 2, baseH - 2, shade);
    rect(ctx, x + 1, baseTop + 2, 1, baseH - 2, trim);

    // Old weathered mosaic/tile courses & damp grime water stains.
    for (let ty = baseTop + 7; ty < floor - 24; ty += 5) {
      for (let tx = x + 3; tx < x + w - 4; tx += 6) {
        if (hash(seed + tx * .37 + ty * .71) > .42) rect(ctx, tx, ty, 4, 1, tile);
      }
    }
    for (let i = 0; i < 6; i++) {
      const gx = x + 3 + Math.round(hash(seed + 11 + i * 5.7) * Math.max(4, w - 10));
      const gy = baseTop + 4 + Math.round(hash(seed + 23 + i * 7.1) * Math.max(8, baseH - 30));
      const gw = 2 + Math.floor(hash(seed + 31 + i) * 4);
      const gh = 3 + Math.floor(hash(seed + 41 + i) * 6);
      ctx.globalAlpha = .38;
      rect(ctx, gx, gy, gw, gh, grime);
      ctx.globalAlpha = 1;
    }

    // Concrete roof parapet (女兒牆) with rain-stain streaks underneath.
    rect(ctx, x, baseTop, w, 4, shade);
    rect(ctx, x + 1, baseTop, w - 2, 1, trim);
    for (let sx = x + 4; sx < x + w - 4; sx += 7) {
      const drip = 2 + Math.floor(hash(seed + sx * .9) * 5);
      rect(ctx, sx, baseTop + 4, 1, drip, grime);
    }

    // Ground floor: Taiwanese arcade (騎樓) with rolling metal shutter or old shopfront + awning.
    const gfTop = floor - 22;
    rect(ctx, x + 1, gfTop - 2, w - 2, 3, shade);
    rect(ctx, x + 1, gfTop - 2, w - 2, 1, trim);
    const openShop = hash(seed + 5.7) < .46;

    // Arcade pillars on left and right edges.
    rect(ctx, x + 1, gfTop + 1, 3, 21, trim);
    rect(ctx, x + 3, gfTop + 1, 1, 21, shade);
    rect(ctx, x + 1, floor - 6, 3, 6, grime);
    rect(ctx, x + w - 4, gfTop + 1, 3, 21, shade);
    rect(ctx, x + w - 4, floor - 6, 3, 6, grime);

    const innerX = x + 4;
    const innerW = w - 8;
    if (openShop) {
      // Warm-lit old neighborhood storefront or half-open iron shutter.
      rect(ctx, innerX, gfTop + 1, innerW, 21, "#2f2538");
      rect(ctx, innerX + 1, gfTop + 6, innerW - 2, 15, "#e3aa75");
      rect(ctx, innerX + 1, gfTop + 15, innerW - 2, 6, "#9e5c57");
      // Rolled-up top iron shutter slats.
      rect(ctx, innerX, gfTop + 1, innerW, 5, "#676c75");
      rect(ctx, innerX, gfTop + 3, innerW, 1, "#454957");
      rect(ctx, innerX, gfTop + 5, innerW, 1, "#9aa0a6");
      // Interior counter / table silhouette.
      rect(ctx, innerX + 3, floor - 7, Math.max(8, innerW - 12), 7, "#5a3c4c");
      rect(ctx, innerX + 4, floor - 7, Math.max(6, innerW - 14), 1, "#d99d79");

      // Weathered overhanging Taiwanese awning (遮雨棚).
      const awnType = Math.floor(hash(seed + 8.3) * 3);
      const awnA = awnType === 0 ? "#9e464e" : awnType === 1 ? "#3e635c" : "#6b595f";
      const awnB = awnType === 0 ? "#d9b79c" : awnType === 1 ? "#b5b49f" : "#876359";
      for (let ax = x; ax < x + w; ax += 4) {
        const sw = Math.min(4, x + w - ax);
        rect(ctx, ax, gfTop - 1, sw, 5, ((ax - x) / 4) % 2 ? awnB : awnA);
      }
      rect(ctx, x, gfTop + 4, w, 1, "#2d2236");
    } else {
      // Closed weathered iron rolling shutter (老舊鐵捲門) + narrow side door.
      const doorW = Math.min(9, Math.max(7, Math.floor(innerW * .25)));
      const shutW = innerW - doorW - 1;
      const shutCol = hash(seed + 9.1) < .5 ? "#6a6e77" : "#5a6e6f";
      rect(ctx, innerX, gfTop + 1, shutW, 21, shutCol);
      for (let sy = gfTop + 3; sy < floor - 1; sy += 2) {
        rect(ctx, innerX, sy, shutW, 1, "#444856");
      }
      // Rust & grime along bottom of rolling shutter.
      rect(ctx, innerX + 1, floor - 5, shutW - 2, 4, "#6e4647");
      rect(ctx, innerX + 3, floor - 3, Math.max(4, shutW - 8), 2, "#875349");
      rect(ctx, innerX + Math.round(shutW / 2) - 2, floor - 7, 4, 1, "#332a3c");
      // Narrow side entrance door (鐵門/木門).
      const dx = innerX + shutW + 1;
      rect(ctx, dx, gfTop + 1, doorW, 21, "#35293d");
      rect(ctx, dx + 1, gfTop + 3, doorW - 2, 18, "#6a4752");
      rect(ctx, dx + 2, gfTop + 5, doorW - 4, 5, hash(seed + 14.2) > .45 ? "#e3af7b" : "#44384f");
      rect(ctx, dx + doorW - 3, floor - 9, 1, 2, "#c9a68b");
    }

    // Upper floors (2F-4F): windows, weathered slabs, outdoor AC units & RANDOM IRON GRILLES (隨機鐵窗).
    const upperTop = baseTop + 5;
    const upperH = (gfTop - 2) - upperTop;
    const floors = Math.max(2, Math.round(upperH / 19));
    const fH = upperH / floors;

    for (let fl = 0; fl < floors; fl++) {
      const fy = Math.round(upperTop + fl * fH);
      const nextFy = Math.round(upperTop + (fl + 1) * fH);
      const flH = nextFy - fy;
      const fSeed = seed + fl * 29.7;

      // Floor slab ledge + rain stains.
      if (fl < floors - 1) {
        rect(ctx, x + 2, nextFy - 2, w - 4, 2, shade);
        rect(ctx, x + 2, nextFy - 2, w - 4, 1, trim);
        rect(ctx, x + 5, nextFy, 1, 3, grime);
        rect(ctx, x + w - 7, nextFy, 1, 2, grime);
      }

      const hasAC = hash(fSeed + 17.4) < .52;
      const acRight = hash(fSeed + 19.1) < .5;
      const grilleRoll = hash(fSeed + 4.3);
      const hasGrille = grilleRoll < .72;
      const grilleStyle = grilleRoll < .34 ? 0 : grilleRoll < .56 ? 1 : 2;
      const wy = fy + 2;
      const wh = Math.min(11, flH - 5);

      // Determine window width & position.
      let winW = grilleStyle === 1 && hasGrille ? w - 10 : Math.min(22, w - (hasAC ? 17 : 12));
      winW = Math.max(12, winW);
      let wx = x + Math.round((w - winW) / 2);
      if (hasAC && !(hasGrille && grilleStyle === 1)) {
        wx = acRight ? x + 5 : x + w - 5 - winW;
      }

      // Recessed window + glass (warm amber, dim dusk fluorescent teal, or dark).
      const litRoll = hash(fSeed + 9.8);
      const glass = litRoll > .62 ? "#f0ba7e" : litRoll > .46 ? "#7ca19f" : "#362f46";
      rect(ctx, wx - 1, wy - 1, winW + 2, wh + 2, "#2f263a");
      rect(ctx, wx, wy, winW, wh, glass);
      if (litRoll > .62) rect(ctx, wx, wy + Math.floor(wh * .6), winW, wh - Math.floor(wh * .6), "#c4755d");
      else if (litRoll > .46) rect(ctx, wx, wy + Math.floor(wh * .6), winW, wh - Math.floor(wh * .6), "#54727a");
      else rect(ctx, wx + 1, wy + 1, Math.max(3, Math.floor(winW * .35)), 2, "#594e69");
      // Aluminum sliding frame mullion.
      rect(ctx, wx + Math.floor(winW / 2), wy, 1, wh, "#594f66");
      rect(ctx, wx - 1, wy + wh + 1, winW + 2, 1, trim);
      // Rain stain drips under window corners.
      rect(ctx, wx, wy + wh + 2, 1, 3, grime);
      rect(ctx, wx + winW - 1, wy + wh + 2, 1, 2, grime);

      // RANDOM IRON WINDOW GRILLES (隨機鐵窗).
      if (hasGrille) {
        const gColPick = hash(fSeed + 12.6);
        const barCol = gColPick < .4 ? "#362d3e" : gColPick < .72 ? "#aba1a6" : "#425b5a";
        const rustCol = "#8a4d42";

        if (grilleStyle === 0) {
          // Style 0: Classic Taiwanese protruding box-cage iron grille (外推鐵窗) with mini tin rain-hood!
          const gx = Math.max(x + 2, wx - 2);
          const gw = Math.min(x + w - 3 - gx, winW + 4);
          const gy = wy - 1;
          const gh = wh + 3;
          // Slanted mini corrugated rain hood on top.
          rect(ctx, gx - 1, gy - 2, gw + 2, 2, "#465561");
          rect(ctx, gx - 1, gy - 2, gw + 2, 1, gColPick > .5 ? "#9ba5aa" : "#965949");
          // Outer cage frame & bottom tray.
          rect(ctx, gx, gy, gw, 1, barCol);
          rect(ctx, gx, gy + gh - 1, gw, 1, barCol);
          rect(ctx, gx, gy, 1, gh, barCol);
          rect(ctx, gx + gw - 1, gy, 1, gh, barCol);
          // Vertical iron bars & horizontal crossbar.
          for (let bx = gx + 3; bx < gx + gw - 1; bx += 3) rect(ctx, bx, gy, 1, gh, barCol);
          rect(ctx, gx, gy + Math.floor(gh / 2), gw, 1, barCol);
          if (hash(fSeed + 31) > .55) rect(ctx, gx + 2, gy + gh - 2, 3, 1, rustCol);
          // Occasional tiny potted plant tucked inside the iron window cage!
          if (hash(fSeed + 27.1) < .46 && gw >= 14) {
            const px = gx + 3 + Math.floor(hash(fSeed + 28) * (gw - 8));
            rect(ctx, px, gy + gh - 3, 3, 2, "#9c574b");
            rect(ctx, px - 1, gy + gh - 5, 5, 2, "#628561");
          }
        } else if (grilleStyle === 1) {
          // Style 1: Full-width enclosed balcony iron cage (陽台外推全包鐵窗).
          const gx = x + 3;
          const gw = w - 6;
          const gy = wy - 1;
          const gh = Math.min(flH - 3, wh + 3);
          const railY = gy + gh - 4;
          // Corrugated tin rain lip.
          rect(ctx, gx - 1, gy - 2, gw + 2, 2, "#3f5957");
          rect(ctx, gx - 1, gy - 2, gw + 2, 1, "#879c95");
          // Lower balcony wall parapet.
          rect(ctx, gx, railY, gw, 4, shade);
          rect(ctx, gx, railY, gw, 1, trim);
          // Iron cage bars above parapet.
          rect(ctx, gx, gy, gw, 1, barCol);
          for (let bx = gx; bx < gx + gw; bx += 3) rect(ctx, bx, gy, 1, railY - gy, barCol);
          rect(ctx, gx + gw - 1, gy, 1, railY - gy, barCol);
          rect(ctx, gx, gy + Math.floor((railY - gy) / 2), gw, 1, barCol);
          // Tiny hanging laundry silhouette inside enclosed balcony.
          if (hash(fSeed + 33.4) < .45) {
            rect(ctx, gx + 4, gy + 2, 3, 4, "#d9a59c");
            rect(ctx, gx + 9, gy + 2, 4, 4, "#8cb3b8");
          }
        } else {
          // Style 2: Flush flat iron security bars (平面防盜鐵柵欄).
          rect(ctx, wx, wy, winW, 1, barCol);
          rect(ctx, wx, wy + wh - 1, winW, 1, barCol);
          for (let bx = wx + 2; bx < wx + winW - 1; bx += 3) rect(ctx, bx, wy, 1, wh, barCol);
          rect(ctx, wx, wy + Math.floor(wh / 2), winW, 1, barCol);
        }
      }

      // Outdoor AC condenser unit (冷氣室外機) mounted on facade.
      if (hasAC) {
        const ax = acRight ? x + w - 12 : x + 4;
        const ay = wy + Math.max(1, wh - 6);
        rect(ctx, ax - 1, ay - 1, 9, 7, "#31273b");
        rect(ctx, ax, ay, 7, 5, "#a69a96");
        rect(ctx, ax, ay, 7, 1, "#d1c5bc");
        rect(ctx, ax + 1, ay + 1, 3, 3, "#362d40");
        rect(ctx, ax + 5, ay + 1, 1, 3, "#6d606d");
        // Black refrigerant pipe snaking from AC into wall.
        rect(ctx, acRight ? ax - 2 : ax + 7, ay + 2, 2, 1, "#2a2033");
        rect(ctx, acRight ? ax - 2 : ax + 8, ay + 2, 1, 4, "#2a2033");
      }
    }

    // Occasional faded vertical Taiwanese shop sign hanging near 2F corner.
    if (hash(seed + 47.2) < .38 && baseH >= 64) {
      const signLeft = hash(seed + 48.1) < .5;
      const sx = signLeft ? x - 1 : x + w - 5;
      const sy = gfTop - 20;
      const sCol = hash(seed + 49.3) < .5 ? "#9e4852" : "#3f6a6c";
      rect(ctx, sx, sy, 6, 16, "#2c2135");
      rect(ctx, sx + 1, sy + 1, 4, 14, sCol);
      rect(ctx, sx + 2, sy + 3, 2, 2, "#ffe3b0");
      rect(ctx, sx + 2, sy + 7, 2, 2, "#ffe3b0");
      rect(ctx, sx + 2, sy + 11, 2, 2, "#f0b98e");
    }

    // RANDOM ROOFTOP ILLEGAL EXTENSION (隨機頂樓加蓋).
    if (addOn) {
      const tinPalettes = [
        ["#395956", "#64877d", "#24393d", "#874a42"], // classic Taiwanese iron-sheet green (綠鐵皮)
        ["#784148", "#a66460", "#4b2633", "#b0684b"], // oxidized brick-red corrugated tin (鏽紅鐵皮)
        ["#48586c", "#74889a", "#2c3749", "#8a5046"]  // faded blue-gray corrugated tin (藍灰鐵皮)
      ];
      const [tin, tinHi, tinDark, rust] = tinPalettes[addOn.color % tinPalettes.length];
      const slopeRight = addOn.slope > 0;
      const rLeftY = slopeRight ? y + 1 : y + 4;
      const rRightY = slopeRight ? y + 4 : y + 1;

      if (addOn.type === 0) {
        // Type 0: Enclosed corrugated iron tin shed (鐵皮屋頂加).
        const sx = x + 2;
        const sw = w - 4;
        poly(ctx, "#261c30", [sx - 1, baseTop, sx - 1, rLeftY + 1, sx + sw + 1, rRightY + 1, sx + sw + 1, baseTop]);
        poly(ctx, tin, [sx, baseTop, sx, rLeftY + 2, sx + sw, rRightY + 2, sx + sw, baseTop]);
        // Corrugated vertical iron-sheet ribs & rust streaks.
        for (let rx = sx + 3; rx < sx + sw - 1; rx += 3) {
          const topAt = rLeftY + 2 + ((rx - sx) / sw) * (rRightY - rLeftY);
          rect(ctx, rx, topAt, 1, baseTop - topAt, tinDark);
        }
        rect(ctx, sx + 2, baseTop - 3, Math.floor(sw * .35), 2, rust);
        rect(ctx, sx + sw - 9, baseTop - 5, 6, 2, rust);
        // Overhanging slanted corrugated roof sheet.
        poly(ctx, tinDark, [x - 2, rLeftY + 2, x + w + 2, rRightY + 2, x + w + 2, rRightY + 4, x - 2, rLeftY + 4]);
        poly(ctx, tinHi, [x - 2, rLeftY, x + w + 2, rRightY, x + w + 2, rRightY + 2, x - 2, rLeftY + 2]);
        // Small tin-shed window (occasionally lit + barred).
        const aw = Math.min(14, sw - 12);
        const ax = sx + Math.round((sw - aw) / 2);
        const ay = baseTop - Math.min(11, addH - 5);
        rect(ctx, ax - 1, ay - 1, aw + 2, 8, "#292033");
        rect(ctx, ax, ay, aw, 6, hash(seed + 61) > .48 ? "#f0be82" : "#3a3249");
        if (hash(seed + 62) < .65) {
          for (let bx = ax + 2; bx < ax + aw - 1; bx += 3) rect(ctx, bx, ay, 1, 6, "#2c2438");
        }
      } else if (addOn.type === 1) {
        // Type 1: Open steel-frame tin roof canopy (開放式鐵皮雨遮) + rooftop clothesline (曬衣繩)!
        const posts = [x + 4, x + w - 6];
        if (w >= 46) posts.splice(1, 0, x + Math.round(w / 2));
        for (const px of posts) {
          const topAt = rLeftY + 2 + ((px - x) / w) * (rRightY - rLeftY);
          rect(ctx, px, topAt, 2, baseTop - topAt, "#32273b");
          rect(ctx, px, topAt, 1, baseTop - topAt, "#756578");
        }
        // Sagging clothesline with tiny colorful pixel shirts/towels swaying gently!
        const lineY = baseTop - 7;
        stroke(ctx, "#5c4d63", [x + 6, lineY - 1, x + w / 2, lineY + 1, x + w - 6, lineY - 1], 1);
        const clothCols = ["#d99e95", "#8ab2b8", "#e8cc99", "#a37b92"];
        const sway = Math.round(Math.sin(time * 2.6 + seed) * .8);
        for (let ci = 0; ci < 3; ci++) {
          const cx = x + 9 + ci * Math.floor((w - 20) / 3);
          rect(ctx, cx + sway, lineY, 4, 5, clothCols[(ci + Math.floor(seed)) % clothCols.length]);
        }
        // Potted plants along the open parapet.
        rect(ctx, x + 7, baseTop - 2, 3, 2, "#9a594c");
        rect(ctx, x + 6, baseTop - 4, 5, 2, "#618260");
        // Overhanging corrugated iron roof canopy.
        poly(ctx, tinDark, [x - 2, rLeftY + 2, x + w + 2, rRightY + 2, x + w + 2, rRightY + 4, x - 2, rLeftY + 4]);
        poly(ctx, tin, [x - 2, rLeftY, x + w + 2, rRightY, x + w + 2, rRightY + 2, x - 2, rLeftY + 2]);
        stroke(ctx, tinHi, [x - 2, rLeftY, x + w + 2, rRightY], 1);
      } else {
        // Type 2: Mismatched raw cement/red-brick rooftop add-on + overhanging corrugated tin cap!
        const brickRoom = hash(seed + 66.2) < .5;
        const insetL = hash(seed + 67) < .5 ? 3 : 7;
        const sx = x + insetL;
        const sw = w - insetL - 3;
        rect(ctx, sx - 1, y + 3, sw + 2, addH - 3, "#281e31");
        rect(ctx, sx, y + 4, sw, addH - 4, brickRoom ? "#7d4b51" : "#6d6573");
        rect(ctx, sx + sw - 3, y + 4, 3, addH - 4, brickRoom ? "#57333e" : "#4e4759");
        // Overhanging tin roof sheet on top.
        poly(ctx, tinDark, [sx - 3, rLeftY + 2, sx + sw + 3, rRightY + 2, sx + sw + 3, rRightY + 4, sx - 3, rLeftY + 4]);
        poly(ctx, tin, [sx - 3, rLeftY, sx + sw + 3, rRightY, sx + sw + 3, rRightY + 2, sx - 3, rLeftY + 2]);
        rect(ctx, sx + 1, rLeftY + 1, Math.floor(sw * .4), 1, rust);
        // Small barred window on the masonry add-on.
        const aw = Math.min(12, sw - 8);
        const ax = sx + Math.round((sw - aw) / 2);
        const ay = baseTop - Math.min(10, addH - 6);
        rect(ctx, ax - 1, ay - 1, aw + 2, 7, "#2a2135");
        rect(ctx, ax, ay, aw, 5, hash(seed + 69) > .45 ? "#eebc80" : "#3a3148");
        for (let bx = ax + 2; bx < ax + aw - 1; bx += 3) rect(ctx, bx, ay, 1, 5, "#332a3d");
      }
    }

    // Iconic Taiwanese rooftop stainless steel cylindrical water tower (不鏽鋼圓柱水塔) & TV antenna!
    const roofTop = addOn ? y + 2 : baseTop;
    const hasWaterTower = hash(seed + 73.5) < .62 && (!addOn || addOn.type !== 1);
    if (hasWaterTower) {
      const tx = hash(seed + 74.2) < .5 ? x + 5 : x + w - 14;
      // Thin metal tripod stand.
      rect(ctx, tx + 1, roofTop - 4, 1, 4, "#4b4357");
      rect(ctx, tx + 4, roofTop - 4, 1, 4, "#4b4357");
      rect(ctx, tx + 7, roofTop - 4, 1, 4, "#4b4357");
      rect(ctx, tx, roofTop - 3, 9, 1, "#665e73");
      // Cylindrical stainless steel drum.
      rect(ctx, tx - 1, roofTop - 13, 11, 9, "#2d2638");
      rect(ctx, tx, roofTop - 12, 9, 8, "#8c94a1");
      rect(ctx, tx + 1, roofTop - 12, 3, 8, "#cfd7dc");
      rect(ctx, tx + 7, roofTop - 12, 2, 8, "#596073");
      rect(ctx, tx, roofTop - 9, 9, 1, "#6b7282");
      rect(ctx, tx, roofTop - 6, 9, 1, "#6b7282");
      // Conical stainless top lid.
      poly(ctx, "#aeb6bf", [tx - 1, roofTop - 12, tx + 4, roofTop - 16, tx + 10, roofTop - 12]);
      poly(ctx, "#e1e7ea", [tx, roofTop - 12, tx + 4, roofTop - 15, tx + 5, roofTop - 12]);
      rect(ctx, tx + 4, roofTop - 17, 1, 2, "#cfd7dc");
    }
    if (hash(seed + 78.1) < .42) {
      const antX = hasWaterTower && hash(seed + 74.2) < .5 ? x + w - 9 : x + 9;
      rect(ctx, antX, roofTop - 14, 1, 14, "#362b40");
      rect(ctx, antX - 4, roofTop - 12, 9, 1, "#8d7c8a");
      rect(ctx, antX - 3, roofTop - 9, 7, 1, "#6e5f70");
      rect(ctx, antX - 2, roofTop - 14, 1, 4, "#8d7c8a");
      rect(ctx, antX + 2, roofTop - 14, 1, 4, "#8d7c8a");
    }
  }

  function mall(ctx, x, y, w, h) {
    const floor = y + h;
    const face = w - 10;
    const mid = x + face / 2;

    // Rooftop glowing MALL marquee.
    rect(ctx, mid - 26, y, 52, 16, "#352946");
    rect(ctx, mid - 24, y + 2, 48, 12, "#547b8c");
    rect(ctx, mid - 24, y + 2, 48, 2, "#a9ded6");
    sign(ctx, "MALL", mid, y + 4, 2, "#fff3cc");

    // Wide modern department store facade with glass atrium.
    rect(ctx, x, y + 15, w, h - 15, "#2b283f");
    rect(ctx, x + 2, y + 15, face, h - 15, "#677285");
    rect(ctx, x + 2, y + 15, face, 3, "#c4ced4");
    rect(ctx, x + face + 1, y + 18, 7, h - 18, "#424a61");

    // Central multi-story glass atrium showing lit floors & escalators.
    const ax = x + 12;
    const aw = face - 24;
    rect(ctx, ax, y + 24, aw, h - 46, "#2c3d57");
    for (let fy = y + 36; fy < floor - 24; fy += 16) {
      rect(ctx, ax + 2, fy, aw - 4, 3, "#f0bd84");
      rect(ctx, ax + 2, fy + 3, aw - 4, 2, "#5b6d85");
      stroke(ctx, "#ffe1a6", [ax + 8, fy, ax + 24, fy - 12], 1.5);
    }
    for (let gx = ax + 14; gx < ax + aw - 6; gx += 16) rect(ctx, gx, y + 24, 1, h - 46, "#7e99ad");

    // Ground floor vibrant storefront windows & wide entrance.
    rect(ctx, x + 5, floor - 20, face - 10, 20, "#343b52");
    for (const sx of [x + 8, x + face - 26]) {
      rect(ctx, sx, floor - 16, 18, 12, "#f0bd88");
      rect(ctx, sx + 3, floor - 12, 4, 8, "#c25b6e");
      rect(ctx, sx + 10, floor - 11, 5, 7, "#5a8e94");
    }
    rect(ctx, mid - 13, floor - 17, 26, 17, "#82b4bd");
    rect(ctx, mid - 1, floor - 17, 2, 17, "#3a455c");
    rect(ctx, mid - 15, floor - 20, 30, 3, "#ff8b8e");
  }

  function arcade(ctx, x, y, w, h, b, time) {
    const floor = y + h;
    const face = w - 8;
    const mid = x + face / 2;
    const chase = Math.floor(time * 7);

    // Retro neon entertainment hall facade.
    rect(ctx, x, y + 12, w, h - 12, "#241833");
    rect(ctx, x + 2, y + 12, face, h - 12, "#462d57");
    rect(ctx, x + 2, y + 12, face, 2, "#7be0d6");
    rect(ctx, x + 4, y + 16, face - 4, 2, "#ff6f94");

    // Bold rooftop ARCADE neon marquee with chasing bulbs.
    rect(ctx, x + 2, y, face + 2, 15, "#2d1a3d");
    rect(ctx, x + 4, y + 2, face - 2, 11, "#6b2752");
    sign(ctx, "ARCADE", mid + 1, y + 4, w < 86 ? 1 : 2, "#ffe59e");
    for (let bx = x + 4; bx < x + face; bx += 5) {
      const lit = (Math.floor(bx / 5) + chase) % 3 === 0;
      rect(ctx, bx, y + 13, 2, 1, lit ? "#85f2e6" : "#b8557d");
    }

    // Neon pixel emblem & glowing arcade cabinet bays.
    poly(ctx, "#ff7a98", [mid, y + 22, mid + 8, y + 29, mid, y + 36, mid - 8, y + 29]);
    rect(ctx, mid - 3, y + 27, 6, 4, "#86f0e4");
    rect(ctx, x + 6, floor - 28, face - 10, 22, "#261a38");
    for (let cx = x + 9; cx + 9 < x + face - 6; cx += 12) {
      if (Math.abs(cx + 4 - mid) < 11) continue;
      rect(ctx, cx, floor - 24, 8, 16, "#3b2c52");
      rect(ctx, cx + 1, floor - 22, 6, 6, (cx + chase) % 2 ? "#7be0d6" : "#ff85a2");
      rect(ctx, cx + 1, floor - 14, 6, 2, "#ffd98c");
    }
    rect(ctx, mid - 8, floor - 22, 16, 22, "#1c142b");
    rect(ctx, mid - 6, floor - 20, 12, 18, "#6a4878");
    rect(ctx, mid - 6, floor - 20, 12, 2, "#86f0e4");
  }

  function warehouse(ctx, x, y, w, h) {
    const floor = y + h;
    const face = w - 8;
    const mid = x + face / 2;

    // Curved/gabled harbor warehouse roof & hoist crane beam.
    poly(ctx, "#323d4f", [x, y + 16, x + 12, y + 4, x + face - 12, y + 4, x + w, y + 16]);
    poly(ctx, "#526578", [x + 3, y + 16, x + 14, y + 6, x + face - 14, y + 6, x + face - 1, y + 16]);
    rect(ctx, mid - 1, y + 10, 2, 10, "#9ab0b8");
    rect(ctx, mid - 12, y + 11, 24, 2, "#352c40");

    // Corrugated steel warehouse body.
    rect(ctx, x, y + 16, w, h - 16, "#30384a");
    rect(ctx, x + 2, y + 16, face, h - 16, "#586b7d");
    rect(ctx, x + 2, y + 16, face, 2, "#a5b8bd");
    for (let rib = x + 6; rib < x + face - 2; rib += 7) {
      rect(ctx, rib, y + 19, 1, h - 22, "#455568");
    }
    rect(ctx, mid - 18, y + 21, 36, 9, "#314254");
    sign(ctx, "PORT", mid, y + 23, 1, "#ffebc2");

    // Large harbor sliding freight door + stacked wooden crates.
    rect(ctx, mid - 17, floor - 28, 34, 28, "#293042");
    rect(ctx, mid - 15, floor - 26, 30, 26, "#7b5358");
    rect(ctx, mid - 15, floor - 26, 30, 2, "#c28c84");
    rect(ctx, mid - 1, floor - 26, 2, 26, "#452d3c");
    rect(ctx, x + 6, floor - 11, 11, 11, "#a67554");
    rect(ctx, x + 7, floor - 10, 9, 2, "#dba97d");
    rect(ctx, x + 9, floor - 19, 8, 8, "#8c614c");
    rect(ctx, x + face - 15, floor - 9, 9, 9, "#4d787a");
    rect(ctx, x + face - 14, floor - 8, 7, 2, "#8db3ad");
  }

  function lighthouse(ctx, x, y, w, h) {
    const floor = y + h;
    const mid = x + Math.round(w * .46);
    const lanternY = y + 16;

    // Lantern cupola roof and glowing glass lantern chamber.
    poly(ctx, "#35283d", [mid - 11, lanternY, mid, y, mid + 11, lanternY]);
    rect(ctx, mid - 1, y - 5, 2, 6, "#d9ae95");
    rect(ctx, mid - 9, lanternY, 18, 13, "#362b42");
    rect(ctx, mid - 7, lanternY + 2, 14, 9, "#fff0b0");
    rect(ctx, mid - 3, lanternY + 2, 6, 9, "#fff9dc");
    rect(ctx, mid - 13, lanternY + 13, 26, 3, "#4c3e54");
    rect(ctx, mid - 12, lanternY + 12, 24, 1, "#c7abaa");

    // Tapered classic red-and-cream striped lighthouse tower.
    const towerTop = lanternY + 16;
    const towerH = floor - towerTop;
    const stripes = 6;
    const stripeH = towerH / stripes;
    for (let i = 0; i < stripes; i++) {
      const sy = towerTop + i * stripeH;
      const topHalf = 9 + (i / stripes) * 9;
      const botHalf = 9 + ((i + 1) / stripes) * 9;
      const red = i % 2 === 0;
      poly(ctx, red ? "#b54957" : "#dfc5b3", [mid - topHalf, sy, mid + topHalf, sy,
        mid + botHalf, sy + stripeH + 1, mid - botHalf, sy + stripeH + 1]);
      poly(ctx, red ? "#7a3044" : "#9c8287", [mid + topHalf * .35, sy, mid + topHalf, sy,
        mid + botHalf, sy + stripeH + 1, mid + botHalf * .35, sy + stripeH + 1]);
    }
    // Small arched tower windows.
    for (const wy of [towerTop + 20, towerTop + 52]) {
      if (wy < floor - 30) {
        rect(ctx, mid - 3, wy, 5, 8, "#33263c");
        rect(ctx, mid - 2, wy + 1, 3, 6, "#ffd28a");
      }
    }

    // Stone keeper's cottage at the base.
    const cotX = mid + 6;
    const cotW = Math.max(18, x + w - cotX - 2);
    poly(ctx, "#4a3347", [cotX - 2, floor - 22, cotX + cotW / 2, floor - 31, cotX + cotW + 2, floor - 22]);
    rect(ctx, cotX, floor - 22, cotW, 22, "#cbb0a4");
    rect(ctx, cotX + 4, floor - 15, 6, 7, "#ffcf8a");
    rect(ctx, mid - 6, floor - 16, 10, 16, "#38293f");
    rect(ctx, mid - 4, floor - 14, 6, 12, "#734e5d");
  }

  function lighthouseBeam(ctx, b, x, ground, time) {
    const mid = x + Math.round(b.width * .46);
    const ly = ground - b.height + 22;
    const sweep = Math.sin(time * 1.35 + b.seed);
    const dir = sweep >= 0 ? 1 : -1;
    const reach = 38 + Math.abs(sweep) * 76;
    const spread = 12 + Math.abs(sweep) * 18;
    ctx.save();
    ctx.globalAlpha = .12 + Math.abs(sweep) * .12;
    poly(ctx, "#ffe7a3", [mid, ly - 3, mid + dir * reach, ly - spread, mid + dir * reach, ly + spread * .7, mid, ly + 3]);
    ctx.globalAlpha = .08 + Math.abs(sweep) * .08;
    poly(ctx, "#fff6cf", [mid, ly - 1, mid + dir * reach * .75, ly - spread * .5, mid + dir * reach * .75, ly + spread * .35, mid, ly + 1]);
    ctx.restore();
  }

  function bridgeRamp(width) {
    return Math.round(width * .28);
  }

  function bridgeColumns(width) {
    return [.19, .38, .62, .81].map((position) => Math.round(width * position));
  }

  function bridgeLift(offset, width, height, ramp = bridgeRamp(width)) {
    return height * Math.max(0, Math.min(1, offset / ramp, (width - offset) / ramp));
  }

  function overpass(ctx, x, y, w, h, building) {
    const floor = y + h;
    const ramp = bridgeRamp(w);
    const pavement = [x, floor, x + ramp, y, x + w - ramp, y, x + w, floor];
    const river = building?.river;
    for (const offset of bridgeColumns(w)) {
      const center = x + offset;
      const cap = floor - bridgeLift(offset, w, h, ramp) + 10;
      poly(ctx, "#5e4a63", [center - 10, cap, center + 10, cap, center + 6, floor, center - 6, floor]);
      poly(ctx, "#a0818b", [center - 9, cap + 1, center - 2, cap + 1, center - 2, floor, center - 6, floor]);
      if (!river || building.x + offset <= river.left || building.x + offset >= river.right) {
        rect(ctx, center - 9, floor - 4, 18, 4, "#665168");
      }
    }
    if (river) {
      const spanLeft = x + ramp - 8;
      const spanRight = x + w - ramp + 8;
      const trussTop = y - 16;
      stroke(ctx, "#4b3b54", [spanLeft, y - 2, spanLeft + 14, trussTop, spanRight - 14, trussTop, spanRight, y - 2], 2);
      stroke(ctx, "#997f8f", [spanLeft + 14, trussTop, spanRight - 14, trussTop], 1.2);
      const panels = 6;
      const step = (spanRight - spanLeft - 28) / panels;
      for (let i = 0; i <= panels; i++) {
        const px = spanLeft + 14 + i * step;
        rect(ctx, px - 1, trussTop, 2, 16, "#5b4963");
        if (i < panels) {
          stroke(ctx, "#6f5973", [px, i % 2 ? y - 2 : trussTop + 1, px + step, i % 2 ? trussTop + 1 : y - 2], 1.2);
        }
      }
    }
    poly(ctx, "#47374c", [...pavement, x + w, floor + 4, x + w - ramp, y + 15,
      x + ramp, y + 15, x, floor + 4]);
    poly(ctx, "#645264", [...pavement, x + w, floor + 2, x + w - ramp, y + 11,
      x + ramp, y + 11, x, floor + 2]);
    stroke(ctx, "#b19a9d", pavement, 2);
    stroke(ctx, "#8c717e", [x + 2, floor - 4, x + ramp, y - 7, x + w - ramp, y - 7, x + w - 2, floor - 4]);
    for (let offset = 6; offset < w - 4; offset += 15) {
      const surface = floor - bridgeLift(offset, w, h, ramp);
      const following = floor - bridgeLift(offset + 6, w, h, ramp);
      rect(ctx, x + offset, surface - 7, 2, 8, "#a08289");
      stroke(ctx, "#d4aa92", [x + offset, surface + 5, x + offset + 6, following + 5]);
    }
  }

  function riverBack(ctx, river, camera, ground, height, time) {
    const left = Math.round(river.left - camera);
    const right = Math.round(river.right - camera);
    const span = right - left;
    const waterY = river.waterY;
    const waterH = height - waterY + 2;

    // Far dark river horizon and dusk sky reflection band.
    rect(ctx, left, ground - 3, span, height - ground + 3, "#141c2f");
    rect(ctx, left, ground - 2, span, waterY - ground + 3, "#21253c");
    rect(ctx, left, waterY - 1, span, 2, "#4d6782");
    rect(ctx, left, waterY + 1, span, 5, "#283c59");
    rect(ctx, left, waterY + 6, span, waterH - 6, "#18243a");

    // Shimmering dusk reflections on the water surface.
    for (let i = 0; i < 14; i++) {
      const seed = river.left * .03 + i * 7.3;
      const drift = Math.sin(time * (1.8 + (i % 3) * .5) + seed) * 5;
      const rx = left + 8 + hash(seed) * Math.max(12, span - 26) + drift;
      const ry = waterY + 1 + (i % 4) * 3;
      const rw = 7 + Math.round(hash(seed + 4) * 14);
      rect(ctx, rx, ry, rw, 1, i % 3 === 0 ? "#e8927588" : i % 3 === 1 ? "#b65d6c75" : "#7da4b878");
    }

    // Bridge piers extending into the water (or broken pier stubs when destroyed).
    const bridge = river.bridge;
    if (bridge) {
      const sink = bridge.destroyed ? 1 : Math.min(1, bridge.collapse / .86);
      for (const offset of bridgeColumns(bridge.width)) {
        const wx = bridge.x + offset;
        if (wx <= river.left + 8 || wx >= river.right - 8) continue;
        const cx = Math.round(wx - camera);
        if (bridge.destroyed) {
          poly(ctx, "#3f3246", [cx - 7, waterY + 7, cx - 6, waterY - 5, cx - 2, waterY - 8,
            cx + 2, waterY - 4, cx + 6, waterY - 6, cx + 7, waterY + 7]);
          rect(ctx, cx - 5, waterY - 5, 3, 9, "#7d6473");
          rect(ctx, cx - 9, waterY + 2, 18, 2, "#89b3c4aa");
        } else {
          const top = ground - 3 + Math.round(sink * 9);
          rect(ctx, cx - 6, top, 12, waterY + 8 - top, "#4d3c52");
          rect(ctx, cx - 5, top, 4, waterY + 7 - top, "#8b707e");
          rect(ctx, cx - 6, waterY - 1, 12, 4, "#293349");
          rect(ctx, cx - 8, waterY + 1, 16, 1, "#9cc2cf99");
        }
      }
    }

    // Concrete left and right seawall embankments.
    for (const [bankX, dir] of [[left, -1], [right, 1]]) {
      const wallX = dir < 0 ? bankX - 7 : bankX - 1;
      rect(ctx, wallX, ground - 3, 8, height - ground + 3, "#2b2236");
      rect(ctx, dir < 0 ? bankX - 5 : bankX, ground - 2, 5, waterY - ground + 5, "#675469");
      rect(ctx, dir < 0 ? bankX - 2 : bankX, ground - 2, 2, waterY - ground + 5, "#9c8390");
      rect(ctx, wallX, ground - 3, 8, 2, "#b59a9c");
      rect(ctx, wallX + 1, waterY - 1, 6, 3, "#28364a");
      rect(ctx, dir < 0 ? bankX : bankX - 4, waterY + 1, 4, 1, "#a4c8d488");
    }
  }

  function riverFront(ctx, river, camera, ground, height, time, player, boats) {
    const left = Math.round(river.left - camera);
    const right = Math.round(river.right - camera);
    const span = right - left;
    const waterY = river.waterY;

    ctx.save();
    ctx.beginPath();
    ctx.rect(left, waterY - 3, span, height - waterY + 4);
    ctx.clip();

    // Translucent foreground water body submerging lower boat hulls and wading mech legs.
    ctx.globalAlpha = .46;
    rect(ctx, left, waterY + 1, span, height - waterY, "#192942");
    ctx.globalAlpha = .34;
    rect(ctx, left, waterY + 1, span, 4, "#4b6f8a");
    ctx.globalAlpha = 1;

    // Animated horizontal ripples across foreground water.
    for (let row = 0; row < 4; row++) {
      const ry = waterY + 2 + row * 5;
      const offset = ((time * (14 + row * 5) * (row % 2 ? -1 : 1)) % 34 + 34) % 34;
      for (let rx = left - 34 + offset; rx < right; rx += 34) {
        rect(ctx, rx, ry, 10 - row, 1, row === 0 ? "#a9cdd688" : row === 1 ? "#e6967a55" : "#4b6d8866");
      }
    }

    // Waterline wakes and foam collars around floating boats.
    for (const boat of boats) {
      const bx = Math.round(boat.x - camera);
      const hw = boat.halfWidth;
      const wake = Math.round(Math.sin(time * 9 + boat.seed) * 2);
      rect(ctx, bx - hw - 2, waterY + 2, hw * 2 + 4, 2, "#b7d9e0aa");
      rect(ctx, bx - hw + 3, waterY + 4, hw * 2 - 6, 1, "#6b96ad88");
      const stern = bx - boat.dir * (hw + 4);
      rect(ctx, stern - (boat.dir > 0 ? 12 : 0), waterY + 2 + (wake > 0 ? 1 : 0), 12, 1, "#ffe5c4aa");
    }

    // Foam collar and ripples around the player's mech when wading in this river.
    if (player && player.x > river.left - 24 && player.x < river.right + 24 && ground + player.y > waterY - 1) {
      const px = Math.round(player.x - camera);
      const wade = Math.min(1, Math.abs(player.vx) / 70);
      const pulse = Math.round(Math.sin(time * 11) * (1 + wade * 3));
      const spread = 24 + Math.round(wade * 8);
      rect(ctx, px - spread, waterY + 1, spread * 2, 2, "#cde6ebcc");
      rect(ctx, px - spread + 5, waterY + 3, spread * 2 - 10, 1, "#ffe4c0aa");
      rect(ctx, px - spread - 6 - pulse, waterY + 2, 6, 1, "#a4cad688");
      rect(ctx, px + spread + pulse, waterY + 2, 6, 1, "#a4cad688");
    }

    ctx.restore();
  }

  function roofFixtureOffset(building) {
    return building.style === "factory" ? building.width - 28 :
      9 + Math.round(hash(building.seed) * (building.width - 40));
  }

  function roofPosts(building) {
    const { x, width, style } = building;
    if (!palettes[style] && style !== "garage" && style !== "hotel" && style !== "apartments" && style !== "glassOffice" && style !== "mall" && style !== "taiwanRow" && style !== "construction") return [];
    const fixture = roofFixtureOffset(building);
    const fixtureWidth = style === "tower" ? 28 : style === "factory" ? 10 : 19;
    const positions = [];
    for (let offset = 9; offset <= width - 12; offset += 15) {
      if (style === "garage" || style === "hotel" || style === "apartments" || style === "glassOffice" || style !== "mall" || style === "taiwanRow" || style === "construction" ||
          offset < fixture - 7 || offset > fixture + fixtureWidth + 6) positions.push(x + offset);
    }
    return positions;
  }

  function standardBuilding(ctx, b, x, y, ground, time) {
    const [outline, shade, brick, face, trim, lit] = palettes[b.style];
    const kind = b.style;
    const w = b.width;
    const side = kind === "tower" ? 13 : 10;
    const h = ground - y;
    const damage = 1 - b.hp / b.maxHp;

    rect(ctx, x, y, w, h, outline);
    rect(ctx, x + 2, y + 3, w - side - 3, h - 3, brick);
    rect(ctx, x + 4, y + 6, w - side - 9, h - 6, face);
    poly(ctx, shade, [x + w - side, y + 2, x + w, y + 7, x + w, ground, x + w - side, ground]);
    rect(ctx, x + w - side, y + 5, 1, h - 5, trim);
    rect(ctx, x + 3, y + 6, 2, h - 6, trim);

    if (kind === "factory") {
      const stack = x + roofFixtureOffset(b);
      rect(ctx, stack, y - 22, 8, 22, outline);
      rect(ctx, stack + 1, y - 21, 3, 21, trim);
      rect(ctx, stack - 2, y - 23, 12, 3, shade);
    } else {
      const roof = x + roofFixtureOffset(b);
      const penthouse = kind === "tower" ? 28 : 19;
      rect(ctx, roof, y - 9, penthouse, 10, shade);
      rect(ctx, roof, y - 9, penthouse - 4, 2, trim);
      rect(ctx, roof + 2, y - 7, penthouse - 7, 7, brick);
      if (kind !== "apartments" || b.seed % 2 === 0) {
        rect(ctx, roof + 7, y - 24, 1, 15, outline);
        rect(ctx, roof + 3, y - 20, 8, 1, trim);
        rect(ctx, roof + 6, y - 25, 3, 2, Math.sin(time * 4 + b.seed) > 0 ? "#ff8c80" : "#703d57");
      }
    }

    rect(ctx, x - 2, y, w - 2, 3, outline);
    rect(ctx, x - 2, y, w - side + 2, 1, trim);
    rect(ctx, x + 4, y + 4, w - side - 6, 2, brick);

    const stride = kind === "apartments" ? 15 : 12;
    const windowWidth = kind === "apartments" ? 8 : 7;
    const floorHeight = kind === "factory" ? 15 : 13;
    let row = 0;
    for (let floor = y + 11; floor + 7 <= ground - 13; floor += floorHeight) {
      const beam = kind === "apartments" ? trim : brick;
      rect(ctx, x + 5, floor + 9, w - side - 6, 1, beam);
      rect(ctx, x + w - side + 4, floor + 1, 4, 6, "#231d31");
      let col = 0;
      for (let wx = x + 8; wx + windowWidth < x + w - side - 1; wx += stride) {
        const choice = hash(b.seed + row * 44 + col * 5);
        const broken = damage > .22 && hash(b.seed + row * 7 + col * 16) < damage * .82;
        rect(ctx, wx - 1, floor - 1, windowWidth + 2, 8, brick);
        rect(ctx, wx, floor, windowWidth, 6, broken ? "#1b1523" : shade);
        if (!broken && choice > .41) {
          rect(ctx, wx + 1, floor, windowWidth - 2, 5, choice > .67 ? lit : "#b28177");
          rect(ctx, wx + 1, floor + 3, windowWidth - 2, 2, choice > .67 ? "#bf7666" : "#74566a");
          if (kind === "apartments") rect(ctx, wx + 4, floor, 1, 5, brick);
        } else if (broken) {
          rect(ctx, wx + windowWidth - 2, floor, 2, 1, "#946370");
        } else {
          rect(ctx, wx + 1, floor, 3, 1, "#896d8a");
        }
        if (kind === "apartments") rect(ctx, wx - 2, floor + 7, windowWidth + 4, 1, shade);
        col++;
      }
      row++;
    }

    if (h > 20) {
      rect(ctx, x + 2, ground - 13, w - side - 1, 13, brick);
      rect(ctx, x + 2, ground - 13, w - side - 1, 2, trim);
      rect(ctx, x + 8, ground - 9, 14, 9, outline);
      rect(ctx, x + 10, ground - 8, 4, 5, "#b88176");
      rect(ctx, x + 16, ground - 8, 4, 5, "#a17273");
      rect(ctx, x + w - side - 18, ground - 9, 12, 9, shade);
      rect(ctx, x + w - side - 16, ground - 7, 8, 2, "#876377");
    }
  }

  function drawBuildingVisual(ctx, b, x, topY, time, collapseProgress = 0) {
    const w = b.width;
    const h = b.height;
    const storefront = storefronts[b.style];
    if (storefront) storefront(ctx, x, topY, w, h, b, time);
    else standardBuilding(ctx, b, x, topY, topY + h, time);

    const damage = Math.max(1 - b.hp / b.maxHp, collapseProgress > 0 ? 1 : 0);
    if (damage > .25 && h > 24) {
      const crack = x + w * .53;
      const cy = topY + h * .38;
      stroke(ctx, "#292031", [crack - 13, cy - 7, crack - 4, cy + 2, crack - 7, cy + 9,
        crack + 6, cy + 14, crack + 1, cy + 23, crack + 12, cy + 30], 2);
      if (damage > .58) {
        poly(ctx, "#211727", [crack - 21, cy + 11, crack - 8, cy + 9, crack + 4, cy + 24,
          crack + 16, cy + 34, crack - 4, cy + 38, crack - 23, cy + 27]);
        rect(ctx, crack - 17, cy + 25, 4, 2, "#c56259");
      }
      if (collapseProgress > 0) {
        // Violent spreading structural fracture network during collapse!
        const splitY = topY + h * (1 - (b.hitRatio || .48));
        stroke(ctx, "#1e1426", [x + 3, splitY - 5, x + w * .34, splitY + 3,
          x + w * .66, splitY - 4, x + w - 3, splitY + 4], 2.4);
        stroke(ctx, "#291c33", [x + w * .24, topY + h * .18, x + w * .32, splitY,
          x + w * .22, topY + h * .82], 1.8);
        if (collapseProgress < .45) {
          rect(ctx, x + w * .34 - 2, splitY, 5, 2, "#ffae66");
          rect(ctx, x + w * .66 - 2, splitY - 4, 4, 2, "#ffe29e");
        }
      }
    }
    if (b.burn > 0 && b.flames && b.flames.length) {
      const floorY = topY + h;
      const intensity = Math.min(1, b.burn);
      for (const f of b.flames) {
        const fx = x + f.rx;
        const fy = floorY - f.ry;
        const size = f.size * (.42 + intensity * 1.02);
        // Charred black soot streak rising above each burning hotspot.
        ctx.globalAlpha = .2 + intensity * .42;
        rect(ctx, fx - size * .48, Math.max(topY + 2, fy - size * 2.0), size * .96, Math.min(fy - topY, size * 2.0), "#1b1121");
        ctx.globalAlpha = 1;
        fire(ctx, fx, fy, size, time, f.seed);
      }
    }
  }

  function building(ctx, b, x, ground, time) {
    if (b.destroyed) return;

    const w = b.width;
    const h = b.height;
    const baseTop = ground - h;

    // Fast clean path for intact / damaged buildings.
    if (!b.collapse) {
      ctx.save();
      ctx.beginPath();
      if (b.style === "towerCrane") ctx.rect(x - 165, baseTop - 36, w + 330, h + 38);
      else if (b.style === "taiwanTemple" || b.style === "nightMarket") ctx.rect(x - 12, baseTop - 28, w + 24, h + 28);
      else ctx.rect(x - 3, baseTop - 28, w + 7, h + 28);
      ctx.clip();
      drawBuildingVisual(ctx, b, x, baseTop, time, 0);
      ctx.restore();
      if (b.style === "lighthouse" && b.hp > 0) lighthouseBeam(ctx, b, x, ground, time);
      return;
    }

    const dur = b.collapseDuration || .96;
    const p = Math.min(1, b.collapse / dur);
    const mode = b.collapseMode || "pancake";
    const dir = b.fallDir || 1;
    const shudderEnd = mode === "craneTopple" ? .18 : mode === "topple" ? .22 : mode === "pancake" ? .20 : .15;
    const fall = Math.max(0, (p - shudderEnd) / (1 - shudderEnd));
    const ease = fall * fall;
    const amp = p < shudderEnd ? 2.6 : 1.5 * (1 - fall * .5);
    const jitter = Math.round(Math.sin(time * 96 + b.seed) * amp);

    ctx.save();
    // Global horizon clip so tilted/crushing tiers never bleed below the street curb.
    ctx.beginPath();
    if (mode === "craneTopple") ctx.rect(x - 240, baseTop - 80, w + 480, h + 82);
    else ctx.rect(x - 110, baseTop - 64, w + 220, h + 66);
    ctx.clip();

    if (mode === "craneTopple") {
      // Giant yellow tower crane pivots from base and crashes down onto the adjacent building!
      const pivotX = x + w / 2;
      ctx.save();
      ctx.translate(pivotX + jitter, ground + Math.round(h * .12 * ease));
      ctx.rotate(dir * ease * 1.48);
      drawBuildingVisual(ctx, b, -w / 2, -h, time, p);
      ctx.restore();
    } else if (mode === "bridge") {
      const sinkY = Math.round(h * ease);
      ctx.save();
      ctx.beginPath();
      ctx.rect(x - 4, baseTop + sinkY - 28, w + 8, ground - (baseTop + sinkY) + 30);
      ctx.clip();
      drawBuildingVisual(ctx, b, x + jitter, baseTop + sinkY, time, p);
      ctx.restore();
    } else if (mode === "topple") {
      // Tall slender structures: shudder, tilt hard in fallDir, and snap at hitRatio!
      const splitOffset = Math.round(h * (1 - (b.hitRatio || .48)));
      const pivotX = x + (dir > 0 ? w * .72 : w * .28);

      // Lower section tilting from base.
      ctx.save();
      ctx.translate(pivotX + jitter, ground + Math.round(h * .44 * ease));
      ctx.rotate(dir * ease * .44);
      ctx.beginPath();
      ctx.rect(x - pivotX - 6, baseTop + splitOffset - ground, w + 12, h - splitOffset + 4);
      ctx.clip();
      drawBuildingVisual(ctx, b, x - pivotX, baseTop - ground, time, p);
      ctx.restore();

      // Upper section breaking free & toppling further over!
      const breakLag = Math.max(0, (fall - .06) / .94);
      const upperEase = breakLag * breakLag;
      const seamY = baseTop + splitOffset;
      const uPivotX = x + w * .5 + dir * upperEase * 18;
      const uDropY = Math.round(h * .88 * upperEase);
      ctx.save();
      ctx.translate(uPivotX + jitter, seamY + uDropY);
      ctx.rotate(dir * (ease * .38 + upperEase * .56));
      ctx.beginPath();
      ctx.rect(-w * .5 - 6, -splitOffset - 30, w + 12, splitOffset + 32);
      ctx.clip();
      drawBuildingVisual(ctx, b, -w * .5, -splitOffset, time, p);
      ctx.restore();
    } else if (mode === "pancake") {
      // Multi-story buildings: slice into 3 horizontal tiers that shear sideways & telescope down!
      const tiers = [
        { top: Math.round(h * .66), bottom: h + 2, lag: 0, shear: 2, tilt: .05 },
        { top: Math.round(h * .33), bottom: Math.round(h * .68), lag: .09, shear: 7, tilt: .09 },
        { top: -28, bottom: Math.round(h * .35), lag: .17, shear: -4, tilt: .13 }
      ];
      for (const tier of tiers) {
        const tf = Math.max(0, (fall - tier.lag) / (1 - tier.lag));
        const te = tf * tf;
        const drop = Math.round(h * (1.02 - tier.lag * .1) * te);
        const shiftX = Math.round(dir * tier.shear * tf) + jitter;
        const cx = x + w / 2 + shiftX;
        const cy = baseTop + (tier.top + tier.bottom) / 2 + drop;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(dir * te * tier.tilt);
        ctx.beginPath();
        ctx.rect(-w / 2 - 5, tier.top - (tier.top + tier.bottom) / 2, w + 10, tier.bottom - tier.top + 1);
        ctx.clip();
        drawBuildingVisual(ctx, b, -w / 2, -(tier.top + tier.bottom) / 2, time, p);
        ctx.restore();
      }
    } else {
      // Compact/light buildings (taiwanRow, townhouse, greenhouse, gazebo, diner): 2-tier jolt & burst collapse!
      const split = Math.round(h * .48);
      const tiers = [
        { top: split, bottom: h + 2, lag: 0, shear: 2, tilt: .12 },
        { top: -28, bottom: split + 2, lag: .08, shear: 9, tilt: .28 }
      ];
      for (const tier of tiers) {
        const tf = Math.max(0, (fall - tier.lag) / (1 - tier.lag));
        const te = tf * tf;
        const drop = Math.round(h * 1.02 * te);
        const shiftX = Math.round(dir * tier.shear * tf) + jitter;
        const cx = x + w / 2 + shiftX;
        const cy = baseTop + (tier.top + tier.bottom) / 2 + drop;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(dir * te * tier.tilt);
        ctx.beginPath();
        ctx.rect(-w / 2 - 6, tier.top - (tier.top + tier.bottom) / 2, w + 12, tier.bottom - tier.top + 1);
        ctx.clip();
        drawBuildingVisual(ctx, b, -w / 2, -(tier.top + tier.bottom) / 2, time, p);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function entrance(building) {
    const { x, width, style } = building;
    if (style === "mart") return x + width / 2 + 4;
    if (style === "gasStation") return x + width - 11;
    if (style === "garage") return x + width - 32;
    if (style === "petrochem") return x + width - 17;
    if (style === "manufacturing") return x + 22;
    if (style === "oilTank") return x + width - 14;
    if (style === "lighthouse") return x + Math.round(width * .46);
    if (storefronts[style]) return x + width / 2 - 4;
    return x + 15;
  }

  function pedestrian(ctx, person, x) {
    const [coat, light, shade] = uniforms[person.uniform] || coats[Math.floor(person.seed * coats.length)];
    const skin = skinColors[Math.floor(hash(person.seed + 7) * skinColors.length)];
    const resting = person.downed;
    const running = !resting && person.panic > 0;
    const stride = running ? 4 : 2;
    const swing = resting ? 1 : Math.round(Math.sin(person.step) * stride);
    const bob = running && Math.cos(person.step * 2) > .05 ? 1 : 0;
    const alpha = person.emerging > 0 ? .4 + (1 - person.emerging / .16) * .6 : 1;
    ctx.globalAlpha = alpha * (person.airborne ? .36 : .72);
    rect(ctx, x - (resting ? 10 : 5), person.floor, resting ? 20 : 10, 2, "#211729");
    ctx.globalAlpha = alpha;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(person.y - bob));
    if (person.airborne || resting) {
      ctx.translate(0, resting ? -3 : -7);
      ctx.rotate(resting ? person.dir * -1.54 : person.angle);
      ctx.translate(0, 7);
    }
    ctx.scale(person.dir, 1);
    if (running && !person.airborne && !resting) ctx.transform(1, 0, -.14, 1, 0, 0);

    const back = person.airborne ? 3 : swing;
    const front = person.airborne ? -4 : -swing;
    poly(ctx, "#262032", [-3, -6, 0, -6, back + 1, -1, back - 2, 0]);
    poly(ctx, "#43374b", [0, -6, 3, -6, front + 3, -1, front, 0]);
    rect(ctx, back - 2, -1, 3, 1, "#1b1827");
    rect(ctx, front, -1, 4, 1, "#251c30");
    poly(ctx, shade, [-4, -11, -2, -12, 3, -12, 4, -9, 3, -5, -4, -5]);
    rect(ctx, -3, -11, 5, 5, coat);
    rect(ctx, 1, -11, 1, 3, light);
    const hand = person.airborne ? 5 : running ? 4 + swing * .5 : 2 + swing;
    stroke(ctx, shade, [2, -10, 3, -8, hand, -8], 2);
    rect(ctx, hand, -9, 2, 2, skin);
    rect(ctx, -2, -16, 5, 5, skin);
    rect(ctx, -2, -17, 5, 2, person.uniform || person.seed < .28 ? shade : "#342538");
    rect(ctx, -3, -15, 2, 3, "#4b3345");
    rect(ctx, 2, -14, 1, 1, "#4e3748");
    ctx.restore();
    ctx.globalAlpha = 1;

    if (!resting && !person.airborne && person.alert > 0) {
      rect(ctx, x, person.y - 25 - bob, 2, 4, "#ffd17d");
      rect(ctx, x, person.y - 19 - bob, 2, 1, "#ffe6ae");
    }
  }

  function fire(ctx, x, y, strength, time, seed) {
    const radius = Math.max(14, strength * 1.55);
    const glow = ctx.createRadialGradient(x, y - 2, 0, x, y - 2, radius);
    glow.addColorStop(0, "#ff8e4160");
    glow.addColorStop(1, "#ff6c3800");
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius, y - radius - 2, radius * 2, radius * 2);
    for (let i = 0; i < 4; i++) {
      const flicker = Math.floor(time * (11 + i) + seed * 9);
      const size = strength * (.42 + hash(flicker + i * 29 + seed) * .62);
      const px = x + (i - 1.5) * strength * .31;
      const bend = (hash(flicker + i * 7) - .4) * size * .7;
      poly(ctx, i % 2 ? "#fd873e" : "#df4e37", [px - size * .3, y, px - size * .23, y - size * .55,
        px + bend, y - size, px + bend + size * .16, y - size * .65, px + size * .31, y]);
      poly(ctx, i % 2 ? "#ffe594" : "#ffc65e", [px - size * .13, y, px, y - size * .61,
        px + size * .16, y - size * .29, px + size * .21, y]);
    }
  }

  function ambient(ctx, width, height, camera, time) {
    for (let i = 0; i < 35; i++) {
      const travel = time * (5 + hash(i + 49) * 7);
      const x = ((i * 78 - camera * .28 + travel * .85) % width + width) % width;
      const y = ((height + hash(i + 24) * height - travel) % height + height) % height;
      const opacity = .2 + hash(i + Math.floor(time * 2)) * .6;
      ctx.globalAlpha = opacity;
      rect(ctx, x, y, i % 6 ? 1 : 2, 1, i % 3 ? "#ff956d" : "#ffd2a1");
    }
    ctx.globalAlpha = 1;
  }

  function leg(ctx, x, offset, lift, dark) {
    ctx.save();
    ctx.translate(x, -lift);
    const rim = dark ? "#171524" : "#17131e";
    const steel = dark ? "#403444" : "#5e5260";
    const edge = dark ? "#69515f" : "#a28a90";
    poly(ctx, rim, [-12, -35, 10, -35, 14 + offset, -23, 9 + offset, -13, 18 + offset, -8,
      18 + offset, 0, -13 + offset, 0, -16 + offset, -6, -12 + offset, -16, -16, -25]);
    poly(ctx, steel, [-10, -32, 8, -32, 10 + offset, -23, 5 + offset, -16, -9 + offset, -16, -12, -25]);
    poly(ctx, edge, [-10, -32, 4, -32, 2 + offset, -28, -10, -27]);
    poly(ctx, dark ? "#362c3e" : "#493c4a", [-8 + offset, -15, 8 + offset, -15, 11 + offset, -9,
      16 + offset, -7, 16 + offset, -3, -12 + offset, -3]);
    rect(ctx, -8 + offset, -15, 14, 2, edge);
    rect(ctx, 3 + offset, -8, 11, 2, dark ? "#6a4c5b" : "#b96a61");
    rect(ctx, -8 + offset, -12, 7, 2, "#2a2332");
    rect(ctx, -10 + offset, -3, 22, 1, "#302733");
    ctx.restore();
  }

  function mech(ctx, player, x, y, ground, clock, firing) {
    const walk = Math.min(1, Math.abs(player.vx) / 75);
    const phase = player.step;
    const bob = (Math.cos(phase * 2) + 1) * walk * 1.2;
    const back = Math.sin(phase) * walk * 10;
    const elevation = ground - y;
    const air = elevation > .4;
    const facing = player.facing;
    const grade = Math.tan(player.roadTilt || 0) * facing;
    const recoil = Math.max(0, player.recoil) * 16;
    const chestGlow = .72 + Math.sin(clock * 5) * .12;

    ctx.globalAlpha = .48 - Math.min(.29, Math.max(0, elevation) / 180);
    poly(ctx, "#100e1d", [x - 46, ground + 4, x - 29, ground, x + 30, ground, x + 46, ground + 4,
      x + 34, ground + 7, x - 33, ground + 7]);
    ctx.globalAlpha = 1;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(facing, 1);

    leg(ctx, -17, air ? -7 : back, air ? 2 : Math.max(0, -Math.cos(phase)) * walk * 5 + grade * 17, true);
    leg(ctx, 10, air ? 5 : -back, air ? 7 : Math.max(0, Math.cos(phase)) * walk * 5 - grade * 10, false);
    ctx.translate(0, -Math.round(bob));

    // Rear reactor pack and shoulder vents.
    poly(ctx, "#17131f", [-34, -73, -19, -73, -11, -64, -12, -39, -39, -38, -43, -46, -43, -64]);
    poly(ctx, "#4d3c4d", [-35, -70, -22, -70, -16, -65, -19, -43, -37, -42, -40, -48, -40, -63]);
    rect(ctx, -36, -70, 15, 2, "#ad7781");
    rect(ctx, -41, -59, 8, 12, "#2c2334");
    for (let i = 0; i < 3; i++) rect(ctx, -40, -58 + i * 4, 7, 1, "#9e5a65");
    rect(ctx, -35, -44, 9, 3, "#c74953");

    // Helmet silhouette, antenna and hot visor.
    poly(ctx, "#201724", [-8, -75, -4, -80, 13, -80, 23, -74, 27, -65, 18, -57, -8, -61]);
    poly(ctx, "#625461", [-6, -73, -2, -77, 12, -77, 21, -72, 23, -67, 18, -63, -5, -63]);
    poly(ctx, "#a18589", [-3, -77, 11, -77, 19, -73, 0, -73, -6, -70]);
    rect(ctx, -10, -88, 2, 18, "#332537");
    rect(ctx, -10, -89, 2, 3, "#ff936e");
    rect(ctx, -7, -82, 1, 10, "#956472");
    poly(ctx, "#291824", [2, -71, 21, -71, 24, -67, 4, -66]);
    rect(ctx, 6, -70, 15, 2, "#ff4e58");
    rect(ctx, 15, -70, 7, 1, "#ffe1a2");
    rect(ctx, -4, -69, 5, 5, "#403241");
    rect(ctx, -3, -68, 3, 2, "#c27075");

    // Beveled chest plating, reactor core and chassis.
    poly(ctx, "#17131d", [-27, -64, -13, -67, 8, -65, 24, -58, 24, -43, 15, -32, 11, -28,
      -15, -28, -23, -36, -31, -48]);
    poly(ctx, "#55414e", [-25, -62, -11, -64, 8, -62, 20, -56, 21, -44, 11, -33, -14, -32, -24, -44]);
    poly(ctx, "#93808a", [-24, -60, -11, -62, 8, -60, 15, -56, -13, -56, -22, -52]);
    poly(ctx, "#2f2734", [-18, -53, -1, -57, 15, -53, 16, -44, 8, -39, -11, -39, -18, -46]);
    poly(ctx, "#8f3d50", [-14, -50, -6, -54, 7, -53, 13, -49, 9, -43, -8, -42]);
    ctx.globalAlpha = chestGlow;
    poly(ctx, "#ff675c", [-10, -50, -5, -52, 7, -51, 10, -49, 6, -45, -6, -45]);
    rect(ctx, -5, -50, 10, 2, "#ffd5a0");
    ctx.globalAlpha = 1;
    rect(ctx, -21, -45, 5, 2, "#e5776d");
    rect(ctx, -16, -35, 24, 4, "#2b2331");
    rect(ctx, -14, -34, 11, 1, "#bf8b87");
    rect(ctx, -13, -30, 22, 2, "#786776");
    rect(ctx, -10, -32, 3, 4, "#a24e5e");
    rect(ctx, 4, -32, 3, 4, "#a24e5e");

    // Front shoulder, forearm and muzzle.
    ctx.save();
    ctx.translate(-Math.round(recoil), firing ? -1 : 0);
    poly(ctx, "#1d1722", [12, -59, 27, -61, 37, -55, 36, -49, 48, -47, 49, -38, 41, -34,
      20, -35, 12, -44]);
    poly(ctx, "#826a72", [15, -57, 27, -58, 33, -54, 31, -48, 17, -48, 14, -51]);
    rect(ctx, 17, -57, 11, 2, "#bb9695");
    rect(ctx, 17, -51, 9, 2, "#c05061");
    poly(ctx, "#534352", [19, -47, 34, -48, 45, -45, 45, -39, 39, -36, 21, -38]);
    rect(ctx, 24, -46, 16, 2, "#a78184");
    rect(ctx, 26, -41, 12, 2, "#372b3a");
    rect(ctx, 42, -45, 5, 6, "#c27471");
    rect(ctx, 46, -45, 4, 5, "#342435");
    rect(ctx, 49, -44, 2, 3, firing ? "#ffd182" : "#ea6464");
    if (firing) {
      const glow = ctx.createRadialGradient(54, -43, 1, 56, -43, 18);
      glow.addColorStop(0, "#fff2b3cc");
      glow.addColorStop(.45, "#ff8b4288");
      glow.addColorStop(1, "#ff5c2e00");
      ctx.fillStyle = glow;
      ctx.fillRect(38, -61, 36, 36);
    }
    ctx.restore();

    if (player.hit > 0) {
      ctx.globalAlpha = player.hit * 2;
      stroke(ctx, "#fdc0b2", [-40, -48, -40, -62, -34, -69, -17, -69, -9, -80, 12, -80, 26, -70], 1);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function roadWheel(ctx, x, large = false) {
    const radius = large ? 5 : 4;
    poly(ctx, "#151321", [x - radius, -radius - 2, x - 2, -radius * 2, x + 2, -radius * 2,
      x + radius, -radius - 2, x + radius, -2, x + 2, 0, x - 2, 0, x - radius, -2]);
    rect(ctx, x - 2, -radius - 2, 4, 4, "#6d687d");
    rect(ctx, x - 1, -radius - 2, 2, 1, "#c8adba");
    rect(ctx, x, -radius - 1, 1, 2, "#353142");
  }

  function policeCruiser(ctx, flash) {
    // Long sedan wheelbase, low hood and a separate trunk.
    poly(ctx, "#181421", [-25, -5, -25, -10, -21, -12, -13, -12, -9, -17, -5, -19,
      6, -19, 10, -17, 15, -12, 22, -11, 25, -9, 25, -4, 18, -3, -22, -3]);
    poly(ctx, "#4a4059", [-24, -6, -24, -10, -20, -11, -12, -11, -8, -16, -5, -18,
      6, -18, 10, -16, 14, -11, 22, -10, 24, -8, 24, -5]);
    poly(ctx, "#ddd0d6", [-11, -11, -7, -16, -4, -17, 6, -17, 9, -15, 13, -11, 13, -6, -11, -6]);
    poly(ctx, "#373650", [-10, -11, -6, -16, 1, -16, 1, -12, -1, -11]);
    poly(ctx, "#3f405d", [2, -16, 7, -16, 11, -12, 10, -11, 2, -11]);
    poly(ctx, "#7f7895", [-8, -13, -6, -15, -3, -15, -6, -12]);
    poly(ctx, "#9485a0", [5, -16, 7, -16, 10, -12, 8, -12]);
    rect(ctx, -22, -11, 10, 1, "#a58c9b");
    rect(ctx, 14, -11, 8, 1, "#b7a3b2");
    rect(ctx, 1, -10, 1, 5, "#9c8599");
    rect(ctx, -8, -10, 3, 1, "#655870");
    rect(ctx, 3, -10, 3, 1, "#655870");
    rect(ctx, -11, -6, 24, 2, "#546a92");
    poly(ctx, "#344462", [7, -10, 12, -10, 12, -8, 10, -6, 7, -8]);
    rect(ctx, 9, -9, 1, 1, "#ffd690");
    rect(ctx, -24, -10, 4, 2, "#f17c89");
    rect(ctx, 20, -9, 4, 2, "#ffe4b6");
    rect(ctx, 23, -8, 1, 1, "#f8aa6d");
    rect(ctx, -24, -6, 7, 1, "#9b8196");
    rect(ctx, 18, -5, 8, 1, "#9b8196");
    rect(ctx, 24, -9, 2, 6, "#211c2d");
    rect(ctx, 25, -8, 1, 2, "#807489");
    roadWheel(ctx, -14, true);
    roadWheel(ctx, 14, true);

    rect(ctx, -7, -22, 14, 4, "#29263d");
    rect(ctx, -6, -21, 6, 2, flash ? "#ff6d88" : "#935270");
    rect(ctx, 0, -21, 6, 2, flash ? "#4f6095" : "#84c6ff");
    rect(ctx, flash ? -5 : 2, -21, 3, 1, flash ? "#ffd0cf" : "#d3edff");
    ctx.globalAlpha = .17;
    rect(ctx, flash ? -9 : 0, -24, 10, 6, flash ? "#ff6279" : "#7fb5ff");
    ctx.globalAlpha = 1;
  }

  const civilianBodies = {
    sedan: {
      outline: [-21, -5, -21, -10, -13, -11, -10, -15, -6, -17, 5, -17, 10, -15, 14, -11, 22, -9, 22, -5],
      cabin: [-12, -11, -8, -15, 5, -16, 9, -14, 13, -11],
      colors: ["#608c88", "#3c5d67", "#a3c4ae"],
      axle: 12,
      ends: [-20, 21]
    },
    hatchback: {
      outline: [-17, -5, -17, -11, -14, -16, -11, -18, 1, -18, 6, -16, 10, -11, 18, -9, 18, -5],
      cabin: [-14, -11, -11, -16, 1, -17, 5, -15, 9, -11],
      colors: ["#a16d78", "#693f56", "#dea197"],
      axle: 10,
      ends: [-16, 17]
    },
    wagon: {
      outline: [-24, -5, -24, -12, -20, -17, -15, -19, 4, -19, 10, -16, 14, -11, 24, -10, 24, -5],
      cabin: [-21, -11, -19, -15, -15, -17, 3, -17, 9, -15, 13, -11],
      colors: ["#b78b62", "#6e5356", "#e2b991"],
      axle: 14,
      ends: [-23, 23]
    }
  };

  function civilianCar(ctx, type) {
    const { outline, cabin, colors: [paint, shadow, highlight], axle, ends: [rear, nose] } = civilianBodies[type];
    poly(ctx, "#231b2d", [rear - 1, -5, rear - 1, -9, nose + 1, -9, nose + 1, -5, nose - 2, -3, rear + 2, -3]);
    poly(ctx, paint, outline);
    poly(ctx, "#3f4058", cabin);
    rect(ctx, rear + 2, -11, nose - rear - 5, 1, highlight);
    rect(ctx, -2, -16, 2, 10, paint);
    rect(ctx, -5, -9, 3, 1, shadow);
    rect(ctx, 3, -9, 3, 1, shadow);
    rect(ctx, rear, -7, nose - rear, 2, shadow);
    rect(ctx, rear, -10, 3, 2, "#f08480");
    rect(ctx, nose - 3, -9, 4, 2, "#ffe6ad");
    roadWheel(ctx, -axle);
    roadWheel(ctx, axle);
  }

  function ambulance(ctx, unit, flash) {
    poly(ctx, "#20192d", [-26, -4, -26, -23, 7, -23, 10, -19, 17, -18,
      22, -13, 27, -10, 27, -4, 17, -3, -24, -3]);
    poly(ctx, "#e4cccc", [-24, -6, -24, -21, 6, -21, 9, -17, 16, -16,
      21, -12, 25, -9, 25, -6]);
    rect(ctx, -23, -21, 29, 1, "#fff0d4");
    rect(ctx, -24, -9, 49, 3, "#559097");
    rect(ctx, -24, -6, 49, 2, "#a68b9d");
    poly(ctx, "#55506c", [9, -16, 15, -16, 20, -12, 9, -12]);
    rect(ctx, 12, -16, 4, 1, "#a6a3b4");
    rect(ctx, 11, -11, 3, 1, "#78677d");
    rect(ctx, -11, -19, 3, 10, "#386b76");
    rect(ctx, -15, -16, 11, 4, "#386b76");
    rect(ctx, -23, -19, 1, 9, "#a98595");
    rect(ctx, 21, -10, 4, 2, "#ffebae");
    rect(ctx, -25, -9, 3, 2, "#ee8890");
    rect(ctx, -11, -25, 16, 3, "#442d47");
    rect(ctx, -10, -25, 7, 2, flash ? "#ff687d" : "#8c4d65");
    rect(ctx, -2, -25, 6, 2, flash ? "#99768f" : "#ffe6ce");
    roadWheel(ctx, -15, true);
    roadWheel(ctx, 15, true);

    if (unit.pickup?.progress > 0 && !unit.launch) {
      const slide = Math.round(Math.sin(unit.pickup.progress * Math.PI) * 10);
      rect(ctx, -24, -20, 6, 12, "#49374e");
      poly(ctx, "#e2c6c6", [-24, -20, -29, -17, -29, -7, -24, -8]);
      rect(ctx, -27 - slide, -4, 13 + slide, 2, "#b3d1c6");
      rect(ctx, -26 - slide, -2, 1, 2, "#5b6579");
      rect(ctx, -18 - slide, -2, 1, 2, "#5b6579");
    }
  }

  function transportDoor(ctx, x, y, height) {
    rect(ctx, x, y, 8, height, "#211b2c");
    poly(ctx, "#6d5a6d", [x, y, x - 6, y + 3, x - 6, y + height + 2, x, y + height]);
    rect(ctx, x - 5, y + 5, 3, 5, "#392f47");
    rect(ctx, x - 3, y + height - 4, 2, 1, "#b69296");
  }

  function swatVan(ctx, unit, flash) {
    poly(ctx, "#1e192d", [-26, -4, -26, -24, 7, -24, 10, -20, 16, -19,
      21, -13, 26, -10, 26, -4, 22, -3, -24, -3]);
    poly(ctx, "#4f4d68", [-24, -6, -24, -22, 6, -22, 9, -18, 15, -17,
      20, -12, 24, -9, 24, -6]);
    rect(ctx, -23, -22, 30, 2, "#88778e");
    rect(ctx, -22, -18, 27, 10, "#36334d");
    rect(ctx, -23, -7, 47, 2, "#757094");
    poly(ctx, "#392f49", [9, -16, 15, -16, 19, -12, 9, -12]);
    rect(ctx, 10, -15, 6, 1, "#8c849f");
    rect(ctx, 20, -9, 4, 2, "#ffdc99");
    rect(ctx, -25, -8, 3, 2, "#f17682");
    ctx.save();
    ctx.translate(-8, -16);
    ctx.scale(unit.dir, 1);
    sign(ctx, "SWAT", 0, 0, 1, "#e1d8ee");
    ctx.restore();
    rect(ctx, -10, -27, 15, 3, "#282039");
    rect(ctx, -9, -26, 6, 2, flash ? "#ff7592" : "#a4506d");
    rect(ctx, -2, -26, 6, 2, flash ? "#6871a6" : "#a1c4ff");
    roadWheel(ctx, -15, true);
    roadWheel(ctx, 15, true);
    if ((unit.transport?.phase === "unload" || unit.transport?.phase === "parked") && !unit.launch) {
      transportDoor(ctx, -24, -20, 14);
    }
  }

  function troopTruck(ctx, unit) {
    poly(ctx, "#211e30", [-32, -4, -32, -25, 7, -25, 9, -21, 20, -21,
      23, -15, 32, -14, 32, -5, 24, -3, -31, -3]);
    rect(ctx, -30, -23, 35, 15, "#606353");
    rect(ctx, -29, -23, 34, 2, "#9b9271");
    rect(ctx, -30, -9, 56, 4, "#4d454d");
    for (let bow = -26; bow < 5; bow += 9) {
      rect(ctx, bow, -20, 2, 11, "#48494b");
      rect(ctx, bow + 2, -20, 1, 10, "#7e7a64");
    }
    poly(ctx, "#81785e", [6, -8, 7, -19, 19, -19, 23, -14, 30, -13, 30, -7]);
    poly(ctx, "#454455", [10, -18, 18, -18, 21, -14, 10, -14]);
    rect(ctx, 11, -17, 4, 1, "#a1a0a0");
    rect(ctx, 28, -12, 4, 2, "#ffe3a5");
    rect(ctx, -31, -11, 3, 2, "#dc7d78");
    rect(ctx, 24, -6, 9, 2, "#897987");
    rect(ctx, -23, -8, 10, 1, "#af9d75");
    for (const axle of [-23, -10, 20]) roadWheel(ctx, axle, true);
    if ((unit.transport?.phase === "unload" || unit.transport?.phase === "parked") && !unit.launch) {
      transportDoor(ctx, -30, -22, 15);
    }
  }

  function helicopterWreck(ctx, vehicle, x, y, time) {
    const armed = vehicle.type === "gunship";
    const hawk = vehicle.type === "blackHawk";
    const news = vehicle.type === "newsHeli";
    ctx.save();
    ctx.translate(Math.round(x), y);
    ctx.scale(vehicle.dir, 1);
    poly(ctx, "#191421", [-42, 2, -26, -2, 26, -3, 41, 2, 29, 5, -27, 5]);
    poly(ctx, "#231d2d", [-40, -4, -36, -12, -31, -12, -28, -6, -14, -4,
      -9, -12, 1, -15, 13, -13, 21, -8, 26, -5, 25, -1, 12, 1, -13, 1]);
    poly(ctx, news ? "#b84454" : hawk ? "#3b4048" : armed ? "#4f5352" : "#3a3d56", [-34, -9, -30, -5, -12, -3,
      -8, -10, 3, -13, 13, -12, 20, -7, 23, -4, 9, -2, -12, -2]);
    if (news) {
      poly(ctx, "#e6dce0", [-8, -10, 6, -11, 14, -8, 15, -5, -7, -5]);
      rect(ctx, -18, -5, 24, 2, "#f0b96e");
    } else if (!armed && !hawk) {
      poly(ctx, "#d8cfd8", [-6, -11, 4, -12, 12, -10, 15, -6, -4, -5]);
      rect(ctx, -18, -5, 24, 2, "#54709e");
    } else if (hawk) {
      rect(ctx, -9, -10, 12, 7, "#1e202c");
      rect(ctx, 8, -1, 5, 3, "#1a1724");
    } else {
      rect(ctx, -12, -13, 11, 3, "#6d6f6c");
      rect(ctx, 13, -3, 14, 2, "#393744");
      rect(ctx, 6, -1, 5, 3, "#1c1926");
    }
    poly(ctx, armed || hawk ? "#313b4a" : "#3b425c", [4, -10, 12, -11, 18, -7, 11, -5, 4, -6]);
    rect(ctx, 9, -10, 3, 1, "#9aa5b5");
    stroke(ctx, "#756b77", [-28, -2, -13, -8, 3, -9, 22, -15], 2);
    stroke(ctx, "#393044", [3, -9, 17, -5, 32, -5], 2);
    if (!armed && !hawk) stroke(ctx, "#a08f9a", [-15, 1, -7, 3, 7, 1, 19, 2], 2);
    rect(ctx, 32, 2, 5, 1, "#746071");
    rect(ctx, -33, 3, 3, 1, "#956573");
    ctx.restore();
    const age = time - vehicle.destroyedAt;
    if (age < 4.8) {
      fire(ctx, x + vehicle.dir * 7, y - 5, 16 * (1 - age / 4.8), time, vehicle.seed);
      fire(ctx, x - vehicle.dir * 11, y - 2, 9 * (1 - age / 4.8), time, vehicle.seed + 5);
    }
  }

  function policeBoat(ctx, flash) {
    // Sleek harbor patrol craft with cabin, flashing lightbar, and bow deck gun.
    poly(ctx, "#171726", [-26, -1, -26, -9, -15, -10, -12, -17, 4, -17, 9, -10,
      20, -10, 27, -7, 22, 0, -24, 0]);
    poly(ctx, "#3d4663", [-24, -2, -24, -8, 19, -8, 25, -6, 20, -1, -22, -1]);
    rect(ctx, -23, -8, 43, 2, "#ddd0d6");
    rect(ctx, -22, -5, 42, 2, "#546a92");
    poly(ctx, "#ddd0d6", [-11, -8, -9, -16, 3, -16, 8, -8]);
    poly(ctx, "#323b54", [-5, -15, 2, -15, 6, -10, -5, -10]);
    rect(ctx, -3, -14, 5, 1, "#8ca3be");
    rect(ctx, -18, -12, 5, 4, "#312c42");
    rect(ctx, -19, -13, 3, 2, "#877b91");
    // Bow turret gun.
    rect(ctx, 11, -13, 6, 5, "#423a52");
    rect(ctx, 15, -12, 9, 2, "#242034");
    rect(ctx, 16, -12, 6, 1, "#9ea0b3");
    rect(ctx, 21, -7, 3, 2, "#ffe6b0");
    // Police lightbar on cabin roof.
    rect(ctx, -8, -20, 12, 4, "#252238");
    rect(ctx, -7, -19, 5, 2, flash ? "#ff6d88" : "#8d4d69");
    rect(ctx, -1, -19, 5, 2, flash ? "#4f6095" : "#84c6ff");
    rect(ctx, flash ? -6 : 0, -19, 3, 1, flash ? "#ffd0cf" : "#d3edff");
    ctx.globalAlpha = .17;
    rect(ctx, flash ? -10 : -1, -22, 9, 6, flash ? "#ff6279" : "#7fb5ff");
    ctx.globalAlpha = 1;
  }

  function motorboat(ctx) {
    poly(ctx, "#1b1829", [-20, -1, -20, -8, -10, -9, -5, -14, 5, -14, 10, -8,
      21, -7, 17, 0, -18, 0]);
    poly(ctx, "#d9b89c", [-18, -2, -18, -7, 19, -6, 15, -1, -16, -1]);
    rect(ctx, -17, -4, 32, 2, "#5b8d8a");
    poly(ctx, "#40465e", [-4, -13, 4, -13, 8, -8, -4, -8]);
    rect(ctx, -2, -12, 5, 1, "#9eb8bc");
    rect(ctx, -16, -10, 4, 4, "#4b3c50");
    rect(ctx, -12, -11, 4, 4, "#ba7568");
    rect(ctx, 15, -6, 3, 1, "#ffe5a8");
  }

  function fishingBoat(ctx) {
    poly(ctx, "#1a1728", [-25, -1, -25, -9, -18, -10, -16, -19, -3, -19, -1, -10,
      16, -10, 26, -7, 21, 0, -23, 0]);
    poly(ctx, "#99575c", [-23, -2, -23, -8, 24, -7, 19, -1, -21, -1]);
    rect(ctx, -22, -8, 43, 2, "#e0c2a4");
    rect(ctx, -21, -4, 39, 1, "#5c3544");
    rect(ctx, -15, -18, 12, 10, "#d8c3b2");
    rect(ctx, -14, -18, 10, 2, "#53747c");
    rect(ctx, -12, -15, 7, 4, "#363b52");
    rect(ctx, -11, -14, 4, 1, "#99aebc");
    // Mast and cargo crates.
    rect(ctx, 2, -21, 2, 13, "#493a4e");
    rect(ctx, 3, -20, 6, 1, "#b79990");
    rect(ctx, 7, -13, 6, 5, "#b3835a");
    rect(ctx, 14, -12, 5, 4, "#5d847c");
    rect(ctx, -6, -7, 4, 4, "#e87066");
    rect(ctx, -5, -6, 2, 2, "#99575c");
  }

  function boatWreck(ctx, vehicle, x, y, time) {
    const age = time - vehicle.destroyedAt;
    if (age > 4.6) return;
    const sink = Math.min(1, age / 4.2);
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y + sink * 11));
    ctx.rotate(vehicle.dir * (.24 + sink * .38));
    ctx.scale(vehicle.dir * vehicle.halfWidth / 22, 1);
    const hull = vehicle.type === "policeBoat" ? "#3b435c" : vehicle.type === "fishingBoat" ? "#7a444d" : "#786666";
    poly(ctx, "#181524", [-21, 1, -21, -7, -10, -8, -4, -12, 4, -8, 14, -7, 20, -4, 16, 2, -18, 2]);
    poly(ctx, hull, [-19, 0, -19, -6, -9, -6, -4, -10, 4, -6, 17, -4, 14, 0]);
    rect(ctx, -14, -6, 24, 1, "#a6939a");
    ctx.restore();
    if (age < 3.4) fire(ctx, x + vehicle.dir * 3, y - 2 + sink * 5, 11 * (1 - age / 3.4), time, vehicle.seed);
  }

  function metroViaduct(ctx, rail, leftBroken, rightBroken, camera, ground, time) {
    if (rail.destroyed) return;
    const x = Math.round(rail.x - camera);
    const w = rail.width;
    const sink = Math.min(1, rail.collapse / .72);
    const y = Math.round(rail.y + sink * sink * 58);
    const px = Math.round(rail.pillarX - camera);
    const baseBottom = rail.overRiver ? ground + 9 : ground;
    const damage = 1 - rail.hp / rail.maxHp;

    ctx.save();
    if (rail.kind === "rampLeft" || rail.kind === "rampRight") {
      const isLeft = rail.kind === "rampLeft";
      const lowX = isLeft ? x + 24 : x + w - 24;
      const highX = isLeft ? x + w : x;
      const highY = y;
      const lowY = Math.round(ground + sink * sink * 16);
      const midX = Math.round((lowX + highX) / 2);
      const midY = Math.round((lowY + highY) / 2);

      // Mid-ramp concrete support pier.
      const pierH = Math.max(0, ground - (midY + 9));
      if (pierH > 2) {
        rect(ctx, midX - 6, midY + 9, 12, pierH, "#382e45");
        rect(ctx, midX - 4, midY + 9, 4, pierH, "#726178");
        rect(ctx, midX - 10, midY + 7, 20, 4, "#8f7c91");
      }

      // Sloped concrete ramp box girder & steel rail.
      poly(ctx, "#2a2236", [lowX, lowY + 2, highX, highY + 11, highX, highY, lowX, lowY - 6]);
      poly(ctx, "#4e4259", [lowX, lowY, highX, highY + 8, highX, highY, lowX, lowY - 5]);
      stroke(ctx, "#8f7c91", [lowX, lowY - 4, highX, highY + 1], 2.5);
      stroke(ctx, "#a897a6", [lowX, lowY - 6, highX, highY - 1], 1.5);
      stroke(ctx, "#7c6b82", [lowX, lowY - 10, highX, highY - 6], 1);
      for (let step = 1; step < 6; step++) {
        const f = step / 6;
        const rx = lowX + (highX - lowX) * f;
        const ry = lowY + (highY - lowY) * f;
        rect(ctx, rx, ry - 7, 1, 6, "#695970");
      }

      // Subway tunnel portal mouth at ground level.
      const portalX = isLeft ? x + 2 : x + w - 28;
      rect(ctx, portalX, ground - 26, 26, 26, "#3a3047");
      rect(ctx, portalX, ground - 26, 26, 3, "#9c8899");
      rect(ctx, portalX + 2, ground - 22, 22, 22, "#120e1c");
      rect(ctx, portalX + 2, ground - 24, 22, 2, "#e0a65a");
      for (let sx = portalX + 3; sx < portalX + 22; sx += 6) rect(ctx, sx, ground - 24, 3, 2, "#241c30");
      const signalX = isLeft ? portalX + 25 : portalX - 2;
      rect(ctx, signalX, ground - 24, 3, 7, "#282036");
      rect(ctx, signalX + 1, ground - 23, 1, 2, Math.floor(time * 2) % 2 ? "#7be3a6" : "#446e5c");

      // Broken high end rebar if adjacent elevated span was destroyed.
      const brokenHigh = isLeft ? rightBroken : leftBroken;
      if (brokenHigh) {
        const dir = isLeft ? 1 : -1;
        stroke(ctx, "#998796", [highX - dir * 2, highY + 2, highX + dir * 6, highY + 4], 1.2);
        stroke(ctx, "#998796", [highX - dir * 2, highY + 7, highX + dir * 8, highY + 9], 1.2);
        if (Math.floor(time * 9 + rail.seed) % 3 === 0) rect(ctx, highX + dir * 2, highY + 2, 3, 2, "#b5ecff");
      }
      ctx.restore();
      return;
    }

    // Concrete T-pier support pillar reaching down to street (or into river).
    const pierTop = y + 10;
    const pierH = Math.max(0, baseBottom - pierTop);
    if (pierH > 2) {
      rect(ctx, px - 7, pierTop, 14, pierH, "#382e45");
      rect(ctx, px - 5, pierTop, 5, pierH, "#726178");
      rect(ctx, px + 3, pierTop, 4, pierH, "#282034");
      poly(ctx, "#4b3e57", [px - 14, pierTop, px + 14, pierTop, px + 9, pierTop + 7, px - 9, pierTop + 7]);
      rect(ctx, px - 13, pierTop, 26, 2, "#9a8599");
      if (!rail.overRiver) rect(ctx, px - 10, ground - 3, 20, 3, "#4d3f57");
      else rect(ctx, px - 9, ground + 5, 18, 2, "#9cc2cf99");
    }

    // Elevated metro station concourse stair/glass shaft beside the pier.
    if (rail.station && !rail.collapse) {
      const sx = px + 10;
      const sh = Math.max(0, ground - (y + 10));
      if (sh > 8 && !rail.overRiver) {
        rect(ctx, sx, y + 10, 20, sh, "#2c3447");
        rect(ctx, sx + 2, y + 12, 16, sh - 12, "#465e73");
        for (let gy = y + 18; gy < ground - 6; gy += 12) {
          rect(ctx, sx + 3, gy, 14, 2, "#99c4cc");
          stroke(ctx, "#ffe1a6", [sx + 4, gy + 8, sx + 16, gy + 1], 1.2);
        }
        rect(ctx, sx + 3, ground - 10, 14, 10, "#242c3d");
        rect(ctx, sx + 5, ground - 8, 10, 8, "#ffd591");
      }
    }

    // Elevated metro station platform, glowing canopy, MRT sign & waiting commuters.
    if (rail.station) {
      const stX = x + 12;
      const stW = w - 24;
      // Warm canopy under-glow.
      ctx.globalAlpha = .16;
      rect(ctx, stX + 4, y - 22, stW - 8, 20, "#ffd996");
      ctx.globalAlpha = 1;
      // Canopy steel columns & rear glass shelter wall.
      rect(ctx, stX + 4, y - 16, stW - 8, 15, "#2b384d");
      for (let gx = stX + 10; gx < stX + stW - 14; gx += 18) {
        rect(ctx, gx, y - 14, 12, 10, "#4f6d82");
        rect(ctx, gx + 1, y - 13, 10, 2, "#a9d4d6");
      }
      for (let cx = stX + 6; cx <= stX + stW - 8; cx += 32) {
        rect(ctx, cx, y - 22, 3, 22, "#4a435c");
        rect(ctx, cx, y - 22, 1, 22, "#9c93ab");
      }
      // Cantilevered steel station roof + glowing ceiling strip lights.
      poly(ctx, "#2e3547", [stX - 4, y - 22, stX + 4, y - 27, stX + stW - 4, y - 27, stX + stW + 4, y - 22]);
      rect(ctx, stX + 2, y - 26, stW - 4, 2, "#9bb8c4");
      rect(ctx, stX, y - 22, stW, 2, "#ffe5a8");
      // Station sign reading MRT.
      const mid = x + w / 2;
      rect(ctx, mid - 20, y - 34, 40, 10, "#24364a");
      rect(ctx, mid - 18, y - 33, 36, 1, "#7cc7c4");
      sign(ctx, "MRT", mid, y - 31, 1, "#fff1c7");
      // Tiny waiting commuter silhouettes on platform.
      for (const offset of [-38, -14, 22, 42]) {
        const cx = mid + offset;
        rect(ctx, cx - 1, y - 9, 3, 7, "#241d31");
        rect(ctx, cx - 1, y - 12, 3, 3, "#d8a58e");
      }
    }

    // Prestressed concrete elevated box girder & steel rail line.
    const leftEdge = leftBroken ? x + 6 : x;
    const rightEdge = rightBroken ? x + w - 6 : x + w;
    const spanW = Math.max(4, rightEdge - leftEdge);
    rect(ctx, leftEdge, y - 2, spanW, 2, "#a897a6"); // Steel rail top.
    rect(ctx, leftEdge, y, spanW, 11, "#4e4259");
    rect(ctx, leftEdge, y, spanW, 3, "#8f7c91");
    rect(ctx, leftEdge, y + 8, spanW, 3, "#2a2236");
    // Side parapet safety handrail posts.
    rect(ctx, leftEdge, y - 6, spanW, 1, "#7c6b82");
    for (let rx = leftEdge + 8; rx < rightEdge - 4; rx += 16) {
      rect(ctx, rx, y - 6, 1, 6, "#695970");
    }

    // Jagged broken concrete & sparking rebar when adjacent span is destroyed!
    const spark = Math.floor(time * 9 + rail.seed) % 3 === 0;
    if (leftBroken) {
      poly(ctx, "#3b3047", [x + 6, y, x + 2, y + 3, x + 5, y + 7, x + 1, y + 11, x + 10, y + 11, x + 10, y]);
      stroke(ctx, "#998796", [x + 4, y + 2, x - 5, y + 4], 1.2);
      stroke(ctx, "#998796", [x + 3, y + 7, x - 7, y + 9], 1.2);
      if (spark) rect(ctx, x - 3, y + 2, 3, 2, "#b5ecff");
    }
    if (rightBroken) {
      poly(ctx, "#3b3047", [x + w - 6, y, x + w - 2, y + 4, x + w - 5, y + 8, x + w - 1, y + 11, x + w - 10, y + 11, x + w - 10, y]);
      stroke(ctx, "#998796", [x + w - 4, y + 2, x + w + 5, y + 5], 1.2);
      stroke(ctx, "#998796", [x + w - 3, y + 7, x + w + 7, y + 10], 1.2);
      if (spark) rect(ctx, x + w + 1, y + 2, 3, 2, "#b5ecff");
    }

    // Structural damage cracks on girder & pier.
    if (damage > .25) {
      stroke(ctx, "#211829", [px - 6, y + 1, px + 2, y + 6, px - 3, y + 10], 2);
      if (damage > .55) {
        stroke(ctx, "#211829", [px - 4, pierTop + 12, px + 4, pierTop + 26, px - 3, pierTop + 40], 2);
      }
    }
    ctx.restore();
  }

  function metroCar(ctx, car, x, y, time) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (car.airborne) {
      ctx.translate(0, -9);
      ctx.rotate(car.angle || 0);
      ctx.translate(0, 9);
    } else if (car.tilt) {
      ctx.rotate(car.tilt);
    }
    ctx.scale(car.dir, 1);

    // Subtle headlight cone on the lead cab when running on rail.
    if (car.lead && !car.airborne) {
      ctx.globalAlpha = .16;
      poly(ctx, "#ffe8b0", [27, -6, 66, -12, 66, 2, 27, -3]);
      ctx.globalAlpha = 1;
    }

    // Bogies / steel under-carriage wheels.
    rect(ctx, -22, -3, 12, 3, "#221c2e");
    rect(ctx, 10, -3, 12, 3, "#221c2e");
    rect(ctx, -20, -2, 3, 2, "#6c6378");
    rect(ctx, -14, -2, 3, 2, "#6c6378");
    rect(ctx, 12, -2, 3, 2, "#6c6378");
    rect(ctx, 18, -2, 3, 2, "#6c6378");

    // Main car shell (sloped aerodynamic nose on lead/tail cars).
    const frontTop = car.lead ? 23 : 27;
    const frontBot = car.lead ? 28 : 27;
    const backTop = car.tail ? -23 : -27;
    const backBot = car.tail ? -28 : -27;
    poly(ctx, "#1e182a", [backBot, -3, backBot, -11, backTop, -19, frontTop, -19, frontBot, -11, frontBot, -3]);
    poly(ctx, "#c6bcc9", [backBot + 1, -4, backBot + 1, -11, backTop + 1, -18, frontTop - 1, -18, frontBot - 1, -11, frontBot - 1, -4]);
    // Brushed roof highlight & roof AC pods.
    rect(ctx, backTop + 3, -18, frontTop - backTop - 6, 2, "#ebe2eb");
    rect(ctx, -14, -20, 11, 2, "#544961");
    rect(ctx, 4, -20, 11, 2, "#544961");

    // Signature elevated transit teal-cyan livery band & lower steel skirt.
    rect(ctx, backBot + 2, -9, frontBot - backBot - 4, 3, "#549da3");
    rect(ctx, backBot + 2, -9, frontBot - backBot - 4, 1, "#9bd9d4");
    rect(ctx, backBot + 2, -6, frontBot - backBot - 4, 2, "#6a6078");

    // Dark panoramic window band with warm golden interior glow & sliding doors.
    rect(ctx, -23, -16, 46, 7, "#2a243a");
    for (const wx of [-21, -8, 4, 15]) {
      const ww = wx === 15 && car.lead ? 6 : 8;
      rect(ctx, wx, -15, ww, 5, "#ffd992");
      rect(ctx, wx, -12, ww, 2, "#d48c6a");
    }
    // Sliding passenger door seams.
    for (const dx of [-12, 11]) {
      rect(ctx, dx, -15, 2, 11, "#554c66");
      rect(ctx, dx, -15, 1, 5, "#879cb0");
    }

    // Lead headlights or rear red tail lights.
    if (car.lead) {
      poly(ctx, "#323a52", [21, -16, 24, -16, 27, -11, 21, -11]);
      rect(ctx, 24, -8, 3, 2, "#fff2bd");
      rect(ctx, 20, -17, 3, 1, "#ff997a");
    }
    if (car.tail) {
      rect(ctx, -27, -8, 3, 2, "#ff5e73");
    }
    ctx.restore();

    if (car.airborne) {
      fire(ctx, x - car.dir * 8, y - 8, 9, time, car.seed);
    }
  }

  function metroCarWreck(ctx, vehicle, x, y, time) {
    ctx.save();
    ctx.translate(Math.round(x), y);
    ctx.rotate((vehicle.angle || .18) * .35);
    ctx.scale(vehicle.dir, 1);
    poly(ctx, "#1a1524", [-28, 1, -27, -12, -16, -15, -4, -12, 12, -15, 26, -11, 28, 1]);
    poly(ctx, "#6d6475", [-26, 0, -25, -11, -15, -13, -4, -10, 11, -13, 24, -10, 25, 0]);
    rect(ctx, -24, -6, 48, 3, "#3c6e75");
    for (const wx of [-20, -7, 6, 16]) rect(ctx, wx, -11, 7, 4, "#241d30");
    rect(ctx, -12, -14, 9, 2, "#40354a");
    rect(ctx, 6, -14, 8, 2, "#40354a");
    ctx.restore();
    const age = time - vehicle.destroyedAt;
    if (age < 5.2) {
      fire(ctx, x - vehicle.dir * 6, y - 7, 15 * (1 - age / 5.2), time, vehicle.seed);
      fire(ctx, x + vehicle.dir * 10, y - 5, 11 * (1 - age / 5.2), time, vehicle.seed + 4);
    }
  }

  function wreck(ctx, vehicle, x, y, time) {
    if (vehicle.type === "metroCar") {
      metroCarWreck(ctx, vehicle, x, y, time);
      return;
    }
    if (vehicle.boat) {
      boatWreck(ctx, vehicle, x, y, time);
      return;
    }
    if (vehicle.type === "policeHeli" || vehicle.type === "gunship" || vehicle.type === "blackHawk" || vehicle.type === "newsHeli") {
      helicopterWreck(ctx, vehicle, x, y, time);
      return;
    }
    ctx.save();
    ctx.translate(Math.round(x), y);
    ctx.scale(vehicle.dir * vehicle.halfWidth / 22, 1);
    const trim = vehicle.type === "ambulance" ? "#7b8585" : civilianBodies[vehicle.type]?.colors[1] || "#575064";
    poly(ctx, "#1b1624", [-25, -1, -24, -6, -18, -8, -12, -7, -7, -11, -4, -8,
      4, -10, 8, -7, 13, -7, 18, -5, 23, -7, 24, -1, 17, 1, -22, 1]);
    poly(ctx, trim, [-22, -5, -18, -7, -11, -6, -8, -10, -4, -7,
      5, -9, 8, -6, 14, -6, 21, -4, 19, -3, -17, -3]);
    poly(ctx, "#282032", [-10, -7, -6, -8, 4, -7, 8, -5, -5, -5]);
    rect(ctx, -20, -5, 4, 1, "#926069");
    rect(ctx, -2, -7, 4, 1, "#ae7771");
    rect(ctx, 17, -4, 4, 1, "#86616e");
    roadWheel(ctx, -15);
    rect(ctx, 11, -4, 7, 4, "#14121d");
    rect(ctx, 14, -3, 3, 1, "#6e596c");
    rect(ctx, 27, 0, 4, 1, trim);
    rect(ctx, -28, 1, 2, 1, "#6f4653");
    if (vehicle.type === "tank") {
      poly(ctx, "#3e3845", [-9, -9, -3, -13, 8, -12, 14, -8, 10, -6, -6, -6]);
      stroke(ctx, "#8c726f", [5, -11, 13, -10, 20, -12], 2);
    }
    if (vehicle.type === "police" || vehicle.type === "swat") {
      rect(ctx, -7, -9, 3, 1, "#81546d");
      rect(ctx, -4, -8, 3, 1, "#596180");
    }
    ctx.restore();
    const age = time - vehicle.destroyedAt;
    if (age < 3.4) fire(ctx, x + vehicle.dir * 7, y - 4, 11 * (1 - age / 3.4), time, vehicle.seed);
  }

  function fighterJet(ctx, unit, time, flash) {
    // Real-world F-16 Fighting Falcon side profile: sharp radome, golden bubble canopy,
    // underslung chin air intake, tall swept vertical tail, ventral strake, shock-diamond afterburner.
    const pulse = Math.sin(time * 54 + unit.seed);
    const burner = 22 + Math.round((pulse + 1) * 6);

    // Supersonic afterburner exhaust plume with shock diamonds and speed slipstream.
    ctx.globalAlpha = .24;
    poly(ctx, "#ff7647", [-24, -2, -24 - burner - 12, 1, -24, 6]);
    rect(ctx, -24 - burner - 28, -1, 34, 1, "#ffe9d2");
    rect(ctx, -24 - burner - 20, 4, 26, 1, "#ffcfb0");
    ctx.globalAlpha = 1;
    poly(ctx, "#ff8744", [-24, 0, -24 - burner - 5, 2, -24, 4]);
    poly(ctx, "#ffe49e", [-24, 1, -24 - Math.round(burner * .74), 2, -24, 3]);
    rect(ctx, -28, 1, 3, 2, "#fff9e3");
    rect(ctx, -35, 1, 3, 2, "#ffe6b0");
    if (burner > 25) rect(ctx, -42, 1, 3, 2, "#ffc785");

    // Dark outer silhouette (tall swept vertical tail, dorsal spine, pointed nose, chin intake).
    poly(ctx, "#1b1829", [
      -26, 0, -25, -3, -23, -16, -17, -16, -11, -5, -1, -5, 4, -8, 13, -8, 19, -4,
      32, 0, 35, 1, 31, 3, 18, 4, 14, 7, 1, 7, -6, 5, -18, 6, -21, 8, -24, 4, -26, 4
    ]);

    // Tail fin & dorsal fuselage (Compass Ghost Grey two-tone).
    poly(ctx, "#7b7f96", [-22, -2, -21, -15, -17, -15, -11, -4, -1, -4, 18, -3, 26, 0, 17, 2, -23, 2]);
    // Lighter sunlit upper spine & leading edge of tail fin.
    poly(ctx, "#b8b4c4", [-19, -14, -17, -14, -12, -4, 1, -4, 24, 0, 16, -1, -11, -2]);
    // Squadron tail stripe & rudder seam.
    rect(ctx, -21, -13, 5, 2, "#cf656e");
    rect(ctx, -21, -11, 5, 1, "#f2c685");
    stroke(ctx, "#4a4b63", [-20, -14, -19, -3], 1);

    // Lower fuselage shadow, underslung F-16 chin air intake, and ventral fin strake.
    poly(ctx, "#52556e", [-23, 2, 23, 1, 17, 3, -23, 4]);
    poly(ctx, "#3d4057", [1, 3, 14, 3, 13, 6, 2, 6]);
    rect(ctx, 11, 3, 3, 3, "#1a1728"); // Dark open chin intake mouth.
    rect(ctx, 2, 5, 10, 1, "#878a9e");
    poly(ctx, "#484a62", [-16, 4, -20, 7, -13, 5]); // Ventral strake fin.

    // Darker composite radar nose cone + needle pitot probe.
    poly(ctx, "#4a475e", [22, -1, 32, 0, 32, 2, 22, 2]);
    rect(ctx, 23, 0, 7, 1, "#7c7991");
    rect(ctx, 32, 1, 4, 1, "#cfc6c4");

    // Iconic gold-tinted frameless bubble canopy.
    poly(ctx, "#35283d", [1, -4, 5, -8, 13, -8, 18, -4, 16, -2, 2, -2]);
    poly(ctx, "#c2866b", [3, -4, 6, -7, 12, -7, 16, -4, 14, -3, 4, -3]);
    rect(ctx, 6, -7, 6, 2, "#ffe2a6");
    rect(ctx, 8, -5, 3, 2, "#463952"); // Pilot helmet inside bubble canopy.

    // Swept mid-wing, horizontal stabilator, and exhaust nozzle ("turkey feathers").
    poly(ctx, "#666880", [-7, 0, 7, 0, 11, 2, -9, 2]);
    rect(ctx, -6, 0, 13, 1, "#aba8ba");
    poly(ctx, "#4f5269", [-21, 1, -13, 1, -12, 3, -22, 3]);
    rect(ctx, -26, 0, 4, 4, "#2d283b");
    rect(ctx, -25, 1, 2, 2, "#635c73");

    // Underwing pylon & guided missile (AIM-120 / AGM-65).
    rect(ctx, 2, 4, 2, 3, "#3f3d54");
    rect(ctx, -1, 6, 13, 2, unit.attack?.kind === "guided" ? "#ffd29e" : "#c7bfc7");
    rect(ctx, 10, 6, 3, 2, unit.attack?.kind === "guided" ? "#ff5c72" : "#9c5666");
    rect(ctx, -1, 5, 2, 4, "#4b475e");

    // Navigation strobe on tail tip & subtle transonic wing vapor cone glint.
    rect(ctx, -22, -16, 2, 2, flash ? "#ff8298" : "#804e68");
    ctx.globalAlpha = .22;
    poly(ctx, "#fff1e0", [-2, -9, 6, 1, -2, 8, -5, 7, 2, 1, -5, -8]);
    ctx.globalAlpha = 1;
  }

  function policeHelicopter(ctx, unit, time, flash) {
    // Real-world Airbus H125 / EC135 Police Air Support helicopter:
    // rounded panoramic bubble cockpit, navy/white police livery, curved skids,
    // Nightsun searchlight + FLIR ball, shrouded/swept tail fin with spinning tail rotor.
    const crashing = Boolean(unit.crashing);
    const rotor = crashing
      ? 14 + Math.round(Math.abs(Math.sin(time * 16)) * 12)
      : Math.round(18 + Math.abs(Math.sin(time * 38 + unit.seed)) * 24);

    // Subtle downward Nightsun searchlight cone when intact.
    if (!crashing && !unit.launch) {
      ctx.save();
      ctx.globalAlpha = .11;
      poly(ctx, "#ffe9b8", [17, 5, 42, 34, 22, 38, 14, 6]);
      ctx.restore();
    }

    // Curved tubular landing skids and angled struts.
    stroke(ctx, "#322b3f", [-12, 8, 18, 8, 22, 6], 2);
    stroke(ctx, "#8a7e91", [-11, 7, 17, 7, 21, 5], 1);
    stroke(ctx, "#463d54", [-7, 2, -9, 8], 2);
    stroke(ctx, "#463d54", [10, 2, 12, 8], 2);

    // Main outer silhouette (sleek tail boom, swept fin, rounded nose, engine cowling).
    poly(ctx, "#1b1829", [
      -37, -14, -32, -14, -27, -6, -12, -5, -9, -12, 7, -12, 17, -9,
      24, -4, 26, 0, 22, 4, 14, 5, -9, 4, -17, -1, -34, -2, -37, 2, -39, 1, -36, -6
    ]);

    // Lower navy-black police fuselage & slender tail boom.
    poly(ctx, "#2f334d", [
      -35, -13, -32, -13, -28, -5, -11, -4, -8, -10, 7, -10, 17, -8,
      23, -3, 24, 0, 21, 3, -8, 3, -16, -2, -34, -3, -36, 1, -37, 0, -34, -5
    ]);

    // Crisp white upper cabin roof, cowling & police side panel.
    poly(ctx, "#ded4dc", [-8, -11, 7, -11, 15, -8, 16, -4, -9, -3, -11, -6]);
    rect(ctx, -11, -9, 9, 3, "#5a536b"); // Engine cowling intake/exhaust.
    rect(ctx, -13, -8, 4, 2, "#241f33");
    // Police blue accent stripe along fuselage and tail boom.
    rect(ctx, -28, -4, 34, 2, "#5474a6");
    rect(ctx, -10, -5, 16, 1, "#89a8d4");
    rect(ctx, -35, -12, 4, 2, "#d95f6e"); // Tail fin red warning stripe.

    // Wraparound panoramic cockpit glass + lower chin observation window.
    poly(ctx, "#2d354f", [4, -9, 14, -8, 22, -3, 22, 0, 5, 0]);
    poly(ctx, "#7d8eab", [7, -8, 13, -7, 19, -3, 15, -3, 7, -6]);
    rect(ctx, 11, -7, 1, 7, "#202336"); // Door frame pillar.
    poly(ctx, "#3f4b6b", [16, 0, 23, 0, 21, 2, 16, 2]); // Lower chin bubble window.
    rect(ctx, -4, -8, 6, 4, "#363e59"); // Rear cabin window.
    rect(ctx, -3, -7, 4, 1, "#8a9bb5");

    // Nightsun searchlight + FLIR turret + side police weapon pod.
    rect(ctx, 14, 3, 5, 4, "#252136");
    rect(ctx, 17, 4, 3, 2, "#ffeaa8");
    rect(ctx, 10, 2, 8, 2, "#463d54");

    // Main rotor mast, hub, and fast-spinning rotor blur disk.
    rect(ctx, -3, -17, 4, 6, "#3a3247");
    rect(ctx, -4, -18, 6, 2, "#877c91");
    ctx.globalAlpha = .35;
    rect(ctx, -1 - 36, -18, 72, 2, "#b5a8bd");
    ctx.globalAlpha = 1;
    rect(ctx, -1 - rotor, -18, rotor * 2, 2, "#2c2438");
    rect(ctx, -1 - Math.round(rotor * .4), -18, Math.round(rotor * .8), 1, "#8e8299");

    // Spinning tail rotor & horizontal stabilizer.
    rect(ctx, -27, -4, 6, 2, "#545873");
    const tailSpin = Math.round(Math.sin(time * 48 + unit.seed) * 4);
    ctx.globalAlpha = .4;
    rect(ctx, -37, -10, 6, 6, "#a69eb5");
    ctx.globalAlpha = 1;
    stroke(ctx, "#262033", [-34 - tailSpin, -7 - 4, -34 + tailSpin, -7 + 4], 1.5);
    rect(ctx, -35, -8, 2, 2, "#d8ccd8");

    // Flashing red/blue police beacons.
    rect(ctx, -34, -15, 2, 2, flash ? "#ff6884" : "#80455e");
    rect(ctx, -2, 3, 4, 2, flash ? "#7ebeff" : "#ff6884");
    ctx.globalAlpha = .2;
    rect(ctx, -4, 2, 8, 4, flash ? "#7ebeff" : "#ff6884");
    ctx.globalAlpha = 1;
  }

  function attackGunship(ctx, unit, time, flash) {
    // Real-world AH-64D/E Apache Longbow side profile:
    // mast-mounted Longbow radar dome, angular stepped tandem armored cockpit,
    // TADS/PNVS nose sensor, M230 chin chain gun, stub wing w/ Hydra pod & Hellfires,
    // wheeled undercarriage, high swept T-tail with scissors tail rotor.
    const crashing = Boolean(unit.crashing);
    const rotor = crashing
      ? 15 + Math.round(Math.abs(Math.sin(time * 16)) * 12)
      : Math.round(20 + Math.abs(Math.sin(time * 36 + unit.seed)) * 25);

    // Fixed wheeled main landing gear + rear tailwheel (signature Apache feature).
    stroke(ctx, "#2d2a38", [10, 2, 13, 8], 2);
    rect(ctx, 11, 6, 5, 4, "#171421");
    rect(ctx, 12, 7, 2, 2, "#6d6a78");
    rect(ctx, -32, 0, 2, 4, "#363342");
    rect(ctx, -33, 3, 3, 3, "#171421");

    // Main armored dark outline (high swept T-tail, stepped tandem nose, stub wing).
    poly(ctx, "#171521", [
      -39, -15, -33, -15, -28, -5, -13, -5, -9, -12, 6, -13, 14, -9, 23, -6,
      28, -2, 27, 2, 20, 4, -10, 4, -18, 0, -33, -1, -35, -4, -39, -11
    ]);

    // Armored military olive-charcoal fuselage & angled boom.
    poly(ctx, "#4b4f4e", [
      -37, -14, -33, -14, -28, -4, -12, -4, -8, -11, 5, -12, 14, -8, 22, -5,
      26, -2, 25, 1, 19, 3, -9, 3, -17, -1, -33, -2, -37, -10
    ]);
    // Upper armored facet highlight & underside dark armor shadow.
    poly(ctx, "#7a7b75", [-35, -13, -33, -13, -29, -5, -7, -11, 5, -11, 13, -8, 21, -5, 14, -6, -8, -9]);
    poly(ctx, "#32353d", [-32, -2, -16, -2, -8, 1, 24, 0, 19, 3, -9, 3, -17, -1]);

    // Side twin-turbine engine nacelle & Black Hole IR exhaust suppressor.
    rect(ctx, -11, -10, 15, 6, "#3c3f44");
    rect(ctx, -10, -10, 13, 2, "#6d6e6c");
    rect(ctx, -13, -9, 4, 4, "#232130");
    rect(ctx, 2, -9, 3, 4, "#252333");

    // Iconic angular stepped tandem two-seat flat-glass cockpit.
    poly(ctx, "#232838", [1, -12, 8, -12, 13, -8, 20, -6, 21, -3, 2, -3]);
    poly(ctx, "#526378", [2, -11, 7, -11, 11, -8, 3, -8]); // Elevated rear pilot canopy.
    poly(ctx, "#66788c", [11, -8, 18, -6, 19, -4, 11, -4]); // Front lower gunner canopy.
    rect(ctx, 10, -10, 2, 7, "#242230"); // Armored canopy divider strut.
    rect(ctx, 13, -7, 4, 1, "#a7b8c4");

    // TADS / PNVS dual nose targeting sensor turret.
    rect(ctx, 23, -4, 5, 5, "#2b2c38");
    rect(ctx, 26, -3, 2, 2, "#9ec4c7");
    rect(ctx, 25, -1, 3, 2, "#d48870");

    // Stub wing, Hydra 70 rocket pod & underslung AGM-114 Hellfire missile rail.
    poly(ctx, "#3d3f47", [-7, -2, 8, -2, 10, 2, -8, 2]);
    rect(ctx, -6, -2, 14, 1, "#7d7c78");
    rect(ctx, -3, 2, 14, 4, "#595957"); // Hydra rocket pod.
    rect(ctx, 9, 2, 3, 4, "#262333");
    rect(ctx, 10, 3, 2, 2, "#e09d7b");
    rect(ctx, -1, 6, 15, 2, "#353340"); // Hellfire missile body.
    rect(ctx, 12, 6, 3, 2, unit.attack?.kind === "missile" ? "#ffad72" : "#c49478");

    // Chin-mounted M230 30mm chain gun turret.
    rect(ctx, 14, 2, 7, 5, "#2c2a38");
    rect(ctx, 19, 4, 8, 2, "#201d2b");
    rect(ctx, 20, 4, 6, 1, "#7c7785");
    if (unit.attack?.kind === "minigun") rect(ctx, 25, 4 + (flash ? 1 : 0), 3, 1, "#ffc28b");

    // Main rotor mast, spinning 4-blade rotor, and iconic Longbow mast-mounted radar dome!
    rect(ctx, -3, -19, 4, 8, "#31303d");
    ctx.globalAlpha = .34;
    rect(ctx, -1 - 38, -18, 76, 2, "#9a95a3");
    ctx.globalAlpha = 1;
    rect(ctx, -1 - rotor, -18, rotor * 2, 2, "#242030");
    rect(ctx, -1 - Math.round(rotor * .38), -18, Math.round(rotor * .76), 1, "#787580");
    // Longbow radome cheese-wheel atop the rotor mast!
    poly(ctx, "#201e2b", [-6, -20, -4, -24, 3, -24, 5, -20, 3, -19, -4, -19]);
    rect(ctx, -4, -23, 7, 3, "#5a5c5c");
    rect(ctx, -3, -23, 5, 1, "#9a9894");

    // High tail horizontal stabilator + high-mounted Apache scissors tail rotor.
    rect(ctx, -37, -4, 7, 2, "#595c5b");
    const tailSpin = Math.round(Math.sin(time * 46 + unit.seed) * 5);
    ctx.globalAlpha = .38;
    rect(ctx, -40, -16, 7, 7, "#8d8999");
    ctx.globalAlpha = 1;
    stroke(ctx, "#1e1a29", [-37 - tailSpin, -13 - 4, -37 + tailSpin, -13 + 4], 1.5);
    rect(ctx, -38, -14, 2, 2, "#a39e9a");

    // Subtle red tail anti-collision beacon.
    rect(ctx, -36, -16, 2, 2, flash ? "#ff727d" : "#6e3c4c");
  }

  function blackHawk(ctx, unit, time, flash) {
    // Real-world UH-60 Black Hawk utility/assault helicopter:
    // long low-slung angular fuselage, sloped nose, twin turboshaft nacelles,
    // large sliding cargo door (opening for fast-rope insertion), door minigun,
    // heavy forward wheels + tailwheel, swept canted tail fin & low stabilator.
    const crashing = Boolean(unit.crashing);
    const swat = unit.airDrop?.crew === "officer";
    const deploying = unit.airDrop?.phase === "drop" && !crashing && !unit.launch;
    const rotor = crashing
      ? 15 + Math.round(Math.abs(Math.sin(time * 16)) * 12)
      : Math.round(21 + Math.abs(Math.sin(time * 34 + unit.seed)) * 27);

    // Draw fast-rope hanging straight down from open cargo bay while hovering & deploying.
    if (deploying && unit.airDrop.ropeLength > 4) {
      const len = Math.round(unit.airDrop.ropeLength);
      const sway = Math.sin(time * 7 + unit.seed) * 1.6;
      stroke(ctx, "#231d2d", [0, 3, sway, len * .5, sway * .5, len], 3);
      stroke(ctx, "#b8a38c", [0, 3, sway, len * .5, sway * .5, len], 1.5);
    }

    // Heavy forward fixed main wheel strut & rear tailwheel under tail fin.
    stroke(ctx, "#2d2a38", [12, 3, 15, 8], 2);
    rect(ctx, 13, 6, 6, 4, "#171421");
    rect(ctx, 15, 7, 2, 2, "#757280");
    rect(ctx, -33, 0, 2, 4, "#363442");
    rect(ctx, -34, 3, 3, 3, "#171421");

    // Dark outer silhouette (long muscular cabin, sloped nose, straight boom, canted tail).
    poly(ctx, "#161421", [
      -42, -15, -36, -15, -31, -5, -15, -5, -12, -12, 7, -12, 16, -10, 24, -5,
      30, -1, 29, 3, 21, 5, -13, 5, -20, 0, -34, 0, -39, -3, -41, -10
    ]);

    // Main matte stealth fuselage (tactical slate-navy for SWAT, dark olive-black for Army).
    const base = swat ? "#343a4d" : "#3a403d";
    const light = swat ? "#5c647a" : "#61665e";
    const dark = swat ? "#222636" : "#25292b";
    poly(ctx, base, [
      -40, -14, -36, -14, -31, -4, -14, -4, -11, -11, 7, -11, 16, -9, 23, -4,
      28, -1, 27, 2, 20, 4, -12, 4, -19, -1, -34, -1, -39, -10
    ]);
    poly(ctx, light, [-38, -13, -36, -13, -32, -5, -10, -11, 7, -11, 16, -9, 22, -4, 15, -6, -11, -9]);
    poly(ctx, dark, [-33, -1, -18, -1, -11, 2, 26, 1, 20, 4, -12, 4]);
    if (swat) rect(ctx, -28, -3, 18, 1, "#5d7db0");
    else rect(ctx, -28, -3, 18, 1, "#878469");

    // Low-profile twin turboshaft engine nacelles & angled HIRSS exhaust cowling.
    rect(ctx, -13, -13, 18, 5, dark);
    rect(ctx, -12, -13, 16, 2, light);
    rect(ctx, -15, -12, 4, 3, "#1b1826");
    rect(ctx, 4, -12, 3, 3, "#21202e");

    // Wide armored sloped cockpit windscreens + gunner window.
    poly(ctx, "#242a3b", [13, -9, 22, -4, 24, -1, 13, -1]);
    poly(ctx, "#687b94", [15, -8, 21, -4, 21, -2, 15, -2]);
    rect(ctx, 18, -6, 1, 5, "#1f2233");
    rect(ctx, 8, -7, 4, 5, "#262c3d");

    // Large sliding cargo door (open dark bay when fast-roping, closed armored panel otherwise).
    if (deploying) {
      rect(ctx, -6, -7, 12, 10, "#151320");
      rect(ctx, -5, -6, 10, 2, "#352e42");
      rect(ctx, -13, -7, 7, 10, light); // Slid-back door panel.
      rect(ctx, -12, -5, 4, 4, "#2d3547");
    } else {
      rect(ctx, -6, -7, 12, 10, light);
      rect(ctx, -5, -6, 10, 8, base);
      rect(ctx, -4, -5, 4, 4, "#2b3347");
      rect(ctx, 1, -5, 4, 4, "#2b3347");
    }

    // Side door-mounted machine gun (M134 / M240) right behind cockpit.
    rect(ctx, 7, 0, 5, 3, "#272434");
    rect(ctx, 11, 1, 7, 2, "#1c1929");
    rect(ctx, 12, 1, 5, 1, "#8c8696");
    if (unit.attack?.kind === "blackHawkGun") rect(ctx, 16, 1 + (flash ? 1 : 0), 3, 1, "#ffd08c");

    // Heavy 4-blade main rotor mast, hub, and wide blurred rotor disk.
    rect(ctx, -4, -18, 5, 6, "#2c2938");
    rect(ctx, -5, -19, 7, 2, "#7d7a87");
    ctx.globalAlpha = .34;
    rect(ctx, -1 - 42, -19, 84, 2, "#a39db0");
    ctx.globalAlpha = 1;
    rect(ctx, -1 - rotor, -19, rotor * 2, 2, "#221e2e");
    rect(ctx, -1 - Math.round(rotor * .4), -19, Math.round(rotor * .8), 1, "#837e8f");

    // Low horizontal stabilator & canted Black Hawk tail rotor.
    rect(ctx, -40, -2, 8, 2, light);
    const tailSpin = Math.round(Math.sin(time * 48 + unit.seed) * 5);
    ctx.globalAlpha = .38;
    rect(ctx, -43, -15, 7, 7, "#938ea1");
    ctx.globalAlpha = 1;
    stroke(ctx, "#1e1a29", [-40 - tailSpin, -12 - 4, -40 + tailSpin, -12 + 4], 1.5);
    rect(ctx, -41, -13, 2, 2, "#aba5a8");

    // Tactical strobe beacons (blue/red for SWAT, red for Army).
    rect(ctx, -39, -16, 2, 2, flash ? (swat ? "#7ebeff" : "#ff6b7a") : "#6b3c4c");
    rect(ctx, -2, 4, 3, 2, flash ? "#ff6b7a" : "#5e3645");
  }

  function newsHelicopter(ctx, unit, time, flash) {
    // Civilian TV NEWS helicopter: bright crimson-red & crisp white livery,
    // gold stripe, bold NEWS lettering, nose broadcast camera gimbal with blinking REC light.
    const crashing = Boolean(unit.crashing);
    const rotor = crashing
      ? 14 + Math.round(Math.abs(Math.sin(time * 16)) * 12)
      : Math.round(18 + Math.abs(Math.sin(time * 36 + unit.seed)) * 23);

    // Curved civilian landing skids.
    stroke(ctx, "#322b3f", [-11, 8, 17, 8, 21, 6], 2);
    stroke(ctx, "#9e90a0", [-10, 7, 16, 7, 20, 5], 1);
    stroke(ctx, "#483f54", [-7, 2, -9, 8], 2);
    stroke(ctx, "#483f54", [10, 2, 12, 8], 2);

    // Outer silhouette.
    poly(ctx, "#1b1728", [
      -36, -14, -31, -14, -27, -6, -12, -5, -9, -12, 7, -12, 17, -9,
      24, -4, 25, 0, 21, 4, -9, 4, -17, -1, -33, -2, -36, 2, -38, 1, -35, -6
    ]);

    // Bright crimson-red broadcast tail & lower fuselage.
    poly(ctx, "#c24455", [
      -35, -13, -31, -13, -27, -5, -11, -4, -8, -11, 7, -11, 16, -8,
      22, -3, 23, 0, 20, 3, -8, 3, -16, -2, -33, -3, -35, 1, -36, 0, -33, -5
    ]);
    // Crisp white media cabin panel + gold accent stripe.
    poly(ctx, "#f0e6ea", [-10, -9, 14, -9, 17, -3, -11, -2]);
    rect(ctx, -28, -4, 38, 2, "#f0b96e");
    rect(ctx, -34, -12, 4, 2, "#f0e6ea");

    // NEWS badge on cabin side (kept readable regardless of flight direction).
    ctx.save();
    ctx.translate(-3, -8);
    ctx.scale(unit.dir, 1);
    sign(ctx, "NEWS", 0, 0, 1, "#9c283c");
    ctx.restore();

    // Panoramic tinted glass canopy.
    poly(ctx, "#2e364f", [7, -9, 15, -8, 22, -3, 22, 0, 8, 0]);
    poly(ctx, "#879bb5", [9, -8, 15, -7, 19, -3, 15, -3, 9, -6]);

    // Nose-mounted gyro TV camera sphere + blinking red REC indicator + broadcast antenna.
    rect(ctx, 18, 2, 7, 5, "#262134");
    rect(ctx, 20, 3, 4, 3, "#49566e");
    rect(ctx, 23, 3, 2, 2, flash ? "#ff4d63" : "#782b3b");
    rect(ctx, -18, -10, 2, 6, "#d9c6cf");
    rect(ctx, -20, -11, 6, 2, "#f0b96e");

    // Main rotor mast & blurred spinning rotor.
    rect(ctx, -3, -17, 4, 6, "#3a3247");
    rect(ctx, -4, -18, 6, 2, "#8f8399");
    ctx.globalAlpha = .34;
    rect(ctx, -1 - 35, -18, 70, 2, "#c2b6c9");
    ctx.globalAlpha = 1;
    rect(ctx, -1 - rotor, -18, rotor * 2, 2, "#2c2438");

    // Spinning tail rotor & strobe.
    const tailSpin = Math.round(Math.sin(time * 46 + unit.seed) * 4);
    ctx.globalAlpha = .38;
    rect(ctx, -36, -10, 6, 6, "#b2a8bf");
    ctx.globalAlpha = 1;
    stroke(ctx, "#262033", [-33 - tailSpin, -7 - 4, -33 + tailSpin, -7 + 4], 1.5);
    rect(ctx, -33, -15, 2, 2, flash ? "#fff2c2" : "#994252");
  }

  function mlrsTruck(ctx, unit) {
    // M142 HIMARS / 6x6 Multiple Launch Rocket System truck:
    // armored military cab forward + elevating multi-tube rocket pod at rear.
    const lift = unit.launcherLift || 0;
    const angle = -lift * .58;

    // Elevating armored rocket launcher pod pivoted near rear deck.
    ctx.save();
    ctx.translate(-17, -13);
    ctx.rotate(angle);
    poly(ctx, "#201e2e", [-14, -13, 18, -13, 19, 1, -14, 1]);
    rect(ctx, -12, -11, 29, 11, "#696e5a");
    rect(ctx, -12, -11, 29, 2, "#a39f80");
    rect(ctx, -12, -3, 29, 2, "#464b46");
    // 6 visible rocket launch tube ports at front face of pod.
    rect(ctx, 13, -10, 4, 9, "#242230");
    for (let row = 0; row < 3; row++) {
      rect(ctx, 14, -9 + row * 3, 2, 2, unit.attack ? "#ffb36b" : "#5e5766");
    }
    rect(ctx, -9, -8, 16, 1, "#3f4440");
    rect(ctx, -9, -5, 16, 1, "#3f4440");
    ctx.restore();

    // Hydraulic lift strut when elevated.
    if (lift > .05) {
      stroke(ctx, "#9c9489", [-7, -10, -4, -12 - Math.round(lift * 9)], 2);
    }

    // Heavy 6x6 chassis & armored forward cab.
    poly(ctx, "#1e1b2d", [-32, -4, -32, -13, 6, -13, 9, -23, 23, -23, 29, -15, 32, -13, 32, -4, 24, -3, -30, -3]);
    rect(ctx, -30, -11, 59, 6, "#494d48");
    rect(ctx, -29, -11, 36, 2, "#7e806b");
    poly(ctx, "#6d705c", [8, -7, 10, -21, 22, -21, 27, -14, 30, -12, 30, -7]);
    rect(ctx, 10, -21, 12, 2, "#a8a182");
    poly(ctx, "#3c4354", [13, -19, 21, -19, 25, -14, 13, -14]);
    rect(ctx, 15, -18, 5, 1, "#9ca8b0");
    rect(ctx, 28, -11, 4, 2, "#ffe6ad");
    rect(ctx, -31, -10, 3, 2, "#dc7873");
    for (const axle of [-23, -10, 21]) roadWheel(ctx, axle, true);
  }

  function riotApc(ctx, unit, flash) {
    // Heavy police riot armored truck with V-shaped ram plow & roof water cannon turret.
    poly(ctx, "#191729", [-28, -4, -28, -23, 8, -23, 12, -19, 21, -17, 27, -11, 31, -4, 22, -3, -26, -3]);
    poly(ctx, "#363b54", [-26, -6, -26, -21, 7, -21, 11, -17, 20, -15, 25, -10, 25, -6]);
    rect(ctx, -25, -21, 33, 2, "#7c839e");
    rect(ctx, -25, -10, 50, 3, "#5474a6");
    rect(ctx, -25, -7, 50, 2, "#ded6de");

    // Armored louvered windshield & side slits.
    poly(ctx, "#262b40", [11, -16, 19, -14, 23, -10, 11, -10]);
    for (let bar = 13; bar <= 20; bar += 3) rect(ctx, bar, -15, 1, 5, "#68708a");
    for (const wx of [-19, -9, 1]) rect(ctx, wx, -17, 6, 4, "#24283c");

    // Heavy front steel ramming plow / bullbar.
    poly(ctx, "#232032", [24, -12, 31, -10, 32, -4, 24, -4]);
    rect(ctx, 26, -10, 4, 2, "#959aad");
    rect(ctx, 23, -9, 3, 2, "#ffeaad");
    rect(ctx, -27, -9, 3, 2, "#f07684");

    // Flashing red/blue riot lightbar.
    rect(ctx, -18, -26, 14, 3, "#252138");
    rect(ctx, -17, -25, 6, 2, flash ? "#ff6884" : "#8f4a66");
    rect(ctx, -10, -25, 6, 2, flash ? "#4f6095" : "#84c6ff");

    // Roof-mounted high-pressure water cannon turret.
    rect(ctx, 2, -26, 8, 5, "#2b2f45");
    rect(ctx, 4, -26, 5, 2, "#8994ad");
    stroke(ctx, "#3b445c", [8, -24, 18, -27], 3);
    stroke(ctx, "#9db4c4", [9, -25, 17, -28], 1);
    if (unit.attack?.kind === "waterJet") {
      rect(ctx, 17, -29, 4, 3, "#d8f4fa");
    }

    roadWheel(ctx, -17, true);
    roadWheel(ctx, 15, true);
  }

  function roadblock(ctx, rb, x, y, time) {
    const blink = Math.floor(time * 5 + rb.seed) % 2 === 0;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));

    // Spike strip on asphalt ahead of the barricade.
    rect(ctx, -22, -1, 44, 2, "#241e30");
    for (let sx = -19; sx <= 19; sx += 5) rect(ctx, sx, -2, 2, 1, "#b4a8b5");

    // Steel A-frame legs & main yellow/black hazard police barricade board.
    stroke(ctx, "#3a3247", [-13, 0, -10, -13], 2);
    stroke(ctx, "#3a3247", [13, 0, 10, -13], 2);
    rect(ctx, -16, -13, 32, 7, "#20192b");
    rect(ctx, -15, -12, 30, 5, "#e6ae53");
    for (let sx = -14; sx < 14; sx += 6) {
      poly(ctx, "#261f33", [sx, -12, sx + 3, -12, sx + 1, -7, sx - 2, -7]);
    }
    rect(ctx, -15, -12, 30, 1, "#ffe19e");

    // Flashing amber hazard beacon on top of barricade.
    rect(ctx, -2, -17, 4, 4, "#352a3f");
    rect(ctx, -1, -16, 2, 3, blink ? "#ffd66b" : "#9c5e42");
    if (blink) {
      ctx.globalAlpha = .24;
      rect(ctx, -5, -20, 10, 8, "#ffca63");
      ctx.globalAlpha = 1;
    }

    // Flanking orange reflective traffic cones.
    for (const cx of [-21, 21]) {
      rect(ctx, cx - 3, -2, 6, 2, "#261f32");
      poly(ctx, "#e66c45", [cx - 3, -2, cx - 1, -9, cx + 1, -9, cx + 3, -2]);
      rect(ctx, cx - 1, -6, 3, 2, "#f5e9dc");
    }
    ctx.restore();
  }

  function enemy(ctx, unit, x, y, time) {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (unit.crashing) {
      const phase = unit.spinPhase || 0;
      const yaw = Math.cos(phase);
      const sign = yaw >= 0 ? 1 : -1;
      const mirror = sign * (.18 + .82 * Math.abs(yaw));
      const tilt = Math.sin(phase * 1.15) * .18 + Math.min(.26, (unit.age || 0) * .2);
      ctx.rotate(tilt * sign);
      ctx.scale(unit.dir * mirror, 1);
    } else {
      if (unit.launch) {
        const pivot = unit.altitude ? 0 : unit.height / 2;
        ctx.translate(0, -pivot);
        ctx.rotate(unit.launch.angle);
        ctx.translate(0, pivot);
      } else if (unit.roadTilt) {
        ctx.rotate(unit.roadTilt);
      }
      ctx.scale(unit.dir, 1);
    }
    const flash = Math.floor(time * 9) % 2 === 0;
    if (unit.type === "police") {
      policeCruiser(ctx, flash);
    } else if (unit.type === "policeBoat") {
      policeBoat(ctx, flash);
    } else if (unit.type === "motorboat") {
      motorboat(ctx);
    } else if (unit.type === "fishingBoat") {
      fishingBoat(ctx);
    } else if (unit.type === "ambulance") {
      ambulance(ctx, unit, flash);
    } else if (unit.type === "newsHeli") {
      newsHelicopter(ctx, unit, time, flash);
    } else if (unit.civilian) {
      civilianCar(ctx, unit.type);
    } else if (unit.type === "swat") {
      swatVan(ctx, unit, flash);
    } else if (unit.type === "riotApc") {
      riotApc(ctx, unit, flash);
    } else if (unit.type === "mlrs") {
      mlrsTruck(ctx, unit);
    } else if (unit.type === "troopTruck") {
      troopTruck(ctx, unit);
    } else if (unit.type === "tank") {
      const recoil = cannonRecoil(unit);
      poly(ctx, "#262436", [-24, -5, -20, -12, 16, -12, 22, -7, 18, -1, -20, -1]);
      rect(ctx, -17, -8, 33, 4, "#555067");
      for (let i = -15; i < 17; i += 6) rect(ctx, i, -7, 3, 3, "#8a7887");
      poly(ctx, "#615565", [-20, -11, -15, -17, 10, -17, 20, -12, 17, -9, -16, -9]);
      poly(ctx, "#95827e", [-12, -16, -8, -22, 7, -22, 13, -16]);
      rect(ctx, 5 - recoil, -21, 28, 5, "#2b2738");
      rect(ctx, 11 - recoil, -20, 22, 2, "#967d7f");
      rect(ctx, 29 - recoil, -22, 5, 6, "#554458");
      rect(ctx, 32 - recoil, -21, 2, 3, unit.attack?.kind === "shell" ? "#ffc17c" : "#251d32");
      rect(ctx, -17, -16, 5, 2, "#c47768");
    } else if (unit.type === "infantry" || unit.type === "officer") {
      const officer = unit.type === "officer";
      const crouch = unit.inCover ? 3 : 0;
      const rappelling = Boolean(unit.rappel);
      const leg = unit.roof || unit.inCover || rappelling ? 0 : Math.round(Math.sin(time * 13 + unit.seed) * 3);
      if (rappelling) {
        rect(ctx, -2, -5, 3, 5, "#242137");
        rect(ctx, 2, -6, 3, 4, "#393246");
      } else if (unit.inCover) {
        rect(ctx, -4, -3, 4, 3, "#242137");
        rect(ctx, 1, -4, 3, 4, "#393246");
      } else {
        rect(ctx, -3 - leg, -5, 3, 5, "#242137");
        rect(ctx, 1 + leg, -5, 3, 5, "#393246");
      }
      rect(ctx, -4, -13 + crouch, 8, 8, officer ? "#4e5270" : "#6c5e67");
      rect(ctx, -2, -18 + crouch, 6, 6, officer ? "#343b57" : "#333247");
      rect(ctx, 1, -16 + crouch, 4, 2, "#c59186");
      if (officer) rect(ctx, -1, -15 + crouch, 5, 1, "#9eacd0");
      if (rappelling) {
        stroke(ctx, officer ? "#343b57" : "#4b4b49", [-1, -12, 0, -21], 2);
        rect(ctx, -1, -22, 3, 2, "#c59186");
      } else if (unit.attack?.kind === "rpg" || unit.flash?.kind === "rpg") {
        rect(ctx, -8, -16 + crouch, 20, 4, "#283040");
        rect(ctx, -8, -16 + crouch, 18, 1, "#bdb591");
        rect(ctx, 10, -17 + crouch, 4, 5, "#657161");
      } else {
        if (unit.roofRocket) stroke(ctx, "#758273", [-6, -15, -2, -12, 2, -5], 2.3);
        rect(ctx, 1, -11 + crouch, 9, 2, "#272436");
      }
    } else if (unit.type === "jet") {
      fighterJet(ctx, unit, time, flash);
    } else if (unit.type === "gunship") {
      attackGunship(ctx, unit, time, flash);
    } else if (unit.type === "blackHawk") {
      blackHawk(ctx, unit, time, flash);
    } else {
      policeHelicopter(ctx, unit, time, flash);
    }
    ctx.restore();
    if (unit.attack?.kind === "rpg") {
      rect(ctx, x - 8, y - 28, 16, 9, "#452337");
      sign(ctx, "RPG", x, y - 26, 1, "#ffd998");
    }
    if (unit.crashing) {
      const offset = Math.cos(unit.spinPhase || 0) * unit.dir;
      fire(ctx, x - offset * 14, y - 3, 9, time, unit.seed + 3);
      fire(ctx, x + offset * 4, y - 2, 11, time, unit.seed);
    }
  }

  function cannonRecoil(unit) {
    return unit.flash?.kind === "shell" ? Math.round(unit.flash.life * 26) : 0;
  }

  function weaponOrigin(unit, kind) {
    let forward = unit.halfWidth - 3;
    let down = unit.inCover ? -6 : -8;
    if (kind === "shell") {
      forward = 34 - cannonRecoil(unit);
      down = -19;
    } else if (kind === "autocannon") {
      forward = 19;
      down = 1;
    } else if (kind === "guided") {
      forward = 12;
      down = 7;
    } else if (kind === "missile") {
      forward = 14;
      down = 7;
    } else if (kind === "rpg") {
      forward = 13;
      down = -14;
    } else if (kind === "roofRifle") {
      forward = 10;
      down = -10;
    } else if (kind === "boatGun") {
      forward = 22;
      down = -12;
    } else if (kind === "mlrsRocket") {
      forward = -6;
      down = -26;
    } else if (kind === "waterJet") {
      forward = 19;
      down = -27;
    } else if (kind === "blackHawkGun") {
      forward = 18;
      down = 2;
    } else if (kind === "minigun" || kind === "heliGun") {
      forward = kind === "minigun" ? 27 : 18;
      down = kind === "minigun" ? 5 : 3;
    }
    const tilt = unit.roadTilt || 0;
    const ahead = unit.dir * forward;
    return {
      x: unit.x + ahead * Math.cos(tilt) - down * Math.sin(tilt),
      y: unit.y + ahead * Math.sin(tilt) + down * Math.cos(tilt)
    };
  }

  function enemyFlash(ctx, unit, camera) {
    const { kind, angle, life, duration } = unit.flash;
    const { x, y } = weaponOrigin(unit, kind);
    const lengths = { sidearm: 4, roofRifle: 7, heliGun: 8, blackHawkGun: 11, boatGun: 9, autocannon: 11, minigun: 15, shell: 25, missile: 14, mlrsRocket: 15, guided: 14, rpg: 16, waterJet: 6 };
    const size = lengths[kind] * (.65 + life / duration * .35);
    ctx.save();
    ctx.translate(x - camera, y);
    ctx.rotate(angle);
    ctx.globalAlpha = Math.min(1, life / duration * 2.4);
    if (kind === "waterJet") {
      poly(ctx, "#8fd1e0", [-2, 0, size, -3, size * 1.4, 0, size, 3]);
      poly(ctx, "#eefaff", [0, -1, size, 0, 0, 1]);
      ctx.restore();
      return;
    }
    poly(ctx, kind === "autocannon" ? "#a2b8ff" : "#ff974f", [
      -size * .29, 0, size * .1, -size * .36, size * .38, -size * .15, size, 0,
      size * .39, size * .14, size * .1, size * .33
    ]);
    poly(ctx, "#fff4c7", [0, -size * .16, size * .67, 0, 0, size * .18, -size * .17, 0]);
    ctx.restore();
  }

  function enemyProjectile(ctx, shot, x, y) {
    if (shot.kind === "guided" || shot.kind === "missile" || shot.kind === "rpg" || shot.kind === "mlrsRocket") {
      missile(ctx, shot, x, y, true);
      return;
    }
    if (shot.kind === "waterJet") {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(shot.vy, shot.vx));
      poly(ctx, "#6db4c9", [-10, -2, 4, -2, 7, 0, 4, 2, -10, 2]);
      rect(ctx, -7, -1, 11, 2, "#e4f8fc");
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(shot.vy, shot.vx));
    if (shot.kind === "shell") {
      poly(ctx, "#973e48", [-22, 0, -6, -3, 5, -2, 9, 0, 5, 2, -6, 3]);
      poly(ctx, "#ffb065", [-16, 0, -6, -2, 6, -2, 8, 0, 5, 2, -5, 2]);
      rect(ctx, 0, -1, 7, 2, "#fff4c4");
    } else {
      const { length, width, edge, core } = tracerArt[shot.kind];
      poly(ctx, edge, [-length, 0, -length * .2, -width, 3, -width, 4, 0, 3, width, -length * .2, width]);
      rect(ctx, -length * .64, -1, length * .64 + 2, 1, core);
    }
    ctx.restore();
  }

  function lockTarget(ctx, x, y, progress, source) {
    const size = 35 - Math.round(progress * 12);
    const color = progress >= .76 ? "#ff728f" : "#ffcf8c";
    ctx.save();
    if (source) {
      ctx.setLineDash([4, 6]);
      stroke(ctx, "#ffc89b85", [source.x, source.y, x, y]);
      ctx.setLineDash([]);
    }
    ctx.translate(Math.round(x), Math.round(y));
    for (const dirX of [-1, 1]) {
      for (const dirY of [-1, 1]) {
        rect(ctx, dirX * size - (dirX > 0 ? 10 : 0), dirY * size, 11, 2, color);
        rect(ctx, dirX * size, dirY * size - (dirY > 0 ? 10 : 0), 2, 11, color);
      }
    }
    for (let i = 0; i < 5; i++) {
      rect(ctx, -14 + i * 6, -size - 7, 4, 2, progress >= (i + 1) / 5 ? color : "#7f554e");
    }
    ctx.restore();
  }

  function missile(ctx, shot, x, y, hostile = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.atan2(shot.vy, shot.vx));
    poly(ctx, "#3a2638", [-6, -3, 5, -3, 9, 0, 5, 3, -6, 3]);
    const rocket = shot.kind === "rpg";
    rect(ctx, -6, -2, 10, 3, rocket ? "#afd4a4" : hostile ? "#ffe0a0" : "#dac1b8");
    rect(ctx, 3, -2, 3, 4, rocket ? "#d6e7a0" : hostile ? "#f95169" : "#eb6e65");
    poly(ctx, "#ff793c", [-6, -2, -13, -3, -20, 0, -13, 2, -6, 2]);
    rect(ctx, -14, -1, 8, 2, "#ffe1a1");
    ctx.restore();
  }

  function icon(canvas, name, color) {
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.scale(size / 24, size / 24);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (name === "mech") {
      poly(ctx, color, [-9, -9, -6, -9, -6, -6, 6, -6, 6, -9, 9, -9, 9, -4, 11, -4, 11, 5,
        7, 5, 7, 8, 3, 8, 3, 10, -3, 10, -3, 8, -7, 8, -7, 5, -11, 5, -11, -4, -9, -4]);
      rect(ctx, -7, -2, 5, 2, "#ff8296");
      rect(ctx, 2, -2, 5, 2, "#ff8296");
      rect(ctx, -2, 4, 4, 2, "#ff5575");
    } else if (name === "blast") {
      poly(ctx, color, [0, -10, 2, -4, 8, -7, 5, -1, 10, 1, 4, 3, 6, 8, 0, 5, -4, 9,
        -4, 3, -10, 2, -5, -1, -8, -7, -2, -4]);
    } else if (name === "buildings") {
      stroke(ctx, color, [-9, 8, 9, 8, 9, -3, 3, -3, 3, 8, 3, -8, -6, -8, -6, 8], 1.5);
      rect(ctx, -4, -5, 2, 2, color);
      rect(ctx, -4, 0, 2, 2, color);
      rect(ctx, 5, 0, 2, 2, color);
    } else if (name === "alert") {
      stroke(ctx, color, [0, -9, 9, 7, -9, 7, 0, -9], 1.7);
      stroke(ctx, color, [0, -3, 0, 1], 1.7);
      rect(ctx, -1, 3, 2, 2, color);
    } else if (name === "shield") {
      stroke(ctx, color, [0, -9, 7, -6, 7, 0, 5, 4, 0, 8, -5, 4, -7, 0, -7, -6, 0, -9], 1.5);
      stroke(ctx, color, [-3, 0, -1, 2, 3, -2], 1.5);
    } else if (name === "locator") {
      stroke(ctx, color, [-8, -3, -8, -8, -3, -8], 1.5);
      stroke(ctx, color, [3, -8, 8, -8, 8, -3], 1.5);
      stroke(ctx, color, [8, 3, 8, 8, 3, 8], 1.5);
      stroke(ctx, color, [-3, 8, -8, 8, -8, 3], 1.5);
      rect(ctx, -2, -2, 4, 4, color);
    } else if (name === "pause") {
      rect(ctx, -5, -7, 3, 14, color);
      rect(ctx, 2, -7, 3, 14, color);
    } else if (name === "play") {
      poly(ctx, color, [-5, -8, 8, 0, -5, 8]);
    } else if (name === "reset") {
      ctx.beginPath();
      ctx.arc(0, 0, 7, -2.63, 2.72);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.7;
      ctx.stroke();
      stroke(ctx, color, [-7, -8, -7, -3, -2, -3], 1.7);
    } else {
      poly(ctx, color, [-9, -3, -5, -3, 0, -7, 0, 7, -5, 3, -9, 3]);
      if (name === "muted") {
        stroke(ctx, color, [3, -3, 9, 3], 1.6);
        stroke(ctx, color, [9, -3, 3, 3], 1.6);
      } else {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        for (const radius of [5, 9]) {
          ctx.beginPath();
          ctx.arc(0, 0, radius, -.66, .66);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  return { ambient, background, bridgeColumns, bridgeLift, bridgeRamp, building, buildingDebris, craneLoad, craneLoadPos, debrisChunk, enemy, enemyFlash, enemyProjectile, entrance, fire, hash, icon, lockTarget, mech, metroCar, metroViaduct, missile, nightMarketBackdrop, parkBackdrop, pedestrian, poly, powerPole, powerWire, rect, riverBack, riverFront, roadblock, roofPosts, rubble, scooter, street, streetLamp, streetSign, streetSignal, streetTree, weaponOrigin, wreck };
})();
