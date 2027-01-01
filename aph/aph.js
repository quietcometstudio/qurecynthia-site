/* APHELIA WALKS ABOUT ON THE PAGE (12-30, the owner's wish). She keeps to the lower edge of the SCREEN, now and then to the edge of the big picture; one small scene, then a good while of nothing; which one is chance. Never a sound. Nothing at all for whoever asked for less movement or saves data.
   Pictures: /aph/*.webp, one sheet a movement, fetched only when it is needed (Tools/drafts/site/studio/moves: film.ps1 draws, sheets.ps1 packs). Speed is tied to her feet: PACE and DASH units a round.
   Drawn on canvas, whole and at once: a background picture swapped so often leaves holes for a moment while the browser unpacks it (the owner, 12-30: "she flickers"). Her time goes on while the page is hidden ("let them progress when i switch tabs"). */
(function () {
  'use strict';
  /* name: [pictures, columns, width, height, her middle, the floor, seconds a round], in the sheets' own pixels */
  var S = {"walk":[48,22,159,218,59.9,207.2,1],"walkr":[48,20,178,218,117.7,207.2,1],"go":[25,22,159,218,59.9,207.2,0.525],"gor":[25,20,178,218,117.7,207.2,0.525],"stop":[23,22,158,218,59.9,207.2,0.475],"stopr":[23,20,177,218,116.9,207.2,0.475],"side":[1,1,151,217,59.9,207.2,1],"sider":[1,1,174,217,114,207.2,1],"run":[48,20,178,229,80.7,214.6,0.95],"sweep":[60,18,194,217,105.1,205,1.7],"stand":[12,12,191,219,75.5,206.5,1.6],"blink":[1,1,191,219,75.5,206.5,1],"wave":[42,18,191,219,75.5,206.5,2.6],"point":[42,18,191,219,75.5,206.5,2.6],"lute":[56,18,191,219,75.5,206.5,4],"dance":[48,17,205,227,84.4,214.6,4],"sneeze":[58,18,191,222,75.5,209.4,3.6],"read":[48,18,192,211,76.2,194.6,4.8],"doze":[32,18,197,221,79.2,201.3,4],"drink":[34,18,191,211,75.5,195.4,2.8],"cup":[26,18,191,211,75.5,195.4,5],"dust":[24,23,151,218,60.7,207.9,1.43],"water":[28,17,208,215,115.4,205,1.9],"fish":[28,13,259,222,167.2,205.7,1.8],"feed":[58,18,198,226,105.8,207.2,4.8],"silas":[48,24,146,237,88.1,222,0.95],"g1":[16,16,97,116,51.8,108,0.77],"g2":[16,16,112,111,52.5,103.6,0.8],"g3":[16,16,100,107,51.1,99.9,0.7],"g4":[16,16,97,114,48.8,105.8,0.77],"g5":[16,16,92,100,43.7,92.5,0.74],"g6":[16,16,110,134,54,125.1,0.83],"g7":[16,16,106,126,54,117.7,0.78]};
  var d = document, w = window, con = navigator.connection || {}, calm = w.matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || con.saveData || /2g/.test(con.effectiveType || '') || !w.requestAnimationFrame || !w.Promise) return;
  var DENSE = .666, PACE = 146, DASH = 506, MID = .2377, hurry = /[#&]aph\b/.test(location.hash);   /* #aph: hardly any waiting, to look at everything */
  var stage = d.createElement('div'); stage.className = 'aphstage'; stage.setAttribute('aria-hidden', 'true'); d.body.appendChild(stage);
  function unit() { return w.innerWidth < 720 ? .36 : .42; }
  function W() { return d.documentElement.clientWidth; }
  function H() { return w.innerHeight; }
  /* a scene's chances come out of one number, so that the next page can play the same scene on from where this one left it */
  var seed = 0;
  function rand() { seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function rnd(a, b) { return a + rand() * (b - a); }
  function ease(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }

  /* ---- pictures: unpacked once, held while a scene needs them ---- */
  var got = {}, pix = {}, V = 2;   /* V: a new number when the sheets change */
  function sheet(n) {
    return got[n] || (got[n] = new Promise(function (ok, no) {
      var from = '/aph/' + n + '.webp?' + V, have = function (p) { pix[n] = p; ok(); };
      function plain() { var i = new Image(); i.onerror = function () { delete got[n]; no(new Error(n)); }; i.onload = function () { have(i); }; i.src = from; }
      /* from the file's own bytes: the browser unpacks those beside the page, not in the middle of a step of hers */
      if (w.createImageBitmap && w.fetch) fetch(from).then(function (r) { if (!r.ok) throw r; return r.blob(); }).then(createImageBitmap).then(have).catch(plain); else plain();
    }));
  }
  function sheets(l) { return Promise.all(l.map(sheet)); }
  function putAway() { for (var n in pix) if (n !== 'stand' && n !== 'blink') { if (pix[n].close) pix[n].close(); delete pix[n]; delete got[n]; } }

  /* ---- the clock: her own seconds. In sight a beat is one picture of the screen; hidden (another tab, another window) it beats now and then and makes up for what went by, in small steps ---- */
  var age = 0, waiting = [], pauses = [], figures = [], mark = 0, away = d.hidden, frame = 0, timer = 0, busy = false, blind = false;
  function clock() { return performance.now() / 1000; }
  function step(dt) { age += dt; var l = waiting, p = pauses; waiting = []; pauses = []; l.forEach(function (ok) { ok(dt); }); p.forEach(function (q) { if (age >= q.at) q.ok(); else pauses.push(q); }); }
  function idle() { return !waiting.length && !pauses.length; }   /* nobody asks for the time: something is being fetched */
  function plan() {
    if (frame || timer || busy || idle()) return;
    if (d.hidden) timer = setTimeout(beat, 1000); else if (waiting.length) frame = requestAnimationFrame(beat);
    else timer = setTimeout(beat, Math.max(20, Math.min.apply(null, pauses.map(function (q) { return q.at - age; })) * 1000));
  }
  async function beat() {
    if (frame) cancelAnimationFrame(frame); if (timer) clearTimeout(timer); frame = timer = 0; if (busy) return;
    var now = clock(), dt = now - mark, sat = !waiting.length; mark = now;
    if (!away && !sat && dt < .5) step(Math.min(.05, dt));
    else { busy = blind = true; for (dt = Math.min(dt, 180); dt > .001 && !idle(); dt -= .1) { step(Math.min(.1, dt)); for (var k = 0; k < 20 && idle(); k++) await null; } if (idle()) mark -= Math.max(0, dt); busy = blind = false; if (!d.hidden) figures.forEach(function (f) { f.draw(); }); }
    away = d.hidden || idle() && dt > .05; plan();   /* (still owing: what is being fetched is caught up with as soon as it is there) */
  }
  function arm() { if (!frame && !timer && !busy) { if (!away) mark = clock(); plan(); } }
  function next() { return new Promise(function (ok) { waiting.push(ok); if (timer && !d.hidden) { clearTimeout(timer); timer = 0; } arm(); }); }
  function rest(secs) { return new Promise(function (ok) { pauses.push({ at: age + secs, ok: ok }); arm(); }); }
  d.addEventListener('visibilitychange', function () { if (d.hidden) away = true; beat(); });
  setInterval(function () { if (waiting.length && !busy && clock() - mark > .9) beat(); }, 1000);   /* a covered window calls itself in sight and yet is given no pictures */
  /* runs f(seconds) picture by picture until so many seconds are over, or f says true */
  async function run(secs, f) { var t = 0; for (;;) { if (f(Math.min(t, secs)) === true || t >= secs) return t; t += await next(); } }

  /* ---- one figure: a canvas as large as one picture, as fine as the screen ---- */
  function Figure(home) { this.el = d.createElement('canvas'); this.el.className = 'aphfig'; this.pen = this.el.getContext('2d'); (home || stage).appendChild(this.el); this.now = ''; this.want = null; figures.push(this); }
  Figure.prototype.show = function (n, i, x, y, k, deg) { this.goes = Math.abs(x - this.x) > .01; this.want = [n, Math.max(0, Math.min(S[n][0] - 1, i | 0)), x, y, k || 1, deg || 0]; this.x = x; this.y = y; if (!blind && !d.hidden) this.draw(); };
  Figure.prototype.draw = function () {
    var q = this.want; if (!q || !pix[q[0]]) return; var n = q[0], i = q[1], s = S[n], fine = Math.min(3, w.devicePixelRatio || 1), z = q[4] * unit() / DENSE, a = Math.ceil(s[2] * z * fine), b = Math.ceil(s[3] * z * fine), key = n + i + '/' + a, c = this.el, e = c.style;
    if (this.now !== key) {
      this.now = key; if (c.width !== a || c.height !== b) { c.width = a; c.height = b; e.width = a / fine + 'px'; e.height = b / fine + 'px'; } else this.pen.clearRect(0, 0, a, b);
      this.pen.imageSmoothingQuality = 'high'; this.pen.drawImage(pix[n], i % s[1] * s[2], (i / s[1] | 0) * s[3], s[2], s[3], 0, 0, s[2] * z * fine, s[3] * z * fine);
    }
    var l = q[2] - s[4] * z, t = q[3] - s[5] * z; if (q[5]) e.transformOrigin = s[4] * z + 'px ' + s[5] * z + 'px'; else { if (!this.goes) l = Math.round(l * fine) / fine; t = Math.round(t * fine) / fine; }   /* on whole points of the screen as she stands: no shimmer. As she goes, where she really is: a step counted in whole points hops */
    e.transform = 'translate3d(' + l.toFixed(3) + 'px,' + t.toFixed(3) + 'px,0)' + (q[5] ? ' rotate(' + q[5] + 'deg)' : '');
  };
  Figure.prototype.at = function (n, t, x, y, k, deg) { var s = S[n]; this.show(n, Math.floor(t / s[6] * s[0]) % s[0], x, y, k, deg); };
  Figure.prototype.gone = function () { var i = figures.indexOf(this); if (i >= 0) figures.splice(i, 1); if (this.el.parentNode) this.el.parentNode.removeChild(this.el); };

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
    var dir = rand() < .5 ? 1 : -1, r = dir > 0 ? 'r' : '', off = rand() < .3; await sheets(['walk' + r, 'stop' + r, 'side' + r, 'go' + r, 'stand', 'blink'].concat(acts, off ? ['run', 'side'] : []));
    var f = new Figure(), x = dir > 0 ? -110 * unit() : W() + 110 * unit(); canWave = f; x = await walkTo(f, x, W() * (W() < 720 ? rnd(.35, .65) : dir > 0 ? rnd(.14, .42) : rnd(.58, .86)), dir); await stand(f, 2, x);
    for (var i = 0; i < acts.length; i++) { await (acts[i] === 'dance' ? run(S.dance[6] * 4, function (t) { f.at('dance', t, x, floor()); }) : once(f, acts[i], x)); await stand(f, rnd(3, 4.4), x); }
    canWave = null; tapped = false; if (off) await runOff(f, x); else await walkOff(f, x, dir); f.gone();
  }
  /* she sweeps her way along the whole page */
  async function sweeps() { await sheets(['sweep']); var f = new Figure(), x = W() + 130 * unit(), v = PACE * unit() / S.sweep[6]; await run(99, function (t) { var q = x - t * v; f.at('sweep', t, q, floor()); return q < -150 * unit(); }); f.gone(); }
  /* her head out of one side; 0 right, 1 left, 2 top, 3 bottom */
  async function peeps(side) {
    await sheets(['stand', 'blink']); var f = new Figure(), k = 1.25, z = unit() * k, y = H() * rnd(.38, .72), x = W() * (rand() < .5 ? rnd(.12, .3) : rnd(.7, .88)), stay = rnd(11.8, 12.6);   /* (one side a visit, and she stays there: the owner, 01-01) */
    await run(stay + 1.1, function (t) {
      var p = t < .55 ? ease(t / .55) * (1 + .10 * Math.sin(Math.PI * t / .55)) : t < .55 + stay ? 1 : 1 - ease((t - .55 - stay) / .55), n = t > 1.15 && t < 1.28 || t > 1.45 && t < 1.56 || t > 3 && (t + .2) % 3.1 < .13 ? 'blink' : 'stand', i = Math.floor(t / 1.6 * 12) % 12; if (n === 'blink') i = 0;
      if (side === 0) f.show(n, i, W() + (344 - 305 * p) * z, y, k, -60); else if (side === 1) f.show(n, i, (-344 + 305 * p) * z, y, k, 60); else if (side === 2) f.show(n, i, x, (-367 + 282 * p) * z, k, 180); else f.show(n, i, x, H() + (367 - 290 * p) * z, k, 0);
    }); f.gone();
  }
  /* comes up from behind an edge with what she needs, stays a while, goes down again: at the lower edge of the screen or on the big picture's */
  async function rises(n, secs, ledge, also) {
    await sheets(also ? [n, also] : [n]); var home = null, c, r, x, over = (S[n][3] - S[n][5] - 1) * unit() / DENSE, y = function () { return H() - over; }; /* (all of it stands on the edge: chair, pond, snails) */ if (ledge) { c = d.querySelector('.game .card'); r = c.getBoundingClientRect(); home = d.createElement('div'); home.className = 'aphledge'; home.style.left = r.left + w.pageXOffset + 'px'; home.style.top = r.top + w.pageYOffset - 150 + 'px'; home.style.width = r.width + 'px'; d.body.appendChild(home); x = r.width * rnd(.12, .5); y = function () { return 151 - over; }; }
    else x = W() * (W() < 720 ? rnd(.42, .66) : rand() < .5 ? rnd(.16, .36) : rnd(.66, .86)); var f = new Figure(home), deep = 285 * unit(), all = secs + 1.8;
    await run(all, function (t) { var p = ease(t / .9) * (1 - ease((t - all + .9) / .9)); if (also) sips(f, t, x, y() + (1 - p) * deep); else f.at(n, t, x, y() + (1 - p) * deep); }); f.gone(); if (home) home.parentNode.removeChild(home);
  }
  /* "let aphelia put the cup to her head to sip not as often just once in a while" (the owner, 01-01): she holds it, breathes, looks up, blinks; a sip after five seconds, the next ten seconds after that one. cup's first picture is drink's first: nothing jumps */
  function sips(f, t, x, y) { var c = S.cup[6], k = S.drink[6]; if (t < c) return f.at('cup', t, x, y); t = (t - c) % (k + 2 * c); if (t < k) f.at('drink', t, x, y); else f.at('cup', t - k, x, y); }
  /* the townsman and the horde, from right to left; not a sound */
  async function chase() {
    var horde = [['g3', 160, 0, 0], ['g1', 240, -9, .3], ['g5', 305, 0, .6], ['g2', 378, -9, .15], ['g4', 446, 0, .45], ['g1', 512, -9, .8], ['g6', 588, 0, .25], ['g3', 655, -9, .55], ['g7', 730, 0, .7]]; await sheets(['silas', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7']);
    for (var go = 0; go < 2; go++) { if (go) await rest(rnd(1.6, 3));   /* (past us, and a little later once more) */
    var l = horde.slice().sort(function (a, b) { return a[2] - b[2]; }).map(function (q) { return { f: new Figure(), n: q[0], x: q[1] * 1.543, y: q[2] * 1.4, u: q[3] }; }); l.push({ f: new Figure(), n: 'silas', x: 0, y: 0, u: 0 });
    var z = unit(), v = DASH / S.silas[6] * z, x = W() + 130 * z; await run(60, function (t) { var q = x - t * v; l.forEach(function (o) { o.f.at(o.n, t + o.u * S[o.n][6], q + o.x * z, floor() + o.y * z); }); return q + 1240 * z < 0; }); l.forEach(function (o) { o.f.gone(); }); }
  }

  /* ---- the visit ---- */
  function onLedge() { var c = d.querySelector('.game .card'); if (!c || W() < 900) return false; var r = c.getBoundingClientRect(); return r.top > 170 && r.top < H() - 60; }
  function sits(n, secs, also) { return function () { var up = rand() < .65; return rises(n, secs, up && /^(read|doze|drink|lute|dust)$/.test(n) && onLedge(), also); }; }
  var ALL = { sweep: sweeps, read: sits('read', 24), doze: sits('doze', 22), drink: sits('drink', 21.6, 'cup'), lute: sits('lute', 22), water: sits('water', 17.1), fish: sits('fish', 21.6), feed: sits('feed', 19.2), dust: sits('dust', 17.2), dance: function () { return comes(['dance']); }, sneeze: function () { return comes(['sneeze', 'sneeze']); }, wave: function () { return comes(rand() < .5 ? ['wave', 'point'] : ['wave', 'wave']); }, chase: chase };
  /* Which one comes next is pure chance, the same one a few times in a row too (the owner, 12-30). And she goes on from page to page ("let everything carry across pages"): as a page is left, the scene, its number and
     how far it was are put down for this tab alone (sessionStorage: gone with it), and the next page plays it on from there, the time between counted in */
  var playing = null, turn = 0;
  function left() {
    try { if (playing) sessionStorage.setItem('aph', JSON.stringify(playing.rest ? { rest: playing.until - age, at: Date.now(), quick: hurry } : { n: playing.n, seed: playing.seed, t: age - playing.from + (away || d.hidden ? Math.max(0, clock() - mark) : 0), at: Date.now(), quick: hurry })); } catch (e) { }
  }
  function found() {
    try { var s = JSON.parse(sessionStorage.getItem('aph')); sessionStorage.removeItem('aph'); var how = performance.getEntriesByType('navigation')[0]; if (!s || how && how.type === 'reload') return null;   /* (a refresh is a new chance) */ s.gone = (Date.now() - s.at) / 1000; return s.gone >= 0 && s.gone < 60 ? s : null; } catch (e) { return null; }
  }
  try { localStorage.removeItem('aph'); } catch (e) { }   /* (an hour of 12-30 kept the scenes' names there) */
  async function visit(on) {
    var mine = ++turn, names = Object.keys(ALL).concat('peep'), first = true, was = '';
    if (on && on.quick) hurry = true;
    for (;;) {
      var play = null, wait = hurry ? .9 : first ? 5 + Math.random() * 4 : 55 + Math.random() * 50;   /* (20 to 45 until 01-01: "a longer time gap between activities") */
      if (first && on && on.n) play = on; else if (first && on) wait = Math.max(.2, on.rest - on.gone);
      if (!play) { playing = { rest: true, until: age + wait }; await rest(wait); play = { n: names[Math.random() * (names.length - (was === 'peep' ? 1 : 0)) | 0], seed: Math.random() * 4294967296 | 0 }; }
      else { mark = clock() - (play.t + play.gone); away = true; }
      first = false; was = play.n; tapped = false; seed = play.seed; playing = { n: play.n, seed: play.seed, from: age };
      try { await (ALL[play.n] || function () { return peeps(rand() * 4 | 0); })(); } catch (e) { clear(); }   /* a picture that could not be fetched: on to the next scene */
      canWave = null; putAway(); if (mine !== turn) return;
    }
  }
  function clear() { figures.slice().forEach(function (f) { f.gone(); }); [].forEach.call(d.querySelectorAll('.aphledge'), function (h) { h.parentNode.removeChild(h); }); }
  w.addEventListener('pagehide', left);
  /* back to a page the browser had kept whole: what it was playing then is put away, and it goes on from where the other page was left */
  w.addEventListener('pageshow', function (e) { if (!e.persisted) return; var s = found(); if (!s) return; waiting = []; pauses = []; clear(); canWave = null; tapped = false; putAway(); visit(s); });
  d.addEventListener('click', function (e) { if (!canWave || e.target.closest && e.target.closest('a,button,summary,input')) return; var r = canWave.el.getBoundingClientRect(); if (e.clientX > r.left + r.width * .1 && e.clientX < r.right - r.width * .1 && e.clientY > r.top && e.clientY < r.bottom) tapped = true; });
  if (calm.addEventListener) calm.addEventListener('change', function () { if (calm.matches) { stage.style.display = 'none'; } else stage.style.display = ''; });
  w.aphelia = { visit: function () { return { age: age, playing: playing, figures: figures, pix: Object.keys(pix), waiting: waiting.length, pauses: pauses.map(function (q) { return q.at - age; }) }; }, comes: comes, sweeps: sweeps, peeps: peeps, rises: rises, chase: chase };
  var from = found(), begin = function () { mark = clock(); visit(from); };
  if (from || d.readyState === 'complete') begin(); else w.addEventListener('load', begin);
})();
