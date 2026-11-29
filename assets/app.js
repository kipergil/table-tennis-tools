(function () {
  "use strict";

  var R = window.TTRender;
  var CATS = window.CATEGORIES || {};
  var GROUPS = R.split(window.TOOLS);
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");
  var clubGrid = document.getElementById("clubGrid");

  // the cards are already in the HTML (scripts/build-cards.js); these keep them
  // in step with assets/tools.js and redraw the player grid when a filter changes
  function renderFilters(active) { filters.innerHTML = R.filters(CATS, GROUPS.player, active); }
  function renderGrid(active) {
    grid.classList.toggle("is-filtered", active !== "all");
    grid.innerHTML = R.playerGrid(GROUPS, CATS, active);
    observeReveal(grid.querySelectorAll(".card"));
  }
  function renderClub() {
    if (!clubGrid) return;
    clubGrid.innerHTML = R.clubGrid(GROUPS, CATS, window.LEAD);
    observeReveal(clubGrid.querySelectorAll(".card"));
  }

  filters.addEventListener("click", function (e) {
    var b = e.target.closest(".filter");
    if (!b) return;
    renderFilters(b.dataset.cat);
    renderGrid(b.dataset.cat);
  });

  /* ---------- reveal on scroll ---------- */
  var io = ("IntersectionObserver" in window && !reduceMotion)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px" })
    : null;
  function observeReveal(nodes) {
    Array.prototype.forEach.call(nodes, function (n, i) {
      if (!io) { n.classList.add("is-in"); return; }
      n.style.transitionDelay = Math.min(i % 2, 1) * 90 + "ms";
      io.observe(n);
    });
  }

  renderFilters("all");
  renderGrid("all");
  renderClub();
  observeReveal(document.querySelectorAll(".principles li, .support-box, .section-head"));

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  document.addEventListener("click", function (e) {
    var f = e.target.closest(".frame");
    if (!f) return;
    lbImg.src = f.dataset.shot;
    lbImg.alt = "Screenshot of " + f.dataset.name;
    lbCap.textContent = f.dataset.name;
    if (lb.showModal) lb.showModal(); else window.open(f.dataset.shot, "_blank");
  });
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.closest(".lb-close")) lb.close();
  });

  /* ---------- nav shadow ---------- */
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- hero tags: jump to the tools with that filter on ---------- */
  document.querySelectorAll(".hero-tags [data-filter]").forEach(function (a) {
    a.addEventListener("click", function () {
      renderFilters(a.dataset.filter);
      renderGrid(a.dataset.filter);
    });
  });
})();
