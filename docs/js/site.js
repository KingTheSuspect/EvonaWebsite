(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var bar = document.getElementById("topbar");
  var toTop = document.querySelector(".to-top");
  var band = document.querySelector(".band");
  var bandImg = band ? band.querySelector("img") : null;

  function update() {
    var y = window.scrollY || window.pageYOffset;
    bar.classList.toggle("is-scrolled", y > 5);
    if (toTop) toTop.classList.toggle("is-visible", y > window.innerHeight / 2);

    if (bandImg && !reduceMotion.matches) {
      var r = band.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        var amp = band.offsetHeight > 400 ? 30 : 16;
        bandImg.style.setProperty("--py", (-p * amp).toFixed(1) + "px");
      }
    }
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  var drawer = document.getElementById("drawer");
  var burger = document.querySelector(".burger");
  var overlay = document.querySelector(".drawer-overlay");
  var closeBtn = drawer.querySelector(".drawer-close");

  function setMenu(open, restoreFocus) {
    root.classList.toggle("drawer-open", open);
    drawer.inert = !open;
    burger.setAttribute("aria-expanded", String(open));
    if (open) {
      closeBtn.focus();
    } else if (restoreFocus) {
      burger.focus({ preventScroll: true });
    }
  }

  burger.addEventListener("click", function () {
    setMenu(true);
  });
  closeBtn.addEventListener("click", function () {
    setMenu(false, true);
  });
  overlay.addEventListener("click", function () {
    setMenu(false, true);
  });
  drawer.querySelectorAll(".drawer-nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      setMenu(false, false);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && root.classList.contains("drawer-open")) setMenu(false, true);
  });
  window.matchMedia("(min-width: 993px)").addEventListener("change", function (e) {
    if (e.matches && root.classList.contains("drawer-open")) setMenu(false, false);
  });

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var items = document.querySelectorAll("[data-reveal]");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    root.classList.add("reveal-on");
    items.forEach(function (el) {
      io.observe(el);
    });
  }
})();
