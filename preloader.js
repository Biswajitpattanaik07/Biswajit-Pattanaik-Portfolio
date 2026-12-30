(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 400 : 2200;   // time to charge the chip
  var MAX_MS = 6000;                  // failsafe for slow assets
  var HOLD_MS = reduce ? 700 : 1700;  // time the name stays
  var NAME = 'Biswajit Pattanaik';
  var ROLE = 'Full-Stack & Embedded Engineer';

  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html:root #preloader.pl { position: fixed; inset: 0; z-index: 99999; overflow: hidden;
    background: #050914 !important; color: #fff; font-family: 'Inter', system-ui, sans-serif;
    transition: opacity .7s ease, transform .8s cubic-bezier(.7,0,.3,1), filter .7s; }
  html:root #preloader.pl.pl-done { opacity: 0; transform: scale(1.6); filter: blur(12px); pointer-events: none; }
  #preloader svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; transition: opacity .8s; }
  #preloader path { stroke-width: 1.5; }
  #preloader .pl-trace { stroke: #2563eb; stroke-dasharray: 1; stroke-dashoffset: 1; }
  #preloader .pl-pulse { stroke: #67e8f9; stroke-width: 3; stroke-linecap: round; stroke-dasharray: .07 2;
    filter: drop-shadow(0 0 5px #22d3ee); animation: pl-flow 1.4s linear infinite; }
  @keyframes pl-flow { from { stroke-dashoffset: .07; } to { stroke-dashoffset: -1; } }
  #preloader .pl-chip, #preloader .pl-id { position: absolute; left: 50%; top: 50%; translate: -50% -50%; }
  #preloader .pl-chip { display: grid; place-items: center; box-sizing: border-box; border-radius: 18px;
    background: #0b1224; border: 1px solid #2563eb; font-size: 36px; font-weight: 600;
    font-variant-numeric: tabular-nums; transition: opacity .4s, scale .5s; }
  #preloader .pl-id { width: 92%; text-align: center; }
  #preloader .pl-name { font-size: clamp(36px,8vw,100px); font-weight: 800; letter-spacing: -.045em; line-height: 1.05;
    background: linear-gradient(90deg, #fff, #67e8f9, #818cf8); -webkit-background-clip: text; background-clip: text;
    color: transparent; clip-path: inset(0 100% 0 0); transition: clip-path .9s cubic-bezier(.7,0,.2,1) .25s; }
  #preloader .pl-role { margin-top: 14px; font-size: clamp(14px,2vw,20px); color: #a5b4cf;
    opacity: 0; transition: opacity .6s ease .8s; }
  #preloader.pl-on svg { opacity: .22; }
  #preloader.pl-on .pl-chip { opacity: 0; scale: 3; }
  #preloader.pl-on .pl-name { clip-path: inset(0 0 0 0); }
  #preloader.pl-on .pl-role { opacity: 1; }
  @media (prefers-reduced-motion: reduce) {
    #preloader .pl-pulse { display: none; }
    #preloader * { transition: none !important; }
    html:root #preloader.pl.pl-done { transform: none; filter: none; }
  }`;

  var style = document.createElement('style');
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  // circuit traces: from the screen edges into the chip
  var w = window.innerWidth, h = window.innerHeight;
  var size = Math.min(170, w * 0.4), gap = size / 8, traces = '', pulses = '';
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d, side) {
    for (var i = 0; i < 6; i++) {
      var k = i - 2.5, px = -d[1], py = d[0];
      var x0 = w / 2 + d[0] * size / 2 + px * k * gap;
      var y0 = h / 2 + d[1] * size / 2 + py * k * gap;
      var run = 16 + (2.5 - Math.abs(k)) * 14, spread = k * (d[0] ? h : w) / 16;
      var x1 = x0 + d[0] * run, y1 = y0 + d[1] * run;
      var x2 = x1 + d[0] * Math.abs(spread) + px * spread;
      var y2 = y1 + d[1] * Math.abs(spread) + py * spread;
      var x3 = d[0] ? (d[0] > 0 ? Math.max(w, x2) : Math.min(0, x2)) : x2;
      var y3 = d[1] ? (d[1] > 0 ? Math.max(h, y2) : Math.min(0, y2)) : y2;
      var path = 'M' + x3 + ' ' + y3 + 'L' + x2 + ' ' + y2 + 'L' + x1 + ' ' + y1 + 'L' + x0 + ' ' + y0;
      traces += '<path class="pl-trace" pathLength="1" d="' + path + '"/>';
      if (i % 2 === side % 2) {
        pulses += '<path class="pl-pulse" pathLength="1" style="animation-delay:-' + (i * 0.37 + side * 0.21) + 's" d="' + path + '"/>';
      }
    }
  });

  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-label', 'Loading ' + NAME + '’s portfolio');
  root.innerHTML =
    '<svg aria-hidden="true">' + traces + pulses + '</svg>' +
    '<div class="pl-chip" aria-hidden="true" style="width:' + size + 'px;height:' + size + 'px">0%</div>' +
    '<div class="pl-id" aria-hidden="true"><div class="pl-name">' + NAME + '</div>' +
    '<div class="pl-role">' + ROLE.replace('&', '&amp;') + '</div></div>';
  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var chip = root.querySelector('.pl-chip');
  var lines = root.querySelectorAll('.pl-trace');
  var start = performance.now();
  var loaded = document.readyState === 'complete';
  var done = false, timer;
  window.addEventListener('load', function () { loaded = true; });

  function tick(now) {
    if (done) return;
    var t = Math.max(0, now - start);
    var f = Math.min(1, t / MIN_MS);
    var p = 1 - Math.pow(1 - f, 2);
    if (!loaded && t < MAX_MS) p = Math.min(p, 0.9);
    chip.textContent = Math.floor(p * 100) + '%';
    chip.style.boxShadow = '0 0 ' + p * 90 + 'px rgba(34,211,238,' + p * 0.6 + ')';
    for (var i = 0; i < lines.length; i++) lines[i].style.strokeDashoffset = 1 - p;
    if (p >= 1) {
      root.classList.add('pl-on');
      timer = setTimeout(finish, HOLD_MS);
      return;
    }
    requestAnimationFrame(tick);
  }

  function finish() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    root.classList.add('pl-done');
    setTimeout(function () {
      if (typeof window.initPortfolioAnimations === 'function') window.initPortfolioAnimations();
    }, 350);
    setTimeout(function () {
      root.remove();
      style.remove();
      document.documentElement.classList.remove('pl-lock');
    }, 850);
  }

  function onKey(e) { if (e.key === 'Escape') finish(); }
  root.addEventListener('click', finish);  // tap anywhere to skip
  document.addEventListener('keydown', onKey);
  requestAnimationFrame(tick);
})();
