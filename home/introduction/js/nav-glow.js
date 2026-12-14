(function () {
  var nav = document.querySelector(".navbar");
  if (!nav) return;
  nav.addEventListener("pointermove", function (e) {
    var r = nav.getBoundingClientRect();
    nav.style.setProperty("--mx", (e.clientX - r.left - 130) + "px");
    nav.style.setProperty("--my", (e.clientY - r.top - 130) + "px");
    nav.style.setProperty("--glow", "1");
  });
  nav.addEventListener("pointerleave", function () {
    nav.style.setProperty("--glow", "0");
  });
})();

(function () {
  var list = document.querySelector(".navbar .nav-links");
  var active = list && list.querySelector("a.is-active");
  if (!active) return;
  list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
})();
