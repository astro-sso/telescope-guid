// 망원경 부품 데이터 (2026년 11월 조사)
// 새 부품 종류(아이피스, 필터 등)를 추가할 때는 PART_CATEGORIES에 항목을 넣고
// PARTS에 같은 category 값으로 제품을 추가하면 페이지에 자동으로 탭이 생겨요.
// link.kind: "official" = 제조사(공식 판매처) 페이지, "retailer" = 해외 판매처 페이지

window.PART_CATEGORIES = [
  {
    key: "ota", group: "필수 부품", label: "경통", en: "OTA",
    desc: "빛을 모으는 망원경 본체예요. 렌즈나 거울의 지름(구경)과 초점거리가 무엇을 잘 볼 수 있는지 정해요."
  },
  {
    key: "mount", group: "필수 부품", label: "가대", en: "Mount",
    desc: "경통을 올려 하늘의 원하는 곳으로 돌려 주는 장치예요. 버틸 수 있는 무게(탑재 하중)와 움직이는 방식이 핵심이에요."
  },
  {
    key: "tripod", group: "필수 부품", label: "삼각대", en: "Tripod",
    desc: "가대와 경통을 받쳐 흔들림을 막아요. 가대에 맞는 연결 방식인지, 높이와 무게가 학교에서 쓰기 알맞은지 확인하세요."
  },
  {
    key: "eyepiece", group: "관측 보조 부품", label: "아이피스", en: "Eyepiece",
    desc: "눈을 대고 보는 접안렌즈예요. 아이피스를 바꾸면 배율과 보이는 하늘의 넓이가 달라져요.",
    tips: [
      "망원경 접안부 규격(1.25인치 또는 2인치)에 맞는지 먼저 확인하세요. 대부분의 학교 망원경은 1.25인치예요.",
      "저배율·중배율·고배율 세 개로 시작하면 충분해요. 배율은 망원경 초점거리 ÷ 아이피스 초점거리예요.",
      "안경을 쓴 학생이 많다면 아이릴리프(눈과 렌즈 사이 거리)가 15mm 이상인 제품이 편해요.",
      "구경(mm) × 2배를 넘는 배율은 흐리게만 보여요. 화각 시뮬레이터에서 미리 확인해 보세요."
    ]
  },
  {
    key: "barlow", group: "관측 보조 부품", label: "바로우·리듀서", en: "Barlow / Reducer",
    desc: "바로우는 아이피스와 망원경 사이에 끼워 배율을 2~3배 높이고, 리듀서는 초점거리를 줄여 시야를 넓혀요.",
    tips: [
      "2배 바로우를 쓰면 25mm 아이피스가 12.5mm처럼 작동해요. 가진 아이피스와 배율이 겹치지 않게 고르세요.",
      "바로우는 아이피스의 아이릴리프를 그대로 유지해서, 짧은 아이피스를 새로 사는 것보다 눈이 편한 경우가 많아요.",
      "리듀서는 망원경 종류 전용인 경우가 많아요. 내 경통에 맞는지 판매처에 꼭 확인하세요."
    ]
  },
  {
    key: "filter", group: "관측 보조 부품", label: "필터", en: "Filter",
    desc: "특정한 빛만 통과시켜 대비를 높이거나 너무 밝은 빛을 줄여요. 달, 도심 광해, 성운, 태양용이 각각 달라요.",
    tips: [
      "1.25인치 필터는 아이피스 아래쪽 나사(M28.5)에, 2인치 필터는 M48 나사에 돌려 끼워요.",
      "UHC·OIII 같은 성운 필터는 발광 성운에만 효과가 크고, 은하·성단은 오히려 어두워져요.",
      "태양 필터는 반드시 망원경 앞쪽을 덮는 전구경 필터만 쓰세요. 접안부에 끼우는 태양 필터는 위험해요."
    ]
  },
  {
    key: "diagonal", group: "관측 보조 부품", label: "대각경", en: "Diagonal",
    desc: "빛을 90도로 꺾어 높이 뜬 천체도 편한 자세로 보게 해 줘요. 굴절식·슈미트-카세그레인·막스토프에 주로 써요.",
    tips: [
      "보통 대각경을 쓰면 상이 좌우로 뒤집혀 보여요. 낮에 지상 풍경을 보려면 정립 프리즘이 필요해요.",
      "2인치 대각경은 2인치 아이피스까지 쓸 수 있고, 어댑터로 1.25인치 아이피스도 끼울 수 있어요.",
      "뉴턴식 반사·돕소니언은 접안부가 옆에 있어 대각경이 필요 없어요."
    ]
  },
  {
    key: "finder", group: "관측 보조 부품", label: "파인더", en: "Finder",
    desc: "본 망원경보다 넓은 시야로 대상을 먼저 겨누는 보조 장치예요. 반사식(무배율)과 광학식(작은 망원경)이 있어요.",
    tips: [
      "반사식 파인더는 하늘에 빨간 표시를 겹쳐 보여 줘서 밝은 별을 겨누기 쉬워요. 처음 쓰는 학생에게 직관적이에요.",
      "광학식 파인더는 어두운 별까지 보여 별을 따라가며 찾을 때(스타 호핑) 유리해요.",
      "파인더는 낮에 먼 물체로 본 망원경과 정렬해 두고, 태양을 볼 때는 반드시 뚜껑을 덮으세요."
    ]
  }
];

