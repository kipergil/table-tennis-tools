/* Card markup, shared by the page (assets/app.js) and by scripts/build-cards.js,
   which writes the same cards into index.html so they show without JavaScript. */
(function (root) {
  "use strict";

  var CLUB_CAT = "league";
  var ICON_EXT = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  var ICON_ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/></svg>';
  var ICON_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function host(u) { return u.replace(/^https?:\/\//, "").replace(/\/$/, ""); }

  // visible tools, split into the two sections
  function split(tools) {
    var visible = (tools || []).filter(function (t) { return !t.hidden; });
    return {
      all: visible,
      player: visible.filter(function (t) { return t.category !== CLUB_CAT; }),
      club: visible.filter(function (t) { return t.category === CLUB_CAT; })
    };
  }

  function card(t, i, cats) {
    var cat = cats[t.category] || {};
    var num = String(i + 1);
    if (num.length < 2) num = "0" + num;
    return (
      '<article class="card' + (t.featured ? " card-featured" : "") + '" data-cat="' + esc(t.category) + '" style="--cat:' + (cat.color || "#f2761f") + '">' +
        '<button class="frame" type="button" data-shot="' + esc(t.shot) + '" data-name="' + esc(t.name) + '" aria-label="Enlarge screenshot of ' + esc(t.name) + '">' +
          '<span class="frame-bar" aria-hidden="true"><i></i><i></i><i></i><span class="frame-url">' + esc(host(t.url)) + "</span></span>" +
          '<span class="frame-shot"><img src="' + esc(t.shot) + '" alt="Screenshot of ' + esc(t.name) + '" width="1920" height="1200" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async"></span>' +
          '<span class="frame-zoom" aria-hidden="true">' + ICON_ZOOM + "</span>" +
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
              '<a class="btn-sm btn-sm-ball" href="' + esc(t.url) + '" target="_blank" rel="noopener"><span>Open tool</span>' + ICON_EXT + "</a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function leadCard(lead) {
    lead = lead || {};
    var href = "mailto:" + lead.email +
      "?subject=" + encodeURIComponent(lead.subject || "") +
      "&body=" + encodeURIComponent(lead.body || "");
    return (
      '<article class="card lead" id="club-page">' +
        '<div class="lead-court" aria-hidden="true"><span class="lead-ball"></span></div>' +
        '<div class="card-body">' +
          '<div class="card-meta"><span class="chip-cat chip-lead">Available for new clubs</span></div>' +
          "<h3>Need a page like these for your club?</h3>" +
          '<p class="tagline">Don&#39;t hesitate to reach out. I build them on demand.</p>' +
          '<p class="desc">Whether you run a club, a league or a summer competition, I can build you a page that fits how you play: fixtures players can filter to their own matches, a full league website, or something in between.</p>' +
          '<ul class="lead-list">' +
            "<li>Fixture calendars per team and player</li>" +
            "<li>League tables, results and averages</li>" +
            "<li>Club pages, venues and squads</li>" +
            "<li>Fast, mobile-friendly and easy to update</li>" +
          "</ul>" +
          '<div class="card-foot card-foot-end">' +
            '<div class="card-actions">' +
              '<a class="btn-sm btn-sm-ball btn-lead" href="' + esc(href) + '">' + ICON_MAIL +
                "<span>Email me about your club</span></a>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function filters(cats, playerTools, active) {
    return Object.keys(cats).map(function (k) {
      if (k === CLUB_CAT) return "";
      var n = k === "all" ? playerTools.length : playerTools.filter(function (t) { return t.category === k; }).length;
      if (!n) return "";
      return '<button type="button" class="filter' + (k === active ? " is-on" : "") + '" data-cat="' + k + '" aria-pressed="' + (k === active) + '"' +
        (cats[k].color ? ' style="--cat:' + cats[k].color + '"' : "") + ">" +
        (cats[k].color ? '<i aria-hidden="true"></i>' : "") + esc(cats[k].label) + "<b>" + n + "</b></button>";
    }).join("");
  }

  function playerGrid(groups, cats, active) {
    var list = active === "all" ? groups.player : groups.player.filter(function (t) { return t.category === active; });
    return list.map(function (t) { return card(t, groups.all.indexOf(t), cats); }).join("");
  }

  function clubGrid(groups, cats, lead) {
    return groups.club.map(function (t) { return card(t, groups.all.indexOf(t), cats); }).join("") + leadCard(lead);
  }

  root.TTRender = { split: split, filters: filters, playerGrid: playerGrid, clubGrid: clubGrid };
})(typeof window !== "undefined" ? window : globalThis);
