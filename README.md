# 4384万分之一 · China College Cards

**[在线抽卡 · Play now](https://cards.mrshitsun.com/)**　[简体中文](#简体中文) · [English](#english)

## 简体中文

向右撕开卡包，抽取一张中国高校学生档案卡。每张卡都有院校、专业、学历、六维属性和命运词条。你可以在校友图鉴里按学校档案的稀有度、学历和收藏状态筛选，也可以把喜欢的卡导出为 PNG。

### 选一个卡包

| 卡包 | 解锁等级 | 抽取范围 |
| --- | --- | --- |
| 在校生基础包 | Lv.1 | 专科、本科、硕士、博士 |
| 高考统招志愿包 | Lv.2 | 专科和本科，本科有机会触发专业调剂 |
| 考研上岸冲刺包 | Lv.4 | 只出硕士 |
| 科研深造限定包 | Lv.6 | 初始权重为硕士 40%、博士 60% |

勾选「Demo 一键解锁全部卡包」即可试用全部主题。基础包 Lv.1 单抽概率为 N 54%、R 34%、SR 10.35%、SSR 1.50%、UR 0.15%。十连前九张若均低于 SR，第十张保底 SR。

卡面使用程序生成的 96 × 54 像素画。撕包时会出现星光，十连结果逐张翻开。系统开启「减少动态效果」后，主要开包动画会自动关闭。

进度保存在当前浏览器的 `localStorage` 中。换设备、换域名或清理浏览器数据前，请先在「存档管理」中导出存档。

### 数据与模拟范围

游戏名称取自约 4,384 万在校生的统计规模。基础包参考《2025 年全国教育事业发展统计公报》，专科、本科、硕士、博士的初始权重分别为 40.29%、49.90%、8.09%、1.72%。

院校名单来自 [roy-tian/cn-universities](https://github.com/roy-tian/cn-universities)（MIT），截至 2026 年 6 月 17 日，包含 1,412 所本科院校和 1,540 所专科院校。游戏选取了 75 个本科专业和 33 个专科专业，并为部分高校单独配置硕博方向。院校与专业组合、研究生培养方向和评级均为游戏模拟，报考请查阅各校当年招生目录。

### 本地运行与部署

在仓库根目录启动静态服务器，然后访问 [本地游戏](http://127.0.0.1:18433/)。

```sh
python3 -m http.server 18433 --bind 127.0.0.1
```

静态版只需将 [index.html](index.html)、[schools-data.js](schools-data.js) 和 [pixel-art.js](pixel-art.js) 放在同一目录，无需构建。若要测试访问计数，使用 Node.js 22.12+ 在仓库根目录运行下方命令，然后访问 [本地 Worker](http://127.0.0.1:18432/)。

```sh
npx wrangler@4.171.1 dev --local --port 18432
```

[worker.js](worker.js) 通过 D1 提供 `/api/visits`。自行部署到 Cloudflare Workers 时，在 [wrangler.jsonc](wrangler.jsonc) 中将 `DB` 绑定到自己的 D1 数据库，并在 Worker 的 `ALLOWED_ORIGINS` 中填写站点来源。

## English

**[Play China College Cards](https://cards.mrshitsun.com/)** · [简体中文](#简体中文)

Drag the seal to the right to reveal a student profile from a college in China. Each card features a school, a field of study, a degree level, six stats, and a set of life events. Filter your collection by rarity, degree level, or favorites, and export any card as a PNG. The game interface is in Simplified Chinese.

### Choose a pack

| Pack | Unlocks at | What you can draw |
| --- | --- | --- |
| Student Life | Lv.1 | Short-cycle, bachelor’s, master’s, and doctoral students |
| College Entrance | Lv.2 | Short-cycle and bachelor’s students, with possible major reassignment for bachelor’s students |
| Master’s Admission | Lv.4 | Master’s students only |
| Research Track | Lv.6 | Starting weights of 40% master’s and 60% doctoral students |

Check **Demo 一键解锁全部卡包** to try all four packs. A single draw from the level 1 Student Life pack has the following odds: N 54%, R 34%, SR 10.35%, SSR 1.50%, and UR 0.15%. If the first nine cards in a ten-pack draw are all below SR, the tenth is guaranteed to be SR.

Each card features procedurally generated 96 × 54 pixel art. Sparks fly as a pack opens, and ten-card draws flip over one at a time. The main reveal effects respect your system’s reduced motion preference.

Progress is stored in your browser’s `localStorage`. Export your save from **存档管理** before switching devices or domains, or clearing browser data.

### Data and simulation

The Chinese title means “one in 43.84 million,” a reference to the student population represented in the game. The starting weights draw on China’s 2025 national education statistics bulletin. Short-cycle, bachelor’s, master’s, and doctoral students account for 40.29%, 49.90%, 8.09%, and 1.72% respectively.

The [roy-tian/cn-universities](https://github.com/roy-tian/cn-universities) dataset (MIT) lists 1,412 undergraduate institutions and 1,540 short-cycle colleges as of June 17, 2026. The game samples 75 undergraduate majors and 33 short-cycle majors, with separate graduate fields for selected universities. School and program pairings, graduate study options, and ratings are simulated. Consult each institution’s current admissions catalog for actual offerings.

### Run locally and deploy

From the repository root, start a static server and [open the game](http://127.0.0.1:18433/).

```sh
python3 -m http.server 18433 --bind 127.0.0.1
```

For static hosting, keep [index.html](index.html), [schools-data.js](schools-data.js), and [pixel-art.js](pixel-art.js) together. No build is required. To test the optional visit counter, run the following command from the repository root with Node.js 22.12+ and [open the local Worker](http://127.0.0.1:18432/).

```sh
npx wrangler@4.171.1 dev --local --port 18432
```

[worker.js](worker.js) serves `/api/visits` using Cloudflare D1. For your own Workers deployment, bind `DB` to your D1 database in [wrangler.jsonc](wrangler.jsonc) and add your site’s origin to `ALLOWED_ORIGINS` in the Worker.
