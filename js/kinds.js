/* Winterberry Post — 작품 종류
   작품 = 바탕 + 소재 + 꽂는 규칙(rule)
   rule: stem 줄기형(한 점을 중심으로 꽂기) · ring 링형(원을 따라) · free 자유형(아무 데나)
   options: 바탕에서 고르는 것(포장, 리본, 화분 종류 …). 링크에는 o: { 키: 값 } 으로 담긴다
   꽃다발 · 센터피스 화분 · 리스. 트리·캔들은 여기에 하나씩 더한다 */
(() => {
  const WP = (window.WP = window.WP || {});
  const V = WP.V;

  /* 꽃다발: 포장지와 묶음 장식 */
  const WRAPS = {
    "": { ko: "없음" },
    kraft: { ko: "크래프트지", src: "assets/m/kraft-wrap.webp" + V },
    hb: { ko: "플라워 박스", src: "assets/m/hat-box.webp" + V },
    bk: { ko: "손잡이 바구니", src: "assets/m/basket.webp" + V },
    cl: { ko: "셀로판", src: "assets/m/cello-wrap.webp" + V },
    pr: { ko: "빈티지 프린트지", src: "assets/m/print-wrap.webp" + V },
    wn: { ko: "버건디 포장지", src: "assets/m/wine-wrap.webp" + V },
    bl: { ko: "블랙 포장지", src: "assets/m/black-wrap.webp" + V },
    hj: { ko: "한지", src: "assets/m/hanji-wrap.webp" + V },
    wc: { ko: "법랑 물뿌리개", src: "assets/m/watering-can.webp" + V },
    gv: { ko: "유리 화병", src: "assets/m/glass-vase.webp" + V },
    cr: { ko: "나무 상자", src: "assets/m/wood-crate.webp" + V },
    rt: { ko: "라탄 바구니", src: "assets/m/rattan-pot.webp" + V },
    gd: { ko: "골드 화분", src: "assets/m/gold-pot.webp" + V },
    rd: { ko: "빨간 화분", src: "assets/m/red-pot.webp" + V },
    wt: { ko: "하얀 화분", src: "assets/m/white-pot.webp" + V },
    tc: { ko: "토분", src: "assets/m/terracotta-pot.webp" + V },
  };
  /* 늘어지는 벨벳 리본: 매듭 아래로 꼬리가 좌우 다른 길이로 떨어진다. hang = 매듭을 위에 두고 아래로 늘어뜨린다 */
  const streamer = (file, ko) => ({ ko, src: "assets/m/streamer-" + file + ".webp" + V, hang: true });
  const STREAMERS = {
    sk: streamer("black", "블랙 롱 리본"),
    sw: streamer("burgundy", "버건디 롱 리본"),
    sr: streamer("red", "레드 롱 리본"),
    si: streamer("white", "화이트 롱 리본"),
    ss: streamer("silver", "실버 롱 리본"),
  };
  const TIES = {
    "": { ko: "벨벳 리본", src: "assets/m/velvet-bow.webp" + V },
    tb: { ko: "체크 리본", src: "assets/m/tartan-bow.webp" + V },
    jb: { ko: "금색 방울", src: "assets/m/jingle-bells.webp" + V },
    ...STREAMERS,
    no: { ko: "없음" },
  };
  /* 화병 목에 다는 리본: 기본은 없음(예전 링크는 그대로 보인다) */
  const VASE_TIES = { "": { ko: "없음" }, ...STREAMERS };

  /* 화병: 목이 좁은 병에 길게 꽂는다 */
  const VASES = {
    "": { ko: "유리 화병", src: "assets/m/glass-vase.webp" + V },
    wc: { ko: "법랑 물뿌리개", src: "assets/m/watering-can.webp" + V },
    gc: { ko: "유리 실린더", src: "assets/m/vase-glass-cylinder.webp" + V },
    cs: { ko: "크리스탈 컷 화병", src: "assets/m/vase-crystal.webp" + V },
    gb: { ko: "초록 유리병", src: "assets/m/vase-green-bottle.webp" + V },
    ab: { ko: "앰버 유리병", src: "assets/m/vase-amber-bottle.webp" + V },
    mk: { ko: "밀크 글라스", src: "assets/m/vase-milk-glass.webp" + V },
    mc: { ko: "머큐리 글라스", src: "assets/m/vase-mercury.webp" + V },
    bg: { ko: "버건디 유광 병", src: "assets/m/vase-burgundy-bottle.webp" + V },
    wl: { ko: "하얀 롱 화병", src: "assets/m/vase-white-long.webp" + V },
    bl: { ko: "블랙 롱 화병", src: "assets/m/vase-black-long.webp" + V },
    ap: { ko: "테라코타 항아리", src: "assets/m/vase-amphora.webp" + V },
    no: { ko: "없음" },
  };

  /* 센터피스: 화분 */
  const POTS = {
    "": { ko: "토분", src: "assets/m/terracotta-pot.webp" + V },
    wt: { ko: "하얀 화분", src: "assets/m/white-pot.webp" + V },
    rd: { ko: "빨간 화분", src: "assets/m/red-pot.webp" + V },
    gd: { ko: "골드 화분", src: "assets/m/gold-pot.webp" + V },
    rt: { ko: "라탄 바구니", src: "assets/m/rattan-pot.webp" + V },
    /* stem·clip: 입구가 낮은 그릇은 줄기 끝 높이(%)와 앞쪽 그릇이 보이기 시작하는 높이(%)를 따로 준다 */
    bk: { ko: "손잡이 바구니", src: "assets/m/basket.webp" + V, stem: 22, clip: 47 },
    hb: { ko: "플라워 박스", src: "assets/m/hat-box.webp" + V, stem: 22, clip: 46 },
    cr: { ko: "나무 상자", src: "assets/m/wood-crate.webp" + V, stem: 22, clip: 31 },
    tm: { ko: "크림 트러프", src: "assets/m/trough-cream.webp" + V, low: true },
    tw: { ko: "화이트 트러프", src: "assets/m/trough-white.webp" + V, low: true },
    tk: { ko: "블랙 트러프", src: "assets/m/trough-black.webp" + V, low: true },
    sh: { ko: "조개 볼", src: "assets/m/shell-bowl.webp" + V, low: true },
    dk: { ko: "블랙 원형 접시", src: "assets/m/dish-black.webp" + V, low: true },
    cb: { ko: "크림 원형 볼", src: "assets/m/bowl-cream-round.webp" + V, low: true },
    wy: { ko: "긴 나무 트레이", src: "assets/m/bowl-wood-tray.webp" + V, low: true, stem: 27, clip: 45 },
    cp: { ko: "실버 콤포트 볼", src: "assets/m/bowl-compote-silver.webp" + V },
    no: { ko: "없음" },
  };
  /* low: 키가 낮은 그릇(트러프·볼·접시) — 꽃을 그릇에 더 가깝게 내려 꽂는다 */

  /* 리스: 둥근 덩굴 틀 */
  const FRAMES = {
    "": { ko: "덩굴 틀", src: "assets/m/wreath.webp" + V },
    no: { ko: "없음" },
  };
  /* 작품마다 그릇(바탕)을 고르는 옵션 키와 '없음' 값. 미리보기에서 그릇을 뺄 때 쓴다 */
  const VESSEL = { vase: ["vs", "no"], bouquet: ["w", ""], centerpiece: ["pt", "no"], wreath: ["fr", "no"] };

  /* 고르는 화면에 이 순서대로 보인다: 화병 → 꽃다발 → 화분 → 리스 */
  const KINDS = {
    /* 화병: 좁은 병 입구 한 점에서 위로 길게 솟고 양옆으로 살짝 기운다 */
    vase: {
      ko: "화병",
      rule: "stem",
      max: 20,
      slots: [
        { x: 0, y: -6, r: 0, s: 1.0, f: 1, z: 6 },
        { x: -14, y: 0, r: -16, s: 0.92, f: 1, z: 5 },
        { x: 14, y: 0, r: 16, s: 0.92, f: -1, z: 5 },
        { x: -24, y: 8, r: -32, s: 0.82, f: 1, z: 4 },
        { x: 24, y: 8, r: 32, s: 0.82, f: -1, z: 4 },
        { x: -8, y: 6, r: -8, s: 0.72, f: 1, z: 7 },
        { x: 8, y: 6, r: 10, s: 0.72, f: -1, z: 7 },
      ],
      limits: { x: [-60, 60], y: [-60, 40], r: [-80, 80], s: [0.4, 1.6], z: [1, 20] },
      spread: { x: 12, y: 6, r: 16, s: 0.08 },
      options: [{ key: "vs", ko: "화병", items: VASES }, { key: "k", ko: "리본", items: VASE_TIES }],
    },

    bouquet: {
      ko: "꽃다발",
      cls: "bouquet",       // 그리는 칸에 붙는 클래스 (letter.css)
      rule: "stem",
      max: 20,
      defaults: ["wb", "an", "hi"],
      /* 꽃마다 위치(x,y %)·각도(r)·크기(s)·뒤집기(f)·앞뒤(z) */
      slots: [
        { x: 0, y: 0, r: 0, s: 1.0, f: 1, z: 5 },
        { x: -24, y: 6, r: -22, s: 0.92, f: 1, z: 4 },
        { x: 24, y: 6, r: 22, s: 0.92, f: 1, z: 4 },
        { x: -40, y: 16, r: -40, s: 0.8, f: 1, z: 3 },
        { x: 40, y: 16, r: 40, s: 0.8, f: 1, z: 3 },
      ],
      limits: { x: [-70, 70], y: [-60, 40], r: [-90, 90], s: [0.4, 1.6], z: [1, 20] },
      /* 알아서 예쁘게: 가운데를 높게, 양옆으로 부채꼴 */
      spread: { x: 20, y: 8, r: 20, s: 0.09 },
      options: [
        { key: "w", ko: "포장", items: WRAPS },
        { key: "k", ko: "묶음 장식", items: TIES },
      ],
    },

    /* 센터피스: 낮은 화분 가장자리에서 넓고 낮게 퍼진다 */
    centerpiece: {
      ko: "센터피스",
      rule: "stem",
      max: 20,
      defaults: ["ps", "pi", "wb", "eu", "pc"],
      slots: [
        { x: 0, y: 0, r: 0, s: 0.95, f: 1, z: 6 },
        { x: -26, y: 8, r: -34, s: 0.85, f: 1, z: 5 },
        { x: 26, y: 8, r: 34, s: 0.85, f: -1, z: 5 },
        { x: -44, y: 20, r: -60, s: 0.75, f: 1, z: 4 },
        { x: 44, y: 20, r: 60, s: 0.75, f: -1, z: 4 },
        { x: -12, y: 16, r: -14, s: 0.68, f: 1, z: 7 },
        { x: 12, y: 16, r: 16, s: 0.68, f: -1, z: 7 },
      ],
      limits: { x: [-80, 80], y: [-40, 40], r: [-100, 100], s: [0.3, 1.5], z: [1, 20] },
      spread: { x: 16, y: 7, r: 26, s: 0.07 },
      options: [{ key: "pt", ko: "화분", items: POTS }],
    },

    /* 리스: 덩굴 링을 따라 꽂는다. x = 링 위의 각도(위가 0°, 시계 방향), y = 링 안팎(%) */
    wreath: {
      ko: "리스",
      rule: "ring",
      max: 20,
      defaults: ["ps", "wb", "pc", "ho", "or", "cc"],
      /* 기본 자리: 개수에 맞춰 링을 고르게 나눈다 */
      slot: (i, n) => ({ x: Math.round(-180 + (360 / n) * (i + 0.5)), y: 0, r: 70, s: 1, f: 1, z: 5 + (i % 2) }),
      limits: { x: [-180, 180], y: [-35, 35], r: [-180, 180], s: [0.3, 1.5], z: [1, 20] },
      options: [{ key: "fr", ko: "리스 틀", items: FRAMES }, { key: "k", ko: "리본", items: TIES }],
    },
    /* 꽃만: 그릇·포장 없이 꽃과 잎만 모은다 */
    bare: {
      ko: "꽃만",
      rule: "stem",
      max: 20,
      slots: [
        { x: 0, y: 0, r: 0, s: 1.0, f: 1, z: 5 },
        { x: -24, y: 6, r: -22, s: 0.92, f: 1, z: 4 },
        { x: 24, y: 6, r: 22, s: 0.92, f: 1, z: 4 },
        { x: -40, y: 16, r: -40, s: 0.8, f: 1, z: 3 },
        { x: 40, y: 16, r: 40, s: 0.8, f: 1, z: 3 },
      ],
      limits: { x: [-70, 70], y: [-60, 40], r: [-90, 90], s: [0.4, 1.6], z: [1, 20] },
      spread: { x: 20, y: 8, r: 20, s: 0.09 },
      options: [],
    },
  };

  /* 편지지 (작품과 상관없이 공통) */
  const PAPERS = {
    wine:  { ko: "와인", bg: "radial-gradient(circle at 50% 30%, #7a1d26, #2a070b 80%)", ink: "#f4efe6", accent: "#d9b46a", img: "assets/m/paper-wine-silver.webp" + V },
    paper: { ko: "아이보리", bg: "linear-gradient(160deg, #fbf6e4, #efe5c8)", ink: "#2a2420", accent: "#8a1d26", img: "assets/m/paper-ivory-silver.webp" + V },
    pine:  { ko: "솔잎", bg: "radial-gradient(circle at 50% 30%, #23402c, #08140c 80%)", ink: "#f4efe6", accent: "#c9d86a", img: "assets/m/paper-pine-silver.webp" + V },
    black: { ko: "블랙", bg: "radial-gradient(circle at 50% 30%, #2a2a2c, #050506 80%)", ink: "#f4efe6", accent: "#d9b46a" },
    silver: { ko: "실버", bg: "linear-gradient(150deg, #f1f2f4, #c9ccd2 55%, #e6e8eb)", ink: "#26282c", accent: "#6b7079" },
    gold:  { ko: "골드", bg: "linear-gradient(150deg, #f3e2b0, #c99e4f 55%, #ead08c)", ink: "#3a2a12", accent: "#7a1d26" },
    vellum: { ko: "양피지", bg: "radial-gradient(ellipse at 50% 40%, #f1e3c2, #d9bf8e 85%)", ink: "#3b2a1a", accent: "#7a1d26" },
  };

  const kindOf = (k) => KINDS[k] || KINDS.bouquet;
  /* i번째 소재의 기본 자리 (n = 전체 개수) */
  const slotOf = (k, i, n) => { const K = kindOf(k); return K.slot ? K.slot(i, n) : K.slots[i] || K.slots[0]; };
  /* 작품의 옵션 값을 정리: 모르는 값은 기본값("")으로 */
  const fixOptions = (k, o = {}) => {
    const out = {};
    kindOf(k).options.forEach(({ key, items }) => { out[key] = items[o[key]] ? o[key] : ""; });
    return out;
  };

  Object.assign(WP, { KINDS, PAPERS, WRAPS, TIES, VASE_TIES, VASES, POTS, FRAMES, VESSEL, kindOf, slotOf, fixOptions });
})();
