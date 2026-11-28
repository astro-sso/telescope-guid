(function () {
  "use strict";

  var CATS = window.PART_CATEGORIES;
  var TYPES = window.PART_TYPES;
  var PARTS = [];   // data/parts.csv 에서 불러와요
  var $ = function (id) { return document.getElementById(id); };

  var state = { cat: CATS[0].key, maker: "all", type: "all" };

  // 주소 끝의 #mount 같은 값으로 처음 열 탭을 정해요
  var fromHash = location.hash.replace("#", "");
  if (CATS.some(function (c) { return c.key === fromHash; })) state.cat = fromHash;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- 탭 ----------
  function renderTabs() {
    var box = $("part-tabs");
    box.innerHTML = "";
    var lastGroup = null;
    CATS.forEach(function (c) {
      if (c.group !== lastGroup) {
        var g = document.createElement("span");
        g.className = "tab-group";
        g.setAttribute("aria-hidden", "true");
        g.textContent = c.group;
        box.appendChild(g);
        lastGroup = c.group;
      }
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab";
      b.id = "tab-" + c.key;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", "part-panel");
      var on = c.key === state.cat;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      var count = PARTS.filter(function (p) { return p.category === c.key; }).length;
      b.innerHTML = "<span></span><small></small>";
      b.querySelector("span").textContent = c.label;
      b.querySelector("small").textContent = count + "개";
      b.setAttribute("aria-label", c.label + " (" + c.group + ", " + count + "개)");
      b.addEventListener("click", function () { selectCat(c.key, true); });
      box.appendChild(b);
    });
    $("part-panel").setAttribute("aria-labelledby", "tab-" + state.cat);
  }

  // 화살표 키로 탭 이동
  $("part-tabs").addEventListener("keydown", function (e) {
    var focusedKey = (document.activeElement && document.activeElement.id || "").replace("tab-", "");
    var i = CATS.findIndex(function (c) { return c.key === focusedKey; });
    if (i < 0) i = CATS.findIndex(function (c) { return c.key === state.cat; });
    if (e.key === "ArrowRight") i = (i + 1) % CATS.length;
    else if (e.key === "ArrowLeft") i = (i - 1 + CATS.length) % CATS.length;
    else return;
    e.preventDefault();
    selectCat(CATS[i].key, true);
    $("tab-" + CATS[i].key).focus();
  });

  function selectCat(key, push) {
    state.cat = key; state.maker = "all"; state.type = "all";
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
    var cat = CATS.filter(function (c) { return c.key === state.cat; })[0];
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
    var k = location.hash.replace("#", "");
    if (k !== state.cat && CATS.some(function (c) { return c.key === k; })) selectCat(k, false);
  });

  renderTabs();
  renderFilters();
  $("part-count").textContent = "부품 목록을 불러오는 중이에요…";

  // ---------- CSV 불러오기 ----------
  DataLoader.loadParts("data/parts.csv", CATS, TYPES).then(function (res) {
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
