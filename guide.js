(function () {
  "use strict";
  var ids = ["mc-ap", "mc-fl", "mc-ep", "mc-afov"];
  var out = document.getElementById("mini-out");
  if (!out) return;

  function num(id) { return parseFloat(document.getElementById(id).value); }
  function fmtAngle(deg) {
    if (deg >= 1) return deg.toFixed(2) + "°";
    var m = deg * 60;
    return m >= 1 ? m.toFixed(1) + "′" : (m * 60).toFixed(0) + "″";
  }

  function update() {
    var ap = num("mc-ap"), fl = num("mc-fl"), ep = num("mc-ep"), afov = num("mc-afov");
    if (!(ap > 0 && fl > 0 && ep > 0 && afov > 0)) {
      out.innerHTML = '<p class="mini-warn">네 칸에 모두 0보다 큰 숫자를 넣어 주세요.</p>';
      return;
    }
    var mag = fl / ep;
    var tfov = afov / mag;
    var exit = ap / mag;
    var maxMag = ap * 2;
    var moons = (tfov * 60 / 31);
    var notes = [];
    if (mag > maxMag) notes.push("최대 유효 배율(약 " + Math.round(maxMag) + "배)을 넘어서 상이 흐려져요.");
    if (exit > 7) notes.push("사출동공이 7mm보다 커서 빛 일부가 눈에 들어가지 못해요.");
    if (exit < 0.5) notes.push("사출동공이 0.5mm보다 작아 상이 어둡고 흐릿해요.");

    out.innerHTML =
      '<dl class="mini-results">' +
        "<div><dt>배율</dt><dd>" + mag.toFixed(0) + "배</dd></div>" +
        "<div><dt>실시야</dt><dd>" + fmtAngle(tfov) + "</dd></div>" +
        "<div><dt>사출동공</dt><dd>" + exit.toFixed(1) + "mm</dd></div>" +
      "</dl>" +
      '<p class="mini-moon">보름달 약 ' + moons.toFixed(1) + "개가 나란히 들어가는 넓이예요.</p>" +
      (notes.length ? '<p class="mini-warn">' + notes.join(" ") + "</p>" : "");
  }

  ids.forEach(function (id) { document.getElementById(id).addEventListener("input", update); });
  update();
})();