window.PART_TYPES = {
  ota: {
    "refractor": "굴절식",
    "apo": "아포크로맷 굴절식",
    "mak": "막스토프-카세그레인",
    "sct": "슈미트-카세그레인",
    "newton": "뉴턴식 반사"
  },
  mount: {
    "altaz": "경위대",
    "eq": "독일식 적도의",
    "cem": "센터밸런스 적도의",
    "harmonic": "하모닉(스트레인 웨이브)",
    "tracker": "소형 적도의(트래커)"
  },
  tripod: {
    "steel": "스틸",
    "alu": "알루미늄",
    "carbon": "카본",
    "wood": "원목"
  },
  eyepiece: {
    "plossl": "플뢰슬 (약 50°)",
    "wide": "광시야 (60~72°)",
    "ultrawide": "초광시야 (80° 이상)",
    "zoom": "줌"
  },
  barlow: {
    "barlow": "바로우",
    "extender": "텔레센트릭 확장 렌즈",
    "reducer": "리듀서"
  },
  filter: {
    "moon": "달·행성",
    "lp": "광해 감소",
    "nebula": "성운(관측용)",
    "imaging": "성운(촬영용)",
    "solar": "태양(전구경)"
  },
  diagonal: {
    "mirror": "거울식",
    "prism": "프리즘식"
  },
  finder: {
    "reflex": "반사식(무배율)",
    "optical": "광학식"
  }
};

