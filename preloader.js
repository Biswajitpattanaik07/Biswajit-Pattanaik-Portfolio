(function () {
  if (window.__plMounted) return;
  window.__plMounted = true;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MAX_MS = 7000;                  // failsafe for slow assets
  var HOLD_MS = reduce ? 700 : 3200;  // time the name stays
  var NAME = 'Biswajit Pattanaik';
  var LINES = [
    '$ ssh guest@biswajit.dev',
    '[ OK ] loading full-stack modules',
    '[ OK ] flashing embedded firmware',
    '[ OK ] training AI / ML models',
    '[ OK ] starting DevOps pipeline',
    '$ ./portfolio --launch'
  ];

  var css = `
  html.pl-lock, html.pl-lock body { overflow: hidden !important; }
  html:root #preloader.pl { position: fixed; inset: 0; z-index: 99999; overflow: hidden;
    background: #020805 !important; color: #3dff8b; font-family: ui-monospace, 'JetBrains Mono', Consolas, monospace;
    text-shadow: 0 0 8px rgba(61,255,139,.6); }
  #preloader canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .22; }
  #preloader::after { content: ''; position: absolute; inset: 0; pointer-events: none;
    background: repeating-linear-gradient(transparent 0 2px, rgba(0,0,0,.35) 2px 4px); }
  #preloader .pl-term { position: absolute; left: 50%; top: 50%; translate: -50% -50%; width: min(560px,88vw);
    font-size: clamp(12px,3.4vw,16px); line-height: 2; }
  #preloader .pl-log { white-space: pre-wrap; min-height: 12em; }
  #preloader .pl-log::after { content: '█'; animation: pl-blink .8s steps(1) infinite; }
  #preloader .pl-bar { margin-top: 16px; white-space: pre; }
  #preloader .pl-win { position: absolute; inset: 0; display: none; place-content: center; text-align: center; padding: 0 16px; }
  #preloader .pl-ok { font-size: 14px; }
  #preloader .pl-name { position: relative; margin-top: 10px; color: #fff; font-weight: 700;
    font-size: clamp(30px,7vw,84px); line-height: 1.1; animation: pl-glitch .7s steps(2) 2; }
  #preloader .pl-role { margin-top: 14px; font-size: clamp(13px,2vw,18px); }
  #preloader.pl-on .pl-term { display: none; }
  #preloader.pl-on .pl-win { display: grid; }
  html:root #preloader.pl.pl-done { animation: pl-off .65s ease-in forwards; pointer-events: none; }
  #preloader .pl-term { animation: pl-on .5s ease-out, pl-jolt 1.8s steps(1) .6s infinite; }
  #preloader .pl-scan { position: absolute; left: 0; top: 0; width: 100%; height: 18vh; pointer-events: none;
    background: linear-gradient(transparent, rgba(61,255,139,.16), transparent); animation: pl-scan 2.2s linear infinite; }
  #preloader .pl-ring { position: absolute; left: 50%; top: 50%; width: 80px; height: 80px; margin: -40px;
    border: 2px solid #3dff8b; border-radius: 50%; opacity: 0; box-shadow: 0 0 20px #3dff8b; }
  #preloader.pl-on .pl-ring { animation: pl-ring 1.2s ease-out; }
  #preloader.pl-on .pl-ring + .pl-ring { animation-delay: .2s; }
  #preloader.pl-on { animation: pl-shake .4s steps(2); }
  #preloader.pl-on .pl-ok { animation: pl-blink .25s steps(1) 4; }
  #preloader.pl-on .pl-role { animation: pl-type .8s steps(32) .5s both; }
  @keyframes pl-on { from { transform: scaleY(.01); filter: brightness(6); } }
  @keyframes pl-jolt { 8% { transform: translateX(-4px) skewX(3deg); } 12% { transform: none; } }
  @keyframes pl-scan { from { transform: translateY(-20vh); } to { transform: translateY(110vh); } }
  @keyframes pl-ring { from { opacity: 1; } to { opacity: 0; transform: scale(18); } }
  @keyframes pl-shake { 25% { transform: translate(-8px,4px); } 50% { transform: translate(7px,-5px); } 75% { transform: translate(-4px,-2px); } }
  @keyframes pl-type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
  @keyframes pl-blink { 50% { opacity: 0; } }
  @keyframes pl-glitch {
    0%,100% { translate: 0; text-shadow: 0 0 12px #3dff8b; }
    25% { translate: -6px 1px; text-shadow: 7px 0 #ff2d6f, -7px 0 #22d3ee; }
    75% { translate: 5px -2px; text-shadow: -6px 0 #ff2d6f, 6px 0 #22d3ee; } }
  @keyframes pl-off {
    40% { transform: scaleY(.006); filter: brightness(8); opacity: 1; }
    100% { transform: scale(0,.006); filter: brightness(8); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    #preloader canvas, #preloader .pl-scan, #preloader .pl-ring { display: none; }
    #preloader *, #preloader *::after { animation: none !important; }
    html:root #preloader.pl.pl-done { animation: none !important; opacity: 0; transition: opacity .4s; }
  }`;

  var style = document.createElement('style');
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);

  var root = document.createElement('div');
  root.id = 'preloader';
  root.className = 'pl';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-label', 'Loading ' + NAME + '’s portfolio');
  root.innerHTML =
    '<canvas aria-hidden="true"></canvas><div class="pl-scan"></div><div class="pl-ring"></div><div class="pl-ring"></div>' +
    '<div class="pl-term" aria-hidden="true"><div class="pl-log"></div><div class="pl-bar"></div></div>' +
    '<div class="pl-win" aria-hidden="true"><div class="pl-ok">ACCESS GRANTED</div>' +
    '<div class="pl-name">' + NAME + '</div>' +
    '<div class="pl-role">&gt; Full-Stack &amp; Embedded Engineer</div></div>';
  (document.body || document.documentElement).appendChild(root);
  document.documentElement.classList.add('pl-lock');

  var log = root.querySelector('.pl-log');
  var bar = root.querySelector('.pl-bar');
  var text = LINES.join('\n');
  var loaded = document.readyState === 'complete';
  var done = false, shown = 0, timer, rain;
  var start = performance.now();
  window.addEventListener('load', function () { loaded = true; });

  // falling code in the background
  var cv = root.querySelector('canvas'), g = cv.getContext('2d');
  cv.width = window.innerWidth; cv.height = window.innerHeight;
  var drops = [];
  for (var c = 0; c < cv.width / 16; c++) drops.push(Math.random() * cv.height / 16);
  if (!reduce) rain = setInterval(function () {
    g.fillStyle = 'rgba(2,8,5,.15)';
    g.fillRect(0, 0, cv.width, cv.height);
    g.fillStyle = '#3dff8b';
    g.font = '14px monospace';
    drops.forEach(function (y, i) {
      g.fillText(Math.random() < .5 ? '0' : '1', i * 16, y * 16);
      drops[i] = y * 16 > cv.height && Math.random() > .95 ? 0 : y + 1;
    });
  }, 55);

  function type() {
    var t = performance.now() - start;
    shown = reduce ? text.length : Math.min(text.length, shown + 3);
    log.textContent = text.slice(0, shown);
    var p = shown / text.length;
    if (!loaded && t < MAX_MS) p = Math.min(p, 0.9);
    var n = Math.floor(p * 20);
    bar.textContent = '[' + '#'.repeat(n) + '.'.repeat(20 - n) + '] ' + Math.floor(p * 100) + '%';
    if (p >= 1) {
      timer = setTimeout(function () {
        root.classList.add('pl-on');
        assemble();
        timer = setTimeout(finish, HOLD_MS);
      }, 300);
      return;
    }
    // pause briefly at the end of each line
    timer = setTimeout(type, text[shown - 1] === '\n' ? 180 : 30);
  }

  // code particles fly in to form the name and dodge the pointer
  var mx = -999, my = -999, frame;
  root.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; });
  function assemble() {
    if (reduce) return;
    var W = window.innerWidth, H = window.innerHeight;
    var el = root.querySelector('.pl-name');
    var lines = W < 600 ? NAME.split(' ') : [NAME];
    var off = document.createElement('canvas'), o = off.getContext('2d');
    off.width = W; off.height = H;
    o.font = '700 100px monospace';
    var widest = Math.max.apply(null, lines.map(function (l) { return o.measureText(l).width; }));
    var fs = Math.min(110, 100 * W * 0.9 / widest);
    el.style.fontSize = fs + 'px';
    el.style.animation = 'none';
    el.style.color = 'transparent';
    el.style.textShadow = 'none';
    el.innerHTML = lines.join('<br>');
    var box = el.getBoundingClientRect(), base = root.getBoundingClientRect();
    o.font = '700 ' + fs + 'px monospace';
    o.textAlign = 'center';
    o.textBaseline = 'middle';
    lines.forEach(function (l, i) { o.fillText(l, W / 2, box.top - base.top + fs * 1.1 * (i + .5)); });

    var data = o.getImageData(0, 0, W, H).data, dots = [], step = W < 600 ? 3 : 4;
    for (var y = 0; y < H; y += step) {
      for (var x = 0; x < W; x += step) {
        if (data[(y * W + x) * 4 + 3] > 128) {
          dots.push({ x: Math.random() * W, y: Math.random() * H, tx: x, ty: y, vx: 0, vy: 0 });
        }
      }
    }
    var fx = document.createElement('canvas'), g = fx.getContext('2d');
    fx.width = W; fx.height = H;
    root.appendChild(fx);
    fx.style.cssText = 'opacity:1;pointer-events:none';
    (function draw() {
      g.clearRect(0, 0, W, H);
      dots.forEach(function (d) {
        var dx = d.x - mx, dy = d.y - my, r = Math.hypot(dx, dy);
        if (r < 70 && r > 0) { d.vx += dx / r * 3; d.vy += dy / r * 3; }
        d.vx = (d.vx + (d.tx - d.x) * .025) * .82;
        d.vy = (d.vy + (d.ty - d.y) * .025) * .82;
        d.x += d.vx; d.y += d.vy;
        g.fillStyle = Math.abs(d.vx) + Math.abs(d.vy) > 2 ? '#3dff8b' : '#fff';
        g.fillRect(d.x, d.y, step - 1, step - 1);
      });
      frame = requestAnimationFrame(draw);
    })();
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
      clearInterval(rain);
      cancelAnimationFrame(frame);
      root.remove();
      style.remove();
      document.documentElement.classList.remove('pl-lock');
    }, 700);
  }

  function onKey(e) { if (e.key === 'Escape') finish(); }
  root.addEventListener('click', finish);  // tap anywhere to skip
  document.addEventListener('keydown', onKey);
  type();
})();
