(function () {
  "use strict";

  var DATA = [];          // data/telescopes.csv 에서 불러와요
  var dataState = "loading"; // loading | ready | error
  var TYPES = window.TYPE_LABELS;
  var OPTICS = window.OPTICS_LABELS;
  var MOUNTS = window.MOUNT_LABELS;

  // ---------- 질문 ----------
  var QUESTIONS = [
    {
      key: "purpose",
      title: "망원경을 주로 어디에 쓰실 건가요?",
      hint: "가장 중요한 한 가지를 골라 주세요.",
      options: [
        { value: "daytime", label: "낮 수업 시간 시연", desc: "태양 흑점, 낮달, 망원경 원리 설명" },
        { value: "event", label: "저녁 관측회", desc: "학생들이 차례로 접안렌즈를 들여다봐요" },
        { value: "screen", label: "교실 화면으로 함께 보기", desc: "태블릿·프로젝터로 학급 전체가 봐요" },
        { value: "club", label: "천문 동아리·천체사진", desc: "학생들이 직접 촬영하고 탐구해요" },
        { value: "personal", label: "교사 개인 공부·수업 준비", desc: "먼저 익혀 보고 수업 자료를 만들어요" }
      ]
    },
    {
      key: "group",
      title: "한 번에 몇 명이 함께 보나요?",
      hint: "관측 한 번에 모이는 학생 수 기준이에요.",
      options: [
        { value: "small", label: "1~5명", desc: "동아리, 소그룹" },
        { value: "medium", label: "6~20명", desc: "반 일부, 방과후 수업" },
        { value: "large", label: "20명 이상", desc: "한 학급 전체, 학교 행사" }
      ]
    },
    {
      key: "site",
      title: "주로 어디에서 관측하나요?",
      options: [
        { value: "city", label: "도심 학교 운동장·옥상", desc: "가로등과 건물 불빛이 많아요" },
        { value: "dark", label: "교외·캠프장 등 어두운 곳", desc: "은하수가 보일 정도예요" }
      ]
    },
    {
      key: "skill",
      title: "망원경을 다뤄 본 경험이 있나요?",
      hint: "실제로 망원경을 맡아 다룰 사람 기준이에요.",
      options: [
        { value: "new", label: "처음이에요", desc: "설치부터 쉽게 하고 싶어요" },
        { value: "some", label: "몇 번 써 봤어요", desc: "기본 조작은 할 수 있어요" },
        { value: "expert", label: "익숙해요", desc: "정렬·광축 조정도 괜찮아요" }
      ]
    },
    {
      key: "carry",
      title: "망원경을 어떻게 옮기고 보관하나요?",
      options: [
        { value: "alone", label: "혼자 들고 계단을 오르내려요", desc: "가벼운 게 가장 중요해요" },
        { value: "cart", label: "카트나 차로 옮길 수 있어요", desc: "조금 무거워도 괜찮아요" },
        { value: "fixed", label: "한곳에 두고 써요", desc: "옥상 관측실, 과학실 앞마당 등" }
      ]
    },
    {
      key: "budget",
      title: "예산은 어느 정도인가요?",
      hint: "망원경 한 대 기준이에요. 필터 등 부속품은 따로 안내해 드려요.",
      options: [
        { value: 30, label: "30만 원 이하" },
        { value: 100, label: "100만 원 이하" },
        { value: 200, label: "200만 원 이하" },
        { value: 400, label: "400만 원 이하" },
        { value: 9999, label: "제한 없음" }
      ]
    },
    {
      key: "targets",
      multi: true,
      title: "꼭 보여 주고 싶은 대상을 모두 골라 주세요.",
      hint: "여러 개 고를 수 있어요.",
      options: [
        { value: "planet", label: "달과 행성", desc: "달 크레이터, 토성 고리, 목성 위성" },
        { value: "deep", label: "성운·성단·은하", desc: "오리온 대성운, 안드로메다은하" },
        { value: "sun", label: "태양", desc: "흑점, 홍염" },
        { value: "photo", label: "사진으로 남기기", desc: "결과물을 수업 자료로 활용" }
      ]
    }
  ];

  var USE_REASON = {
    daytime: "낮 수업에서 태양·달 시연에 쓰기 좋아요",
    event: "관측회에서 학생들이 차례로 들여다보기 좋아요",
    screen: "태블릿·프로젝터 화면으로 여러 학생이 함께 볼 수 있어요",
    club: "동아리 활동과 천체사진으로 넓혀 가기 좋아요",
    personal: "교사 혼자 다루며 익히기에 알맞아요"
  };
  var TARGET_REASON = {
    planet: "달과 행성이 잘 보여요",
    deep: "성운·은하처럼 어두운 천체에 강해요",
    sun: "태양 관측에 알맞아요",
    photo: "사진을 바로 남겨 수업 자료로 쓸 수 있어요"
  };

  var answers = {};
  var step = 0;

  var $ = function (id) { return document.getElementById(id); };

  // ---------- 마법사 ----------
  function renderQuestion() {
    var q = QUESTIONS[step];
    $("step-count").textContent = "질문 " + (step + 1) + " / " + QUESTIONS.length;
    $("progress-bar").style.width = ((step) / QUESTIONS.length * 100) + "%";
    $("q-title").textContent = q.title;
    $("q-hint").textContent = q.hint || "";
    $("btn-back").disabled = step === 0;
    $("btn-next").hidden = !q.multi;
    $("btn-next").textContent = step === QUESTIONS.length - 1 ? "추천 결과 보기" : "다음";

    var box = $("q-options");
    box.innerHTML = "";
    box.setAttribute("role", q.multi ? "group" : "radiogroup");
    box.setAttribute("aria-labelledby", "q-title");

    q.options.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (q.multi ? " multi" : "");
      if (q.multi) {
        b.setAttribute("role", "checkbox");
        var sel = (answers[q.key] || []).indexOf(o.value) > -1;
        b.setAttribute("aria-checked", sel ? "true" : "false");
      } else {
        b.setAttribute("aria-pressed", answers[q.key] === o.value ? "true" : "false");
      }
      b.innerHTML = '<span class="mark" aria-hidden="true"></span><span class="opt-text"><strong></strong>' + (o.desc ? "<span></span>" : "") + "</span>";
      b.querySelector("strong").textContent = o.label;
      if (o.desc) b.querySelector(".opt-text span").textContent = o.desc;
      b.addEventListener("click", function () { choose(q, o.value, b); });
      box.appendChild(b);
    });
    updateNext();
  }

  function updateNext() {
    var q = QUESTIONS[step];
    if (q.multi) $("btn-next").disabled = !(answers[q.key] && answers[q.key].length);
  }

  function choose(q, value, btn) {
    if (q.multi) {
      var list = answers[q.key] || [];
      var i = list.indexOf(value);
      if (i > -1) list.splice(i, 1); else list.push(value);
      answers[q.key] = list;
      btn.setAttribute("aria-checked", i > -1 ? "false" : "true");
      updateNext();
      return;
    }
    answers[q.key] = value;
    next();
  }

  function next() {
    if (step < QUESTIONS.length - 1) {
      step++;
      renderQuestion();
      focusQuestion();
    } else {
      showResults();
    }
  }

  function focusQuestion() {
    var first = $("q-options").querySelector("button");
    if (first) first.focus({ preventScroll: true });
  }

  $("btn-back").addEventListener("click", function () {
    if (step > 0) { step--; renderQuestion(); focusQuestion(); }
  });
  $("btn-next").addEventListener("click", next);

  // ---------- 점수 계산 ----------
  function score(t, a) {
    var s = 0;
    s += t.use[a.purpose] * 4;

    if (a.group === "medium") s += t.use.event * 0.6 + t.use.screen * 0.6;
    if (a.group === "large") s += t.use.screen * (a.purpose === "event" ? 0.6 : 1.4) + t.use.event * 0.8;

    if (a.site === "city") s += t.city * 1.0;
    if (a.site === "dark") s += t.target.deep * 0.6;

    if (a.skill === "new") s += t.ease * 1.5 - (t.ease === 1 ? 3 : 0);
    if (a.skill === "some") s += t.ease * 0.7;
    if (a.skill === "expert") s += t.use.club * 0.4;

    if (a.carry === "alone") s += t.portable * 1.5 - (t.portable === 1 ? 7 : 0);
    if (a.carry === "cart") s += t.portable * 0.4;

    (a.targets || []).forEach(function (k) { s += t.target[k] * 1.5; });
    if (a.purpose === "daytime") s += t.target.sun * 1.5;

    // 예산 안에서 쓸수록 약간 가산(너무 저렴한 장비가 늘 이기지 않도록)
    if (a.budget < 9999) s += Math.min(t.price[0] / a.budget, 1) * 1.2;
    return s;
  }

  function reasonsFor(t, a) {
    var r = [];
    if (t.use[a.purpose] >= 2) r.push(USE_REASON[a.purpose]);
    (a.targets || []).forEach(function (k) { if (t.target[k] >= 2) r.push(TARGET_REASON[k]); });
    if (a.group === "large" && t.use.screen >= 3 && a.purpose !== "screen") r.push("학생이 많아도 화면으로 한꺼번에 보여 줄 수 있어요");
    if (a.skill === "new" && t.ease >= 3) r.push("처음 쓰는 사람도 설정이 쉬워요");
    if (a.carry === "alone" && t.portable >= 3) r.push("혼자 들고 옮길 수 있을 만큼 가벼워요");
    if (a.site === "city" && t.city >= 3) r.push("도심 불빛 속에서도 결과가 잘 나오는 편이에요");
    if (r.length < 2) r.push(t.pros[0]);
    return r.slice(0, 4);
  }

  function extrasFor(t, a) {
    var ex = t.extras.slice();
    var wantsSun = a.purpose === "daytime" || (a.targets || []).indexOf("sun") > -1;
    var hasSunPlan = t.type === "solar" || t.id === "seestar-s50pro" ||
      ex.some(function (e) { return e.indexOf("태양") > -1; });
    if (wantsSun && !hasSunPlan) ex.unshift("망원경 앞쪽에 끼우는 전구경 태양 필터(ISO 12312-2 인증 필름)");
    return ex;
  }

  function priceText(t) {
    return "약 " + t.price[0] + "~" + t.price[1] + "만 원";
  }
  function basisText(t) {
    return t.basis === "domestic" ? "국내 최저가 기준" : "해외가 환산 추정";
  }

  // ---------- 결과 ----------
  function showResults() {
    if (dataState !== "ready") {
      $("wizard").hidden = true;
      var box = $("results");
      box.hidden = false;
      box.innerHTML = '<p class="notice">' + (dataState === "loading"
        ? "망원경 목록을 아직 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요."
        : "망원경 목록을 불러오지 못했어요. 새로고침해 보세요.") +
        '</p><div class="results-actions"><button type="button" class="btn-red" id="btn-retry">추천 결과 다시 보기</button></div>';
      $("btn-retry").addEventListener("click", showResults);
      return;
    }
    $("progress-bar").style.width = "100%";
    var a = answers;
    var inBudget = DATA.filter(function (t) { return t.price[0] <= a.budget; });
    var pool = inBudget.slice();
    if (pool.length < 3) {
      // 예산 바로 위 가격대 모델을 몇 대 더해서 비교해요
      DATA.filter(function (t) { return t.price[0] > a.budget; })
        .sort(function (x, y) { return x.price[0] - y.price[0]; })
        .slice(0, 5 - pool.length)
        .forEach(function (t) { pool.push(t); });
    }
    var sorted = pool.map(function (t) {
      var ok = t.price[0] <= a.budget;
      // 예산을 넘는 모델은 많이 넘을수록 뒤로 보내요
      var s = score(t, a) - (ok ? 0 : (t.price[0] / a.budget - 1) * 5);
      return { t: t, s: s, ok: ok };
    })
      .sort(function (x, y) { return (y.ok - x.ok) || (y.s - x.s); });
    // 같은 종류가 3대를 다 차지할 때, 다른 종류 중 점수가 비슷한(85% 이상) 모델이 있으면 바꿔 넣어요
    var ranked = [], perType = {}, used = {};
    sorted.forEach(function (r) {
      if (ranked.length >= 3 || used[r.t.id]) return;
      var pick = r;
      if ((perType[r.t.type] || 0) >= 2) {
        var alt = sorted.filter(function (c) {
          return !used[c.t.id] && c.t.type !== r.t.type && c.ok === r.ok;
        })[0];
        if (alt && alt.s >= r.s * 0.85) pick = alt;
      }
      used[pick.t.id] = true;
      perType[pick.t.type] = (perType[pick.t.type] || 0) + 1;
      ranked.push(pick);
    });

    var budgetLabel = QUESTIONS[5].options.filter(function (o) { return o.value === a.budget; })[0].label;
    var purposeLabel = QUESTIONS[0].options.filter(function (o) { return o.value === a.purpose; })[0].label;

    var html = '<h2>이런 망원경을 추천해요</h2>' +
      '<p class="summary">' + esc(purposeLabel) + " · 예산 " + esc(budgetLabel) + " 기준</p>";

    if (inBudget.length < 3) {
      html += '<p class="notice">이 예산으로 살 수 있는 망원경이 ' + inBudget.length +
        "대뿐이라 예산을 조금 넘는 모델도 함께 보여 드려요.</p>";
    }

    html += '<ol class="picks">';
    ranked.forEach(function (r, i) {
      var t = r.t;
      var reasons = reasonsFor(t, a);
      var extras = extrasFor(t, a);
      var over = t.price[0] > a.budget;
      html += '<li class="pick">' +
        '<span class="pick-rank" aria-hidden="true">' + (i + 1) + "</span>" +
        "<h3>" + esc(t.name) + "</h3>" +
        '<p class="pick-meta">' + esc(TYPES[t.type]) + " · " + esc(t.optics) + " · " + esc(priceText(t)) +
          " (" + basisText(t) + ")" + (over ? " · 예산 초과" : "") + "</p>" +
        '<div class="pick-body">' +
          "<div><h4>이래서 맞아요</h4><ul>" + reasons.map(li).join("") + "</ul></div>" +
          "<div><h4>미리 알아 둘 점</h4><ul>" + li(t.cons[0]) + "</ul></div>" +
          "<div><h4>수업 활용 팁</h4><p>" + esc(t.tip) + "</p></div>" +
          (extras.length ? '<div class="extras"><h4>함께 준비할 것</h4><ul>' + extras.map(li).join("") + "</ul></div>" : "") +
        "</div></li>";
    });
    html += "</ol>";
    html += '<div class="results-actions">' +
      '<button type="button" class="btn-red" id="btn-restart">처음부터 다시 하기</button>' +
      '<a class="btn-ghost" href="#catalog" style="text-decoration:none">전체 목록 보기</a>' +
      "</div>";

    $("wizard").hidden = true;
    var res = $("results");
    res.innerHTML = html;
    res.hidden = false;
    res.focus({ preventScroll: true });
    res.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });

    $("btn-restart").addEventListener("click", function () {
      answers = {}; step = 0;
      res.hidden = true; res.innerHTML = "";
      $("wizard").hidden = false;
      renderQuestion();
      focusQuestion();
    });
  }

  function li(s) { return "<li>" + esc(s) + "</li>"; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // ---------- 전체 목록 ----------
  var PRICE_BANDS = [
    { key: "all", label: "전체", min: 0, max: Infinity },
    { key: "b1", label: "30만 원 이하", min: 0, max: 30 },
    { key: "b2", label: "30~100만 원", min: 30, max: 100 },
    { key: "b3", label: "100~200만 원", min: 100, max: 200 },
    { key: "b4", label: "200~400만 원", min: 200, max: 400 },
    { key: "b5", label: "400만 원 이상", min: 400, max: Infinity }
  ];
  var filter = { price: "all", type: "all", optics: "all", mount: "all", sort: "asc" };

  function makeChips(boxId, items, prop) {
    var box = $(boxId);
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = it.label;
      b.setAttribute("aria-pressed", filter[prop] === it.key ? "true" : "false");
      b.addEventListener("click", function () {
        filter[prop] = it.key;
        box.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
        renderCatalog();
      });
      box.appendChild(b);
    });
  }

  function shortLabel(s) { return String(s).split(" (")[0]; }
  function dots(n) { return "●●●".slice(0, n) + "○○○".slice(0, 3 - n); }

  function renderCatalog() {
    var band = PRICE_BANDS.filter(function (b) { return b.key === filter.price; })[0];
    var list = DATA.filter(function (t) {
      // 시작 가격(범위의 아래쪽)으로 가격대를 나눠요
      var p = t.price[0];
      var okP = band.key === "all" || (p > band.min && p <= band.max) || (band.min === 0 && p <= band.max);
      var okT = filter.type === "all" || t.type === filter.type;
      var okO = filter.optics === "all" || t.opticsClass === filter.optics;
      var okM = filter.mount === "all" || t.mountClass === filter.mount;
      return okP && okT && okO && okM;
    }).sort(function (x, y) { return filter.sort === "asc" ? x.price[0] - y.price[0] : y.price[0] - x.price[0]; });

    $("catalog-count").textContent = list.length + "개 모델";
    var ol = $("entries");
    if (!list.length) {
      ol.innerHTML = '<li class="empty">이 조건에 맞는 모델이 없어요. 가격대나 형식을 바꿔 보세요.</li>';
      return;
    }
    ol.innerHTML = list.map(function (t) {
      return '<li class="entry" id="m-' + t.id + '">' +
        "<div><h3>" + esc(t.name) + "</h3>" +
          '<span class="tag"><b>' + esc(TYPES[t.type]) + "</b> · " + esc(t.optics) + " · " + esc(t.mount) + "</span>" +
          '<span class="class-tags"><span>' + esc(shortLabel(OPTICS[t.opticsClass])) + "</span><span>" + esc(MOUNTS[t.mountClass]) + "</span></span></div>" +
        '<div class="entry-specs">' +
          '<div class="pc"><div><h4>좋은 점</h4><ul>' + t.pros.map(li).join("") + "</ul></div>" +
          "<div><h4>아쉬운 점</h4><ul>" + t.cons.map(li).join("") + "</ul></div></div>" +
          '<p class="tip">' + esc(t.tip) + "</p>" +
          '<div class="meters">' +
            '<span>쉬움 <span class="dots" aria-label="3점 만점에 ' + t.ease + '점">' + dots(t.ease) + "</span></span>" +
            '<span>휴대성 <span class="dots" aria-label="3점 만점에 ' + t.portable + '점">' + dots(t.portable) + "</span></span>" +
            '<span>도심 관측 <span class="dots" aria-label="3점 만점에 ' + t.city + '점">' + dots(t.city) + "</span></span>" +
          "</div>" +
        "</div>" +
        '<div class="entry-price"><strong>' + esc(priceText(t)) + "</strong><span>" + basisText(t) + (t.checked ? " · " + esc(t.checked) + " 확인" : "") + "</span></div>" +
      "</li>";
    }).join("");
  }

  makeChips("f-price", PRICE_BANDS, "price");
  var typeItems = [{ key: "all", label: "전체" }].concat(Object.keys(TYPES).map(function (k) { return { key: k, label: TYPES[k] }; }));
  makeChips("f-type", typeItems, "type");
  function labelItems(map) {
    return [{ key: "all", label: "전체" }].concat(Object.keys(map).map(function (k) { return { key: k, label: shortLabel(map[k]) }; }));
  }
  makeChips("f-optics", labelItems(OPTICS), "optics");
  makeChips("f-mount", labelItems(MOUNTS), "mount");
  $("f-sort").addEventListener("change", function (e) { filter.sort = e.target.value; renderCatalog(); });

  // 출처
  $("sources").innerHTML = window.SOURCES.map(function (s) {
    return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + "</a></li>";
  }).join("");

  renderQuestion();

  // ---------- CSV 불러오기 ----------
  $("catalog-count").textContent = "망원경 목록을 불러오는 중이에요…";
  DataLoader.loadTelescopes("data/telescopes.csv", TYPES, OPTICS, MOUNTS).then(function (res) {
    DATA = res.items;
    dataState = DATA.length ? "ready" : "error";
    if (!DATA.length) throw new Error("data/telescopes.csv 에 쓸 수 있는 행이 없어요");
    renderCatalog();
  }).catch(function (err) {
    dataState = "error";
    if (typeof console !== "undefined") console.error(err);
    $("catalog-count").textContent = "";
    $("entries").innerHTML = '<li class="empty">망원경 목록을 불러오지 못했어요. 잠시 뒤 새로고침해 보세요.</li>';
  });
})();
