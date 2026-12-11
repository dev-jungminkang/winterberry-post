/* POST /api/letter  { d: "<편지 데이터(base64url)>", lang: "ko"|"en" } → { id }
   편지를 저장하고 짧은 주소용 id를 돌려준다. 실패하면 화면은 긴 링크를 그대로 쓴다 */
const crypto = require("crypto");
const { ready, redis, names } = require("./_store");

const ABC = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 헷갈리는 글자(l,1,0,O,I) 뺌
const newId = (n = 7) => [...crypto.randomBytes(n)].map((b) => ABC[b % ABC.length]).join("");

/* 편지 데이터처럼 생겼는지만 확인한다 */
const looksLikeLetter = (d) => {
  if (typeof d !== "string" || d.length < 10 || d.length > 4000 || !/^[A-Za-z0-9_-]+$/.test(d)) return false;
  try {
    const o = JSON.parse(Buffer.from(d, "base64url").toString("utf8"));
    return o && Array.isArray(o.b) && o.b.length <= 60;
  } catch { return false; }
};

module.exports = async (req, res) => {
  // GET: 저장소가 연결됐는지(환경 변수 이름만) 확인
  if (req.method === "GET") return res.status(200).json({ ready: ready(), ...names() });
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "method" }); }
  if (!ready()) return res.status(503).json({ error: "store" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const d = body && body.d, lang = body && body.lang === "ko" ? "ko" : "en";
  if (!looksLikeLetter(d)) return res.status(400).json({ error: "letter" });

  // 한 주소에서 1분에 30통까지
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "?";
  try {
    const [n] = await redis([["INCR", "rl:" + ip], ["EXPIRE", "rl:" + ip, "60", "NX"]]);
    if (n > 30) return res.status(429).json({ error: "slow" });

    for (let k = 0; k < 4; k++) {
      const id = newId();
      const [ok] = await redis([["SET", "l:" + id, JSON.stringify({ d, lang }), "NX"]]);
      if (ok === "OK") return res.status(200).json({ id });
    }
    return res.status(500).json({ error: "id" });
  } catch (e) {
    return res.status(502).json({ error: "store" });
  }
};
