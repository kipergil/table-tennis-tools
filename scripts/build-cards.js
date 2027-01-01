#!/usr/bin/env node
/* Writes the tool cards from assets/tools.js into index.html, so the page shows
   them without JavaScript and search engines can read them.
   Run after editing assets/tools.js:   node scripts/build-cards.js            */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
ctx.globalThis = ctx.window;
vm.createContext(ctx);
for (const f of ["assets/tools.js", "assets/render.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
}
const { TOOLS, CATEGORIES, LEAD, TTRender: R } = ctx.window;
const groups = R.split(TOOLS);

const blocks = {
  filters: R.filters(CATEGORIES, groups.player, "all"),
  player: R.playerGrid(groups, CATEGORIES, "all"),
  club: R.clubGrid(groups, CATEGORIES, LEAD)
};

const file = path.join(root, "index.html");
let html = fs.readFileSync(file, "utf8");
for (const [name, markup] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(<!-- /build:${name} -->)`);
  if (!re.test(html)) throw new Error(`marker build:${name} not found in index.html`);
  html = html.replace(re, `$1\n${markup}\n$2`);
}

// Structured data (JSON-LD) built from the same visible tools, so it cannot drift from the cards.
const SITE = "https://table-tennis-tools.vercel.app";
const shown = [...groups.player, ...groups.club];
const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": SITE + "/#organization",
      name: "Table Tennis Tools",
      url: SITE + "/",
      logo: { "@type": "ImageObject", url: SITE + "/assets/icons/icon-512.png", width: 512, height: 512 }
    },
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      name: "Table Tennis Tools",
      url: SITE + "/",
      description,
      inLanguage: "en-GB",
      publisher: { "@id": SITE + "/#organization" }
    },
    {
      "@type": "ItemList",
      "@id": SITE + "/#tools",
      name: "Free table tennis tools",
      numberOfItems: shown.length,
      itemListElement: shown.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        url: t.url,
        description: t.tagline
      }))
    }
  ]
};
const jsonld = JSON.stringify(graph, null, 2).replace(/</g, "\\u003c");
const ldRe = /(<!-- build:jsonld -->)[\s\S]*?(<!-- \/build:jsonld -->)/;
if (!ldRe.test(html)) throw new Error("marker build:jsonld not found in index.html");
html = html.replace(ldRe, `$1\n<script type="application/ld+json">\n${jsonld}\n</script>\n$2`);

fs.writeFileSync(file, html);
console.log(`index.html: ${groups.player.length} player tools, ${groups.club.length} club tools written`);