window.PARTS = [
  // ---------------- 경통 ----------------
  {
    category: "ota", maker: "Sky-Watcher", name: "Evostar 72EDX", type: "apo",
    specs: [["구경", "72mm"], ["초점거리", "420mm (f/5.8)"], ["광학", "ED 2매 아포크로맷"], ["무게", "약 2.3kg"], ["포커서", "2인치 듀얼 스피드"]],
    note: "작고 가벼워 소형 가대에도 올라가요. 넓은 성운 사진 입문용으로 많이 쓰여요.",
    link: { url: "https://www.skywatcher.com/product/evostar-72edx/", kind: "official" }
  },
  {
    category: "ota", maker: "Sky-Watcher", name: "Esprit 100EDX", type: "apo",
    specs: [["구경", "100mm"], ["초점거리", "550mm (f/5.5)"], ["광학", "3매 슈퍼 아포크로맷"], ["무게", "약 7.4kg"], ["길이", "565mm"]],
    note: "색수차가 거의 없는 고급 사진용 굴절이에요. 무게가 있어 HEQ5급 이상 가대가 필요해요.",
    link: { url: "https://skywatcher.com/product/esprit-100edx/", kind: "official" }
  },
  {
    category: "ota", maker: "Sky-Watcher", name: "Skymax 127", type: "mak",
    specs: [["구경", "127mm"], ["초점거리", "1500mm (f/11.8)"], ["무게", "약 4.4kg (부속 포함)"], ["포함", "28mm 아이피스, 2인치 대각경, 6×30 파인더"]],
    note: "짧은 경통에 긴 초점거리라 달·행성이 선명해요. 광축 조정이 거의 필요 없어 학교에서 관리하기 쉬워요.",
    link: { url: "https://www.skywatcherusa.com/products/sky-watcher-skymax-127", kind: "official" }
  },
  {
    category: "ota", maker: "Sky-Watcher", name: "Quattro 200P", type: "newton",
    specs: [["구경", "205mm"], ["초점거리", "800mm (f/4)"], ["무게", "약 9.5kg"], ["포커서", "2인치 듀얼 스피드"]],
    note: "f/4로 빨라 성운·은하 촬영에 유리해요. 사진용이면 코마 보정기를 함께 쓰는 게 좋아요.",
    link: { url: "https://skywatcherusa.com/collections/all/products/sky-watcher-quattro-200p-imaging-newtonian-8-205-mm", kind: "official" }
  },
  {
    category: "ota", maker: "Celestron", name: "C8 경통 (XLT)", type: "sct",
    specs: [["구경", "203.2mm"], ["초점거리", "2032mm (f/10)"], ["무게", "5.67kg"], ["길이", "432mm"], ["도브테일", "CGE(D형) 또는 CG-5(V형)"]],
    note: "8인치 구경을 짧은 경통에 담은 대표 모델이에요. 행성 관측과 관측회용으로 오래 쓸 수 있어요.",
    link: { url: "https://www.celestron.com/products/c8-optical-tube-assembly-cge-dovetail", kind: "official" }
  },
  {
    category: "ota", maker: "Celestron", name: "EdgeHD 8 경통", type: "sct",
    specs: [["구경", "203.2mm"], ["초점거리", "2032mm (f/10)"], ["무게", "6.35kg"], ["특징", "주변부까지 평탄한 상(사진용 보정)"]],
    note: "C8과 같은 구경에 사진 주변부 품질을 높인 모델이에요. 행성·소형 은하 촬영용이에요.",
    link: { url: "https://www.celestron.com/products/edgehd-8-optical-tube-assembly-cge-dovetail", kind: "official" }
  },
  {
    category: "ota", maker: "William Optics", name: "RedCat 51 WIFD", type: "apo",
    specs: [["구경", "51mm"], ["초점거리", "250mm (f/4.9)"], ["광학", "4매 페츠발"], ["무게", "약 2.4kg (전체)"], ["상권", "풀프레임 대응"]],
    note: "카메라 망원 렌즈처럼 쓰는 초소형 사진용 경통이에요. 소형 가대와 함께 들고 다니기 좋아요.",
    link: { url: "https://www.williamoptics.com/products/redcat-51", kind: "official" }
  },
  {
    category: "ota", maker: "Askar", name: "FRA400", type: "apo",
    specs: [["구경", "72mm"], ["초점거리", "400mm (f/5.6)"], ["광학", "5매 페츠발 (ED 2매)"], ["무게", "약 2.56kg"], ["상권", "44mm"]],
    note: "별도 보정기 없이도 사진 전체가 평탄해요. 전용 리듀서로 f/3.9까지 빨라져요.",
    link: { url: "https://www.firstlightoptics.com/all-telescopes/askar-fra400-72mm-f56-quintuplet-apo-astrograph.html", kind: "retailer" }
  },
  {
    category: "ota", maker: "Takahashi", name: "FSQ-85EDX", type: "apo",
    specs: [["구경", "85mm"], ["초점거리", "450mm (f/5.3)"], ["광학", "4매 페츠발"], ["무게", "약 3.6kg"], ["상권", "44mm"]],
    note: "일본산 고급 사진용 굴절이에요. 확장 렌즈·리듀서로 초점거리를 바꿔 쓸 수 있어요.",
    link: { url: "https://www.takahashi-europe.com/en/FSQ-85ED.php", kind: "official" }
  },

  // ---------------- 가대 ----------------
  {
    category: "mount", maker: "Sky-Watcher", name: "AZ-GTi", type: "altaz",
    specs: [["탑재 하중", "5kg"], ["방식", "경위대 (적도의 모드 지원)"], ["자동 도입", "예 (Wi-Fi 앱)"], ["무게", "세트 약 4kg (삼각대 포함)"]],
    note: "스마트폰 앱으로 조작하는 가벼운 자동 도입 가대예요. 소형 굴절이나 Skymax 127에 알맞아요.",
    link: { url: "https://www.skywatcherusa.com/collections/mounts/products/az-gti-mount", kind: "official" }
  },
  {
    category: "mount", maker: "Sky-Watcher", name: "Star Adventurer GTi", type: "tracker",
    specs: [["탑재 하중", "5kg (11lb)"], ["자체 무게", "약 2.6kg (5.7lb)"], ["자동 도입", "예 (Wi-Fi 앱)"], ["위도 범위", "0~70°"]],
    note: "카메라나 소형 경통으로 별 사진을 시작하기 좋은 휴대용 적도의예요.",
    link: { url: "https://www.skywatcher.com/product/star-adventurer-gti/", kind: "official" }
  },
  {
    category: "mount", maker: "Sky-Watcher", name: "HEQ5 Pro", type: "eq",
    specs: [["탑재 하중", "13.7kg"], ["자동 도입", "예 (SynScan)"], ["삼각대", "1.75인치 스틸, 97~121cm"], ["균형추", "5.1kg × 2"]],
    note: "중형 경통과 사진 입문을 함께 감당하는 오래된 표준 가대예요. 벨트 구동 개선판(HEQ5-R Pro)도 있어요.",
    link: { url: "https://skywatcher.com/product/heq5-synscan/", kind: "official" }
  },
  {
    category: "mount", maker: "Sky-Watcher", name: "EQ6-R Pro", type: "eq",
    specs: [["탑재 하중", "20kg (44lb)"], ["헤드 무게", "약 17kg"], ["삼각대", "2인치 스틸"], ["새들", "V·D 겸용"]],
    note: "무거운 경통과 촬영 장비를 함께 올릴 수 있어요. 무거워서 고정 설치나 차량 이동이 편해요.",
    link: { url: "https://www.skywatcherusa.com/products/eq6-r-pro", kind: "official" }
  },
  {
    category: "mount", maker: "Celestron", name: "Advanced VX", type: "eq",
    specs: [["탑재 하중", "13.6kg (30lb)"], ["자동 도입", "예 (NexStar+)"], ["삼각대", "2인치 스틸"], ["새들", "CG-5(V형)·CGE(D형) 겸용"]],
    note: "셀레스트론 적도의 중 가장 작은 모델이에요. C8 경통과 짝을 이루는 경우가 많아요.",
    link: { url: "https://www.celestron.com/products/advanced-vx-mount-and-tripod", kind: "official" }
  },
  {
    category: "mount", maker: "Celestron", name: "CGEM II", type: "eq",
    specs: [["탑재 하중", "18kg (40lb)"], ["헤드 무게", "18.14kg"], ["삼각대", "2인치 스틸, 9kg"], ["균형추", "7.7kg (17lb) × 1"]],
    note: "11인치 슈미트-카세그레인까지 올릴 수 있는 중대형 적도의예요.",
    link: { url: "https://www.celestron.com/products/cgem-ii-eq-mount-and-tripod", kind: "official" }
  },
  {
    category: "mount", maker: "iOptron", name: "CEM26", type: "cem",
    specs: [["탑재 하중", "12kg (균형추 제외)"], ["헤드 무게", "약 4.5kg (10lb)"], ["자동 도입", "예 (Go2Nova)"], ["삼각대", "LiteRoc 1.75인치"]],
    note: "무게 중심을 삼각대 가운데로 모은 설계라 가대 무게에 비해 많이 실어요.",
    link: { url: "https://ioptron.com/product-p/c262b3.htm", kind: "official" }
  },
  {
    category: "mount", maker: "iOptron", name: "HEM27", type: "harmonic",
    specs: [["탑재 하중", "13.5kg (균형추 없이), 20kg (균형추 사용)"], ["헤드 무게", "3.7kg"], ["자동 도입", "예"], ["새들", "V·D 겸용"]],
    note: "균형추 없이 쓸 수 있어 가볍게 들고 나가기 좋아요. 삼각대는 따로 사야 해요.",
    link: { url: "https://astronomics.com/collections/mounts/products/ioptron-hem27-hybrid-harmonic-drive-mount-with-ipolar", kind: "retailer" }
  },
  {
    category: "mount", maker: "ZWO", name: "AM3N", type: "harmonic",
    specs: [["탑재 하중", "8kg (균형추 없이), 13kg (균형추 사용)"], ["헤드 무게", "약 4.1kg"], ["모드", "적도의·경위대 겸용"], ["연결", "앱·핸드 컨트롤러"]],
    note: "작고 가벼운 하모닉 가대예요. ASIAIR와 함께 쓰면 촬영 과정을 자동화할 수 있어요.",
    link: { url: "https://www.bhphotovideo.com/c/product/1908931-REG/zwo_zwo_am3n_am3n_harmonic_equatorial_goto.html", kind: "retailer" }
  },
  {
    category: "mount", maker: "ZWO", name: "AM5N", type: "harmonic",
    specs: [["탑재 하중", "15kg (균형추 없이), 20kg (균형추 사용)"], ["헤드 무게", "5.5kg"], ["모드", "적도의·경위대 겸용"], ["연결", "Wi-Fi·블루투스·USB"]],
    note: "균형추 없이 15kg까지 올릴 수 있는 인기 하모닉 가대예요. 전원이 끊기면 적경축에 브레이크가 걸려요.",
    link: { url: "https://us.zwoastro.com/products/zwo-am5n", kind: "official" }
  },
  {
    category: "mount", maker: "Vixen", name: "APZ", type: "altaz",
    specs: [["탑재 하중", "약 8kg"], ["무게", "3.8kg (균형추 포함)"], ["방식", "수동 경위대"]],
    note: "전원 없이 손으로 부드럽게 움직이는 가대예요. 학생이 직접 대상을 찾는 수업에 알맞아요.",
    link: { url: "https://global.vixen.co.jp/en/product/25841_3/", kind: "official" }
  },
  {
    category: "mount", maker: "Vixen", name: "AP 적도의", type: "eq",
    specs: [["탑재 하중", "약 6kg"], ["방식", "모듈식 소형 적도의 (모터 추가 가능)"]],
    note: "필요에 따라 모터·컨트롤러를 붙여 키워 가는 모듈식 적도의예요.",
    link: { url: "https://global.vixen.co.jp/en/product/39972_7", kind: "official" }
  },

  // ---------------- 삼각대 ----------------
  {
    category: "tripod", maker: "Sky-Watcher", name: "AZ-GTi 알루미늄 삼각대", type: "alu",
    specs: [["다리", "1.25인치 알루미늄"], ["최대 높이", "151cm"], ["무게", "2.6kg"], ["판매 형태", "AZ-GTi 세트 구성"]],
    note: "AZ-GTi와 함께 오는 가벼운 삼각대예요. 소형 경통까지 알맞아요.",
    link: { url: "https://www.skywatcherusa.com/collections/mounts/products/az-gti-mount", kind: "official" }
  },
  {
    category: "tripod", maker: "Sky-Watcher", name: "HEQ5 스틸 삼각대", type: "steel",
    specs: [["다리", "1.75인치 스틸"], ["높이", "97~121cm"], ["무게", "5.6kg"], ["판매 형태", "HEQ5 Pro 세트 구성"]],
    note: "HEQ5 계열 가대 전용이에요.",
    link: { url: "https://skywatcher.com/product/heq5-synscan/", kind: "official" }
  },
  {
    category: "tripod", maker: "Sky-Watcher", name: "EQ6-R 스틸 삼각대", type: "steel",
    specs: [["다리", "2인치 스틸"], ["무게", "약 7.5kg (16.5lb)"], ["판매 형태", "EQ6-R Pro 세트 구성"]],
    note: "EQ6-R Pro 전용이에요. 무거운 장비를 받치기 위해 다리가 굵어요.",
    link: { url: "https://www.skywatcherusa.com/products/eq6-r-pro", kind: "official" }
  },
  {
    category: "tripod", maker: "Celestron", name: "Advanced VX 스틸 삼각대", type: "steel",
    specs: [["다리", "2인치 스틸"], ["판매 형태", "Advanced VX 세트 구성"]],
    note: "같은 급 가대에 비해 다리가 굵어 안정적이에요.",
    link: { url: "https://www.celestron.com/products/advanced-vx-mount-and-tripod", kind: "official" }
  },
  {
    category: "tripod", maker: "Celestron", name: "CGEM II 스틸 삼각대", type: "steel",
    specs: [["다리", "2인치 스틸"], ["무게", "9kg"], ["판매 형태", "CGEM II 세트 구성"]],
    note: "CGEM II 전용이에요. 가대와 합치면 높이 약 135~165cm예요.",
    link: { url: "https://www.celestron.com/products/cgem-ii-eq-mount-and-tripod", kind: "official" }
  },
  {
    category: "tripod", maker: "iOptron", name: "LiteRoc 1.75인치 삼각대 (#8283ACC)", type: "steel",
    specs: [["다리", "1.75인치 스테인리스, 2단"], ["높이", "76.5~116.8cm"], ["무게", "6.8kg"], ["맞는 가대", "CEM26·GEM28·HEM27·HAE29"]],
    note: "예전 2인치 삼각대만큼 단단하면서 더 가벼워진 iOptron 표준 삼각대예요.",
    link: { url: "https://agenaastro.com/ioptron-1-75-literoc-tripod-cem26-gem28-hem27-hae29-8283acc.html", kind: "retailer" }
  },
  {
    category: "tripod", maker: "ZWO", name: "TC40 카본 삼각대", type: "carbon",
    specs: [["하중", "50kg"], ["무게", "2.3kg"], ["높이", "47~80cm"], ["다리", "카본 40mm/36mm, 2단"], ["연결", "3/8인치 볼트"]],
    note: "아주 가볍지만 높이가 낮은 편이라, 접안렌즈로 볼 때는 연장 기둥(피어)을 함께 쓰는 경우가 많아요. AM3N·AM5N에 맞아요.",
    link: { url: "https://www.adorama.com/zwo-tc40-carbon-fiber-tripod-2-section/p/zwtc40", kind: "retailer" }
  },
  {
    category: "tripod", maker: "Berlebach", name: "Planet 원목 삼각대", type: "wood",
    specs: [["하중", "100~120kg (버전에 따라)"], ["무게", "11~12kg"], ["높이", "88~136cm"], ["재질", "원목 (독일산)"]],
    note: "나무가 진동을 잘 흡수해 고배율에서도 상이 빨리 안정돼요. EQ6-R·AZ-EQ6 등 다양한 가대용 상판이 있어요.",
    link: { url: "https://www.firstlightoptics.com/berlebach/berlebach-planet-with-double-clamps-for-eq6-r-az-eq6-neq6-heq5-others.html", kind: "retailer" }
  },
  // ---------------- 아이피스 ----------------
  {
    category: "eyepiece", maker: "Celestron", name: "Omni 플뢰슬 시리즈", type: "plossl",
    specs: [["겉보기 시야", "약 50~52°"], ["구성", "4매 플뢰슬"], ["규격", "1.25인치"], ["아이릴리프", "짧은 편 (9mm 제품 기준 6mm)"]],
    note: "값이 싸서 학교에서 여러 개 갖추기 좋아요. 초점거리가 짧을수록 눈을 바짝 대야 해요.",
    link: { url: "https://www.celestron.com/products/omni-12mm-eyepiece-125in", kind: "official" }
  },
  {
    category: "eyepiece", maker: "Celestron", name: "X-Cel LX 시리즈", type: "wide",
    specs: [["겉보기 시야", "60°"], ["아이릴리프", "16mm (전 제품)"], ["초점거리", "2.3·5·7·9·12·18·25mm"], ["규격", "1.25인치, 필터 나사"]],
    note: "모든 제품의 초점 위치가 같아서 바꿔 끼워도 다시 초점을 거의 안 맞춰도 돼요. 관측회용 세트로 알맞아요.",
    link: { url: "https://www.celestron.com/products/x-cel-lx-25-mm-eyepiece", kind: "official" }
  },
  {
    category: "eyepiece", maker: "Baader", name: "Hyperion Zoom Mark IV 8-24mm", type: "zoom",
    specs: [["초점거리", "8~24mm (8·12·16·20·24 딸깍 멈춤)"], ["겉보기 시야", "48~68°"], ["아이릴리프", "16~19mm"], ["규격", "1.25인치·2인치 겸용"]],
    note: "한 개로 다섯 가지 배율을 쓸 수 있어 아이피스를 갈아 끼울 일이 줄어요. 학생 관측회에서 특히 편해요.",
    link: { url: "https://www.baader-planetarium.com/en/baader-hyperion-universal-zoom-mark-iv-8-24mm-(1%C2%BC%22--2%22).html", kind: "official" }
  },
  {
    category: "eyepiece", maker: "Explore Scientific", name: "82° 시리즈", type: "ultrawide",
    specs: [["겉보기 시야", "82°"], ["초점거리", "4.7~14mm(1.25인치), 18~30mm(2인치)"], ["특징", "아르곤 충전 방수"]],
    note: "시야가 아주 넓어 대상이 시야에 오래 머물러요. 자동 추적이 없는 돕소니언에서 특히 좋아요.",
    link: { url: "https://www.astroshop.eu/m,Explore-Scientific/a,Zubehoer.Allgemein.Serie=82%C2%B0", kind: "retailer" }
  },
  {
    category: "eyepiece", maker: "Tele Vue", name: "Delos 시리즈", type: "wide",
    specs: [["겉보기 시야", "72°"], ["아이릴리프", "20mm (전 제품)"], ["초점거리", "4.5~17.3mm"], ["무게", "약 400g"]],
    note: "아이릴리프가 길어 안경을 쓴 채로 편하게 볼 수 있는 고급 아이피스예요. 행성·달 관측에 좋아요.",
    link: { url: "https://www.astroshop.eu/eyepieces/televue-delos-1-25-10mm-eyepiece/p,22172", kind: "retailer" }
  },

  // ---------------- 바로우·리듀서 ----------------
  {
    category: "barlow", maker: "Celestron", name: "X-Cel LX 2x 바로우", type: "barlow",
    specs: [["배율", "2배"], ["구성", "3매 아포크로맷"], ["규격", "1.25인치, 필터 나사"]],
    note: "가진 1.25인치 아이피스의 배율을 모두 두 배로 늘려 줘요. 입문용으로 가장 무난해요.",
    link: { url: "https://www.celestron.com/products/x-cel-lx-2x-barlow-lens-125in", kind: "official" }
  },
  {
    category: "barlow", maker: "Tele Vue", name: "Powermate 2.5x", type: "extender",
    specs: [["배율", "2.5배"], ["구성", "4매"], ["규격", "1.25인치, 필터 나사"], ["무게", "약 200g"]],
    note: "주변부까지 상이 선명한 고급 확장 렌즈예요. 전용 어댑터로 카메라를 연결해 행성 촬영에도 써요.",
    link: { url: "https://astronomics.com/collections/televue/products/2-5x-powermate-image-amplifier-for-1-25-eyepieces", kind: "retailer" }
  },
  {
    category: "barlow", maker: "Explore Scientific", name: "2x Focal Extender (1.25인치)", type: "extender",
    specs: [["배율", "2배"], ["구성", "4매"], ["무게", "약 258g"], ["규격", "1.25인치, 필터 나사"]],
    note: "끼우는 위치와 관계없이 배율이 2배로 일정해요. 일반 바로우보다 시야 가장자리가 평탄해요.",
    link: { url: "https://www.adorama.com/esfe02125.html", kind: "retailer" }
  },
  {
    category: "barlow", maker: "Celestron", name: "f/6.3 리듀서·코렉터", type: "reducer",
    specs: [["효과", "초점거리 37% 감소 (f/10 → f/6.3)"], ["맞는 경통", "C5·C6·C8·C9.25·C11·C14 (EdgeHD 불가)"], ["무게", "약 122g"]],
    note: "슈미트-카세그레인의 좁은 시야를 넓혀 큰 성운·성단도 보기 쉬워져요. 촬영 노출 시간도 줄어요.",
    link: { url: "https://celestron.com/products/reducer-corrector", kind: "official" }
  },

  // ---------------- 필터 ----------------
  {
    category: "filter", maker: "Baader", name: "ND 0.6 문 필터 (1.25인치)", type: "moon",
    specs: [["용도", "달 관측"], ["투과율", "약 25% (ND 0.6)"], ["규격", "1.25인치"]],
    note: "보름달 무렵 눈이 부셔서 표면이 잘 안 보일 때 밝기만 줄여 줘요. 학생들이 눈부심 없이 오래 볼 수 있어요.",
    link: { url: "https://www.bhphotovideo.com/c/product/1403647-REG/alpine_astronomical_fnd0_1_neutral_density_0_6_filter.html", kind: "retailer" }
  },
  {
    category: "filter", maker: "Baader", name: "Neodymium Moon & Skyglow", type: "lp",
    specs: [["용도", "달·행성 대비 향상, 가로등 빛 감소"], ["재질", "네오디뮴 유리, IR 차단 코팅"], ["규격", "1.25인치·2인치"]],
    note: "목성 줄무늬, 화성 표면, 달 지형의 대비를 높여 줘요. 도심 학교에서 하나쯤 있으면 쓸 데가 많아요.",
    link: { url: "https://www.highpointscientific.com/baader-planetarium-1-25-moon-skyglow-filter-fms-1", kind: "retailer" }
  },
  {
    category: "filter", maker: "Astronomik", name: "UHC (1.25인치)", type: "nebula",
    specs: [["용도", "발광 성운 눈으로 관측"], ["통과 빛", "OIII·H-beta 선을 거의 그대로 통과"], ["권장 구경", "5인치(125mm) 이상 (작으면 UHC-E)"]],
    note: "오리온 대성운 같은 발광 성운이 훨씬 또렷해져요. 은하·성단에는 쓰지 않아요.",
    link: { url: "https://www.highpointscientific.com/astronomik-uhc-filter-1-25-round-mounted-uhc-1", kind: "retailer" }
  },
  {
    category: "filter", maker: "Optolong", name: "L-eNhance", type: "imaging",
    specs: [["용도", "컬러 카메라로 성운 촬영"], ["통과 빛", "H-alpha·H-beta·OIII, 최대 약 90%"], ["규격", "1.25인치·2인치"]],
    note: "도심에서도 성운 사진이 잘 나오게 해 주는 촬영용 필터예요. 태양 관측용이 아니니 절대 태양에 쓰지 마세요.",
    link: { url: "https://www.highpointscientific.com/optolong-l-enhance-light-pollution-filter-125-inch-lnh-125", kind: "retailer" }
  },
  {
    category: "filter", maker: "Baader", name: "AstroSolar ASTF 태양 필터", type: "solar",
    specs: [["방식", "망원경 앞쪽 전구경 필터"], ["필름", "AstroSolar Safety Film OD 5.0 (빛의 10만분의 1만 통과)"], ["크기", "유효 구경 80mm 등 여러 크기"]],
    note: "흑점을 자연스러운 흰색으로 보여 주는 태양 필터예요. 경통 바깥지름에 맞는 크기를 골라야 해요.",
    link: { url: "https://www.astroshop.eu/mounted-foil-filters/baader-astrosolar-telescope-solar-filter-astf-80mm/p,46632", kind: "retailer" }
  },
  {
    category: "filter", maker: "Celestron", name: "EclipSmart 범용 태양 필터", type: "solar",
    specs: [["방식", "망원경 앞쪽 전구경 필터"], ["인증", "ISO 12312-2"], ["차단", "빛의 99.999%, 해로운 자외선·적외선"], ["고정", "두꺼운 종이 틀 + 벨크로"]],
    note: "값이 싸고 여러 경통에 맞출 수 있어 학교에서 여러 대에 쓰기 좋아요. 쓰기 전마다 구멍·흠집이 없는지 확인하세요.",
    link: { url: "https://www.highpointscientific.com/celestron-eclipsmart-universal-solar-filter", kind: "retailer" }
  },

  // ---------------- 대각경 ----------------
  {
    category: "diagonal", maker: "Celestron", name: "유전체 대각경 2인치 (트위스트 락)", type: "mirror",
    specs: [["반사율", "99% 이상 (유전체 58층)"], ["규격", "2인치 (1.25인치 어댑터 포함)"], ["포함", "SCT 어댑터"], ["무게", "약 539g"]],
    note: "슈미트-카세그레인에 바로 연결되고 2인치 저배율 아이피스까지 쓸 수 있어요.",
    link: { url: "https://celestron.com/products/dielectric-star-diagonal-2-with-twist-lock", kind: "official" }
  },
  {
    category: "diagonal", maker: "Celestron", name: "유전체 대각경 1.25인치 (트위스트 락)", type: "mirror",
    specs: [["반사율", "99% 이상 (유전체 58층)"], ["규격", "1.25인치"], ["아이피스 고정", "트위스트 락"]],
    note: "입문 망원경에 딸려 온 대각경을 바꾸면 상이 더 밝고 선명해져요.",
    link: { url: "https://celestron.com/products/dielectric-star-diagonal-1-25-with-twist-lock", kind: "official" }
  },
  {
    category: "diagonal", maker: "Baader", name: "T-2 프리즘 대각경 32mm", type: "prism",
    specs: [["방식", "90° 직각 프리즘"], ["유효 구경", "32mm"], ["광로 길이", "47.5mm"], ["포함", "1.25인치 노즈피스·아이피스 홀더"]],
    note: "빛이 지나는 길이 짧아 초점이 안 맞는 경통에서도 쓰기 좋아요. T-2 나사로 다양한 어댑터와 연결돼요.",
    link: { url: "https://www.highpointscientific.com/baader-t2-star-diagonal-with-nosepiece-and-eyepiece-holder-prism1", kind: "retailer" }
  },

  // ---------------- 파인더 ----------------
  {
    category: "finder", maker: "Telrad", name: "Telrad 반사식 파인더", type: "reflex",
    specs: [["배율", "1배 (무배율)"], ["표시", "빨간 동심원 4° · 2° · 0.5°"], ["창 크기", "약 6.4 × 3.6cm"]],
    note: "동심원 크기로 하늘의 각도를 바로 잴 수 있어서 '목표는 2도 원 아래쪽'처럼 학생에게 설명하기 쉬워요.",
    link: { url: "https://www.bhphotovideo.com/c/product/1284801-REG/telrad_1001_reflex_sight_with_mounting.html", kind: "retailer" }
  },
  {
    category: "finder", maker: "Sky-Watcher", name: "9×50 직각 정립 파인더", type: "optical",
    specs: [["배율·구경", "9배 · 50mm"], ["상", "정립상(위아래·좌우 바른 상)"], ["겉보기 시야", "45°"], ["포함", "파인더 브래킷"]],
    note: "직각이라 목을 꺾지 않고 볼 수 있고, 상이 바르게 보여 성도와 비교하기 쉬워요.",
    link: { url: "https://www.firstlightoptics.com/all-accessories/skywatcher-9x50-right-angled-erecting-finderscope.html", kind: "retailer" }
  },
  {
    category: "finder", maker: "Celestron", name: "9×50 직각 정립 파인더 (RACI)", type: "optical",
    specs: [["배율·구경", "9배 · 50mm"], ["상", "정립상"], ["한계 등급", "11등급"]],
    note: "슈미트-카세그레인 기본 파인더를 바꾸는 업그레이드용으로 많이 쓰여요.",
    link: { url: "https://www.celestron.com/products/right-angle-correct-image-finderscope", kind: "official" }
  }
];
