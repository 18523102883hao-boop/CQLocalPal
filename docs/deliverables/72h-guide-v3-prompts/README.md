# 《72小时重庆生存指南》v3 · 剩余 6 页生图提示词包（Gemini / ChatGPT 通用）

本目录存放 **《72小时重庆生存指南》v3（Monocle × Studio Muti 暖阳明黄现代风，3:4 竖版）** 尚未生成的剩余 **6 页（P06、P07、P08、P10、P11、P12）** 完整生图提示词，以及用于锁定画风与主角一致性的参考图：

- **母图（必传参考图）**：[`s1.png`](./s1.png)
- **已完成 6 页进度总览（可选参考图，帮模型一眼看懂全套一致性）**：[`progress-6pages.png`](./progress-6pages.png)

---

## 一、30 秒上手步骤（Gemini / ChatGPT 网页版通用）

1. 打开 **Gemini** 或 **ChatGPT**，先上传本目录里的 **`s1.png`** 作为参考图（支持多图时可同时上传 `progress-6pages.png`）。
2. **每次只发 1 页**，把下方对应页面的英文 Prompt 代码块完整复制发送（确保生成 **3:4 竖版图片**）。
3. 看到满意的图片后，下载并分别命名为：
   - **`s6.png`**（Page 06）
   - **`s7.png`**（Page 07）
   - **`s8.png`**（Page 08）
   - **`s10.png`**（Page 10）
   - **`s11.png`**（Page 11）
   - **`s12.png`**（Page 12）
   *(下载为 `.jpg` 格式也完全没问题，`oil-slide` 脚本原生兼容)*

> **小提示**：如果外部模型把 **P11（大字中文指路卡）** 里的一两个汉字画得不够端正，**完全不用反复重画**！只要构图、配色和小熊猫角色满意就行——回来做 `oil-slide` 可编辑 `.pptx` 还原时，我会把所有文字和汉字全部替换成 100% 精准的系统真字体。

---

## 二、剩余 6 页逐字生图 Prompt（直接复制使用）

### 1. Page 06 → 保存为 `s6.png`（Day 2：山城步道、长江索道、¥2 跨江轮渡与南山）

```text
Using the attached s1.png strictly as the style and character master reference, generate a 3:4 vertical portrait travel guidebook inner page (Page 06).

STYLE & CONSISTENCY LOCK (match s1.png):
- Keep the exact Monocle × Studio Muti mid-century flat textured editorial illustration style, fine matte screenprint paper grain, Swiss geometric sans-serif typography, and the exact same friendly Panda Prince mascot (round-eared black-and-white panda with two tiny curved antennae on top of its head and bright four-point starry smiling eyes).
- Completely redesign the layout and camera angle for this inner page — DO NOT copy the cover layout.
- Palette: Warm sunlit butter-cream paper background (#FCF8EC) for crisp mobile readability, accented with sunshine yellow (#F7D560), emerald-jade green (#1E7E72), sky blue (#5BA4D9), coral red (#E6583A), and deep ocean-teal (#15323B) typography. ZERO heavy black blocks, ZERO dark gloom, ZERO glossy 3D plastic.

CAMERA LENS & ACTIVE SCENE (vertical architectural elevation strip along the right side / bottom-right):
A playful vertical Chongqing adventure cutaway: leafy emerald hillside stairs descending from Shancheng Trail into Shibati, connecting to a cheerful coral-red Yangtze cable car crossing sky-blue river waves with a tiny white ¥2 commuter ferry below, leading up to Nanshan viewpoint, with Panda Prince peeking excitedly from the cable car window.

EXACT TEXT TO RENDER VERBATIM (clean left & upper layout on warm butter-cream paper, crisp deep ocean-teal #15323B Swiss sans typography, exact spelling, each line appears ONLY once, NO extra gibberish):
- Top kicker: DAY 02 · GO VERTICAL · 06
- Main title: STAIRS, SKY & RIVER
- Subtitle: One hill, one sky-bus, one ¥2 river ferry, one unforgettable sunset.
- 5-step vertical timeline:
  09:00 · Shancheng Trail → Shibati — Walk downhill; zero ticket.
  12:30 · Alley Xiaomian — ¥12–25 on plastic stools.
  14:00 · Yangtze Cableway — Ride ONE way (¥30); skip if queue >45m.
  15:30 · Xiabaoli & ¥2 River Ferry — River cafés + China's cheapest cruise.
  18:30 · Nanshan One Tree — Sunset panorama (skip in heavy fog).
- Highlight callout: Secret Lifts: Kuixinglou 22F · Hongyadong 11F · Liziba Exit 2 Lift.
- Tiny footer: cqbuddy.com
```

