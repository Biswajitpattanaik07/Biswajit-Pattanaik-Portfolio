/*!
 * Professional portfolio preloader
 * Name reveal + hairline progress + smooth curtain exit.
 * Self-contained: injects its own CSS and markup, no GSAP/Tailwind needed.
 * Usage: <script src="preloader.js"></script> as the first script in <head>.
 */
(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 400 : 1900;   // minimum visible time
  var MAX_MS = 6000;                  // failsafe

  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html:root #preloader.pl {
    position: fixed; inset: 0; z-index: 99999; overflow: hidden;
    background: #0a0a0a !important; color: #f5f5f5;
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
    transition: transform .9s cubic-bezier(.76, 0, .24, 1) .15s;
  }
  .pl-done { transform: translateY(-100%); }

  .pl-center {
    position: absolute; inset: 0; display: flex; flex-direction: column;
    align-items: center; justify-content: center; padding: 0 24px; text-align: center;
    transition: opacity .4s ease, transform .6s ease;
  }
  .pl-done .pl-center, .pl-done .pl-meta { opacity: 0; }
  .pl-done .pl-center { transform: translateY(-14px); }

  .pl-name {
    margin: 0; font-weight: 700; font-size: clamp(40px, 8.2vw, 104px);
    letter-spacing: -.035em; line-height: 1.04; color: #f5f5f5;
    display: flex; flex-wrap: wrap; justify-content: center; column-gap: .28em;
  }
  .pl-mask { display: block; overflow: hidden; padding-bottom: .12em; margin-bottom: -.12em; }
  .pl-word { display: block; transform: translateY(110%); animation: pl-rise 1s cubic-bezier(.16, 1, .3, 1) forwards; }
  .pl-mask:nth-child(1) .pl-word { animation-delay: .15s; }
  .pl-mask:nth-child(2) .pl-word { animation-delay: .27s; }

  .pl-role {
    margin: 22px 0 0; font-size: clamp(14px, 1.6vw, 17px); font-weight: 400;
    color: #8b9099; letter-spacing: .01em;
    opacity: 0; animation: pl-fade .8s ease .85s forwards;
  }

  .pl-track {
    margin-top: 44px; width: min(260px, 60vw); height: 1px; background: #262626;
    position: relative; opacity: 0; animation: pl-fade .6s ease 1.05s forwards;
  }
  .pl-fill {
    position: absolute; inset: 0; background: #10b981; transform-origin: left;
    transform: scaleX(0); box-shadow: 0 0 8px rgba(16, 185, 129, .5);
  }

  .pl-meta {
    position: absolute; left: 0; right: 0; bottom: 0;
    padding: 0 clamp(20px, 4vw, 48px) clamp(20px, 3.5vw, 36px);
    display: flex; justify-content: space-between; align-items: baseline;
    font-size: 13px; color: #6b7078; opacity: 0; animation: pl-fade .8s ease 1.1s forwards;
    transition: opacity .4s ease;
  }
  .pl-count { font-variant-numeric: tabular-nums; font-size: 15px; color: #c9ccd1; font-weight: 500; }

  @keyframes pl-rise { to { transform: translateY(0); } }
  @keyframes pl-fade { to { opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .pl-word { transform: none; animation: none; }
    .pl-role, .pl-track, .pl-meta { animation: none; opacity: 1; }
    html:root #preloader.pl { transition: opacity .4s ease; }
    .pl-done { transform: none; opacity: 0; }
  }`;

  var style = document.createElement('style');
  style.id = 'pl-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-live', 'polite');
  root.setAttribute('aria-label', 'Loading portfolio');
  root.innerHTML =
    '<div class="pl-center">' +
      '<h1 class="pl-name">' +
        '<span class="pl-mask"><span class="pl-word">Biswajit</span></span>' +
        '<span class="pl-mask"><span class="pl-word">Pattanaik</span></span>' +
      '</h1>' +
      '<p class="pl-role">Full-Stack &amp; Embedded Engineer</p>' +
      '<div class="pl-track"><div class="pl-fill" id="plFill"></div></div>' +
    '</div>' +
    '<div class="pl-meta"><span>Portfolio 2026</span><span class="pl-count"><span id="plNum">0</span>%</span></div>';

  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var numEl = root.querySelector('#plNum');
  var fillEl = root.querySelector('#plFill');

  function render(p) {
    numEl.textContent = Math.floor(p);
    fillEl.style.transform = 'scaleX(' + (p / 100) + ')';
  }

  var start = performance.now();
  var loaded = document.readyState === 'complete';
  var p = 0, finished = false;
  window.addEventListener('load', function () { loaded = true; });

  function tick(now) {
    if (finished) return;
    var t = now - start;
    var ready = (loaded && t >= MIN_MS) || t >= MAX_MS;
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
      setTimeout(function () {
        if (typeof window.initPortfolioAnimations === 'function') window.initPortfolioAnimations();
      }, 300);
      setTimeout(function () {
        root.remove();
        style.remove();
        document.documentElement.classList.remove('pl-lock');
      }, 1300);
    }, 350);
  }

  requestAnimationFrame(tick);
})();
