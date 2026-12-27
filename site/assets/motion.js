(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  document.documentElement.classList.add("fc-anim-ready");

  function tag(selector, type, staggerMs) {
    var nodes = document.querySelectorAll(selector);
    Array.prototype.forEach.call(nodes, function (el, i) {
      if (el.closest("#fc-adm-backdrop") || el.closest("#fc-adm-bar")) return;
      if (!el.hasAttribute("data-vfx")) el.setAttribute("data-vfx", type);
      if (staggerMs) {
        el.style.setProperty("--vfx-d", ((i % 6) * staggerMs) + "ms");
      }
    });
  }

  // Assign pro-level VFX animations across Homepage, Portfolio, Packages & Digital Solution
  tag("section h2, .cat-head", "wipe", 0);
  tag(".fc-hero-bar-in > div", "rise", 80);
  tag(".fc-reel-card", "reel", 75);
  tag(".fc-bcard, .cat-grid .pv, #portfolio > a, .fc-step-btn, .fc-faq-item, blockquote, #contact > div, #reviews > div, .ds-box, .ds-hero", "rise", 70);
  tag("#reel, .fc-step-stage", "rise", 60);

  var targets = document.querySelectorAll("[data-vfx]");
  if (!("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(targets, function (el) { el.classList.add("is-in"); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

  Array.prototype.forEach.call(targets, function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add("is-in");
    } else {
      io.observe(el);
    }
  });
})();
