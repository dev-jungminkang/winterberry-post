/* Winterberry Post — 편지 링크
   편지 내용은 서버 없이 링크(#) 안에 담는다: 받는 사람이 링크만 열면 끝
   v3: { v:3, a:작품, b:[소재], l:[배치], o:{바탕 옵션}, p:편지지, t:받는 사람, f:보낸 사람, m:메시지 }
   v1(예전 꽃다발 링크): { v:1, b, l, w:포장, k:묶음 장식, p, t, f, m } → 꽃다발로 읽는다 */
(() => {
  const WP = (window.WP = window.WP || {});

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

  /* 어떤 버전의 링크든 같은 모양으로 정리. 읽을 수 없으면 null */
  const readLetter = (raw) => {
    if (!raw || !Array.isArray(raw.b)) return null;
    const v3 = raw.v === 3;
    const kind = v3 && WP.KINDS[raw.a] ? raw.a : "bouquet";
    const opts = WP.fixOptions(kind, v3 ? raw.o || {} : { w: raw.w, k: raw.k });
    return {
      kind, opts,
      b: raw.b.filter((id) => WP.material(id)).slice(0, WP.kindOf(kind).max),
      l: WP.unpackLayout(raw.l),
      p: WP.PAPERS[raw.p] ? raw.p : "wine",
      t: String(raw.t || "").slice(0, 12), f: String(raw.f || "").slice(0, 12), m: String(raw.m || "").slice(0, 120),
      tp: WP.fixTie(raw.tp),
    };
  };

  /* 작품 → v3 링크 데이터 (기본값인 옵션은 빼서 링크를 짧게) */
  const makeLetter = ({ kind, b, L, opts, p, t, f, m, tp }) => {
    const o = {};
    Object.entries(WP.fixOptions(kind, opts)).forEach(([k, v]) => { if (v) o[k] = v; });
    const d = { v: 3, a: kind, b, l: WP.packLayout(L), p, t, f, m };
    if (Object.keys(o).length) d.o = o;
    const T = WP.fixTie(tp);
    if (T) d.tp = T;
    return d;
  };

  const letterUrl = (data) => {
    const base = location.href.replace(/[^/]*([?#].*)?$/, "");
    return base + "letter.html#" + encode(data);
  };

  Object.assign(WP, { encode, decode, readLetter, makeLetter, letterUrl });
})();
