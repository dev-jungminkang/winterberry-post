/* Winterberry Post — 영문판
   언어: ?lang=en|ko → 저장해 둔 선택 → 영어(기본)
   영어일 때 화면의 한국어 글자를 사전으로 바꾼다. 나중에 생기는 글자도 지켜보며 바꾼다.
   보내는 사람이 쓴 이름·메시지는 건드리지 않는다. */
(() => {
  const WP = (window.WP = window.WP || {});
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "ko") { try { localStorage.setItem("wp-lang", q); } catch (_) {} }
  let saved = null;
  try { saved = localStorage.getItem("wp-lang"); } catch (_) {}
  const lang = q === "en" || q === "ko" ? q : saved || "en"; // 영어가 기본. 한국어는 직접 고른 사람만
  WP.lang = lang;
  document.documentElement.lang = lang;

  const D = {
    // 공통·제목
    "Winterberry Post — 크리스마스 꽃 편지, 무료": "Winterberry Post — Free Christmas Flower Letters",
    "Winterberry Post 처음으로": "Winterberry Post home",
    "크리스마스 꽃 편지, 무료": "Free Christmas flower letters",
    "겨울 꽃을 골라 꽃다발을 묶고, 한 줄 마음을 적어 링크 하나로 보내는 크리스마스 꽃 편지. 무료입니다.": "Pick winter flowers, tie a bouquet, write one line from the heart, and send it as a single link. Free.",
    "겨울 꽃다발에 한 줄 마음, 링크 하나로.": "A winter bouquet and one heartfelt line, in a single link.",
    "꽃 편지 쓰기": "Write a flower letter",
    "꽃 편지 쓰기 — Winterberry Post": "Write a flower letter — Winterberry Post",
    "받는 화면 보기": "See what they receive",
    "받는 화면 보기 →": "See what they receive →",
    "꽃 편지": "Flower letters",
    "소재 도감": "Herbarium",
    "겨울 꽃다발에 마음 한 줄": "One heartfelt line in a winter bouquet,",
    "링크로 보내는 크리스마스 꽃 편지": "a Christmas flower letter sent as a link",
    "한 송이씩, 먼저 꽂아 보기": "Try a few stems first",
    "아래 꽃을 누르면 여기에 꽂힙니다": "Tap a flower below to place it here",
    "꽃 고르기": "Pick flowers",
    "최대 5송이": "Up to 5 stems",
    "이어서 꾸미기 →": "Keep arranging →",
    "좌우로 넘기기": "Swipe left or right",
    "이번 겨울에 쓴 소재": "What we used this winter",
    "소재 묶음": "Material groups",
    "이전": "Previous",
    "다음": "Next",
    "이 소재로 만들기 →": "Start with this →",
    "올해 가장 고마웠던 사람에게": "For the person who warmed your year the most,",
    "시들지 않는 꽃 한 다발.": "a bouquet that never wilts.",
    "무료로 꽃 편지 보내기": "Send a flower letter for free",
    "꽃말": "Meaning",
    // 받는 화면
    "꽃 편지 도착 — Winterberry Post": "A flower letter for you — Winterberry Post",
    "꽃 편지 도착": "A flower letter for you",
    "시들지 않는 겨울 꽃 편지. 눌러서 열기.": "A winter flower letter that never wilts. Tap to open.",
    "시들지 않는 겨울 꽃 한 다발. 눌러서 열기.": "A winter bouquet that never wilts. Tap to open.",
    "편지 열기": "Open the letter",
    "봉투를 눌러 열기": "Tap the envelope to open",
    "시들지 않는 꽃입니다. 이 링크로 언제든 다시 열 수 있습니다.": "These flowers never wilt. Open this link again any time.",
    "나도 꽃 편지 보내기": "Send one back",
    "이미지로 저장": "Save as image",
    "다시 열기": "Open again",
    "만드는 중…": "Making…",
    "저장했습니다": "Saved",
    "다시 시도해 주십시오": "Please try again",
    "편지를 열 수 없습니다": "This letter can't be opened",
    "링크가 잘렸을 수 있습니다. 보낸 분께 다시 받아 주십시오.": "The link may be cut off. Please ask the sender for it again.",
    "당신": "You",
    // 만들기 화면
    "작품 고르기": "Choose a style",
    "그릇 준비": "Pick a vessel",
    "꽃 편지 완성": "Your flower letter is ready",
    "마음 적기": "Write your note",
    "받는 사람": "To",
    "보내는 사람": "From",
    "메시지": "Message",
    "예: 지혜": "e.g. Jamie",
    "예: 정민": "e.g. Alex",
    "마음 한 줄이 필요합니다.": "Write at least one line.",
    "편지지 고르기": "Choose paper",
    "미리보기": "Preview",
    "미리 열어 보기": "Preview as recipient",
    "편지 링크": "Letter link",
    "편지 링크 만들기": "Create letter link",
    "완성하기 →": "Finish →",
    "복사": "Copy",
    "복사됨": "Copied",
    "공유하기": "Share",
    "계속 고치기": "Keep editing",
    "소재를 하나 이상 골라야 합니다.": "Pick at least one material.",
    "레이어": "Layers",
    "✦ 자동 배치": "✦ Auto arrange",
    "자동 배치": "Auto arrange",
    "좌우 반전": "Flip horizontally",
    "상하 반전": "Flip vertically",
    "맨 앞": "Front",
    "맨 뒤": "Back",
    "한 층 앞으로": "Bring forward",
    "한 층 뒤로": "Send backward",
    "왼쪽으로 기울이기": "Tilt left",
    "오른쪽으로 기울이기": "Tilt right",
    "고른 소재 빼기": "Remove selected",
    "고른 소재의 각도": "Angle of selected",
    "고른 소재의 크기": "Size of selected",
    "각도": "Angle",
    "크기": "Size",
    "배치 처음대로": "Reset layout",
    "구성 모두 비우기": "Clear all",
    "한 번 더 누르면 비웁니다": "Tap again to clear",
    "같은 꽃 하나 더": "One more of this",
    "하나 더": "One more",
    "하나 빼기": "One less",
    "이 꽃 빼기": "Remove this flower",
    "전체": "All",
    "개": "",
    "송이": " stems",
    "Merry Christmas!": "Merry Christmas!",
    "해피 홀리데이!": "Happy holidays!",
    "올해도 고마웠어!": "Thank you for this year!",
    "새해 복 많이 받아!": "Happy New Year!",
    // 작품·역할·분류
    "꽃다발": "Bouquet", "화병": "Vase", "센터피스": "Centerpiece", "리스": "Wreath", "꽃만": "Flowers only",
    "그릇": "Vessel", "포장": "Wrap", "리본": "Ribbon", "묶음 장식": "Tie", "마무리": "Finishing", "리스 틀": "Wreath frame", "화분": "Pot",
    "리본이나 방울로 마무리.": "Finish with a ribbon or bells.",
    "그린": "Greenery", "그리너리": "Greenery", "메인 꽃": "Focal", "서브 꽃": "Secondary", "필러": "Filler", "포인트": "Accent",
    "잎과 가지로 전체 모양부터.": "Shape it first with leaves and branches.",
    "가장 큰 꽃, 가운데 높이.": "The biggest bloom, high in the middle.",
    "메인 곁을 받치는 중간 꽃.": "Mid-size flowers that support the focal.",
    "작은 꽃으로 빈틈 채우기.": "Fill the gaps with small flowers.",
    "열매·건조 소재·장식으로 포인트.": "Add berries, dried bits and ornaments.",
    "꽃": "Flowers", "잎·가지": "Leaves & branches", "열매·건조": "Berries & dried", "장식": "Ornaments",
    "없음": "None",
    // 편지지
    "와인": "Wine", "아이보리": "Ivory", "솔잎": "Pine", "블랙": "Black", "실버": "Silver", "골드": "Gold", "양피지": "Vellum",
    // 포장·그릇·리본
    "블랙 포장지": "Black wrap", "버건디 포장지": "Burgundy wrap", "크래프트지": "Kraft paper", "한지": "Hanji paper", "셀로판": "Cellophane", "빈티지 프린트지": "Vintage print paper",
    "벨벳 리본": "Velvet ribbon", "체크 리본": "Tartan ribbon", "금색 방울": "Gold bells",
    "블랙 롱 리본": "Long black ribbon", "버건디 롱 리본": "Long burgundy ribbon", "레드 롱 리본": "Long red ribbon", "화이트 롱 리본": "Long white ribbon", "실버 롱 리본": "Long silver ribbon",
    "유리 화병": "Glass vase", "블랙 롱 화병": "Tall black vase", "하얀 롱 화병": "Tall white vase", "유리 실린더": "Glass cylinder", "크리스탈 컷 화병": "Cut-crystal vase",
    "버건디 유광 병": "Glossy burgundy bottle", "앰버 유리병": "Amber glass bottle", "초록 유리병": "Green glass bottle", "밀크 글라스": "Milk glass", "머큐리 글라스": "Mercury glass", "법랑 물뿌리개": "Enamel watering can",
    "토분": "Terracotta pot", "빨간 화분": "Red pot", "하얀 화분": "White pot", "골드 화분": "Gold pot", "테라코타 항아리": "Terracotta urn",
    "실버 콤포트 볼": "Silver compote bowl", "크림 원형 볼": "Cream round bowl", "블랙 원형 접시": "Black round dish", "조개 볼": "Shell bowl", "긴 나무 트레이": "Long wooden tray",
    "나무 상자": "Wooden crate", "라탄 바구니": "Rattan basket", "손잡이 바구니": "Handle basket", "플라워 박스": "Flower box", "덩굴 틀": "Vine frame",
    // 소재 이름
    "안스리움": "Anthurium", "포인세티아": "Poinsettia", "버건디 동백": "Burgundy camellia", "버건디 장미": "Burgundy rose", "흰 라넌큘러스": "White ranunculus",
    "버건디 다알리아": "Burgundy dahlia", "버건디 튤립": "Burgundy tulip", "피치 장미": "Peach rose", "스프레이 장미": "Spray rose", "아마릴리스": "Amaryllis",
    "크리스마스 로즈": "Christmas rose", "수국": "Hydrangea", "킹 프로테아": "King protea", "심비디움": "Cymbidium", "카네이션": "Carnation", "아네모네": "Anemone",
    "히아신스": "Hyacinth", "수선화": "Paperwhite", "스카비오사": "Scabiosa", "거베라": "Gerbera", "크리스마스 선인장": "Christmas cactus", "아마란서스": "Amaranthus",
    "천일홍": "Globe amaranth", "왁스플라워": "Waxflower", "안개꽃": "Baby's breath", "라이스플라워": "Rice flower", "토끼꼬리풀": "Bunny tails", "밀 이삭": "Wheat",
    "노블 전나무": "Noble fir", "편백": "Hinoki", "삼나무": "Cedar", "향나무": "Juniper", "소나무 가지": "Pine branch", "블루 아이스": "Blue Ice cypress",
    "유칼립투스": "Eucalyptus", "니콜리 유칼립투스": "Nicholii eucalyptus", "블랙잭 유칼립투스": "Blackjack eucalyptus", "은사철": "Dusty miller", "올리브": "Olive",
    "레몬잎": "Salal", "레더리프": "Leatherleaf", "아스파라거스 펀": "Asparagus fern", "루스커스": "Ruscus", "스마일락스": "Smilax", "아이비": "Ivy",
    "호랑가시나무": "Holly", "겨우살이": "Mistletoe", "버들강아지": "Pussy willow", "자작나무": "Birch",
    "낙상홍": "Winterberry", "남천 열매": "Nandina berries", "찔레 열매": "Rose hips", "피라칸타": "Pyracantha", "꽃사과": "Crabapple", "석류": "Pomegranate",
    "망개 덩굴": "Smilax berries", "유칼립투스 열매": "Eucalyptus pods", "실버 브루니아": "Silver brunia", "목화": "Cotton", "솔방울": "Pinecone", "금은 솔방울": "Gilded pinecone",
    "도토리": "Acorns", "연밥": "Lotus pod", "말린 오렌지": "Dried orange", "시나몬 스틱": "Cinnamon sticks", "팔각": "Star anise",
    "오너먼트": "Ornaments", "금별": "Gold star", "눈송이": "Snowflake", "캔디케인": "Candy cane", "진저브레드": "Gingerbread", "양말": "Stocking",
    "선물 상자": "Gift box", "초": "Candle", "블랙 트러프": "Black truffle", "크림 트러프": "Cream truffle", "화이트 트러프": "White truffle",
    // 꽃말
    "가정의 행복": "Happiness at home", "가족에 대한 그리움": "Missing family", "감사": "Gratitude", "강한 인내심": "Great patience", "겸손한 사랑": "Humble love",
    "귀부인": "Elegance", "기대, 진실": "Hope, truth", "깊은 사랑과 존경": "Deep love and respect", "누구보다 그대를 사랑합니다": "I love you more than anyone",
    "눈부신 아름다움": "Dazzling beauty", "당신을 기다립니다": "I'm waiting for you", "맑은 마음": "A clear heart", "매력": "Charm", "명랑": "Cheer",
    "변치 않는 사랑": "Unchanging love", "불로장수": "Long life", "불타는 마음": "A burning heart", "사랑의 고백": "A confession of love", "사랑의 맹세": "A vow of love",
    "수줍음": "Shyness", "시들지 않는 사랑": "Love that never fades", "신비": "Mystery", "아름다운 눈동자": "Beautiful eyes", "알알이 영근 사랑": "Love in every berry",
    "어머니의 사랑": "A mother's love", "열렬한 사랑": "Passionate love", "온화": "Gentleness", "용기, 변화": "Courage, change", "원숙한 아름다움": "Mature beauty",
    "이루지 못한 사랑": "Unfulfilled love", "자존심": "Pride", "장난, 불굴의 정신": "Mischief, an unbreakable spirit", "전화위복": "A blessing in disguise",
    "진심": "Sincerity", "청결, 신성": "Purity, holiness", "추억": "Memories", "축복, 축하": "Blessing, celebration", "친절, 자유": "Kindness, freedom",
    "평화": "Peace", "풍요": "Abundance",
    // 소재 설명
    "가는 덩굴에 작은 하트 잎이 줄지어 납니다. 식탁 위로 길게 흘립니다.": "Tiny heart-shaped leaves line a thin vine. Let it trail across the table.",
    "가는 잎이 층층이 퍼집니다. 가장 먼저 마르니 마지막에 꽂습니다.": "Fine leaves spread in layers. It dries first, so add it last.",
    "가늘고 은빛 도는 잎입니다. 평화를 뜻합니다.": "Slender, silvery leaves. A sign of peace.",
    "가장 익숙한 마음의 꽃입니다. 겨울 다발엔 한두 송이면 충분합니다.": "The most familiar flower of the heart. One or two is enough in a winter bunch.",
    "가지 끝마다 은색 구슬이 달립니다. 그린 사이에서 반짝입니다.": "Silver beads tip every branch and sparkle among the greens.",
    "가지에 은빛 솜털 눈이 맺힙니다. 봄을 가장 먼저 알립니다.": "Soft silver buds on bare branches. The first sign of spring.",
    "갈색 껍질 위로 하얀 솜이 터집니다. 눈 쌓인 가지 같습니다.": "White fluff bursts from brown husks, like snow on a branch.",
    "같은 모양이 하나도 없는 여섯 갈래 눈 결정입니다.": "A six-pointed snow crystal. No two are alike.",
    "겨울 선물로 사랑받는 난초입니다. 오래갑니다.": "An orchid loved as a winter gift. It lasts a long time.",
    "겨울 저녁을 밝히는 작은 불빛입니다. 꽃 근처에선 불을 조심합니다.": "A small light for winter evenings. Mind the flame near flowers.",
    "굵은 줄기 끝에 큰 꽃이 두세 송이 핍니다. 한 줄기로 주인공이 됩니다.": "Two or three large blooms crown a thick stem. One stem steals the show.",
    "금색과 은색을 입힌 솔방울입니다. 반짝임을 더합니다.": "Pinecones dipped in gold and silver. They add a little shine.",
    "길게 늘어지는 덩굴잎입니다. 다발 가장자리에 흐르듯 걸칩니다.": "Long trailing leaves that drape over the edge of a bunch.",
    "꽂은 뒤에도 자라며 고개를 돌립니다.": "Keeps growing after you place it, turning its head.",
    "꽃집에서 가장 흔한 고사리 잎입니다. 오래가고 어디에나 어울립니다.": "The florist's everyday fern. Long-lasting and goes with anything.",
    "눈 속에 피는 겨울 꽃입니다. 꽃송이째 떨어집니다.": "A winter flower that blooms in the snow and falls whole.",
    "다른 나무에 기대 자라는 겨울 가지입니다. 그 아래서 입맞춤하는 풍습이 있습니다.": "A winter sprig that grows on other trees. Tradition says to kiss beneath it.",
    "동그란 진홍 꽃입니다. 말려도 색이 그대로입니다.": "Round crimson blooms that keep their color when dried.",
    "둥글고 넓은 잎이 겹겹이 납니다. 그릇을 넓게 덮는 기본 그린입니다.": "Broad round leaves in layers. The basic green for covering a vessel.",
    "리스와 스웨그에 질감을 더합니다. 와이어로 감아 고정합니다.": "Adds texture to wreaths and swags. Wire it in place.",
    "마디 끝에 와인빛 꽃이 매달립니다. 크리스마스 무렵에 핍니다.": "Wine-colored blooms hang from each segment, right around Christmas.",
    "바늘꽂이 같은 동그란 꽃입니다. 가는 줄기가 움직임을 더합니다.": "Round pincushion blooms on fine stems that add movement.",
    "버들처럼 가늘고 긴 은빛 잎입니다. 가장 부드러운 그린입니다.": "Long, willow-thin silver leaves. The softest green.",
    "별 모양 꽃이 줄기를 따라 빽빽합니다. 향이 방을 채웁니다.": "Star-shaped florets crowd the stem. The scent fills a room.",
    "부드럽게 늘어지는 잎입니다. 숲 향이 진합니다.": "Softly drooping needles with a deep forest scent.",
    "부드럽고 빽빽한 청록 전나무입니다. 센터피스의 대표 바탕입니다.": "Soft, dense blue-green fir. The classic base for a centerpiece.",
    "붉은 알이 가득한 열매입니다. 풍성함과 행운을 뜻합니다.": "A fruit packed with red seeds. A sign of plenty and luck.",
    "비늘잎이 부채처럼 겹칩니다. 은은한 나무 향이 납니다.": "Scale-like leaves fan out in layers, with a soft woody scent.",
    "빨간 열매가 송이송이 달린 청미래덩굴입니다. 한국 겨울 장식의 단골입니다.": "A vine heavy with red berry clusters. A Korean winter favorite.",
    "빨강, 금색, 초록 유리 방울입니다. 빛을 받아 반짝입니다.": "Red, gold and green glass baubles that catch the light.",
    "버건디 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다.": "A long burgundy velvet ribbon with tails trailing below the knot.",
    "빨간 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다.": "A long red velvet ribbon with tails trailing below the knot.",
    "검정 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다.": "A long black velvet ribbon with tails trailing below the knot.",
    "하얀 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다.": "A long white velvet ribbon with tails trailing below the knot.",
    "은빛 벨벳 롱 리본입니다. 매듭 아래로 꼬리가 길게 늘어집니다.": "A long silver velvet ribbon with tails trailing below the knot.",
    "와인빛 벨벳 매듭입니다. 여러 개를 달아 가지 끝마다 묶어도 좋습니다.": "A wine-red velvet bow. Add a few and tie one to each branch tip.",
    "빨강과 초록 체크 매듭입니다. 가장 크리스마스다운 무늬입니다.": "A red and green tartan bow. The most Christmas of patterns.",
    "산타가 선물을 넣는 빨간 양말입니다.": "The red stocking Santa fills with gifts.",
    "살구빛 장미입니다. 빨강 사이에 온기를 더합니다.": "An apricot rose that adds warmth among the reds.",
    "생강과 계피로 구운 사람 모양 쿠키입니다.": "A gingerbread person baked with ginger and cinnamon.",
    "서리 내린 듯한 은청색 측백 가지입니다.": "Frosty silver-blue cypress sprigs.",
    "세 개를 끈으로 묶어 꽂습니다. 따뜻한 향이 납니다.": "Tie three together with string. They smell warm.",
    "솜털 덮인 은빛 잎입니다. 강한 빨강을 차분하게 눌러 줍니다.": "Felted silver leaves that calm down strong reds.",
    "쌀알 같은 작은 꽃이 뭉쳐 핍니다. 가장 섬세한 채움 꽃입니다.": "Rice-grain florets in clusters. The most delicate filler.",
    "얇게 썰어 말린 오렌지입니다. 빛이 비치는 호박색에 귤 향이 남습니다.": "Thin dried orange slices, amber in the light, still smelling of citrus.",
    "얇은 꽃잎이 수십 겹 겹칩니다. 붉은 꽃 옆에서 다발을 밝힙니다.": "Dozens of thin petal layers that brighten a bunch beside red flowers.",
    "여덟 갈래 별 모양 향신료입니다. 작은 별 장식처럼 씁니다.": "An eight-pointed spice. Use it like a tiny star.",
    "연꽃이 지고 남은 씨방입니다. 건조 다발의 포인트가 됩니다.": "The seed head left after a lotus blooms. A striking dried accent.",
    "와인빛 꽃잎이 겹겹이 말려 있습니다. 깊고 진한 메인 꽃입니다.": "Wine-colored petals curled in layers. A deep, rich focal flower.",
    "와인빛 별은 꽃잎이 아닌 잎입니다. 진짜 꽃은 가운데 노란 알갱이입니다.": "The wine-red star is leaves, not petals. The real flowers are the yellow beads in the middle.",
    "와인빛 하트는 꽃잎이 아닌 포엽입니다. 생화 중에서도 오래갑니다.": "The wine-red heart is a bract, not a petal. One of the longest-lasting fresh flowers.",
    "왕관처럼 큰 꽃입니다. 하나로 시선이 모입니다.": "A crown-like bloom. One is all eyes need.",
    "윤기 나는 뾰족한 잎과 빨간 열매. 가장 크리스마스다운 초록입니다.": "Glossy spiky leaves and red berries. The most Christmas of greens.",
    "은빛 회녹색이 빨강과 초록을 잇습니다. 말라도 모양이 그대로입니다.": "Silvery gray-green bridges red and green, and keeps its shape when dried.",
    "잎 없이 빨간 열매만 달린 겨울 가지입니다. 물에서 2~3주, 말라도 예쁩니다.": "Bare winter branches covered in red berries. Two to three weeks in water, lovely dried too.",
    "작고 동그란 빨간 사과입니다. 겨울 내내 가지에 매달립니다.": "Small round red apples that hang on all winter.",
    "작고 동그란 잎이 줄기를 따라 빽빽합니다. 빈틈을 은은하게 채웁니다.": "Small round leaves packed along the stem. A quiet gap-filler.",
    "작고 윤기 나는 잎이 줄지어 납니다. 물 없이도 오래 버팁니다.": "Rows of small glossy leaves. Lasts long even without water.",
    "작은 별 모양 꽃이 빽빽합니다. 빈틈을 사랑스럽게 채웁니다.": "Dense little star-shaped flowers that fill gaps sweetly.",
    "작은 빨간 열매가 송이로 늘어집니다. 잎도 겨울엔 붉어집니다.": "Clusters of small red berries. The leaves turn red in winter too.",
    "작은 주황 열매가 가지를 덮습니다. 겨울 정원의 색입니다.": "Small orange berries cover the branches. The color of a winter garden.",
    "작은 흰 꽃이 구름처럼 모입니다. 빈 곳을 부드럽게 채웁니다.": "Tiny white flowers gather like a cloud and soften empty spaces.",
    "장미가 지고 남은 주황 열매입니다. 말려도 색이 오래갑니다.": "Orange fruit left after the rose. The color lasts when dried.",
    "주름진 꽃잎이 풍성합니다. 버건디는 깊은 고마움을 뜻합니다.": "Full, ruffled petals. Burgundy means deep gratitude.",
    "지팡이 모양 박하 사탕입니다. 걸면 바로 크리스마스입니다.": "A peppermint cane. Hang one and it's Christmas.",
    "진홍 꽃이 꼬리처럼 늘어집니다. 가장자리에 드라마를 더합니다.": "Crimson tassels that trail down and add drama to the edge.",
    "짧은 바늘잎이 소복합니다. 오래 두어도 향과 색이 남습니다.": "Short, plush needles that keep their scent and color for a long time.",
    "참나무 가지의 도토리 한 쌍입니다. 숲에서 주운 듯합니다.": "A pair of acorns on an oak twig, as if picked up in the woods.",
    "초록 포장지에 빨간 리본. 꽃 옆의 작은 선물입니다.": "Green paper and a red ribbon. A little gift beside the flowers.",
    "토끼 꼬리 같은 보송한 이삭입니다. 말려도 모양이 그대로입니다.": "Fluffy heads like bunny tails that keep their shape when dried.",
    "트리 꼭대기에 올리는 별입니다. 동방박사를 이끈 별을 뜻합니다.": "The star for the top of the tree, after the star that led the Magi.",
    "푸른 비늘잎에 파란 열매가 맺힙니다. 상쾌한 숲 향이 납니다.": "Blue berries on blue-green scales, with a fresh forest scent.",
    "풍요를 뜻하는 금빛 이삭입니다.": "Golden ears of wheat for abundance.",
    "한 송이로 그릇을 채우는 큰 꽃입니다. 겨울엔 앤틱 그린빛입니다.": "One big bloom fills a vessel. Antique green in winter.",
    "한 줄기에 작은 장미가 여러 송이 달립니다. 메인 꽃 사이를 잇습니다.": "Several small roses on one stem, linking the focal flowers.",
    "한겨울 실내에 피는 작은 흰 수선화입니다. 향이 좋습니다.": "Small white narcissus that blooms indoors in deep winter. Lovely scent.",
    "한겨울에 고개 숙여 피는 헬레보어입니다. 크림색 꽃잎 끝이 분홍빛입니다.": "A hellebore that blooms head-down in midwinter, cream petals tipped pink.",
    "활짝 핀 동그란 꽃입니다. 보는 사람까지 밝아집니다.": "A wide-open round flower that brightens whoever sees it.",
    "흰 껍질에 검은 줄무늬가 있는 가지입니다. 눈 덮인 숲을 닮았습니다.": "White bark with black stripes, like a snowy forest.",
    "흰 꽃잎에 까만 눈동자가 있습니다. 또렷한 대비로 중심이 됩니다.": "White petals around a black eye. Its sharp contrast draws the center.",
  };

  // 숫자가 들어간 문구
  const RULES = [
    [/^(\d+) \/ (\d+)송이$/, (m) => `${m[1]} / ${m[2]} stems`],
    [/^최대 (\d+)송이$/, (m) => `Up to ${m[1]} stems`],
    [/^(\d+)송이$/, (m) => `${m[1]} stems`],
    [/^(\d+)개$/, (m) => m[1]],
    [/^꽃말 · (.+)$/, (m) => "Meaning · " + (D[m[1]] || m[1])],
    [/^(.+)님, 꽃 편지 도착$/, (m) => `A flower letter for ${m[1]}`],
  ];
  const tr = (t) => {
    const k = t.trim();
    if (!k || !/[가-힣]/.test(k)) return null;
    let v = D[k];
    if (v == null) for (const [re, f] of RULES) { const m = k.match(re); if (m) { v = f(m); break; } }
    return v == null ? null : t.replace(k, v);
  };
  WP.t = (s) => (lang === "en" ? tr(s) ?? s : s);
  if (lang !== "en") return;

  // 보낸 사람이 쓴 글자·입력칸은 그대로 둔다
  const KEEP = "#oTo, #oMsg, #oFrom, #aTo, #pTo, #pMsg, #pFrom, .note__msg, .note__from, .note__to b, input, textarea, script, style, [data-keep]";
  const ATTRS = ["placeholder", "aria-label", "title", "alt", "content"];
  const doNode = (n) => {
    if (n.nodeType === 3) {
      const p = n.parentElement;
      if (!p || p.closest(KEEP)) return;
      const v = tr(n.nodeValue);
      if (v != null && v !== n.nodeValue) n.nodeValue = v;
    } else if (n.nodeType === 1) {
      if (n.matches("input, textarea, meta")) ATTRS.forEach((a) => { const o = n.getAttribute(a); const v = o && tr(o); if (v != null && v !== o) n.setAttribute(a, v); });
      if (n.closest(KEEP) && !n.matches("input, textarea")) return;
      ATTRS.forEach((a) => { if (!n.hasAttribute(a)) return; const o = n.getAttribute(a); const v = tr(o); if (v != null && v !== o) n.setAttribute(a, v); });
      const w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let c; while ((c = w.nextNode())) if (c !== n) doNode1(c);
    }
  };
  const doNode1 = (c) => {
    if (c.nodeType === 3) return doNode(c);
    if (c.matches("input, textarea")) { ATTRS.forEach((a) => { const o = c.getAttribute(a); const v = o && tr(o); if (v != null && v !== o) c.setAttribute(a, v); }); return; }
    if (c.closest(KEEP)) return;
    ATTRS.forEach((a) => { if (!c.hasAttribute(a)) return; const o = c.getAttribute(a); const v = tr(o); if (v != null && v !== o) c.setAttribute(a, v); });
  };
  const run = () => {
    const tt = tr(document.title); if (tt) document.title = tt;
    document.querySelectorAll("meta[name=description], meta[property^='og:']").forEach((m) => doNode(m));
    doNode(document.body);
    new MutationObserver((list) => {
      for (const r of list) {
        if (r.type === "characterData") doNode(r.target);
        else if (r.type === "attributes") doNode1(r.target);
        else r.addedNodes.forEach((n) => doNode(n));
      }
      const t2 = tr(document.title); if (t2) document.title = t2;
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", run) : run();
})();

/* 언어 바꾸기 버튼: 오른쪽 위 */
(() => {
  const go = () => {
    const en = (window.WP && WP.lang) === "en";
    const a = document.createElement("a");
    a.className = "lang-switch"; a.setAttribute("data-keep", "");
    const u = new URL(location.href); u.searchParams.set("lang", en ? "ko" : "en");
    a.href = u.search + u.hash; a.textContent = en ? "한국어" : "EN"; // 상대 주소: 하위 경로에서도 같은 페이지
    a.setAttribute("aria-label", en ? "한국어로 보기" : "View in English");
    const st = document.createElement("style");
    st.textContent = ".lang-switch{position:fixed;z-index:60;top:calc(14px + env(safe-area-inset-top));right:max(14px,4vw);transform:translateY(46px);font:500 11px/1 Archivo,Pretendard,sans-serif;letter-spacing:.14em;color:rgba(244,239,230,.6);text-decoration:none;padding:8px 4px}.lang-switch:hover{color:#f4efe6}.lang-switch--bar{position:static;transform:none;padding:10px 4px}.topbar__right{justify-self:end;position:relative;margin-top:12px}.lang-switch--top{position:absolute;top:100%;right:0;transform:none;padding:8px 18px 6px 8px}@media (max-width:760px){.topbar__right{margin-top:0}.lang-switch--top{padding-right:14px}}";
    document.head.appendChild(st);
    // 만들기·받는 화면은 위쪽 바 오른쪽 칸에 넣는다(내용을 가리지 않게)
    const slot = document.querySelector("header.bar .bar__right");
    const menuBtn = document.querySelector("header.topbar #menuBtn");
    if (slot) { a.classList.add("lang-switch--bar"); slot.appendChild(a); }
    else if (menuBtn) {
      // 홈: MENU 바로 아래, 글자 오른쪽 끝을 MENU 글자와 맞춘다
      const wrap = document.createElement("div"); wrap.className = "topbar__right";
      menuBtn.replaceWith(wrap); wrap.append(menuBtn, a); a.classList.add("lang-switch--top");
      // 버튼 안쪽 여백은 화면 폭마다 다르므로 그대로 읽어 온다
      const pad = () => { a.style.paddingRight = getComputedStyle(menuBtn).paddingRight; };
      pad(); addEventListener("resize", pad);
    } else document.body.appendChild(a);
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", go) : go();
})();
