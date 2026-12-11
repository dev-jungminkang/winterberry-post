/* Winterberry Post — 소재 목록
   cat: flower 꽃 · green 잎·가지 · berry 열매·건조 · deco 장식
   fits: 이 소재를 쓸 수 있는 작품 목록. 없으면 모든 작품에 쓴다.
   assets/m/ 소재는 파일이 들어오면 자동으로 나타난다(없으면 목록에서 숨김) */
(() => {
  const WP = (window.WP = window.WP || {});
  const V = "?v=17";
  const m = (id, file, ko, cat, extra) => ({ id, src: "assets/m/" + file + ".webp" + V, ko, cat, ...extra });
  const MATERIALS = [
    { id: "an", src: "assets/anthurium.webp" + V, ko: "안스리움", cat: "flower" },
    m("ps", "poinsettia", "포인세티아", "flower"),
    m("cm", "camellia", "빨간 동백", "flower"),
    m("ro", "rose", "빨간 장미", "flower"),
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
    m("tu", "tulip", "빨간 튤립", "flower"),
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
    m("gp", "gold-pinecones", "금은 솔방울", "deco"),
  ];
  const CATS = { flower: "꽃", green: "잎·가지", berry: "열매·건조", deco: "장식" };

  const material = (id) => MATERIALS.find((x) => x.id === id);
  /* 작품에 쓸 수 있는 소재만 */
  const materialsFor = (kind) => MATERIALS.filter((x) => !x.fits || x.fits.includes(kind));

  Object.assign(WP, { V, MATERIALS, CATS, material, materialsFor });
})();
