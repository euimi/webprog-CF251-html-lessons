(function () {
  var KEY = 'yumi-theme', root = document.documentElement, button;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    if (!button) return;
    var dark = theme === 'dark';
    button.textContent = dark ? '\u2600\uFE0E light mode' : '\u263E dark mode';
    button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  apply(saved() || 'light');
  document.addEventListener('DOMContentLoaded', function () {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.onclick = function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    };
    document.body.appendChild(button);
    apply(root.getAttribute('data-theme'));
  });
  window.addEventListener('pageshow', function () { if (saved()) apply(saved()); });
})();
