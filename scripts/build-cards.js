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
fs.writeFileSync(file, html);
console.log(`index.html: ${groups.player.length} player tools, ${groups.club.length} club tools written`);
