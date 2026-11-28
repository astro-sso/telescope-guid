// 망원경 추천 페이지 설정
// 망원경 목록 자체는 data/telescopes.csv 에 있어요. 제품을 추가·수정할 때는 CSV만 고치면 돼요.
// 여기서는 "종류"·"광학분류"·"가대분류" 이름과 참고 자료 목록만 관리해요.
// CSV에는 이름(괄호 앞부분)이나 영문 코드 어느 쪽을 적어도 돼요.

window.TYPE_LABELS = {
  beginner: "입문용",
  dobsonian: "돕소니언",
  goto: "자동 도입",
  smart: "스마트 망원경",
  solar: "태양 전용",
  astrophoto: "천체사진"
};

// 광학 형식 (천체망원경 판매점의 분류를 참고했어요)
window.OPTICS_LABELS = {
  achromat: "아크로매트 굴절",
  apo: "ED·APO 굴절",
  newton: "뉴턴 반사",
  compound: "복합광학계 (막스토프·슈미트-카세그레인·RASA)",
  smart: "스마트 망원경",
  solar: "Hα 태양 망원경"
};

// 가대 형식
window.MOUNT_LABELS = {
  manual: "수동 경위대",
  dob: "돕소니언",
  goto: "자동 도입 경위대",
  eq: "적도의",
  allinone: "스마트 일체형",
  none: "가대 별매"
};

window.SOURCES = [
  { title: "다나와 – 셀레스트론 넥스스타 6SE (정품) 가격비교", url: "https://prod.danawa.com/info/?pcode=3676191" },
  { title: "다나와 – 셀레스트론 아스트로마스터 70AZ (정품) 가격비교", url: "https://prod.danawa.com/info/?pcode=1624390" },
  { title: "Celestron – NexStar 6/8 SE", url: "https://www.celestron.com/collections/nexstar-6-8-se" },
  { title: "Astronomy.com – ZWO introduces the Seestar S30 Plus", url: "https://www.astronomy.com/observing/zwo-introduces-the-seestar-s30-plus/" },
  { title: "Skies & Scopes – Seestar S50 Pro vs Dwarf 3", url: "https://skiesandscopes.com/seestar-s50-pro-vs-dwarf-3/" },
  { title: "Skies & Scopes – Dwarflab Dwarf 3 review", url: "https://skiesandscopes.com/dwarflab-dwarf-3-review/" },
  { title: "Skies & Scopes – Seestar S50 Pro vs Celestron Origin Mark II", url: "https://skiesandscopes.com/seestar-s50-pro-vs-celestron-origin-mark-ii/" },
  { title: "Front Desk Review – Sky-Watcher Classic 200P price & specs", url: "https://frontdeskreview.com/product/telescopes/sky-watcher-classic-200p-dobsonian/" },
  { title: "Astronomics – Sky-Watcher Heritage 130", url: "https://astronomics.com/products/sky-watcher-heritage-130-tabletop-dobsonian" },
  { title: "Flinn Scientific – StarSense Explorer", url: "https://www.flinnsci.com/starsense-explorer-dx-130az-newtonian-reflector/ap10174" },
  { title: "Astronomy Plus – Sky-Watcher Flextube 200P SynScan", url: "https://astronomyplus.com/collections/computerized-telescope-mounts/products/sky-watcher-flextube-200p-synscan-dobsonian-s11800" },
  { title: "Astronomy Plus – Lunt LS50THa", url: "https://astronomyplus.com/collections/best-seller/products/lunt-ls50tha-single-stack-solar-telescope-pressure-tuned" },
  { title: "Astroshop – Sky-Watcher 망원경 목록", url: "https://www.astroshop.eu/m,Skywatcher?q=camera" },
  { title: "Adorama – Celestron Origin Mark II", url: "https://www.adorama.com/cn12100.html" },
  { title: "엑소스카이 – 천체망원경 분류 (광학 형식 구분 참고)", url: "https://m.exosky.kr/category/%EC%B2%9C%EC%B2%B4%EB%A7%9D%EC%9B%90%EA%B2%BD/804/" },
  { title: "미국천문학회(AAS) – 망원경·쌍안경용 태양 필터 안전", url: "https://eclipse.aas.org/eye-safety/optics-filters" }
];