---

### 2. Page 07 → 保存为 `s7.png`（Day 3：双结局 — 动物园看熊猫/28°C 活水馆 vs 武隆/金山湖溪降）

```text
Using the attached s1.png strictly as the style and character master reference, generate a 3:4 vertical portrait travel guidebook inner page (Page 07).

STYLE & CONSISTENCY LOCK (match s1.png):
- Keep the exact Monocle × Studio Muti mid-century flat textured editorial illustration style, fine matte screenprint paper grain, Swiss geometric sans-serif typography, and the exact same friendly Panda Prince mascot (two tiny curved antennae on top of its head and bright four-point starry smiling eyes).
- Completely redesign the layout and camera angle for this inner page — DO NOT copy the cover layout.
- Palette: Warm sunlit butter-cream paper background (#FCF8EC), accented with sunshine yellow (#F7D560), emerald-jade green (#1E7E72), sky blue (#5BA4D9), coral red (#E6583A), and deep ocean-teal (#15323B) typography. ZERO heavy black blocks, ZERO dark gloom, ZERO glossy 3D.

CAMERA LENS & ACTIVE SCENE (split side-by-side two-archway diorama across the lower 45% of the page):
Two cheerful colorful rounded archways side by side: inside the LEFT arch, a sunny bamboo grove with a cute giant panda munching bamboo next to bright turquoise water-park waves; inside the RIGHT arch, dramatic emerald-green limestone arches of Wulong Natural Bridges with a tiny river canyoning explorer in a coral life vest. Panda Prince stands playfully between the two arches scratching its head choosing which door to take.

EXACT TEXT TO RENDER VERBATIM (clean upper half with two crisp columns on warm butter-cream paper, sharp deep ocean-teal #15323B Swiss sans typography, exact spelling, each line appears ONLY once, NO extra gibberish):
- Top kicker: DAY 03 · CHOOSE YOUR ENDING · 07
- Main title: TWO PERFECT DOORS
- Subtitle: Easy city joy or jaw-dropping karst drama — neither choice is wrong.
- Left column (OPTION A · EASY & FAMILY):
  09:00 Chongqing Zoo (¥25) — Pandas eat at 09:30!
  14:00 28°C Water Park, Ciqikou or Three Gorges Museum (closed Mon, bring passport).
  Best for: kids, tired knees, rain, early flights.
- Right column (OPTION B · WILD NATURE):
  07:30 HSR to Wulong — Three Natural Bridges (¥135) + Fairy Mountain.
  Or Jinshan Lake Canyoning (May–Oct) & Dazu Rock Carvings.
  Rule: Book your return bullet train before leaving!
- Tiny footer: cqbuddy.com
```

---

### 3. Page 08 → 保存为 `s8.png`（九宫格火锅 201 + 不吃辣救命方案 · 暖阳明黄高光页）

```text
Using the attached s1.png strictly as the style and character master reference, generate a 3:4 vertical portrait travel guidebook hero inner page (Page 08).

STYLE & CONSISTENCY LOCK (match s1.png):
- Keep the exact Monocle × Studio Muti mid-century flat textured editorial illustration style, fine matte screenprint paper grain, Swiss geometric sans-serif typography, and the exact same friendly Panda Prince mascot (two tiny curved antennae on top of its head and bright four-point starry smiling eyes).
- Completely redesign the layout and camera angle for this page — DO NOT copy the cover layout.
- Palette: Full-bleed warm sunshine-yellow matte cardstock background (#F7D560, matching s1.png), with crisp warm-cream card accents (#FCF8EC), tomato-coral chili red (#E6583A), emerald-jade green (#1E7E72), sky blue (#5BA4D9), and deep ocean-teal (#15323B) typography. ZERO dark gloom, ZERO glossy 3D.

CAMERA LENS & ACTIVE SCENE (overhead top-down hero food close-up occupying the middle-right & lower center):
A mouthwatering, ultra-crisp top-down flat-textured illustration of a Chongqing nine-grid (3×3) hotpot cauldron brimming with bubbling coral-red broth, delicate slices in the hot center, meatballs in the middle ring, lotus root and potatoes in the corners, flanked by a tiny sesame-oil dipping bowl and a bowl of iced jelly — chopsticks lifting a slice of tripe while Panda Prince wears a tiny white chef hat beside the pot giving a cheerful thumbs up.

EXACT TEXT TO RENDER VERBATIM (crisp, scannable typography in deep ocean-teal #15323B, exact spelling, each line appears ONLY once, NO extra gibberish):
- Top kicker: EAT LIKE A LOCAL · 08
- Main title: HOTPOT 201: THE NINE-GRID
- Subtitle: Order a split pot on night one. Dip in sesame oil — never drink the broth.
- 3 crisp zone lines:
  CENTER (Rolling Boil · 15 sec): Beef tripe, duck intestine, thin beef.
  MIDDLE (Steady · 1–3 min): Meatballs, tofu skin, crisp celtuce.
  CORNERS (Gentle Simmer · 5 min): Potatoes, lotus root, mushrooms.
- Bottom cream banner: No Chilli? Show: 不要辣 (Zero Chilli) · 不要花椒 (No Numbing) · 少油 (Less Oil). Cool down with Iced Jelly!
- Tiny footer: cqbuddy.com
```

