/* ============================================================
   worldmap.js — the world map in the /travel panel.

   When the travel panel comes up, a LiDAR beam sweeps left to right
   and the world is "mapped in" as dots behind it (js/lidar/world-dots.js).
   Then every place in js/travel-data.js pins up, one after another,
   and a route draws from each of them back home to Hsinchu.

   It also fills in the "N countries · M places" counts above the map.
   Add a place to travel-data.js and it shows up here by itself.
   ============================================================ */
(function () {
  'use strict';

  var panel = document.getElementById('travel');
  var canvas = document.getElementById('worldmap');
  var W = window.WORLD_DOTS, PLACES = window.TRAVEL_PLACES || [];
  if (!panel || !canvas || !W) return;

  /* ---------- counts ---------- */
  var countries = {};
  PLACES.forEach(function (p) { countries[p.country] = 1; });
  var nC = document.getElementById('travelCountries'), nP = document.getElementById('travelPlaces');
  if (nC) nC.textContent = Object.keys(countries).length;
  if (nP) nP.textContent = PLACES.length;

  /* ---------- the land, unpacked into a list of [col, row] ---------- */
  var ROWS = W.rows.length, COLS = W.cols, land = [];
  W.rows.forEach(function (hex, r) {
    for (var q = 0; q < hex.length; q++) {
      var nib = parseInt(hex[q], 16);
      for (var b = 0; b < 4; b++) if (nib & (8 >> b)) land.push([q * 4 + b, r]);
    }
  });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ctx = canvas.getContext('2d');
  var cw = 0, ch = 0, dpr = 1, cell = 1;
  var home = null, pins = [];

  function css(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  function project(lat, lon) {
    return [(lon - W.lon0) / W.step * cell, (W.lat0 - lat) / W.step * cell];
  }

  function size() {
    var w = canvas.clientWidth;
    if (!w) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cell = w / COLS;
    cw = w; ch = cell * ROWS;
    canvas.style.height = ch + 'px';
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pins = PLACES.map(function (p) {
      var xy = project(p.coords[0], p.coords[1]);
      return { x: xy[0], y: xy[1], home: p.kind === 'home', name: p.name };
    });
    home = pins.filter(function (p) { return p.home; })[0] || pins[0];
    return true;
  }

  /* ---------- timeline (ms after the panel comes up) ---------- */
  var SWEEP = 1400, PIN0 = SWEEP + 100, PIN_GAP = 90, ROUTE = 900;
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }

  function draw(t) {
    var ink = css('--ink', '#211A15'), moose = css('--moose', '#FF7A3D'), topic = css('--topic', '#2F7D6D');
    ctx.clearRect(0, 0, cw, ch);

    // 1. land dots, revealed by the beam
    var beamX = ease(t / SWEEP) * (cw + 20) - 10;
    var r = Math.max(0.7, cell * 0.28);
    ctx.fillStyle = ink;
    for (var i = 0; i < land.length; i++) {
      var x = (land[i][0] + 0.5) * cell, y = (land[i][1] + 0.5) * cell;
      if (x > beamX) continue;
      // freshly scanned dots flash orange, then settle to faint ink
      var age = beamX - x;
      if (age < 24) { ctx.globalAlpha = 0.9; ctx.fillStyle = moose; }
      else { ctx.globalAlpha = 0.22; ctx.fillStyle = ink; }
      ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // the beam itself
    if (t < SWEEP + 150) {
      var g = ctx.createLinearGradient(beamX - 40, 0, beamX, 0);
      g.addColorStop(0, 'rgba(255,122,61,0)'); g.addColorStop(1, 'rgba(255,122,61,.18)');
      ctx.fillStyle = g; ctx.fillRect(beamX - 40, 0, 40, ch);
      ctx.fillStyle = moose; ctx.fillRect(beamX - 1, 0, 2, ch);
    }

    // 2. routes home: a curve from each place to Hsinchu, drawn after its pin
    pins.forEach(function (p, k) {
      if (p === home) return;
      var t0 = PIN0 + k * PIN_GAP + 120, f = ease((t - t0) / ROUTE);
      if (f <= 0) return;
      var mx = (p.x + home.x) / 2, my = (p.y + home.y) / 2 - Math.hypot(p.x - home.x, p.y - home.y) * 0.28;
      ctx.strokeStyle = moose; ctx.globalAlpha = 0.55; ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(p.x, p.y);
      // draw the quadratic curve up to fraction f
      var N = 28, n = Math.max(1, Math.round(N * f));
      for (var s = 1; s <= n; s++) {
        var u = s / N, a = 1 - u;
        ctx.lineTo(a * a * p.x + 2 * a * u * mx + u * u * home.x, a * a * p.y + 2 * a * u * my + u * u * home.y);
      }
      ctx.stroke();
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    });

    // 3. pins pop up one after another, with a ring
    pins.forEach(function (p, k) {
      var t0 = PIN0 + k * PIN_GAP, f = ease((t - t0) / 350);
      if (f <= 0) return;
      var base = p.home ? 4 : 2.6;
      if (f < 1) {
        ctx.strokeStyle = p.home ? topic : moose; ctx.globalAlpha = 1 - f; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(p.x, p.y, base + f * 9, 0, 6.283); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = p.home ? topic : moose;
      ctx.beginPath(); ctx.arc(p.x, p.y, base * f, 0, 6.283); ctx.fill();
    });

    // 4. home keeps a slow pulse once everything has arrived
    var done = PIN0 + pins.length * PIN_GAP + ROUTE + 200;
    if (home && t > done) {
      var ph = ((t - done) % 2200) / 2200;
      ctx.strokeStyle = topic; ctx.globalAlpha = (1 - ph) * 0.8; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(home.x, home.y, 4 + ph * 12, 0, 6.283); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = topic; ctx.font = '600 10px ' + css('--mono', 'monospace');
      ctx.fillText('home', home.x + 8, home.y - 6);
    }
  }

  /* ---------- run while the panel is up ---------- */
  var start = 0, raf = 0;
  function frame(now) {
    if (!start) start = now;
    draw(now - start);
    raf = requestAnimationFrame(frame);
  }
  function play() {
    if (raf || !size()) return;
    start = 0;
    if (reduce) { draw(1e9); return; }
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (cw) ctx.clearRect(0, 0, cw, ch);
  }
  function sync() { panel.classList.contains('is-on') ? play() : stop(); }

  new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', function () {
    if (!panel.classList.contains('is-on')) return;
    stop(); play();
  });
  sync();
})();
