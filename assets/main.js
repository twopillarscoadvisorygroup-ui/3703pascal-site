/* 3703 Pascal — menu, plan chooser, active section, sticky phone CTA */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Menu (phones/tablets) */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".top nav");
  if (toggle && nav) {
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
      nav.classList.toggle("open", open);
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setOpen(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* Plan chooser: Step A changes every plan's link, button and wording */
  var chooser = document.getElementById("chooser");
  if (chooser) {
    var plans = chooser.querySelectorAll(".plan");
    function render() {
      var mode = (chooser.querySelector('input[name="start"]:checked') || {}).value || "trial";
      plans.forEach(function (plan) {
        var btn = plan.querySelector(".plan-btn");
        var when = plan.querySelector(".plan-when");
        var price = when.getAttribute("data-when");
        btn.href = mode === "trial" ? plan.getAttribute("data-trial") : plan.getAttribute("data-full");
        btn.textContent = mode === "trial" ? "Start My $1 Trial" : "Go All In";
        btn.setAttribute("aria-label", (mode === "trial" ? "Start my $1 trial of the $" : "Go all in on the $") + price + " per month plan (opens CreditBuilderIQ in a new tab)");
        when.textContent = mode === "trial"
          ? "$1 for 7 days, then $" + price + "/month."
          : "$" + price + " charged at sign‑up, then monthly.";
      });
    }
    chooser.querySelectorAll('input[name="start"]').forEach(function (r) { r.addEventListener("change", render); });
    render();
  }

  /* Highlight the menu item for the section on screen */
  var links = Array.prototype.slice.call(document.querySelectorAll(".menu a"));
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); l.removeAttribute("aria-current"); });
          map[en.target.id].classList.add("active");
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* Sticky "Choose a plan" bar on phones: show after the hero, hide while plans are on screen */
  var sticky = document.getElementById("sticky-cta");
  var hero = document.querySelector(".hero");
  var plansSec = document.getElementById("plans");
  if (sticky && hero && plansSec && "IntersectionObserver" in window) {
    var heroVisible = true, plansVisible = false;
    function sync() { sticky.classList.toggle("show", !heroVisible && !plansVisible); }
    new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; sync(); }).observe(hero);
    new IntersectionObserver(function (e) { plansVisible = e[0].isIntersecting; sync(); }, { rootMargin: "-25% 0px -25% 0px" }).observe(plansSec);
  }
})();
