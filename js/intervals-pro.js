// 春草的音乐教室 · 专业乐理：音程关系（Intervals）系统教程与互动实验室

window.IntervalsPro = (() => {
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NATURAL_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  const ROOTS = [
    { id: 'C',  label: 'C',  pc: 0,  letterIdx: 0 },
    { id: 'Db', label: 'D♭', pc: 1,  letterIdx: 1 },
    { id: 'D',  label: 'D',  pc: 2,  letterIdx: 1 },
    { id: 'Eb', label: 'E♭', pc: 3,  letterIdx: 2 },
    { id: 'E',  label: 'E',  pc: 4,  letterIdx: 2 },
    { id: 'F',  label: 'F',  pc: 5,  letterIdx: 3 },
    { id: 'F#', label: 'F♯', pc: 6,  letterIdx: 3 },
    { id: 'G',  label: 'G',  pc: 7,  letterIdx: 4 },
    { id: 'Ab', label: 'A♭', pc: 8,  letterIdx: 5 },
    { id: 'A',  label: 'A',  pc: 9,  letterIdx: 5 },
    { id: 'Bb', label: 'B♭', pc: 10, letterIdx: 6 },
    { id: 'B',  label: 'B',  pc: 11, letterIdx: 6 },
  ];

  // 13 个标准单音程 + 3 个常用复音程（9/11/13 延伸音）
  const INTERVALS = [
    {
      id: 'P1', semis: 0, degreeSteps: 0, short: '纯1', name: '纯一度', en: 'Perfect Unison (P1)',
      consonance: '极完全协和', consClass: 'cons-perfect', invName: '纯八度 (12半音)',
      songRef: '同一个音重复弹奏（频率比 1:1）',
      guitarShape: '同弦同品',
      feel: '完全融合、零张力，是最稳定的基准点。',
    },
    {
      id: 'm2', semis: 1, degreeSteps: 1, short: '小2', name: '小二度', en: 'Minor 2nd (m2)',
      consonance: '极不协和', consClass: 'cons-dissonant', invName: '大七度 (11半音)',
      songRef: '《大白鲨》主题 / 导音到主音（7→1）',
      guitarShape: '同弦右移 1 品（1 个半音）',
      feel: '尖锐紧绷、渴望立刻解决，是制造悬念与导音拉力的关键。',
    },
    {
      id: 'M2', semis: 2, degreeSteps: 1, short: '大2', name: '大二度', en: 'Major 2nd (M2)',
      consonance: '不协和', consClass: 'cons-dissonant', invName: '小七度 (10半音)',
      songRef: '《祝你生日快乐》前两音 / 音阶相邻全音',
      guitarShape: '同弦右移 2 品（1 个全音）',
      feel: '自然步进、带轻微摩擦感，常用于旋律级进与 sus2 和弦。',
    },
    {
      id: 'm3', semis: 3, degreeSteps: 2, short: '小3', name: '小三度', en: 'Minor 3rd (m3)',
      consonance: '不完全协和', consClass: 'cons-imperfect', invName: '大六度 (9半音)',
      songRef: '《绿袖子》开头 / 悲伤温柔的小和弦底色',
      guitarShape: '同弦右移 3 品，或下一弦左移 2 品',
      feel: '温柔、深情、略带忧郁，决定小三和弦（Am/Dm/Em）的核心情绪。',
    },
    {
      id: 'M3', semis: 4, degreeSteps: 2, short: '大3', name: '大三度', en: 'Major 3rd (M3)',
      consonance: '不完全协和', consClass: 'cons-imperfect', invName: '小六度 (8半音)',
      songRef: '门铃声 / 阳光明亮的大和弦底色',
      guitarShape: '同弦右移 4 品，或下一弦左移 1 品（3→2弦同品）',
      feel: '阳光、温暖、开朗稳定，决定大三和弦（C/F/G）的核心色彩。',
    },
    {
      id: 'P4', semis: 5, degreeSteps: 3, short: '纯4', name: '纯四度', en: 'Perfect 4th (P4)',
      consonance: '完全协和', consClass: 'cons-perfect', invName: '纯五度 (7半音)',
      songRef: '《婚礼进行曲》/《义勇军进行曲》起音（5→1）',
      guitarShape: '下一弦同品（吉他相邻弦的标准调音距离！）',
      feel: '清脆、坚定、充满向前推进的号角感，也是 sus4 和弦的特征音。',
    },
    {
      id: 'TT', semis: 6, degreeSteps: 3, short: '增4/减5', name: '增四度 / 三全音', en: 'Tritone (A4 / d5)',
      consonance: '极不协和（张力之王）', consClass: 'cons-tritone', invName: '减五度 / 三全音 (6半音)',
      songRef: '《辛普森一家》/ 属七和弦 G7 里的 B–F',
      guitarShape: '下一弦右移 1 品（刚好把八度一分为二）',
      feel: '悬空、诡谲、拉扯力极强；在属七和弦中迫切需要解决回主和弦！',
    },
    {
      id: 'P5', semis: 7, degreeSteps: 4, short: '纯5', name: '纯五度', en: 'Perfect 5th (P5)',
      consonance: '完全协和', consClass: 'cons-perfect', invName: '纯四度 (5半音)',
      songRef: '《小星星》开头（1→5）/《星球大战》主题',
      guitarShape: '下一弦右移 2 品（摇滚强力和弦 Power Chord！）',
      feel: '空旷、厚重、力量感极强（频率比 3:2），给和弦搭建最稳固的骨架。',
    },
    {
      id: 'm6', semis: 8, degreeSteps: 5, short: '小6', name: '小六度', en: 'Minor 6th (m6)',
      consonance: '不完全协和', consClass: 'cons-imperfect', invName: '大三度 (4半音)',
      songRef: '深情电影配乐的大跳（如《Love Story》）',
      guitarShape: '下一弦右移 3 品，或隔一弦左移 2 品',
      feel: '浪漫中带哀愁、极具戏剧抒情张力，常用于副歌情绪爆发大跳。',
    },
    {
      id: 'M6', semis: 9, degreeSteps: 5, short: '大6', name: '大六度', en: 'Major 6th (M6)',
      consonance: '不完全协和', consClass: 'cons-imperfect', invName: '小三度 (3半音)',
      songRef: '《My Bonnie》/ 温暖上扬的流行旋律大跳',
      guitarShape: '隔一弦左移 1 品（如 6弦3品 → 4弦2品）',
      feel: '甜美、开阔、温暖复古，是流行、爵士六和弦（C6/G6）的迷人来源。',
    },
    {
      id: 'm7', semis: 10, degreeSteps: 6, short: '小7', name: '小七度', en: 'Minor 7th (m7)',
      consonance: '柔和不协和', consClass: 'cons-dissonant', invName: '大二度 (2半音)',
      songRef: '《星际迷航》/ R&B 与爵士 m7、属7 和弦灵魂',
      guitarShape: '隔一弦同品（跨过 2 弦时右移 1 品）',
      feel: '微醺、律动、摩登松弛，让三和弦瞬间带上 R&B / Funk / Blues 味道。',
    },
    {
      id: 'M7', semis: 11, degreeSteps: 6, short: '大7', name: '大七度', en: 'Major 7th (M7)',
      consonance: '色彩性不协和', consClass: 'cons-dissonant', invName: '小二度 (1半音)',
      songRef: '《Take On Me》副歌 / 梦幻 Cmaj7 色彩',
      guitarShape: '隔一弦右移 1 品',
      feel: '梦幻、通透、带高级都市夜景感，是 City Pop、Lo-fi 与 Neo-Soul 最爱！',
    },
    {
      id: 'P8', semis: 12, degreeSteps: 7, short: '纯8', name: '纯八度', en: 'Perfect Octave (P8)',
      consonance: '极完全协和', consClass: 'cons-perfect', invName: '纯一度 (0半音)',
      songRef: '《Somewhere Over the Rainbow》前两音',
      guitarShape: '隔一弦右移 2 品（跨过 2 弦时右移 3 品）',
      feel: '同音名更高一层（频率精确翻倍 2:1），用于吉他八度双音与旋律提亮。',
    },
    {
      id: 'M9', semis: 14, degreeSteps: 8, short: '大9(复)', name: '大九度（复音程）', en: 'Major 9th (M9 = M2+8ve)',
      consonance: '延伸色彩音', consClass: 'cons-compound', invName: '还原单音程 = 大二度',
      songRef: 'Cadd9 / Am9 吉他流行最常用的仙气延伸音',
      guitarShape: '高八度基础上再右移 2 品',
      feel: '比大二度更开阔不打架，给流行与 R&B 和弦增添晶莹剔透的空气感。',
      isCompound: true,
    },
    {
      id: 'P11', semis: 17, degreeSteps: 10, short: '纯11(复)', name: '纯十一度（复音程）', en: 'Perfect 11th (P11 = P4+8ve)',
      consonance: '延伸色彩音', consClass: 'cons-compound', invName: '还原单音程 = 纯四度',
      songRef: 'Am11 / Dm11 现代 R&B 标志性柔和悬留感',
      guitarShape: '高八度基础上再加纯四度',
      feel: '极其温柔空灵，在小七和弦（m11）上叠用高级感拉满。',
      isCompound: true,
    },
    {
      id: 'M13', semis: 21, degreeSteps: 12, short: '大13(复)', name: '大十三度（复音程）', en: 'Major 13th (M13 = M6+8ve)',
      consonance: '延伸色彩音', consClass: 'cons-compound', invName: '还原单音程 = 大六度',
      songRef: 'G13 / Cmaj13 爵士与复古灵魂乐压轴色彩',
      guitarShape: '高八度基础上再加大六度',
      feel: '华丽、宽广、温暖收束，是爵士与高阶 R&B 属和弦的顶级调味。',
      isCompound: true,
    },
  ];

  // 按严格专业度数拼写目标音（如 C 上方小三度必为 E♭，绝不写成 D♯）
  function computeIntervalPair(rootId, intervalId) {
    const root = ROOTS.find((r) => r.id === rootId) || ROOTS[0];
    const iv = INTERVALS.find((x) => x.id === intervalId) || INTERVALS[4];

    // 根音落在 C4..G4 之间（复音程根音稍低一点落 C3..G3 方便五线谱阅读）
    const rootMidi = iv.isCompound
      ? (root.pc >= 7 ? 48 + root.pc - 12 : 48 + root.pc)
      : (root.pc >= 9 ? 48 + root.pc : 60 + root.pc);
    const targetMidi = rootMidi + iv.semis;
    const targetPc = (root.pc + iv.semis) % 12;

    const targetLetter = LETTERS[(root.letterIdx + iv.degreeSteps) % 7];
    const natPc = NATURAL_PC[targetLetter];
    let diff = (targetPc - natPc + 12) % 12;
    if (diff > 6) diff -= 12;

    let acc = '';
    if (diff === 1) acc = '♯';
    else if (diff === -1) acc = '♭';
    else if (diff === 2) acc = '𝄪';
    else if (diff === -2) acc = '♭♭';

    const targetSpelled = `${targetLetter}${acc}`;
    const invLowMidi = targetMidi;
    const invHighMidi = rootMidi + 12 * (iv.isCompound ? 2 : 1);

    return {
      root,
      iv,
      rootMidi,
      rootSpelled: root.label,
      targetMidi,
      targetPc,
      targetSpelled,
      invLowMidi,
      invHighMidi,
    };
  }

  // ==================== 5 讲音程专业教程 ====================
  const CHAPTERS = [
    {
      id: 'iv1',
      num: '第 1 讲',
      title: '音程的两大要素：度数与性质',
      tag: '核心概念',
      summary: '音程是和弦与旋律的最小积木——用「度数 + 性质」精准描述任意两个音的距离。',
      sections: [
        {
          heading: '1. 旋律音程 vs 和声音程',
          html: `<strong>音程（Interval）</strong>就是两个音之间的音高距离：
          <ul>
            <li><strong>旋律音程</strong>：两个音<strong>一前一后</strong>响起（构成旋律线的起伏跳动）。</li>
            <li><strong>和声音程</strong>：两个音<strong>同时</strong>响起（构成双音与和弦的协和/紧张色彩）。</li>
          </ul>`,
          actions: [
            { label: '▶ 旋律音程（先 C 后 E）', run: (api) => api.playPair(60, 64, false) },
            { label: '▶ 和声音程（C 与 E 同时响）', run: (api) => api.playPair(60, 64, true) },
          ],
        },
        {
          heading: '2. 音乐学院必背：度数分组与性质口诀',
          html: `音程名称 = <strong>性质（纯/大/小/增/减） + 度数（包含几个自然字母）</strong>。记住两条铁律：
          <ul>
            <li><strong>「1、4、5、8 无大小」</strong>：一度、四度、五度、八度只能叫<strong>纯（Perfect）</strong>，扩大半音变<strong>增</strong>，缩小半音变<strong>减</strong>。<br/>变化链：<code>减 ← 纯 → 增</code></li>
            <li><strong>「2、3、6、7 无纯」</strong>：二度、三度、六度、七度分<strong>大（Major）</strong>与<strong>小（Minor）</strong>（大比小多 1 个半音）。<br/>变化链：<code>减 ← 小 ← 大 → 增</code></li>
          </ul>
          💡 <strong>为什么和弦离不了音程？</strong> 大三和弦 = <code>大三度 + 小三度</code>（1–3–5），小三和弦 = <code>小三度 + 大三度</code>（1–♭3–5）——看懂音程，所有和弦公式瞬间透明！`,
          actions: [
            { label: '☀️ 听大三度 C→E（4半音）', run: (api) => api.selectAndPlay('C', 'M3') },
            { label: '🌙 听小三度 C→E♭（3半音）', run: (api) => api.selectAndPlay('C', 'm3') },
            { label: '⚡ 听纯五度 C→G（7半音）', run: (api) => api.selectAndPlay('C', 'P5') },
          ],
        },
      ],
    },
    {
      id: 'iv2',
      num: '第 2 讲',
      title: '0–12 半音音程全表与歌曲记忆锚点',
      tag: '全表速查',
      summary: '用熟悉旋律记住 13 个基础音程的声响，点表里任意一行就能立刻听旋律+和声！',
      sections: [
        {
          heading: '1. 十二平均律内全部 13 个基础音程（点击任意行试听）',
          html: '下面这张表汇总了从 0 半音到 12 半音的全部单音程。点击右侧试听按钮，马上在下方实验室同步画出五线谱和吉他指板位置：',
          hasIntervalTable: true,
        },
      ],
    },
    {
      id: 'iv3',
      num: '第 3 讲',
      title: '协和度分级与「三全音」解决奥秘',
      tag: '和声动力',
      summary: '为什么有些双音听着极稳、有些却让人浑身发痒？揭秘属七和弦解决回主和弦的底层引擎。',
      sections: [
        {
          heading: '1. 音程的四大协和等级',
          html: `<ul>
            <li><strong>极完全协和</strong>：纯一度（1:1）、纯八度（2:1）——如出一辙，空旷融合。</li>
            <li><strong>完全协和</strong>：纯五度（3:2）、纯四度（4:3）——稳固有力，摇滚吉他强力和弦（Power Chord）就只弹根音 + 纯五度！</li>
            <li><strong>不完全协和</strong>：<strong>大/小三度、大/小六度</strong>——既悦耳又带明暗情感，是流行和声的“甜蜜区”。</li>
            <li><strong>不协和音程</strong>：大/小二度、大/小七度、以及 6 半音的<strong>三全音（增四度/减五度）</strong>——制造动势、紧张与高级爵士/R&B 色彩。</li>
          </ul>`,
          actions: [
            { label: '1. 听完全协和：纯五度 (C+G)', run: (api) => api.playPair(60, 67, true) },
            { label: '2. 听甜美色彩：大三度 (C+E)', run: (api) => api.playPair(60, 64, true) },
            { label: '3. 听极度紧张：三全音 (B+F)', run: (api) => api.playPair(59, 65, true) },
          ],
        },
        {
          heading: '2. 为什么 G7 → C 听起来那么“爽”？（三全音反向解决）',
          html: `在 C 大调里，属七和弦 <strong><code>G7（G – B – D – F）</code></strong> 内部藏着一对 6 半音的<strong>三全音 <code>B + F</code></strong>：
          <ul>
            <li>导音 <strong><code>B</code></strong> 向上半音吸向 <strong><code>C</code></strong></li>
            <li>七音 <strong><code>F</code></strong> 向下半音落向 <strong><code>E</code></strong></li>
          </ul>
          一对极度不协和的 <code>B + F</code>，各走 1 个半音瞬间化成甜美稳定的大三度 <code>C + E</code>——这就是整个西方古典与现代流行和声最强大的驱动力！`,
          actions: [
            { label: '✨ 亲耳听：三全音 (B+F) → 解决到 (C+E)！', run: (api) => api.playTritoneResolution() },
          ],
        },
      ],
    },
    {
      id: 'iv4',
      num: '第 4 讲',
      title: '音程转位与复音程（9/11/13 和弦的由来）',
      tag: '进阶推导',
      summary: '掌握“相加等于 9”的转位口诀，以及一秒看穿 add9、m11、13 这种炫酷和弦的秘密。',
      sections: [
        {
          heading: '1. 音程转位（Inversion）：把低音翻高一个八度',
          html: `把音程下面的音翻高八度放到上面，叫<strong>音程转位</strong>。只需记住两条万能公式：
          <ul>
            <li><strong>度数相加 = 9</strong>（<code>原度数 + 转位度数 = 9</code>）：如 3 度 ↔ 6 度，5 度 ↔ 4 度，2 度 ↔ 7 度。</li>
            <li><strong>性质互换</strong>：<strong><code>大 ↔ 小</code>、<code>增 ↔ 减</code>、<code>纯 ↔ 纯</code></strong>（半音数之和永远 = 12）。</li>
          </ul>
          例：<code>C → E</code> 是<strong>大三度（4半）</strong> → 转位成 <code>E → C</code> 就是<strong>小六度（8半）</strong>！`,
          actions: [
            { label: '▶ 听大三度 (C→E) 与转位小六度 (E→C)', run: (api) => api.playInversionPair('C', 'M3') },
            { label: '▶ 听纯五度 (C→G) 与转位纯四度 (G→C)', run: (api) => api.playInversionPair('C', 'P5') },
          ],
        },
        {
          heading: '2. 复音程（Compound Intervals）= 流行编曲的高级“延伸音”',
          html: `超过纯八度的音程叫<strong>复音程</strong>，公式极简单：<strong><code>复音程度数 − 7 = 对应单音程</code></strong>！
          <ul>
            <li><strong>9 度</strong> = 高八度的 <strong>2 度</strong>（例：C 大调的 9 音是高八度 <code>D</code> → <code>Cmaj9 / Cadd9</code>）</li>
            <li><strong>11 度</strong> = 高八度的 <strong>4 度</strong>（例：C 的 11 音是高八度 <code>F</code> → <code>Am11</code> 超级温柔！）</li>
            <li><strong>13 度</strong> = 高八度的 <strong>6 度</strong>（例：C 的 13 音是高八度 <code>A</code> → 爵士/R&B 华丽收尾）</li>
          </ul>`,
          actions: [
            { label: '✨ 在实验室听大九度 (M9)', run: (api) => api.selectAndPlay('C', 'M9') },
            { label: '✨ 听纯十一度 (P11)', run: (api) => api.selectAndPlay('C', 'P11') },
            { label: '✨ 听大十三度 (M13)', run: (api) => api.selectAndPlay('C', 'M13') },
          ],
        },
      ],
    },
    {
      id: 'iv5',
      num: '第 5 讲',
      title: '吉他指板上的音程几何图谱',
      tag: '吉他手外挂',
      summary: '把音程变成指板上的“固定图形”，不用死记音名也能在全指板自由推算和弦与 Solo！',
      sections: [
        {
          heading: '1. 记住这 5 个黄金图形（注意 3弦→2弦 右移 1 品补偿！）',
          html: `吉他标准调弦相邻弦之间都是<strong>纯四度</strong>，唯独 <strong>3 弦(G) 到 2 弦(B) 是大三度</strong>（少 1 个半音）。所以记住低音弦区域的图形，跨过 2 弦时把高音往右多移 1 品即可：
          <ul>
            <li><strong>纯四度</strong>：下一弦<strong>同品</strong>（直上直下）</li>
            <li><strong>纯五度（强力和弦）</strong>：下一弦往右 <strong>+2 品</strong></li>
            <li><strong>大三度</strong>：下一弦往左 <strong>-1 品</strong>（3→2 弦变同品）</li>
            <li><strong>小三度</strong>：下一弦往左 <strong>-2 品</strong>，或同弦右移 <strong>+3 品</strong></li>
            <li><strong>纯八度</strong>：隔一根弦往右 <strong>+2 品</strong>（跨 2 弦变 <strong>+3 品</strong>）</li>
          </ul>`,
          actions: [
            { label: '🎸 指板看 G 纯五度形状', run: (api) => api.selectAndPlay('G', 'P5') },
            { label: '🎸 指板看 G 大三度形状', run: (api) => api.selectAndPlay('G', 'M3') },
            { label: '🎸 指板看 G 纯八度形状', run: (api) => api.selectAndPlay('G', 'P8') },
          ],
        },
      ],
    },
  ];

  // ==================== 模块状态 ====================
  const state = {
    activeChapterId: 'iv1',
    rootId: 'C',
    intervalId: 'M3',
    completedChapters: loadDone(),
  };

  function loadDone() {
    try {
      const raw = localStorage.getItem('chuncao_intervals_done');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveDone() {
    try {
      localStorage.setItem('chuncao_intervals_done', JSON.stringify(state.completedChapters));
    } catch {
      // ignore
    }
  }

  function playInterval(mode = 'both') {
    const S = window.SoundEngine;
    const pair = computeIntervalPair(state.rootId, state.intervalId);
    const now = S.now();

    if (mode === 'melodic_up') {
      S.playNote(pair.rootMidi, { when: now, duration: 0.75, velocity: 0.84 });
      S.playNote(pair.targetMidi, { when: now + 0.45, duration: 1.0, velocity: 0.84 });
    } else if (mode === 'melodic_down') {
      S.playNote(pair.targetMidi, { when: now, duration: 0.75, velocity: 0.84 });
      S.playNote(pair.rootMidi, { when: now + 0.45, duration: 1.0, velocity: 0.84 });
    } else if (mode === 'harmonic') {
      S.playNote(pair.rootMidi, { when: now, duration: 1.5, velocity: 0.78 });
      S.playNote(pair.targetMidi, { when: now, duration: 1.5, velocity: 0.78 });
    } else if (mode === 'inversion') {
      S.playNote(pair.invLowMidi, { when: now, duration: 0.7, velocity: 0.82 });
      S.playNote(pair.invHighMidi, { when: now + 0.42, duration: 0.9, velocity: 0.82 });
      S.playNote(pair.invLowMidi, { when: now + 1.15, duration: 1.25, velocity: 0.76 });
      S.playNote(pair.invHighMidi, { when: now + 1.15, duration: 1.25, velocity: 0.76 });
    } else {
      // 先旋律上行，再和声同时响（最利练耳！）
      S.playNote(pair.rootMidi, { when: now, duration: 0.55, velocity: 0.82 });
      S.playNote(pair.targetMidi, { when: now + 0.42, duration: 0.65, velocity: 0.82 });
      S.playNote(pair.rootMidi, { when: now + 1.05, duration: 1.35, velocity: 0.78 });
      S.playNote(pair.targetMidi, { when: now + 1.05, duration: 1.35, velocity: 0.78 });
    }
  }

  // 绘制双音音程五线谱（左侧和声叠置 + 右侧旋律展开）
  function renderIntervalStaff(container, pair) {
    const Staff = window.StaffRenderer;
    if (!container || !Staff) return;

    const p1 = Staff.spelledNoteToStaffPos(pair.rootMidi, pair.rootSpelled);
    const p2 = Staff.spelledNoteToStaffPos(pair.targetMidi, pair.targetSpelled);

    const lineGap = 12;
    const halfGap = lineGap / 2;
    const topLineY = 42;
    const bottomLineY = topLineY + lineGap * 4;
    const stepToY = (s) => bottomLineY - s * halfGap;
    const width = 390;
    const height = 148;
    const left = 12;
    const right = width - 12;

    const parts = [];
    for (let i = 0; i < 5; i++) {
      const y = topLineY + i * lineGap;
      parts.push(`<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#7d7263" stroke-width="1.2" />`);
    }
    parts.push(`<line x1="${left}" y1="${topLineY}" x2="${left}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.8" />`);
    parts.push(`<line x1="${right - 4}" y1="${topLineY}" x2="${right - 4}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.2" />`);
    parts.push(`<line x1="${right}" y1="${topLineY}" x2="${right}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="2.6" />`);
    parts.push(`<text x="${left + 6}" y="${bottomLineY - 2}" font-size="58" fill="#2b3d33" font-family="'Apple Symbols','Bravura','Noto Music','Segoe UI Symbol',serif" style="user-select:none;">𝄞</text>`);
    parts.push(`<text x="${left + 6}" y="16" font-size="11.5" font-weight="700" fill="#5d6e64">${pair.rootSpelled} → ${pair.targetSpelled}：${pair.iv.name}（${pair.iv.semis} 个半音 · 点击发声）</text>`);

    const ledger = (cx, step) => {
      let s = '';
      if (step <= -2) {
        for (let k = -2; k >= step; k -= 2) {
          const ly = stepToY(k);
          s += `<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`;
        }
      }
      if (step >= 10) {
        for (let k = 10; k <= step; k += 2) {
          const ly = stepToY(k);
          s += `<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`;
        }
      }
      return s;
    };

    // 左侧：和声音程（同时叠置，相邻二度自动错开）
    const hx = 106;
    const isAdjacent = Math.abs(p2.step - p1.step) <= 1;
    const hx2 = isAdjacent ? hx + 11 : hx;
    parts.push(ledger(hx, p1.step));
    parts.push(ledger(hx2, p2.step));
    if (p1.acc) parts.push(`<text x="${hx - 18}" y="${stepToY(p1.step) + 4}" font-size="14" font-weight="800" fill="#2e7d5b">${p1.acc}</text>`);
    if (p2.acc) parts.push(`<text x="${hx - 18}" y="${stepToY(p2.step) + 4}" font-size="14" font-weight="800" fill="#d9822b">${p2.acc}</text>`);
    parts.push(`<ellipse cx="${hx}" cy="${stepToY(p1.step)}" rx="6.3" ry="4.5" transform="rotate(-18 ${hx} ${stepToY(p1.step)})" fill="#2e7d5b" data-iv-play="harmonic" style="cursor:pointer;" />`);
    parts.push(`<ellipse cx="${hx2}" cy="${stepToY(p2.step)}" rx="6.3" ry="4.5" transform="rotate(-18 ${hx2} ${stepToY(p2.step)})" fill="#d9822b" data-iv-play="harmonic" style="cursor:pointer;" />`);
    parts.push(`<text x="${hx}" y="${height - 8}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5d6e64">和声音程</text>`);

    // 分隔虚线
    parts.push(`<line x1="168" y1="${topLineY - 6}" x2="168" y2="${bottomLineY + 6}" stroke="#d5ccbc" stroke-width="1.2" stroke-dasharray="3 3" />`);

    // 右侧：旋律音程（先根音后目标音）
    const mx1 = 232;
    const mx2 = 316;
    [
      { pos: p1, x: mx1, color: '#2e7d5b', role: '根音', midi: pair.rootMidi },
      { pos: p2, x: mx2, color: '#d9822b', role: pair.iv.short, midi: pair.targetMidi },
    ].forEach((n, idx) => {
      const cy = stepToY(n.pos.step);
      const stemUp = n.pos.step < 4;
      const sx = stemUp ? n.x + 5.8 : n.x - 5.8;
      const sy2 = stemUp ? cy - 26 : cy + 26;
      parts.push(ledger(n.x, n.pos.step));
      parts.push(`<line x1="${sx}" y1="${cy}" x2="${sx}" y2="${sy2}" stroke="${n.color}" stroke-width="1.5" />`);
      if (n.pos.acc) parts.push(`<text x="${n.x - 18}" y="${cy + 4}" font-size="14" font-weight="800" fill="${n.color}">${n.pos.acc}</text>`);
      parts.push(`<ellipse cx="${n.x}" cy="${cy}" rx="6.3" ry="4.5" transform="rotate(-18 ${n.x} ${cy})" fill="${n.color}" data-iv-note="${idx}" style="cursor:pointer;" />`);
      parts.push(`<text x="${n.x}" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="${n.color}">${n.pos.label}</text>`);
      parts.push(`<text x="${n.x}" y="${height - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="#5d6e64">${n.role} · ${n.pos.positionText.replace('(中央C)', '').replace('(G线)', '')}</text>`);
    });

    // 连接弧线标出半音距离
    parts.push(`<path d="M ${mx1 + 8} ${topLineY - 12} Q ${(mx1 + mx2) / 2} ${topLineY - 22} ${mx2 - 8} ${topLineY - 12}" fill="none" stroke="#d9822b" stroke-width="1.4" stroke-dasharray="3 2" />`);
    parts.push(`<text x="${(mx1 + mx2) / 2}" y="${topLineY - 18}" text-anchor="middle" font-size="10" font-weight="800" fill="#d9822b">+${pair.iv.semis} 半音</text>`);

    container.innerHTML = `<svg class="staff-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${pair.iv.name} 五线谱">${parts.join('')}</svg>`;

    container.querySelectorAll('[data-iv-play="harmonic"]').forEach((el) => {
      el.addEventListener('click', () => playInterval('harmonic'));
    });
    container.querySelectorAll('[data-iv-note]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.ivNote);
        window.SoundEngine.playNote(idx === 0 ? pair.rootMidi : pair.targetMidi, { duration: 1.1 });
      });
    });
  }

  function renderIntervalFretboard(pair) {
    const fb = document.getElementById('iv-fretboard');
    if (!fb) return;
    const T = window.MusicTheory;
    const S = window.SoundEngine;

    fb.innerHTML = '';
    T.GUITAR_STRINGS.forEach((str) => {
      const row = document.createElement('div');
      row.className = 'fb-row';
      row.style.setProperty('--string-thickness', `${str.thickness}px`);

      const lbl = document.createElement('span');
      lbl.className = 'fb-string-label';
      lbl.textContent = `${str.num}弦`;
      row.appendChild(lbl);

      for (let fret = 0; fret <= 12; fret++) {
        const midi = str.openMidi + fret;
        const pc = midi % 12;
        const isRoot = pc === pair.root.pc;
        const isTarget = pc === pair.targetPc && !isRoot;

        const cell = document.createElement('div');
        cell.className = `fb-cell${fret === 0 ? ' nut' : ''}`;
        const dot = document.createElement('span');
        dot.className = 'fb-dot';
        if (isRoot) {
          dot.classList.add('is-root');
          dot.textContent = pair.rootSpelled;
        } else if (isTarget) {
          dot.classList.add('in-chord');
          dot.textContent = pair.targetSpelled;
        } else {
          dot.textContent = T.NOTE_NAMES[pc];
        }
        cell.appendChild(dot);
        cell.addEventListener('click', () => {
          S.playNote(midi, { duration: 1.15 });
          dot.classList.add('ringing');
          setTimeout(() => dot.classList.remove('ringing'), 360);
        });
        row.appendChild(cell);
      }
      fb.appendChild(row);
    });

    const nums = document.createElement('div');
    nums.className = 'fb-fret-nums';
    const markers = new Set([3, 5, 7, 9, 12]);
    for (let f = 0; f <= 12; f++) {
      const sp = document.createElement('span');
      sp.textContent = f === 0 ? '空弦' : `${f}品`;
      if (markers.has(f)) sp.classList.add('marker');
      nums.appendChild(sp);
    }
    fb.appendChild(nums);
  }

  function renderIntervalLab() {
    const pair = computeIntervalPair(state.rootId, state.intervalId);

    // 1. 音程选择网格
    const grid = document.getElementById('iv-selector-grid');
    if (grid) {
      grid.innerHTML = '';
      INTERVALS.forEach((iv) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `iv-chip${state.intervalId === iv.id ? ' active' : ''}${iv.isCompound ? ' compound' : ''}`;
        btn.innerHTML = `
          <span class="iv-chip-semi">${iv.semis} 半音</span>
          <strong>${iv.name}</strong>
          <small>${iv.short}</small>
        `;
        btn.addEventListener('click', () => {
          state.intervalId = iv.id;
          renderIntervalLab();
          playInterval('both');
        });
        grid.appendChild(btn);
      });
    }

    // 2. 详情卡
    const detailEl = document.getElementById('iv-detail-info');
    if (detailEl) {
      detailEl.innerHTML = `
        <div class="iv-header-line">
          <span class="chord-pill">${pair.rootSpelled} → ${pair.targetSpelled}</span>
          <strong style="font-size:17px;">${pair.iv.name}</strong>
          <span class="chord-degree-tag">${pair.iv.en}</span>
          <span class="cons-badge ${pair.iv.consClass}">${pair.iv.consonance}</span>
        </div>
        <div class="scale-summary-grid" style="margin-top:12px;margin-bottom:0;">
          <div><span class="meta-k">半音距离 &amp; 听觉色彩</span><span><strong>${pair.iv.semis} 个半音</strong> · ${pair.iv.feel}</span></div>
          <div><span class="meta-k">经典歌曲记忆锚点</span><span>${pair.iv.songRef}</span></div>
          <div><span class="meta-k">转位音程 / 复音程还原</span><strong>${pair.iv.invName}</strong></div>
          <div><span class="meta-k">吉他指板几何形状</span><span>${pair.iv.guitarShape}</span></div>
        </div>
      `;
    }

    // 3. 五线谱 + 指板
    renderIntervalStaff(document.getElementById('iv-staff-host'), pair);
    renderIntervalFretboard(pair);
  }

  function renderChapters() {
    const sidebar = document.getElementById('iv-chapter-list');
    const detail = document.getElementById('iv-chapter-detail');
    if (!sidebar || !detail) return;

    sidebar.innerHTML = '';
    CHAPTERS.forEach((ch) => {
      const done = state.completedChapters.includes(ch.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lesson-nav-item${state.activeChapterId === ch.id ? ' active' : ''}`;
      btn.innerHTML = `
        <div class="lesson-nav-top">
          <span>${ch.num} · ${ch.tag}</span>
          <span>${done ? '✅ 已掌握' : '待学习'}</span>
        </div>
        <div class="lesson-nav-title">${ch.title}</div>
      `;
      btn.addEventListener('click', () => {
        state.activeChapterId = ch.id;
        renderChapters();
      });
      sidebar.appendChild(btn);
    });

    const cur = CHAPTERS.find((c) => c.id === state.activeChapterId) || CHAPTERS[0];
    const isDone = state.completedChapters.includes(cur.id);
    detail.innerHTML = `
      <div class="pro-chapter-head">
        <span class="pro-unit-tag">专业乐理 · 第二单元：音程关系</span>
        <h2>${cur.num}：${cur.title}</h2>
        <p class="lesson-meta">${cur.summary}</p>
      </div>
    `;

    const api = {
      playPair: (m1, m2, harmonic) => {
        const S = window.SoundEngine;
        const now = S.now();
        if (harmonic) {
          S.playNote(m1, { when: now, duration: 1.4, velocity: 0.78 });
          S.playNote(m2, { when: now, duration: 1.4, velocity: 0.78 });
        } else {
          S.playNote(m1, { when: now, duration: 0.7, velocity: 0.82 });
          S.playNote(m2, { when: now + 0.45, duration: 0.9, velocity: 0.82 });
        }
      },
      selectAndPlay: (rootId, intervalId) => {
        state.rootId = rootId;
        state.intervalId = intervalId;
        const rootSel = document.getElementById('iv-root-select');
        if (rootSel) rootSel.value = rootId;
        renderIntervalLab();
        playInterval('both');
      },
      playTritoneResolution: () => {
        const S = window.SoundEngine;
        const now = S.now();
        // B3 (59) + F4 (65) 三全音 -> C4 (60) + E4 (64) 大三度
        S.playNote(59, { when: now, duration: 1.1, velocity: 0.8 });
        S.playNote(65, { when: now, duration: 1.1, velocity: 0.8 });
        S.playNote(60, { when: now + 1.2, duration: 1.7, velocity: 0.82 });
        S.playNote(64, { when: now + 1.2, duration: 1.7, velocity: 0.82 });
      },
      playInversionPair: (rootId, intervalId) => {
        state.rootId = rootId;
        state.intervalId = intervalId;
        const rootSel = document.getElementById('iv-root-select');
        if (rootSel) rootSel.value = rootId;
        renderIntervalLab();
        playInterval('both');
        setTimeout(() => playInterval('inversion'), 2350);
      },
    };

    cur.sections.forEach((sec) => {
      const block = document.createElement('div');
      block.className = 'lesson-block';
      block.innerHTML = `<h3>${sec.heading}</h3><div class="pro-sec-body">${sec.html}</div>`;

      if (sec.hasIntervalTable) {
        const tableWrap = document.createElement('div');
        tableWrap.style.overflowX = 'auto';
        const rows = INTERVALS.filter((i) => !i.isCompound).map((iv) => `
          <tr>
            <td><strong>${iv.semis}</strong></td>
            <td><strong>${iv.name}</strong> <small style="color:#5d6e64;">${iv.short}</small></td>
            <td><span class="cons-badge ${iv.consClass}">${iv.consonance}</span></td>
            <td>${iv.songRef}</td>
            <td><button type="button" class="btn btn-mini" data-table-iv="${iv.id}">▶ 试听</button></td>
          </tr>
        `).join('');
        tableWrap.innerHTML = `
          <table class="rhythm-note-table">
            <thead><tr><th>半音</th><th>音程名称</th><th>协和度</th><th>歌曲记忆锚点</th><th>操作</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        `;
        tableWrap.querySelectorAll('[data-table-iv]').forEach((b) => {
          b.addEventListener('click', () => api.selectAndPlay(state.rootId, b.dataset.tableIv));
        });
        block.appendChild(tableWrap);
      }

      if (sec.actions && sec.actions.length) {
        const row = document.createElement('div');
        row.className = 'lesson-demo-row';
        sec.actions.forEach((act) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn btn-soft';
          b.textContent = act.label;
          b.addEventListener('click', () => act.run(api));
          row.appendChild(b);
        });
        block.appendChild(row);
      }

      detail.appendChild(block);
    });

    const footer = document.createElement('div');
    footer.className = 'lesson-footer';
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = isDone ? 'btn btn-ghost' : 'btn btn-primary';
    doneBtn.textContent = isDone ? '取消本讲打卡' : '✅ 听懂啦！打卡本讲';
    doneBtn.addEventListener('click', () => {
      if (isDone) {
        state.completedChapters = state.completedChapters.filter((id) => id !== cur.id);
      } else {
        state.completedChapters = [...new Set([...state.completedChapters, cur.id])];
      }
      saveDone();
      renderChapters();
      updateBadge();
    });

    const idx = CHAPTERS.findIndex((c) => c.id === cur.id);
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-soft';
    if (idx < CHAPTERS.length - 1) {
      nextBtn.textContent = `下一讲：${CHAPTERS[idx + 1].num} →`;
      nextBtn.addEventListener('click', () => {
        state.activeChapterId = CHAPTERS[idx + 1].id;
        renderChapters();
      });
    } else {
      nextBtn.textContent = '👂 去练耳测验（模式 E 音程听辨）→';
      nextBtn.addEventListener('click', () => {
        document.querySelector('.nav-tab[data-tab="quiz"]')?.click();
        document.querySelector('[data-quiz-mode="interval"]')?.click();
      });
    }
    footer.appendChild(doneBtn);
    footer.appendChild(nextBtn);
    detail.appendChild(footer);
  }

  function updateBadge() {
    const el = document.getElementById('iv-pro-progress');
    if (el) el.textContent = `音程单元进度：${state.completedChapters.length} / ${CHAPTERS.length} 讲`;
  }

  function init() {
    const rootSel = document.getElementById('iv-root-select');
    if (!rootSel) return;

    rootSel.innerHTML = ROOTS.map((r) => `<option value="${r.id}">${r.label}</option>`).join('');
    rootSel.value = state.rootId;
    rootSel.addEventListener('change', (e) => {
      state.rootId = e.target.value;
      renderIntervalLab();
    });

    document.getElementById('btn-iv-both')?.addEventListener('click', () => playInterval('both'));
    document.getElementById('btn-iv-up')?.addEventListener('click', () => playInterval('melodic_up'));
    document.getElementById('btn-iv-down')?.addEventListener('click', () => playInterval('melodic_down'));
    document.getElementById('btn-iv-harm')?.addEventListener('click', () => playInterval('harmonic'));
    document.getElementById('btn-iv-inv')?.addEventListener('click', () => playInterval('inversion'));

    renderChapters();
    updateBadge();
    renderIntervalLab();
  }

  return {
    INTERVALS,
    ROOTS,
    computeIntervalPair,
    init,
  };
})();