---

### 4. Page 10 → 保存为 `s10.png`（5 秒避坑指南：金西梅、黑车、茶托与 12345 酒店维权）

```text
Using the attached s1.png strictly as the style and character master reference, generate a 3:4 vertical portrait travel guidebook inner page (Page 10).

STYLE & CONSISTENCY LOCK (match s1.png):
- Keep the exact Monocle × Studio Muti mid-century flat textured editorial illustration style, fine matte screenprint paper grain, Swiss geometric sans-serif typography, and the exact same friendly Panda Prince mascot (two tiny curved antennae on top of its head and bright four-point starry smiling eyes).
- Completely redesign the layout and camera angle for this inner page — DO NOT copy the cover layout.
- Palette: Warm sunlit butter-cream paper background (#FCF8EC), accented with sunshine yellow (#F7D560), emerald-jade green (#1E7E72), sky blue (#5BA4D9), coral red (#E6583A), and deep ocean-teal (#15323B) typography. ZERO heavy black blocks, ZERO dark gloom, ZERO glossy 3D.

CAMERA LENS & ACTIVE SCENE (humorous detective character action scene in the bottom-right corner):
A playful, bright Studio Muti illustration of Panda Prince wearing cute round detective glasses and holding a magnifying glass up to a basket of glowing neon-yellow fake "golden plums" (金西梅) and a sketchy coral card reading "¥150 NO METER", with a cheeky knowing smile.

EXACT TEXT TO RENDER VERBATIM (clean, spacious upper two-thirds with 4 crisp scam cards on warm butter-cream paper, sharp deep ocean-teal #15323B Swiss sans typography, exact spelling, each line appears ONLY once, NO extra gibberish):
- Top kicker: SCAM-PROOF GUIDE · 10
- Main title: SPOT THE TRAPS IN 5 SECONDS
- Subtitle: Golden rule: if a stranger initiates the deal, walk away.
- 4 crisp scam cards:
  GOLDEN PLUMS (金西梅): Neon-yellow ¥30 street "fruit" = dyed candy. Buy roasted chestnuts instead.
  FIXED-PRICE TAXI: Say "Dǎ biǎo (打表 — meter)" or exit. Next taxi takes 60 sec.
  TEA & TICKET SCAMS: Never follow strangers upstairs; buy tickets only via Trip.com or official windows.
  HOTEL SAYS "NO FOREIGNERS"? Since 2024 hotels must accept foreign passports. Call 12345 or ping CQ Buddy. Tip: ask for 不临街 (quiet room)!
- Tiny footer: cqbuddy.com
```

---

### 5. Page 11 → 保存为 `s11.png`（截屏即用：大字司机指路卡 + 急救短语卡）

```text
Using the attached s1.png strictly as the style and character master reference, generate a 3:4 vertical portrait travel guidebook utility card page (Page 11).

STYLE & CONSISTENCY LOCK (match s1.png):
- Keep the exact Monocle × Studio Muti mid-century flat textured editorial style, fine matte screenprint paper grain, crisp Swiss sans-serif typography, and the exact same friendly Panda Prince mascot (two tiny curved antennae and starry smiling eyes).
- Palette: Clean warm sunlit butter-cream paper background (#FCF8EC), sunshine yellow (#F7D560) column headers, coral red (#E6583A) emergency strip, and crisp deep ocean-teal (#15323B) typography. Maximum legibility for showing to taxi drivers!

CAMERA LENS & ACTIVE SCENE (minimalist clean utility layout):
A super-clean, high-contrast screenshot-ready reference card. Keep 85% of the page ultra-clean for large readable text; place only a small cheerful Panda Prince in the upper-right corner holding a little pointer sign toward the card below — DO NOT overlap any text.

EXACT TEXT TO RENDER VERBATIM (large, crystal-clear Chinese + English two-column layout, exact spelling, each line appears ONLY once, NO extra gibberish):
- Top kicker: SCREENSHOT THIS PAGE · 11
- Main title: SHOW-THE-DRIVER CARD
- Subtitle: Point at any line — zero pronunciation needed.
- Left column header: PLEASE TAKE ME TO / 请送我到
  解放碑 · Jiefangbei
  洪崖洞 · Hongyadong
  李子坝轻轨站 · Liziba Station
  长江索道 · Yangtze Cableway
  重庆动物园 · Chongqing Zoo
  江北机场 T3 · CKG Airport T3
  重庆西站 · Chongqing West HSR
- Right column header: INSTANT PHRASES
  请打表 · Use the meter
  不要辣 · Zero chilli
  微辣 · Mild spice
  我吃素 · Vegetarian
  洗手间在哪 · Toilet?
  买单 · The bill
- Bottom coral emergency strip: 110 Police · 120 Ambulance · 12345 City Hotline
- Tiny footer: cqbuddy.com
```

