/* ============================================================
   IMDAD — interactions
   - EN / AR language toggle with RTL switching
   - mobile nav
   - scroll reveal
   ============================================================ */

(function () {
  "use strict";

  var html = document.documentElement;
  var body = document.body;
  var langToggle = document.getElementById("langToggle");
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");

  var current = "en";

  function applyLanguage(lang) {
    current = lang;
    var isAr = lang === "ar";

    html.lang = lang;
    html.dir = isAr ? "rtl" : "ltr";
    body.classList.toggle("rtl", isAr);

    // swap every translatable element
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var val = isAr ? el.getAttribute("data-ar") : el.getAttribute("data-en");
      if (val !== null) el.textContent = val;
    });

    // update the toggle label (show the language you can switch TO)
    if (langToggle) {
      langToggle.querySelector(".lang-active").textContent = isAr ? "ع" : "EN";
      langToggle.querySelector(".lang-inactive").textContent = isAr ? "EN" : "ع";
    }

    document.title = isAr ? "إمداد — توريد المشتقات النفطية" : "IMDAD — Petroleum Derivatives Supply";
  }

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguage(current === "en" ? "ar" : "en");
    });
  }

  // mobile nav
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
