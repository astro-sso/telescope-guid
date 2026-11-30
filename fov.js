(function () {
  "use strict";

  // ---------- 프리셋 ----------
  // 망원경: [이름, 구경 mm, 초점거리 mm]
  var SCOPES = [
    ["셀레스트론 아스트로마스터 70AZ", 70, 900],
    ["셀레스트론 스타센스 익스플로러 LT 80AZ", 80, 900],
    ["스카이워처 헤리티지 130P", 130, 650],
    ["셀레스트론 스타센스 익스플로러 DX 130AZ", 130, 650],
    ["스카이워처 스카이맥스 127", 127, 1500],
    ["셀레스트론 넥스스타 6SE", 150, 1500],
    ["스카이워처 클래식 200P / 플렉스튜브 200P", 203, 1200],
    ["셀레스트론 넥스스타 8SE", 203, 2032],
    ["스카이워처 에볼럭스 62ED", 62, 400]
  ];
  // 아이피스: [이름, 초점거리, 겉보기 시야]
  var EYEPIECES = [
    ["32mm 플뢰슬 (52°)", 32, 52],
    ["25mm 플뢰슬 (52°) – 입문 망원경 기본 구성", 25, 52],
    ["20mm 플뢰슬 (52°)", 20, 52],
    ["15mm 플뢰슬 (52°)", 15, 52],
    ["10mm 플뢰슬 (52°) – 입문 망원경 기본 구성", 10, 52],
    ["6mm 플뢰슬 (52°)", 6, 52],
    ["24mm 광시야 (68°)", 24, 68],
    ["13mm 초광시야 (82°)", 13, 82],
    ["9mm 초광시야 (100°)", 9, 100]
  ];
  // 센서: [이름, 가로 mm, 세로 mm]
  var SENSORS = [
    ["풀프레임 카메라", 36, 24],
    ["APS-C 카메라 (니콘·소니·후지)", 23.5, 15.6],
    ["APS-C 카메라 (캐논)", 22.3, 14.9],
    ["마이크로 포서드 카메라", 17.3, 13.0],
    ["1인치 센서 카메라", 13.2, 8.8],
    ["천체 카메라 IMX571 (APS-C)", 23.5, 15.7],
    ["천체 카메라 IMX585 (1/1.2인치)", 11.1, 6.3],
    ["천체 카메라 IMX462 (1/2.8인치, 행성용)", 5.6, 3.1]
  ];
  // 천체: size [긴 쪽, 짧은 쪽] 단위 분(′), angle 기울기(°)
  var OBJECTS = [
    { id: "moon", name: "달", group: "태양계", size: [31, 31], note: "보름달 기준 약 31′" },
    { id: "sun", name: "태양 (태양 필터 필수)", group: "태양계", size: [32, 32], note: "약 32′. 반드시 전구경 태양 필터나 태양 전용 망원경으로 보세요." },
    { id: "jupiter", name: "목성", group: "태양계", size: [0.75, 0.7], note: "약 45″ (시기에 따라 30~50″). 점은 갈릴레이 위성이고 위치는 날마다 달라져요." },
    { id: "saturn", name: "토성 (고리 포함)", group: "태양계", size: [0.7, 0.21], note: "고리 포함 약 42″. 고리 기울기는 해마다 달라져요." },
    { id: "mars", name: "화성", group: "태양계", size: [0.25, 0.25], note: "약 15″ (시기에 따라 4~25″). 지구에 가까울 때만 크게 보여요." },
    { id: "venus", name: "금성", group: "태양계", size: [0.42, 0.42], note: "약 25″ (시기에 따라 10~66″). 달처럼 차고 기울어요." },
    { id: "m42", name: "오리온 대성운 (M42)", group: "성운·성단·은하", size: [65, 60], angle: 0, note: "약 65′ × 60′. 겨울철 대표 성운이에요." },
    { id: "m31", name: "안드로메다은하 (M31)", group: "성운·성단·은하", size: [190, 60], angle: 35, note: "약 190′ × 60′. 눈으로는 밝은 중심부만 보이는 경우가 많아요." },
    { id: "m45", name: "플레이아데스 성단 (M45)", group: "성운·성단·은하", size: [110, 110], note: "약 110′. 저배율이나 쌍안경으로 보기 좋아요." },
    { id: "double", name: "페르세우스 이중성단", group: "성운·성단·은하", size: [60, 30], angle: 0, note: "두 성단을 합쳐 약 60′ × 30′." },
    { id: "m13", name: "헤르쿨레스 구상성단 (M13)", group: "성운·성단·은하", size: [20, 20], note: "약 20′. 중심부는 훨씬 작게 보여요." },
    { id: "m51", name: "소용돌이은하 (M51)", group: "성운·성단·은하", size: [11, 7], angle: 20, note: "약 11′ × 7′. 어두운 하늘에서 구경이 클수록 좋아요." },
    { id: "m27", name: "아령 성운 (M27)", group: "성운·성단·은하", size: [8, 5.7], angle: 30, note: "약 8′ × 5.7′." },
    { id: "m57", name: "고리 성운 (M57)", group: "성운·성단·은하", size: [1.4, 1.0], angle: 0, note: "약 1.4′ × 1′. 작아서 중·고배율이 필요해요." },
    { id: "albireo", name: "알비레오 (이중성)", group: "이중성", size: [0.57, 0.02], sep: 0.57, note: "노란 별과 푸른 별의 간격 약 34″. 두 별로 나뉘어 보이는지 확인해 보세요." }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var canvas = $("view"), ctx = canvas.getContext("2d");

  // ---------- 선택 목록 ----------
  // 기본 예시(위 배열)와 부품 정리(data/parts.csv의 "화각값" 열)에서 불러온 제품을 함께 보여 줘요.
  // 선택지 값: "s:번호" = 기본 예시, "p:번호" = 부품 정리 제품, "custom" = 직접 입력
  var PRESETS = {
    scope: { sel: "scope", fields: ["ap", "fl"], stdLabel: "학교 망원경 (추천 목록)", parts: [],
      std: SCOPES.map(function (a) { return { label: a[0], vals: [a[1], a[2]] }; }) },
    ep: { sel: "ep-preset", fields: ["ep", "afov"], stdLabel: "일반 아이피스", parts: [],
      std: EYEPIECES.map(function (a) { return { label: a[0], vals: [a[1], a[2]] }; }) },
    cam: { sel: "cam-preset", fields: ["sw", "sh"], stdLabel: "카메라 센서 크기", parts: [],
      std: SENSORS.map(function (a) { return { label: a[0], vals: [a[1], a[2]] }; }) }
  };
  var BARLOW_PARTS = [];   // 부품 정리의 바로우·보정렌즈

  function option(value, text) {
    var o = document.createElement("option"); o.value = value; o.textContent = text; return o;
  }
  function group(label) {
    var g = document.createElement("optgroup"); g.label = label; return g;
  }

  // 부품 정리 제품은 optgroups로 [{label, items:[번호...]}] 형태로 넘겨요
  function fillPreset(P, optgroups) {
    var sel = $(P.sel), keep = sel.value;
    sel.innerHTML = "";
    var g = group(P.stdLabel);
    P.std.forEach(function (it, i) { g.appendChild(option("s:" + i, it.label)); });
    sel.appendChild(g);
    (optgroups || []).forEach(function (og) {
      var gg = group(og.label);
      og.items.forEach(function (i) { gg.appendChild(option("p:" + i, P.parts[i].label)); });
      sel.appendChild(gg);
    });
    sel.appendChild(option("custom", "직접 입력"));
    if (keep && sel.querySelector('option[value="' + keep + '"]')) sel.value = keep;
  }
  function presetItem(P) {
    var v = $(P.sel).value;
    if (v === "custom" || !v) return null;
    var k = v.split(":");
    return k[0] === "p" ? P.parts[+k[1]] : P.std[+k[1]];
  }
  function applyPreset(P) {
    var it = presetItem(P);
    if (!it) return;
    P.fields.forEach(function (f, k) { $(f).value = it.vals[k]; });
  }
  function linkPreset(P) {
    $(P.sel).addEventListener("change", function () { applyPreset(P); update(); });
    P.fields.forEach(function (f) {
      $(f).addEventListener("input", function () { $(P.sel).value = "custom"; update(); });
    });
  }
  ["scope", "ep", "cam"].forEach(function (k) { fillPreset(PRESETS[k]); linkPreset(PRESETS[k]); });

  var groups = {};
  OBJECTS.forEach(function (o, i) {
    if (!groups[o.group]) {
      groups[o.group] = document.createElement("optgroup");
      groups[o.group].label = o.group;
      $("object").appendChild(groups[o.group]);
    }
    var op = document.createElement("option"); op.value = String(i); op.textContent = o.name;
    groups[o.group].appendChild(op);
  });

  // 바로우·리듀서: 기본 배율 선택지 + 부품 정리 제품
  function barlowFactor() {
    var v = $("barlow").value;
    if (v.indexOf("p:") === 0) return BARLOW_PARTS[+v.slice(2)].factor;
    return parseFloat(v);
  }
  function fillBarlows() {
    var sel = $("barlow"), keep = sel.value;
    sel.querySelectorAll("optgroup.from-parts").forEach(function (g) { g.remove(); });
    if (!BARLOW_PARTS.length) return;
    var g = group("부품 정리 · 바로우·보정렌즈");
    g.className = "from-parts";
    BARLOW_PARTS.forEach(function (b, i) { g.appendChild(option("p:" + i, b.label)); });
    sel.appendChild(g);
    if (sel.querySelector('option[value="' + keep + '"]')) sel.value = keep;
  }

  // 기본값: 헤리티지 130P + 25mm + 오리온 대성운
  $("scope").value = "s:2"; applyPreset(PRESETS.scope);
  $("ep-preset").value = "s:1"; applyPreset(PRESETS.ep);
  $("cam-preset").value = "s:1"; applyPreset(PRESETS.cam);
  $("object").value = "6";

  ["barlow", "object"].forEach(function (id) { $(id).addEventListener("change", update); });

  // ---------- 고른 제품 안내 (부품 정리 링크) ----------
  function sourceNote(boxId, part, extra) {
    var box = $(boxId);
    if (!part) { box.hidden = true; box.innerHTML = ""; return; }
    box.hidden = false;
    box.innerHTML = (extra ? '<span class="src-warn">' + esc(extra) + "</span> " : "") +
      '<a href="parts.html#' + part.category + '">부품 정리에서 ' + esc(part.maker + " " + part.name) + " 보기</a>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function updateSources() {
    var sc = presetItem(PRESETS.scope), ep = presetItem(PRESETS.ep), cam = presetItem(PRESETS.cam);
    var bv = $("barlow").value, bp = bv.indexOf("p:") === 0 ? BARLOW_PARTS[+bv.slice(2)] : null;
    var warn = sc && sc.part && sc.part.sim.photoOnly && mode() === "eyepiece"
      ? "이 경통은 촬영 전용이라 아이피스로 볼 수 없어요. '카메라로 찍기'로 바꿔 보세요." : "";
    sourceNote("scope-src", sc && sc.part, warn);
    sourceNote("barlow-src", bp && bp.part);
    sourceNote("ep-src", ep && ep.part);
    sourceNote("cam-src", cam && cam.part);
  }

  // ---------- 부품 정리 CSV 불러오기 ----------
  function epLabel(part, e, many) {
    var base = part.maker + " " + part.name.replace(/\s*시리즈$/, "");
    if (!many) return base + " (" + e.afov + "°)";
    return base + (/\d\s*mm$/.test(base) ? " · " : " ") + e.fl + "mm (" + e.afov + "°)";
  }
  if (window.DataLoader && window.PART_CATEGORIES) {
    DataLoader.loadParts("data/parts.csv", window.PART_CATEGORIES, window.PART_TYPES, window.PART_TYPE_ALIASES).then(function (res) {
      var withSim = res.items.filter(function (p) { return p.sim; });
      // 경통
      var otaIdx = [];
      withSim.filter(function (p) { return p.category === "ota"; }).forEach(function (p) {
        otaIdx.push(PRESETS.scope.parts.length);
        PRESETS.scope.parts.push({ label: p.maker + " " + p.name + (p.sim.photoOnly ? " – 촬영 전용" : ""), vals: [p.sim.aperture, p.sim.fl], part: p });
      });
      fillPreset(PRESETS.scope, otaIdx.length ? [{ label: "부품 정리 · 경통", items: otaIdx }] : []);
      // 아이피스: 제품(시리즈)마다 묶음
      var epGroups = [];
      withSim.filter(function (p) { return p.category === "eyepiece"; }).forEach(function (p) {
        var items = [], many = p.sim.eyepieces.length > 1;
        p.sim.eyepieces.forEach(function (e) {
          items.push(PRESETS.ep.parts.length);
          PRESETS.ep.parts.push({ label: epLabel(p, e, many), vals: [e.fl, e.afov], part: p });
        });
        epGroups.push({ label: "부품 정리 · " + p.maker + " " + p.name, items: items });
      });
      fillPreset(PRESETS.ep, epGroups);
      // 카메라
      var camIdx = [];
      withSim.filter(function (p) { return p.category === "camera"; }).forEach(function (p) {
        camIdx.push(PRESETS.cam.parts.length);
        PRESETS.cam.parts.push({ label: p.maker + " " + p.name + " (" + p.sim.sensor[0] + " × " + p.sim.sensor[1] + "mm)", vals: p.sim.sensor, part: p });
      });
      fillPreset(PRESETS.cam, camIdx.length ? [{ label: "부품 정리 · 천체 카메라", items: camIdx }] : []);
      // 바로우·보정렌즈
      withSim.filter(function (p) { return p.category === "barlow"; }).forEach(function (p) {
        BARLOW_PARTS.push({ label: p.maker + " " + p.name + " (" + p.sim.factor + "×)", factor: p.sim.factor, part: p });
      });
      fillBarlows();
      update();
    }).catch(function (err) {
      // 불러오지 못해도 기본 예시로 시뮬레이터는 그대로 써요
      if (typeof console !== "undefined") console.warn("부품 목록을 불러오지 못해 기본 예시만 보여요.", err);
    });
  }

  document.querySelectorAll('input[name="mode"]').forEach(function (r) {
    r.addEventListener("change", function () {
      var cam = mode() === "camera";
      $("ep-set").hidden = cam; $("cam-set").hidden = !cam;
      update();
    });
  });

  function mode() { return document.querySelector('input[name="mode"]:checked').value; }
  function num(id) { return parseFloat($(id).value); }

  // ---------- 표시 형식 ----------
  function fmtArcmin(m) {
    if (m >= 60) return (m / 60).toFixed(2) + "°";
    if (m >= 1) return m.toFixed(1) + "′";
    return (m * 60).toFixed(0) + "″";
  }
  function fmtPct(r) {
    if (r >= 10) return Math.round(r) + "배";
    if (r >= 1) return r.toFixed(1) + "배";
    return Math.max(1, Math.round(r * 100)) + "%";
  }

  // ---------- 계산 ----------
  function compute() {
    var obj = OBJECTS[+$("object").value];
    var ap = num("ap"), fl = num("fl"), b = barlowFactor();
    var m = mode();
    var res = { obj: obj, mode: m, ap: ap, fl: fl, b: b, ok: true };
    if (!(ap > 0 && fl > 0)) { res.ok = false; res.err = "망원경 구경과 초점거리를 0보다 큰 숫자로 넣어 주세요."; return res; }
    res.flEff = fl * b;
    res.maxMag = ap * 2;

    if (m === "eyepiece") {
      var ep = num("ep"), afov = num("afov");
      if (!(ep > 0 && afov > 0)) { res.ok = false; res.err = "아이피스 초점거리와 겉보기 시야를 0보다 큰 숫자로 넣어 주세요."; return res; }
      res.ep = ep; res.afov = afov;
      res.mag = res.flEff / ep;
      res.fovW = res.fovH = afov / res.mag * 60; // 분
      res.exit = ap / res.mag;
      res.ratio = obj.size[0] / res.fovW;
      res.apparent = obj.size[0] * res.mag; // 분 (눈에 보이는 크기)
    } else {
      var sw = num("sw"), sh = num("sh");
      if (!(sw > 0 && sh > 0)) { res.ok = false; res.err = "센서 가로·세로 크기를 0보다 큰 숫자로 넣어 주세요."; return res; }
      if (sh > sw) { var t = sw; sw = sh; sh = t; }
      res.sw = sw; res.sh = sh;
      res.fovW = 2 * Math.atan(sw / (2 * res.flEff)) * 180 / Math.PI * 60;
      res.fovH = 2 * Math.atan(sh / (2 * res.flEff)) * 180 / Math.PI * 60;
      res.ratio = Math.max(obj.size[0] / res.fovW, obj.size[1] / res.fovH);
    }
    return res;
  }

  function verdictOf(r) {
    if (r.obj.id === "albireo") return null;
    if (r.ratio > 1) return { cls: "v-over", text: "천체가 시야보다 커서 일부만 보여요." };
    if (r.ratio >= 0.6) return { cls: "v-full", text: "시야를 꽉 채워요." };
    if (r.ratio >= 0.15) return { cls: "v-good", text: "시야 안에 여유 있게 들어와요." };
    return { cls: "v-small", text: "시야에 비해 작게 보여요." };
  }

  function adviceOf(r) {
    var a = [], obj = r.obj, maj = obj.size[0];
    var sc = presetItem(PRESETS.scope);
    if (r.mode === "eyepiece" && sc && sc.part && sc.part.sim.photoOnly) {
      a.push("고른 경통은 촬영 전용이라 실제로는 아이피스로 볼 수 없어요. 아래 값은 계산상 참고만 하세요.");
    }
    if (r.mode === "eyepiece") {
      if (obj.id === "albireo") {
        var dawes = 116 / r.ap / 60; // 분
        var shown = obj.sep * r.mag; // 분
        if (obj.sep < dawes) a.push("두 별 간격이 이 망원경의 분해능보다 좁아 하나로 보여요.");
        else if (shown < 2) a.push("아이피스에서 두 별 간격이 " + fmtArcmin(shown) + "로 보여 눈으로 나누기 어려워요. 배율을 조금 높여 보세요.");
        else a.push("아이피스에서 두 별 간격이 " + fmtArcmin(shown) + "로 보여 두 별로 또렷이 나뉘어 보여요.");
      } else if (r.ratio > 1) {
        var needMag = r.afov * 60 / (maj * 1.2);
        var needEp = r.flEff / needMag;
        if (needEp <= 40) a.push("아이피스를 약 " + Math.ceil(needEp) + "mm 이상으로 바꾸면 전체가 들어와요.");
        else if (r.b > 1) a.push("바로우를 빼면 시야가 넓어져요.");
        else a.push("이 망원경의 초점거리로는 한 시야에 담기 어려워요. 초점거리가 짧은 망원경이나 쌍안경이 더 알맞아요.");
      } else if (r.ratio < 0.15) {
        var magT = 0.35 * r.afov * 60 / maj;
        if (r.mag >= r.maxMag * 0.9) {
          a.push("이미 최대 유효 배율 근처예요. 더 크게 보려면 구경이 큰 망원경이 필요해요.");
        } else {
          var capped = magT > r.maxMag;
          var epT = r.flEff / Math.min(magT, r.maxMag);
          a.push("아이피스를 약 " + Math.max(2, Math.round(epT)) + "mm로 바꾸면 더 크게 보여요" +
            (capped ? " (최대 유효 배율 약 " + Math.round(r.maxMag) + "배 기준)." : "."));
        }
      }
      if (r.mag > r.maxMag) a.push("배율이 최대 유효 배율(약 " + Math.round(r.maxMag) + "배)을 넘어서 상이 흐려져요.");
      if (r.exit > 7) a.push("사출동공이 7mm보다 커서 빛 일부가 눈에 들어가지 못해요.");
      if (r.exit < 0.5) a.push("사출동공이 0.5mm보다 작아 상이 어둡고 흐릿해요.");
    } else {
      if (r.ratio > 1) {
        var needFl = r.flEff / (r.ratio * 1.15);
        a.push("실제 초점거리를 약 " + Math.round(needFl) + "mm 이하로 줄여야 전체가 담겨요.");
        if (r.fl * 0.63 <= needFl && r.b !== 0.63) a.push("리듀서 0.63×를 쓰면 들어와요.");
        else a.push("여러 장을 이어 붙이는 모자이크 촬영이나 더 큰 센서, 초점거리가 짧은 망원경을 고려해 보세요.");
      } else if (r.ratio < 0.1) {
        a.push("사진 속에서 작게 찍혀요. 바로우 2×·3×를 쓰거나 센서가 작은 행성용 카메라를 쓰면 더 크게 담겨요.");
      }
    }
    return a;
  }

  // ---------- 그리기 ----------
  function rng(seed) {
    return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  }

  function resize() {
    var w = canvas.clientWidth, dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(r) {
    var S = canvas.clientWidth;
    ctx.clearRect(0, 0, S, S);
    ctx.fillStyle = "#151a3d";
    ctx.fillRect(0, 0, S, S);
    if (!r.ok) return;

    var cx = S / 2, cy = S / 2, pad = S * 0.06, fieldW, fieldH;
    if (r.mode === "eyepiece") { fieldW = fieldH = S - pad * 2; }
    else {
      var asp = r.fovH / r.fovW;
      fieldW = S - pad * 2; fieldH = fieldW * asp;
    }
    var s = fieldW / r.fovW; // px per arcmin

    // 시야 영역
    ctx.save();
    ctx.beginPath();
    if (r.mode === "eyepiece") ctx.arc(cx, cy, fieldW / 2, 0, Math.PI * 2);
    else ctx.rect(cx - fieldW / 2, cy - fieldH / 2, fieldW, fieldH);
    ctx.fillStyle = "#070a1f";
    ctx.fill();
    ctx.clip();

    // 배경 별
    var R = rng(7);
    ctx.fillStyle = "rgba(233,236,247,.55)";
    for (var i = 0; i < 45; i++) {
      ctx.beginPath(); ctx.arc(R() * S, R() * S, R() * 0.9 + 0.3, 0, Math.PI * 2); ctx.fill();
    }

    drawObject(r.obj, cx, cy, s);

    // 보름달 비교 원
    var moonPx = 31 * s;
    if (r.obj.id !== "moon" && r.obj.id !== "sun" && moonPx > 8 && moonPx < fieldW * 0.98) {
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = "rgba(242,193,78,.6)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, moonPx / 2, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      r.moonRing = true;
    } else r.moonRing = false;
    ctx.restore();

    // 시야 테두리
    ctx.strokeStyle = "rgba(183,192,216,.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (r.mode === "eyepiece") ctx.arc(cx, cy, fieldW / 2, 0, Math.PI * 2);
    else ctx.rect(cx - fieldW / 2, cy - fieldH / 2, fieldW, fieldH);
    ctx.stroke();
  }

  function glowEllipse(cx, cy, w, h, angle, stops) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angle || 0) * Math.PI / 180);
    ctx.scale(1, h / w);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, w / 2);
    stops.forEach(function (st) { g.addColorStop(st[0], st[1]); });
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, w / 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function dot(x, y, rad, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(rad, 0.8), 0, Math.PI * 2); ctx.fill();
  }
  function disk(cx, cy, d, inner, outer) {
    var rad = Math.max(d / 2, 1.2);
    var g = ctx.createRadialGradient(cx - rad * 0.25, cy - rad * 0.25, rad * 0.1, cx, cy, rad);
    g.addColorStop(0, inner); g.addColorStop(1, outer);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
    return rad;
  }

  function drawObject(o, cx, cy, s) {
    var w = o.size[0] * s, h = o.size[1] * s, R, i;
    switch (o.id) {
      case "moon": {
        var rad = disk(cx, cy, w, "#e4e2da", "#9c9a92");
        if (rad > 6) {
          [[-0.25, -0.3, 0.32, 0.22], [0.15, -0.15, 0.22, 0.18], [0.3, 0.12, 0.18, 0.2], [-0.05, 0.35, 0.25, 0.14], [-0.4, 0.15, 0.15, 0.2]]
            .forEach(function (m) { glowEllipse(cx + m[0] * rad, cy + m[1] * rad, m[2] * rad * 2, m[3] * rad * 2, 20, [[0, "rgba(90,90,96,.55)"], [1, "rgba(90,90,96,0)"]]); });
        }
        break;
      }
      case "sun": {
        var rs = disk(cx, cy, w, "#ffd27a", "#e07b2c");
        if (rs > 8) { dot(cx - rs * 0.3, cy + rs * 0.1, rs * 0.04, "#5a2a10"); dot(cx + rs * 0.25, cy - rs * 0.2, rs * 0.03, "#5a2a10"); dot(cx + rs * 0.29, cy - rs * 0.17, rs * 0.018, "#5a2a10"); }
        break;
      }
      case "jupiter": {
        [-4.2, -1.6, 2.3, 7.5].forEach(function (x) { dot(cx + x * s, cy + x * s * 0.02, 1.3, "#e9ecf7"); });
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.93);
        var rj = disk(0, 0, w, "#f1e2c6", "#b99566");
        if (rj > 5) {
          ctx.fillStyle = "rgba(150,100,60,.55)";
          ctx.fillRect(-rj, -rj * 0.28, rj * 2, rj * 0.14);
          ctx.fillRect(-rj, rj * 0.12, rj * 2, rj * 0.14);
        }
        ctx.restore();
        break;
      }
      case "saturn": {
        ctx.save(); ctx.translate(cx, cy);
        ctx.strokeStyle = "#d9c79b"; ctx.lineWidth = Math.max(w * 0.06, 1);
        ctx.beginPath(); ctx.ellipse(0, 0, w / 2 * 0.9, h / 2 * 0.9, 0, Math.PI, Math.PI * 2); ctx.stroke();
        disk(0, 0, w * 0.43, "#f0dfb0", "#b8995e");
        ctx.beginPath(); ctx.ellipse(0, 0, w / 2 * 0.9, h / 2 * 0.9, 0, 0, Math.PI); ctx.stroke();
        ctx.restore();
        break;
      }
      case "mars": {
        var rm = disk(cx, cy, w, "#f0995c", "#a8461f");
        if (rm > 5) { dot(cx, cy - rm * 0.82, rm * 0.2, "rgba(255,255,255,.85)"); glowEllipse(cx + rm * 0.2, cy + rm * 0.1, rm * 0.8, rm * 0.4, -15, [[0, "rgba(90,40,20,.5)"], [1, "rgba(90,40,20,0)"]]); }
        break;
      }
      case "venus": {
        var rv = Math.max(w / 2, 1.2);
        ctx.fillStyle = "#3a3f5c"; ctx.beginPath(); ctx.arc(cx, cy, rv, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fbf6e6"; ctx.beginPath();
        ctx.arc(cx, cy, rv, -Math.PI / 2, Math.PI / 2, false);
        ctx.ellipse(cx, cy, rv * 0.3, rv, 0, Math.PI / 2, -Math.PI / 2, false);
        ctx.fill();
        break;
      }
      case "m42": {
        glowEllipse(cx, cy, w, h, o.angle, [[0, "rgba(255,190,210,.75)"], [0.35, "rgba(200,120,170,.4)"], [1, "rgba(80,90,170,0)"]]);
        glowEllipse(cx - w * 0.05, cy - h * 0.05, w * 0.3, h * 0.25, 0, [[0, "rgba(210,255,240,.7)"], [1, "rgba(150,220,220,0)"]]);
        [[0, 0], [0.012, 0.006], [-0.008, 0.01], [0.004, -0.01]].forEach(function (p) { dot(cx - w * 0.05 + p[0] * w, cy - h * 0.05 + p[1] * w, Math.max(w * 0.004, 1), "#ffffff"); });
        break;
      }
      case "m31": {
        glowEllipse(cx, cy, w, h, o.angle, [[0, "rgba(255,240,215,.9)"], [0.12, "rgba(240,220,190,.55)"], [0.5, "rgba(190,190,220,.22)"], [1, "rgba(150,160,210,0)"]]);
        var a = o.angle * Math.PI / 180;
        glowEllipse(cx + Math.cos(a + 1.2) * h * 0.45, cy + Math.sin(a + 1.2) * h * 0.45, w * 0.03, w * 0.03, 0, [[0, "rgba(255,240,220,.8)"], [1, "rgba(255,240,220,0)"]]);
        glowEllipse(cx - Math.cos(a - 0.4) * w * 0.18, cy - Math.sin(a - 0.4) * w * 0.18 - h * 0.6, w * 0.09, w * 0.05, o.angle, [[0, "rgba(240,230,210,.5)"], [1, "rgba(240,230,210,0)"]]);
        break;
      }
      case "m45": {
        var pts = [[0, 0, 1], [-0.22, 0.03, 0.8], [-0.24, -0.04, 0.55], [0.18, 0.05, 0.75], [0.12, -0.13, 0.7], [0.05, 0.13, 0.65], [0.2, -0.22, 0.55], [0.27, -0.06, 0.5], [0.21, -0.3, 0.35]];
        pts.forEach(function (p) {
          var rr = Math.max(w * 0.012 * p[2], 1.2);
          glowEllipse(cx + p[0] * w, cy + p[1] * w, rr * 6, rr * 6, 0, [[0, "rgba(170,200,255,.35)"], [1, "rgba(170,200,255,0)"]]);
          dot(cx + p[0] * w, cy + p[1] * w, rr, "#dfe9ff");
        });
        R = rng(45);
        for (i = 0; i < 40; i++) dot(cx + (R() - 0.5) * w, cy + (R() - 0.5) * w, 0.7, "rgba(220,230,255,.6)");
        break;
      }
      case "double": {
        [-0.25, 0.25].forEach(function (off, k) {
          R = rng(11 + k);
          for (i = 0; i < 70; i++) {
            var rr = Math.sqrt(R()) * w * 0.2, th = R() * Math.PI * 2;
            dot(cx + off * w + Math.cos(th) * rr, cy + Math.sin(th) * rr * 0.9, R() * 1.2 + 0.6, i % 9 === 0 ? "#ffd9a8" : "#e6eeff");
          }
        });
        break;
      }
      case "m13": {
        glowEllipse(cx, cy, w * 0.5, w * 0.5, 0, [[0, "rgba(255,245,220,.7)"], [1, "rgba(255,245,220,0)"]]);
        R = rng(13);
        for (i = 0; i < 260; i++) {
          var u = R(), v = R(), g = Math.sqrt(-2 * Math.log(u + 1e-9)) * Math.cos(2 * Math.PI * v), g2 = Math.sqrt(-2 * Math.log(u + 1e-9)) * Math.sin(2 * Math.PI * v);
          dot(cx + g * w * 0.13, cy + g2 * w * 0.13, Math.max(w * 0.004, 0.6), "rgba(255,248,230,.85)");
        }
        break;
      }
      case "m51": {
        glowEllipse(cx, cy, w * 0.75, h, o.angle, [[0, "rgba(255,240,215,.85)"], [0.2, "rgba(220,215,230,.4)"], [1, "rgba(160,170,220,0)"]]);
        if (w > 30) {
          ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = "rgba(200,210,240,.35)"; ctx.lineWidth = Math.max(w * 0.02, 1);
          ctx.beginPath(); ctx.arc(0, 0, w * 0.22, 0.2, 2.6); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, w * 0.18, 3.4, 5.8); ctx.stroke(); ctx.restore();
        }
        glowEllipse(cx + w * 0.33, cy - h * 0.25, w * 0.25, w * 0.22, 0, [[0, "rgba(255,235,210,.7)"], [1, "rgba(255,235,210,0)"]]);
        break;
      }
      case "m27": {
        glowEllipse(cx, cy, w, h, o.angle, [[0, "rgba(150,220,200,.35)"], [1, "rgba(150,220,200,0)"]]);
        glowEllipse(cx, cy, w * 0.75, h * 0.55, o.angle + 90, [[0, "rgba(130,230,200,.6)"], [1, "rgba(130,230,200,0)"]]);
        break;
      }
      case "m57": {
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1, h / w);
        ctx.strokeStyle = "rgba(140,230,210,.85)"; ctx.lineWidth = Math.max(w * 0.18, 1);
        ctx.beginPath(); ctx.arc(0, 0, Math.max(w * 0.38, 1.5), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
        break;
      }
      case "albireo": {
        var half = o.sep * s / 2;
        dot(cx - half, cy, Math.max(s * 0.04, 2.2), "#ffcf70");
        dot(cx + half, cy, Math.max(s * 0.03, 1.8), "#8fb4ff");
        break;
      }
    }
  }

  // ---------- 화면 갱신 ----------
  function stat(label, value) { return "<div><dt>" + label + "</dt><dd>" + value + "</dd></div>"; }

  function update() {
    updateSources();
    var r = compute();
    resize();
    draw(r);
    $("object-note").textContent = r.obj.note;

    if (!r.ok) {
      $("verdict").textContent = r.err; $("verdict").className = "verdict v-over";
      $("stats").innerHTML = ""; $("advice").textContent = ""; $("view-legend").textContent = "";
      return;
    }

    var v = verdictOf(r);
    $("verdict").className = "verdict " + (v ? v.cls : "v-good");
    $("verdict").textContent = v ? v.text : "두 별이 나뉘어 보이는지 확인해 보세요.";

    var html = "";
    if (r.mode === "eyepiece") {
      html += stat("배율", Math.round(r.mag) + "배");
      html += stat("실시야", fmtArcmin(r.fovW));
      html += stat("사출동공", r.exit.toFixed(1) + "mm");
      html += stat("천체 크기", fmtArcmin(r.obj.size[0]));
      if (r.obj.id !== "albireo") html += stat("시야 대비", fmtPct(r.ratio));
      if (r.obj.size[0] < 2) {
        // 작은 천체: 맨눈으로 본 보름달과 비교
        var moonX = r.apparent / 31;
        html += stat("아이피스 속 크기", "맨눈 보름달의 " + (moonX >= 10 ? Math.round(moonX) : moonX.toFixed(1)) + "배");
      } else {
        // 큰 천체: 눈에 보이는 각도를 아이피스 겉보기 시야와 비교
        html += stat("아이피스 속 크기", r.apparent >= r.afov * 60
          ? "겉보기 시야 " + r.afov + "°보다 커요"
          : "약 " + Math.max(1, Math.round(r.apparent / 60)) + "° (겉보기 시야 " + r.afov + "° 중)");
      }
    } else {
      html += stat("실제 초점거리", Math.round(r.flEff) + "mm");
      html += stat("화각", fmtArcmin(r.fovW) + " × " + fmtArcmin(r.fovH));
      html += stat("천체 크기", fmtArcmin(r.obj.size[0]) + (r.obj.size[1] !== r.obj.size[0] ? " × " + fmtArcmin(r.obj.size[1]) : ""));
      if (r.obj.id !== "albireo") html += stat("사진 대비", fmtPct(r.ratio));
    }
    $("stats").innerHTML = html;
    $("advice").textContent = adviceOf(r).join(" ");

    $("view-verdict").textContent = $("verdict").textContent;
    var legend = r.mode === "eyepiece" ? "원: 아이피스 시야 " + fmtArcmin(r.fovW) : "사각형: 사진 화각 " + fmtArcmin(r.fovW) + " × " + fmtArcmin(r.fovH);
    if (r.moonRing) legend += " · 노란 점선: 보름달 크기(비교용)";
    $("view-legend").textContent = legend;
    canvas.setAttribute("aria-label", r.obj.name + "을(를) 시야에 그린 그림. " + $("verdict").textContent);
  }

  window.addEventListener("resize", update);
  update();
})();
