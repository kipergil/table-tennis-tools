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

  /* ---------- the rally ---------- */
  var ball = document.getElementById("ball");
  var shadow = document.getElementById("shadow");
  var trail = document.getElementById("trail");
  var padL = document.getElementById("padL");
  var padR = document.getElementById("padR");
  var countEl = document.getElementById("rallyCount");
  if (!ball) return;

  var TABLE_Y = 237; // ball centre when touching the table
  // each shot: hit -> bounce on the far half -> reach the other paddle
  var SEGMENTS = [
    { x0: 55, y0: 150, x1: 418, y1: TABLE_Y, h: 62, d: 720 },
    { x0: 418, y0: TABLE_Y, x1: 545, y1: 150, h: 52, d: 400, hit: "R" },
    { x0: 545, y0: 150, x1: 182, y1: TABLE_Y, h: 62, d: 720 },
    { x0: 182, y0: TABLE_Y, x1: 55, y1: 150, h: 52, d: 400, hit: "L" }
  ];

  if (reduceMotion) {
    ball.setAttribute("cx", 300); ball.setAttribute("cy", 160);
    shadow.setAttribute("cx", 300);
    return;
  }

  var TRAIL_N = 7;
  var dots = [];
  for (var k = 0; k < TRAIL_N; k++) {
    var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("r", 9 - k);
    c.setAttribute("fill", "#ff7a1a");
    c.setAttribute("opacity", 0);
    trail.appendChild(c);
    dots.push(c);
  }
  var hist = [];
  var seg = 0, segStart = null, rally = 0, swing = { L: 0, R: 0 };
  // vary the bounce point a little so the rally feels alive
  function jitter() {
    SEGMENTS[0].x1 = SEGMENTS[1].x0 = 395 + Math.random() * 60;
    SEGMENTS[2].x1 = SEGMENTS[3].x0 = 145 + Math.random() * 60;
  }
  jitter();

  function frame(now) {
    if (segStart === null) segStart = now;
    var s = SEGMENTS[seg];
    var t = Math.min((now - segStart) / s.d, 1);
    var x = s.x0 + (s.x1 - s.x0) * t;
    var y = s.y0 + (s.y1 - s.y0) * t - s.h * 4 * t * (1 - t);
    ball.setAttribute("cx", x.toFixed(1));
    ball.setAttribute("cy", y.toFixed(1));
    var lift = Math.max(0, Math.min(1, (TABLE_Y - y) / 120));
    var onTable = x > 62 && x < 538;
    shadow.setAttribute("cx", x.toFixed(1));
    shadow.setAttribute("rx", (9 - lift * 5).toFixed(1));
    shadow.setAttribute("opacity", onTable ? (0.45 - lift * 0.3).toFixed(2) : 0);

    hist.unshift([x, y]);
    if (hist.length > TRAIL_N * 2) hist.pop();
    dots.forEach(function (d, i) {
      var p = hist[(i + 1) * 2];
      if (!p) return;
      d.setAttribute("cx", p[0].toFixed(1));
      d.setAttribute("cy", p[1].toFixed(1));
      d.setAttribute("opacity", (0.28 * (1 - i / TRAIL_N)).toFixed(2));
    });

    ["L", "R"].forEach(function (side) {
      swing[side] *= 0.88;
      var el = side === "L" ? padL : padR;
      var base = side === "L" ? "translate(30 150)" : "translate(570 150)";
      var ang = side === "L" ? -swing[side] : swing[side];
      el.setAttribute("transform", base + " rotate(" + ang.toFixed(1) + ")");
    });

    if (t >= 1) {
      if (s.hit) {
        swing[s.hit] = 28;
        rally++;
        countEl.textContent = rally;
        countEl.classList.remove("bump"); void countEl.offsetWidth; countEl.classList.add("bump");
        if (s.hit === "L") jitter();
      }
      seg = (seg + 1) % SEGMENTS.length;
      segStart = now;
    }
    raf = requestAnimationFrame(frame);
  }

  var raf = null;
  var heroEl = document.querySelector(".rally");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { if (!raf) { segStart = null; raf = requestAnimationFrame(frame); } }
      else if (raf) { cancelAnimationFrame(raf); raf = null; }
    }).observe(heroEl);
  } else {
    raf = requestAnimationFrame(frame);
  }
})();
