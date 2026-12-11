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
      desc: "잎 없이 빨간 열매만 달린 겨울 가지예요. 물에 꽂아 2~3주, 마른 뒤에도 그대로 예뻐요." },
    { id: "an", src: "assets/anthurium.webp?v=15", en: "Anthurium", ko: "안스리움",
      desc: "빨간 하트는 꽃잎이 아니라 잎이 변한 포엽이에요. 생화 중에서도 오래가요." },
    { id: "hi", src: "assets/cypress.webp?v=15", en: "Hinoki", ko: "편백",
      desc: "비늘 같은 잎이 부채처럼 겹쳐요. 뒷면의 흰 Y자 무늬와 은은한 나무 향이 특징이에요." },
    { id: "fe", src: "assets/fern.webp?v=15", en: "Asparagus Fern", ko: "아스파라거스 펀",
      desc: "머리카락처럼 가는 잎이 층층이 퍼져요. 가장 먼저 마르니 마지막에 꽂아 주세요." },
    { id: "eu", src: "assets/eucalyptus.webp?v=15", en: "Eucalyptus Pods", ko: "유칼립투스 열매",
      desc: "은빛 회녹색이 빨강과 초록 사이를 차분하게 이어 줘요. 말라도 모양이 그대로예요." },
    { id: "pc", src: "assets/pinecone.webp?v=15", en: "Pinecone", ko: "솔방울",
      desc: "리스와 스웨그에 질감을 더해요. 와이어로 감아 고정하세요." },
    { id: "ps", src: "assets/m/poinsettia.webp?v=15", en: "Poinsettia", ko: "포인세티아",
      desc: "빨간 별처럼 보이는 건 꽃잎이 아니라 잎이에요. 진짜 꽃은 가운데 노란 알갱이예요." },
    { id: "ro", src: "assets/m/rose.webp?v=15", en: "Red Rose", ko: "빨간 장미",
      desc: "가장 익숙한 마음의 꽃이에요. 겨울 꽃다발에서는 초록 가지 사이에 한두 송이면 충분해요." },
    { id: "cm", src: "assets/m/camellia.webp?v=15", en: "Camellia", ko: "빨간 동백",
      desc: "눈 속에서 피는 겨울 꽃이에요. 꽃잎이 아니라 꽃송이째 떨어지는 것으로 유명해요." },
    { id: "ra", src: "assets/m/ranunculus.webp?v=15", en: "Ranunculus", ko: "흰 라넌큘러스",
      desc: "얇은 꽃잎이 수십 겹 동그랗게 겹쳐요. 붉은 꽃 옆에 두면 다발이 한층 밝아져요." },
    { id: "am", src: "assets/m/amaryllis.webp?v=15", en: "Amaryllis", ko: "아마릴리스",
      desc: "굵은 줄기 끝에 커다란 나팔꽃이 두세 송이 피어요. 한 줄기만으로도 주인공이 돼요." },
    { id: "he", src: "assets/m/hellebore.webp?v=15", en: "Christmas Rose", ko: "크리스마스 로즈",
      desc: "한겨울에 고개를 숙이고 피는 헬레보어예요. 크림색 꽃잎 끝이 살짝 분홍빛이에요." },
    { id: "bb", src: "assets/m/babys-breath.webp?v=15", en: "Baby's Breath", ko: "안개꽃",
      desc: "작은 흰 꽃이 구름처럼 모여요. 꽃 사이 빈 곳을 채우면 다발이 부드러워져요." },
    { id: "ho", src: "assets/m/holly.webp?v=15", en: "Holly", ko: "호랑가시나무",
      desc: "윤기 나는 뾰족한 잎과 빨간 열매. 가장 크리스마스다운 초록이에요." },
    { id: "mi", src: "assets/m/mistletoe.webp?v=15", en: "Mistletoe", ko: "겨우살이",
      desc: "다른 나무에 기대어 자라는 겨울 가지예요. 그 아래에서 만나면 입을 맞추는 풍습이 있어요." },
    { id: "pi", src: "assets/m/pine.webp?v=15", en: "Pine", ko: "소나무 가지",
      desc: "짧은 바늘잎이 소복하게 모여요. 오래 두어도 향과 색이 잘 남아요." },
    { id: "bi", src: "assets/m/blue-ice.webp?v=15", en: "Blue Ice", ko: "블루 아이스",
      desc: "서리가 내린 듯한 은청색 측백 가지예요. 다발에 겨울 공기를 더해 줘요." },
    { id: "dm", src: "assets/m/dusty-miller.webp?v=15", en: "Dusty Miller", ko: "은사철",
      desc: "솜털 덮인 은빛 잎이에요. 강한 빨강 사이에 두면 색을 차분하게 눌러 줘요." },
    { id: "na", src: "assets/m/nandina.webp?v=15", en: "Nandina", ko: "남천 열매",
      desc: "작은 빨간 열매가 포도송이처럼 늘어져요. 잎도 겨울이면 붉게 물들어요." },
    { id: "rh", src: "assets/m/rose-hip.webp?v=15", en: "Rose Hip", ko: "찔레 열매",
      desc: "장미가 지고 남은 길쭉한 주황 열매예요. 말려도 색이 오래가요." },
    { id: "co", src: "assets/m/cotton.webp?v=15", en: "Cotton", ko: "목화",
      desc: "갈색 껍질 위로 하얀 솜이 터져 나와요. 눈 쌓인 가지처럼 보여요." },
    { id: "lo", src: "assets/m/lotus-pod.webp?v=15", en: "Lotus Pod", ko: "연밥",
      desc: "연꽃이 지고 남은 씨방을 말린 거예요. 독특한 모양이 건조 다발의 포인트가 돼요." },
    { id: "or", src: "assets/m/orange.webp?v=15", en: "Dried Orange", ko: "말린 오렌지",
      desc: "얇게 썰어 천천히 말리면 빛이 비치는 호박색이 돼요. 은은한 귤 향이 남아요." },
    { id: "ci", src: "assets/m/cinnamon.webp?v=15", en: "Cinnamon", ko: "시나몬 스틱",
      desc: "세 개를 끈으로 묶어 꽂아요. 따뜻한 향이 겨울 다발과 잘 어울려요." },
    { id: "sa", src: "assets/m/star-anise.webp?v=15", en: "Star Anise", ko: "팔각",
      desc: "여덟 갈래 별 모양 향신료예요. 글루건으로 붙여 작은 별 장식처럼 써요." },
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
  track.innerHTML = itemHTML + itemHTML;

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
    });
  };
  stack.addEventListener("mouseenter", () => { fanned = true; layoutCards(); });
  stack.addEventListener("mouseleave", () => { fanned = false; layoutCards(); });
  stack.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    order = [order[order.length - 1], ...order.slice(0, -1)];
    layoutCards();
  });
  layoutCards();

  /* ───── 소재 도감 캐러셀 ───── */
  const carousel = $("#carousel"), dots = $("#dots");
  let current = 0;
  const herbEls = HERBS.map((h, i) => {
    const d = document.createElement("div");
    d.className = "herb";
    d.innerHTML = `<img src="${h.src}" alt="${h.ko}" onerror="this.style.visibility='hidden'">`;
    d.addEventListener("click", () => go(i));
    carousel.appendChild(d);
    return d;
  });
  const go = (i) => {
    const n = HERBS.length;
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
      el.style.opacity = abs > 2 ? 0 : 1 - abs * 0.18;
      el.style.zIndex = 10 - abs;
      el.style.filter = off === 0 ? "none" : "saturate(0.8) brightness(0.8)";
    });
    dots.textContent = String(current + 1).padStart(2, "0") + " / " + String(n).padStart(2, "0");
    $("#herbKo").textContent = HERBS[current].ko;
    $("#herbName").textContent = HERBS[current].en;
    $("#herbDesc").textContent = HERBS[current].desc;
    $("#herbGo").href = "create.html?b=" + HERBS[current].id;
  };
  $("#prev").addEventListener("click", () => go(current - 1));
  $("#next").addEventListener("click", () => go(current + 1));
  go(0);

  /* ───── 책 언어 탭 ───── */
  $$("#tabs button").forEach((btn) => btn.addEventListener("click", () => {
    $$("#tabs button").forEach((b) => b.classList.toggle("is-on", b === btn));
    $$(".story").forEach((s) => (s.hidden = s.dataset.lang !== btn.dataset.lang));
  }));

  /* ───── 구독 (서버 없음: 화면에서만 완료 표시) ───── */
  $("#subForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#subDone").hidden = false;
    e.target.reset();
  });

  /* ───── 터지는 띠 (캔버스 파티클) ───── */
  const canvas = $("#burst"), ctx = canvas.getContext("2d");
  const sprites = [];
  HERBS.forEach((h) => {
    const img = new Image();
    img.onload = () => sprites.push(img);
    img.src = h.src;
  });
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

  const frame = (t) => {
    const vh = innerHeight, vw = innerWidth, sy = scrollY;
    smooth.mx = lerp(smooth.mx, mouse.nx, 0.06);
    smooth.my = lerp(smooth.my, mouse.ny, 0.06);

    // 첫 화면 식물: 왼쪽 위 묶음은 스크롤보다 조금 빨리 위로 사라지고,
    // 오른쪽 덩굴은 절반 속도로 따라와 처음 세 장면 동안 오른쪽에 머무름
    const page = sy / vh;
    flora.forEach((el, i) => {
      const d = +el.dataset.depth;
      // 오른쪽 덩굴: 화면 2.4장 동안은 아주 천천히 올라가다가, 그 뒤 빠르게 빠져나감
      const hold = vh * 2.4;
      const rise = sy < hold ? sy * 0.12 : hold * 0.12 + (sy - hold) * 1.3;
      const follow = i === 0 ? -sy * 0.25 : sy - rise;
      el.style.transform = `translate(${smooth.mx * d}px, ${follow + smooth.my * d}px) rotate(${Math.sin(page * 0.8 + i) * 3}deg)`;
    });
    topFade.classList.toggle("is-on", sy > vh * 0.6);

    // 첫 화면 요소의 마우스 패럴랙스
    depthEls.forEach((el) => {
      if (el.parentElement.classList.contains("flora")) return;
      const d = +el.dataset.depth;
      el.style.transform = `translate(${smooth.mx * d}px, ${smooth.my * d}px)`;
    });

    // 스크롤 패럴랙스
    speedEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const off = (r.top + r.height / 2 - vh / 2) * +el.dataset.speed;
      const flip = el.classList.contains("flip") ? " scaleX(-1)" : "";
      el.style.transform = `translateY(${off}px) rotate(${Math.sin(off / 300) * 4}deg)${flip}`;
    });

    // 가로로 밀려 들어오는 카드
    slideEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1); // 0 → 1
      const from = +el.dataset.from;
      const x = lerp(from, -from, p); // 오른쪽에서 들어와 왼쪽으로 빠짐
      el.style.transform = `translateX(${x}vw)`;
    });

    // 빨간 새: 문장 장면을 가로질러 날아감
    if (cardinal) {
      const r = cardinal.parentElement.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      const x = lerp(-15, 105, p) * vw / 100;
      const y = Math.sin(p * Math.PI * 3) * 40;
      cardinal.style.transform = `translate(${x}px, ${y}px) rotate(${Math.cos(p * Math.PI * 3) * 10}deg)`;
    }

    // 눈알: 화면 가운데에 가장 가까운 장면의 자리로 이동, 동공은 마우스를 봄
    let best = sections[0], bestDist = Infinity;
    sections.forEach((s) => {
      const r = s.getBoundingClientRect();
      const dist = Math.abs(r.top + r.height / 2 - vh / 2);
      if (dist < bestDist) { bestDist = dist; best = s; }
    });
    let [ex, ey] = best.dataset.eye.split(",").map(Number);
    // 휴대폰: 글자와 겹치지 않게 눈알을 화면 가장자리로
    if (vw < 760) { ex = ex < 50 ? 8 : 92; ey = ey < 50 ? 16 : 84; }
    const bob = Math.sin(t * 0.0015) * 8;
    eyePos.x = lerp(eyePos.x, (ex / 100) * vw, 0.05);
    eyePos.y = lerp(eyePos.y, (ey / 100) * vh + bob, 0.05);
    const half = eye.offsetWidth / 2;
    eye.style.transform = `translate(${eyePos.x - half}px, ${eyePos.y - half}px)`;
    const ang = Math.atan2(mouse.y - eyePos.y, mouse.x - eyePos.x);
    const reach = Math.min(half * 0.28, Math.hypot(mouse.x - eyePos.x, mouse.y - eyePos.y) / 30);
    pupil.style.transform = `translate(${Math.cos(ang) * reach}px, ${Math.sin(ang) * reach}px)`;

    drawRibbon(t);
    drawBurst();
    requestAnimationFrame(frame);
  };

  if (reduceMotion) {
    eye.style.transform = `translate(${eyePos.x - eye.offsetWidth / 2}px, ${eyePos.y - eye.offsetWidth / 2}px)`;
    drawRibbon(0);
  } else {
    requestAnimationFrame(frame);
  }

  addEventListener("resize", () => go(current));
})();
