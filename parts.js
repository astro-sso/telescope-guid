(function () {
  "use strict";

  var GROUPS = window.PART_GROUPS;
  var CATS = window.PART_CATEGORIES;
  var TYPES = window.PART_TYPES;
  var ALIASES = window.PART_TYPE_ALIASES || {};
  var PARTS = [];   // data/parts.csv 에서 불러와요
  var $ = function (id) { return document.getElementById(id); };

  var state = { cat: CATS[0].key, maker: "all", type: "all" };
  var lastInGroup = {};   // 분야마다 마지막으로 본 부품 종류

  // 주소 끝의 #mount 같은 값으로 처음 열 탭을 정해요 (#imaging 처럼 분야 이름도 돼요)
  function catFromHash(h) {
    if (CATS.some(function (c) { return c.key === h; })) return h;
    var g = GROUPS.filter(function (x) { return x.key === h; })[0];
    return g ? catsOf(g.key)[0].key : null;
  }
  function catsOf(groupKey) { return CATS.filter(function (c) { return c.group === groupKey; }); }
  function catByKey(key) { return CATS.filter(function (c) { return c.key === key; })[0]; }
  function countOf(catKey) { return PARTS.filter(function (p) { return p.category === catKey; }).length; }

  var first = catFromHash(location.hash.replace("#", ""));
  if (first) state.cat = first;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- 탭 (위: 분야, 아래: 부품 종류) ----------
  function makeTab(id, cls, label, count, on, onClick, controls) {
    var b = document.createElement("button");
    b.type = "button"; b.className = cls; b.id = id;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-controls", controls);
    b.setAttribute("aria-selected", on ? "true" : "false");
    b.tabIndex = on ? 0 : -1;
    b.innerHTML = "<span></span><small></small>";
    b.querySelector("span").textContent = label;
    b.querySelector("small").textContent = count;
    b.addEventListener("click", onClick);
    return b;
  }

  function renderTabs() {
    var cur = catByKey(state.cat);
    var gbox = $("part-groups");
    gbox.innerHTML = "";
    GROUPS.forEach(function (g) {
      var n = catsOf(g.key).reduce(function (a, c) { return a + countOf(c.key); }, 0);
      var b = makeTab("group-" + g.key, "tab", g.label, PARTS.length ? n + "개" : "", g.key === cur.group, function () {
        selectCat(lastInGroup[g.key] || catsOf(g.key)[0].key, true);
      }, "part-tabs");
      b.setAttribute("aria-label", g.label + (PARTS.length ? " (" + n + "개)" : ""));
      gbox.appendChild(b);
    });
    var box = $("part-tabs");
    box.innerHTML = "";
    box.setAttribute("aria-labelledby", "group-" + cur.group);
    catsOf(cur.group).forEach(function (c) {
      var n = countOf(c.key);
      var b = makeTab("tab-" + c.key, "subtab", c.label, PARTS.length ? String(n) : "", c.key === state.cat, function () {
        selectCat(c.key, true);
      }, "part-panel");
      b.setAttribute("aria-label", c.label + (PARTS.length ? " (" + n + "개)" : ""));
      box.appendChild(b);
    });
    $("part-panel").setAttribute("aria-labelledby", "tab-" + state.cat);
  }

  // 화살표 키로 탭 이동 (포커스가 있는 탭 기준)
  function arrowNav(boxId, prefix, keys, onPick) {
    $(boxId).addEventListener("keydown", function (e) {
      var focused = (document.activeElement && document.activeElement.id || "").replace(prefix, "");
      var i = keys().indexOf(focused);
      if (i < 0) return;
      var n = keys().length;
      if (e.key === "ArrowRight") i = (i + 1) % n;
      else if (e.key === "ArrowLeft") i = (i - 1 + n) % n;
      else if (e.key === "Home") i = 0;
      else if (e.key === "End") i = n - 1;
      else return;
      e.preventDefault();
      var k = keys()[i];
      onPick(k);
      $(prefix + k).focus();
    });
  }
  arrowNav("part-groups", "group-", function () { return GROUPS.map(function (g) { return g.key; }); }, function (g) {
    selectCat(lastInGroup[g] || catsOf(g)[0].key, true);
  });
  arrowNav("part-tabs", "tab-", function () { return catsOf(catByKey(state.cat).group).map(function (c) { return c.key; }); }, function (k) {
    selectCat(k, true);
  });

  function selectCat(key, push) {
    state.cat = key; state.maker = "all"; state.type = "all";
    lastInGroup[catByKey(key).group] = key;
    if (push && history.replaceState) history.replaceState(null, "", "#" + key);
    renderTabs();
    renderFilters();
    renderList();
    var t = $("tab-" + key);
    if (t && t.scrollIntoView) t.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  // ---------- 필터 ----------
  function chipRow(boxId, items, prop) {
    var box = $(boxId);
    box.innerHTML = "";
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = it.label;
      b.setAttribute("aria-pressed", state[prop] === it.key ? "true" : "false");
      b.addEventListener("click", function () {
        state[prop] = it.key;
        box.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        renderList();
      });
      box.appendChild(b);
    });
  }

  function renderFilters() {
    var cat = catByKey(state.cat);
    $("part-desc").textContent = cat.desc;
    var tipsBox = $("part-tips");
    if (cat.tips && cat.tips.length) {
      tipsBox.hidden = false;
      tipsBox.innerHTML = "<h3>" + esc(cat.label) + " 고르는 요령</h3><ul>" +
        cat.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
    } else {
      tipsBox.hidden = true;
      tipsBox.innerHTML = "";
    }
    var inCat = PARTS.filter(function (p) { return p.category === state.cat; });
    var makers = [];
    inCat.forEach(function (p) { if (makers.indexOf(p.maker) < 0) makers.push(p.maker); });
    chipRow("f-maker", [{ key: "all", label: "전체" }].concat(makers.map(function (m) { return { key: m, label: m }; })), "maker");
    var types = [];
    inCat.forEach(function (p) { if (types.indexOf(p.type) < 0) types.push(p.type); });
    chipRow("f-ptype", [{ key: "all", label: "전체" }].concat(types.map(function (t) { return { key: t, label: TYPES[state.cat][t] }; })), "type");
  }

  // ---------- 목록 ----------
  function renderList() {
    var list = PARTS.filter(function (p) {
      return p.category === state.cat &&
        (state.maker === "all" || p.maker === state.maker) &&
        (state.type === "all" || p.type === state.type);
    });
    $("part-count").textContent = list.length + "개 제품";
    var ol = $("part-list");
    if (!list.length) {
      ol.innerHTML = '<li class="empty">이 조건에 맞는 제품이 없어요. 제조사나 종류를 바꿔 보세요.</li>';
      return;
    }
    ol.innerHTML = list.map(function (p) {
      var kindLabel = p.link.kind === "official" ? "제조사" : "판매처";
      return '<li class="part">' +
        '<div class="part-head">' +
          '<p class="part-maker">' + esc(p.maker) + "</p>" +
          "<h3>" + esc(p.name) + "</h3>" +
          '<p class="part-type">' + esc(TYPES[p.category][p.type]) + "</p>" +
        "</div>" +
        '<dl class="part-specs">' + p.specs.map(function (s) {
          return "<div><dt>" + esc(s[0]) + "</dt><dd>" + esc(s[1]) + "</dd></div>";
        }).join("") + "</dl>" +
        '<div class="part-side">' +
          '<a class="part-link" href="' + esc(p.link.url) + '" target="_blank" rel="noopener">제품 페이지 보기' +
            '<span class="visually-hidden"> (' + esc(p.name) + ", " + kindLabel + ", 새 창)</span></a>" +
          '<span class="link-kind">' + kindLabel + " 페이지" + (p.checked ? "<br>" + esc(p.checked) + " 확인" : "") + "</span>" +
        "</div>" +
        '<p class="part-note">' + esc(p.note) + "</p>" +
      "</li>";
    }).join("");
  }

  window.addEventListener("hashchange", function () {
    var k = catFromHash(location.hash.replace("#", ""));
    if (k && k !== state.cat) selectCat(k, false);
  });

  lastInGroup[catByKey(state.cat).group] = state.cat;
  renderTabs();
  renderFilters();
  $("part-count").textContent = "부품 목록을 불러오는 중이에요…";

  // ---------- CSV 불러오기 ----------
  DataLoader.loadParts("data/parts.csv", CATS, TYPES, ALIASES).then(function (res) {
    PARTS = res.items;
    if (!PARTS.length) throw new Error("data/parts.csv 에 쓸 수 있는 행이 없어요");
    renderTabs();
    renderFilters();
    renderList();
  }).catch(function (err) {
    if (typeof console !== "undefined") console.error(err);
    $("part-count").textContent = "";
    $("part-list").innerHTML = '<li class="empty">부품 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 보세요.</li>';
  });
})();
