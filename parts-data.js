// 망원경 부품 데이터 (2026년 11월 조사)
// 새 부품 종류(아이피스, 필터 등)를 추가할 때는 PART_CATEGORIES에 항목을 넣고
// PARTS에 같은 category 값으로 제품을 추가하면 페이지에 자동으로 탭이 생겨요.
// link.kind: "official" = 제조사(공식 판매처) 페이지, "retailer" = 해외 판매처 페이지

window.PART_CATEGORIES = [
  {
    key: "ota",
    label: "경통",
    en: "OTA",
    desc: "빛을 모으는 망원경 본체예요. 렌즈나 거울의 지름(구경)과 초점거리가 무엇을 잘 볼 수 있는지 정해요."
  },
  {
    key: "mount",
    label: "가대",
    en: "Mount",
    desc: "경통을 올려 하늘의 원하는 곳으로 돌려 주는 장치예요. 버틸 수 있는 무게(탑재 하중)와 움직이는 방식이 핵심이에요."
  },
  {
    key: "tripod",
    label: "삼각대",
    en: "Tripod",
    desc: "가대와 경통을 받쳐 흔들림을 막아요. 가대에 맞는 연결 방식인지, 높이와 무게가 학교에서 쓰기 알맞은지 확인하세요."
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
  }
];
