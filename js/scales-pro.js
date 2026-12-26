// 春草的音乐教室 · 专业乐理第一单元：音阶系统精讲与互动实验室

window.ScalesPro = (() => {
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const NATURAL_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  const ROOTS = [
    { id: 'C',  label: 'C',  pc: 0,  letterIdx: 0, preferFlat: false, keySig: '0 升降号（全白键）' },
    { id: 'G',  label: 'G',  pc: 7,  letterIdx: 4, preferFlat: false, keySig: '1 个升号（F♯）' },
    { id: 'D',  label: 'D',  pc: 2,  letterIdx: 1, preferFlat: false, keySig: '2 个升号（F♯, C♯）' },
    { id: 'A',  label: 'A',  pc: 9,  letterIdx: 5, preferFlat: false, keySig: '3 个升号（F♯, C♯, G♯）' },
    { id: 'E',  label: 'E',  pc: 4,  letterIdx: 2, preferFlat: false, keySig: '4 个升号（F♯, C♯, G♯, D♯）' },
    { id: 'B',  label: 'B',  pc: 11, letterIdx: 6, preferFlat: false, keySig: '5 个升号（F♯, C♯, G♯, D♯, A♯）' },
    { id: 'F#', label: 'F♯', pc: 6,  letterIdx: 3, preferFlat: false, keySig: '6 个升号（F♯–E♯）' },
    { id: 'Db', label: 'D♭', pc: 1,  letterIdx: 1, preferFlat: true,  keySig: '5 个降号（B♭, E♭, A♭, D♭, G♭）' },
    { id: 'Ab', label: 'A♭', pc: 8,  letterIdx: 5, preferFlat: true,  keySig: '4 个降号（B♭, E♭, A♭, D♭）' },
    { id: 'Eb', label: 'E♭', pc: 3,  letterIdx: 2, preferFlat: true,  keySig: '3 个降号（B♭, E♭, A♭）' },
    { id: 'Bb', label: 'B♭', pc: 10, letterIdx: 6, preferFlat: true,  keySig: '2 个降号（B♭, E♭）' },
    { id: 'F',  label: 'F',  pc: 5,  letterIdx: 3, preferFlat: true,  keySig: '1 个降号（B♭）' },
  ];

  // 12 种专业音阶完整数据库
  const SCALES = [
    {
      id: 'major',
      name: '自然大调 (Major / Ionian)',
      group: '基础大小调',
      intervals: [0, 2, 4, 5, 7, 9, 11],
      degrees: ['1', '2', '3', '4', '5', '6', '7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 上主音', 'Ⅲ 中音', 'Ⅳ 下属音', 'Ⅴ 属音', 'Ⅵ 下中音', 'Ⅶ 导音'],
      characteristicIdx: [6],
      formula: '全 – 全 – 半 – 全 – 全 – 全 – 半',
      color: '明亮、开阔、积极稳定，是西洋乐理所有音级与和弦命名的基准参照系。',
      usage: '流行歌、民谣、乡村、颂歌以及绝大多数音乐理论分析的起点。',
      isSevenNote: true,
    },
    {
      id: 'natural_minor',
      name: '自然小调 (Natural Minor / Aeolian)',
      group: '基础大小调',
      intervals: [0, 2, 3, 5, 7, 8, 10],
      degrees: ['1', '2', '♭3', '4', '5', '♭6', '♭7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 上主音', '♭Ⅲ 小中音', 'Ⅳ 下属音', 'Ⅴ 属音', '♭Ⅵ 小下中音', '♭Ⅶ 下主音'],
      characteristicIdx: [2, 5, 6],
      formula: '全 – 半 – 全 – 全 – 半 – 全 – 全',
      color: '抒情、忧郁、深沉克制；特征音是降 3 音（♭3），决定小调色彩。',
      usage: '流行抒情、R&B、Afrobeats、摇滚与影视配乐最常用的小调骨架。',
      isSevenNote: true,
    },
    {
      id: 'harmonic_minor',
      name: '和声小调 (Harmonic Minor)',
      group: '基础大小调',
      intervals: [0, 2, 3, 5, 7, 8, 11],
      degrees: ['1', '2', '♭3', '4', '5', '♭6', '♮7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 上主音', '♭Ⅲ 小中音', 'Ⅳ 下属音', 'Ⅴ 属音', '♭Ⅵ 小下中音', '♮Ⅶ 导音'],
      characteristicIdx: [6],
      formula: '全 – 半 – 全 – 全 – 半 – 增二(3半) – 半',
      color: '将自然小调第 7 音升高半音变成强力导音（♮7→1），♭6 到 ♮7 的增二度带有强烈戏剧与异域张力。',
      usage: '古典和声（让小调 5 级变成属七和弦 V7→i）、弗拉门戈、新古典金属、R&B 过门。',
      isSevenNote: true,
    },
    {
      id: 'melodic_minor',
      name: '旋律小调 (Melodic / Jazz Minor)',
      group: '基础大小调',
      intervals: [0, 2, 3, 5, 7, 9, 11],
      degrees: ['1', '2', '♭3', '4', '5', '♮6', '♮7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 上主音', '♭Ⅲ 小中音', 'Ⅳ 下属音', 'Ⅴ 属音', '♮Ⅵ 大六音', '♮Ⅶ 导音'],
      characteristicIdx: [5, 6],
      formula: '全 – 半 – 全 – 全 – 全 – 全 – 半',
      color: '前半段小调（♭3）、后半段大调（♮6, ♮7），消除增二度让旋律顺滑优雅，古典下行常还原为自然小调。',
      usage: '古典旋律写作、现代爵士即兴（Jazz Minor）与高阶 Neo-Soul。',
      isSevenNote: true,
    },
    {
      id: 'major_pentatonic',
      name: '大调五声音阶 (Major Pentatonic)',
      group: '吉他实战音阶',
      intervals: [0, 2, 4, 7, 9],
      degrees: ['1', '2', '3', '5', '6'],
      degreeNames: ['1 (宫)', '2 (商)', '3 (角)', '5 (徵)', '6 (羽)'],
      characteristicIdx: [2, 4],
      formula: '全 – 全 – 小三(3半) – 全 – 小三(3半)',
      color: '去掉大调里最易冲突的 4、7 两个半音倾向音，清澈温暖，也正是中国传统五声（宫商角徵羽）结构。',
      usage: '华语流行、国风、民谣吉他指弹、乡村与顺耳即兴旋律。',
      isSevenNote: false,
    },
    {
      id: 'minor_pentatonic',
      name: '小调五声音阶 (Minor Pentatonic)',
      group: '吉他实战音阶',
      intervals: [0, 3, 5, 7, 10],
      degrees: ['1', '♭3', '4', '5', '♭7'],
      degreeNames: ['1 根音', '♭3 小三', '4 纯四', '5 纯五', '♭7 小七'],
      characteristicIdx: [1, 4],
      formula: '小三(3半) – 全 – 全 – 小三(3半) – 全',
      color: '吉他手最顺手的万能 Solo 武器，律动感极强，在指板上把位工整。',
      usage: '几乎覆盖摇滚、流行、R&B、Funk、Afrobeats 与布鲁斯吉他即兴。',
      isSevenNote: false,
    },
    {
      id: 'blues',
      name: '布鲁斯音阶 (Blues Scale)',
      group: '吉他实战音阶',
      intervals: [0, 3, 5, 6, 7, 10],
      degrees: ['1', '♭3', '4', '♭5', '5', '♭7'],
      degreeNames: ['1 根音', '♭3 小三', '4 纯四', '♭5 蓝调音', '5 纯五', '♭7 小七'],
      characteristicIdx: [3],
      formula: '小三 – 全 – 半 – 半 – 小三 – 全',
      color: '在小调五声中加入灵魂“蓝调音” ♭5（Blue Note），立刻产生微醺、骚气与张力。',
      usage: '布鲁斯、R&B、Neo-Soul、Funk 吉他推弦与律动加花。',
      isSevenNote: false,
    },
    {
      id: 'dorian',
      name: '多利亚调式 (Dorian Mode)',
      group: '教会调式 (Modes)',
      intervals: [0, 2, 3, 5, 7, 9, 10],
      degrees: ['1', '2', '♭3', '4', '5', '♮6', '♭7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 大二', '♭Ⅲ 小三', 'Ⅳ 纯四', 'Ⅴ 纯五', '♮Ⅵ 大六(特征)', '♭Ⅶ 小七'],
      characteristicIdx: [5],
      formula: '全 – 半 – 全 – 全 – 全 – 半 – 全',
      color: '比自然小调明亮一格（特征音 ♮6），忧郁里透着摩登酷感，没有沉重苦情味。',
      usage: 'R&B、Funk、Neo-Soul、City Pop 与现代 Afro 编曲最爱用的小调式！',
      isSevenNote: true,
    },
    {
      id: 'lydian',
      name: '利底亚调式 (Lydian Mode)',
      group: '教会调式 (Modes)',
      intervals: [0, 2, 4, 6, 7, 9, 11],
      degrees: ['1', '2', '3', '♯4', '5', '6', '7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 大二', 'Ⅲ 大三', '♯Ⅳ 增四(特征)', 'Ⅴ 纯五', 'Ⅵ 大六', 'Ⅶ 大七'],
      characteristicIdx: [3],
      formula: '全 – 全 – 全 – 半 – 全 – 全 – 半',
      color: '大调的 4 音升高半音（♯4），带来悬浮、梦幻、宇宙/童话般的电影配乐色彩。',
      usage: '奇幻电影配乐、梦幻流行（Dream Pop）、爵士大七和弦（maj7#11）即兴。',
      isSevenNote: true,
    },
    {
      id: 'mixolydian',
      name: '混合利底亚调式 (Mixolydian Mode)',
      group: '教会调式 (Modes)',
      intervals: [0, 2, 4, 5, 7, 9, 10],
      degrees: ['1', '2', '3', '4', '5', '6', '♭7'],
      degreeNames: ['Ⅰ 主音', 'Ⅱ 大二', 'Ⅲ 大三', 'Ⅳ 纯四', 'Ⅴ 纯五', 'Ⅵ 大六', '♭Ⅶ 小七(特征)'],
      characteristicIdx: [6],
      formula: '全 – 全 – 半 – 全 – 全 – 半 – 全',
      color: '大调的 7 音降低半音（♭7），阳光中带着洒脱、随性和律动摇摆感。',
      usage: '经典摇滚、Funk、Afrobeats、属七和弦（G7）伴奏与蓝调摇滚。',
      isSevenNote: true,
    },
    {
      id: 'phrygian',
      name: '弗里吉亚调式 (Phrygian Mode)',
      group: '教会调式 (Modes)',
      intervals: [0, 1, 3, 5, 7, 8, 10],
      degrees: ['1', '♭2', '♭3', '4', '5', '♭6', '♭7'],
      degreeNames: ['Ⅰ 主音', '♭Ⅱ 小二(特征)', '♭Ⅲ 小三', 'Ⅳ 纯四', 'Ⅴ 纯五', '♭Ⅵ 小六', '♭Ⅶ 小七'],
      characteristicIdx: [1],
      formula: '半 – 全 – 全 – 全 – 半 – 全 – 全',
      color: '第 1 音到第 2 音直接是半音（♭2），瞬间带来西班牙弗拉门戈、中东神秘或暗黑压迫感。',
      usage: '弗拉门戈吉他、Trap/Hip-Hop 暗黑 Beat、金属摇滚与异域配乐。',
      isSevenNote: true,
    },
    {
      id: 'chromatic',
      name: '十二平均律半音阶 (Chromatic)',
      group: '底层基础',
      intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      degrees: ['1', '♯1', '2', '♯2', '3', '4', '♯4', '5', '♯5', '6', '♯6', '7'],
      degreeNames: ['0', '+1', '+2', '+3', '+4', '+5', '+6', '+7', '+8', '+9', '+10', '+11'],
      characteristicIdx: [],
      formula: '连续 12 个半音（吉他单弦逐品上行 0→12 品）',
      color: '西洋音乐的全部 12 个音高素材库，所有音阶都是从中挑选子集构成的。',
      usage: '理解全音/半音距离、等音关系、吉他单弦爬格子与爵士经过音。',
      isSevenNote: false,
    },
  ];

  // 五度圈完整 12 调数据（顺时针从 12 点钟 C 大调开始）
  const CIRCLE_OF_FIFTHS = [
    { rootId: 'C',  major: 'C',  minor: 'Am',  sig: '0',  sigDetail: '无升降号' },
    { rootId: 'G',  major: 'G',  minor: 'Em',  sig: '1♯', sigDetail: 'F♯' },
    { rootId: 'D',  major: 'D',  minor: 'Bm',  sig: '2♯', sigDetail: 'F♯, C♯' },
    { rootId: 'A',  major: 'A',  minor: 'F♯m', sig: '3♯', sigDetail: 'F♯, C♯, G♯' },
    { rootId: 'E',  major: 'E',  minor: 'C♯m', sig: '4♯', sigDetail: 'F♯, C♯, G♯, D♯' },
    { rootId: 'B',  major: 'B',  minor: 'G♯m', sig: '5♯', sigDetail: 'F♯, C♯, G♯, D♯, A♯' },
    { rootId: 'F#', major: 'F♯', minor: 'D♯m', sig: '6♯', sigDetail: 'F♯–E♯ (同音 G♭ 6♭)' },
    { rootId: 'Db', major: 'D♭', minor: 'B♭m', sig: '5♭', sigDetail: 'B♭, E♭, A♭, D♭, G♭' },
    { rootId: 'Ab', major: 'A♭', minor: 'Fm',  sig: '4♭', sigDetail: 'B♭, E♭, A♭, D♭' },
    { rootId: 'Eb', major: 'E♭', minor: 'Cm',  sig: '3♭', sigDetail: 'B♭, E♭, A♭' },
    { rootId: 'Bb', major: 'B♭', minor: 'Gm',  sig: '2♭', sigDetail: 'B♭, E♭' },
    { rootId: 'F',  major: 'F',  minor: 'Dm',  sig: '1♭', sigDetail: 'B♭' },
  ];

  const SHARP_NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const FLAT_NAMES  = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'];

  // 严格按乐理规范拼写音阶音名（七声音阶保证 A-G 七个字母各出现一次，绝不混写）
  function buildScaleData(rootId, scaleId) {
    const root = ROOTS.find((r) => r.id === rootId) || ROOTS[0];
    const scale = SCALES.find((s) => s.id === scaleId) || SCALES[0];

    // 计算适合高音谱号阅读的起始 MIDI（A3=57 到 G4=67 之间）
    const baseMidi = root.pc >= 9 ? 48 + root.pc : 60 + root.pc;

    const notes = scale.intervals.map((semi, idx) => {
      const midi = baseMidi + semi;
      const pc = (root.pc + semi) % 12;
      let spelled;

      if (scale.isSevenNote) {
        const letter = LETTERS[(root.letterIdx + idx) % 7];
        const natPc = NATURAL_PC[letter];
        let diff = (pc - natPc + 12) % 12;
        if (diff > 6) diff -= 12;
        if (diff === 0) spelled = letter;
        else if (diff === 1) spelled = `${letter}♯`;
        else if (diff === -1) spelled = `${letter}♭`;
        else if (diff === 2) spelled = `${letter}♯♯`;
        else if (diff === -2) spelled = `${letter}♭♭`;
        else spelled = (root.preferFlat ? FLAT_NAMES : SHARP_NAMES)[pc];
      } else {
        // 五声音阶 / 布鲁斯 / 半音阶按调性偏好拼写
        const useFlat = root.preferFlat || scale.id === 'minor_pentatonic' || scale.id === 'blues';
        spelled = (useFlat ? FLAT_NAMES : SHARP_NAMES)[pc];
      }

      const nextSemi = idx < scale.intervals.length - 1 ? scale.intervals[idx + 1] : 12;
      const stepDiff = nextSemi - semi;
      const stepLabel =
        stepDiff === 1 ? '半 (H)' : stepDiff === 2 ? '全 (W)' : stepDiff === 3 ? '增二/小三 (3H)' : `${stepDiff}半`;

      return {
        idx,
        midi,
        pc,
        spelled,
        degree: scale.degrees[idx],
        degreeName: scale.degreeNames[idx] || scale.degrees[idx],
        stepDiff,
        stepLabel,
        isRoot: idx === 0,
        isCharacteristic: scale.characteristicIdx.includes(idx),
      };
    });

    // 高八度主音，用于完整上行/下行收尾
    const octaveNote = {
      idx: notes.length,
      midi: baseMidi + 12,
      pc: root.pc,
      spelled: root.label,
      degree: '1(高8度)',
      degreeName: '高八度主音',
      isRoot: true,
      isCharacteristic: false,
    };

    return { root, scale, notes, octaveNote };
  }

  // ==================== 5 讲专业乐理体系教程（音阶单元） ====================
  const CHAPTERS = [
    {
      id: 's1',
      num: '第 1 讲',
      title: '十二平均律、半音与全音',
      tag: '底层基石',
      summary: '所有音阶都由「全音」与「半音」像积木一样拼出来，先打牢底层度量单位。',
      sections: [
        {
          heading: '1. 十二平均律（12-TET）与吉他指板的完美对应',
          html: `现代音乐普遍采用<strong>十二平均律</strong>：把一个八度（频率翻倍）均匀切成 <strong>12 个相等的最小音程</strong>，每一格叫 <strong>1 个半音（Half Step / H）</strong>，两个半音合起来叫 <strong>1 个全音（Whole Step / W）</strong>。
          <ul>
            <li><strong>吉他上</strong>：同一根弦上相邻 <strong>1 品 = 1 半音</strong>，隔 1 品（移动 2 品）= <strong>1 全音</strong>，第 12 品正好高一个八度。</li>
            <li><strong>钢琴上</strong>：相邻任意两键（含黑键）= <strong>1 半音</strong>；注意 <strong>E–F（3–4）</strong> 和 <strong>B–C（7–1）</strong> 中间没有黑键，它们天生就是<strong>自然半音</strong>！</li>
          </ul>`,
          actions: [
            { label: '▶ 听半音：C → C♯（紧张贴近）', run: (api) => api.playPair(60, 61) },
            { label: '▶ 听全音：C → D（舒展一步）', run: (api) => api.playPair(60, 62) },
            { label: '▶ 听自然半音：E → F 与 B → C', run: (api) => api.playSeq([64, 65, 71, 72]) },
            { label: '🎸 在下方实验室看 12 半音阶', run: (api) => api.loadLab('C', 'chromatic', true) },
          ],
        },
        {
          heading: '2. 为什么专业乐理严格区分「等音」（如 C♯ ≠ D♭）？',
          html: `在吉他和钢琴上，<code>C♯</code> 和 <code>D♭</code> 按的是同一个位置（实际音高完全一样，叫<strong>等音 / Enharmonic</strong>）。但专业乐理有一条铁律：<strong>规范的七声音阶必须让 C、D、E、F、G、A、B 七个字母各出现且仅出现一次！</strong><br/>
          举个例子：<strong>F 大调</strong>的第 4 音比 A 高半音，我们必须写成 <strong><code>B♭</code></strong>（<code>F G A B♭ C D E</code>），绝不能写成 <code>A♯</code>——否则字母 A 重复出现两次、字母 B 却消失了，五线谱上也会没法标注调号。`,
          actions: [
            { label: '🎼 切到 F 大调验证 B♭ 拼写', run: (api) => api.loadLab('F', 'major', true) },
          ],
        },
      ],
    },
    {
      id: 's2',
      num: '第 2 讲',
      title: '自然大调音阶与「全全半全全全半」',
      tag: '核心基准',
      summary: '掌握全-全-半-全-全-全-半公式与 7 个专业音级名称，能独立推导出全部 12 个大调。',
      sections: [
        {
          heading: '1. 一条公式推导全部 12 个大调',
          html: `无论从哪个音出发，只要严格按 <strong><code>全 – 全 – 半 – 全 – 全 – 全 – 半</code>（W–W–H–W–W–W–H）</strong> 的距离往上走 7 步，就一定得到该音的<strong>自然大调音阶（Major Scale）</strong>：
          <ul>
            <li>从 <strong>C</strong> 出发：<code>C -(全) D -(全) E -(半) F -(全) G -(全) A -(全) B -(半) C</code> → 恰好全白键，0 升降号！</li>
            <li>从 <strong>G</strong> 出发：<code>G – A – B – C – D – E – <strong>F♯</strong> – G</code> → 为了满足第 6→7 音是全音，F 必须升半音成 <strong>F♯</strong>（1 个升号）！</li>
            <li>从 <strong>D</strong> 出发：需要 <strong>F♯、C♯</strong>（2 个升号）。</li>
          </ul>`,
          actions: [
            { label: '▶ C 大调 (0升降)', run: (api) => api.loadLab('C', 'major', true) },
            { label: '▶ G 大调 (1升 F♯)', run: (api) => api.loadLab('G', 'major', true) },
            { label: '▶ D 大调 (2升 F♯,C♯)', run: (api) => api.loadLab('D', 'major', true) },
            { label: '▶ B♭ 大调 (2降 B♭,E♭)', run: (api) => api.loadLab('Bb', 'major', true) },
          ],
        },
        {
          heading: '2. 专业音级名称（Scale Degrees）与听觉功能',
          html: `<table class="rhythm-note-table">
            <thead><tr><th>级数</th><th>中文 / 英文名</th><th>核心功能与听感</th></tr></thead>
            <tbody>
              <tr><td><strong>Ⅰ (1)</strong></td><td>主音 · Tonic</td><td>全曲重心与“家”，最稳定</td></tr>
              <tr><td><strong>Ⅱ (2)</strong></td><td>上主音 · Supertonic</td><td>主音上方一步，常引向属音（2→5→1）</td></tr>
              <tr><td><strong>Ⅲ (3)</strong></td><td>中音 · Mediant</td><td>位于主音与属音正中，决定大/小调明暗</td></tr>
              <tr><td><strong>Ⅳ (4)</strong></td><td>下属音 · Subdominant</td><td>向外展开，提供推动与色彩变化</td></tr>
              <tr><td><strong>Ⅴ (5)</strong></td><td>属音 · Dominant</td><td>仅次于主音的第二支柱，蓄积回归主音的势能</td></tr>
              <tr><td><strong>Ⅵ (6)</strong></td><td>下中音 · Submediant</td><td>关系小调的起点，温柔情感转折</td></tr>
              <tr><td><strong>Ⅶ (7)</strong></td><td>导音 · Leading Tone</td><td>距主音仅差 <strong>1 个半音</strong>，产生最强烈的向上解决倾向！</td></tr>
            </tbody>
          </table>`,
          actions: [
            { label: '✨ 听导音倾向：B4(Ⅶ) 悬空 → C5(Ⅰ) 落地', run: (api) => api.playSeq([60, 64, 67, 71, 72]) },
          ],
        },
      ],
    },
    {
      id: 's3',
      num: '第 3 讲',
      title: '三种小调深度对比（自然 / 和声 / 旋律）',
      tag: '小调精髓',
      summary: '为什么小调有三种？通过同主音 A 小调对比，彻底听懂升高第 6、7 音的和声原因。',
      sections: [
        {
          heading: '1. 自然小调（Natural Minor）的温柔与“缺少导音”',
          html: `自然小调公式为 <strong><code>全 – 半 – 全 – 全 – 半 – 全 – 全</code></strong>，相对大调音级是 <strong><code>1 – 2 – ♭3 – 4 – 5 – ♭6 – ♭7</code></strong>。<br/>
          注意第 7 音是 <code>♭7</code>（如 A 小调的 G），它距离主音 A 隔着<strong>全音</strong>而不是半音，所以解决回主音的推力比较柔和、克制。`,
          actions: [
            { label: '① 听 A 自然小调 (A B C D E F G)', run: (api) => api.loadLab('A', 'natural_minor', true) },
          ],
        },
        {
          heading: '2. 和声小调（Harmonic Minor）：制造强力导音 ♮7',
          html: `为了让小调的 5 级也能像大调一样产生强力解决（把 <code>Em → Am</code> 升级成充满拉力的 <strong><code>E7 → Am</code></strong>），作曲家把第 7 音临时升高半音（<code>G → <strong>G♯</strong></code>），得到 <code>1 – 2 – ♭3 – 4 – 5 – ♭6 – ♮7</code>。<br/>
          副作用是第 6 音 <code>F</code> 到第 7 音 <code>G♯</code> 拉开了 <strong>3 个半音（增二度）</strong>，造就了极具戏剧张力与中东/弗拉门戈风味的声响！`,
          actions: [
            { label: '② 听 A 和声小调 (注意 F → G♯ 的张力！)', run: (api) => api.loadLab('A', 'harmonic_minor', true) },
          ],
        },
        {
          heading: '3. 旋律小调（Melodic Minor）：丝滑化增二度',
          html: `为了在保留导音 <code>G♯</code> 的同时消除 <code>F → G♯</code> 的跳跃感，把第 6 音也升高半音（<code>F → <strong>F♯</strong></code>），得到上行 <code>A B C D E <strong>F♯ G♯</strong> A</code>。古典乐下行时常还原回自然小调，而现代爵士直接将其上下行统一称作 <strong>Jazz Minor</strong>。`,
          actions: [
            { label: '③ 听 A 旋律小调 (F♯ + G♯ 丝滑上行)', run: (api) => api.loadLab('A', 'melodic_minor', true) },
          ],
        },
      ],
    },
    {
      id: 's4',
      num: '第 4 讲',
      title: '五声、布鲁斯与七种教会调式（实战色彩库）',
      tag: '编曲 & Solo',
      summary: '打通吉他最常用的五声音阶、布鲁斯蓝调音，以及现代 R&B / 电影配乐常用的教会调式。',
      sections: [
        {
          heading: '1. 吉他手必背三大实战音阶',
          html: `<ul>
            <li><strong>大调五声（<code>1 2 3 5 6</code>）</strong>：剔除 4、7 两个半音碰撞点，安全又好听（也是中国传统五声）。</li>
            <li><strong>小调五声（<code>1 ♭3 4 5 ♭7</code>）</strong>：吉他 Solo 的万能骨架，在指板上每弦 2 个音（五种把位 Box）。</li>
            <li><strong>布鲁斯音阶（<code>1 ♭3 4 <strong>♭5</strong> 5 ♭7</code>）</strong>：在小调五声里加上一颗“蓝调音” <code>♭5</code>，一秒出 R&B / Blues 骚味。</li>
          </ul>`,
          actions: [
            { label: '▶ C 大调五声', run: (api) => api.loadLab('C', 'major_pentatonic', true) },
            { label: '▶ A 小调五声', run: (api) => api.loadLab('A', 'minor_pentatonic', true) },
            { label: '▶ A 布鲁斯（听 ♭5 蓝调音）', run: (api) => api.loadLab('A', 'blues', true) },
          ],
        },
        {
          heading: '2. 教会调式（Modes）速懂：用“特征音”秒记色彩',
          html: `不必死背 7 条新公式，只需记住它们相对于大/小调<strong>改了哪一颗“特征音”</strong>：
          <ul>
            <li><strong>Dorian（小调 + <code>♮6</code>）</strong>：最时髦的 R&B / Funk / Neo-Soul 小调色彩，明快不苦情。</li>
            <li><strong>Lydian（大调 + <code>♯4</code>）</strong>：梦幻、漂浮、电影感极强。</li>
            <li><strong>Mixolydian（大调 + <code>♭7</code>）</strong>：洒脱、摇滚、Afrobeats 与属七和弦律动感。</li>
            <li><strong>Phrygian（小调 + <code>♭2</code>）</strong>：弗拉门戈、异域、暗黑压迫感。</li>
          </ul>`,
          actions: [
            { label: '✨ 听 D Dorian（R&B/Funk味）', run: (api) => api.loadLab('D', 'dorian', true) },
            { label: '🌌 听 F Lydian（梦幻电影感）', run: (api) => api.loadLab('F', 'lydian', true) },
            { label: '🎸 听 G Mixolydian（洒脱摇滚）', run: (api) => api.loadLab('G', 'mixolydian', true) },
            { label: '🔥 听 E Phrygian（弗拉门戈暗黑）', run: (api) => api.loadLab('E', 'phrygian', true) },
          ],
        },
      ],
    },
    {
      id: 's5',
      num: '第 5 讲',
      title: '关系大小调、平行大小调与五度圈',
      tag: '调性地图',
      summary: '用一张可点击的「五度圈」看懂所有 12 个调的升降号规律，以及编曲里的转调与借用和弦思维。',
      sections: [
        {
          heading: '1. 关系大小调 vs 平行大小调（最容易混淆的一对概念）',
          html: `<ul>
            <li><strong>关系大小调（Relative）</strong>：<strong>音完全一样、调号一样，但主音不同</strong>（大调往下数 3 个半音就是它的关系小调）。例如 <code>C 大调 ↔ A 小调</code>、<code>G 大调 ↔ E 小调</code>。</li>
            <li><strong>平行大小调 / 同主音大小调（Parallel）</strong>：<strong>主音相同，但调式与调号不同</strong>。例如 <code>C 大调 (C D E F G A B)</code> ↔ <code>C 小调 (C D E♭ F G A♭ B♭)</code>。编曲中常从平行小调“借用”一个和弦（比如 C 大调里借用 <code>Fm</code>），这就是超高级的<strong>调式互换（Modal Interchange）</strong>！</li>
          </ul>`,
          actions: [
            { label: '▶ 关系调：C 大调 → A 小调（同音不同起点）', run: (api) => api.compareScales('C', 'major', 'A', 'natural_minor') },
            { label: '▶ 平行调：C 大调 → C 小调（同起点明暗剧变）', run: (api) => api.compareScales('C', 'major', 'C', 'natural_minor') },
          ],
        },
        {
          heading: '2. 互动五度圈（Circle of Fifths）——点击任意调性！',
          html: `五度圈是乐理的“元素周期表”：<strong>顺时针</strong>每走一格上行纯五度（多 1 个升号，顺序 <code>F-C-G-D-A-E-B</code>）；<strong>逆时针</strong>每走一格下行纯五度（多 1 个降号，顺序 <code>B-E-A-D-G-C-F</code>）。外圈是大调，内圈是对应的关系小调。点击任意扇区直接听它的音阶并在下方实验室展开！`,
          hasCircleOfFifths: true,
        },
      ],
    },
  ];

  // ==================== 模块内部状态与渲染 ====================
  const state = {
    activeChapterId: 's1',
    rootId: 'C',
    scaleId: 'major',
    fretLabelMode: 'note', // 'note' | 'degree'
    completedChapters: loadDone(),
    playingTimer: null,
  };

  function loadDone() {
    try {
      const raw = localStorage.getItem('chuncao_pro_scales_done');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveDone() {
    try {
      localStorage.setItem('chuncao_pro_scales_done', JSON.stringify(state.completedChapters));
    } catch {
      // ignore
    }
  }

  function playScale(direction = 'up') {
    const S = window.SoundEngine;
    const data = buildScaleData(state.rootId, state.scaleId);
    const seq = [...data.notes, data.octaveNote];
    const order = direction === 'down' ? [...seq].reverse() : direction === 'updown' ? [...seq, ...seq.slice(0, -1).reverse()] : seq;

    const now = S.now();
    const gap = order.length > 10 ? 0.22 : 0.28;
    order.forEach((n, idx) => {
      S.playNote(n.midi, { when: now + idx * gap, duration: 0.52, velocity: n.isRoot ? 0.86 : 0.74 });
    });

    // 同步点亮音阶条上的视觉节奏
    order.forEach((n, idx) => {
      setTimeout(() => {
        highlightLabNote(n.midi, `${n.spelled}（${n.degreeName}）`);
      }, idx * gap * 1000);
    });
  }

  function highlightLabNote(midi, labelText) {
    const readout = document.getElementById('pro-scale-readout');
    if (readout && labelText) readout.textContent = `🔊 ${labelText}`;

    const pc = ((midi % 12) + 12) % 12;
    document.querySelectorAll('#pro-scale-fretboard .fb-cell').forEach((cell) => {
      const m = Number(cell.dataset.midi);
      const dot = cell.querySelector('.fb-dot');
      if (m === midi || (m % 12 === pc && !labelText?.includes('弦'))) {
        dot.classList.add('ringing');
        setTimeout(() => dot.classList.remove('ringing'), 340);
      }
    });
  }

  function renderCircleOfFifthsSVG(host) {
    const size = 340;
    const cx = size / 2;
    const cy = size / 2;
    const rOuter = 152;
    const rMid = 104;
    const rInner = 62;

    const parts = [];
    CIRCLE_OF_FIFTHS.forEach((item, i) => {
      const startDeg = i * 30 - 105;
      const endDeg = startDeg + 30;
      const midDeg = startDeg + 15;
      const toRad = (d) => (d * Math.PI) / 180;

      const arcPath = (r1, r2) => {
        const x1 = cx + r2 * Math.cos(toRad(startDeg));
        const y1 = cy + r2 * Math.sin(toRad(startDeg));
        const x2 = cx + r2 * Math.cos(toRad(endDeg));
        const y2 = cy + r2 * Math.sin(toRad(endDeg));
        const x3 = cx + r1 * Math.cos(toRad(endDeg));
        const y3 = cy + r1 * Math.sin(toRad(endDeg));
        const x4 = cx + r1 * Math.cos(toRad(startDeg));
        const y4 = cy + r1 * Math.sin(toRad(startDeg));
        return `M ${x1} ${y1} A ${r2} ${r2} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${r1} ${r1} 0 0 0 ${x4} ${y4} Z`;
      };

      const isSelected = state.rootId === item.rootId;
      const outerFill = isSelected ? '#2e7d5b' : i === 0 ? '#e7f4ee' : i <= 6 ? '#f8f5ec' : '#f2f6f4';
      const innerFill = isSelected ? '#d9822b' : '#ffffff';
      const outerTextFill = isSelected ? '#ffffff' : '#1f2e26';
      const innerTextFill = isSelected ? '#ffffff' : '#5d6e64';

      const txOuter = cx + 129 * Math.cos(toRad(midDeg));
      const tyOuter = cy + 129 * Math.sin(toRad(midDeg));
      const txSig = cx + 144 * Math.cos(toRad(midDeg));
      const tySig = cy + 144 * Math.sin(toRad(midDeg));
      const txInner = cx + 83 * Math.cos(toRad(midDeg));
      const tyInner = cy + 83 * Math.sin(toRad(midDeg));

      parts.push(`<g class="cof-wedge" data-cof-root="${item.rootId}" style="cursor:pointer;">
        <path d="${arcPath(rMid, rOuter)}" fill="${outerFill}" stroke="#d8d0c1" stroke-width="1.2" />
        <path d="${arcPath(rInner, rMid)}" fill="${innerFill}" stroke="#d8d0c1" stroke-width="1.2" />
        <text x="${txOuter}" y="${tyOuter + 3}" text-anchor="middle" font-size="13.5" font-weight="800" fill="${outerTextFill}">${item.major}</text>
        <text x="${txSig}" y="${tySig + 3}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${isSelected ? '#d9f5e8' : '#7b8b82'}">${item.sig}</text>
        <text x="${txInner}" y="${tyInner + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${innerTextFill}">${item.minor}</text>
      </g>`);
    });

    const curCof = CIRCLE_OF_FIFTHS.find((c) => c.rootId === state.rootId) || CIRCLE_OF_FIFTHS[0];
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${rInner - 2}" fill="#faf8f3" stroke="#e6dfd1" stroke-width="1.5" />`);
    parts.push(`<text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="14" font-weight="800" fill="#2e7d5b">${curCof.major} / ${curCof.minor}</text>`);
    parts.push(`<text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="11" font-weight="700" fill="#5d6e64">${curCof.sig} · ${curCof.sigDetail.split(' ')[0]}</text>`);
    parts.push(`<text x="${cx}" y="${cy + 26}" text-anchor="middle" font-size="9.5" fill="#8b968f">点外圈听大调</text>`);

    host.innerHTML = `
      <div class="cof-container">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="互动五度圈">${parts.join('')}</svg>
        <div class="cof-info">
          <div class="cof-badge">当前选中：<strong>${curCof.major} 大调</strong>（关系小调：<strong>${curCof.minor}</strong>）</div>
          <p><strong>调号：</strong>${curCof.sig}（${curCof.sigDetail}）</p>
          <p class="cof-hint">顺时针走 1 格 = 上行纯五度（多 1 个升号）；逆时针走 1 格 = 下行纯五度（多 1 个降号）。</p>
          <div class="lesson-demo-row">
            <button type="button" class="btn btn-primary" id="btn-cof-major">▶ 听 ${curCof.major} 大调音阶</button>
            <button type="button" class="btn btn-soft" id="btn-cof-minor">▶ 听关系小调 ${curCof.minor}</button>
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-cof-root]').forEach((g) => {
      g.addEventListener('click', () => {
        const rid = g.dataset.cofRoot;
        loadLab(rid, 'major', true);
        renderCircleOfFifthsSVG(host);
      });
    });

    const btnMaj = host.querySelector('#btn-cof-major');
    if (btnMaj) {
      btnMaj.addEventListener('click', () => loadLab(curCof.rootId, 'major', true));
    }
    const btnMin = host.querySelector('#btn-cof-minor');
    if (btnMin) {
      btnMin.addEventListener('click', () => {
        // 关系小调主音 = 大调主音下移 3 个半音
        const majRoot = ROOTS.find((r) => r.id === curCof.rootId) || ROOTS[0];
        const relPc = (majRoot.pc + 9) % 12;
        const relRoot = ROOTS.find((r) => r.pc === relPc) || ROOTS[0];
        loadLab(relRoot.id, 'natural_minor', true);
      });
    }
  }

  function renderChapters() {
    const sidebar = document.getElementById('pro-chapter-list');
    const detail = document.getElementById('pro-chapter-detail');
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
        <span class="pro-unit-tag">专业乐理 · 第一单元：音阶体系</span>
        <h2>${cur.num}：${cur.title}</h2>
        <p class="lesson-meta">${cur.summary}</p>
      </div>
    `;

    const demoApi = {
      playPair: (m1, m2) => {
        const S = window.SoundEngine;
        const now = S.now();
        S.playNote(m1, { when: now, duration: 0.7, velocity: 0.82 });
        S.playNote(m2, { when: now + 0.55, duration: 0.9, velocity: 0.82 });
      },
      playSeq: (midis) => {
        const S = window.SoundEngine;
        const now = S.now();
        midis.forEach((m, i) => S.playNote(m, { when: now + i * 0.36, duration: 0.65, velocity: 0.8 }));
      },
      loadLab,
      compareScales: (r1, s1, r2, s2) => {
        loadLab(r1, s1, true);
        setTimeout(() => loadLab(r2, s2, true), 2650);
      },
    };

    cur.sections.forEach((sec) => {
      const block = document.createElement('div');
      block.className = 'lesson-block';
      block.innerHTML = `<h3>${sec.heading}</h3><div class="pro-sec-body">${sec.html}</div>`;

      if (sec.hasCircleOfFifths) {
        const cofHost = document.createElement('div');
        cofHost.id = 'pro-cof-host';
        block.appendChild(cofHost);
        renderCircleOfFifthsSVG(cofHost);
      }

      if (sec.actions && sec.actions.length) {
        const row = document.createElement('div');
        row.className = 'lesson-demo-row';
        sec.actions.forEach((act) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn btn-soft';
          b.textContent = act.label;
          b.addEventListener('click', () => act.run(demoApi));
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
      updateScaleUnitBadge();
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
      nextBtn.textContent = '👂 去练耳测验（模式 D 音阶听辨）→';
      nextBtn.addEventListener('click', () => {
        const quizTab = document.querySelector('.nav-tab[data-tab="quiz"]');
        if (quizTab) quizTab.click();
        const scaleModeBtn = document.querySelector('[data-quiz-mode="scale"]');
        if (scaleModeBtn) scaleModeBtn.click();
      });
    }
    footer.appendChild(doneBtn);
    footer.appendChild(nextBtn);
    detail.appendChild(footer);
  }

  function updateScaleUnitBadge() {
    const el = document.getElementById('pro-scale-progress');
    if (el) {
      el.textContent = `音阶单元进度：${state.completedChapters.length} / ${CHAPTERS.length} 讲`;
    }
  }

  // ==================== 全能音阶实验室渲染 ====================
  function loadLab(rootId, scaleId, autoPlay = false) {
    state.rootId = rootId;
    state.scaleId = scaleId;
    const rootSel = document.getElementById('pro-root-select');
    const scaleSel = document.getElementById('pro-scale-select');
    if (rootSel) rootSel.value = rootId;
    if (scaleSel) scaleSel.value = scaleId;

    renderScaleLab();
    if (autoPlay) playScale('up');
  }

  function renderScaleLab() {
    const data = buildScaleData(state.rootId, state.scaleId);
    const S = window.SoundEngine;
    const Staff = window.StaffRenderer;

    // 1. 摘要信息
    const metaEl = document.getElementById('pro-scale-meta');
    if (metaEl) {
      metaEl.innerHTML = `
        <div class="scale-summary-grid">
          <div><span class="meta-k">音阶结构公式</span><strong>${data.scale.formula}</strong></div>
          <div><span class="meta-k">对应自然大调调号</span><strong>${data.root.keySig}</strong></div>
          <div><span class="meta-k">色彩特点</span><span>${data.scale.color}</span></div>
          <div><span class="meta-k">常见应用场景</span><span>${data.scale.usage}</span></div>
        </div>
      `;
    }

    // 2. 全/半音步进推导链（可点击每个音单独发声！）
    const chainEl = document.getElementById('pro-interval-chain');
    if (chainEl) {
      chainEl.innerHTML = '';
      const fullList = [...data.notes, data.octaveNote];
      fullList.forEach((n, i) => {
        const node = document.createElement('button');
        node.type = 'button';
        node.className = `chain-note${n.isRoot ? ' is-root' : ''}${n.isCharacteristic ? ' is-char' : ''}`;
        node.innerHTML = `
          <span class="cn-deg">${n.degree}</span>
          <strong class="cn-name">${n.spelled}</strong>
          <small class="cn-role">${n.isCharacteristic ? '★ 特征音' : n.degreeName.split(' ')[0]}</small>
        `;
        node.addEventListener('click', () => {
          S.playNote(n.midi, { duration: 1.2 });
          highlightLabNote(n.midi, `${n.spelled} · ${n.degreeName}`);
        });
        chainEl.appendChild(node);

        if (i < data.notes.length) {
          const gap = document.createElement('div');
          const diff = data.notes[i].stepDiff;
          gap.className = `chain-step ${diff === 1 ? 'step-half' : diff >= 3 ? 'step-aug' : 'step-whole'}`;
          gap.textContent = diff === 1 ? '半' : diff === 2 ? '全' : `${diff}半`;
          gap.title = data.notes[i].stepLabel;
          chainEl.appendChild(gap);
        }
      });
    }

    // 3. 精准拼写五线谱（严格区分 ♯ 与 ♭！）
    const staffHost = document.getElementById('pro-scale-staff');
    if (staffHost && Staff) {
      const items = [...data.notes, data.octaveNote].map((n) => ({
        midi: n.midi,
        spelled: n.spelled,
        subLabel: n.degree,
        isRoot: n.isRoot,
        isCharacteristic: n.isCharacteristic,
      }));
      Staff.renderNotesStaff(staffHost, items, {
        title: `${data.root.label} ${data.scale.name}（绿色=主音 · 琥珀色=特征音 · 点击发声）`,
        keepOctave: true,
        onNoteClick: (n) => {
          S.playNote(n.midi, { duration: 1.2 });
          highlightLabNote(n.midi, `${n.label} · ${n.positionText}`);
        },
      });
    }

    // 4. 专属吉他指板（支持切换「音名」/「音级」）
    renderScaleFretboard(data);
  }

  function renderScaleFretboard(data) {
    const fb = document.getElementById('pro-scale-fretboard');
    if (!fb) return;
    const T = window.MusicTheory;
    const S = window.SoundEngine;

    const noteByPc = new Map();
    data.notes.forEach((n) => noteByPc.set(n.pc, n));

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
        const match = noteByPc.get(pc);

        const cell = document.createElement('div');
        cell.className = `fb-cell${fret === 0 ? ' nut' : ''}`;
        cell.dataset.midi = String(midi);

        const dot = document.createElement('span');
        dot.className = 'fb-dot';
        if (match) {
          dot.textContent = state.fretLabelMode === 'degree' ? match.degree : match.spelled;
          if (match.isRoot) dot.classList.add('is-root');
          else if (match.isCharacteristic) dot.classList.add('in-chord');
          else dot.classList.add('in-scale');
        } else {
          dot.textContent = T.NOTE_NAMES[pc];
        }
        cell.appendChild(dot);

        cell.addEventListener('click', () => {
          S.playNote(midi, { duration: 1.2 });
          const info = match
            ? `${match.spelled}（${str.num}弦 ${fret}品 · ${match.degreeName}）`
            : `${T.midiToName(midi)}（${str.num}弦 ${fret}品 · 音阶外音）`;
          highlightLabNote(midi, info);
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

  function init() {
    const rootSel = document.getElementById('pro-root-select');
    const scaleSel = document.getElementById('pro-scale-select');
    if (!rootSel || !scaleSel) return;

    // 填充 12 根音
    rootSel.innerHTML = ROOTS.map((r) => `<option value="${r.id}">${r.label}</option>`).join('');
    rootSel.value = state.rootId;

    // 分组填充 12 种音阶
    const groups = {};
    SCALES.forEach((s) => {
      if (!groups[s.group]) groups[s.group] = [];
      groups[s.group].push(s);
    });
    scaleSel.innerHTML = Object.entries(groups)
      .map(
        ([gName, list]) =>
          `<optgroup label="${gName}">${list.map((s) => `<option value="${s.id}">${s.name}</option>`).join('')}</optgroup>`
      )
      .join('');
    scaleSel.value = state.scaleId;

    rootSel.addEventListener('change', (e) => {
      state.rootId = e.target.value;
      renderScaleLab();
      const cofHost = document.getElementById('pro-cof-host');
      if (cofHost) renderCircleOfFifthsSVG(cofHost);
    });

    scaleSel.addEventListener('change', (e) => {
      state.scaleId = e.target.value;
      renderScaleLab();
    });

    document.getElementById('btn-pro-play-up')?.addEventListener('click', () => playScale('up'));
    document.getElementById('btn-pro-play-down')?.addEventListener('click', () => playScale('down'));
    document.getElementById('btn-pro-play-updown')?.addEventListener('click', () => playScale('updown'));

    document.querySelectorAll('[data-pro-fret-label]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fretLabelMode = btn.dataset.proFretLabel;
        document.querySelectorAll('[data-pro-fret-label]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderScaleLab();
      });
    });

    renderChapters();
    updateScaleUnitBadge();
    renderScaleLab();
  }

  return {
    ROOTS,
    SCALES,
    CIRCLE_OF_FIFTHS,
    buildScaleData,
    init,
    loadLab,
    playScale,
  };
})();
