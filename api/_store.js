/* Winterberry Post — 짧은 링크 저장소 (Upstash Redis, REST)
   Vercel에서 Upstash를 연결하면 REST 주소·토큰 환경 변수가 들어온다.
   연결할 때 앞말(prefix)을 바꿀 수 있어서 이름 끝으로 찾는다: *_REST_API_URL / *_REST_API_TOKEN, *_REST_URL / *_REST_TOKEN */
const env = process.env;
const pick = (ends) => {
  for (const e of ends) { const k = Object.keys(env).find((n) => n.endsWith(e) && env[n]); if (k) return k; }
  return null;
};
const urlKey = pick(["KV_REST_API_URL", "REDIS_REST_URL", "_REST_API_URL", "_REST_URL"]);
// 주소와 같은 앞말의 쓰기 토큰(읽기 전용 토큰은 뺀다)
const tokenKey = (() => {
  if (!urlKey) return null;
  const pre = urlKey.replace(/(REST_API_URL|REST_URL)$/, "");
  const same = [pre + "REST_API_TOKEN", pre + "REST_TOKEN"].find((n) => env[n]);
  return same || Object.keys(env).find((n) => /REST(_API)?_TOKEN$/.test(n) && !/READ_ONLY/.test(n) && env[n]) || null;
})();
const URL_ = urlKey && env[urlKey], TOKEN = tokenKey && env[tokenKey];

const ready = () => Boolean(URL_ && TOKEN);
/* 진단용: 값이 아니라 이름만 */
const names = () => ({ url: urlKey, token: tokenKey, seen: Object.keys(env).filter((n) => /REDIS|KV|UPSTASH/.test(n)) });

/* 명령 여러 개를 한 번에 보낸다: [["SET","k","v"], ...] → 결과 배열 */
const redis = async (cmds) => {
  const r = await fetch(URL_.replace(/\/$/, "") + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("store " + r.status);
  return (await r.json()).map((x) => x.result);
};

module.exports = { ready, redis, names };
