(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MIN_MS = reduce ? 400 : 2200;   // minimum loading time before the welcome
  var MAX_MS = 6500;                  // failsafe for slow assets
  var HOLD_MS = reduce ? 700 : 2600;  // time the welcome stays on screen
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
  .pl-words { display: grid; overflow: hidden; padding: .1em; font-weight: 600; letter-spacing: -.03em; font-size: clamp(26px,4vw,46px); }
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

  .pl-fx { position: absolute; inset: 0; width: 100%; height: 100%; }
  .pl-glow { position: absolute; width: 70vmax; height: 70vmax; border-radius: 50%; opacity: .28;
    background: radial-gradient(circle, #10b981, transparent 65%); top: -30vmax; left: -20vmax; animation: pl-drift 7s ease-in-out infinite alternate; }
  .pl-glow + .pl-glow { background: radial-gradient(circle, #6366f1, transparent 65%); top: auto; left: auto; bottom: -32vmax; right: -22vmax; animation-direction: alternate-reverse; }
  @keyframes pl-drift { to { transform: translate(12vmax, 8vmax) scale(1.2); } }
  .pl-ring { width: min(82vw, 360px); transform: rotate(-90deg); fill: none; transition: opacity .5s, scale .9s cubic-bezier(.16,1,.3,1); }
  .pl-ring circle { stroke-width: 1.5; }
  .pl-ring .pl-orbit { stroke: #475569; stroke-dasharray: 1 7; transform-origin: center; animation: pl-spin 18s linear infinite; }
  .pl-ring .pl-arc { stroke: #22d3ee; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: 100; filter: drop-shadow(0 0 6px #22d3ee); }
  @keyframes pl-spin { to { transform: rotate(360deg); } }
  .pl-welcome .pl-ring { opacity: 0; scale: 2.2; }
  .pl-ch { background: linear-gradient(100deg, #fff 35%, #34d399 45%, #22d3ee 50%, #818cf8 55%, #fff 65%) 100% 0 / 300% 100%;
    -webkit-background-clip: text; background-clip: text; color: transparent; }
  .pl-welcome .pl-ch { animation: pl-shine 1.8s ease-in-out .7s both; }
  @keyframes pl-shine { to { background-position: 0 0; } }

  @media (prefers-reduced-motion: reduce) {
    #preloader.pl .pl-glow, #preloader.pl .pl-orbit, #preloader.pl .pl-ch { animation: none !important; }
    #preloader.pl .pl-fx { display: none; }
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
      '<div class="pl-glow"></div><div class="pl-glow"></div><canvas class="pl-fx"></canvas>' +
      '<div class="pl-bar"></div>' +
      '<div class="pl-stage">' +
        '<div><svg class="pl-ring" viewBox="0 0 200 200"><circle class="pl-orbit" cx="100" cy="100" r="98"/><circle class="pl-arc" cx="100" cy="100" r="90" pathLength="100"/></svg></div>' +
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

  var arc = root.querySelector('.pl-arc');
  var cv = root.querySelector('.pl-fx'), g = cv.getContext('2d'), dots = [], W, H;
  function size() {
    var d = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  }
  size();
  window.addEventListener('resize', size);
  for (var n = Math.min(90, Math.round(W / 14) + 20); n > 0; n--) {
    dots.push({ x: Math.random() * W, y: Math.random() * H, vx: Math.random() - .5, vy: Math.random() - .5 });
  }
  var mx = -999, my = -999;
  root.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; });

  // drifting network; links follow the pointer, and the welcome sends a burst outwards
  function draw() {
    if (!cv.isConnected) return window.removeEventListener('resize', size);
    g.clearRect(0, 0, W, H);
    g.fillStyle = '#67e8f9'; g.strokeStyle = '#38bdf8';
    for (var i = 0; i < dots.length; i++) {
      var a = dots[i];
      a.x += a.vx; a.y += a.vy; a.vx *= .97; a.vy *= .97;
      a.vx += (Math.random() - .5) * .08; a.vy += (Math.random() - .5) * .08;
      a.x = (a.x + W) % W; a.y = (a.y + H) % H;
      g.globalAlpha = .8; g.fillRect(a.x, a.y, 2, 2);
      for (var j = i + 1; j <= dots.length; j++) {
        var b = j < dots.length ? dots[j] : { x: mx, y: my };
        var r = Math.hypot(a.x - b.x, a.y - b.y);
        if (r < 120) { g.globalAlpha = (1 - r / 120) * .4; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
      }
    }
    requestAnimationFrame(draw);
  }
  if (!reduce) requestAnimationFrame(draw);

  function tick(now) {
    if (welcomed || done) return;
    var t = Math.max(0, now - start);
    var f = Math.min(1, t / MIN_MS);
    var p = (1 - Math.pow(1 - f, 2)) * 100;
    if (!loaded && t < MAX_MS) p = Math.min(p, 90);
    num.textContent = Math.floor(p);
    arc.style.strokeDashoffset = 100 - p;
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
    dots.forEach(function (a) {
      var ang = Math.atan2(a.y - H / 2, a.x - W / 2), v = 6 + Math.random() * 8;
      a.vx = Math.cos(ang) * v; a.vy = Math.sin(ang) * v;
    });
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
