/* APHELIA WALKS ABOUT ON THE PAGE (12-30, the owner's wish). She keeps to the lower edge of the SCREEN, now and then to the edge of the big picture; one small scene, then a good while of nothing; another order on every visit. Never a sound. Nothing at all for whoever asked for less movement or saves data.
   Pictures: /aph/*.webp, one sheet a movement, fetched only when it is needed (Tools/drafts/site/studio/moves: film.ps1 draws, sheets.ps1 packs). Speed is tied to her feet: PACE and DASH units a round. */
(function () {
  'use strict';
  /* name: [pictures, columns, width, height, her middle, the floor, seconds a round], in the sheets' own pixels */
  var S = {"walk":[24,22,159,218,59.9,207.2,1],"walkr":[24,20,178,218,117.7,207.2,1],"go":[12,12,159,218,59.9,207.2,0.525],"gor":[12,12,178,218,117.7,207.2,0.525],"stop":[11,11,158,218,59.9,207.2,0.475],"stopr":[11,11,177,218,116.9,207.2,0.475],"side":[1,1,151,217,59.9,207.2,1],"sider":[1,1,174,217,114,207.2,1],"run":[24,20,178,229,80.7,214.6,0.95],"sweep":[40,18,194,217,105.1,205,1.7],"stand":[12,12,191,219,75.5,206.5,1.6],"blink":[1,1,191,219,75.5,206.5,1],"wave":[42,18,191,219,75.5,206.5,2.6],"point":[42,18,191,219,75.5,206.5,2.6],"lute":[56,18,191,219,75.5,206.5,4],"dance":[48,17,205,227,84.4,214.6,4],"sneeze":[58,18,191,222,75.5,209.4,3.6],"read":[48,18,192,211,76.2,194.6,4.8],"doze":[32,18,197,221,79.2,201.3,4],"drink":[34,18,191,211,75.5,195.4,2.8],"dust":[24,23,151,218,60.7,207.9,1.43],"water":[28,17,208,215,115.4,205,1.9],"fish":[28,13,259,222,167.2,205.7,1.8],"feed":[58,18,198,226,105.8,207.2,4.8],"silas":[24,24,146,237,88.1,222,0.95],"g1":[16,16,97,116,51.8,108,0.77],"g2":[16,16,112,111,52.5,103.6,0.8],"g3":[16,16,100,107,51.1,99.9,0.7],"g4":[16,16,97,114,48.8,105.8,0.77],"g5":[16,16,92,100,43.7,92.5,0.74],"g6":[16,16,110,134,54,125.1,0.83],"g7":[16,16,106,126,54,117.7,0.78]};
  var d = document, w = window, con = navigator.connection || {}, calm = w.matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || con.saveData || /2g/.test(con.effectiveType || '') || !w.requestAnimationFrame || !w.Promise) return;
  var DENSE = .666, PACE = 146, DASH = 506, MID = .2377, hurry = /[#&]aph\b/.test(location.hash);   /* #aph: hardly any waiting, to look at everything */
  var stage = d.createElement('div'); stage.className = 'aphstage'; stage.setAttribute('aria-hidden', 'true'); d.body.appendChild(stage);
  function unit() { return w.innerWidth < 720 ? .36 : .42; }
  function W() { return d.documentElement.clientWidth; }
  function H() { return w.innerHeight; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function ease(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }

  /* ---- pictures ---- */
  var got = {};
  function sheet(n) { return got[n] || (got[n] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(ok, ok); }; i.onerror = no; i.src = '/aph/' + n + '.webp'; })); }
  function sheets(l) { return Promise.all(l.map(sheet)); }

  /* ---- the clock: stands still while the page is hidden ---- */
  var waiting = [], last = 0;
  function tick(t) { var dt = last ? Math.min(.05, (t - last) / 1000) : 0, l = waiting; last = t; waiting = []; for (var i = 0; i < l.length; i++) l[i](dt); }
  function next() { return new Promise(function (ok) { waiting.push(ok); if (waiting.length === 1) requestAnimationFrame(tick); }); }
  /* runs f(seconds) picture by picture until so many seconds are over, or f says true */
  async function run(secs, f) { var t = 0; for (;;) { if (f(Math.min(t, secs)) === true || t >= secs) return t; t += await next(); } }

  /* ---- one figure ---- */
  function Figure(home) { this.el = d.createElement('div'); this.el.className = 'aphfig'; (home || stage).appendChild(this.el); this.now = ''; }
  Figure.prototype.show = function (n, i, x, y, k, deg) {
    var s = S[n], z = (k || 1) * unit() / DENSE, e = this.el.style; i = Math.max(0, Math.min(s[0] - 1, i | 0));
    if (this.now !== n) { this.now = n; e.width = s[2] + 'px'; e.height = s[3] + 'px'; e.backgroundImage = 'url(/aph/' + n + '.webp)'; e.transformOrigin = s[4] + 'px ' + s[5] + 'px'; }
    e.backgroundPosition = -(i % s[1]) * s[2] + 'px ' + -(i / s[1] | 0) * s[3] + 'px';
    e.transform = 'translate3d(' + (x - s[4]).toFixed(2) + 'px,' + (y - s[5]).toFixed(2) + 'px,0) rotate(' + (deg || 0) + 'deg) scale(' + z.toFixed(4) + ')'; this.x = x; this.y = y;
  };
  Figure.prototype.at = function (n, t, x, y, k, deg) { var s = S[n]; this.show(n, Math.floor(t / s[6] * s[0]) % s[0], x, y, k, deg); };
  Figure.prototype.gone = function () { if (this.el.parentNode) this.el.parentNode.removeChild(this.el); };

  /* ---- what she can do ---- */
  var tapped = false, canWave = null;   /* the figure one may tap just now */
  function floor() { return H() - 7; }   /* her soles are 12 units under her zero */
  function still(f, t, x, y) { var b = (t + 1.3) % 3.1; if (b < .13) f.show('blink', 0, x, y); else f.at('stand', t, x, y); }
  /* walks from x, whole rounds of steps, as near to goal as they bring her; then the last step. dir 1: to the right */
  async function walkTo(f, x, goal, dir) {
    var r = dir > 0 ? 'r' : '', p = PACE * unit(), n = Math.max(1, Math.round(Math.abs(goal - x) / p - MID)), k = 0;
    await run(n, function (t) { f.at('walk' + r, t, x + dir * t * p, floor()); if (tapped && t > .3) { n = Math.min(n, Math.ceil(t)); } k = t; return t >= n; }); k = Math.round(k); x += dir * k * p;
    await run(S.stop[6], function (t) { var u = t / S.stop[6]; f.show('stop' + r, u * S.stop[0], x + dir * MID * (2 * u - u * u) * p, floor()); }); x += dir * MID * p;
    await run(.22, function () { f.show('side' + r, 0, x, floor()); }); return x;
  }
  async function walkOff(f, x, dir) {
    var r = dir > 0 ? 'r' : '', p = PACE * unit(); await run(.2, function () { f.show('side' + r, 0, x, floor()); });
    await run(S.go[6], function (t) { var u = t / S.go[6]; f.show('go' + r, u * S.go[0], x + dir * (.5 - MID) * u * u * p, floor()); }); x += dir * (.5 - MID) * p;
    await run(99, function (t) { var q = x + dir * t * p; f.at('walk' + r, t, q, floor()); return q < -110 * unit() || q > W() + 110 * unit(); });
  }
  async function runOff(f, x) { await run(.2, function () { f.show('side', 0, x, floor()); }); await run(30, function (t) { var q = x - t * DASH / S.run[6] * unit(); f.at('run', t, q, floor()); return q < -130 * unit(); }); }
  async function once(f, n, x) { await run(S[n][6], function (t) { f.show(n, t / S[n][6] * S[n][0], x, floor()); }); }
  async function stand(f, secs, x) { var a = rnd(0, 1.2); await run(secs, function (t) { still(f, t + a, x, floor()); return tapped && t > .25; }); if (tapped) { tapped = false; await sheets(['wave']); await once(f, 'wave', x); await run(.5, function (t) { still(f, t, x, floor()); }); } }

  /* in on foot, does something in front of us, and off again */
  async function comes(acts) {
    var dir = Math.random() < .5 ? 1 : -1, r = dir > 0 ? 'r' : '', off = Math.random() < .3; await sheets(['walk' + r, 'stop' + r, 'side' + r, 'go' + r, 'stand', 'blink'].concat(acts, off ? ['run', 'side'] : []));
    var f = new Figure(), x = dir > 0 ? -110 * unit() : W() + 110 * unit(); canWave = f; x = await walkTo(f, x, W() * (W() < 720 ? rnd(.35, .65) : dir > 0 ? rnd(.14, .42) : rnd(.58, .86)), dir); await stand(f, .5, x);
    for (var i = 0; i < acts.length; i++) { await (acts[i] === 'dance' ? run(S.dance[6] * 2, function (t) { f.at('dance', t, x, floor()); }) : once(f, acts[i], x)); await stand(f, rnd(.7, 1.3), x); }
    canWave = null; tapped = false; if (off) await runOff(f, x); else await walkOff(f, x, dir); f.gone();
  }
  /* she sweeps her way along the whole page */
  async function sweeps() { await sheets(['sweep']); var f = new Figure(), x = W() + 130 * unit(), v = PACE * unit() / S.sweep[6]; await run(99, function (t) { var q = x - t * v; f.at('sweep', t, q, floor()); return q < -150 * unit(); }); f.gone(); }
  /* her head out of one side; 0 right, 1 left, 2 top, 3 bottom */
  async function peeps(side) {
    await sheets(['stand', 'blink']); var f = new Figure(), k = 1.25, z = unit() * k, y = H() * rnd(.38, .72), x = W() * (Math.random() < .5 ? rnd(.12, .3) : rnd(.7, .88)), stay = rnd(1.8, 2.6);
    await run(stay + 1.1, function (t) {
      var p = t < .55 ? ease(t / .55) * (1 + .10 * Math.sin(Math.PI * t / .55)) : t < .55 + stay ? 1 : 1 - ease((t - .55 - stay) / .55), n = t > 1.15 && t < 1.28 || t > 1.45 && t < 1.56 ? 'blink' : 'stand', i = Math.floor(t / 1.6 * 12) % 12; if (n === 'blink') i = 0;
      if (side === 0) f.show(n, i, W() + (344 - 305 * p) * z, y, k, -60); else if (side === 1) f.show(n, i, (-344 + 305 * p) * z, y, k, 60); else if (side === 2) f.show(n, i, x, (-367 + 282 * p) * z, k, 180); else f.show(n, i, x, H() + (367 - 290 * p) * z, k, 0);
    }); f.gone();
  }
  /* comes up from behind an edge with what she needs, stays a while, goes down again: at the lower edge of the screen or on the big picture's */
  async function rises(n, secs, ledge) {
    await sheets([n]); var home = null, c, r, x, over = (S[n][3] - S[n][5] - 1) * unit() / DENSE, y = function () { return H() - over; }; /* (all of it stands on the edge: chair, pond, snails) */ if (ledge) { c = d.querySelector('.game .card'); r = c.getBoundingClientRect(); home = d.createElement('div'); home.className = 'aphledge'; home.style.left = r.left + w.pageXOffset + 'px'; home.style.top = r.top + w.pageYOffset - 150 + 'px'; home.style.width = r.width + 'px'; d.body.appendChild(home); x = r.width * rnd(.12, .5); y = function () { return 151 - over; }; }
    else x = W() * (W() < 720 ? rnd(.42, .66) : Math.random() < .5 ? rnd(.16, .36) : rnd(.66, .86)); var f = new Figure(home), deep = 285 * unit(), all = secs + 1.8;
    await run(all, function (t) { var p = ease(t / .9) * (1 - ease((t - all + .9) / .9)); f.at(n, t, x, y() + (1 - p) * deep); }); f.gone(); if (home) home.parentNode.removeChild(home);
  }
  /* the townsman and the horde, from right to left; not a sound */
  async function chase() {
    var horde = [['g3', 160, 0, 0], ['g1', 240, -9, .3], ['g5', 305, 0, .6], ['g2', 378, -9, .15], ['g4', 446, 0, .45], ['g1', 512, -9, .8], ['g6', 588, 0, .25], ['g3', 655, -9, .55], ['g7', 730, 0, .7]]; await sheets(['silas', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7']);
    var l = horde.slice().sort(function (a, b) { return a[2] - b[2]; }).map(function (q) { return { f: new Figure(), n: q[0], x: q[1] * 1.543, y: q[2] * 1.4, u: q[3] }; }); l.push({ f: new Figure(), n: 'silas', x: 0, y: 0, u: 0 });
    var z = unit(), v = DASH / S.silas[6] * z, x = W() + 130 * z; await run(60, function (t) { var q = x - t * v; l.forEach(function (o) { o.f.at(o.n, t + o.u * S[o.n][6], q + o.x * z, floor() + o.y * z); }); return q + 1240 * z < 0; }); l.forEach(function (o) { o.f.gone(); });
  }

  /* ---- the visit ---- */
  function onLedge() { var c = d.querySelector('.game .card'); if (!c || W() < 900) return false; var r = c.getBoundingClientRect(); return r.top > 170 && r.top < H() - 60; }
  function sits(n, secs) { return function () { return rises(n, secs, /^(read|doze|drink|lute|dust)$/.test(n) && onLedge() && Math.random() < .65); }; }
  function mix(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, a = l[i]; l[i] = l[j]; l[j] = a; } return l; }
  async function visit() {
    var pause = function (a, b) { return new Promise(function (ok) { setTimeout(ok, hurry ? 900 : rnd(a, b) * 1000); }); };
    await pause(4, 7); await comes(w.pageYOffset < 160 && Math.random() < .5 ? ['wave', 'point'] : ['wave']);
    for (var turn = 0; ; turn++) {
      var sides = mix([0, 1, 2, 3]), l = mix([sweeps, sits('read', 14.4), sits('doze', 12), sits('drink', 11.2), sits('lute', 12), sits('water', 7.6), sits('fish', 10.8), sits('feed', 9.6), sits('dust', 7.2), function () { return comes(['dance']); }, function () { return comes(['sneeze']); }, function () { return comes(['wave']); }].concat(turn ? [] : [chase]));
      [1, 4, 8, 12].forEach(function (at, i) { l.splice(at, 0, function () { return peeps(sides[i]); }); });
      for (var i = 0; i < l.length; i++) { await pause(20, 45); tapped = false; await l[i](); canWave = null; }
    }
  }
  d.addEventListener('click', function (e) { if (!canWave || e.target.closest && e.target.closest('a,button,summary,input')) return; var r = canWave.el.getBoundingClientRect(); if (e.clientX > r.left + r.width * .1 && e.clientX < r.right - r.width * .1 && e.clientY > r.top && e.clientY < r.bottom) tapped = true; });
  if (calm.addEventListener) calm.addEventListener('change', function () { if (calm.matches) { stage.style.display = 'none'; } else stage.style.display = ''; });
  w.aphelia = { comes: comes, sweeps: sweeps, peeps: peeps, rises: rises, chase: chase };
  var begin = function () { visit().catch(function () { stage.textContent = ''; }); };
  if (d.readyState === 'complete') begin(); else w.addEventListener('load', begin);
})();
