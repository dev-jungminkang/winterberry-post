/* Winterberry Post — 인터랙션 */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 아직 없는 이미지는 숨겨서 레이아웃이 깨지지 않게
  $$("img").forEach((img) => {
    const hide = () => img.classList.add("missing");
    if (img.complete && img.naturalWidth === 0) hide();
    img.addEventListener("error", hide);
  });

  /* ───── 소재 목록 (흐르는 띠, 터지는 띠, 도감에서 공통 사용) ───── */
  const HERBS = [
    { id: "wb", src: "assets/winterberry.webp?v=15", en: "Winterberry", ko: "낙상홍",
      desc: "잎 없이 빨간 열매만 달린 겨울 가지입니다. 물에서 2~3주, 말라도 예쁩니다." },
    { id: "an", src: "assets/anthurium.webp?v=23", en: "Anthurium", ko: "안스리움",
      desc: "와인빛 하트는 꽃잎이 아닌 포엽입니다. 생화 중에서도 오래갑니다." },
    { id: "hi", src: "assets/cypress.webp?v=15", en: "Hinoki", ko: "편백",
      desc: "비늘잎이 부채처럼 겹칩니다. 은은한 나무 향이 납니다." },
    { id: "fe", src: "assets/fern.webp?v=15", en: "Asparagus Fern", ko: "아스파라거스 펀",
      desc: "가는 잎이 층층이 퍼집니다. 가장 먼저 마르니 마지막에 꽂습니다." },
    { id: "eu", src: "assets/eucalyptus.webp?v=15", en: "Eucalyptus Pods", ko: "유칼립투스 열매",
      desc: "은빛 회녹색이 빨강과 초록을 잇습니다. 말라도 모양이 그대로입니다." },
    { id: "pc", src: "assets/pinecone.webp?v=15", en: "Pinecone", ko: "솔방울",
      desc: "리스와 스웨그에 질감을 더합니다. 와이어로 감아 고정합니다." },
    { id: "ps", src: "assets/m/poinsettia.webp?v=23", en: "Poinsettia", ko: "포인세티아",
      desc: "와인빛 별은 꽃잎이 아닌 잎입니다. 진짜 꽃은 가운데 노란 알갱이입니다." },
    { id: "ro", src: "assets/m/rose.webp?v=23", en: "Burgundy Rose", ko: "버건디 장미",
      desc: "가장 익숙한 마음의 꽃입니다. 겨울 다발엔 한두 송이면 충분합니다." },
    { id: "cm", src: "assets/m/camellia.webp?v=23", en: "Camellia", ko: "버건디 동백",
      desc: "눈 속에 피는 겨울 꽃입니다. 꽃송이째 떨어집니다." },
    { id: "ra", src: "assets/m/ranunculus.webp?v=15", en: "Ranunculus", ko: "흰 라넌큘러스",
      desc: "얇은 꽃잎이 수십 겹 겹칩니다. 붉은 꽃 옆에서 다발을 밝힙니다." },
    { id: "am", src: "assets/m/amaryllis.webp?v=23", en: "Amaryllis", ko: "아마릴리스",
      desc: "굵은 줄기 끝에 큰 꽃이 두세 송이 핍니다. 한 줄기로 주인공이 됩니다." },
    { id: "he", src: "assets/m/hellebore.webp?v=15", en: "Christmas Rose", ko: "크리스마스 로즈",
      desc: "한겨울에 고개 숙여 피는 헬레보어입니다. 크림색 꽃잎 끝이 분홍빛입니다." },
    { id: "bb", src: "assets/m/babys-breath.webp?v=15", en: "Baby's Breath", ko: "안개꽃",
      desc: "작은 흰 꽃이 구름처럼 모입니다. 빈 곳을 부드럽게 채웁니다." },
    { id: "ho", src: "assets/m/holly.webp?v=15", en: "Holly", ko: "호랑가시나무",
      desc: "윤기 나는 뾰족한 잎과 빨간 열매. 가장 크리스마스다운 초록입니다." },
    { id: "mi", src: "assets/m/mistletoe.webp?v=15", en: "Mistletoe", ko: "겨우살이",
      desc: "다른 나무에 기대 자라는 겨울 가지입니다. 그 아래서 입맞춤하는 풍습이 있습니다." },
    { id: "pi", src: "assets/m/pine.webp?v=15", en: "Pine", ko: "소나무 가지",
      desc: "짧은 바늘잎이 소복합니다. 오래 두어도 향과 색이 남습니다." },
    { id: "bi", src: "assets/m/blue-ice.webp?v=15", en: "Blue Ice", ko: "블루 아이스",
      desc: "서리 내린 듯한 은청색 측백 가지입니다." },
    { id: "dm", src: "assets/m/dusty-miller.webp?v=15", en: "Dusty Miller", ko: "은사철",
      desc: "솜털 덮인 은빛 잎입니다. 강한 빨강을 차분하게 눌러 줍니다." },
    { id: "na", src: "assets/m/nandina.webp?v=15", en: "Nandina", ko: "남천 열매",
      desc: "작은 빨간 열매가 송이로 늘어집니다. 잎도 겨울엔 붉어집니다." },
    { id: "rh", src: "assets/m/rose-hip.webp?v=15", en: "Rose Hip", ko: "찔레 열매",
      desc: "장미가 지고 남은 주황 열매입니다. 말려도 색이 오래갑니다." },
    { id: "co", src: "assets/m/cotton.webp?v=15", en: "Cotton", ko: "목화",
      desc: "갈색 껍질 위로 하얀 솜이 터집니다. 눈 쌓인 가지 같습니다." },
    { id: "lo", src: "assets/m/lotus-pod.webp?v=15", en: "Lotus Pod", ko: "연밥",
      desc: "연꽃이 지고 남은 씨방입니다. 건조 다발의 포인트가 됩니다." },
    { id: "or", src: "assets/m/orange.webp?v=15", en: "Dried Orange", ko: "말린 오렌지",
      desc: "얇게 썰어 말린 오렌지입니다. 빛이 비치는 호박색에 귤 향이 남습니다." },
    { id: "ci", src: "assets/m/cinnamon.webp?v=15", en: "Cinnamon", ko: "시나몬 스틱",
      desc: "세 개를 끈으로 묶어 꽂습니다. 따뜻한 향이 납니다." },
    { id: "sa", src: "assets/m/star-anise.webp?v=15", en: "Star Anise", ko: "팔각",
      desc: "여덟 갈래 별 모양 향신료입니다. 작은 별 장식처럼 씁니다." },
    { id: "ge", src: "assets/m/gerbera.webp?v=23", en: "Gerbera", ko: "거베라",
      desc: "활짝 핀 동그란 꽃입니다. 보는 사람까지 밝아집니다." },
    { id: "cn", src: "assets/m/carnation.webp?v=16", en: "Carnation", ko: "카네이션",
      desc: "주름진 꽃잎이 풍성합니다. 버건디는 깊은 고마움을 뜻합니다." },
    { id: "pa", src: "assets/m/paperwhite.webp?v=16", en: "Paperwhite", ko: "수선화",
      desc: "한겨울 실내에 피는 작은 흰 수선화입니다. 향이 좋습니다." },
    { id: "hy", src: "assets/m/hyacinth.webp?v=16", en: "Hyacinth", ko: "히아신스",
      desc: "별 모양 꽃이 줄기를 따라 빽빽합니다. 향이 방을 채웁니다." },
    { id: "sc", src: "assets/m/scabiosa.webp?v=16", en: "Scabiosa", ko: "스카비오사",
      desc: "바늘꽂이 같은 동그란 꽃입니다. 가는 줄기가 움직임을 더합니다." },
    { id: "xc", src: "assets/m/xmas-cactus.webp?v=23", en: "Christmas Cactus", ko: "크리스마스 선인장",
      desc: "마디 끝에 와인빛 꽃이 매달립니다. 크리스마스 무렵에 핍니다." },
    { id: "ae", src: "assets/m/anemone.webp?v=16", en: "Anemone", ko: "아네모네",
      desc: "흰 꽃잎에 까만 눈동자가 있습니다. 또렷한 대비로 중심이 됩니다." },
    { id: "tu", src: "assets/m/tulip.webp?v=23", en: "Tulip", ko: "버건디 튤립",
      desc: "꽂은 뒤에도 자라며 고개를 돌립니다." },
    { id: "bt", src: "assets/m/bunny-tail.webp?v=16", en: "Bunny Tail", ko: "토끼꼬리풀",
      desc: "토끼 꼬리 같은 보송한 이삭입니다. 말려도 모양이 그대로입니다." },
    { id: "ju", src: "assets/m/juniper.webp?v=16", en: "Juniper", ko: "향나무",
      desc: "푸른 비늘잎에 파란 열매가 맺힙니다. 상쾌한 숲 향이 납니다." },
    { id: "lf", src: "assets/m/leatherleaf.webp?v=16", en: "Leatherleaf", ko: "레더리프",
      desc: "꽃집에서 가장 흔한 고사리 잎입니다. 오래가고 어디에나 어울립니다." },
    { id: "pw", src: "assets/m/pussy-willow.webp?v=16", en: "Pussy Willow", ko: "버들강아지",
      desc: "가지에 은빛 솜털 눈이 맺힙니다. 봄을 가장 먼저 알립니다." },
    { id: "br", src: "assets/m/birch.webp?v=16", en: "Birch", ko: "자작나무",
      desc: "흰 껍질에 검은 줄무늬가 있는 가지입니다. 눈 덮인 숲을 닮았습니다." },
    { id: "ru", src: "assets/m/ruscus.webp?v=16", en: "Italian Ruscus", ko: "루스커스",
      desc: "작고 윤기 나는 잎이 줄지어 납니다. 물 없이도 오래 버팁니다." },
    { id: "ol", src: "assets/m/olive.webp?v=16", en: "Olive", ko: "올리브",
      desc: "가늘고 은빛 도는 잎입니다. 평화를 뜻합니다." },
    { id: "ce", src: "assets/m/cedar.webp?v=16", en: "Cedar", ko: "삼나무",
      desc: "부드럽게 늘어지는 잎입니다. 숲 향이 진합니다." },
    { id: "iv", src: "assets/m/ivy.webp?v=16", en: "Ivy", ko: "아이비",
      desc: "길게 늘어지는 덩굴잎입니다. 다발 가장자리에 흐르듯 걸칩니다." },
    { id: "wh", src: "assets/m/wheat.webp?v=16", en: "Wheat", ko: "밀 이삭",
      desc: "풍요를 뜻하는 금빛 이삭입니다." },
    { id: "ac", src: "assets/m/acorns.webp?v=16", en: "Acorns", ko: "도토리",
      desc: "참나무 가지의 도토리 한 쌍입니다. 숲에서 주운 듯합니다." },
    { id: "ca", src: "assets/m/crabapple.webp?v=16", en: "Crabapple", ko: "꽃사과",
      desc: "작고 동그란 빨간 사과입니다. 겨울 내내 가지에 매달립니다." },
    { id: "pg", src: "assets/m/pomegranate.webp?v=16", en: "Pomegranate", ko: "석류",
      desc: "붉은 알이 가득한 열매입니다. 풍성함과 행운을 뜻합니다." },
    { id: "py", src: "assets/m/pyracantha.webp?v=16", en: "Pyracantha", ko: "피라칸타",
      desc: "작은 주황 열매가 가지를 덮습니다. 겨울 정원의 색입니다." },
    { id: "st", src: "assets/m/stocking.webp?v=16", en: "Stocking", ko: "양말",
      desc: "산타가 선물을 넣는 빨간 양말입니다." },
    { id: "gb", src: "assets/m/gift-box.webp?v=16", en: "Gift Box", ko: "선물 상자",
      desc: "초록 포장지에 빨간 리본. 꽃 옆의 작은 선물입니다." },
    { id: "gi", src: "assets/m/gingerbread.webp?v=16", en: "Gingerbread", ko: "진저브레드",
      desc: "생강과 계피로 구운 사람 모양 쿠키입니다." },
    { id: "cc", src: "assets/m/candy-cane.webp?v=16", en: "Candy Cane", ko: "캔디케인",
      desc: "지팡이 모양 박하 사탕입니다. 걸면 바로 크리스마스입니다." },
    { id: "cd", src: "assets/m/candle.webp?v=16", en: "Candle", ko: "초",
      desc: "겨울 저녁을 밝히는 작은 불빛입니다. 꽃 근처에선 불을 조심합니다." },
    { id: "sn", src: "assets/m/snowflake.webp?v=16", en: "Snowflake", ko: "눈송이",
      desc: "같은 모양이 하나도 없는 여섯 갈래 눈 결정입니다." },
    { id: "gs", src: "assets/m/gold-star.webp?v=16", en: "Gold Star", ko: "금별",
      desc: "트리 꼭대기에 올리는 별입니다. 동방박사를 이끈 별을 뜻합니다." },
    { id: "rv", src: "assets/m/velvet-bow.webp?v=18", en: "Velvet Bow", ko: "벨벳 리본",
      desc: "와인빛 벨벳 매듭입니다. 여러 개를 달아 가지 끝마다 묶어도 좋습니다." },
    { id: "lw", src: "assets/m/streamer-burgundy.webp?v=18", en: "Long Burgundy Ribbon", ko: "버건디 롱 리본",
      desc: "버건디 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다." },
    { id: "lr", src: "assets/m/streamer-red.webp?v=18", en: "Long Red Ribbon", ko: "레드 롱 리본",
      desc: "빨간 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다." },
    { id: "lk", src: "assets/m/streamer-black.webp?v=18", en: "Long Black Ribbon", ko: "블랙 롱 리본",
      desc: "검정 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다." },
    { id: "li", src: "assets/m/streamer-white.webp?v=18", en: "Long White Ribbon", ko: "화이트 롱 리본",
      desc: "하얀 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다." },
    { id: "ls", src: "assets/m/streamer-silver.webp?v=18", en: "Long Silver Ribbon", ko: "실버 롱 리본",
      desc: "은빛 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다." },
    { id: "rk", src: "assets/m/tartan-bow.webp?v=18", en: "Tartan Bow", ko: "체크 리본",
      desc: "빨강과 초록 체크 매듭입니다. 가장 크리스마스다운 무늬입니다." },
    { id: "om", src: "assets/m/ornaments.webp?v=16", en: "Ornaments", ko: "오너먼트",
      desc: "빨강, 금색, 초록 유리 방울입니다. 빛을 받아 반짝입니다." },
    { id: "gp", src: "assets/m/gold-pinecones.webp?v=16", en: "Gilded Pinecones", ko: "금은 솔방울",
      desc: "금색과 은색을 입힌 솔방울입니다. 반짝임을 더합니다." },
    { id: "sx", src: "assets/m/smilax.webp?v=22", en: "Smilax", ko: "스마일락스",
      desc: "가는 덩굴에 작은 하트 잎이 줄지어 납니다. 식탁 위로 길게 흘립니다." },
    { id: "ne", src: "assets/m/willow-eucalyptus.webp?v=22", en: "Nicoli Eucalyptus", ko: "니콜리 유칼립투스",
      desc: "버들처럼 가늘고 긴 은빛 잎입니다. 가장 부드러운 그린입니다." },
    { id: "sl", src: "assets/m/salal.webp?v=22", en: "Salal (Lemon Leaf)", ko: "레몬잎",
      desc: "둥글고 넓은 잎이 겹겹이 납니다. 그릇을 넓게 덮는 기본 그린입니다." },
    { id: "nf", src: "assets/m/noble-fir.webp?v=22", en: "Noble Fir", ko: "노블 전나무",
      desc: "부드럽고 빽빽한 청록 전나무입니다. 센터피스의 대표 바탕입니다." },
    { id: "bj", src: "assets/m/blackjack-eucalyptus.webp?v=22", en: "Blackjack Eucalyptus", ko: "블랙잭 유칼립투스",
      desc: "작고 동그란 잎이 줄기를 따라 빽빽합니다. 빈틈을 은은하게 채웁니다." },
    { id: "hd", src: "assets/m/hydrangea.webp?v=22", en: "Hydrangea", ko: "수국",
      desc: "한 송이로 그릇을 채우는 큰 꽃입니다. 겨울엔 앤틱 그린빛입니다." },
    { id: "cy", src: "assets/m/cymbidium.webp?v=22", en: "Cymbidium", ko: "심비디움",
      desc: "겨울 선물로 사랑받는 난초입니다. 오래갑니다." },
    { id: "da", src: "assets/m/dahlia.webp?v=22", en: "Burgundy Dahlia", ko: "버건디 다알리아",
      desc: "와인빛 꽃잎이 겹겹이 말려 있습니다. 깊고 진한 메인 꽃입니다." },
    { id: "kp", src: "assets/m/king-protea.webp?v=22", en: "King Protea", ko: "킹 프로테아",
      desc: "왕관처럼 큰 꽃입니다. 하나로 시선이 모입니다." },
    { id: "pe", src: "assets/m/peach-rose.webp?v=22", en: "Peach Rose", ko: "피치 장미",
      desc: "살구빛 장미입니다. 빨강 사이에 온기를 더합니다." },
    { id: "at", src: "assets/m/amaranthus.webp?v=22", en: "Amaranthus", ko: "아마란서스",
      desc: "진홍 꽃이 꼬리처럼 늘어집니다. 가장자리에 드라마를 더합니다." },
    { id: "wx", src: "assets/m/waxflower.webp?v=22", en: "Waxflower", ko: "왁스플라워",
      desc: "작은 별 모양 꽃이 빽빽합니다. 빈틈을 사랑스럽게 채웁니다." },
    { id: "sr", src: "assets/m/spray-rose.webp?v=22", en: "Spray Rose", ko: "스프레이 장미",
      desc: "한 줄기에 작은 장미가 여러 송이 달립니다. 메인 꽃 사이를 잇습니다." },
    { id: "gm", src: "assets/m/gomphrena.webp?v=22", en: "Gomphrena", ko: "천일홍",
      desc: "동그란 진홍 꽃입니다. 말려도 색이 그대로입니다." },
    { id: "rf", src: "assets/m/rice-flower.webp?v=22", en: "Rice Flower", ko: "라이스플라워",
      desc: "쌀알 같은 작은 꽃이 뭉쳐 핍니다. 가장 섬세한 채움 꽃입니다." },
    { id: "mg", src: "assets/m/greenbrier.webp?v=22", en: "Greenbrier", ko: "망개 덩굴",
      desc: "빨간 열매가 송이송이 달린 청미래덩굴입니다. 한국 겨울 장식의 단골입니다." },
    { id: "sb", src: "assets/m/brunia.webp?v=22", en: "Silver Brunia", ko: "실버 브루니아",
      desc: "가지 끝마다 은색 구슬이 달립니다. 그린 사이에서 반짝입니다." },
  ];

  /* ───── 메뉴 ───── */
  const menuBtn = $("#menuBtn"), menu = $("#menu");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
  };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

  /* ───── 등장 효과 ───── */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in"));
  }, { threshold: 0.2 });
  $$(".reveal").forEach((el) => io.observe(el));
  // 첫 화면은 스크롤 없이 바로 보이게
  setTimeout(() => $$(".hero .reveal").forEach((el) => el.classList.add("is-in")), 200);

  /* ───── 반짝이 ───── */
  const sparkles = $("#sparkles");
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("i");
    s.className = "spark";
    s.style.left = Math.random() * 100 + "vw";
    s.style.top = Math.random() * 100 + "vh";
    const size = 5 + Math.random() * 9;
    s.style.width = s.style.height = size + "px";
    s.style.setProperty("--d", 3 + Math.random() * 4 + "s");
    s.style.setProperty("--delay", -Math.random() * 6 + "s");
    sparkles.appendChild(s);
  }

  /* ───── 흐르는 띠 ───── */
  const track = $("#marquee");
  const names = ["WINTERBERRY", "ANTHURIUM", "HINOKI", "ASPARAGUS FERN", "EUCALYPTUS", "PINECONE"];
  const itemHTML = names.map((n, i) => {
    const h = HERBS[i % HERBS.length];
    return `<span class="marquee__item"><img src="${h.src}" alt="" onerror="this.style.display='none'">${n}</span>`;
  }).join("");
  if (track) track.innerHTML = itemHTML + itemHTML;

  /* ───── 마우스 ───── */
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0 };
  addEventListener("mousemove", (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / innerWidth - 0.5;
    mouse.ny = e.clientY / innerHeight - 0.5;
  });

  /* ───── 엽서 더미: 마우스 올리면 펼치고, 누르면 다음 카드 ───── */
  const stack = $("#stack");
  let order = $$(".card", stack); // 마지막이 맨 앞
  let fanned = false;
  const layoutCards = () => {
    const n = order.length;
    order.forEach((card, i) => {
      const fromTop = Math.min(n - 1 - i, 5); // 뒤쪽 카드는 5장 위치에 겹쳐 둔다
      const base = [-4, -13, -7, -18][fromTop % 4];
      const spread = fanned ? fromTop * 7 : 0;
      const rot = fromTop === 0 ? -4 : base - spread;
      const tx = fromTop === 0 ? 0 : -fromTop * (fanned ? 38 : 16);
      const ty = fromTop === 0 ? 0 : fromTop * (fanned ? 22 : 10);
      card.style.zIndex = i + 1;
      card.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg)`;
      card.style.visibility = n - 1 - i > 6 ? "hidden" : ""; // 7장 넘게 뒤에 깔린 카드는 보이지 않으니 그리지 않는다
    });
  };
  stack.addEventListener("mouseenter", () => { fanned = true; layoutCards(); });
  stack.addEventListener("mouseleave", () => { fanned = false; layoutCards(); });
  /* 오른쪽 절반을 누르면 맨 앞 카드가 오른쪽으로 빠져 뒤로 가고(다음),
     왼쪽 절반을 누르면 맨 뒤 카드가 왼쪽에서 들어와 맨 앞으로 온다(이전) */
  let busy = false;
  const sideOf = (e) => { const r = stack.getBoundingClientRect(); return e.clientX < r.left + r.width / 2 ? -1 : 1; };
  const flipCards = (dir) => {
    if (busy) return;
    busy = true;
    const out = stack.offsetWidth * 0.75;
    if (dir > 0) {
      const front = order[order.length - 1];
      front.style.transform = `translate(${out}px, -24px) rotate(14deg)`;
      setTimeout(() => { order = [front, ...order.slice(0, -1)]; layoutCards(); busy = false; }, 260);
    } else {
      const back = order[0];
      back.style.visibility = "";
      back.style.transition = "none";
      back.style.zIndex = order.length + 1;
      back.style.transform = `translate(${-out}px, -24px) rotate(-14deg)`;
      void back.offsetWidth;
      back.style.transition = "";
      order = [...order.slice(1), back];
      layoutCards();
      setTimeout(() => { busy = false; }, 320);
    }
  };
  stack.addEventListener("mousemove", (e) => { stack.dataset.side = sideOf(e) < 0 ? "left" : "right"; });
  stack.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    flipCards(sideOf(e));
  });
  layoutCards();

  /* ───── 소재 도감 캐러셀: 그린 → 메인 꽃 → 서브 꽃 → 필러 → 포인트를 한 줄로 이어서 모두 넘긴다.
     탭은 그 묶음의 첫 소재로 건너뛰는 바로가기이고, 지금 보는 소재의 묶음에 불이 들어온다 ───── */
  const carousel = $("#carousel"), dots = $("#dots"), herbTabs = $("#herbTabs");
  const roleOf = (id) => (window.WP && WP.material && WP.material(id) ? WP.material(id).role : "accent");
  const rankOf = (h) => { const k = ((window.WP && WP.SHOW_ORDER) || {})[roleOf(h.id)]?.indexOf(h.id) ?? -1; return k < 0 ? 999 : k; };
  const GROUPS = ((window.WP && WP.ROLES) || [{ id: "all", ko: "전체" }]).map((r) => ({
    id: r.id, ko: r.ko,
    items: r.id === "all" ? HERBS : HERBS.filter((h) => roleOf(h.id) === r.id).sort((a, b) => rankOf(a) - rankOf(b)),
  })).filter((g) => g.items.length);
  const list = GROUPS.flatMap((g) => g.items); // ROLES 순서: 그린이 맨 앞
  const startOf = (g) => list.indexOf(g.items[0]);
  let herbEls = [], current = 0;
  const build = () => {
    carousel.innerHTML = "";
    herbEls = list.map((h, i) => {
      const d = document.createElement("div");
      d.className = "herb";
      d.innerHTML = `<img src="${h.src}" alt="${h.ko}" loading="lazy" decoding="async" onerror="this.style.visibility='hidden'">`;
      d.addEventListener("click", () => go(i));
      carousel.appendChild(d);
      return d;
    });
  };
  const go = (i) => {
    const n = list.length;
    current = (i + n) % n;
    const narrow = innerWidth < 760;
    const gap = narrow ? 110 : innerWidth * 0.17;
    herbEls.forEach((el, j) => {
      let off = j - current;
      if (off > n / 2) off -= n;
      if (off < -n / 2) off += n;
      const abs = Math.abs(off);
      const scale = off === 0 ? 1.35 : 0.8 - abs * 0.08;
      const y = abs * 26;
      el.style.transform = `translateX(${off * gap}px) translateY(${y}px) scale(${scale}) rotate(${off * 6}deg)`;
      el.style.opacity = abs > 2 ? 0 : 1 - abs * 0.28;
      el.style.zIndex = 10 - abs;
      // 화면 밖 소재는 아예 그리지 않는다(그림자 필터가 걸린 이미지 73장을 매번 그리면 휴대폰이 끊긴다)
      el.style.visibility = abs > 3 ? "hidden" : "";
    });
    const h = list[current];
    dots.textContent = String(current + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    $("#herbKo").textContent = h.ko;
    $("#herbName").textContent = h.en;
    $("#herbDesc").textContent = h.desc;
    const w = window.WP && WP.infoOf ? WP.infoOf(h.id).w : null;
    $("#herbMean").textContent = w ? "꽃말 · " + w : ""; $("#herbMean").hidden = !w;
    $("#herbGo").href = "create.html?b=" + h.id;
    const gid = roleOf(h.id);
    herbTabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === gid));
  };

  GROUPS.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.g = g.id;
    b.innerHTML = `${g.ko}<small>${g.items.length}</small>`;
    b.addEventListener("click", () => go(startOf(g)));
    herbTabs.appendChild(b);
  });
  $("#prev").addEventListener("click", () => go(current - 1));
  $("#next").addEventListener("click", () => go(current + 1));
  build(); go(0);

  /* ───── 미니 만들기: 고른 꽃을 역할별 자리에 담는다 (만들기 화면과 같은 자리 표의 일부) ───── */
  {
    const stage = $("#miniStage"), picksEl = $("#miniPicks");
    // 역할마다 두 가지씩
    const POOL = [["green", ["nf", "sx"]], ["focal", ["ro", "ps"]], ["second", ["ra", "tu"]], ["filler", ["wx", "bb"]], ["accent", ["wb", "na"]]];
    // 고른 수에 맞춘 구도: 그린이 바깥, 메인 꽃이 가운데, 열매가 앞
    const LAYOUT = [
      [],
      [[0, -4, 0, 1, 10]],
      [[-7, -2, -8, 0.95, 8], [7, -5, 7, 0.95, 9]],
      [[-10, 1, -13, 0.92, 6], [10, 0, 12, 0.9, 7], [0, -9, 0, 0.98, 10]],
      [[-12, 3, -16, 0.9, 4], [12, 3, 16, 0.9, 4], [-4, -9, -3, 0.96, 10], [6, -1, 6, 0.86, 12]],
      [[-13, 4, -18, 0.88, 3], [13, 4, 18, 0.88, 3], [-3, -10, -3, 0.95, 10], [8, -3, 8, 0.86, 11], [-7, 2, -6, 0.8, 12]],
    ];
    const ORDER = ["green", "filler", "second", "focal", "accent"];
    const SIZE = { eu: 0.72, ra: 0.6, sx: 1.15 }; // 그림이 크게 그려진 소재는 줄인다
    const HANG = { sx: [16, 12, 6, 1, 5] }; // 줄기는 가운데 곁, 덩굴은 오른쪽 앞으로 흘러내린다
    const SPREAD = { bare: { x: 1, r: 1, y: 0 }, bouquet: { x: 1, r: 1, y: 0 }, vase: { x: 0.8, r: 0.8, y: 0 }, centerpiece: { x: 1, r: 1.1, y: 8 } };
    const BASES = { bouquet: "assets/m/black-wrap.webp", vase: "assets/m/vase-black-long.webp", centerpiece: "assets/m/bowl-compote-silver.webp" };
    const kind = "bare"; // 그릇 없이 꽃만
    const MAX = 5, mat = (id) => (window.WP && WP.material ? WP.material(id) : null);
    let picked = [];
    const stems = new Map();
    const place = () => {
      const K = SPREAD[kind];
      const rank = (id) => { const k = ORDER.indexOf(mat(id).role); return k < 0 ? 4 : k; };
      // 늘어지는 소재는 정해 둔 자리(오른쪽 아래로 흘러내림), 나머지는 남은 수에 맞춘 구도
      const rest = [...picked].filter((id) => !HANG[id]).sort((a, b) => rank(a) - rank(b));
      const R = LAYOUT[rest.length];
      const set = (id, [x, y, r, sc, z], fx) => {
        const el = stems.get(id);
        el.style.setProperty("--x", (x * K.x).toFixed(1) + "%"); el.style.setProperty("--y", y + K.y + "%");
        el.style.setProperty("--r", (r * K.r).toFixed(1) + "deg"); el.style.setProperty("--s", (sc * (SIZE[id] || 1)).toFixed(2)); el.style.setProperty("--fx", fx);
        el.style.zIndex = z;
      };
      rest.forEach((id, n) => set(id, R[n], R[n][0] > 2 ? -1 : 1));
      picked.filter((id) => HANG[id]).forEach((id) => set(id, HANG[id], 1));
      $("#miniEmpty").hidden = picked.length > 0;
      $("#miniCount").textContent = picked.length ? `${picked.length} / ${MAX}송이` : `최대 ${MAX}송이`;
      const go = $("#miniGo");
      go.href = `create.html?a=${kind}` + (picked.length ? "&b=" + picked.join(",") : "");
      go.setAttribute("aria-disabled", String(!picked.length));
      picksEl.querySelectorAll("button").forEach((b) => {
        const on = picked.includes(b.dataset.id);
        b.setAttribute("aria-pressed", on);
        b.disabled = !on && picked.length >= MAX;
      });
    };
    const toggle = (id) => {
      if (picked.includes(id)) {
        picked = picked.filter((p) => p !== id);
        const el = stems.get(id); stems.delete(id);
        el.classList.add("is-out"); setTimeout(() => el.remove(), 600);
      } else if (picked.length < MAX) {
        picked.push(id);
        const img = document.createElement("img");
        img.className = "mini__stem"; img.alt = mat(id).ko; img.src = mat(id).src;
        const lift = () => { const k = img.naturalHeight / img.naturalWidth; if (k > 1.1) img.style.setProperty("--lift", ((1 - 1 / k) * 85).toFixed(1) + "%"); };
        img.complete ? lift() : img.addEventListener("load", lift, { once: true });
        stems.set(id, img); stage.appendChild(img);
      }
      place();
    };
    const ROLE_KO = { green: "그리너리", focal: "메인 꽃", second: "서브 꽃", filler: "필러", accent: "포인트" };
    POOL.forEach(([role, ids]) => {
      const col = document.createElement("div");
      col.className = "mini__role";
      col.innerHTML = `<p>${ROLE_KO[role]}</p>`;
      ids.filter(mat).forEach((id) => {
        const b = document.createElement("button");
        b.type = "button"; b.dataset.id = id;
        b.innerHTML = `<img src="${mat(id).src}" alt="" loading="lazy" decoding="async"><span>${mat(id).ko}</span>`;
        b.addEventListener("click", () => toggle(id));
        col.appendChild(b);
      });
      picksEl.appendChild(col);
    });
    $("#miniGo").addEventListener("click", (e) => { if (!picked.length) e.preventDefault(); });
    place();
  }

  /* ───── 책 언어 탭 ───── */
  $$("#tabs button").forEach((btn) => btn.addEventListener("click", () => {
    $$("#tabs button").forEach((b) => b.classList.toggle("is-on", b === btn));
    $$(".story").forEach((s) => (s.hidden = s.dataset.lang !== btn.dataset.lang));
  }));

  /* ───── 크리스마스 D-day (한국 시간 기준) ───── */
  {
    const kst = new Date(Date.now() + 9 * 3600e3);
    const y = kst.getUTCFullYear(), m = kst.getUTCMonth(), d = kst.getUTCDate();
    const left = Math.round((Date.UTC(y, 11, 25) - Date.UTC(y, m, d)) / 86400e3);
    const text = left > 0 && left <= 60 ? `CHRISTMAS D-${left}` : left === 0 ? "MERRY CHRISTMAS · D-DAY" : "";
    $$("[data-dday]").forEach((el) => { el.textContent = text; el.hidden = !text; });
  }

  /* ───── 터지는 띠 (캔버스 파티클) ───── */
  const canvas = $("#burst"), ctx = canvas.getContext("2d");
  const sprites = [];
  // 소재 이미지는 띠가 화면 가까이 올 때 한 번만 불러온다(첫 화면 로딩을 가볍게)
  const loadSprites = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    loadSprites.disconnect();
    HERBS.forEach((h) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => sprites.push(img);
      img.src = h.src;
    });
  }, { rootMargin: "800px 0px" });
  loadSprites.observe(canvas);
  const fallbackColors = ["#c8202b", "#e33b3b", "#7aa63a", "#c9d86a", "#b8c7b0", "#8a5a34"];
  let particles = [];
  let stripVisible = false;
  new IntersectionObserver(([e]) => (stripVisible = e.isIntersecting)).observe(canvas);
  const sizeCanvas = () => {
    const r = canvas.getBoundingClientRect();
    canvas.width = r.width * devicePixelRatio;
    canvas.height = r.height * devicePixelRatio;
  };
  addEventListener("resize", sizeCanvas);
  sizeCanvas();
  const spawn = () => {
    const w = canvas.width, h = canvas.height;
    const a = Math.random() * Math.PI * 2;
    const sp = (2 + Math.random() * 5) * devicePixelRatio;
    particles.push({
      x: w / 2 + (Math.random() - 0.5) * w * 0.2, y: h / 2 + (Math.random() - 0.5) * h * 0.2,
      vx: Math.cos(a) * sp * 1.6, vy: Math.sin(a) * sp,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.08,
      s: (26 + Math.random() * 70) * devicePixelRatio, life: 0,
      img: sprites.length ? sprites[(Math.random() * sprites.length) | 0] : null,
      c: fallbackColors[(Math.random() * fallbackColors.length) | 0],
    });
  };
  const drawBurst = () => {
    if (!stripVisible) return;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) if (particles.length < 160) spawn();
    particles = particles.filter((p) => p.life < 1 && p.x > -200 && p.x < w + 200 && p.y > -200 && p.y < h + 200);
    for (const p of particles) {
      p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life += 0.006;
      const grow = Math.min(1, p.life * 8);
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - p.life) * 2);
      ctx.translate(p.x, p.y); ctx.rotate(p.r);
      const s = p.s * grow;
      if (p.img) ctx.drawImage(p.img, -s / 2, -s / 2, s, s);
      else { ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(0, 0, s / 5, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  };

  /* ───── 리본 꿈틀거림 ───── */
  const ribbonPath = $("#ribbonPath"), ribbonHead = $("#ribbonHead");
  const drawRibbon = (t) => {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const x = 8 + i * 4.4;
      const y = 20 + Math.sin(i * 0.45 - t * 0.004) * 8 * (0.4 + i / 40);
      pts.push([x, y]);
    }
    ribbonPath.setAttribute("d", "M" + pts.map((p) => p.join(",")).join(" L"));
    ribbonHead.setAttribute("cx", pts[0][0]);
    ribbonHead.setAttribute("cy", pts[0][1]);
  };

  /* ───── 스크롤/마우스에 반응하는 요소들 ───── */
  const flora = $$(".flora img");
  const topFade = $("#topFade");
  const depthEls = $$("[data-depth]");
  const speedEls = $$("[data-speed]");
  const slideEls = $$(".slide-x");
  const sections = $$("[data-eye]");
  const cardinal = $("#cardinal");
  const eye = $("#eye"), pupil = $(".eye__pupil", eye);
  const eyePos = { x: innerWidth * 0.72, y: innerHeight * 0.68 };
  const smooth = { mx: 0, my: 0 };

  // 터치 기기에는 마우스가 없다: 마우스 따라가기 계산을 건너뛴다
  const noHover = matchMedia("(hover: none)").matches;
  let eyeHalf = 0;
  const near = (r, vh) => r.bottom > -vh * 0.5 && r.top < vh * 1.5; // 화면 근처에 있을 때만 움직인다

  const frame = (t) => {
    const vh = innerHeight, vw = innerWidth, sy = scrollY;
    if (!noHover) {
      smooth.mx = lerp(smooth.mx, mouse.nx, 0.06);
      smooth.my = lerp(smooth.my, mouse.ny, 0.06);
    }

    // ── 읽기를 먼저 모두 끝낸다(읽기·쓰기가 섞이면 매번 레이아웃을 다시 계산해 끊긴다) ──
    const speedR = speedEls.map((el) => el.parentElement.getBoundingClientRect());
    const slideR = slideEls.map((el) => el.parentElement.getBoundingClientRect());
    const cardR = cardinal ? cardinal.parentElement.getBoundingClientRect() : null;
    let best = sections[0], bestDist = Infinity;
    sections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      const dist = Math.abs(r.top + r.height / 2 - vh / 2);
      if (dist < bestDist) { bestDist = dist; best = sec; }
    });
    if (!eyeHalf) eyeHalf = eye.offsetWidth / 2;

    // ── 그다음 쓰기 ──
    // 첫 화면 식물: 왼쪽 위 묶음은 스크롤보다 조금 빨리 위로 사라지고,
    // 오른쪽 덩굴은 첫 화면에 붙어 페이지와 함께 올라간다(따라오지 않음)
    if (sy < vh * 1.5) {
      const page = sy / vh;
      flora.forEach((el, i) => {
        const d = +el.dataset.depth;
        const follow = i === 0 ? -sy * 0.25 : 0;
        el.style.transform = `translate(${smooth.mx * d}px, ${follow + smooth.my * d}px) rotate(${Math.sin(page * 0.8 + i) * 3}deg)`;
      });
      // 첫 화면 요소의 마우스 패럴랙스
      if (!noHover) depthEls.forEach((el) => {
        if (el.parentElement.classList.contains("flora")) return;
        const d = +el.dataset.depth;
        el.style.transform = `translate(${smooth.mx * d}px, ${smooth.my * d}px)`;
      });
    }
    topFade.classList.toggle("is-on", sy > vh * 0.6);

    // 스크롤 패럴랙스
    speedEls.forEach((el, k) => {
      const r = speedR[k]; if (!near(r, vh)) return;
      const off = (r.top + r.height / 2 - vh / 2) * +el.dataset.speed;
      const flip = el.classList.contains("flip") ? " scaleX(-1)" : "";
      el.style.transform = `translateY(${off.toFixed(1)}px) rotate(${(Math.sin(off / 300) * 4).toFixed(2)}deg)${flip}`;
    });

    // 가로로 밀려 들어오는 카드
    slideEls.forEach((el, k) => {
      const r = slideR[k]; if (!near(r, vh)) return;
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1); // 0 → 1
      const from = +el.dataset.from;
      el.style.transform = `translateX(${lerp(from, -from, p).toFixed(2)}vw)`;
    });

    // 빨간 새: 문장 장면을 가로질러 날아감
    if (cardinal && near(cardR, vh)) {
      const p = clamp((vh - cardR.top) / (vh + cardR.height), 0, 1);
      const x = lerp(-15, 105, p) * vw / 100;
      const y = Math.sin(p * Math.PI * 3) * 40;
      cardinal.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(Math.cos(p * Math.PI * 3) * 10).toFixed(2)}deg)`;
    }

    // 눈알: 화면 가운데에 가장 가까운 장면의 자리로 이동, 동공은 마우스를 봄
    let [ex, ey] = best.dataset.eye.split(",").map(Number);
    // 휴대폰: 글자와 겹치지 않게 눈알을 화면 가장자리로
    if (vw < 760) { ex = ex < 50 ? 8 : 92; ey = ey < 50 ? 16 : 84; }
    const bob = Math.sin(t * 0.0015) * 8;
    eyePos.x = lerp(eyePos.x, (ex / 100) * vw, 0.05);
    eyePos.y = lerp(eyePos.y, (ey / 100) * vh + bob, 0.05);
    const half = eyeHalf;
    eye.style.transform = `translate(${(eyePos.x - half).toFixed(1)}px, ${(eyePos.y - half).toFixed(1)}px)`;
    if (!noHover) {
      const ang = Math.atan2(mouse.y - eyePos.y, mouse.x - eyePos.x);
      const reach = Math.min(half * 0.28, Math.hypot(mouse.x - eyePos.x, mouse.y - eyePos.y) / 30);
      pupil.style.transform = `translate(${Math.cos(ang) * reach}px, ${Math.sin(ang) * reach}px)`;
    }

    if (sy < vh * 1.2) drawRibbon(t); // 첫 화면에 있을 때만 꿈틀(쓰기 뒤에 위치를 읽지 않는다)
    drawBurst();
    requestAnimationFrame(frame);
  };

  if (reduceMotion) {
    eye.style.transform = `translate(${eyePos.x - eye.offsetWidth / 2}px, ${eyePos.y - eye.offsetWidth / 2}px)`;
    drawRibbon(0);
  } else {
    requestAnimationFrame(frame);
  }

  addEventListener("resize", () => { eyeHalf = 0; go(current); });
})();
