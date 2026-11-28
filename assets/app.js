(function () {
  "use strict";

  var TOOLS = window.TOOLS || [];
  var CATS = window.CATEGORIES || {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function host(u) { return u.replace(/^https?:\/\//, "").replace(/\/$/, ""); }

  var ICON_EXT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  var ICON_GH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>';
  var ICON_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  /* ---------- cards ---------- */
  function card(t, i) {
    var cat = CATS[t.category] || {};
    var num = String(i + 1).padStart(2, "0");
    var repoBtn = t.repo
      ? '<a class="btn-sm btn-sm-ghost" href="' + esc(t.repo) + '" target="_blank" rel="noopener">' + ICON_GH + '<span>Source</span></a>'
      : '<span class="btn-sm btn-sm-muted" title="This repository is private">' + ICON_LOCK + '<span>Private repo</span></span>';
    return (
      '<article class="card' + (t.featured ? " card-featured" : "") + '" data-cat="' + esc(t.category) + '" style="--cat:' + (cat.color || "#ff7a1a") + '">' +
        '<button class="frame" type="button" data-shot="' + esc(t.shot) + '" data-name="' + esc(t.name) + '" aria-label="Enlarge screenshot of ' + esc(t.name) + '">' +
          '<span class="frame-bar" aria-hidden="true"><i></i><i></i><i></i><span class="frame-url">' + esc(host(t.url)) + "</span></span>" +
          '<span class="frame-shot"><img src="' + esc(t.shot) + '" alt="Screenshot of ' + esc(t.name) + '" width="1920" height="1200" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async"></span>' +
          '<span class="frame-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/></svg></span>' +
        "</button>" +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="chip-cat">' + esc(cat.label || t.category) + '</span><span class="card-num">' + num + "</span></div>" +
          "<h3>" + esc(t.name) + "</h3>" +
          '<p class="tagline">' + esc(t.tagline) + "</p>" +
          '<p class="desc">' + esc(t.description) + "</p>" +
          '<ul class="feats">' + t.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
          '<div class="card-foot">' +
            '<span class="stack">' + esc(t.stack) + "</span>" +
            '<div class="card-actions">' +
              repoBtn +
              '<a class="btn-sm btn-sm-ball" href="' + esc(t.url) + '" target="_blank" rel="noopener"><span>Open tool</span>' + ICON_EXT + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  var grid = document.getElementById("grid");
  var filters = document.getElementById("filters");
  var clubGrid = document.getElementById("clubGrid");

  // club and league tools get their own section; the rest are player tools
  var CLUB_CAT = "league";
  var CLUB_TOOLS = TOOLS.filter(function (t) { return t.category === CLUB_CAT; });
  var PLAYER_TOOLS = TOOLS.filter(function (t) { return t.category !== CLUB_CAT; });

  var LEAD = window.LEAD || {};
  function leadCard() {
    var href = "mailto:" + LEAD.email +
      "?subject=" + encodeURIComponent(LEAD.subject || "") +
      "&body=" + encodeURIComponent(LEAD.body || "");
    return (
      '<article class="card lead" id="club-page">' +
        '<div class="lead-court" aria-hidden="true"><span class="lead-ball"></span></div>' +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="chip-cat chip-lead">Available for new clubs</span></div>' +
          "<h3>Need a page like these for your club?</h3>" +
          '<p class="tagline">Don\'t hesitate to reach out. I build them on demand.</p>' +
          '<p class="desc">Whether you run a club, a league or a summer competition, I can build you a page that fits how you play: fixtures players can filter to their own matches, a full league website, or something in between.</p>' +
          '<ul class="lead-list">' +
            "<li>Fixture calendars per team and player</li>" +
            "<li>League tables, results and averages</li>" +
            "<li>Club pages, venues and squads</li>" +
            "<li>Fast, mobile-friendly and easy to update</li>" +
          "</ul>" +
          '<div class="card-foot">' +
            '<span class="stack">' + esc(LEAD.email) + "</span>" +
            '<div class="card-actions">' +
              '<a class="btn-sm btn-sm-ball btn-lead" href="' + esc(href) + '">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>' +
                "<span>Email me about your club</span></a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderClub() {
    if (!clubGrid) return;
    clubGrid.innerHTML = CLUB_TOOLS.map(function (t) { return card(t, TOOLS.indexOf(t)); }).join("") + leadCard();
    observeReveal(clubGrid.querySelectorAll(".card"));
  }

  function renderFilters(active) {
    filters.innerHTML = Object.keys(CATS).map(function (k) {
      if (k === CLUB_CAT) return "";
      var n = k === "all" ? PLAYER_TOOLS.length : PLAYER_TOOLS.filter(function (t) { return t.category === k; }).length;
      if (!n) return "";
      return '<button type="button" class="filter' + (k === active ? " is-on" : "") + '" data-cat="' + k + '" aria-pressed="' + (k === active) + '"' +
        (CATS[k].color ? ' style="--cat:' + CATS[k].color + '"' : "") + ">" +
        (CATS[k].color ? '<i aria-hidden="true"></i>' : "") + esc(CATS[k].label) + "<b>" + n + "</b></button>";
    }).join("");
  }

  function renderGrid(active) {
    var list = active === "all" ? PLAYER_TOOLS : PLAYER_TOOLS.filter(function (t) { return t.category === active; });
    grid.classList.toggle("is-filtered", active !== "all");
    grid.innerHTML = list.map(function (t) { return card(t, TOOLS.indexOf(t)); }).join("");
    observeReveal(grid.querySelectorAll(".card"));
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
