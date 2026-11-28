// CSV 데이터 불러오기 (브라우저와 Node 검사 도구에서 함께 씀)
// - data/telescopes.csv : 망원경 추천 페이지
// - data/parts.csv      : 부품 정리 페이지
// 잘못된 행은 건너뛰고 errors 목록에 이유를 남겨요. 나머지 행은 정상적으로 화면에 나와요.
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DataLoader = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var LIST_SEP = "|";   // 목록 구분: "장점 1 | 장점 2"
  var PAIR_SEP = ":";   // 스펙 구분: "구경: 72mm"

  // ---------- 인코딩: UTF-8이 아니면(엑셀 기본 저장) EUC-KR로 다시 읽어요 ----------
  function decode(buffer) {
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    } catch (e) {
      return new TextDecoder("euc-kr").decode(buffer);
    }
  }

  // ---------- CSV 파서 (쉼표·따옴표·줄바꿈 처리) ----------
  function parseCSV(text) {
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    var rows = [], row = [], field = "", i = 0, q = false, c;
    while (i < text.length) {
      c = text[i];
      if (q) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
          q = false; i++; continue;
        }
        field += c; i++; continue;
      }
      if (c === '"') { q = true; i++; continue; }
      if (c === ",") { row.push(field); field = ""; i++; continue; }
      if (c === "\r") { i++; continue; }
      if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; i++; continue; }
      field += c; i++;
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }
    return rows;
  }

  // 머리글 행을 기준으로 객체 배열로 바꿔요. line은 엑셀에서 보이는 행 번호예요.
  function toRecords(rows) {
    if (!rows.length) return { headers: [], records: [] };
    var headers = rows[0].map(function (h) { return h.trim(); });
    var records = [];
    for (var r = 1; r < rows.length; r++) {
      var cells = rows[r];
      if (cells.every(function (v) { return v.trim() === ""; })) continue;
      var rec = { __line: r + 1 };
      headers.forEach(function (h, k) { rec[h] = (cells[k] || "").trim(); });
      records.push(rec);
    }
    return { headers: headers, records: records };
  }

  function list(s) {
    return (s || "").split(LIST_SEP).map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function pairs(s) {
    return list(s).map(function (item) {
      var k = item.indexOf(PAIR_SEP);
      return k < 0 ? [item, ""] : [item.slice(0, k).trim(), item.slice(k + 1).trim()];
    });
  }

  function missingHeaders(headers, required) {
    return required.filter(function (h) { return headers.indexOf(h) < 0; });
  }

  // 한글 이름이나 영문 코드 어느 쪽으로 적어도 알아듣게 해요
  function lookupKey(map, value) {
    if (!value) return null;
    var v = value.trim();
    for (var key in map) {
      if (!Object.prototype.hasOwnProperty.call(map, key)) continue;
      var label = map[key];
      if (v === key || v === label || v === label.split(" (")[0]) return key;
    }
    return null;
  }
  // 별칭(예전 이름) 표: { "예전 이름": key }
  function lookupAlias(aliases, value) {
    if (!aliases || !value) return null;
    var v = value.trim();
    return Object.prototype.hasOwnProperty.call(aliases, v) ? aliases[v] : null;
  }
  function allowed(map) {
    return Object.keys(map).map(function (k) { return map[k].split(" (")[0]; }).join(", ");
  }

  // ---------- 망원경 추천 데이터 ----------
  var T_HEAD = ["아이디", "제품명", "종류", "광학분류", "가대분류", "광학", "가대", "최저가(만원)", "최고가(만원)", "가격기준",
    "낮수업", "관측회", "화면공유", "동아리", "교사개인", "달행성", "성운은하", "태양", "사진",
    "쉬움", "휴대성", "도심", "좋은점", "아쉬운점", "수업팁", "함께준비", "확인일"];
  var SCORE = {
    use: { daytime: "낮수업", event: "관측회", screen: "화면공유", club: "동아리", personal: "교사개인" },
    target: { planet: "달행성", deep: "성운은하", sun: "태양", photo: "사진" }
  };
  var BASIS = { domestic: "국내최저가", overseas: "해외가환산" };

  function buildTelescopes(text, typeLabels, opticsLabels, mountLabels) {
    opticsLabels = opticsLabels || {}; mountLabels = mountLabels || {};
    var parsed = toRecords(parseCSV(text));
    var errors = [], items = [], seen = {};
    var miss = missingHeaders(parsed.headers, T_HEAD.filter(function (h) { return h !== "함께준비" && h !== "확인일"; }));
    if (miss.length) return { items: [], errors: ["머리글이 없어요: " + miss.join(", ")] };

    parsed.records.forEach(function (r) {
      var errs = [], at = r.__line + "행(" + (r["제품명"] || "이름 없음") + ")";
      function score(col, min, max) {
        var n = Number(r[col]);
        if (r[col] === "" || !isFinite(n) || n < min || n > max || Math.round(n) !== n) {
          errs.push(col + " 값은 " + min + "~" + max + " 사이 정수여야 해요 (지금: \"" + r[col] + "\")");
          return 0;
        }
        return n;
      }
      var t = {
        id: r["아이디"], name: r["제품명"],
        type: lookupKey(typeLabels, r["종류"]),
        opticsClass: lookupKey(opticsLabels, r["광학분류"]),
        mountClass: lookupKey(mountLabels, r["가대분류"]),
        optics: r["광학"], mount: r["가대"],
        price: [Number(r["최저가(만원)"]), Number(r["최고가(만원)"])],
        basis: lookupKey(BASIS, r["가격기준"]),
        use: {}, target: {},
        ease: score("쉬움", 1, 3), portable: score("휴대성", 1, 3), city: score("도심", 1, 3),
        pros: list(r["좋은점"]), cons: list(r["아쉬운점"]),
        tip: r["수업팁"], extras: list(r["함께준비"]), checked: r["확인일"] || ""
      };
      Object.keys(SCORE.use).forEach(function (k) { t.use[k] = score(SCORE.use[k], 0, 3); });
      Object.keys(SCORE.target).forEach(function (k) { t.target[k] = score(SCORE.target[k], 0, 3); });

      if (!t.id) errs.push("아이디가 비어 있어요");
      else if (!/^[a-z0-9-]+$/.test(t.id)) errs.push("아이디는 영문 소문자·숫자·- 만 쓸 수 있어요");
      else if (seen[t.id]) errs.push("아이디 \"" + t.id + "\"가 " + seen[t.id] + "행과 겹쳐요");
      if (!t.name) errs.push("제품명이 비어 있어요");
      if (!t.type) errs.push("종류는 다음 중 하나여야 해요: " + allowed(typeLabels));
      if (!t.opticsClass) errs.push("광학분류는 다음 중 하나여야 해요: " + allowed(opticsLabels));
      if (!t.mountClass) errs.push("가대분류는 다음 중 하나여야 해요: " + allowed(mountLabels));
      if (!(t.price[0] > 0) || !(t.price[1] >= t.price[0])) errs.push("가격은 0보다 큰 숫자이고 최고가가 최저가보다 크거나 같아야 해요");
      if (!t.basis) errs.push("가격기준은 국내최저가 또는 해외가환산이어야 해요");
      if (!t.pros.length) errs.push("좋은점을 하나 이상 적어 주세요");
      if (!t.cons.length) errs.push("아쉬운점을 하나 이상 적어 주세요");
      if (!t.tip) errs.push("수업팁이 비어 있어요");

      if (errs.length) errors.push(at + ": " + errs.join(" / "));
      else { seen[t.id] = r.__line; items.push(t); }
    });
    return { items: items, errors: errors };
  }

  // ---------- 부품 데이터 ----------
  var P_HEAD = ["부품종류", "제조사", "제품명", "형식", "스펙", "설명", "링크", "링크구분", "확인일"];
  var KIND = { official: "제조사", retailer: "판매처" };

  function buildParts(text, categories, types, typeAliases) {
    typeAliases = typeAliases || {};
    var parsed = toRecords(parseCSV(text));
    var errors = [], items = [];
    var miss = missingHeaders(parsed.headers, P_HEAD.filter(function (h) { return h !== "확인일"; }));
    if (miss.length) return { items: [], errors: ["머리글이 없어요: " + miss.join(", ")] };
    var catMap = {}, catAlias = {};
    categories.forEach(function (c) {
      catMap[c.key] = c.label;
      (c.aliases || []).forEach(function (a) { catAlias[a] = c.key; });
    });

    parsed.records.forEach(function (r) {
      var errs = [], at = r.__line + "행(" + (r["제품명"] || "이름 없음") + ")";
      var cat = lookupKey(catMap, r["부품종류"]) || lookupAlias(catAlias, r["부품종류"]);
      var type = cat ? (lookupKey(types[cat] || {}, r["형식"]) || lookupAlias(typeAliases[cat], r["형식"])) : null;
      if (type && type.indexOf(":") > 0) {   // 예전 이름이 다른 부품 종류로 옮겨진 경우
        cat = type.split(":")[0]; type = type.split(":")[1];
      }
      var p = {
        category: cat, maker: r["제조사"], name: r["제품명"],
        type: type,
        specs: pairs(r["스펙"]), note: r["설명"],
        link: { url: r["링크"], kind: lookupKey(KIND, r["링크구분"]) },
        checked: r["확인일"] || ""
      };
      if (!cat) errs.push("부품종류는 다음 중 하나여야 해요: " + allowed(catMap));
      else if (!p.type) errs.push(catMap[cat] + "의 형식은 다음 중 하나여야 해요: " + allowed(types[cat] || {}));
      if (!p.maker) errs.push("제조사가 비어 있어요");
      if (!p.name) errs.push("제품명이 비어 있어요");
      if (!p.specs.length) errs.push("스펙을 \"항목: 값\" 형태로 하나 이상 적어 주세요");
      p.specs.forEach(function (s) { if (!s[0] || !s[1]) errs.push("스펙 \"" + (s[1] ? s[0] + ": " + s[1] : s[0]) + "\"에 항목이나 값이 빠졌어요 (예: 구경: 72mm)"); });
      if (!/^https?:\/\//.test(p.link.url || "")) errs.push("링크는 http:// 또는 https:// 로 시작해야 해요");
      if (!p.link.kind) errs.push("링크구분은 제조사 또는 판매처여야 해요");

      if (errs.length) errors.push(at + ": " + errs.join(" / "));
      else items.push(p);
    });
    return { items: items, errors: errors };
  }

  // ---------- 브라우저에서 파일 불러오기 ----------
  function fetchText(url) {
    return fetch(url, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error(url + " 파일을 불러오지 못했어요 (HTTP " + res.status + ")");
      return res.arrayBuffer();
    }).then(decode);
  }

  function report(name, result) {
    if (result.errors.length && typeof console !== "undefined") {
      console.warn("[" + name + "] 건너뛴 행 " + result.errors.length + "개:\n- " + result.errors.join("\n- "));
    }
    return result;
  }

  return {
    decode: decode,
    parseCSV: parseCSV,
    buildTelescopes: buildTelescopes,
    buildParts: buildParts,
    TELESCOPE_HEADERS: T_HEAD,
    PART_HEADERS: P_HEAD,
    loadTelescopes: function (url, typeLabels, opticsLabels, mountLabels) {
      return fetchText(url).then(function (t) { return report("telescopes.csv", buildTelescopes(t, typeLabels, opticsLabels, mountLabels)); });
    },
    loadParts: function (url, categories, types, typeAliases) {
      return fetchText(url).then(function (t) { return report("parts.csv", buildParts(t, categories, types, typeAliases)); });
    }
  };
});
