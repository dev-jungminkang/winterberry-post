/* Winterberry Post — 꽃 편지 공통: 꽃 목록, 편지 링크 만들기/읽기, 꽃다발 그리기 */
(() => {
  const V = "?v=13";
  /* cat: flower 꽃 · green 잎·가지 · berry 열매·건조 · deco 장식
     assets/m/ 소재는 파일이 들어오면 자동으로 나타난다(없으면 목록에서 숨김) */
  const m = (id, file, ko, cat) => ({ id, src: "assets/m/" + file + ".webp" + V, ko, cat });
  const FLOWERS = [
    { id: "an", src: "assets/anthurium.webp" + V, ko: "안스리움", cat: "flower" },
    m("ps", "poinsettia", "포인세티아", "flower"),
    m("cm", "camellia", "빨간 동백", "flower"),
    m("ro", "rose", "빨간 장미", "flower"),
    m("ra", "ranunculus", "흰 라넌큘러스", "flower"),
    m("am", "amaryllis", "아마릴리스", "flower"),
    m("he", "hellebore", "크리스마스 로즈", "flower"),
    m("bb", "babys-breath", "안개꽃", "flower"),
    { id: "hi", src: "assets/cypress.webp" + V, ko: "편백", cat: "green" },
    { id: "fe", src: "assets/fern.webp" + V, ko: "아스파라거스 펀", cat: "green" },
    { id: "eu", src: "assets/eucalyptus.webp" + V, ko: "유칼립투스", cat: "green" },
    m("ho", "holly", "호랑가시나무", "green"),
    m("mi", "mistletoe", "겨우살이", "green"),
    m("pi", "pine", "소나무 가지", "green"),
    m("bi", "blue-ice", "블루 아이스", "green"),
    m("dm", "dusty-miller", "은사철", "green"),
    { id: "wb", src: "assets/winterberry.webp" + V, ko: "낙상홍", cat: "berry" },
    m("na", "nandina", "남천 열매", "berry"),
    m("rh", "rose-hip", "찔레 열매", "berry"),
    m("co", "cotton", "목화", "berry"),
    { id: "pc", src: "assets/pinecone.webp" + V, ko: "솔방울", cat: "berry" },
    m("lo", "lotus-pod", "연밥", "berry"),
    m("or", "orange", "말린 오렌지", "berry"),
    m("ci", "cinnamon", "시나몬 스틱", "berry"),
    m("sa", "star-anise", "팔각", "berry"),
  ];
  const CATS = { flower: "꽃", green: "잎·가지", berry: "열매·건조" };
  /* 포장과 묶음 장식 */
  const WRAPS = { "": { ko: "없음" }, kraft: { ko: "크래프트지", src: "assets/m/kraft-wrap.webp" + V } };
  const TIES = {
    "": { ko: "벨벳 리본", src: "assets/m/velvet-bow.webp" + V },
    tb: { ko: "체크 리본", src: "assets/m/tartan-bow.webp" + V },
    jb: { ko: "금색 방울", src: "assets/m/jingle-bells.webp" + V },
    no: { ko: "없음" },
  };
  const PAPERS = {
    wine:  { ko: "와인", bg: "radial-gradient(circle at 50% 30%, #7a1d26, #2a070b 80%)", ink: "#f4efe6", accent: "#d9b46a" },
    paper: { ko: "아이보리", bg: "linear-gradient(160deg, #fbf6e4, #efe5c8)", ink: "#2a2420", accent: "#8a1d26" },
    pine:  { ko: "솔잎", bg: "radial-gradient(circle at 50% 30%, #23402c, #08140c 80%)", ink: "#f4efe6", accent: "#c9d86a" },
  };

  /* 편지 내용은 서버 없이 링크(#) 안에 담는다: 받는 사람이 링크만 열면 끝 */
  const encode = (data) => {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    let bin = ""; bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  const decode = (str) => {
    try {
      const b = atob(str.replace(/-/g, "+").replace(/_/g, "/"));
      const bytes = Uint8Array.from(b, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch { return null; }
  };
  const letterUrl = (data) => {
    const base = location.href.replace(/[^/]*([?#].*)?$/, "");
    return base + "letter.html#" + encode(data);
  };

  /* 꽃다발: 꽃마다 위치(x,y %)·각도(r)·크기(s)·뒤집기(f)·앞뒤(z)를 가진다 */
  const SLOTS = [
    { x: 0, y: 0, r: 0, s: 1.0, f: 1, z: 5 },
    { x: -24, y: 6, r: -22, s: 0.92, f: 1, z: 4 },
    { x: 24, y: 6, r: 22, s: 0.92, f: 1, z: 4 },
    { x: -40, y: 16, r: -40, s: 0.8, f: 1, z: 3 },
    { x: 40, y: 16, r: 40, s: 0.8, f: 1, z: 3 },
  ];
  const clamp = (v, a, b, d) => (Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : d);
  const fixLayout = (ids, layout = []) => ids.map((_, i) => {
    const d = SLOTS[i] || SLOTS[0], l = layout[i] || {};
    return { x: clamp(l.x, -70, 70, d.x), y: clamp(l.y, -60, 40, d.y), r: clamp(l.r, -90, 90, d.r),
      s: clamp(l.s, 0.4, 1.6, d.s), f: l.f === -1 ? -1 : 1, z: clamp(l.z, 1, 20, d.z) };
  });
  /* 링크에 담을 때는 짧은 숫자 배열로 */
  const packLayout = (L) => L.map((l) => [Math.round(l.x), Math.round(l.y), Math.round(l.r), Math.round(l.s * 100), l.f, l.z]);
  const unpackLayout = (a) => (Array.isArray(a) ? a.map((v) => (Array.isArray(v) ? { x: v[0], y: v[1], r: v[2], s: v[3] / 100, f: v[4], z: v[5] } : {})) : []);
  /* 알아서 예쁘게: 가운데를 높게, 양옆으로 부채꼴 + 약간의 흔들림 */
  const shuffleLayout = (n) => {
    const order = [...Array(n).keys()].sort(() => Math.random() - 0.5);
    const rnd = (a) => (Math.random() * 2 - 1) * a;
    return order.map((k, i) => {
      const side = k === 0 ? 0 : (k % 2 ? -1 : 1) * Math.ceil(k / 2);
      return { x: side * 20 + rnd(6), y: Math.abs(side) * 8 + rnd(4), r: side * 20 + rnd(10),
        s: 1 - Math.abs(side) * 0.09 + rnd(0.06), f: Math.random() < 0.3 ? -1 : 1, z: 10 - Math.abs(side) * 2 + (Math.random() < 0.5 ? 1 : 0) };
    });
  };
  const applyStem = (img, l) => {
    img.style.setProperty("--x", l.x + "%"); img.style.setProperty("--y", l.y + "%");
    img.style.setProperty("--r", l.r + "deg"); img.style.setProperty("--s", l.s); img.style.setProperty("--fx", l.f);
    img.style.zIndex = l.z;
  };
  const renderBouquet = (el, ids, { animate = false, layout, wrap = "", tie = "" } = {}) => {
    el.innerHTML = "";
    const list = ids.slice(0, 5);
    const L = fixLayout(list, layout);
    const w = WRAPS[wrap] && WRAPS[wrap].src ? WRAPS[wrap] : null;
    el.classList.toggle("has-wrap", !!w);
    if (w) {
      const back = document.createElement("img");
      back.className = "wrap"; back.src = w.src; back.alt = ""; back.onerror = () => { back.remove(); el.classList.remove("has-wrap"); };
      el.appendChild(back);
      const front = back.cloneNode(); front.className = "wrap wrap--front"; front.onerror = () => front.remove();
      el._wrapFront = front;
    }
    list.forEach((id, i) => {
      const f = FLOWERS.find((x) => x.id === id);
      if (!f) return;
      const img = document.createElement("img");
      img.src = f.src; img.alt = f.ko; img.className = "stem"; img.dataset.i = i; img.draggable = false;
      img.onerror = () => img.remove();
      applyStem(img, L[i]);
      if (animate) img.style.animationDelay = 0.15 + i * 0.18 + "s";
      el.appendChild(img);
    });
    if (el._wrapFront) { el.appendChild(el._wrapFront); el._wrapFront = null; }
    const t = TIES[tie] ? tie : ""; // 예전 링크의 rb(벨벳)도 기본값으로
    if (t !== "no" && list.length) {
      const k = document.createElement("div");
      k.className = "tie tie--img";
      k.innerHTML = `<img src="${TIES[t].src}" alt="" />`;
      k.querySelector("img").onerror = () => k.remove();
      if (animate) k.style.animationDelay = 0.2 + list.length * 0.18 + "s";
      el.appendChild(k);
    }
    el.classList.toggle("is-anim", animate);
    return L;
  };

  window.WP = { CATS, FLOWERS, WRAPS, TIES, PAPERS, encode, decode, letterUrl, renderBouquet, fixLayout, packLayout, unpackLayout, shuffleLayout, applyStem };
})();
