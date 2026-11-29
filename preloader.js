/*!
 * Portfolio preloader: drawn "BP" monogram + circuit traces, live counter, curtain reveal.
 * Self-contained (no GSAP/Tailwind needed). Injects its own CSS + markup.
 * Usage: <script src="preloader.js"></script> as the FIRST script inside <head>.
 */
(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 500 : 2200;   // minimum time the loader stays visible
  var MAX_MS = 8000;                  // failsafe: never trap a visitor

  /* ------------------------------ CSS ------------------------------ */
  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html body #preloader.pl {
    position: fixed; inset: 0; z-index: 99999; overflow: hidden;
    background: transparent !important; color: #f3f4f6;
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }
  .pl-panel {
    position: absolute; left: 0; right: 0; height: 50.5%; background: #0a0a0a;
    transition: transform .95s cubic-bezier(.76, 0, .24, 1) .3s;
  }
  .pl-top { top: 0; } .pl-bot { bottom: 0; }
  .pl-glow {
    position: absolute; left: 50%; top: 50%; width: 70vmin; height: 70vmin;
    transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none;
    background: radial-gradient(circle, rgba(16,185,129,.16), rgba(5,117,230,.07) 45%, transparent 70%);
    animation: pl-breathe 3.2s ease-in-out infinite;
  }
  .pl-stage {
    position: absolute; inset: 0; display: grid; place-items: center;
    transition: opacity .35s ease, transform .6s ease;
  }
  .pl-svg {
    width: min(80vw, 540px); height: auto; overflow: visible;
    filter: drop-shadow(0 0 10px rgba(16,185,129,.45));
    animation: pl-glow 2.4s ease-in-out 2.4s infinite;
  }
  .pl-letter, .pl-trace {
    fill: none; stroke: url(#plg); stroke-linecap: round; stroke-linejoin: round;
    stroke-dasharray: 1 1; stroke-dashoffset: 1; opacity: 0;
  }
  .pl-letter { stroke-width: 9; animation: pl-draw 1.5s cubic-bezier(.65, 0, .35, 1) forwards; }
  .pl-b { animation-delay: .15s; } .pl-p { animation-delay: .6s; }
  .pl-trace { stroke-width: 2; animation: pl-draw 1.1s cubic-bezier(.65, 0, .35, 1) forwards; }
  .pl-t1 { animation-delay: 1.0s; } .pl-t2 { animation-delay: 1.2s; } .pl-t3 { animation-delay: 1.4s; }
  .pl-node {
    fill: #0a0a0a; stroke: #10b981; stroke-width: 2;
    transform-box: fill-box; transform-origin: center; transform: scale(0);
    animation: pl-pop .5s cubic-bezier(.34, 1.56, .64, 1) forwards;
  }
  .pl-n1 { animation-delay: 1.9s; } .pl-n2 { animation-delay: 2.1s; } .pl-n3 { animation-delay: 2.3s; }

  .pl-foot {
    position: absolute; left: 0; right: 0; bottom: 0; padding: 0 clamp(20px, 4vw, 48px) 30px;
    display: flex; align-items: flex-end; justify-content: space-between; gap: 24px;
    transition: opacity .35s ease;
  }
  .pl-count {
    font-weight: 800; font-size: clamp(56px, 11vw, 150px); line-height: .85;
    letter-spacing: -.04em; font-variant-numeric: tabular-nums; color: #fff;
  }
  .pl-count small { font-size: .28em; letter-spacing: 0; margin-left: .12em; color: #10b981; font-weight: 700; }
  .pl-status { display: flex; align-items: center; gap: 10px; font-size: 14px; color: #9ca3af; padding-bottom: 6px; }
  .pl-status i { width: 8px; height: 8px; border-radius: 50%; background: #10b981; animation: pl-blink 1s ease-in-out infinite; }
  .pl-bar {
    position: absolute; left: 0; bottom: 0; height: 3px; width: 100%;
    transform-origin: left; transform: scaleX(0);
    background: linear-gradient(90deg, #10b981, #06b6d4, #3b82f6);
    box-shadow: 0 0 14px rgba(16,185,129,.7);
    transition: opacity .3s ease;
  }

  /* exit: content fades, curtains part */
  .pl-done .pl-stage { opacity: 0; transform: scale(1.05); }
  .pl-done .pl-foot, .pl-done .pl-bar { opacity: 0; }
  .pl-done .pl-top { transform: translateY(-101%); }
  .pl-done .pl-bot { transform: translateY(101%); }
  .pl-done .pl-glow { opacity: 0; transition: opacity .3s ease; }

  @keyframes pl-draw  { 0% { stroke-dashoffset: 1; opacity: 0; } 1% { opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 1; } }
  @keyframes pl-pop   { to { transform: scale(1); } }
  @keyframes pl-glow  { 50% { filter: drop-shadow(0 0 22px rgba(6,182,212,.75)); } }
  @keyframes pl-breathe { 50% { opacity: .55; transform: translate(-50%, -50%) scale(1.12); } }
  @keyframes pl-blink { 50% { opacity: .25; } }

  @media (max-width: 520px) {
    .pl-foot { flex-direction: column; align-items: flex-start; gap: 14px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .pl-letter, .pl-trace { animation: none; stroke-dashoffset: 0; opacity: 1; }
    .pl-node { animation: none; transform: scale(1); }
    .pl-svg, .pl-glow, .pl-status i { animation: none; }
    .pl-panel { transition: opacity .4s ease; }
    .pl-done .pl-top, .pl-done .pl-bot { transform: none; opacity: 0; }
  }`;

  var style = document.createElement('style');
  style.id = 'pl-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  /* ----------------------------- Markup ---------------------------- */
  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-live', 'polite');
  root.setAttribute('aria-label', 'Loading portfolio');
  root.innerHTML =
    '<div class="pl-panel pl-top"></div>' +
    '<div class="pl-panel pl-bot"></div>' +
    '<div class="pl-glow"></div>' +
    '<div class="pl-stage">' +
      '<svg class="pl-svg" viewBox="0 0 300 120" aria-hidden="true">' +
        '<defs><linearGradient id="plg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0">' +
          '<stop offset="0" stop-color="#10b981"/><stop offset=".55" stop-color="#06b6d4"/><stop offset="1" stop-color="#3b82f6"/>' +
        '</linearGradient></defs>' +
        // circuit traces
        '<path class="pl-trace pl-t1" pathLength="1" d="M14 60 H70"/>' +
        '<path class="pl-trace pl-t2" pathLength="1" d="M14 100 H34 L44 110 H70"/>' +
        '<path class="pl-trace pl-t3" pathLength="1" d="M230 42 H262 L272 32 H286"/>' +
        '<circle class="pl-node pl-n1" cx="10" cy="60" r="4"/>' +
        '<circle class="pl-node pl-n2" cx="10" cy="100" r="4"/>' +
        '<circle class="pl-node pl-n3" cx="290" cy="32" r="4"/>' +
        // monogram
        '<path class="pl-letter pl-b" pathLength="1" d="M70 100 V20 H105 Q130 20 130 40 Q130 60 105 60 H70 M105 60 Q138 60 138 80 Q138 100 105 100 H70"/>' +
        '<path class="pl-letter pl-p" pathLength="1" d="M170 100 V20 H205 Q230 20 230 42 Q230 64 205 64 H170"/>' +
      '</svg>' +
    '</div>' +
    '<div class="pl-foot">' +
      '<div class="pl-count"><span id="plNum">0</span><small>%</small></div>' +
      '<div class="pl-status"><i></i><span id="plMsg">Starting up</span></div>' +
    '</div>' +
    '<div class="pl-bar" id="plBar"></div>';

  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var numEl = root.querySelector('#plNum');
  var msgEl = root.querySelector('#plMsg');
  var barEl = root.querySelector('#plBar');

  /* ----------------------------- Logic ----------------------------- */
  var steps = [
    [0, 'Starting up'], [30, 'Loading projects'], [60, 'Connecting the pieces'],
    [90, 'Almost ready'], [100, 'Ready']
  ];
  var lastMsg = -1;
  function render(p) {
    var v = Math.floor(p);
    numEl.textContent = v;
    barEl.style.transform = 'scaleX(' + (p / 100) + ')';
    var idx = 0;
    for (var i = 0; i < steps.length; i++) if (v >= steps[i][0]) idx = i;
    if (idx !== lastMsg) { lastMsg = idx; msgEl.textContent = steps[idx][1]; }
  }

  var start = performance.now();
  var loaded = document.readyState === 'complete';
  var p = 0, finished = false;
  window.addEventListener('load', function () { loaded = true; });

  function tick(now) {
    if (finished) return;
    var t = now - start;
    var ready = (loaded && t >= MIN_MS) || t >= MAX_MS;
    // eases toward 90% while the page loads, then completes once everything is ready
    var target = ready ? 100 : Math.min(90, 90 * (1 - Math.exp(-t / (MIN_MS * 0.55))));
    p += (target - p) * 0.09;
    if (ready && p > 99.4) p = 100;
    render(p);
    if (p >= 100) return finish();
    requestAnimationFrame(tick);
  }

  function finish() {
    finished = true;
    render(100);
    setTimeout(function () {
      root.classList.add('pl-done');
      // start hero animation as the curtains begin to open
      setTimeout(function () {
        if (typeof window.initPortfolioAnimations === 'function') window.initPortfolioAnimations();
      }, 350);
      setTimeout(function () {
        root.remove();
        style.remove();
        document.documentElement.classList.remove('pl-lock');
      }, 1500);
    }, 450);
  }

  requestAnimationFrame(tick);
})();
