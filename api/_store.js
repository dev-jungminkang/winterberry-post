/* Winterberry Post — 짧은 링크 저장소 (Upstash Redis, REST)
   Vercel에서 Upstash를 연결하면 아래 환경 변수 중 한 쌍이 자동으로 들어온다 */
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const ready = () => Boolean(URL_ && TOKEN);

/* 명령 여러 개를 한 번에 보낸다: [["SET","k","v"], ...] → 결과 배열 */
const redis = async (cmds) => {
  const r = await fetch(URL_ + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("store " + r.status);
  return (await r.json()).map((x) => x.result);
};

module.exports = { ready, redis };
