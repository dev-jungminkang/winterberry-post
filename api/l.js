/* GET /l/<id>  (vercel.json이 /api/l?id=<id> 로 넘긴다)
   카카오톡·문자 미리보기용 제목을 받는 사람 이름으로 채우고, 사람은 편지 화면으로 바로 보낸다 */
const { ready, redis } = require("./_store");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

module.exports = async (req, res) => {
  const id = String(req.query.id || "");
  const home = "/";
  if (!/^[A-Za-z0-9]{4,12}$/.test(id) || !ready()) { res.statusCode = 302; res.setHeader("Location", home); return res.end(); }

  let rec = null;
  try { const [v] = await redis([["GET", "l:" + id]]); rec = v ? JSON.parse(v) : null; } catch { rec = null; }
  if (!rec || !rec.d) { res.statusCode = 302; res.setHeader("Location", home); return res.end(); }

  let to = "";
  try { to = String(JSON.parse(Buffer.from(rec.d, "base64url").toString("utf8")).t || "").slice(0, 12); } catch {}
  const ko = rec.lang === "ko";
  const title = ko ? (to ? `${to}님께 꽃 편지가 도착했습니다` : "꽃 편지가 도착했습니다")
                   : (to ? `A flower letter for ${to}` : "A flower letter for you");
  const desc = ko ? "시들지 않는 겨울 꽃다발입니다. 눌러서 봉투를 열어 보세요." : "A winter bouquet that never wilts. Tap to open.";
  const origin = "https://" + (req.headers["x-forwarded-host"] || req.headers.host || "flower.jungmin.net");
  const target = `/letter.html${ko ? "?lang=ko" : ""}#${rec.d}`;

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=31536000"); // 편지는 바뀌지 않는다
  res.statusCode = 200;
  res.end(`<!DOCTYPE html>
<html lang="${ko ? "ko" : "en"}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)} — Winterberry Post</title>
<meta name="description" content="${esc(desc)}" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(desc)}" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Winterberry Post" />
<meta property="og:url" content="${esc(origin + "/l/" + id)}" />
<meta property="og:image" content="${esc(origin)}/assets/og-letter.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="robots" content="noindex" />
<style>html,body{margin:0;height:100%;background:#0b0907}</style>
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body><noscript><a href="${esc(target)}" style="color:#eee">${esc(title)}</a></noscript></body>
</html>`);
};
