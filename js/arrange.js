/* Winterberry Post — 작품 그리기
   배치(layout): 소재마다 { x, y, r, s, f, z } — 규칙(rule)마다 뜻을 다르게 읽는다
     stem 줄기형: 바탕의 한 점을 기준으로 위치(x,y %)·각도·크기 (꽃다발, 센터피스)
     ring 링형: x = 링 위의 각도(°), y = 링 안팎 거리(%), r = 소재 자체 각도 (리스)
   renderArrangement(el, kind, ids, { animate, layout, opts }) 가 작품을 그린다 */
(() => {
  const WP = (window.WP = window.WP || {});

  const clamp = (v, [a, b], d) => (Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : d);

  /* 링크에서 읽은 배치를 작품의 범위 안으로 정리. 비어 있으면 기본 자리 */
  const fixLayout = (kind, ids, layout = []) => {
    const K = WP.kindOf(kind), lim = K.limits;
    return ids.map((_, i) => {
      const d = WP.slotOf(kind, i, ids.length), l = layout[i] || {};
      return { x: clamp(l.x, lim.x, d.x), y: clamp(l.y, lim.y, d.y), r: clamp(l.r, lim.r, d.r),
        s: clamp(l.s, lim.s, d.s), f: l.f === -1 ? -1 : 1, v: l.v === -1 ? -1 : 1, z: clamp(l.z, lim.z, d.z) };
    });
  };
  /* 링크에 담을 때는 짧은 숫자 배열로 */
  /* 상하 반전(v)은 뒤집었을 때만 7번째 칸에 담는다 — 예전 링크는 그대로 읽힌다 */
  const packLayout = (L) => L.map((l) => { const a = [Math.round(l.x), Math.round(l.y), Math.round(l.r), Math.round(l.s * 100), l.f, l.z]; if (l.v === -1) a.push(-1); return a; });
  const unpackLayout = (a) => (Array.isArray(a) ? a.map((v) => (Array.isArray(v) ? { x: v[0], y: v[1], r: v[2], s: v[3] / 100, f: v[4], z: v[5], v: v[6] } : {})) : []);

  /* 알아서 예쁘게: 가운데를 높게, 양옆으로 부채꼴 + 약간의 흔들림 (리스는 링 위에 고르게) */
  const shuffleLayout = (kind, n) => {
    const K = WP.kindOf(kind), sp = K.spread;
    const rnd0 = (a) => (Math.random() * 2 - 1) * a;
    if (K.rule === "ring") {
      const start = Math.random() * 360, dir = Math.random() < 0.5 ? 1 : -1;
      return [...Array(n).keys()].map((i) => {
        let a = start + (360 / n) * i + rnd0(10);
        a = ((a + 180) % 360 + 360) % 360 - 180;
        return { x: a, y: rnd0(12), r: dir * 70 + rnd0(20), s: 0.9 + rnd0(0.15), f: dir, z: 5 + Math.round(Math.random() * 4) };
      });
    }
    const order = [...Array(n).keys()].sort(() => Math.random() - 0.5);
    const rnd = (a) => (Math.random() * 2 - 1) * a;
    return order.map((k) => {
      const side = k === 0 ? 0 : (k % 2 ? -1 : 1) * Math.ceil(k / 2);
      return { x: side * sp.x + rnd(6), y: Math.abs(side) * sp.y + rnd(4), r: side * sp.r + rnd(10),
        s: 1 - Math.abs(side) * sp.s + rnd(0.06), f: Math.random() < 0.3 ? -1 : 1, z: 10 - Math.abs(side) * 2 + (Math.random() < 0.5 ? 1 : 0) };
    });
  };

  /* 링 반지름(컨테이너 너비 대비 cqw) — letter.css 의 리스 크기와 맞춘다 */
  const RING_R = 31;
  const applyStem = (img, l) => {
    img.style.setProperty("--x", l.x + "%"); img.style.setProperty("--y", l.y + "%");
    img.style.setProperty("--a", l.x + "deg"); img.style.setProperty("--rad", (RING_R * (1 + l.y / 100)).toFixed(2) + "cqw");
    img.style.setProperty("--r", l.r + "deg"); img.style.setProperty("--s", l.s); img.style.setProperty("--fx", l.f); img.style.setProperty("--fy", l.v === -1 ? -1 : 1);
    img.style.zIndex = l.z;
  };

  const addImg = (el, cls, src, onFail) => {
    const img = document.createElement("img");
    img.className = cls; img.src = src; img.alt = ""; img.draggable = false;
    img.onerror = () => { img.remove(); onFail && onFail(); };
    el.appendChild(img);
    return img;
  };

  /* 묶음 장식(리본·방울)을 맨 앞에 단다. 늘어지는 리본(hang)은 매듭을 위에 두고 꼬리를 아래로 늘어뜨린다 */
  const addTie = (el, it, cls, delay) => {
    if (!it || !it.src) return;
    const k = document.createElement("div");
    k.className = "tie tie--img " + cls + (it.hang ? " tie--hang" : "");
    addImg(k, "", it.src, () => { k.remove(); el.classList.remove("has-hang"); });
    if (delay != null) k.style.animationDelay = delay + "s";
    el.appendChild(k);
    if (it.hang) el.classList.add("has-hang");
  };

  /* 작품별 바탕: 소재 뒤(back)와 앞(front)에 그릴 것 */
  /* 바탕 이미지를 뒤에 하나, 앞(아래쪽만 보이게)에 하나 깔아 줄기 끝을 덮는다. ties: 그릇에 다는 리본 */
  const potBase = (items, key, ties) => ({
    back(el, o) {
      const it = items[o[key]];
      el.classList.toggle("is-low", !!(it && it.low));
      el.classList.toggle("no-base", !(it && it.src)); // 그릇 없음: 꽃만 보인다
      const setVar = (k, v) => (v == null ? el.style.removeProperty(k) : el.style.setProperty(k, v + "%"));
      setVar("--pot-stem", it && it.stem); setVar("--pot-clip", it && it.clip);
      if (it && it.src) {
        const img = addImg(el, "base", it.src);
        // 그릇 입구 그림자: 그릇과 같은 자리·크기에 깔아, 줄기가 어둠 속에서 솟아나게 한다
        const hole = document.createElement("div");
        hole.className = "base base--hole";
        const fit = () => img.naturalWidth && (hole.style.aspectRatio = img.naturalWidth + " / " + img.naturalHeight);
        img.complete ? fit() : img.addEventListener("load", fit, { once: true });
        el.appendChild(hole);
      }
      return it;
    },
    front(el, o, n, animate, it) {
      if (it && it.src) addImg(el, "base base--front", it.src);
      // 리본은 그릇이 있을 때만 그릇 목에 단다
      if (ties && it && it.src && n) addTie(el, ties[o.k], "tie--pot", animate ? 0.2 + n * 0.18 : null);
    },
  });
  const BASES = {
    bare: { back(el) { el.classList.remove("has-wrap", "is-low", "no-base"); el.style.removeProperty("--pot-stem"); el.style.removeProperty("--pot-clip"); }, front() {} }, // 꽃만: 바탕 없음
    vase: potBase(WP.VASES, "vs", WP.VASE_TIES),
    centerpiece: potBase(WP.POTS, "pt"),
    wreath: {
      back(el, o) { const fr = WP.FRAMES[o.fr] || WP.FRAMES[""]; if (fr.src) addImg(el, "base base--ring", fr.src); },
      front(el, o, n, animate) {
        const t = WP.TIES[o.k] ? o.k : "";
        if (n) addTie(el, WP.TIES[t], "tie--ring", animate ? 0.2 + n * 0.14 : null);
      },
    },
    bouquet: {
      back(el, o) {
        const w = WP.WRAPS[o.w] && WP.WRAPS[o.w].src ? WP.WRAPS[o.w] : null;
        el.classList.toggle("has-wrap", !!w);
        if (w) addImg(el, "wrap", w.src, () => el.classList.remove("has-wrap"));
        return w;
      },
      front(el, o, n, animate, w) {
        if (w) addImg(el, "wrap wrap--front", w.src);
        const t = WP.TIES[o.k] ? o.k : "";
        if (n) addTie(el, WP.TIES[t], "", animate ? 0.2 + n * 0.18 : null);
      },
    },
  };

  /* 리본 위치 [가로, 세로] 정리: 작품 너비의 %, 범위 밖은 잘라 내고 제자리면 null */
  const fixTie = (tp) => {
    if (!Array.isArray(tp)) return null;
    const c = (v, a, b) => Math.max(a, Math.min(b, Math.round(+v || 0)));
    const x = c(tp[0], -40, 40), y = c(tp[1], -70, 20);
    return x || y ? [x, y] : null;
  };
  const setTie = (el, tp) => {
    const T = fixTie(tp);
    if (T) { el.style.setProperty("--tx", T[0]); el.style.setProperty("--ty", T[1]); }
    else { el.style.removeProperty("--tx"); el.style.removeProperty("--ty"); }
  };

  const renderArrangement = (el, kind, ids, { animate = false, layout, opts = {}, tie = null } = {}) => {
    const K = WP.kindOf(kind), base = BASES[kind] || BASES.bouquet;
    const o = WP.fixOptions(kind, opts);
    el.innerHTML = "";
    el.classList.remove("has-hang");
    el.dataset.kind = kind; el.dataset.rule = K.rule;
    const list = ids.slice(0, K.max);
    const L = fixLayout(kind, list, layout);
    const ctx = base.back(el, o);
    list.forEach((id, i) => {
      const f = WP.material(id);
      if (!f) return;
      const img = addImg(el, "stem", f.src);
      img.alt = f.ko; img.dataset.i = i;
      if (f.k) img.style.setProperty("--k", f.k); // 소재 고유 크기(리본 매듭처럼 그림이 꽃보다 큰 것)
      // 줄기가 긴(세로로 긴) 이미지는 꽃 머리가 다른 꽃과 비슷한 높이에 오도록 그만큼 내려 꽂는다
      if (K.rule !== "ring" && !f.hang) { // 늘어지는 리본은 매듭이 위에 있으니 내려 꽂지 않는다
        const lift = () => { const k = img.naturalHeight / img.naturalWidth; if (k > 1.1) img.style.setProperty("--lift", ((1 - 1 / k) * 85).toFixed(1) + "%"); };
        img.complete ? lift() : img.addEventListener("load", lift, { once: true });
      }
      applyStem(img, L[i]);
      if (animate) img.style.animationDelay = 0.2 + i * (K.rule === "ring" ? 0.08 : 0.07) + "s"; // 거의 함께, 살짝 번지듯
    });
    base.front(el, o, list.length, animate, ctx);
    setTie(el, tie);
    el.classList.toggle("is-anim", animate);
    return L;
  };
  /* 작품이 다 피어나는 데 걸리는 시간(초) */
  const bloomTime = (kind, n) => 0.2 + n * (WP.kindOf(kind).rule === "ring" ? 0.08 : 0.07) + 1.6;

  Object.assign(WP, { fixTie, setTie, fixLayout, packLayout, unpackLayout, shuffleLayout, applyStem, renderArrangement, bloomTime });
})();
