(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 400 : 1800;  // minimum time on screen
  var MAX_MS = 6000;                 // failsafe for slow assets
  var HOLD_MS = 350;                 // pause at 100% before leaving
  var NAME = 'Biswajit Pattanaik';
  var ROLE = 'Full-Stack & Embedded Engineer';

  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html:root #preloader.pl {
    position: fixed; inset: 0; z-index: 99999;
    display: flex; flex-direction: column; justify-content: center; align-items: center;
    padding: 24px; box-sizing: border-box; text-align: center;
    background: #0c1220 !important; color: #f5f7fa;
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: transform .8s cubic-bezier(.76,0,.24,1), opacity .4s ease;
  }
  html:root #preloader.pl.pl-done { transform: translateY(-100%); pointer-events: none; }
  #preloader .pl-mask { overflow: hidden; padding-bottom: .12em; }
  #preloader .pl-mask > div { animation: pl-rise .9s cubic-bezier(.16,1,.3,1) both; }
  #preloader .pl-name { font-size: clamp(30px,5.5vw,64px); font-weight: 600; letter-spacing: -.035em; line-height: 1.1; }
  #preloader .pl-role { margin-top: 8px; font-size: clamp(14px,1.6vw,17px); color: #9aa6b8; animation-delay: .12s; }
  #preloader .pl-progress { width: min(320px,70vw); margin-top: 40px; }
  #preloader .pl-track { height: 2px; background: #243049; overflow: hidden; }
  #preloader .pl-bar { height: 100%; background: #5b8cff; transform: scaleX(0); transform-origin: left; }
  #preloader .pl-count { margin-top: 12px; text-align: right; font-size: 13px; color: #9aa6b8; font-variant-numeric: tabular-nums; }
  @keyframes pl-rise { from { transform: translateY(110%); } }

  @media (prefers-reduced-motion: reduce) {
    #preloader .pl-mask > div { animation: none; }
    html:root #preloader.pl.pl-done { transform: none; opacity: 0; }
  }`;

  var style = document.createElement('style');
  style.id = 'pl-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-label', 'Loading ' + NAME + '’s portfolio');
  root.innerHTML =
    '<div aria-hidden="true">' +
      '<div class="pl-mask"><div class="pl-name"></div></div>' +
      '<div class="pl-mask"><div class="pl-role"></div></div>' +
    '</div>' +
    '<div class="pl-progress" aria-hidden="true">' +
      '<div class="pl-track"><div class="pl-bar"></div></div>' +
      '<div class="pl-count">0%</div>' +
    '</div>';
  root.querySelector('.pl-name').textContent = NAME;
  root.querySelector('.pl-role').textContent = ROLE;
  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var bar = root.querySelector('.pl-bar');
  var num = root.querySelector('.pl-count');
  var start = performance.now();
  var loaded = document.readyState === 'complete';
  var done = false;
  window.addEventListener('load', function () { loaded = true; });

  function tick(now) {
    if (done) return;
    var t = Math.max(0, now - start);
    var f = Math.min(1, t / MIN_MS);
    var p = (1 - Math.pow(1 - f, 3)) * 100;
    if (!loaded && t < MAX_MS) p = Math.min(p, 90);  // wait for the page
    bar.style.transform = 'scaleX(' + p / 100 + ')';
    num.textContent = Math.floor(p) + '%';
    if (p >= 100) return setTimeout(finish, HOLD_MS);
    requestAnimationFrame(tick);
  }

  function finish() {
    if (done) return;
    done = true;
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
