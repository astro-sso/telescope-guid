#!/usr/bin/env node
// CSV 검사 도구
// 사용법: 저장소 폴더에서  node tools/check-data.js
// 잘못된 행이 있으면 어떤 행이 왜 문제인지 알려 주고, 종료 코드 1로 끝나요.
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var loader = require(path.join(root, "data-loader.js"));

// 설정 파일(window.XXX = ...)을 읽어 와요
function loadConfig(file) {
  var sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, file), "utf8"), sandbox, { filename: file });
  return sandbox.window;
}
var rc = loadConfig("recommend-config.js");
var pc = loadConfig("parts-config.js");

function read(file) {
  return loader.decode(fs.readFileSync(path.join(root, file)));
}

var failed = false;
function show(file, result) {
  console.log("\n" + file + ": 정상 " + result.items.length + "행");
  if (result.errors.length) {
    failed = true;
    console.log("  문제가 있는 행 " + result.errors.length + "개 (웹페이지에서 빠져요):");
    result.errors.forEach(function (e) { console.log("  - " + e); });
  }
}

var t = loader.buildTelescopes(read("data/telescopes.csv"), rc.TYPE_LABELS, rc.OPTICS_LABELS, rc.MOUNT_LABELS);
show("data/telescopes.csv", t);
var p = loader.buildParts(read("data/parts.csv"), pc.PART_CATEGORIES, pc.PART_TYPES, pc.PART_TYPE_ALIASES);
show("data/parts.csv", p);

// 부품 종류별 개수
var counts = {};
p.items.forEach(function (x) { counts[x.category] = (counts[x.category] || 0) + 1; });
pc.PART_GROUPS.forEach(function (g) {
  console.log("  " + g.label + ": " + pc.PART_CATEGORIES.filter(function (c) { return c.group === g.key; })
    .map(function (c) { return c.label + " " + (counts[c.key] || 0); }).join(", "));
});
var orphan = pc.PART_CATEGORIES.filter(function (c) { return !pc.PART_GROUPS.some(function (g) { return g.key === c.group; }); });
if (orphan.length) { failed = true; console.log("  parts-config.js: 분야(group)가 없는 부품 종류 → " + orphan.map(function (c) { return c.label; }).join(", ")); }

if (failed) {
  console.log("\n위 행을 고친 뒤 다시 검사해 주세요.");
  process.exit(1);
}
console.log("\n모든 행이 정상이에요.");
