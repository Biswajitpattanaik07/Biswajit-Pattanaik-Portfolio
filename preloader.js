(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 400 : 2200;   // minimum loading time before the welcome
  var MAX_MS = 6500;                  // failsafe for slow assets
  var HOLD_MS = reduce ? 700 : 2100;  // time the welcome stays on screen
  var COLS = 7;
  var words = ['Full-Stack', 'Embedded', 'AI / ML', 'DevOps'];
  var NAME = 'Biswajit Pattanaik';

  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html:root #preloader.pl {
    position: fixed; inset: 0; z-index: 99999; overflow: hidden;
    background: transparent !important; color: #fff;
    font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .pl-cols { position: absolute; inset: 0; display: flex; }
  .pl-col { flex: 1 0 0; background: #0a0a0a; margin-right: -1px; transition: transform .9s cubic-bezier(.76,0,.24,1); }
  .pl-done .pl-col { transform: translateY(-101%); }
  .pl-ui { position: absolute; inset: 0; transition: opacity .45s ease, transform .6s cubic-bezier(.76,0,.24,1); }
  .pl-done .pl-ui { opacity: 0; transform: translateY(-48px); }

  .pl-bar { position: absolute; top: 0; left: 0; width: 100%; height: 2px; transform-origin: left; transform: scaleX(0);
    background: linear-gradient(90deg, #10b981, #06b6d4, #3b82f6); }
  .pl-count, .pl-loc { position: absolute; bottom: clamp(20px,3vw,34px); transition: opacity .4s, transform .5s; }
  .pl-count { left: clamp(20px,4vw,48px); font-weight: 300; font-size: clamp(52px,9vw,112px); line-height: .8;
    letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
  .pl-loc { right: clamp(20px,4vw,48px); font-size: 13px; color: #8a9099; }
  .pl-welcome .pl-count, .pl-welcome .pl-loc { opacity: 0; transform: translateY(16px); }

  .pl-stage { position: absolute; inset: 0; display: grid; place-items: center; padding: 0 20px; text-align: center; }
  .pl-stage > div { grid-area: 1 / 1; }
  .pl-words { display: grid; overflow: hidden; padding: .1em; font-weight: 600; letter-spacing: -.03em; font-size: clamp(28px,5vw,60px); }
  .pl-w { grid-area: 1 / 1; transform: translateY(120%); transition: transform .55s cubic-bezier(.16,1,.3,1); }
  .pl-w.on { transform: none; }
  .pl-w.off { transform: translateY(-120%); }
  .pl-welcome .pl-words { visibility: hidden; }

  .pl-hello { font-size: clamp(15px,2vw,20px); color: #9ca3af; margin-bottom: 14px;
    opacity: 0; letter-spacing: .3em; transition: opacity .8s ease, letter-spacing 1.2s cubic-bezier(.16,1,.3,1); }
  .pl-welcome .pl-hello { opacity: 1; letter-spacing: .01em; }
  .pl-name { display: flex; flex-wrap: wrap; justify-content: center; column-gap: .28em;
    font-weight: 700; font-size: clamp(40px,8.5vw,112px); letter-spacing: -.04em; line-height: 1.05; }
  .pl-word { display: flex; overflow: hidden; padding: 0 .04em .14em; }
  .pl-ch { transform: translateY(115%) rotate(8deg); transform-origin: left bottom;
    transition: transform .85s cubic-bezier(.16,1,.3,1); }
  .pl-welcome .pl-ch { transform: none; }
  .pl-line { height: 2px; width: min(220px,50vw); margin: 18px auto 16px; transform: scaleX(0);
    background: linear-gradient(90deg, #34d399, #22d3ee, #60a5fa); transition: transform 1s cubic-bezier(.76,0,.24,1) .55s; }
  .pl-welcome .pl-line { transform: scaleX(1); }
  .pl-role { font-size: clamp(13px,1.6vw,17px); color: #cbd5e1; opacity: 0; transform: translateY(12px);
    transition: opacity .7s ease .85s, transform .7s ease .85s; }
  .pl-welcome .pl-role { opacity: 1; transform: none; }

  @media (prefers-reduced-motion: reduce) {
    #preloader.pl * { transition-duration: 0s !important; transition-delay: 0s !important; }
    #preloader.pl .pl-col { transition: opacity .4s ease !important; }
    .pl-done .pl-col { transform: none; opacity: 0; }
  }`;

  var style = document.createElement('style');
  style.id = 'pl-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  // columns lift from the centre outwards
  var cols = '', mid = (COLS - 1) / 2;
  for (var c = 0; c < COLS; c++) {
    cols += '<div class="pl-col" style="transition-delay:' + (Math.abs(c - mid) * 90) + 'ms"></div>';
  }
  var delay = 0;
  var name = NAME.split(' ').map(function (word) {
    return '<span class="pl-word">' + word.split('').map(function (ch) {
      return '<span class="pl-ch" style="transition-delay:' + (150 + 35 * delay++) + 'ms">' + ch + '</span>';
    }).join('') + '</span>';
  }).join('');

  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-label', 'Loading ' + NAME + '’s portfolio');
  root.innerHTML =
    '<div class="pl-cols">' + cols + '</div>' +
    '<div class="pl-ui" aria-hidden="true">' +
      '<div class="pl-bar"></div>' +
      '<div class="pl-stage">' +
        '<div class="pl-words">' + words.map(function (w) { return '<span class="pl-w">' + w + '</span>'; }).join('') + '</div>' +
        '<div><div class="pl-hello">Welcome to my portfolio</div><div class="pl-name">' + name + '</div>' +
        '<div class="pl-line"></div><div class="pl-role">Full-Stack &amp; Embedded Engineer</div></div>' +
      '</div>' +
      '<div class="pl-count">0</div><div class="pl-loc">Bhubaneswar, India</div>' +
    '</div>';
  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var num = root.querySelector('.pl-count');
  var bar = root.querySelector('.pl-bar');
  var els = root.querySelectorAll('.pl-w');
  var start = performance.now();
  var loaded = document.readyState === 'complete';
  var shown = -1, welcomed = false, done = false, timer;
  window.addEventListener('load', function () { loaded = true; });

  function tick(now) {
    if (welcomed || done) return;
    var t = Math.max(0, now - start);
    var f = Math.min(1, t / MIN_MS);
    var p = (1 - Math.pow(1 - f, 2)) * 100;
    if (!loaded && t < MAX_MS) p = Math.min(p, 90);
    num.textContent = Math.floor(p);
    bar.style.transform = 'scaleX(' + p / 100 + ')';

    var i = Math.min(words.length - 1, Math.floor(f * words.length));
    if (i !== shown) {
      if (shown >= 0) els[shown].className = 'pl-w off';
      els[i].className = 'pl-w on';
      shown = i;
    }
    if (p >= 100) return welcome();
    requestAnimationFrame(tick);
  }

  function welcome() {
    welcomed = true;
    root.classList.add('pl-welcome');
    timer = setTimeout(finish, HOLD_MS);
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
    }, 1300);
  }

  function onKey(e) { if (e.key === 'Escape') finish(); }
  root.addEventListener('click', finish);      // tap anywhere to skip
  document.addEventListener('keydown', onKey);

  requestAnimationFrame(tick);
})();