---

### 6. Page 12 → 保存为 `s12.png`（私域收尾页：CQ Buddy 真人协助 + 优惠码 + 预留双白框二维码位）

```text
Using the attached s1.png strictly as the style and character master reference, generate a 3:4 vertical portrait travel guidebook finale page (Page 12).

STYLE & CONSISTENCY LOCK (match s1.png):
- Keep the exact Monocle × Studio Muti mid-century flat textured editorial illustration style, fine matte screenprint paper grain, Swiss geometric sans-serif typography, and the exact same friendly Panda Prince mascot (two tiny curved antennae on top of its head and bright four-point starry smiling eyes).
- Palette: Full-bleed warm sunshine-yellow matte cardstock background (#F7D560, matching s1.png), with crisp warm-cream perk box (#FCF8EC), emerald-jade green (#1E7E72), sky blue (#5BA4D9), coral red (#E6583A), and deep ocean-teal (#15323B) typography. ZERO dark gloom, ZERO glossy 3D.

CAMERA LENS & ACTIVE SCENE (sunny riverside farewell in the middle band + two clean EMPTY white square QR placeholders at the bottom):
Across the middle band, a cheerful sunlit Chongqing riverside scene with emerald hills, a sweeping bridge, a tiny white ferry boat on sky-blue water, and Panda Prince waving goodbye happily.
CRITICAL QR INSTRUCTION: At the bottom of the page, place TWO clean, symmetrical, completely BLANK pure-white rounded square boxes side by side — leave the inside of both white squares 100% EMPTY and WHITE (DO NOT draw fake QR code patterns inside them, because real scannable QR codes will be overlaid later). Put crisp small labels directly beneath each empty white square: "FREE TRAVEL KIT" under the left box, and "CQ BUDDY HUB" under the right box.

EXACT TEXT TO RENDER VERBATIM (sharp deep ocean-teal #15323B Swiss sans typography, exact spelling, each line appears ONLY once, NO extra gibberish):
- Top kicker: YOUR LOCAL BACKUP · 12
- Main title: NEED A REAL HUMAN IN CHONGQING?
- Subtitle: A guide gives you the map. CQ Buddy rescues your day when plans break.
- Cream buyer-perk box:
  BUYER CREDIT: Use code GUIDE99 (US$9.90 off) or START5 (US$5 off) on our 72-Hour Local Concierge (from ¥200 / ~US$19–$28 for 1–4 guests)!
- Services line: 72h Remote Concierge · First Night Walk · Non-Spicy Food Tour · Wulong & Dazu · Photo Shoots
- Contact line: cqbuddy.com/en/ · hello@cqbuddy.com · 08:00–24:00 Beijing Time (UTC+8)
- Labels under the two empty white square boxes: FREE TRAVEL KIT  |  CQ BUDDY HUB
```

---

## 三、生完图后如何一键还原为「每个字都能改」的原生 `.pptx`？

1. 把生好的 6 张图直接保存到本地项目目录（或直接发到聊天窗口让我帮你归位）：
   `交付物/2026-11-29-72小时重庆生存指南-v3-oilslide/assets/reference/`（命名 `s6.png`、`s7.png`、`s8.png`、`s10.png`、`s11.png`、`s12.png`）。
2. 回来告诉我「6 张图放好了」，我就会运行 `oil-slide` 阶段二全自动还原链路（**全程零生图额度消耗**）：
   - 自动量测 12 页精准坐标与色值；
   - 用本地脚本 `crop_asset.py` 从纯色/奶油纸底上干净抠出每页手绘插画；
   - 将所有英文标题、正文、时间轴、表格、中文指路卡与真实可扫二维码还原为 **100% 原生可编辑文本/形状**；
   - 一键输出：**可双击改字的 3:4 原生 `.pptx` + 可交互网页 `web/index.html` + 高清满版成品 `PDF` + 12 张高清图集 `images.zip`**！
