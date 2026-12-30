/* THE SKY, on every page (a header with <canvas id="sky">) (12-30, the owner: "stiff"): every star has a beat of its own and drifts by its distance; the comet flies a soft curve, its two tails follow the way it came and sway, sparks stay behind it. Each picture is worked out from the time alone, so nothing piles up. */
(function () {
  var el = document.getElementById("sky"), x = el && el.getContext && el.getContext("2d"); if (!x) return;
  var TAU = Math.PI * 2, stars = [], W = 0, H = 0;
  function rnd(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }   // the same number gives the same star each time
  function mix(a, b, k) { return a + (b - a) * k; }
  function glint(cx, cy, r, turn) {
    x.save(); x.translate(cx, cy); x.rotate(turn || 0); x.beginPath(); x.moveTo(0, -r);
    for (var i = 0; i < 4; i++) { x.rotate(TAU / 8); x.lineTo(0, -r * 0.24); x.rotate(TAU / 8); x.lineTo(0, -r); }
    x.fill(); x.restore();
  }
  function plant() {
    stars = []; var n = Math.max(46, Math.min(210, Math.round(W * H / 3400)));
    for (var i = 0; i < n; i++) {
      var far = Math.pow(rnd(i + 0.3), 2.4);   // 0 = far away and small, 1 = near
      stars.push({ x: rnd(i + 11.1), y: rnd(i + 23.7), z: far, r: mix(0.55, 2.1, far), c: rnd(i + 5.5) < 0.62 ? "#f4ecd8" : rnd(i + 9.1) < 0.6 ? "#bfe3ff" : "#ffdf9c",
        a: mix(0.3, 0.8, rnd(i + 3.9)), f: mix(0.5, 2.3, rnd(i + 41.3)), g: mix(1.7, 4.6, rnd(i + 47.9)), p: rnd(i + 61.7) * TAU, w: mix(7, 21, rnd(i + 71.3)), o: rnd(i + 83.1) * 21 });
    }
  }
  function sky(t, px, py) {
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i], span = W + 40, sx = ((s.x * span - t * mix(0.7, 4.2, s.z) + px * mix(2, 16, s.z)) % span + span) % span - 20, sy = s.y * H + py * mix(1, 9, s.z);
      var tw = 0.62 + 0.26 * Math.sin(t * s.f + s.p) + 0.12 * Math.sin(t * s.g + s.p * 2.3), flash = 0;
      if (s.z > 0.16) { var q = ((t + s.o) % s.w) / 1.1; if (q < 1) flash = Math.sin(q * Math.PI); }   // now and then a near one flares up
      x.fillStyle = s.c; x.globalAlpha = Math.min(1, s.a * tw + flash * 0.5);
      x.beginPath(); x.arc(sx, sy, s.r * (1 + flash * 0.25), 0, TAU); x.fill();
      if (flash > 0.03) { x.globalAlpha = flash * 0.85; glint(sx, sy, s.r * mix(1, 5.2, flash), 0); }
    }
    var k = Math.floor(t / 10), at = (t - k * 10 - 1.5 - rnd(k + 7.7) * 6.5) / 0.85;   // a small shooting star, somewhere, every ten seconds or so
    if (at > 0 && at < 1) {
      var d = rnd(k + 1.9) < 0.5 ? -1 : 1, bx = mix(0.2, 0.8, rnd(k + 2.3)) * W, by = mix(0.04, 0.3, rnd(k + 3.1)) * H, go = 150 * at, len = 74 * Math.sin(at * Math.PI);
      var hx = bx + d * go, hy = by + go * 0.42, g = x.createLinearGradient(hx, hy, hx - d * len, hy - len * 0.42);
      g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(159,214,255,0)");
      x.globalAlpha = Math.sin(at * Math.PI); x.strokeStyle = g; x.lineWidth = 1.7; x.lineCap = "round"; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx - d * len, hy - len * 0.42); x.stroke();
    }
    x.globalAlpha = 1;
  }

  /* the comet */
  var FLY = 19, REST = 2.5, SHAPE = window.Path2D && new Path2D("M0 -27C2.6 -27 4 -24.6 5.2 -21.6L9 -12.4L19.6 -11.4C24.6 -10.9 27.6 -8.9 24.2 -5.4L15.4 2.6L18 13.6C19 18.6 17.8 21.8 12.6 19L0 11.8L-12.6 19C-17.8 21.8 -19 18.6 -18 13.6L-15.4 2.6L-24.2 -5.4C-27.6 -8.9 -24.6 -10.9 -19.6 -11.4L-9 -12.4L-5.2 -21.6C-4 -24.6 -2.6 -27 0 -27Z"),
    FOLDS = window.Path2D && new Path2D("M0 -24L0 -2L-22 -9M0 -2L-14 17M0 -2L14 17M0 -2L22 -9");
  function comet(t) {
    if (!SHAPE) return;
    var S = Math.max(0.56, Math.min(1.06, W / 1240)) * Math.max(0.55, Math.min(1, H / 330)), n = Math.floor(t / (FLY + REST)), u = t - n * (FLY + REST), LONG = 640 * S, v = (W + LONG + 160 * S) / FLY;
    var h0 = mix(0.36, 0.5, rnd(n + 4.4)), h1 = mix(0.13, 0.19, rnd(n + 8.8)), h2 = mix(0.05, 0.2, rnd(n + 6.1)), ph = rnd(n + 2.2) * TAU;   // no two flights are quite the same
    function way(s) {   // where the star is s seconds after setting out
      var q = s * v / W, X = -70 * S + s * v, base = Math.min(H, W < 720 ? 215 : 340) * ((1 - q) * (1 - q) * h0 + 2 * q * (1 - q) * h1 + q * q * h2);
      return [X, base + Math.sin(s * 1.05 + ph) * 7 * S + Math.sin(s * 0.47 + ph * 2) * 6 * S];
    }
    function ribbon(o) {   // off = to which side it leaves the star, sink = how far its end hangs away, sway = how wide it swings
      var N = 46, L = o.len * S, up = [], down = [], end;
      for (var i = 0; i <= N; i++) {
        var k = i / N, d = k * L, a = way(u - d / v), b = way(u - d / v - 0.05), dx = a[0] - b[0], dy = a[1] - b[1], m = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / m, ny = dx / m;
        var side = (o.off + o.sink * k * k + Math.sin(d / S * o.k - t * o.w + o.ph) * o.sway * Math.pow(k, 1.15) + Math.sin(d / S * o.k * 2.1 - t * o.w * 1.7 + o.ph) * o.sway * 0.28 * k) * S;
        var fat = o.fat * S * (1 - 0.5 * Math.pow(1 - k, 9)) * Math.pow(1 - k, 1.25) * (1 + 0.16 * Math.sin(d / S * 0.021 - t * 2.6 + o.ph));
        up.push([a[0] + nx * (side - fat), a[1] + ny * (side - fat)]); down.push([a[0] + nx * (side + fat), a[1] + ny * (side + fat)]); end = [a[0] + nx * side, a[1] + ny * side];
      }
      var g = x.createLinearGradient(up[0][0], up[0][1], end[0], end[1]);
      for (i = 0; i < o.c.length; i++) g.addColorStop(o.c[i][0], o.c[i][1]);
      x.fillStyle = g; x.beginPath(); x.moveTo(up[0][0], up[0][1]);
      for (i = 1; i <= N; i++) x.lineTo(up[i][0], up[i][1]);
      for (i = N; i >= 0; i--) x.lineTo(down[i][0], down[i][1]);
      x.closePath(); x.fill();
    }
    var B = "111,192,255", G = "251,208,94";
    for (var e = 0; e < 6; e++) ribbon({ len: 640 - e * 18, off: -5, sink: -8, sway: 21, k: 0.0107, w: 1.54, ph: 0.5, fat: 35 - e * 4.2, c: [[0, "rgba(" + B + ",.062)"], [0.5, "rgba(" + B + ",.030)"], [1, "rgba(" + B + ",0)"]] });   // the glow, from wide and faint to narrow
    for (e = 0; e < 5; e++) ribbon({ len: 420 - e * 10, off: 6, sink: 27, sway: 14.5, k: 0.0127, w: 1.85, ph: 2.55, fat: 24 - e * 3.2, c: [[0, "rgba(" + G + ",.058)"], [0.5, "rgba(" + G + ",.028)"], [1, "rgba(" + G + ",0)"]] });
    ribbon({ len: 500, off: -7, sink: -12, sway: 19, k: 0.0110, w: 1.6, ph: 0.7, fat: 12, c: [[0, "rgba(212,240,255,.98)"], [0.28, "rgba(124,208,251,.88)"], [0.66, "rgba(74,159,232,.42)"], [1, "rgba(58,120,216,0)"]] });
    ribbon({ len: 385, off: 6, sink: 28, sway: 14, k: 0.0130, w: 1.9, ph: 2.6, fat: 9.5, c: [[0, "rgba(255,240,191,.98)"], [0.28, "rgba(251,208,94,.9)"], [0.66, "rgba(240,166,62,.42)"], [1, "rgba(224,138,58,0)"]] });
    ribbon({ len: 560, off: -13, sink: -26, sway: 25, k: 0.0118, w: 1.9, ph: 1.7, fat: 2.6, c: [[0, "rgba(255,255,255,.75)"], [0.5, "rgba(159,214,255,.34)"], [1, "rgba(159,214,255,0)"]] });
    ribbon({ len: 460, off: -2, sink: 6, sway: 22, k: 0.0135, w: 2.2, ph: 3.6, fat: 2.1, c: [[0, "rgba(233,247,255,.6)"], [0.5, "rgba(159,214,255,.28)"], [1, "rgba(159,214,255,0)"]] });
    ribbon({ len: 340, off: 11, sink: 44, sway: 17, k: 0.0150, w: 2.3, ph: 4.4, fat: 2.0, c: [[0, "rgba(255,248,220,.7)"], [0.5, "rgba(255,223,156,.32)"], [1, "rgba(255,223,156,0)"]] });

    var every = 0.1, last = Math.floor(u / every);   // the sparks: born on the tails, then left behind
    for (var j = Math.max(0, last - 39); j <= last; j++) {
      var id = j + n * 997, born = j * every, life = mix(1.3, 3.8, rnd(id + 1.3)), age = (u - born) / life; if (age < 0 || age >= 1) continue;
      var gold = rnd(id + 2.6) < 0.45, p = way(born - mix(0.05, 1.5, rnd(id + 3.7)) * S), w = u - born;
      var qx = p[0] + mix(-14, 12, rnd(id + 5.2)) * w * S, qy = p[1] + (gold ? mix(4, 24, rnd(id + 7.1)) : mix(-26, 6, rnd(id + 7.1))) * S + mix(3, 13, rnd(id + 9.4)) * w * S + Math.sin(w * 2.4 + id) * 3 * S;
      var a = Math.pow(Math.sin(Math.PI * Math.pow(age, 0.6)), 0.8) * (0.72 + 0.28 * Math.sin(w * 11 + id)), big = mix(1.15, 2.7, rnd(id + 6.6)) * S;
      x.globalAlpha = Math.max(0, a); x.fillStyle = gold ? "#ffe3a0" : "#dcf1ff";
      if (rnd(id + 8.3) < 0.42) glint(qx, qy, big * 3.3, w * 0.7 + id); else { x.beginPath(); x.arc(qx, qy, big, 0, TAU); x.fill(); }
    }

    var hd = way(u), R = (112 + 9 * Math.sin(t * 2.1)) * S, halo = x.createRadialGradient(hd[0], hd[1], 0, hd[0], hd[1], R);
    halo.addColorStop(0, "rgba(191,230,255,.6)"); halo.addColorStop(0.2, "rgba(143,208,255,.34)"); halo.addColorStop(0.45, "rgba(111,192,255,.13)"); halo.addColorStop(0.72, "rgba(74,144,224,.04)"); halo.addColorStop(1, "rgba(74,144,224,0)");
    x.globalAlpha = 1; x.fillStyle = halo; x.beginPath(); x.arc(hd[0], hd[1], R, 0, TAU); x.fill();
    x.save(); x.translate(hd[0], hd[1]); x.rotate(0.1 + 0.2 * Math.sin(t * 1.25) + 0.05 * Math.sin(t * 2.9)); var big2 = S * (1.08 + 0.035 * Math.sin(t * 2.1)); x.scale(big2, big2);
    var body = x.createLinearGradient(0, -27, 0, 21); body.addColorStop(0, "#fff"); body.addColorStop(1, "#cfe9ff");
    x.fillStyle = body; x.fill(SHAPE); x.strokeStyle = "#fff"; x.lineWidth = 1.6; x.stroke(SHAPE); x.globalAlpha = 0.75; x.strokeStyle = "#bfe0fb"; x.lineWidth = 1.5; x.lineCap = "round"; x.stroke(FOLDS); x.restore();
    x.globalAlpha = 1;
  }

  /* tap the sky (the owner, 12-30): a star flares up under the finger and falls */
  var taps = [];
  function falls(t) {
    for (var i = taps.length - 1; i >= 0; i--) {
      var m = taps[i], w = t - m.t, S = Math.max(0.75, Math.min(1.1, W / 1100)); if (w > 2.2) { taps.splice(i, 1); continue; }
      if (w < 0.7) { var q = w / 0.7; x.globalAlpha = Math.sin(Math.PI * Math.min(1, q * 0.9 + 0.1)); x.fillStyle = "#fff"; glint(m.x, m.y, mix(4, 19, Math.sin(q * Math.PI)) * S, 0); }
      for (var j = 0; j < 9; j++) {   // little sparks, all ways
        var life = mix(0.5, 1.15, rnd(m.id + j * 3.1)), a = w / life; if (a >= 1) continue;
        var way9 = (j / 9 + rnd(m.id + j) * 0.09) * TAU, far = mix(16, 46, rnd(m.id + j * 1.7)) * S * (1 - Math.pow(1 - a, 2.4));
        x.globalAlpha = 1 - a; x.fillStyle = j % 3 ? "#dcf1ff" : "#ffe3a0"; glint(m.x + Math.cos(way9) * far, m.y + Math.sin(way9) * far + 14 * a * a * S, mix(4.6, 1.4, a) * S, j);
      }
      var f = (w - 0.18) / 1.25;   // the star falls, slowly at first
      if (f > 0 && f < 1) {
        var run = 330 * S, at = Math.pow(f, 1.55), hx = m.x + m.d * run * at, hy = m.y + run * 0.52 * at, len = Math.min(run * at, 120 * S * Math.sin(Math.PI * Math.min(1, f * 0.75 + 0.12))), g = x.createLinearGradient(hx, hy, hx - m.d * len, hy - len * 0.52);
        g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.3, m.id % 2 ? "rgba(255,223,140,.7)" : "rgba(143,208,255,.7)"); g.addColorStop(1, "rgba(111,192,255,0)");
        x.globalAlpha = Math.min(1, (1 - f) * 3.2); x.strokeStyle = g; x.lineWidth = 2.6 * S; x.lineCap = "round"; x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx - m.d * len, hy - len * 0.52); x.stroke();
        x.fillStyle = "#fff"; glint(hx, hy, 8 * S, w * 2);
      }
    }
    x.globalAlpha = 1;
  }

  /* from page to page (the owner, 12-30: "let everything carry across pages"): the sky's own time goes on in the next page of this tab, the comet with it */
  function was(fresh) { try { var q = JSON.parse(sessionStorage.getItem('sky')), gone = q ? (Date.now() - q.at) / 1000 : -1; return q && gone >= 0 && gone < 900 ? q.t + gone : fresh; } catch (e) { return fresh; } }
  window.addEventListener('pagehide', function () { try { sessionStorage.setItem('sky', JSON.stringify({ t: START + (performance.now() - t0) / 1000, at: Date.now() })); } catch (e) { } });
  /* running it: only while it is in sight; one still picture for people who asked their device for less movement */
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)"), START = was(FLY * 0.26), t0 = performance.now(), px = 0, py = 0, tx = 0, ty = 0, seen = true, on = 0, now9 = START, count = 0;
  function size() {
    var b = el.parentNode.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(b.width), h = Math.round(b.height);
    if (w === W && h === H && el.width === Math.round(w * d)) return; W = w; H = h; el.width = Math.round(w * d); el.height = Math.round(h * d); x.setTransform(d, 0, 0, d, 0, 0); plant(); still();
  }
  function paint(t) { x.clearRect(0, 0, W, H); sky(t, px, py); comet(t); falls(t); now9 = t; }
  function still() { if (calm && calm.matches) paint(FLY * 0.42); }
  function tick(now) { on = 0; if (!seen || document.hidden || (calm && calm.matches)) return; px += (tx - px) * 0.04; py += (ty - py) * 0.04; paint(START + (now - t0) / 1000); wake(); }
  function wake() { if (!on) on = requestAnimationFrame(tick); }
  window.addEventListener("resize", function () { size(); wake(); }); document.addEventListener("visibilitychange", wake);
  if (window.ResizeObserver) new ResizeObserver(size).observe(el.parentNode);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }).observe(el);
  if (calm && calm.addEventListener) calm.addEventListener("change", function () { still(); wake(); });
  if (window.matchMedia && matchMedia("(hover: hover)").matches) el.parentNode.addEventListener("pointermove", function (e) { tx = 0.5 - e.clientX / W; ty = 0.5 - e.clientY / H; }, { passive: true });
  el.parentNode.addEventListener("click", function (e) {
    if ((calm && calm.matches) || (e.target.closest && e.target.closest("a, button"))) return;
    var b = el.getBoundingClientRect(), X = e.clientX - b.left; taps.push({ x: X, y: e.clientY - b.top, t: now9, id: ++count, d: X > W * 0.62 ? -1 : X < W * 0.38 ? 1 : count % 2 ? 1 : -1 }); if (taps.length > 12) taps.shift();
  });
  size(); wake();
})();
