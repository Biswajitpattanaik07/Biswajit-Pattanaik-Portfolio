
(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 400 : 2400;   // minimum time before the name reveal
  var MAX_MS = 6500;                  // failsafe
  var STEP_MS = 480;                  // time each word stays on screen
  var COLS = 7;
  var words = ['Full-Stack', 'Embedded', 'AI / ML', 'DevOps', 'Biswajit Pattanaik'];

  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html:root #preloader.pl {
    position: fixed; inset: 0; z-index: 99999; overflow: hidden;
    background: transparent !important; color: #fff;
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .pl-cols { position: absolute; inset: 0; display: flex; }
  .pl-col {
    flex: 1 0 0; background: #0a0a0a; margin-right: -1px;
    transition: transform .95s cubic-bezier(.76, 0, .24, 1);
  }
  .pl-done .pl-col { transform: translateY(-101%); }

  .pl-ui { position: absolute; inset: 0; transition: opacity .35s ease; }
  .pl-done .pl-ui { opacity: 0; }

  .pl-bar {
    position: absolute; top: 0; left: 0; width: 100%; height: 2px;
    transform-origin: left; transform: scaleX(0);
    background: linear-gradient(90deg, #10b981, #06b6d4, #3b82f6);
    box-shadow: 0 0 12px rgba(16, 185, 129, .6);
  }
  .pl-top, .pl-bottom {
    position: absolute; left: 0; right: 0; display: flex; justify-content: space-between;
    padding: 0 clamp(20px, 4vw, 48px);
  }
  .pl-top { top: 26px; font-size: 14px; font-weight: 600; color: #e5e7eb; }
  .pl-top span:last-child { color: #6b7078; font-weight: 400; }
  .pl-bottom { bottom: clamp(16px, 3vw, 34px); align-items: flex-end; }
  .pl-count {
    font-weight: 300; font-size: clamp(64px, 12vw, 168px); line-height: .8;
    letter-spacing: -.05em; font-variant-numeric: tabular-nums; color: #fff;
  }
  .pl-count small { font-size: .22em; letter-spacing: 0; color: #6b7078; margin-left: .15em; font-weight: 400; }
  .pl-loc { font-size: 13px; color: #6b7078; padding-bottom: 6px; text-align: right; }

  .pl-stage {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    padding: 0 20px; pointer-events: none;
  }
  .pl-words {
    display: grid; justify-items: center; overflow: hidden;
    padding: .06em .04em .2em; font-weight: 700; letter-spacing: -.04em; line-height: 1;
    font-size: clamp(30px, 8.5vw, 116px); text-align: center;
  }
  .pl-w {
    grid-area: 1 / 1; white-space: nowrap; transform: translateY(110%);
    transition: transform .65s cubic-bezier(.16, 1, .3, 1);
  }
  .pl-w.on  { transform: translateY(0); }
  .pl-w.off { transform: translateY(-110%); }
  .pl-w.final {
    background: linear-gradient(90deg, #34d399, #22d3ee 55%, #60a5fa);
    -webkit-background-clip: text; background-clip: text;
    color: transparent; -webkit-text-fill-color: transparent;
  }

  @media (prefers-reduced-motion: reduce) {
    .pl-w { transition: none; }
    .pl-col { transition: opacity .4s ease; }
    .pl-done .pl-col { transform: none; opacity: 0; }
  }`;

  var style = document.createElement('style');
  style.id = 'pl-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var colsHtml = '';
  for (var c = 0; c < COLS; c++) {
    colsHtml += '<div class="pl-col" style="transition-delay:' + (c * 70) + 'ms"></div>';
  }
  var wordsHtml = '';
  for (var w = 0; w < words.length; w++) {
    wordsHtml += '<span class="pl-w' + (w === words.length - 1 ? ' final' : '') + '">' + words[w] + '</span>';
  }

  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-live', 'polite');
  root.setAttribute('aria-label', 'Loading portfolio');
  root.innerHTML =
    '<div class="pl-cols">' + colsHtml + '</div>' +
    '<div class="pl-ui">' +
      '<div class="pl-bar" id="plBar"></div>' +
      '<div class="pl-top"><span>[BISWAJIT.site]</span><span>Portfolio 2026</span></div>' +
      '<div class="pl-stage"><div class="pl-words" id="plWords">' + wordsHtml + '</div></div>' +
      '<div class="pl-bottom">' +
        '<div class="pl-count"><span id="plNum">0</span><small>%</small></div>' +
        '<div class="pl-loc">Bhubaneswar, India</div>' +
      '</div>' +
    '</div>';

  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var numEl = root.querySelector('#plNum');
  var barEl = root.querySelector('#plBar');
  var wordEls = root.querySelectorAll('.pl-w');

  var shown = -1, lastStep = 0;
  function showWord(i) {
    if (shown >= 0) { wordEls[shown].classList.remove('on'); wordEls[shown].classList.add('off'); }
    wordEls[i].classList.add('on');
    shown = i;
  }

  function render(p) {
    numEl.textContent = Math.floor(p);
    barEl.style.transform = 'scaleX(' + (p / 100) + ')';
  }

  var start = performance.now();
  var loaded = document.readyState === 'complete';
  var p = 0, finishing = false;
  window.addEventListener('load', function () { loaded = true; });

  function tick(now) {
    var t = now - start;
    var ready = (loaded && t >= MIN_MS) || t >= MAX_MS;
    var target = ready ? 100 : Math.min(90, 90 * (1 - Math.exp(-t / (MIN_MS * 0.42))));
    p += (target - p) * 0.09;
    if (ready && p > 99.4) p = 100;
    render(p);

    // words advance one step at a time so each one is readable
    var wanted = p >= 100 ? words.length - 1 : Math.min(words.length - 2, Math.floor(p / 25));
    if (shown === -1 && t > 150) { showWord(0); lastStep = now; }
    else if (shown >= 0 && shown < wanted && now - lastStep > (reduce ? 0 : STEP_MS)) {
      showWord(shown + 1); lastStep = now;
    }

    if (p >= 100 && shown === words.length - 1 && !finishing) {
      finishing = true;
      setTimeout(finish, reduce ? 200 : 900);   // hold on the name
      return;
    }
    requestAnimationFrame(tick);
  }

  function finish() {
    root.classList.add('pl-done');
    setTimeout(function () {
      if (typeof window.initPortfolioAnimations === 'function') window.initPortfolioAnimations();
    }, 350);
    setTimeout(function () {
      root.remove();
      style.remove();
      document.documentElement.classList.remove('pl-lock');
    }, 1700);
  }

  requestAnimationFrame(tick);
})();
