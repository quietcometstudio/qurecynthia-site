/* THE SKY, on every page (a header with <canvas id="sky">) (12-30, the owner: "stiff"): every star has a beat of its own and drifts by its distance; the comet flies a soft curve, its two tails follow the way it came and sway, sparks stay behind it. Each picture is worked out from the time alone, so nothing piles up. */
(function () {
  var el = document.getElementById("sky"), x = el && el.getContext && el.getContext("2d"); if (!x) return;
  var TAU = Math.PI * 2, stars = [], W = 0, H = 0;
  function rnd(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }   // the same number gives the same star each time
  function mix(a, b, k) { return a + (b - a) * k; }
  var GLINT = window.Path2D && new Path2D("M0 -1L.1697 -.1697L1 0L.1697 .1697L0 1L-.1697 .1697L-1 0L-.1697 -.1697Z");   // (one shape, drawn larger or smaller: 01-01, a picture of the sky takes half the time)
  function glint(cx, cy, r, turn) { if (!GLINT) return; x.save(); x.translate(cx, cy); if (turn) x.rotate(turn); x.scale(r, r); x.fill(GLINT); x.restore(); }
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
  var BACK = new Float64Array(66 * 4), UP = new Float64Array(94), LOW = new Float64Array(94);
  function comet(t) {
    if (!SHAPE) return;
    var S = Math.max(0.56, Math.min(1.06, W / 1240)) * Math.max(0.55, Math.min(1, H / 330)), n = Math.floor(t / (FLY + REST)), u = t - n * (FLY + REST), LONG = 640 * S, v = (W + LONG + 160 * S) / FLY;
    var h0 = mix(0.36, 0.5, rnd(n + 4.4)), h1 = mix(0.13, 0.19, rnd(n + 8.8)), h2 = mix(0.05, 0.2, rnd(n + 6.1)), ph = rnd(n + 2.2) * TAU;   // no two flights are quite the same
    function way(s) {   // where the star is s seconds after setting out
      var q = s * v / W, X = -70 * S + s * v, base = Math.min(H, W < 720 ? 215 : 340) * ((1 - q) * (1 - q) * h0 + 2 * q * (1 - q) * h1 + q * q * h2);
      return [X, base + Math.sin(s * 1.05 + ph) * 7 * S + Math.sin(s * 0.47 + ph * 2) * 6 * S];
    }
    /* the way behind the star, worked out once for all its ribbons (01-01): places and the side each one points to, from the star to 640 back */
    for (var l = 0, da = LONG / 64; l <= 65; l++) { var pa = way(u - l * da / v), pb = way(u - l * da / v - 0.05), ax = pa[0] - pb[0], ay = pa[1] - pb[1], am = Math.sqrt(ax * ax + ay * ay) || 1; BACK[l * 4] = pa[0]; BACK[l * 4 + 1] = pa[1]; BACK[l * 4 + 2] = -ay / am; BACK[l * 4 + 3] = ax / am; }
    function ribbon(o) {   // off = to which side it leaves the star, sink = how far its end hangs away, sway = how wide it swings
      var N = o.n || 46, L = o.len * S;
      for (var i = 0; i <= N; i++) {
        var k = i / N, d = k * L, q = d / da, j = q | 0, e = (q - j), c = j * 4, X = mix(BACK[c], BACK[c + 4], e), Y = mix(BACK[c + 1], BACK[c + 5], e), nx = mix(BACK[c + 2], BACK[c + 6], e), ny = mix(BACK[c + 3], BACK[c + 7], e);
        var side = (o.off + o.sink * k * k + Math.sin(d / S * o.k - t * o.w + o.ph) * o.sway * Math.pow(k, 1.15) + Math.sin(d / S * o.k * 2.1 - t * o.w * 1.7 + o.ph) * o.sway * 0.28 * k) * S;
        var fat = o.fat * S * (1 - 0.5 * Math.pow(1 - k, 9)) * Math.pow(1 - k, 1.25) * (1 + 0.16 * Math.sin(d / S * 0.021 - t * 2.6 + o.ph));
        UP[i * 2] = X + nx * (side - fat); UP[i * 2 + 1] = Y + ny * (side - fat); LOW[i * 2] = X + nx * (side + fat); LOW[i * 2 + 1] = Y + ny * (side + fat);
      }
      var g = x.createLinearGradient(UP[0], UP[1], X + nx * side, Y + ny * side);
      for (i = 0; i < o.c.length; i++) g.addColorStop(o.c[i][0], o.c[i][1]);
      x.fillStyle = g; x.beginPath(); x.moveTo(UP[0], UP[1]);
      for (i = 1; i <= N; i++) x.lineTo(UP[i * 2], UP[i * 2 + 1]);
      for (i = N; i >= 0; i--) x.lineTo(LOW[i * 2], LOW[i * 2 + 1]);
      x.closePath(); x.fill();
    }
    var B = "111,192,255", G = "251,208,94";
    for (var e = 0; e < 6; e++) ribbon({ len: 640 - e * 18, off: -5, sink: -8, sway: 21, k: 0.0107, w: 1.54, ph: 0.5, fat: 35 - e * 4.2, n: 26, c: [[0, "rgba(" + B + ",.062)"], [0.5, "rgba(" + B + ",.030)"], [1, "rgba(" + B + ",0)"]] });   // the glow, from wide and faint to narrow
    for (e = 0; e < 5; e++) ribbon({ len: 420 - e * 10, off: 6, sink: 27, sway: 14.5, k: 0.0127, w: 1.85, ph: 2.55, fat: 24 - e * 3.2, n: 22, c: [[0, "rgba(" + G + ",.058)"], [0.5, "rgba(" + G + ",.028)"], [1, "rgba(" + G + ",0)"]] });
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

  /* ---- WHAT THE SKY WEARS BESIDES: each has its own switch (extras.txt; the builder puts it on the page as window.QC) ---- */
  var QC = window.QC || {};
  function between(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function few(room, least, most) { if (W < 720) { room /= 2; least *= 1.7; } return Math.round(Math.max(least, Math.min(most, W * H / room))); }   // (on a phone the painting hides most of the sky: twice as many)

  /* THE SEASONS (the owner, 12-30): light snow, petals, fireflies, leaves. By the visitor's own date; ?season=spring in the address shows that one. Few and slow, under the words; nothing for people who asked for less movement (still() leaves them out) */
  var SEASON = !QC.seasons ? "" : (/[?&]season=(winter|spring|summer|autumn|none)\b/.exec(location.search) || ["", ["winter", "spring", "summer", "autumn"][Math.floor((new Date().getMonth() + 1) % 12 / 3)]])[1];
  var PETAL = window.Path2D && new Path2D("M0 1C-.72 .5 -.84 -.4 -.3 -.96L0 -.7L.3 -.96C.84 -.4 .72 .5 0 1Z"), BLUSH = window.Path2D && new Path2D("M0 .98C-.34 .5 -.3 .1 0 -.22C.3 .1 .34 .5 0 .98Z"),
    LEAF = window.Path2D && new Path2D("M0 -1C.34 -.78 .62 -.3 .56 .12C.5 .5 .24 .72 0 .8C-.24 .72 -.5 .5 -.56 .12C-.62 -.3 -.34 -.78 0 -1Z"), FLAKE = window.Path2D && new Path2D("M0 1V-1M.866 .5L-.866 -.5M.866 -.5L-.866 .5" + [0, 1, 2, 3, 4, 5].map(function (j) { var c = Math.cos(j * TAU / 6), s = Math.sin(j * TAU / 6), p = function (a, b) { return (a * c - b * s).toFixed(3) + " " + (a * s + b * c).toFixed(3); }; return "M" + p(-.27, -.84) + "L" + p(0, -.56) + "L" + p(.27, -.84); }).join("")), RIB = window.Path2D && new Path2D("M0 -.62L0 1.22M0 -.16L.3 -.38M0 -.16L-.3 -.38M0 .3L.32 .08M0 .3L-.32 .08"), lamp9 = null;
  /* the i-th thing that falls: a speed of its own, a new place each time it starts again at the top, faint at both ends. On a phone every second one keeps to the strips beside the painting */
  function fall(i, t, slow, fast, slant) {
    var v = mix(slow, fast, rnd(i + 0.7)), span = H + 50, s = t * v + rnd(i + 13.3) * span, k = Math.floor(s / span), y = s - k * span - 25, c = i * 0.618034 + k * 0.377 + rnd(i + k * 7.1) * 0.1; c -= Math.floor(c);
    return { x: W < 720 && i % 2 ? (c < 0.5 ? c * 56 : W - (1 - c) * 56) : c * (W + slant * H + 40) - slant * H - 20 + slant * y, y: y, a: between((y + 12) / 46) * between((H - 24 - y) / 80) };
  }
  /* fainter where the words and the painting stand: the words stay easy to read, and nothing shows through where the painting fades into the night (words: place() finds them) */
  var words = [];
  function hush(X, Y) { var k = 1; for (var i = 0; i < words.length; i++) { var r = words[i], far = Math.max(r[0] - X, X - r[2], r[1] - Y, Y - r[3]); k = Math.min(k, 0.16 + 0.84 * between(far / 30)); } return k; }
  function snow(t) {
    for (var i = 0, n = few(23000, 13, 46); i < n; i++) {
      var f = fall(i, t, 12, 27, 0.05), z = rnd(i + 3.3), X = f.x + Math.sin(t * mix(0.45, 0.9, rnd(i + 8.2)) + i) * mix(7, 17, rnd(i + 4.4));
      x.globalAlpha = f.a * mix(0.5, 0.88, z) * hush(X, f.y);
      if (!FLAKE || rnd(i + 9.9) > 0.3) { x.fillStyle = "#f4faff"; x.beginPath(); x.arc(X, f.y, mix(1.1, 2.5, z), 0, TAU); x.fill(); continue; }
      var r = mix(3.8, 5.8, z); x.save(); x.translate(X, f.y); x.rotate(t * mix(-0.35, 0.35, rnd(i + 2.2)) + i); x.scale(r, r); x.strokeStyle = "#eaf6ff"; x.lineWidth = 1 / r; x.lineCap = "round"; x.stroke(FLAKE); x.restore();   // one in three is a flake
    }
  }
  function petals(t) {
    for (var i = 0, n = few(50000, 7, 20); PETAL && i < n; i++) {
      var f = fall(i, t, 15, 27, 0.34), z = rnd(i + 3.3), b = t * mix(0.5, 0.95, rnd(i + 8.2)) + i * 2.1, r = mix(5, 7.6, z), X = f.x + Math.sin(b) * mix(10, 24, rnd(i + 4.4)), Y = f.y + Math.cos(b * 2) * 3;
      x.save(); x.globalAlpha = f.a * mix(0.66, 0.95, z) * hush(X, Y); x.translate(X, Y); x.rotate(i * 1.7 + t * mix(-0.4, 0.4, rnd(i + 2.2)) + Math.sin(b) * 0.7); x.scale(r * mix(0.42, 1, 0.5 + 0.5 * Math.cos(b * 1.3 + i)), r);
      x.fillStyle = i % 3 ? "#ffd3e2" : "#fff0f5"; x.fill(PETAL); x.globalAlpha *= 0.55; x.fillStyle = "#f29bbb"; x.fill(BLUSH); x.restore();
    }
  }
  function leaves(t) {
    for (var i = 0, n = few(62000, 6, 16); LEAF && i < n; i++) {
      var f = fall(i, t, 16, 29, 0.16), z = rnd(i + 3.3), b = t * mix(0.8, 1.25, rnd(i + 8.2)) + i * 2.1, r = mix(7.5, 10.5, z), c = [["#e8953c", "#a8561c"], ["#d9652f", "#8f3518"], ["#f0bd4e", "#b27a1e"], ["#bb4a37", "#762318"]][i % 4], X = f.x + Math.sin(b) * mix(18, 34, rnd(i + 4.4)), Y = f.y - Math.abs(Math.cos(b)) * 7;
      x.save(); x.globalAlpha = f.a * mix(0.72, 0.96, z) * hush(X, Y); x.translate(X, Y); x.rotate(i * 1.9 + Math.sin(b) * 0.85 + t * mix(-0.15, 0.15, rnd(i + 2.2))); x.scale(r * mix(0.5, 1, 0.5 + 0.5 * Math.cos(b * 0.9 + i)), r);   // it swings like a real one: to and fro, highest at the turn
      x.fillStyle = c[0]; x.fill(LEAF); x.strokeStyle = c[1]; x.lineWidth = 0.13; x.lineCap = "round"; x.stroke(RIB); x.restore();
    }
  }
  function fireflies(t) {
    if (!lamp9) { lamp9 = document.createElement("canvas"); lamp9.width = lamp9.height = 64; var y = lamp9.getContext("2d"), g = y.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(252,255,214,1)"); g.addColorStop(0.1, "rgba(236,255,150,.95)"); g.addColorStop(0.22, "rgba(206,246,104,.36)"); g.addColorStop(0.55, "rgba(170,230,80,.1)"); g.addColorStop(1, "rgba(150,220,70,0)"); y.fillStyle = g; y.fillRect(0, 0, 64, 64); }
    for (var i = 0, n = few(50000, 7, 20); i < n; i++) {
      var c = i * 0.618034 + 0.21, z = rnd(i + 3.3), w = mix(0.1, 0.2, rnd(i + 8.2)), p = rnd(i + 6.1) * TAU, on9 = Math.sin(t * mix(0.55, 1.05, rnd(i + 5.7)) + p * 3), r = mix(9, 15, z);
      if (on9 < -0.55) continue;   // they go out and come on again
      c -= Math.floor(c); var side = W < 720 && i % 2, top9 = W < 720 && !side, X = (side ? (c < 0.5 ? c * 50 : W - (1 - c) * 50) : c * W) + (Math.sin(t * w + p) * 46 + Math.sin(t * w * 2.7 + p * 2) * 15) * (side ? 0.3 : 1), Y = (top9 ? mix(0.03, 0.26, rnd(i + 23.1)) : mix(0.24, 0.9, rnd(i + 23.1))) * H + Math.sin(t * w * 1.6 + p * 1.3) * 26 + Math.cos(t * w * 3.3 + p) * 8;
      x.globalAlpha = Math.pow((on9 + 0.55) / 1.55, 1.4) * hush(X, Y); x.drawImage(lamp9, X - r, Y - r, r * 2, r * 2);
    }
  }
  function season(t) { var f = { winter: snow, spring: petals, summer: fireflies, autumn: leaves }[SEASON]; if (f) { f(t); x.globalAlpha = 1; } }

  /* PICTURES IN THE STARS (the owner, 12-30): some stars are a little brighter and stay where they are; a tap on the brightest of a picture joins it with its neighbours. A slime (never a face), a stag, a sword. Found ones stay for the visit (sessionStorage), all three
     found = all glow once. s: the stars, in a box of w x h; l: the lines; k: the star to tap; wide, slim: where it would like to be (parts of the sky; slim = a phone, there the second is in points from the top) */
  var REACH = 26, PICS = !QC.pictures ? [] : [
    { n: "slime", w: 1, h: 0.86, k: 9, wide: [0.27, 0.8], slim: [0.18, 54], s: [[0.1, 0.84], [0, 0.66], [0.07, 0.38], [0.24, 0.12], [0.48, 0.01], [0.73, 0.1], [0.92, 0.37], [1, 0.66], [0.9, 0.84], [0.3, 0.37], [0.42, 0.24]], l: [[9, 10], [9, 2], [10, 4], [2, 1], [1, 0], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 0]], not: [[9, 2], [10, 4]] },
    { n: "stag", w: 0.9, h: 1, k: 0, wide: [0.945, 0.36], slim: [0.5, 53], s: [[0.45, 0.6], [0.34, 0.63], [0.56, 0.63], [0.45, 1], [0.15, 0.58], [0.75, 0.58], [0.31, 0.41], [0.59, 0.41], [0.14, 0.27], [0.76, 0.27], [0.09, 0.02], [0.81, 0.02], [0.33, 0.13], [0.57, 0.13], [0, 0.2], [0.9, 0.2]], l: [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [0, 6], [0, 7], [6, 8], [7, 9], [8, 10], [9, 11], [6, 12], [7, 13], [8, 14], [9, 15]] },
    { n: "sword", w: 0.84, h: 0.84, k: 0, wide: [0.065, 0.34], slim: [0.82, 54], turn: 0.72, s: [[0, 0.24], [-0.2, 0.21], [0.2, 0.21], [-0.065, 0.2], [0.065, 0.2], [-0.065, -0.36], [0.065, -0.36], [0, -0.52], [0, 0.5]], l: [[0, 3], [0, 4], [3, 1], [4, 2], [3, 5], [4, 6], [5, 7], [6, 7], [0, 8]] }];
  var glow = -99;   // when all three were found
  PICS.forEach(function (p) {
    if (p.turn) { var c = Math.cos(p.turn), s = Math.sin(p.turn); p.s = p.s.map(function (q) { return [p.w / 2 + q[0] * c - q[1] * s, p.h / 2 + q[0] * s + q[1] * c]; }); }
    /* the lines go out from the star that is tapped, each as soon as the star it starts from is reached */
    var at = {}, left = p.l.slice(), long = 0; at[p.k] = 0; p.go = [];
    while (left.length) { var hit = -1; for (var i = 0; i < left.length; i++) if (left[i][0] in at && (hit < 0 || at[left[i][0]] < at[left[hit][0]])) hit = i; if (hit < 0) break; var q = left.splice(hit, 1)[0], a = p.s[q[0]], b = p.s[q[1]], far = Math.hypot(b[0] - a[0], b[1] - a[1]), e = at[q[0]] + far; p.go.push([q[0], q[1], at[q[0]], e, far]); if (!(q[1] in at) || at[q[1]] > e) at[q[1]] = e; if (e > long) long = e; }
    p.at = p.s.map(function (q, i) { return at[i] / long; }); p.go.forEach(function (q) { q[2] /= long; q[3] /= long; }); p.since = null; p.size = 0;
  });
  function seen9() { try { var l = (sessionStorage.getItem("stars") || "").split(" "); PICS.forEach(function (p) { if (l.indexOf(p.n) >= 0) p.since = -99; }); } catch (e) { } }
  function found9() { return PICS.length > 0 && PICS.every(function (p) { return p.since !== null; }); }
  /* each picture goes where it touches no word, no painting and no other picture, as near as it can to where it would like to be; on a narrow screen a little smaller */
  function place() {
    if (!W || !(PICS.length || SEASON)) return; var o = el.getBoundingClientRect(), walls = [], slim = W < 720;
    function wall(r, dx, dy) { if (r.width > 1 && r.height > 1) walls.push([r.left - o.left - dx, r.top - o.top - dy, r.right - o.left + dx, r.bottom - o.top + dy]); }
    el.parentNode.querySelectorAll("h1, p").forEach(function (e) { var r = document.createRange(); r.selectNodeContents(e); wall(r.getBoundingClientRect(), 16, slim ? 2 : 14); });
    words = walls.map(function (r) { return [r[0] + 16, r[1] + 12, r[2] - 16, r[3] - 12]; });
    el.parentNode.querySelectorAll("picture").forEach(function (e) { var r = e.getBoundingClientRect(); wall(r, -r.width * 0.05, -r.height * 0.05); words.push([r.left - o.left + r.width * 0.12, r.top - o.top + r.height * 0.1, r.right - o.left - r.width * 0.12, r.bottom - o.top]); });
    PICS.forEach(function (p) {
      var wish = slim ? [p.slim[0] * W, p.slim[1]] : [p.wide[0] * W, p.wide[1] * H], best = null; p.size = 0;
      for (var big = slim ? Math.min(92, W * 0.235) : Math.max(112, Math.min(172, W * 0.104)), least = big * 0.66; !best && big >= least; big *= 0.9) {
        var w2 = p.w * big / 2, h2 = p.h * big / 2;
        for (var Y = h2 + 12; Y <= H - h2 - 44; Y += 6) for (var X = w2 + 14; X <= W - w2 - 14; X += 8) {
          var far = Math.hypot(X - wish[0], Y - wish[1]); if (best && far >= best[2]) continue;
          if (!walls.some(function (r) { return X + w2 > r[0] && X - w2 < r[2] && Y + h2 > r[1] && Y - h2 < r[3]; })) best = [X, Y, far, big];
        }
      }
      if (best) { p.size = best[3]; p.x = best[0] - p.w * p.size / 2; p.y = best[1] - p.h * p.size / 2; walls.push([p.x - 22, p.y - 14, p.x + p.w * p.size + 22, p.y + p.h * p.size + 14]); }
    });
  }
  function keyAt(X, Y) { for (var i = 0; i < PICS.length; i++) { var p = PICS[i]; if (p.size && p.since === null && Math.hypot(p.x + p.s[p.k][0] * p.size - X, p.y + p.s[p.k][1] * p.size - Y) <= REACH) return p; } return null; }
  function find(p, t) { p.since = t; try { sessionStorage.setItem("stars", PICS.filter(function (q) { return q.since !== null; }).map(function (q) { return q.n; }).join(" ")); } catch (e) { } if (found9()) glow = t + 2.3; }
  function pictures(t, calm9) {
    var all = Math.sin(Math.PI * between((t - glow) / 3.4)); if (all < 0) all = 0;
    PICS.forEach(function (p) {
      if (!p.size) return; var u = p.since === null ? -1 : calm9 ? 9 : (t - p.since - 0.12) / 1.9, Z = p.size, fresh = p.since === null ? 0 : 1 - between((t - p.since - 2.1) / 1.6), dx = p.x + px * 5, dy = p.y + py * 3, i, q;
      x.lineCap = "round";
      for (i = 0; u > 0 && i < p.go.length; i++) {
        q = p.go[i]; if (p.not && p.not.some(function (m) { return m[0] === q[0] && m[1] === q[1]; })) continue;   // (the light runs on here, and no line is left)
        var k = between((u - q[2]) / (q[3] - q[2])); if (k <= 0) continue; var a = p.s[q[0]], b = p.s[q[1]], gap = Math.min(4.5, q[4] * Z * 0.2) / (q[4] * Z), e = Math.max(gap, k * (1 - gap));
        x.beginPath(); x.moveTo(dx + mix(a[0], b[0], gap) * Z, dy + mix(a[1], b[1], gap) * Z); x.lineTo(dx + mix(a[0], b[0], e) * Z, dy + mix(a[1], b[1], e) * Z);
        if (all > 0.01) { x.strokeStyle = "#ffd98a"; x.lineWidth = 8; x.globalAlpha = 0.1 * all; x.stroke(); x.lineWidth = 4; x.globalAlpha = 0.2 * all; x.stroke(); }
        x.strokeStyle = all > 0.35 ? "#ffe9b8" : "#a9dbff"; x.lineWidth = 1.2; x.globalAlpha = Math.min(1, 0.5 + 0.35 * fresh + 0.5 * all); x.stroke();
      }
      for (i = 0; i < p.s.length; i++) {
        var X = dx + p.s[i][0] * Z, Y = dy + p.s[i][1] * Z, key = i === p.k, lit = u > 0 && u >= p.at[i], pop = lit && !calm9 ? Math.max(0, 1 - (u - p.at[i]) * 1.9 / 0.7) : 0, tw = 0.5 + 0.5 * Math.sin(t * mix(0.7, 1.3, rnd(i + Z)) + i * 2.3), r = (key ? 2.5 : mix(1.45, 1.95, rnd(i * 3.7 + p.h))) * (Z < 100 ? 0.86 : 1);
        x.fillStyle = key ? "#ffe9b8" : "#f6f2e4"; x.globalAlpha = Math.min(1, (lit ? 0.92 : key ? 0.95 : 0.6 + 0.2 * tw) + all); x.beginPath(); x.arc(X, Y, r * (1 + 0.5 * pop + 0.35 * all), 0, TAU); x.fill();
        if (key && u < 0) { var g9 = 0.5 + 0.5 * Math.sin(t * 1.5 + Z); x.globalAlpha = mix(0.5, 0.95, g9); glint(X, Y, mix(6.5, 10.5, g9), 0); }   // the one to tap: it breathes
        if (pop > 0.02 || all > 0.02) { x.globalAlpha = Math.max(pop, all * 0.8); glint(X, Y, r * mix(1.6, 5, Math.max(pop, all * 0.8)), 0); }
      }
    });
    x.globalAlpha = 1;
  }
  seen9();

  /* from page to page (the owner, 12-30: "let everything carry across pages"): the sky's own time goes on in the next page of this tab, the comet with it */
  function was(fresh) { try { var q = JSON.parse(sessionStorage.getItem('sky')), gone = q ? (Date.now() - q.at) / 1000 : -1; return q && gone >= 0 && gone < 900 ? q.t + gone : fresh; } catch (e) { return fresh; } }
  window.addEventListener('pagehide', function () { try { sessionStorage.setItem('sky', JSON.stringify({ t: START + (performance.now() - t0) / 1000, at: Date.now() })); } catch (e) { } });
  /* running it: only while it is in sight; one still picture for people who asked their device for less movement */
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)"), START = was(FLY * 0.26), t0 = performance.now(), px = 0, py = 0, tx = 0, ty = 0, seen = true, on = 0, now9 = START, count = 0;
  function size() {
    var b = el.parentNode.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(b.width), h = Math.round(b.height);
    if (w === W && h === H && el.width === Math.round(w * d)) return; W = w; H = h; el.width = Math.round(w * d); el.height = Math.round(h * d); x.setTransform(d, 0, 0, d, 0, 0); plant(); place(); still();
  }
  function paint(t, calm9) { x.clearRect(0, 0, W, H); sky(t, px, py); pictures(t, calm9); comet(t); if (!calm9) season(t); falls(t); now9 = t; }
  function still() { if (calm && calm.matches) paint(FLY * 0.42, true); }
  function tick(now) { on = 0; if (!seen || document.hidden || (calm && calm.matches)) return; px += (tx - px) * 0.04; py += (ty - py) * 0.04; paint(START + (now - t0) / 1000); wake(); }
  function wake() { if (!on) on = requestAnimationFrame(tick); }
  window.addEventListener("resize", function () { size(); wake(); }); document.addEventListener("visibilitychange", wake);
  if (window.ResizeObserver) new ResizeObserver(size).observe(el.parentNode);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; wake(); }).observe(el);
  if (calm && calm.addEventListener) calm.addEventListener("change", function () { still(); wake(); });
  if (window.matchMedia && matchMedia("(hover: hover)").matches) el.parentNode.addEventListener("pointermove", function (e) { tx = 0.5 - e.clientX / W; ty = 0.5 - e.clientY / H; }, { passive: true });
  el.parentNode.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a, button")) return;
    var b = el.getBoundingClientRect(), X = e.clientX - b.left, pic = keyAt(X, e.clientY - b.top); if (pic) { find(pic, now9); hand(false); still(); return; }
    if (calm && calm.matches) return; taps.push({ x: X, y: e.clientY - b.top, t: now9, id: ++count, d: X > W * 0.62 ? -1 : X < W * 0.38 ? 1 : count % 2 ? 1 : -1 }); if (taps.length > 12) taps.shift();
  });
  /* the mouse turns into a hand over a star that can be tapped; the words take their places late (the fonts): the pictures in the stars look again then */
  function hand(y) { el.parentNode.style.cursor = y ? "pointer" : ""; }
  if (PICS.length || SEASON) {
    if (PICS.length && window.matchMedia && matchMedia("(hover: hover)").matches) el.parentNode.addEventListener("pointermove", function (e) { var b = el.getBoundingClientRect(); hand(keyAt(e.clientX - b.left, e.clientY - b.top)); }, { passive: true });
    var again = function () { place(); still(); }; if (document.fonts && document.fonts.ready) document.fonts.ready.then(again); window.addEventListener("load", again);
  }
  window.sky = { pictures: PICS, season: SEASON, now: function () { return now9; } };
  size(); wake();
})();
