/* =========================================================
   《4384万分之一》程序化 96x54 像素画引擎 & 学籍机读码生成器
   纯前端零外部图片依赖，依据学历/专业/发量/睡眠/延毕动态拼装图层
   ========================================================= */
(function (global) {
  'use strict';

  const W = 96;
  const H = 54;

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str || 'college');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function createRng(seedStr) {
    let a = hashStr(seedStr) || 123456789;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  }

  function resolveSceneMode(card) {
    const cat = card.category || '';
    const maj = card.major || '';
    const sc = card.scene || 'tech';

    if (/农学|农林|水产|畜牧/.test(cat)) return 'agri';
    if (/体育/.test(cat)) return 'sport';
    if (/艺术/.test(cat)) return 'art';
    if (sc === 'civil') {
      return /建筑学|城乡规划/.test(maj) ? 'arch' : 'civil';
    }
    if (sc === 'biz') {
      return /法学|行政管理/.test(maj) ? 'law' : 'fin';
    }
    if (sc === 'voc') {
      if (/铁道|轨道/.test(maj)) return 'rail';
      if (/电力|发电|供用电/.test(maj)) return 'power';
      if (/飞机|航空/.test(maj)) return 'aero';
      return 'voc';
    }
    return sc; // 'tech' | 'lab' | 'med' | 'arts'
  }

  // Layer 1：时间与室内外氛围背景
  function drawAtmosphere(ctx, mode, isNight, isSunny, isLowScore, rng) {
    const isOutdoor = ['civil', 'agri', 'sport', 'rail', 'power'].includes(mode);

    if (isOutdoor) {
      // 室外天空
      const skyTop = isNight ? '#0f172a' : (isSunny ? '#60a5fa' : '#94a3b8');
      const skyBot = isNight ? '#1e293b' : (isSunny ? '#bae6fd' : '#cbd5e1');
      px(ctx, 0, 0, W, 22, skyTop);
      px(ctx, 0, 22, W, 16, skyBot);

      if (isNight) {
        // 弯月与星点
        px(ctx, 78, 5, 5, 5, '#fef08a');
        px(ctx, 80, 5, 3, 3, skyTop);
        px(ctx, 14, 6, 1, 1, '#e2e8f0');
        px(ctx, 32, 9, 1, 1, '#fef08a');
        px(ctx, 56, 4, 1, 1, '#e2e8f0');
      } else {
        // 白云
        const cloudCol = isLowScore ? '#e2e8f0' : '#ffffff';
        px(ctx, 10, 6, 12, 3, cloudCol);
        px(ctx, 13, 4, 6, 2, cloudCol);
        px(ctx, 64, 8, 14, 3, cloudCol);
        px(ctx, 68, 6, 7, 2, cloudCol);
        if (isSunny) {
          px(ctx, 82, 4, 6, 6, '#fde047');
        }
      }
      // 地面基底
      px(ctx, 0, 38, W, 16, isNight ? '#334155' : '#64748b');
      return;
    }

    // 室内墙面与地板
    const wall = isNight ? '#1e2436' : (isSunny ? '#f3ead8' : '#e4decb');
    const wallBand = isNight ? '#151a28' : '#d8ceb8';
    const floor = isNight ? '#27221e' : '#b89f7d';
    px(ctx, 0, 0, W, 38, wall);
    px(ctx, 0, 34, W, 4, wallBand);
    px(ctx, 0, 38, W, 16, floor);

    // 右上窗户（反映昼夜）
    px(ctx, 64, 5, 24, 17, '#475569');
    px(ctx, 66, 7, 20, 13, isNight ? '#0f172a' : (isSunny ? '#7dd3fc' : '#cbd5e1'));
    px(ctx, 75, 7, 2, 13, '#475569');
    px(ctx, 66, 13, 20, 1, '#475569');
    if (isNight) {
      px(ctx, 80, 9, 3, 3, '#fde047');
      px(ctx, 70, 10, 1, 1, '#f8fafc');
    } else if (isSunny && rng() > 0.2) {
      px(ctx, 69, 9, 5, 2, '#ffffff');
    }
  }

  // Layer 2：10 套校园微缩场景道具（桌椅/机器/塔吊/实验台等）
  function drawBackgroundProps(ctx, mode, isNight, rng) {
    if (mode === 'tech') {
      // 宿舍/机房书架 + 双屏发光电脑桌 + 冰美式/泡面
      px(ctx, 6, 6, 22, 18, '#6b4f35');
      px(ctx, 8, 8, 18, 6, '#332518');
      px(ctx, 8, 16, 18, 6, '#332518');
      px(ctx, 9, 9, 3, 5, '#ef4444');
      px(ctx, 13, 10, 3, 4, '#3b82f6');
      px(ctx, 17, 9, 4, 5, '#f59e0b');
      // 电脑桌
      px(ctx, 30, 30, 56, 4, '#8b5e34');
      px(ctx, 32, 34, 4, 14, '#5c3d21');
      px(ctx, 80, 34, 4, 14, '#5c3d21');
      // 左代码屏 & 右终端屏
      px(ctx, 44, 17, 17, 12, '#0f172a');
      px(ctx, 45, 18, 15, 10, '#1e293b');
      px(ctx, 47, 20, 8, 1, '#4ade80');
      px(ctx, 47, 22, 11, 1, '#38bdf8');
      px(ctx, 47, 24, 6, 1, '#a78bfa');
      px(ctx, 51, 29, 3, 2, '#334155');
      px(ctx, 63, 18, 15, 11, '#0f172a');
      px(ctx, 64, 19, 13, 9, '#111827');
      px(ctx, 66, 21, 9, 1, '#f87171');
      px(ctx, 66, 23, 7, 1, '#fbbf24');
      px(ctx, 69, 29, 3, 2, '#334155');
      // 键盘 + 冰美式咖啡
      px(ctx, 50, 31, 18, 2, '#334155');
      px(ctx, 79, 25, 4, 5, '#92400e');
      px(ctx, 79, 26, 4, 1, '#fef3c7');
      if (isNight) {
        // 台灯暖光
        px(ctx, 33, 20, 6, 3, '#f59e0b');
        px(ctx, 35, 23, 2, 7, '#475569');
      }
      return;
    }

    if (mode === 'civil') {
      // 工地塔吊 + 红砖堆 + 警戒锥
      px(ctx, 68, 8, 4, 30, '#eab308');
      px(ctx, 42, 8, 44, 3, '#facc15');
      px(ctx, 48, 11, 1, 10, '#475569');
      px(ctx, 47, 21, 3, 2, '#1e293b');
      // 脚手架楼体
      px(ctx, 6, 14, 24, 24, '#94a3b8');
      px(ctx, 9, 17, 5, 5, '#475569');
      px(ctx, 18, 17, 5, 5, '#475569');
      px(ctx, 9, 25, 5, 5, '#475569');
      px(ctx, 18, 25, 5, 5, '#475569');
      // 红砖堆 & 锥桶
      px(ctx, 56, 33, 14, 6, '#b91c1c');
      px(ctx, 58, 30, 10, 3, '#dc2626');
      px(ctx, 82, 34, 4, 5, '#f97316');
      px(ctx, 83, 36, 2, 1, '#ffffff');
      return;
    }

    if (mode === 'arch') {
      // 建筑制图桌 + 蓝图卷 + 三角尺 + 台灯 + 白模
      px(ctx, 8, 8, 22, 16, '#e2e8f0');
      px(ctx, 10, 10, 18, 12, '#ffffff');
      px(ctx, 12, 13, 14, 1, '#94a3b8');
      px(ctx, 12, 16, 10, 1, '#94a3b8');
      px(ctx, 34, 28, 52, 4, '#d6b382');
      px(ctx, 36, 32, 4, 16, '#785634');
      px(ctx, 80, 32, 4, 16, '#785634');
      px(ctx, 42, 22, 26, 6, '#1d4ed8');
      px(ctx, 44, 24, 20, 1, '#93c5fd');
      px(ctx, 44, 26, 14, 1, '#bfdbfe');
      px(ctx, 64, 25, 6, 3, '#facc15');
      // 建筑白模 & 制图台灯
      px(ctx, 72, 20, 10, 8, '#f8fafc');
      px(ctx, 75, 16, 4, 4, '#e2e8f0');
      px(ctx, 35, 18, 5, 3, '#f59e0b');
      px(ctx, 37, 21, 1, 7, '#475569');
      return;
    }

    if (mode === 'lab') {
      // 通风橱 + 实验台 + 发光烧杯与离心机
      px(ctx, 6, 7, 24, 27, '#cbd5e1');
      px(ctx, 8, 9, 20, 16, '#0f172a');
      px(ctx, 10, 19, 5, 5, '#22d3ee');
      px(ctx, 18, 18, 6, 6, '#c084fc');
      // 实验长台
      px(ctx, 36, 29, 52, 4, '#334155');
      px(ctx, 38, 33, 4, 15, '#1e293b');
      px(ctx, 82, 33, 4, 15, '#1e293b');
      // 试管架与离心机
      px(ctx, 48, 22, 4, 7, '#34d399');
      px(ctx, 54, 23, 3, 6, '#f472b6');
      px(ctx, 59, 21, 4, 8, '#38bdf8');
      px(ctx, 70, 21, 14, 8, '#e2e8f0');
      px(ctx, 73, 23, 8, 4, '#475569');
      return;
    }

    if (mode === 'agri') {
      // 温室骨架 + 翠绿作物田地
      px(ctx, 0, 36, W, 18, '#5c4033');
      px(ctx, 58, 14, 34, 24, '#e2e8f0');
      px(ctx, 60, 16, 30, 20, 'rgba(186,230,253,0.65)');
      for (let rx = 8; rx < 90; rx += 10) {
        px(ctx, rx, 34, 4, 5, '#16a34a');
        px(ctx, rx + 1, 32, 2, 2, '#4ade80');
      }
      if (rng() > 0.4) {
        px(ctx, 72, 33, 5, 4, '#f59e0b');
      }
      return;
    }

    if (mode === 'med') {
      // 医院诊室 + 心电绿波监护屏 + 红十字柜
      px(ctx, 8, 8, 20, 26, '#f8fafc');
      px(ctx, 16, 12, 4, 10, '#ef4444');
      px(ctx, 13, 15, 10, 4, '#ef4444');
      // 心电监护台
      px(ctx, 42, 29, 44, 4, '#e2e8f0');
      px(ctx, 44, 33, 4, 15, '#94a3b8');
      px(ctx, 80, 33, 4, 15, '#94a3b8');
      px(ctx, 56, 16, 20, 13, '#1e293b');
      px(ctx, 58, 18, 16, 9, '#022c22');
      px(ctx, 59, 23, 4, 1, '#4ade80');
      px(ctx, 63, 20, 2, 4, '#4ade80');
      px(ctx, 65, 23, 4, 1, '#4ade80');
      px(ctx, 69, 21, 2, 3, '#4ade80');
      return;
    }

    if (mode === 'law') {
      // 法学法庭木席 + 金色天平 + 法典
      px(ctx, 8, 7, 22, 27, '#78350f');
      px(ctx, 10, 9, 18, 23, '#451a03');
      px(ctx, 12, 11, 4, 6, '#dc2626');
      px(ctx, 17, 11, 4, 6, '#b45309');
      px(ctx, 22, 11, 4, 6, '#1e3a8a');
      // 审判/辩论桌
      px(ctx, 36, 28, 50, 18, '#78350f');
      px(ctx, 38, 30, 46, 14, '#92400e');
      // 金色正义天平
      px(ctx, 62, 15, 2, 13, '#fbbf24');
      px(ctx, 54, 17, 18, 2, '#fbbf24');
      px(ctx, 53, 21, 5, 2, '#fde047');
      px(ctx, 68, 21, 5, 2, '#fde047');
      return;
    }

    if (mode === 'fin') {
      // 金融 K 线屏幕 + 办公桌
      px(ctx, 40, 12, 42, 17, '#0f172a');
      px(ctx, 42, 14, 38, 13, '#111827');
      px(ctx, 45, 21, 3, 4, '#ef4444');
      px(ctx, 50, 18, 3, 7, '#22c55e');
      px(ctx, 55, 19, 3, 6, '#ef4444');
      px(ctx, 60, 16, 3, 9, '#22c55e');
      px(ctx, 65, 15, 3, 10, '#22c55e');
      px(ctx, 70, 17, 3, 8, '#ef4444');
      px(ctx, 36, 30, 50, 4, '#64748b');
      px(ctx, 38, 34, 4, 14, '#475569');
      px(ctx, 80, 34, 4, 14, '#475569');
      return;
    }

    if (mode === 'art') {
      // 画室挂画 + 木画架 + 彩色画布 + 调色盘
      px(ctx, 8, 7, 20, 16, '#78350f');
      px(ctx, 10, 9, 16, 12, '#fef3c7');
      px(ctx, 12, 13, 6, 6, '#38bdf8');
      px(ctx, 19, 11, 5, 8, '#f97316');
      px(ctx, 62, 12, 3, 34, '#92400e');
      px(ctx, 78, 12, 3, 34, '#92400e');
      px(ctx, 56, 12, 28, 21, '#ffffff');
      px(ctx, 58, 14, 10, 8, '#f43f5e');
      px(ctx, 68, 14, 12, 9, '#3b82f6');
      px(ctx, 58, 22, 14, 9, '#facc15');
      px(ctx, 72, 23, 8, 8, '#10b981');
      // 调色盘小凳与颜料点
      px(ctx, 40, 32, 14, 4, '#d97706');
      px(ctx, 42, 30, 3, 2, '#ef4444');
      px(ctx, 47, 30, 3, 2, '#3b82f6');
      px(ctx, 42, 36, 3, 10, '#78350f');
      px(ctx, 49, 36, 3, 10, '#78350f');
      return;
    }

    if (mode === 'sport') {
      // 远景看台 + 记分牌 + 红色塑胶跑道 + 绿色草坪 + 篮球架
      px(ctx, 6, 22, 34, 8, '#64748b');
      px(ctx, 8, 24, 30, 2, '#94a3b8');
      px(ctx, 10, 27, 26, 2, '#cbd5e1');
      px(ctx, 44, 17, 14, 9, '#0f172a');
      px(ctx, 46, 19, 4, 4, '#ef4444');
      px(ctx, 52, 19, 4, 4, '#22c55e');
      px(ctx, 0, 30, W, 8, '#16a34a');
      px(ctx, 0, 38, W, 16, '#dc2626');
      px(ctx, 0, 43, W, 1, '#fecaca');
      px(ctx, 0, 49, W, 1, '#fecaca');
      px(ctx, 16, 38, 1, 16, '#ffffff');
      // 篮球架与橙色篮球
      px(ctx, 76, 10, 3, 28, '#475569');
      px(ctx, 68, 10, 11, 2, '#475569');
      px(ctx, 64, 7, 8, 8, '#f8fafc');
      px(ctx, 66, 9, 4, 4, '#ef4444');
      px(ctx, 61, 13, 4, 2, '#f97316');
      px(ctx, 61, 15, 3, 2, '#e2e8f0');
      px(ctx, 52, 41, 4, 4, '#ea580c');
      return;
    }

    if (mode === 'rail') {
      // 铁道站台雨棚 + 灯牌 + 白色流线型高铁车头 + 轨道枕木
      px(ctx, 6, 8, 28, 3, '#334155');
      px(ctx, 18, 11, 3, 25, '#475569');
      px(ctx, 8, 13, 18, 6, '#0f172a');
      px(ctx, 10, 15, 14, 2, '#38bdf8');
      px(ctx, 0, 36, W, 4, '#eab308');
      px(ctx, 0, 41, W, 2, '#475569');
      for (let tx = 4; tx < W; tx += 9) {
        px(ctx, tx, 43, 5, 2, '#78350f');
      }
      px(ctx, 42, 17, 54, 19, '#f8fafc');
      px(ctx, 40, 22, 4, 14, '#e2e8f0');
      px(ctx, 38, 28, 4, 8, '#cbd5e1');
      px(ctx, 44, 21, 10, 6, '#0f172a');
      px(ctx, 58, 21, 12, 6, '#38bdf8');
      px(ctx, 74, 21, 12, 6, '#38bdf8');
      px(ctx, 38, 30, 58, 3, '#2563eb');
      px(ctx, 39, 34, 4, 2, '#ef4444');
      return;
    }

    if (mode === 'power') {
      // 高压输电铁塔 + 绝缘子 + 变电控制箱
      px(ctx, 68, 8, 3, 30, '#94a3b8');
      px(ctx, 78, 8, 3, 30, '#94a3b8');
      px(ctx, 60, 12, 28, 2, '#cbd5e1');
      px(ctx, 62, 20, 24, 2, '#cbd5e1');
      px(ctx, 71, 14, 6, 6, '#475569');
      px(ctx, 0, 13, 60, 1, '#334155');
      px(ctx, 0, 21, 62, 1, '#334155');
      px(ctx, 8, 22, 16, 16, '#475569');
      px(ctx, 10, 24, 12, 6, '#1e293b');
      px(ctx, 12, 26, 3, 2, '#22c55e');
      px(ctx, 17, 26, 3, 2, '#eab308');
      px(ctx, 12, 32, 8, 4, '#facc15');
      return;
    }

    if (mode === 'aero') {
      // 机库背景 + 塔台雷达 + 客机尾翼机身 + 跑道灯
      px(ctx, 6, 10, 24, 28, '#cbd5e1');
      px(ctx, 10, 12, 16, 7, '#0284c7');
      px(ctx, 16, 5, 4, 5, '#475569');
      px(ctx, 14, 4, 8, 2, '#94a3b8');
      px(ctx, 48, 22, 48, 12, '#f8fafc');
      px(ctx, 44, 25, 4, 8, '#e2e8f0');
      px(ctx, 78, 10, 12, 12, '#2563eb');
      px(ctx, 80, 13, 6, 5, '#fde047');
      px(ctx, 56, 25, 16, 4, '#38bdf8');
      px(ctx, 54, 34, 4, 4, '#1e293b');
      px(ctx, 72, 34, 4, 4, '#1e293b');
      px(ctx, 48, 41, 12, 1, '#fde047');
      px(ctx, 66, 41, 12, 1, '#fde047');
      px(ctx, 84, 41, 8, 1, '#fde047');
      return;
    }

    if (mode === 'voc') {
      // 实训车间工具墙 + 橙色工业机械臂 + 控制台
      px(ctx, 6, 8, 26, 20, '#334155');
      px(ctx, 9, 11, 4, 8, '#94a3b8');
      px(ctx, 15, 11, 4, 10, '#f59e0b');
      px(ctx, 21, 11, 4, 7, '#38bdf8');
      px(ctx, 27, 11, 3, 9, '#ef4444');
      px(ctx, 52, 32, 22, 6, '#475569');
      px(ctx, 60, 18, 5, 14, '#f97316');
      px(ctx, 48, 16, 16, 4, '#fb923c');
      px(ctx, 46, 20, 3, 5, '#94a3b8');
      px(ctx, 78, 12, 12, 24, '#334155');
      px(ctx, 80, 15, 8, 6, '#38bdf8');
      px(ctx, 80, 24, 3, 3, '#22c55e');
      px(ctx, 85, 24, 3, 3, '#ef4444');
      return;
    }

    // 默认 arts（图书馆大书架 + 书桌）
    px(ctx, 6, 5, 28, 33, '#6b4226');
    px(ctx, 8, 7, 24, 7, '#3f2616');
    px(ctx, 8, 16, 24, 7, '#3f2616');
    px(ctx, 8, 25, 24, 7, '#3f2616');
    const bCols = ['#dc2626', '#2563eb', '#eab308', '#16a34a', '#9333ea', '#f97316'];
    for (let bx = 9; bx < 30; bx += 4) {
      px(ctx, bx, 8, 3, 6, bCols[bx % bCols.length]);
      px(ctx, bx, 17, 3, 6, bCols[(bx + 2) % bCols.length]);
      px(ctx, bx, 26, 3, 6, bCols[(bx + 4) % bCols.length]);
    }
    px(ctx, 42, 30, 44, 4, '#8b5e34');
    px(ctx, 44, 34, 4, 14, '#5c3d21');
    px(ctx, 80, 34, 4, 14, '#5c3d21');
    px(ctx, 54, 26, 14, 4, '#e11d48');
    px(ctx, 56, 23, 11, 3, '#2563eb');
  }

  // Layer 3 & 4：像素小人 + 专业服饰 + 发量(秃头/高光) + 熬夜黑眼圈 + 延毕乌云
  function drawCharacter(ctx, card, mode, rng) {
    const hairVal = (card.stats && typeof card.stats.hair === 'number') ? card.stats.hair : 60;
    const sleepVal = (card.stats && typeof card.stats.sleep === 'number') ? card.stats.sleep : 60;
    const isDelayed = (card.gradStatus || '').includes('延毕');
    const isPhd = card.degree === '博士';

    // 小人锚点（电脑桌/图书馆等坐在左侧椅子，其余站立）
    const cx = ['tech', 'arch', 'fin', 'law', 'arts', 'lab', 'med'].includes(mode) ? 26 : 28;
    const cy = 20;

    // 亚洲自然肤色
    const skinTones = ['#f8d5b8', '#f2c39d', '#e5ae84'];
    const skin = skinTones[Math.floor(rng() * skinTones.length)];
    const skinShade = '#d99b6c';

    // 服饰配色
    let topCol = '#3b82f6';
    let topAccent = '#1d4ed8';
    let pantsCol = '#1e293b';
    let hasWhiteCoat = false;
    let hasSafetyVest = false;
    let hasHardHat = false;
    let hasBeret = false;

    if (mode === 'tech') {
      const shirtVariant = rng() > 0.45;
      topCol = shirtVariant ? '#1f2937' : '#ef4444';
      topAccent = shirtVariant ? '#374151' : '#991b1b';
    } else if (mode === 'civil') {
      topCol = '#1d4ed8';
      topAccent = '#1e40af';
      hasSafetyVest = true;
      hasHardHat = hairVal > 25; // 若秃头则让光头闪耀，安全帽拿在手里！
    } else if (mode === 'med' || mode === 'lab') {
      hasWhiteCoat = true;
      topCol = '#f8fafc';
      topAccent = mode === 'med' ? '#38bdf8' : '#a855f7';
    } else if (mode === 'law' || mode === 'fin') {
      topCol = '#1e293b';
      topAccent = mode === 'law' ? '#dc2626' : '#2563eb';
      pantsCol = '#0f172a';
    } else if (mode === 'sport') {
      topCol = rng() > 0.5 ? '#dc2626' : '#2563eb';
      topAccent = '#ffffff';
      pantsCol = '#0f172a';
    } else if (mode === 'art') {
      topCol = '#d97706';
      topAccent = '#fef3c7';
      hasBeret = hairVal > 25;
    } else if (['rail', 'power', 'aero', 'voc'].includes(mode)) {
      topCol = '#1e40af';
      topAccent = '#facc15';
      pantsCol = '#1e293b';
    } else if (mode === 'agri') {
      topCol = '#15803d';
      topAccent = '#86efac';
    } else {
      topCol = '#7c3aed';
      topAccent = '#ddd6fe';
    }

    // 腿部与鞋子
    px(ctx, cx + 2, cy + 19, 4, 8, pantsCol);
    px(ctx, cx + 8, cy + 19, 4, 8, pantsCol);
    px(ctx, cx + 1, cy + 27, 5, 2, '#0f172a');
    px(ctx, cx + 8, cy + 27, 5, 2, '#0f172a');

    // 躯干与服饰
    px(ctx, cx + 1, cy + 10, 12, 10, topCol);
    // 手臂
    px(ctx, cx - 1, cy + 11, 2, 7, topCol);
    px(ctx, cx + 13, cy + 11, 2, 7, topCol);
    px(ctx, cx - 1, cy + 17, 2, 2, skin);
    px(ctx, cx + 13, cy + 17, 2, 2, skin);

    if (hasWhiteCoat) {
      px(ctx, cx + 5, cy + 10, 4, 9, topAccent);
      px(ctx, cx + 6, cy + 11, 2, 8, '#f8fafc');
      if (mode === 'med') {
        // 银色听诊器
        px(ctx, cx + 4, cy + 10, 1, 5, '#94a3b8');
        px(ctx, cx + 9, cy + 10, 1, 5, '#94a3b8');
        px(ctx, cx + 5, cy + 15, 4, 1, '#64748b');
      }
    } else if (hasSafetyVest) {
      // 荧光橙反光背心
      px(ctx, cx + 2, cy + 10, 10, 9, '#f97316');
      px(ctx, cx + 2, cy + 13, 10, 1, '#e2e8f0');
      px(ctx, cx + 2, cy + 16, 10, 1, '#e2e8f0');
      if (!hasHardHat) {
        // 秃头土木人：黄安全帽拎在左手里
        px(ctx, cx - 4, cy + 16, 4, 3, '#facc15');
      }
    } else if (mode === 'tech') {
      // 程序员格子纹理或工牌
      px(ctx, cx + 4, cy + 11, 2, 2, topAccent);
      px(ctx, cx + 8, cy + 14, 2, 2, topAccent);
      px(ctx, cx + 6, cy + 10, 2, 4, '#38bdf8');
    } else if (mode === 'law' || mode === 'fin') {
      // 西装白衬衣与领带
      px(ctx, cx + 5, cy + 10, 4, 4, '#ffffff');
      px(ctx, cx + 6, cy + 10, 2, 6, topAccent);
    } else if (mode === 'sport') {
      px(ctx, cx + 1, cy + 10, 12, 2, topAccent);
    }

    // 脖子与头部
    px(ctx, cx + 5, cy + 8, 4, 2, skinShade);
    px(ctx, cx + 2, cy, 10, 9, skin);
    // 眼睛
    px(ctx, cx + 4, cy + 4, 2, 2, '#0f172a');
    px(ctx, cx + 8, cy + 4, 2, 2, '#0f172a');

    // 熬夜黑眼圈
    if (sleepVal <= 32) {
      px(ctx, cx + 4, cy + 6, 2, 1, '#5b21b6');
      px(ctx, cx + 8, cy + 6, 2, 1, '#5b21b6');
      // 旁边漂浮热咖啡 / Zzz
      px(ctx, cx + 15, cy + 2, 1, 1, '#cbd5e1');
      px(ctx, cx + 16, cy + 1, 2, 1, '#cbd5e1');
    }

    // 发量 4 档（含标志性秃头高光）
    const hairCol = rng() > 0.15 ? '#18181b' : '#3f2e21';
    if (hairVal <= 25) {
      // 锃亮地中海光头 + 顶部亮白反光高光！
      px(ctx, cx + 1, cy + 2, 1, 3, hairCol);
      px(ctx, cx + 12, cy + 2, 1, 3, hairCol);
      px(ctx, cx + 4, cy + 1, 3, 1, '#ffffff');
      px(ctx, cx + 5, cy + 2, 1, 1, '#fef9c3');
    } else if (hairVal <= 50) {
      // M 型发际线后移 + 空中飘落 2 根发丝
      px(ctx, cx + 2, cy - 1, 10, 2, hairCol);
      px(ctx, cx + 5, cy + 1, 4, 1, hairCol);
      px(ctx, cx + 1, cy + 1, 1, 3, hairCol);
      px(ctx, cx + 12, cy + 1, 1, 3, hairCol);
      // 掉落发丝
      px(ctx, cx + 15, cy + 5, 1, 2, hairCol);
      px(ctx, cx - 2, cy + 7, 1, 2, hairCol);
    } else if (hairVal <= 76) {
      // 自然标准发型
      px(ctx, cx + 2, cy - 2, 10, 3, hairCol);
      px(ctx, cx + 1, cy, 1, 4, hairCol);
      px(ctx, cx + 12, cy, 1, 4, hairCol);
      px(ctx, cx + 3, cy + 1, 3, 1, hairCol);
    } else {
      // 超浓密高颅顶秀发
      px(ctx, cx + 1, cy - 3, 12, 4, hairCol);
      px(ctx, cx + 3, cy - 4, 8, 1, hairCol);
      px(ctx, cx + 1, cy + 1, 2, 5, hairCol);
      px(ctx, cx + 11, cy + 1, 2, 5, hairCol);
      px(ctx, cx + 3, cy + 1, 6, 1, hairCol);
    }

    // 专属帽子（确保绝不盖住光头）
    if (hasHardHat) {
      px(ctx, cx + 1, cy - 3, 12, 3, '#facc15');
      px(ctx, cx, cy - 1, 14, 1, '#eab308');
    } else if (hasBeret) {
      px(ctx, cx + 2, cy - 4, 10, 2, '#be123c');
    } else if (isPhd && hairVal > 25 && !hasHardHat) {
      // 博士帽（黑板 + 金流苏）
      px(ctx, cx, cy - 4, 14, 2, '#0f172a');
      px(ctx, cx + 3, cy - 5, 8, 1, '#1e293b');
      px(ctx, cx + 12, cy - 2, 1, 4, '#facc15');
    }

    // 实验室护目镜
    if (mode === 'lab') {
      px(ctx, cx + 3, cy + 3, 4, 3, 'rgba(125,211,252,0.55)');
      px(ctx, cx + 7, cy + 3, 4, 3, 'rgba(125,211,252,0.55)');
    }

    // 延毕头顶小乌云
    if (isDelayed) {
      px(ctx, cx + 2, cy - 12, 10, 3, '#475569');
      px(ctx, cx + 4, cy - 14, 6, 2, '#64748b');
      px(ctx, cx + 4, cy - 8, 1, 2, '#38bdf8');
      px(ctx, cx + 9, cy - 7, 1, 2, '#38bdf8');
    }

    // SSR / UR 角标闪耀星芒
    if (card.rarity === 'UR' || card.rarity === 'SSR') {
      const starCol = card.rarity === 'UR' ? '#f472b6' : '#fde047';
      px(ctx, 7, 7, 3, 1, starCol);
      px(ctx, 8, 6, 1, 3, starCol);
      if (card.rarity === 'UR') {
        px(ctx, 87, 30, 3, 1, '#38bdf8');
        px(ctx, 88, 29, 1, 3, '#38bdf8');
      }
    }
  }

  function renderSceneToCanvas(canvas, card) {
    if (!canvas || !card) return;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    const mode = resolveSceneMode(card);
    const rng = createRng(`${card.serial || 1}|${card.school || ''}|${card.major || ''}`);
    const sleepVal = (card.stats && typeof card.stats.sleep === 'number') ? card.stats.sleep : 60;
    const isNight = sleepVal <= 38;
    const isSunny = sleepVal >= 69 && (card.score || 60) >= 65;
    const isLowScore = (card.score || 60) < 55;

    ctx.clearRect(0, 0, W, H);
    drawAtmosphere(ctx, mode, isNight, isSunny, isLowScore, rng);
    drawBackgroundProps(ctx, mode, isNight, rng);
    drawCharacter(ctx, card, mode, rng);

    // 低分微灰牛马氛围层
    if (isLowScore) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
      ctx.fillRect(0, 0, W, H);
    } else if (card.rarity === 'UR') {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.06)';
      ctx.fillRect(0, 0, W, H);
    }
  }

  function padMrz(str, len) {
    return str.replace(/[^A-Z0-9<]/g, '').padEnd(len, '<').slice(0, len);
  }

  function makeMrzLines(card) {
    const code = (card.code || '4100000000').replace(/[^0-9]/g, '').slice(0, 10) || '4100000000';
    const degMap = { '专科': 'VOC', '本科': 'BCH', '硕士': 'MST', '博士': 'PHD' };
    const deg = degMap[card.degree] || 'STU';
    const rar = (card.rarity || 'N').toUpperCase();
    const grd = (card.majorGrade || 'B').replace('+', 'P');
    const sc = String(Math.round((card.score || 60) * 10)).padStart(3, '0');
    const ser = String(card.serial || 1).padStart(8, '0');

    const line1 = padMrz(`STU<CN<${code}<${deg}<${rar}<${grd}<<<<<<<<<<<<<<<<<`, 42);
    const line2 = padMrz(`${ser}<43839100<SCR${sc}<2026<MR5H1T<<<<<<`, 42);
    return [line1, line2];
  }

  global.CollegePixelArt = {
    W,
    H,
    resolveSceneMode,
    renderSceneToCanvas,
    makeMrzLines
  };
})(typeof window !== 'undefined' ? window : globalThis);
