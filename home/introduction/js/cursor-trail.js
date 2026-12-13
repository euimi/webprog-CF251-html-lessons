(function () {
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

  var SYMBOLS = ['\u2661', '\u2726', '\u2661', '\u2727'];
  var LIGHT = ['#f29ab8', '#f0b3bb', '#e98aa8', '#f7c6d4'];
  var DARK  = ['#f4b6cc', '#e8b9cd', '#f0b3bb', '#d9a0b8'];
  var GAP = 18;
  var LIFE = 800;
  var MAX = 50;

  var style = document.createElement('style');
  style.textContent =
    '.ctrail{position:fixed;pointer-events:none;z-index:2147483647;line-height:1;' +
    'font-family:Arial,sans-serif;text-shadow:0 0 3px rgba(255,255,255,.35);' +
    'animation:ctrail-fade ' + LIFE + 'ms ease-out forwards}' +
    '@keyframes ctrail-fade{from{opacity:1;transform:translateY(0) scale(1)}' +
    'to{opacity:0;transform:translateY(20px) scale(.3)}}';
  document.head.appendChild(style);

  var lastX = -999, lastY = -999, count = 0, i = 0;

  window.addEventListener('mousemove', function (e) {
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    if (dx * dx + dy * dy < GAP * GAP || count >= MAX) return;
    lastX = e.clientX; lastY = e.clientY;

    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var colors = dark ? DARK : LIGHT;
    var s = document.createElement('span');
    s.className = 'ctrail';
    s.textContent = SYMBOLS[i % SYMBOLS.length];
    s.style.color = colors[i % colors.length];
    s.style.fontSize = (14 + (i % 3) * 4) + 'px';
    s.style.left = (e.clientX + 8) + 'px';
    s.style.top = (e.clientY + 8) + 'px';
    i++; count++;
    (document.body || document.documentElement).appendChild(s);
    setTimeout(function () { s.remove(); count--; }, LIFE);
  }, { passive: true });
})();
