/* Winterberry Post — 소재 목록
   cat: flower 꽃 · green 잎·가지 · berry 열매·건조 · deco 장식
   fits: 이 소재를 쓸 수 있는 작품 목록. 없으면 모든 작품에 쓴다.
   assets/m/ 소재는 파일이 들어오면 자동으로 나타난다(없으면 목록에서 숨김) */
(() => {
  const WP = (window.WP = window.WP || {});
  const V = "?v=18";
  const m = (id, file, ko, cat, extra) => ({ id, src: "assets/m/" + file + ".webp" + V, ko, cat, ...extra });
  const MATERIALS = [
    { id: "an", src: "assets/anthurium.webp" + V, ko: "안스리움", cat: "flower" },
    m("ps", "poinsettia", "포인세티아", "flower"),
    m("cm", "camellia", "버건디 동백", "flower"),
    m("ro", "rose", "버건디 장미", "flower"),
    m("ra", "ranunculus", "흰 라넌큘러스", "flower"),
    m("am", "amaryllis", "아마릴리스", "flower"),
    m("he", "hellebore", "크리스마스 로즈", "flower"),
    m("bb", "babys-breath", "안개꽃", "flower"),
    m("ge", "gerbera", "거베라", "flower"),
    m("cn", "carnation", "카네이션", "flower"),
    m("pa", "paperwhite", "수선화", "flower"),
    m("hy", "hyacinth", "히아신스", "flower"),
    m("sc", "scabiosa", "스카비오사", "flower"),
    m("xc", "xmas-cactus", "크리스마스 선인장", "flower"),
    m("ae", "anemone", "아네모네", "flower"),
    m("tu", "tulip", "버건디 튤립", "flower"),
    { id: "hi", src: "assets/cypress.webp" + V, ko: "편백", cat: "green" },
    { id: "fe", src: "assets/fern.webp" + V, ko: "아스파라거스 펀", cat: "green" },
    { id: "eu", src: "assets/eucalyptus.webp" + V, ko: "유칼립투스", cat: "green" },
    m("ho", "holly", "호랑가시나무", "green"),
    m("mi", "mistletoe", "겨우살이", "green"),
    m("pi", "pine", "소나무 가지", "green"),
    m("bi", "blue-ice", "블루 아이스", "green"),
    m("dm", "dusty-miller", "은사철", "green"),
    m("bt", "bunny-tail", "토끼꼬리풀", "green"),
    m("ju", "juniper", "향나무", "green"),
    m("lf", "leatherleaf", "레더리프", "green"),
    m("pw", "pussy-willow", "버들강아지", "green"),
    m("br", "birch", "자작나무", "green"),
    m("ru", "ruscus", "루스커스", "green"),
    m("ol", "olive", "올리브", "green"),
    m("ce", "cedar", "삼나무", "green"),
    m("iv", "ivy", "아이비", "green"),
    { id: "wb", src: "assets/winterberry.webp" + V, ko: "낙상홍", cat: "berry" },
    m("na", "nandina", "남천 열매", "berry"),
    m("rh", "rose-hip", "찔레 열매", "berry"),
    m("co", "cotton", "목화", "berry"),
    { id: "pc", src: "assets/pinecone.webp" + V, ko: "솔방울", cat: "berry" },
    m("lo", "lotus-pod", "연밥", "berry"),
    m("or", "orange", "말린 오렌지", "berry"),
    m("ci", "cinnamon", "시나몬 스틱", "berry"),
    m("sa", "star-anise", "팔각", "berry"),
    m("wh", "wheat", "밀 이삭", "berry"),
    m("ac", "acorns", "도토리", "berry"),
    m("ca", "crabapple", "꽃사과", "berry"),
    m("pg", "pomegranate", "석류", "berry"),
    m("py", "pyracantha", "피라칸타", "berry"),
    m("st", "stocking", "양말", "deco"),
    m("gb", "gift-box", "선물 상자", "deco"),
    m("gi", "gingerbread", "진저브레드", "deco"),
    m("cc", "candy-cane", "캔디케인", "deco"),
    m("cd", "candle", "초", "deco"),
    m("sn", "snowflake", "눈송이", "deco"),
    m("gs", "gold-star", "금별", "deco"),
    m("om", "ornaments", "오너먼트", "deco"),
    /* 리본 매듭: 꽃처럼 개수를 늘리고 하나씩 옮긴다(묶음 리본과는 따로) */
    m("rv", "velvet-bow", "벨벳 리본", "deco", { k: 0.5 }),
    m("rk", "tartan-bow", "체크 리본", "deco", { k: 0.5 }),
    /* 늘어지는 벨벳 롱 리본: 어느 작품에서든 꽃처럼 골라 놓는다 */
    m("lw", "streamer-burgundy", "버건디 롱 리본", "deco", { k: 0.3, hang: true }),
    m("lr", "streamer-red", "레드 롱 리본", "deco", { k: 0.3, hang: true }),
    m("lk", "streamer-black", "블랙 롱 리본", "deco", { k: 0.3, hang: true }),
    m("li", "streamer-white", "화이트 롱 리본", "deco", { k: 0.3, hang: true }),
    m("ls", "streamer-silver", "실버 롱 리본", "deco", { k: 0.3, hang: true }),
    m("gp", "gold-pinecones", "금은 솔방울", "deco"),
    /* 센터피스 1차 추가 */
    m("sx", "smilax", "스마일락스", "green"),
    m("ne", "willow-eucalyptus", "니콜리 유칼립투스", "green"),
    m("sl", "salal", "레몬잎", "green"),
    m("nf", "noble-fir", "노블 전나무", "green"),
    m("bj", "blackjack-eucalyptus", "블랙잭 유칼립투스", "green"),
    m("hd", "hydrangea", "수국", "flower"),
    m("cy", "cymbidium", "심비디움", "flower"),
    m("da", "dahlia", "버건디 다알리아", "flower"),
    m("kp", "king-protea", "킹 프로테아", "flower"),
    m("pe", "peach-rose", "피치 장미", "flower"),
    m("at", "amaranthus", "아마란서스", "flower"),
    m("wx", "waxflower", "왁스플라워", "flower"),
    m("sr", "spray-rose", "스프레이 장미", "flower"),
    m("gm", "gomphrena", "천일홍", "flower"),
    m("rf", "rice-flower", "라이스플라워", "flower"),
    m("mg", "greenbrier", "망개 덩굴", "berry"),
    m("sb", "brunia", "실버 브루니아", "berry"),
  ];
  const CATS = { flower: "꽃", green: "잎·가지", berry: "열매·건조", deco: "장식" };

  /* 꽃꽂이 역할: 실제로 꽂는 순서대로. 만들기 화면은 이 순서로 한 단계씩 고른다(단계별 개수 제한 없음, 작품 전체 한도만 있다) */
  const ROLES = [
    { id: "green", ko: "그린",    en: "GREENERY",  hint: "잎과 가지로 전체 모양부터." },
    { id: "focal", ko: "메인 꽃", en: "FOCAL",     hint: "가장 큰 꽃, 가운데 높이." },
    { id: "second", ko: "서브 꽃", en: "SECONDARY", hint: "메인 곁을 받치는 중간 꽃." },
    { id: "filler", ko: "필러",    en: "FILLER",    hint: "작은 꽃으로 빈틈 채우기." },
    { id: "accent", ko: "포인트",  en: "ACCENT",    hint: "열매·건조 소재·장식으로 포인트." },
  ];
  const ROLE_OF = {
    green: "hi fe eu ho mi pi bi dm ju lf pw br ru ol ce iv sx ne sl nf bj",
    focal: "an ps ro am cm he ge hd cy da kp pe",
    second: "ra cn ae tu hy pa sc xc at",
    filler: "bb bt co wh wx sr gm rf",
    accent: "wb na rh pc lo or ci sa ac ca pg py st gb gi cc cd sn gs om gp mg sb",
  };
  Object.entries(ROLE_OF).forEach(([role, ids]) => ids.split(" ").forEach((id) => {
    const x = MATERIALS.find((m) => m.id === id); if (x) x.role = role;
  }));
  MATERIALS.forEach((x) => { if (!x.role) x.role = x.cat === "green" ? "green" : x.cat === "flower" ? "second" : "accent"; });

  const material = (id) => MATERIALS.find((x) => x.id === id);
  /* 작품에 쓸 수 있는 소재만 */
  const materialsFor = (kind) => MATERIALS.filter((x) => !x.fits || x.fits.includes(kind));

  /* 단계 안 소재 순서: 비슷한 결·색끼리 모아 둔다. 표에 없는 새 소재는 맨 뒤에 */
  const SHOW_ORDER = {
    // 침엽(전나무·편백·삼나무) → 은빛 잎(유칼립투스·은사철·올리브) → 잎·덩굴 → 크리스마스 잎 → 가지
    green: ["nf", "hi", "ce", "ju", "pi", "bi", "eu", "ne", "bj", "dm", "ol", "sl", "lf", "fe", "ru", "sx", "iv", "ho", "mi", "pw", "br"],
    // 버건디·빨강 → 분홍·피치 → 흰색·초록
    focal: ["ro", "da", "cm", "am", "ps", "an", "pe", "ge", "kp", "he", "hd", "cy"],
    second: ["tu", "cn", "ae", "at", "sc", "ra", "hy", "pa", "xc"],
    // 흰 잔꽃 → 분홍·빨강 → 밀
    filler: ["bb", "rf", "wx", "bt", "co", "sr", "gm", "wh"],
    // 리본 매듭(찾기 쉽게 맨 앞) → 열매 → 과일 → 솔방울·말린 소재 → 장식
    accent: ["rv", "rk", "lw", "lr", "lk", "li", "ls", "wb", "na", "rh", "py", "mg", "ca", "pg", "or", "pc", "gp", "sb", "lo", "ac", "ci", "sa", "om", "gs", "sn", "cd", "cc", "gi", "gb", "st"],
  };

  Object.assign(WP, { V, MATERIALS, CATS, ROLES, SHOW_ORDER, material, materialsFor });
})();
