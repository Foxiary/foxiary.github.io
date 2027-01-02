// Tranh minh hoạ vẽ bằng canvas. Mỗi cảnh là một hàm (g, W, t) vẽ trong khung cao 600 đơn vị, rộng W.
// t là thời gian tính bằng giây, nhảy 12 lần mỗi giây như hoạt hình vẽ tay.
window.SCENES = (() => {
  const TAU = Math.PI * 2, INK = '#1d1a4a', H = 600;
  const rng = s => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x6d2b79f5 | 0) >>> 0) / 4294967296;
  const mod = (a, b) => ((a % b) + b) % b;
  const path = d => new Path2D(d);

  function sky(g, W, ...stops) {
    const k = g.createLinearGradient(0, 0, 0, H);
    stops.forEach((c, i) => k.addColorStop(i / (stops.length - 1), c));
    g.fillStyle = k; g.fillRect(0, 0, W, H);
  }
  function disc(g, x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  function glow(g, x, y, r, c) {
    const k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, c); k.addColorStop(1, 'transparent');
    g.fillStyle = k; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // Hình có nét viền mực và mảng bóng phẳng
  function cel(g, p, fill, shade, dx = 14, dy = 10, lw = 6) {
    g.save(); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = lw * 2; g.stroke(p);
    g.fillStyle = shade || fill; g.fill(p);
    if (shade) { g.clip(p); g.translate(-dx, -dy); g.fillStyle = fill; g.fill(p); }
    g.restore();
  }
  // Mây tích ba sắc độ
  function cloud(g, x, y, s, seed, [hi, mid, low]) {
    const r = rng(seed), b = [];
    for (let i = 0; i < 26; i++) {
      const u = r() * 2 - 1, top = 1 - u * u;
      b.push([x + u * 150 * s, y - r() * top * 120 * s, (22 + r() * 34 * (0.4 + top)) * s]);
    }
    const lay = (ox, oy, k, c) => { g.fillStyle = c; g.beginPath(); for (const [a, d, q] of b) { g.moveTo(a + ox + q * k, d + oy); g.arc(a + ox, d + oy, q * k, 0, TAU); } g.fill(); };
    g.save(); g.beginPath(); g.rect(x - 320 * s, y - 400 * s, 640 * s, 400 * s + 26 * s); g.clip();
    lay(0, 0, 1, low); lay(-7 * s, -12 * s, .88, mid); lay(-13 * s, -24 * s, .7, hi);
    g.restore();
  }
  function stars(g, W, n, seed, t) {
    const r = rng(seed); g.fillStyle = '#fff';
    for (let i = 0; i < n; i++) { const x = r() * W, y = r() * 380, q = 1 + r() * 2.4, p = r() * 6; g.globalAlpha = .45 + .5 * Math.abs(Math.sin(t * 1.2 + p)); g.beginPath(); g.moveTo(x, y - q * 2.4); g.lineTo(x + q * .7, y); g.lineTo(x, y + q * 2.4); g.lineTo(x - q * .7, y); g.fill(); }
    g.globalAlpha = 1;
  }
  function drift(g, W, t, n, seed, draw, vx = -38, vy = 46) {
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const z = .5 + r() * .9, x = mod(r() * W + t * vx * z + Math.sin(t + i) * 14, W + 80) - 40, y = mod(r() * H + t * vy * z, H + 80) - 40;
      g.save(); g.translate(x, y); g.rotate(r() * TAU + t * (.6 + r())); g.scale(z, z * (.45 + .55 * Math.abs(Math.sin(t * 1.4 + i)))); draw(g, i); g.restore();
    }
  }
  const PETAL = path('M0-15C11-10 11 8 0 15C-11 8-11-10 0-15Z');
  const petal = (a, b) => (g, i) => { g.fillStyle = i % 3 ? a : b; g.fill(PETAL); };
  function skyline(g, W, base, seed, col, win, hmin, hmax) {
    const r = rng(seed); let x = -20;
    while (x < W + 20) {
      const w = 44 + r() * 66, h = hmin + r() * (hmax - hmin);
      g.fillStyle = col; g.fillRect(x, base - h, w + 1, h + 200);
      if (r() > .7) g.fillRect(x + w / 2 - 2, base - h - 46, 4, 46);
      if (win) for (let a = x + 9; a < x + w - 12; a += 16) for (let b = base - h + 14; b < base + 60; b += 22) if (r() > .52) { g.fillStyle = win[r() * win.length | 0]; g.fillRect(a, b, 8, 11); }
      x += w;
    }
  }
  function flower(g, x, y, r, n, rot, fill, shade, core, lw = 5) {
    g.save(); g.translate(x, y); g.rotate(rot);
    const p = new Path2D();
    for (let i = 0; i < n; i++) p.addPath(path(`M0 0C${r * .62} ${-r * .25} ${r * .52} ${-r * .95} 0 ${-r}C${-r * .52} ${-r * .95} ${-r * .62} ${-r * .25} 0 0Z`), new DOMMatrix().rotate(i * 360 / n));
    g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = lw * 2; g.stroke(p); g.fillStyle = fill; g.fill(p);
    g.strokeStyle = shade; g.lineWidth = lw * .8; for (let i = 0; i < n; i++) { g.beginPath(); g.moveTo(0, -r * .2); g.lineTo(0, -r * .62); g.stroke(); g.rotate(TAU / n); }
    disc(g, 0, 0, r * .2, core); g.restore();
  }
  function rose(g, x, y, r, a, b) {
    const p = new Path2D(); for (let i = 0; i < 7; i++) { const q = i / 7 * TAU; p.moveTo(x + Math.cos(q) * r * .55 + r * .52, y + Math.sin(q) * r * .5); p.arc(x + Math.cos(q) * r * .55, y + Math.sin(q) * r * .5, r * .52, 0, TAU); }
    cel(g, p, a, b, r * .12, r * .16, 5);
    g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); for (let i = 0; i < 46; i++) { const q = i * .3, d = r * (.06 + i * .0165); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(q) * d, y + Math.sin(q) * d * .86); } g.stroke();
  }
  function butterfly(g, x, y, s, t, col, c2) {
    g.save(); g.translate(x, y); g.rotate(-.3); g.scale(s, s); const f = .35 + .65 * Math.abs(Math.sin(t * 5));
    for (const m of [-1, 1]) { g.save(); g.scale(m * f, 1); cel(g, path('M2 0C20-52 78-62 74-22C72 0 40 8 2 4Z'), col, c2, 5, 6, 3); cel(g, path('M2 4C36 6 56 26 42 46C28 60 8 34 2 8Z'), c2, null, 0, 0, 3); g.restore(); }
    cel(g, path('M-3-14C0-20 3-14 4 0C4 18 0 28 0 28C0 28-5 18-4 0Z'), INK, null, 0, 0, 1); g.restore();
  }

  function fox(g, x, y, s, t) {
    g.save(); g.translate(x, y); g.scale(s, s);
    const blink = mod(t, 4.2) < .25, O = '#ffffff', D = '#c3ccf2', W = '#e3e9ff', TIP = '#a9b4ea'; // cáo trắng: lông trắng, bóng xanh tím
    g.save(); g.translate(40, -14); g.rotate(Math.sin(t * 1.6) * .09);
    const tail = path('M0 10C70 26 142-8 132-78C128-116 100-138 84-168C78-128 58-104 26-78C2-58-14-20 0 10Z');
    cel(g, tail, O, D, 14, 6, 5);
    g.save(); g.clip(tail); g.fillStyle = W; g.beginPath(); g.moveTo(40, -112); g.lineTo(62, -96); g.lineTo(76, -112); g.lineTo(94, -92); g.lineTo(108, -108); g.lineTo(150, -90); g.lineTo(120, -200); g.lineTo(40, -190); g.fill(); g.restore(); g.restore();
    const body = path('M-44 0C-50-44-46-84-30-112C0-128 30-108 44-78C70-52 76-20 66 0Z');
    cel(g, body, O, D, 12, 4, 5);
    g.save(); g.clip(body); g.fillStyle = W; g.beginPath(); g.moveTo(-60, -120); g.lineTo(-12, -112); g.lineTo(-18, -84); g.lineTo(-24, -88); g.lineTo(-22, -58); g.lineTo(-32, -62); g.lineTo(-34, -34); g.lineTo(-60, -40); g.fill();
    g.restore();
    g.strokeStyle = INK; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(24, -4); g.bezierCurveTo(6, -30, 20, -56, 42, -54); g.stroke();
    cel(g, path('M-48 2C-52-16-44-26-34-24C-22-24-16-12-18 2Z'), O, null, 0, 0, 3);
    g.save(); g.translate(-22, -118); g.rotate(Math.sin(t * .8) * .04); g.translate(22, 118);
    const ear2 = path('M-12-172C-6-196 8-214 20-222C28-200 28-174 20-152Z'); cel(g, ear2, O, D, 6, 0, 5); g.fillStyle = TIP; g.fill(path('M8-196C14-206 18-214 20-222C26-206 26-196 25-186Z'));
    const head = path('M-98-128C-84-144-74-156-64-164C-66-186-62-208-54-222C-38-210-26-194-20-178C6-178 26-160 26-138C26-112 0-96-26-98C-54-98-80-112-98-128Z');
    cel(g, head, O, D, 6, 10, 5);
    g.save(); g.clip(head); g.fillStyle = W; g.beginPath(); g.moveTo(-104, -134); g.bezierCurveTo(-76, -136, -60, -124, -42, -128); g.bezierCurveTo(-24, -142, 0, -134, 30, -122); g.lineTo(20, -80); g.lineTo(-104, -80); g.fill();
    g.fillStyle = TIP; g.fill(path('M-64-196C-62-208-58-216-54-222C-46-216-40-210-34-202Z')); g.restore();
    g.fillStyle = '#ffb9d3'; g.fill(path('M-52-172C-54-186-52-196-50-200C-42-192-36-184-32-176Z'));
    disc(g, -96, -128, 6.5, INK);
    g.strokeStyle = INK; g.lineWidth = 5; g.beginPath();
    if (blink) { g.moveTo(-60, -140); g.quadraticCurveTo(-50, -134, -40, -140); g.stroke(); }
    else { g.fillStyle = INK; g.beginPath(); g.ellipse(-50, -143, 7, 11, 0, 0, TAU); g.fill(); disc(g, -53, -148, 3, '#fff'); }
    g.globalAlpha = .75; g.fillStyle = '#ff7fae'; g.beginPath(); g.ellipse(-26, -124, 10, 6, 0, 0, TAU); g.fill();
    g.restore(); g.restore();
  }

  // những thứ bay phía trước ảnh bìa (cánh hoa, mưa, ánh đèn...), vẽ trên canvas riêng
  window.FRONT = {
    hana(g, W, t) { drift(g, W, t, 22, 12, petal('#ff9d5c', '#ffd98a')); },
    reine(g, W, t) { drift(g, W, t, 14, 8, petal('#ff8fb0', '#fff')); },
    matsu(g, W, t) { drift(g, W, t, 18, 9, petal('#fff', '#d9e4ff')); },
    kami(g, W, t) { drift(g, W, t, 14, 19, petal('#fff', '#ff8f7a')); },
    virche(g, W, t) { drift(g, W, t, 14, 29, petal('#17112e', '#ff86a8')); },
    magia(g, W, t) { drift(g, W, t, 16, 61, (k, i) => { k.fillStyle = ['#ff8fe6', '#ffffff', '#7fe3f5'][i % 3]; k.beginPath(); k.moveTo(0, -17); k.lineTo(11, 0); k.lineTo(0, 17); k.lineTo(-11, 0); k.fill(); }, -22, 30); },
    persona(g, W, t) { // màn nhung, diềm và hoa hồng ôm lấy ảnh bìa như khung sân khấu
      const GOLD = '#ffd36b', DIM = '#c98a35', X = W * .5;
      for (const m of [0, 1]) { g.save(); if (m) { g.translate(W, 0); g.scale(-1, 1); } for (let i = 2; i >= 0; i--) { const s = Math.sin(t * .8 + i) * 3, a = i * 30 - 20; cel(g, path(`M${a} -10H${a + 46}C${a + 52} 180 ${a * .72 + 50 + s} 300 ${a * .5 + 34 + s} 372C${a * .62 + 46} 450 ${a * .8 + 52} 530 ${a * .9 + 50} 610H${a * .9 - 20}C${a * .8 - 20} 480 ${a * .5 - 10} 420 ${a * .5 - 10 + s} 372Z`), i % 2 ? '#d22a4c' : '#b81d41', '#7d1032', 9, 0, 4); } cel(g, path('M-20 360Q26 386 62 352L66 374Q28 410-20 384Z'), GOLD, DIM, 0, 6, 4); g.restore(); }
      for (let x = X - Math.ceil(X / 120) * 120 - 60; x < W + 60; x += 120) { cel(g, path(`M${x} -12H${x + 120}V30Q${x + 60} 92 ${x} 30Z`), '#c9244a', '#7d1032', 0, 12, 5); g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.moveTo(x + 3, 24); g.quadraticCurveTo(x + 60, 82, x + 117, 24); g.stroke(); }
      const r = rng(31); for (let i = 0; i * 62 < W + 60; i++) rose(g, i * 62 + r() * 18, 576 + r() * 20, 36 + r() * 12, ...(i % 3 ? ['#f0355c', '#a3153c'] : ['#fff', '#d9c6f5']));
      drift(g, W, t, 16, 47, petal('#e0284f', '#8d1233'));
    },
    alice(g, W, t) { drift(g, W, t, 12, 83, (k, i) => { const p = path('M-15-21H15V21H-15Z'); cel(k, p, i % 2 ? '#fff' : '#1b1830', null, 0, 0, 2); k.fillStyle = i % 2 ? '#ff5fa8' : '#fff'; k.fill(path('M0 10C-14-2-8-12 0-5C8-12 14-2 0 10Z')); }, -20, 26); },
    side(g, W, t) {
      const r = rng(77); for (let i = 0; i < 24; i++) { const v = 260 + r() * 500, l = 90 + r() * 260, y = 500 + r() * 90, d = i % 2 ? 1 : -1; g.fillStyle = d > 0 ? '#ff4f7d' : '#ffe9a8'; g.fillRect(mod(r() * W + d * t * v, W + l) - l, y, l, 3 + r() * 4); }
    },
    cxm(g, W, t) {
      g.strokeStyle = 'rgba(255,220,225,.4)'; g.lineWidth = 2; const r = rng(93); g.beginPath(); for (let i = 0; i < 70; i++) { const x = r() * (W + 100), y = mod(r() * H + t * 900 * (.7 + r() * .5), H + 60) - 60; g.moveTo(x, y); g.lineTo(x - 10, y + 44); } g.stroke();
    },
    ul(g, W, t) {
      if (mod(t, 2.4) < .34) { const r = rng(Math.floor(t * 12)); for (let i = 0; i < 9; i++) { g.fillStyle = ['#ff5fa8', '#7dfff0', '#fff'][i % 3]; g.globalAlpha = .8; g.fillRect(r() * W, r() * H, 60 + r() * 200, 4 + r() * 14); } g.globalAlpha = 1; }
    }
  };

  return {
    hero(g, W, t) {
      sky(g, W, '#1f63d8', '#3f93f2', '#8fd0ff', '#dff5ff');
      glow(g, W * .62, 60, 420, 'rgba(255,255,255,.55)');
      const c = ['#ffffff', '#e3f0ff', '#a9cdf6'], far = ['#cfe4fc', '#b4d3f7', '#93bdf0']; // mây sau lưng cáo ngả xanh để cáo trắng nổi lên
      cloud(g, W * .9 - mod(t * 3, 60), 430, 2.1, 7, far); cloud(g, W * .52 + t * 1.5 % 50, 440, 1.25, 21, far); cloud(g, W * .13, 450, 1.5, 33, c);
      cloud(g, mod(W * .38 + t * 7, W + 300) - 150, 130, .5, 5, ['#fff', '#f2f8ff', '#cfe4fb']);
      g.fillStyle = '#3f8fd6'; g.fillRect(0, 436, W, 60); g.fillStyle = '#d8f2ff';
      const r = rng(4); for (let i = 0; i < 46; i++) { const x = r() * W, y = 442 + r() * 40, w = 10 + r() * 34; if (Math.sin(t * 3 + i * 2) > -.1) g.fillRect(x, y, w, 2.5); }
      g.fillStyle = '#4fae8c'; g.beginPath(); g.moveTo(0, 458); g.quadraticCurveTo(W * .14, 418, W * .34, 470); g.lineTo(0, 500); g.fill();
      // dây điện
      g.strokeStyle = '#27408a'; g.lineWidth = 2.5; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-10, 214 + i * 20); g.quadraticCurveTo(W * .055, 262 + i * 18, W * .115, 236 + i * 15); g.quadraticCurveTo(W * .3, 330 + i * 9, W * .43, 322 + i * 6); g.stroke(); }
      g.fillStyle = '#27408a'; g.fillRect(W * .115 - 4, 212, 8, 280); g.fillRect(W * .115 - 34, 232, 68, 6); g.fillRect(W * .115 - 27, 250, 54, 5); g.fillRect(W * .43 - 2, 312, 4, 150); g.fillRect(W * .43 - 14, 320, 28, 3);
      // đồi cỏ
      const hill = path(`M-80 660L-80 530L0 520C${W * .25} 470 ${W * .5} 500 ${W * .66} 462C${W * .8} 430 ${W * .93} 440 ${W} 462L${W + 80} 466L${W + 80} 660Z`);
      g.fillStyle = '#58c27a'; g.fill(hill); g.save(); g.clip(hill); g.fillStyle = '#8be08c'; g.translate(0, -26); g.lineWidth = 40; g.strokeStyle = '#a6ec95'; g.stroke(hill); g.restore();
      const q = rng(9); g.lineCap = 'round'; for (let i = 0; i < W / 9; i++) { const x = q() * W, y = 505 + q() * 95, l = 12 + q() * 18; g.strokeStyle = q() > .5 ? '#3da868' : '#b9f3a0'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - l * .6, x - 7 + Math.sin(t * 2 + x * .01) * 6, y - l); g.stroke(); }
      fox(g, W * .765, 458, 1.12, t);
      drift(g, W, t, 26, 3, petal('#ffc4dc', '#ff8fbd'), -60, 34);
    },
    hana(g, W, t) {
      sky(g, W, '#3a0f3f', '#8c1d4f', '#e2553f');
      disc(g, W * .5, 250, 205, '#ffdf9e'); disc(g, W * .5 - 10, 242, 186, '#fff0c4');
    },
    reine(g, W, t) {
      sky(g, W, '#7a6cf0', '#e79bea', '#ffd0dc', '#fff0e2');
      cloud(g, W * .2, 380, 1.3, 14, ['#fff', '#ffe4f0', '#f2b7dd']); cloud(g, W * .85, 400, 1.5, 15, ['#fff', '#ffe4f0', '#f2b7dd']);
      g.fillStyle = '#8f7be0'; const b = W * .56; g.fillRect(b - 110, 300, 220, 200);
      [[-120, 220, 44], [-54, 160, 50], [30, 110, 60], [92, 210, 44]].forEach(([x, y, w]) => { g.fillRect(b + x, y, w, 300); g.beginPath(); g.moveTo(b + x - 8, y); g.lineTo(b + x + w / 2, y - w * 1.7); g.lineTo(b + x + w + 8, y); g.fill(); });
      g.fillStyle = '#fff0b8'; [[-104, 260], [-36, 210], [54, 170], [108, 260], [-36, 290], [54, 260]].forEach(([x, y]) => { g.beginPath(); g.roundRect(b + x, y, 12, 26, [6, 6, 0, 0]); g.fill(); });
      g.fillStyle = '#3c8a62'; g.fillRect(0, 500, W, 100); const r = rng(6);
      for (let i = 0; i < W / 52; i++) rose(g, i * 56 + r() * 20, 500 + r() * 26, 44 + r() * 14, ...(i % 3 ? ['#ff5f8f', '#c92a63'] : ['#fff', '#d9c6f5']));
      butterfly(g, W * .38 + Math.sin(t) * 16, 190 + Math.cos(t * 1.4) * 14, 1.15, t, '#8fe3ff', '#4f86e8'); butterfly(g, W * .8 + Math.cos(t) * 14, 130, .75, t + 1, '#ffe58f', '#ff9a4d');
    },
    matsu(g, W, t) {
      sky(g, W, '#0d1440', '#233a86', '#4f7fc0', '#9ed0dd'); stars(g, W, 60, 2, t);
      glow(g, W * .56, 220, 380, 'rgba(255,250,214,.55)'); disc(g, W * .56, 220, 150, '#fff8d6'); disc(g, W * .56 + 40, 190, 24, '#f0e3b0'); disc(g, W * .56 - 50, 260, 34, '#f0e3b0');
      const c = ['#7f9fdb', '#5b7cc4', '#3b56a0']; cloud(g, W * .1, 470, 1.4, 41, c); cloud(g, W * .95, 480, 1.5, 42, c);
      g.fillStyle = '#10163f'; g.fill(path(`M0 600L0 540L${W * .3} 520L${W * .44} 440L${W * .7} 420L${W * .76} 470L${W} 560L${W} 600Z`));
      g.save(); g.translate(W * .57, 428); g.fill(path('M-70 4L-66-40C-78-60-76-84-60-98C-52-120-40-136-28-150L-44-206L-22-184L-6-196L-6-168C6-150 12-126 14-104C34-84 44-50 46-22C70-34 92-22 104-2C84 2 66 6 46 4Z')); g.restore();
      g.strokeStyle = '#1d3a3a'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-10, 70); g.quadraticCurveTo(W * .16, 90, W * .3, 30); g.moveTo(W * .1, 84); g.quadraticCurveTo(W * .14, 150, W * .2, 180); g.stroke();
      [[.04, 76, 44], [.13, 108, 50], [.2, 176, 40], [.23, 58, 42], [.31, 24, 34]].forEach(([x, y, r], i) => flower(g, W * x, y, r, 5, i * .8 + Math.sin(t + i) * .05, '#fff', '#c5d4ff', '#ffe27a', 4));
    },
    kami(g, W, t) {
      sky(g, W, '#ff7a59', '#ffab5e', '#ffe09a', '#fff6d8');
      disc(g, W * .5, 330, 120, '#fffbe6'); g.save(); g.translate(W * .5, 330); g.fillStyle = 'rgba(255,255,255,.28)'; g.rotate(t * .06); for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 900, 0, .16); g.fill(); g.rotate(TAU / 14); } g.restore();
      const c = ['#fff3df', '#ffc9a8', '#f08e84']; cloud(g, W * .1, 450, 1.3, 51, c); cloud(g, W * .92, 450, 1.4, 52, c);
      g.fillStyle = '#7a3b6e'; g.fillRect(0, 474, W, 130); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#d9a7b0' : '#f3cdc4'; const y = 474 + i * 21, k = 70 + i * 26; g.fillRect(W * .5 - k, y, k * 2, 21); }
      const x = W * .5, R = '#f0392f', S = '#a81f33';
      [[-172, -140], [140, 172]].forEach(([a, b], i) => cel(g, path(`M${x + a + (i ? 0 : 6)} 196L${x + b + (i ? -6 : 0)} 196L${x + b + (i ? 6 : 0)} 520L${x + a - (i ? 0 : 6)} 520Z`), R, S, 10, 0, 5));
      cel(g, path(`M${x - 206} 236H${x + 206}V264H${x - 206}Z`), R, S, 0, 9, 5); cel(g, path(`M${x - 16} 176H${x + 16}V240H${x - 16}Z`), '#ffe08a', '#d99a3a', 6, 0, 5);
      cel(g, path(`M${x - 262} 128Q${x} 170 ${x + 262} 128L${x + 246} 176Q${x} 208 ${x - 246} 176Z`), R, S, 0, 16, 5); cel(g, path(`M${x - 276} 106Q${x} 152 ${x + 276} 106L${x + 268} 130Q${x} 172 ${x - 268} 130Z`), '#3a2b6b', INK, 0, 8, 5);
      for (let i = 0; i < 5; i++) { const q = x - 110 + i * 55; g.save(); g.translate(q, 262); g.rotate(Math.sin(t * 2 + i) * .1); cel(g, path('M-9 0H9L15 22H-1L7 46H-13L-7 22H-17Z'), '#fff', '#e0d8f5', 3, 3, 3); g.restore(); }
    },
    mono(g, W, t) {
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#d9d8e6'; for (let y = 0; y < H; y += 16) for (let x = (y / 16 % 2) * 8; x < W; x += 16) { const r = 6.5 * (1 - (x + y * .5) / (W * .8)); if (r > .6) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } }
      g.save(); g.translate(W / 2, 270); g.strokeStyle = '#111'; g.fillStyle = '#111'; g.lineWidth = 5;
      const ring = r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); };
      ring(222); ring(204); ring(128);
      g.save(); g.rotate(t * .12); for (const o of [0, Math.PI]) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = o + i / 3 * TAU; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 204, Math.sin(a) * 204); } g.stroke(); } for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; disc(g, Math.cos(a) * 204, Math.sin(a) * 204, 20, '#111'); disc(g, Math.cos(a) * 204, Math.sin(a) * 204, 12, '#fff'); } g.restore();
      g.save(); g.rotate(-t * .2); for (let i = 0; i < 36; i++) { g.fillRect(-2.5, -186, 5, i % 3 ? 12 : 28); g.rotate(TAU / 36); } g.restore();
      g.fill(path('M0-92C8-24 24-8 92 0C24 8 8 24 0 92C-8 24-24 8-92 0C-24-8-8-24 0-92Z')); g.restore();
      g.save(); g.globalCompositeOperation = 'difference'; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(W * .62, 0); g.lineTo(W, 0); g.lineTo(W, H); g.lineTo(W * .38, H); g.fill(); g.restore();
      drift(g, W, t, 10, 23, (k, i) => { k.fillStyle = i % 2 ? '#fff' : '#111'; k.strokeStyle = i % 2 ? '#111' : '#fff'; k.lineWidth = 3; k.fill(PETAL); k.stroke(PETAL); });
    },
    virche(g, W, t) {
      sky(g, W, '#2b1a55', '#6b3a8f', '#d9729a', '#ffc99a');
      disc(g, W * .64, 392, 92, '#fff0c9'); const c = ['#f7a6b8', '#b465a4', '#6a3d8a']; cloud(g, W * .16, 400, 1.3, 61, c); cloud(g, W * .98, 396, 1, 62, c);
      g.fillStyle = '#5a3580'; g.fillRect(0, 400, W, 200); const r = rng(5); g.fillStyle = '#ffd9b0'; for (let i = 0; i < 40; i++) { const y = 406 + i * 3.4, w = 90 - i + r() * 60; if (Math.sin(t * 2.4 + i * 1.7) > -.3) g.fillRect(W * .64 - w / 2 + (r() - .5) * 40, y, w * .8, 2.6); }
      const lily = (x, y, s, k) => { g.save(); g.translate(x, y); g.rotate(Math.sin(t * .9 + k) * .035); g.strokeStyle = '#1a3a35'; g.lineWidth = 8 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(6 * s, 120, -4, 400); g.stroke();
        for (const [col, lw] of [['#ff86a8', 13], ['#17112e', 9]]) { g.strokeStyle = col; for (let i = 0; i < 11; i++) { const a = -Math.PI * (i / 10); const ca = Math.cos(a), sa = Math.sin(a); g.lineWidth = lw * s * .8; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(ca * 70 * s, sa * 60 * s, ca * 122 * s, sa * 96 * s - 24 * s, ca * 92 * s, sa * 60 * s - 74 * s); g.stroke(); } }
        g.strokeStyle = '#ffb3c8'; g.lineWidth = 2.4 * s; for (let i = 0; i < 9; i++) { const a = -Math.PI * ((i + .5) / 9); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(Math.cos(a) * 90 * s, Math.sin(a) * 60 * s, Math.cos(a) * 150 * s, Math.sin(a) * 140 * s - 20 * s); g.stroke(); disc(g, Math.cos(a) * 150 * s, Math.sin(a) * 140 * s - 20 * s, 4.5 * s, '#ffe08a'); } g.restore(); };
      lily(W * .16, 300, 1.05, 1); lily(W * .4, 420, .8, 2); lily(W * .88, 330, 1, 3);
    },
    side(g, W, t) {
      sky(g, W, '#101648', '#2f2f8f', '#8a4fc0', '#ff8fb0'); stars(g, W, 40, 8, t); g.save(); g.translate(W * .45, 130); g.rotate(-.4); g.fillStyle = '#fff3c9'; g.fill(path('M0-62A62 62 0 1 0 0 62A74 74 0 0 1 0-62Z')); g.restore();
      skyline(g, W, 450, 71, '#5a46b0', null, 120, 270); skyline(g, W, 470, 72, '#231f63', ['#ffe08a', '#ff9fc4', '#8fe3ff'], 70, 250);
      // đèn rọi: chỉ quét ở khoảng trống bên trái ảnh bìa
      g.save(); g.globalAlpha = .28; g.fillStyle = '#fff6c4'; g.translate(W - 430, 460); g.rotate(Math.sin(t * .7) * .18 - .12); g.beginPath(); g.moveTo(-6, 0); g.lineTo(-80, -560); g.lineTo(80, -560); g.lineTo(6, 0); g.fill(); g.restore();
      g.fillStyle = '#141238'; g.fillRect(0, 478, W, 122); g.fillStyle = '#3d3a86'; g.fillRect(0, 478, W, 8);
    },
    magia(g, W, t) {
      sky(g, W, '#2c1370', '#5a22b4', '#8d4fdc');
      // nền ca rô hình thoi như áo hề
      g.fillStyle = 'rgba(255,255,255,.09)'; g.beginPath();
      for (let y = 0; y < H + 90; y += 150) for (let x = 0; x < W + 90; x += 90) { g.moveTo(x, y - 75); g.lineTo(x + 45, y); g.lineTo(x, y + 75); g.lineTo(x - 45, y); }
      g.fill();
      const X = W * .5; glow(g, X, 260, 330, 'rgba(255,170,246,.5)');
      // vòng phép quay sau lưng mèo
      g.save(); g.translate(X, 262); g.strokeStyle = '#ffd9fb'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 176, 0, TAU); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, 158, 0, TAU); g.stroke();
      g.rotate(t * .12); g.lineWidth = 3; for (const a of [0, TAU / 8]) { g.save(); g.rotate(a); g.strokeRect(-112, -112, 224, 224); g.restore(); }
      for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); g.fillStyle = i % 2 ? '#7fe3f5' : '#fff'; g.beginPath(); g.moveTo(0, -188); g.lineTo(9, -174); g.lineTo(0, -160); g.lineTo(-9, -174); g.fill(); } g.restore();
      // chồng sách
      const book = (x, y, w, col, sh) => { cel(g, path(`M${x} ${y}h${w}v40h${-w}q-12-20 0-40Z`), col, sh, 0, 9, 5); g.fillStyle = '#fff6e2'; g.fillRect(x + w * .1, y + 11, w * .9 - 1, 17); g.fillStyle = '#e0cfae'; g.fillRect(x + w * .1, y + 19, w * .9 - 1, 3); };
      book(X - 142, 506, 290, '#45bcd6', '#2790ad'); book(X - 118, 460, 246, '#e85fc4', '#b9339a'); book(X - 134, 414, 262, '#3b3fc4', '#262a8f');
      // mèo trắng, cổ đeo nơ hồng và viên đá xanh
      g.save(); g.translate(X - 98, 170); g.scale(1.56, 1.56); g.lineCap = g.lineJoin = 'round';
      const sway = Math.sin(t * 1.7) * 5, tail = path(`M104 146C140 150 ${150 + sway} 118 ${134 + sway} 104C${122 + sway} 95 ${112 + sway} 108 ${121 + sway} 116`);
      g.strokeStyle = INK; g.lineWidth = 17; g.stroke(tail); g.strokeStyle = '#fff'; g.lineWidth = 10; g.stroke(tail);
      cel(g, path('M37 30L33 3L56 17Q65 14 74 17L97 3L93 30C101 42 98 57 85 65C102 82 110 116 106 154H24C20 116 28 82 45 65C32 57 29 42 37 30Z'), '#fff', '#cdc6f5', 7, 3, 3.6);
      g.fillStyle = '#ffb9e6'; g.fill(path('M39 12L52 20L42 27ZM91 12L78 20L88 27Z'));
      g.strokeStyle = INK; g.lineWidth = 3; g.beginPath();
      if (mod(t, 3.6) < .25) { g.moveTo(47, 42); g.quadraticCurveTo(52, 46, 57, 42); g.moveTo(73, 42); g.quadraticCurveTo(78, 46, 83, 42); g.stroke(); }
      else { g.fillStyle = INK; g.ellipse(52, 41, 4.4, 6.2, 0, 0, TAU); g.moveTo(82, 41); g.ellipse(78, 41, 4.4, 6.2, 0, 0, TAU); g.fill(); disc(g, 50.4, 38.4, 1.7, '#fff'); disc(g, 76.4, 38.4, 1.7, '#fff'); }
      g.lineWidth = 2.4; g.beginPath(); g.moveTo(60, 52); g.quadraticCurveTo(62.5, 55.5, 65, 52); g.quadraticCurveTo(67.5, 55.5, 70, 52); g.stroke();
      cel(g, path('M45 69Q65 80 85 69L87 78Q65 90 43 78Z'), '#ff5fd0', null, 0, 0, 2.2); cel(g, path('M65 80L74 92L65 104L56 92Z'), '#45d6ee', '#2399b5', 4, 2, 2.2);
      g.beginPath(); g.moveTo(65, 124); g.lineTo(65, 152); g.stroke(); g.restore();
      const r = rng(23); for (let i = 0; i < 16; i++) { const x = r() * W, y = 40 + r() * 420, q = (5 + r() * 9) * (.5 + .5 * Math.abs(Math.sin(t * 1.6 + i * 2))); g.fillStyle = i % 3 ? '#fff' : '#ffe27a'; g.beginPath(); g.moveTo(x, y - q * 1.7); g.quadraticCurveTo(x, y, x + q, y); g.quadraticCurveTo(x, y, x, y + q * 1.7); g.quadraticCurveTo(x, y, x - q, y); g.quadraticCurveTo(x, y, x, y - q * 1.7); g.fill(); }
    },
    persona(g, W, t) {
      sky(g, W, '#1c0820', '#4d0f35', '#a52447', '#f0875f'); const X = W * .5, GOLD = '#ffd36b', DIM = '#c98a35';
      glow(g, X, 210, 360, 'rgba(255,214,140,.6)');
      // hai tầng lô khán giả
      for (const [y, k] of [[300, 1], [392, 1.12]]) { g.fillStyle = '#3a0d2c'; g.fillRect(0, y, W, 62); g.fillStyle = '#ffc97a'; for (let x = X % 74 - 74; x < W + 40; x += 74) { g.beginPath(); g.roundRect(x + 14, y - 54 * k, 46, 54 * k, [23, 23, 0, 0]); g.fill(); } g.fillStyle = '#7a1b3c'; g.fillRect(0, y, W, 30); g.fillStyle = GOLD; g.fillRect(0, y, W, 5); g.fillRect(0, y + 28, W, 3); }
      // đèn chùm đung đưa
      g.save(); g.translate(X, -20); g.rotate(Math.sin(t * .9) * .05); g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 96); g.stroke(); g.strokeStyle = GOLD; g.lineWidth = 4; g.stroke();
      for (const [y, w, n] of [[112, 62, 4], [164, 118, 6], [222, 172, 8]]) {
        cel(g, path(`M${-w} ${y}Q0 ${y + 34} ${w} ${y}L${w - 8} ${y + 18}Q0 ${y + 52} ${8 - w} ${y + 18}Z`), GOLD, DIM, 0, 8, 4);
        for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1, x = u * (w - 7), b = y + 17 * (1 - u * u); g.fillStyle = '#fff6e2'; g.fillRect(x - 3, b - 22, 6, 22); const f = 7 + Math.sin(t * 7 + i * 2 + y) * 1.5; glow(g, x, b - 30, 22, 'rgba(255,236,170,.9)'); g.fillStyle = '#fff3b8'; g.beginPath(); g.ellipse(x, b - 30, 4, f, 0, 0, TAU); g.fill(); g.fillStyle = '#ffe9c2'; g.beginPath(); g.moveTo(x, b + 22); g.lineTo(x + 5, b + 33); g.lineTo(x, b + 46); g.lineTo(x - 5, b + 33); g.fill(); }
      }
      g.restore();
      // sàn diễn
      g.fillStyle = '#2a0a22'; g.fillRect(0, 486, W, 114); g.fillStyle = '#6d2436'; g.fillRect(0, 486, W, 12);
      // mặt nạ trắng
      g.save(); g.translate(X, 424 + Math.sin(t * 1.3) * 6); g.rotate(-.16 + Math.sin(t * .7) * .03); g.scale(1.25, 1.25);
      cel(g, path('M-92-34C-60-62-26-52 0-38C26-52 60-62 92-34C98 2 78 38 46 42C22 44 12 22 0 20C-12 22-22 44-46 42C-78 38-98 2-92-34Z'), '#fff', '#cfc6ea', 6, 8, 5);
      g.fillStyle = INK; for (const m of [-1, 1]) { g.save(); g.scale(m, 1); g.fill(path('M16-4C30-24 58-26 72-10C62 8 32 12 16-4Z')); g.restore(); } g.restore();
    },
    alice(g, W, t) {
      sky(g, W, '#ff9fc9', '#ffc8df', '#fff1f6'); const c = ['#fff', '#ffe9f3', '#f5b2d2']; cloud(g, W * .06, 330, 1.2, 81, c); cloud(g, W * .97, 340, 1.3, 82, c);
      const hz = 390, vx = W / 2; g.fillStyle = '#fff'; g.fillRect(0, hz, W, 220); g.fillStyle = '#1b1830';
      for (let j = 0; j < 9; j++) { const y0 = hz + 210 * (j / 9) ** 1.9, y1 = hz + 210 * ((j + 1) / 9) ** 1.9; for (let i = -16; i < 16; i++) if ((i + j) & 1) { const f = y => .16 + (y - hz) / 210 * 1.5, a = i * 90, b = a + 90; g.beginPath(); g.moveTo(vx + a * f(y0), y0); g.lineTo(vx + b * f(y0), y0); g.lineTo(vx + b * f(y1), y1); g.lineTo(vx + a * f(y1), y1); g.fill(); } }
      g.save(); g.translate(W * .5, 236 + Math.sin(t * 1.2) * 8); g.rotate(-.12); const o = new Path2D(); o.arc(0, 0, 158, 0, TAU); g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.arc(0, -184, 26, 0, TAU); g.stroke(); g.strokeStyle = '#ffd36b'; g.lineWidth = 12; g.stroke(); cel(g, o, '#ffd36b', '#d98f3a', 8, 10, 6);
      disc(g, 0, 0, 130, INK); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 124, Math.PI / 2, -Math.PI / 2); g.fill();
      for (let i = 0; i < 12; i++) { g.save(); g.rotate(i / 12 * TAU); g.fillStyle = i > 5 || i === 0 ? INK : '#fff'; g.fillRect(-4, -112, 8, i % 3 ? 16 : 28); g.restore(); }
      for (const [a, l, w] of [[t * .1 + 5, 62, 13], [Math.floor(t) * TAU / 60 * 5, 96, 8]]) { g.save(); g.rotate(a); g.fillStyle = '#ff5fa8'; g.beginPath(); g.moveTo(-w, 0); g.lineTo(0, -l); g.lineTo(w, 0); g.lineTo(0, 16); g.fill(); g.restore(); } disc(g, 0, 0, 10, '#ffd36b'); g.restore();
    },
    cxm(g, W, t) {
      sky(g, W, '#170d22', '#521433', '#b3203f', '#ff7a5e'); skyline(g, W, 470, 91, '#6d1836', null, 160, 330); skyline(g, W, 520, 92, '#1f0f26', ['#ffb36b', '#ff5f6d'], 60, 230);
      g.fillStyle = '#ff3355'; g.save(); g.translate(W * .5, 270); for (const a of [.72, -.72]) { g.save(); g.rotate(a); g.fill(path('M-26-330L18-338L30 330L-14 344Z')); g.restore(); } g.restore();
      g.save(); g.translate(W * .5, 282 + Math.sin(t) * 5); g.rotate(-.1); g.scale(1, .42); const band = (col, lw, dy, a0, a1) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.arc(0, dy, 168, a0, a1); g.stroke(); };
      band(INK, 26, -30, Math.PI, TAU); band('#4a4568', 14, -30, Math.PI, TAU); g.restore();
      g.save(); g.translate(W * .5, 282 + Math.sin(t) * 5); g.rotate(-.1); cel(g, path('M-180-26C-160 66 160 66 180-26L180 26C160 124-160 124-180 26Z'), '#5a5480', '#2a2648', 0, 16, 6);
      g.fillStyle = '#ff5f7d'; for (const x of [-112, 112]) disc(g, x, 56, 7, '#ffb3c0'); cel(g, path('M-44 34H44V118H-44Z'), '#ffd36b', '#d98f3a', 8, 8, 6); g.fillStyle = INK; disc(g, 0, 68, 12, INK); g.fillRect(-5, 68, 10, 30);
      disc(g, 28, 48, 6, Math.sin(t * 6) > 0 ? '#ff3355' : '#7a1f35'); g.restore();
    },
    ul(g, W, t) {
      sky(g, W, '#0b1f4d', '#12538f', '#19b5c4', '#c8fff0'); const c = ['#e6fffb', '#9be8ec', '#4bb6cf']; cloud(g, W * .5, 400, 1.7, 95, c);
      g.strokeStyle = 'rgba(200,255,250,.75)'; g.lineWidth = 2.5; g.fillStyle = '#0f3f78'; g.fillRect(0, 400, W, 200); g.beginPath(); for (let i = -20; i <= 20; i++) { g.moveTo(W / 2 + i * 18, 400); g.lineTo(W / 2 + i * 120, 600); } for (let j = 0; j < 10; j++) { const y = 400 + 200 * ((j + mod(t * .6, 1)) / 10) ** 2; g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
      const win = (x, y, w, h, hue, draw) => { y += Math.sin(t * 1.1 + x) * 9; const p = new Path2D(); p.roundRect(x, y, w, h, 10); g.save(); g.translate(12, 12); g.fillStyle = 'rgba(8,20,60,.35)'; g.fill(p); g.restore(); cel(g, p, '#fbfdff', null, 0, 0, 4); g.save(); g.clip(p); g.fillStyle = hue; g.fillRect(x, y, w, 30); for (let i = 0; i < 3; i++) disc(g, x + w - 18 - i * 20, y + 15, 6, '#fff'); g.translate(x, y + 30); draw(w, h - 30); g.restore(); };
      const bars = n => w => { for (let i = 0; i < n; i++) { g.fillStyle = i === 1 ? '#ff5fa8' : '#b9c6ea'; g.fillRect(18, 18 + i * 24, (w - 36) * [.9, .5, .75, .6][i], 11); } };
      const m = W / 2; win(m - 250, 90, 190, 140, '#ff5fa8', bars(3)); win(m + 70, 70, 200, 170, '#7b6cff', bars(4));
      win(m - 130, 190, 260, 190, '#22c7c0', (w, h) => { g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; const e = mod(t, 3) < .2; for (const x of [85, 175]) { g.beginPath(); g.moveTo(x, e ? 62 : 48); g.lineTo(x, e ? 62 : 74); g.stroke(); } g.beginPath(); g.arc(130, 88, 24, .3, Math.PI - .3); g.stroke(); disc(g, 60, 98, 11, '#ffb0cd'); disc(g, 200, 98, 11, '#ffb0cd'); });
    }
  };
})();
