// 春草的音乐教室 · 专业五线谱、升降号、调号与移调（升降调）教学模块

window.StaffPro = (() => {
  const LETTER_STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };
  const NATURAL_PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  // 高音谱号标准升号位置（E4=第1线=0 .. F5=第5线=8）
  // 标准顺序：F#(第5线=8), C#(第3间=5), G#(上加一间=9), D#(第4线=6), A#(第2间=3), E#(第4间=7), B#(第3线=4)
  const TREBLE_SHARP_STEPS = [
    { note: 'F♯', step: 8 },
    { note: 'C♯', step: 5 },
    { note: 'G♯', step: 9 },
    { note: 'D♯', step: 6 },
    { note: 'A♯', step: 3 },
    { note: 'E♯', step: 7 },
    { note: 'B♯', step: 4 },
  ];

  // 高音谱号标准降号位置
  // 标准顺序：Bb(第3线=4), Eb(第4间=7), Ab(第2间=3), Db(第4线=6), Gb(第2线=2), Cb(第3间=5), Fb(第1间=1)
  const TREBLE_FLAT_STEPS = [
    { note: 'B♭', step: 4 },
    { note: 'E♭', step: 7 },
    { note: 'A♭', step: 3 },
    { note: 'D♭', step: 6 },
    { note: 'G♭', step: 2 },
    { note: 'C♭', step: 5 },
    { note: 'F♭', step: 1 },
  ];

  // 低音谱号（G2=第1线=0, B2=第2线=2, D3=第3线=4, F3=第4线=6, A3=第5线=8）
  const BASS_SHARP_STEPS = [
    { note: 'F♯', step: 6 },
    { note: 'C♯', step: 3 },
    { note: 'G♯', step: 7 },
    { note: 'D♯', step: 4 },
    { note: 'A♯', step: 1 },
    { note: 'E♯', step: 5 },
    { note: 'B♯', step: 2 },
  ];

  const BASS_FLAT_STEPS = [
    { note: 'B♭', step: 2 },
    { note: 'E♭', step: 5 },
    { note: 'A♭', step: 1 },
    { note: 'D♭', step: 4 },
    { note: 'G♭', step: 0 },
    { note: 'C♭', step: 3 },
    { note: 'F♭', step: -1 },
  ];

  // 15 个标准调号（7 降 ~ 0 ~ 7 升）
  const KEY_SIGNATURES = [
    { id: 'Cb', major: 'C♭ 大调', minor: 'A♭ 小调', count: -7, rootPc: 11, rootLetter: 0, capoFromC: 11, rule: '倒数第 2 个降号是 C♭ → C♭ 大调（与 B 大调等音）' },
    { id: 'Gb', major: 'G♭ 大调', minor: 'E♭ 小调', count: -6, rootPc: 6,  rootLetter: 4, capoFromC: 6,  rule: '倒数第 2 个降号是 G♭ → G♭ 大调（与 F♯ 大调等音）' },
    { id: 'Db', major: 'D♭ 大调', minor: 'B♭ 小调', count: -5, rootPc: 1,  rootLetter: 1, capoFromC: 1,  rule: '倒数第 2 个降号是 D♭ → D♭ 大调' },
    { id: 'Ab', major: 'A♭ 大调', minor: 'F 小调',  count: -4, rootPc: 8,  rootLetter: 5, capoFromC: 8,  rule: '倒数第 2 个降号是 A♭ → A♭ 大调' },
    { id: 'Eb', major: 'E♭ 大调', minor: 'C 小调',  count: -3, rootPc: 3,  rootLetter: 2, capoFromC: 3,  rule: '倒数第 2 个降号是 E♭ → E♭ 大调' },
    { id: 'Bb', major: 'B♭ 大调', minor: 'G 小调',  count: -2, rootPc: 10, rootLetter: 6, capoFromC: 10, rule: '倒数第 2 个降号是 B♭ → B♭ 大调' },
    { id: 'F',  major: 'F 大调',  minor: 'D 小调',  count: -1, rootPc: 5,  rootLetter: 3, capoFromC: 5,  rule: '1 个降号（B♭）是特例，直接记：F 大调！' },
    { id: 'C',  major: 'C 大调',  minor: 'A 小调',  count: 0,  rootPc: 0,  rootLetter: 0, capoFromC: 0,  rule: '0 个升降号（全自然音）→ C 大调 / A 小调' },
    { id: 'G',  major: 'G 大调',  minor: 'E 小调',  count: 1,  rootPc: 7,  rootLetter: 4, capoFromC: 7,  rule: '最后 1 个升号是 F♯，往上升半音 → G 大调' },
    { id: 'D',  major: 'D 大调',  minor: 'B 小调',  count: 2,  rootPc: 2,  rootLetter: 1, capoFromC: 2,  rule: '最后 1 个升号是 C♯，往上升半音 → D 大调' },
    { id: 'A',  major: 'A 大调',  minor: 'F♯ 小调', count: 3,  rootPc: 9,  rootLetter: 5, capoFromC: 9,  rule: '最后 1 个升号是 G♯，往上升半音 → A 大调' },
    { id: 'E',  major: 'E 大调',  minor: 'C♯ 小调', count: 4,  rootPc: 4,  rootLetter: 2, capoFromC: 4,  rule: '最后 1 个升号是 D♯，往上升半音 → E 大调' },
    { id: 'B',  major: 'B 大调',  minor: 'G♯ 小调', count: 5,  rootPc: 11, rootLetter: 6, capoFromC: 11, rule: '最后 1 个升号是 A♯，往上升半音 → B 大调' },
    { id: 'F#', major: 'F♯ 大调', minor: 'D♯ 小调', count: 6,  rootPc: 6,  rootLetter: 3, capoFromC: 6,  rule: '最后 1 个升号是 E♯，往上升半音 → F♯ 大调' },
    { id: 'C#', major: 'C♯ 大调', minor: 'A♯ 小调', count: 7,  rootPc: 1,  rootLetter: 0, capoFromC: 1,  rule: '最后 1 个升号是 B♯，往上升半音 → C♯ 大调' },
  ];

  // 12 音半音移调序列（用于升降半音按钮）
  const TRANSPOSE_KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

  // 5 讲专业五线谱与升降调课程
  const CHAPTERS = [
    {
      id: 'st1',
      num: '第 1 讲',
      title: '五条线、四个间与高低音谱号',
      tag: '谱表结构',
      summary: '从零看懂高音谱号（G 谱号）、低音谱号（F 谱号）以及连接两者的中央 C。',
      sections: [
        {
          heading: '1. 线与间永远「从下往上」数，超出就画「加线」',
          html: `五线谱由 <strong>5 条平行横线</strong> 和中间 <strong>4 个空隙（间）</strong> 组成，顺序一律<strong>从下往上</strong>：第 1 线 → 第 1 间 → 第 2 线 …… → 第 5 线。<br/>
          当音高超出五条线时，会在音符上临时添画短横线，叫<strong>加线（Ledger Lines）</strong>。最核心的路标是 <strong>中央 C（C4）</strong>：在高音谱号上是<strong>下加一线</strong>，在低音谱号上是<strong>上加一线</strong>！`,
        },
        {
          heading: '2. 为什么必须先看最左边的「谱号（Clef）」？',
          html: `同一条线在不同谱号里代表完全不同的音！
          <ul>
            <li><strong>高音谱号（𝄞，又称 G 谱号）</strong>：螺旋中心圈住<strong>第 2 线</strong> → 锁定<strong>第 2 线 = G4</strong>。用于吉他、人声、小提琴和钢琴右手。</li>
            <li><strong>低音谱号（𝄢，又称 F 谱号）</strong>：右侧两个圆点夹住<strong>第 4 线</strong> → 锁定<strong>第 4 线 = F3</strong>。用于贝斯、大提琴和钢琴左手。</li>
          </ul>
          <strong>速记口诀（高音谱号）</strong>：四间 <code>F–A–C–E</code>（英文“脸”），五线 <code>E–G–B–D–F</code>。<br/>
          <strong>速记口诀（低音谱号）</strong>：四间 <code>A–C–E–G</code>，五线 <code>G–B–D–F–A</code>。`,
          actions: [
            { label: '🎼 切换下方实验室为高音谱号', run: (api) => api.setClef('treble') },
            { label: '🎸 切换下方实验室为低音谱号', run: (api) => api.setClef('bass') },
            { label: '▶ 听中央 C4 → 高音 G4 → 低音 F3', run: (api) => api.playSeq([60, 67, 53]) },
          ],
        },
      ],
    },
    {
      id: 'st2',
      num: '第 2 讲',
      title: '五大临时记号（♯ / ♭ / ♮ / 𝄪 / ♭♭）与小节规则',
      tag: '升降音核心',
      summary: '彻底分清临时升号、降号、还原号、重升/重降号，以及它们在五线谱上管多远。',
      sections: [
        {
          heading: '1. 五种变音记号（Accidentals）一次搞懂',
          html: `<table class="rhythm-note-table">
            <thead><tr><th>记号</th><th>名称</th><th>音高变化</th><th>吉他指板对应</th></tr></thead>
            <tbody>
              <tr><td class="note-glyph">♯</td><td><strong>升号 (Sharp)</strong></td><td>升高 1 个半音</td><td>向右（琴身方向）移 1 品</td></tr>
              <tr><td class="note-glyph">♭</td><td><strong>降号 (Flat)</strong></td><td>降低 1 个半音</td><td>向左（琴头方向）移 1 品</td></tr>
              <tr><td class="note-glyph">♮</td><td><strong>还原号 (Natural)</strong></td><td>取消之前的升/降，恢复自然本音</td><td>回到未升降的原品格</td></tr>
              <tr><td class="note-glyph">𝄪</td><td><strong>重升号 (Double Sharp)</strong></td><td>升高 2 个半音（1 全音）</td><td>向右移 2 品</td></tr>
              <tr><td class="note-glyph">♭♭</td><td><strong>重降号 (Double Flat)</strong></td><td>降低 2 个半音（1 全音）</td><td>向左移 2 品</td></tr>
            </tbody>
          </table>`,
          actions: [
            { label: '▶ 听 G♭♭ → G♭ → G♮ → G♯ → G𝄪', run: (api) => api.playSeq([65, 66, 67, 68, 69]) },
          ],
        },
        {
          heading: '2. 临时记号的「小节作用域」铁律（新手最易踩坑！）',
          html: `写在单个音符左边的升降号叫<strong>临时记号</strong>，它遵循三条专业规则：
          <ul>
            <li><strong>本小节内同音高持续生效</strong>：第 1 小节第一个 F 标了 <code>F♯</code>，同一小节后面再出现同音高的 F，<strong>即使没再写 ♯ 也要弹成 F♯</strong>！</li>
            <li><strong>想取消就写还原号 <code>♮</code></strong>：同一小节里如果后面想弹回正常的 F，必须写上 <code>F♮</code>。</li>
            <li><strong>跨过小节线自动失效</strong>：进入下一小节，临时升降号全部自动清零，恢复遵循最前面的<strong>调号</strong>（另外，临时记号只管当前八度，不跨八度生效）。</li>
          </ul>`,
          hasBarlineDemo: true,
        },
      ],
    },
    {
      id: 'st3',
      num: '第 3 讲',
      title: '五线谱调号（Key Signature）与 1 秒认调秘籍',
      tag: '升降调本质',
      summary: '为什么谱号旁边会挂一串 ♯ 或 ♭？记住两条口诀，看一眼调号 1 秒报出是什么调！',
      sections: [
        {
          heading: '1. 调号 = 给全曲定下的“永久升降名单”',
          html: `如果一首歌是 <strong>D 大调</strong>，曲子里几乎每个 F 和 C 都要升半音。与其在每个音前面密密麻麻画 ♯，不如在每行谱子最左侧（谱号后面）统一挂上 <strong>F♯ 和 C♯</strong>——这就是<strong>调号（Key Signature）</strong>！<br/>
          调号对<strong>全曲所有八度</strong>的对应音名都永久有效（除非遇到临时还原号 <code>♮</code>）。`,
        },
        {
          heading: '2. 升降号排列顺序（永远固定，互为倒序！）',
          html: `<ul>
            <li><strong>升号出现顺序（1♯ → 7♯）</strong>：<strong><code>F – C – G – D – A – E – B</code></strong>（简谱 <code>4 1 5 2 6 3 7</code>）</li>
            <li><strong>降号出现顺序（1♭ → 7♭）</strong>：<strong><code>B – E – A – D – G – C – F</code></strong>（简谱 <code>7 3 6 2 5 1 4</code>，正好倒过来！）</li>
          </ul>`,
        },
        {
          heading: '3. 1 秒看调号识大调（音乐学院必背口诀）',
          html: `<ul>
            <li><strong>看到升号（♯）</strong>：找<strong>最右边（最后一个）升号</strong>，往上升半音（五线谱上一格）= 大调主音！<br/>例：2 个升号 <code>F♯, C♯</code> → 最后一个是 <code>C♯</code> → 上一格 = <strong>D 大调</strong>！</li>
            <li><strong>看到降号（♭）</strong>：找<strong>倒数第二个降号</strong>，直接就是大调主音！<br/>例：3 个降号 <code>B♭, E♭, A♭</code> → 倒数第二个 = <strong>E♭ 大调</strong>！（特例：只有 1 个降号 <code>B♭</code> 直接记 <strong>F 大调</strong>）</li>
            <li><strong>找关系小调</strong>：从大调主音往下数 <strong>3 个半音</strong>（吉他左移 3 品），就是共享同一调号的关系小调（如 D 大调 → B 小调）。</li>
          </ul>`,
          actions: [
            { label: '🎼 在实验室看 1♯ (G大调)', run: (api) => api.selectKeySig('G', true) },
            { label: '🎼 看 2♯ (D大调)', run: (api) => api.selectKeySig('D', true) },
            { label: '🎼 看 1♭ (F大调)', run: (api) => api.selectKeySig('F', true) },
            { label: '🎼 看 3♭ (E♭大调)', run: (api) => api.selectKeySig('Eb', true) },
          ],
        },
      ],
    },
    {
      id: 'st4',
      num: '第 4 讲',
      title: '什么是「升降调（移调）」？与吉他变调夹的关系',
      tag: '实战移调',
      summary: 'KTV 点歌升两Key、流行歌副歌升半调、吉他夹变调夹——底层全都是「移调」！',
      sections: [
        {
          heading: '1. 升降调（移调 Transposition）= 整首歌同步平移',
          html: `很多人以为“升调”就是胡乱加升号，其实专业来说：<strong>升降调（移调）是指把旋律与和弦里的每一个音，都同步升高或降低相同的半音数</strong>，而音与音之间的相对距离（全/半音结构、级数 <code>1-6-4-5</code>）完全不变！
          <ul>
            <li><strong>为什么移调？</strong> ① 适配歌手音域（唱不上去降 2 个半音，太低升 2 个半音）；② 适配乐器指法；③ 副歌结尾<strong>转调（Modulation）</strong>升半音/升全音，瞬间把情绪炸到顶点！</li>
            <li><strong>吉他变调夹（Capo）的秘密</strong>：每把变调夹往右夹 <strong>1 品 = 整把吉他自动升 1 个半音（升 1 个 Key）</strong>！所以按 C 调指型夹 2 品，实际发出的就是 <strong>D 大调</strong>（2 个升号）的声音！</li>
          </ul>`,
          actions: [
            { label: '🔥 听「副歌升半调」震撼对比（C大调 → D♭大调）', run: (api) => api.playModulationDemo() },
            { label: '🎸 去下方移调实验台自由升降半音', run: (api) => api.scrollToTransposer() },
          ],
        },
      ],
    },
    {
      id: 'st5',
      num: '第 5 讲',
      title: '拍号、附点与休止符（读懂五线谱的“时间轴”）',
      tag: '节奏记谱',
      summary: '音高看上下，时间看符号形状：搞懂 4/4、3/4、6/8 拍号与附点音符。',
      sections: [
        {
          heading: '1. 拍号（Time Signature）分子分母的真正含义',
          html: `写在调号右边的分数（如 <code>4/4</code>、<code>3/4</code>、<code>6/8</code>）不是数学分数：
          <ul>
            <li><strong>下方数字（分母）</strong>：以几分音符为 1 拍（<code>4</code> = 四分音符为 1 拍，<code>8</code> = 八分音符为 1 拍）。</li>
            <li><strong>上方数字（分子）</strong>：每小节有几拍。</li>
            <li>常见律动感：<strong><code>4/4</code></strong>（强-弱-次强-弱，90% 流行/R&B/Afro）；<strong><code>3/4</code></strong>（强-弱-弱，圆舞曲/抒情摇曳感）；<strong><code>6/8</code></strong>（1-2-3 4-5-6 摇篮摆动感，常见于深情 R&B 情歌）。</li>
          </ul>`,
          actions: [
            { label: '▶ 听 4/4 拍重音（强-弱-次强-弱）', run: (api) => api.playMeterDemo(4) },
            { label: '▶ 听 3/4 拍圆舞曲（强-弱-弱）', run: (api) => api.playMeterDemo(3) },
            { label: '▶ 听 6/8 拍摇摆（强-弱-弱-次强-弱-弱）', run: (api) => api.playMeterDemo(6) },
          ],
        },
        {
          heading: '2. 附点音符、延音线与休止符速查',
          html: `<table class="rhythm-note-table">
            <thead><tr><th>概念</th><th>记法</th><th>专业规则</th></tr></thead>
            <tbody>
              <tr><td><strong>附点音符</strong></td><td>音符右侧加小黑点（如 <code>𝅘𝅥.</code>）</td><td>延长原音符时值的<strong>一半</strong>！如附点四分 = 1 + 0.5 = <strong>1.5 拍</strong>（《欢乐颂》第 4 小节就用了它！）</td></tr>
              <tr><td><strong>延音线 (Tie)</strong></td><td>弧线连起<strong>两个相同音高</strong></td><td>只弹第一个音，把两个音的拍数相加不断开（常用来跨小节线延音）</td></tr>
              <tr><td><strong>休止符 (Rest)</strong></td><td>全休止 / 二分 / 四分 <code>𝄽</code> / 八分 <code>𝄾</code></td><td>表示“安静停顿多少拍”——音乐里的留白和发声一样重要！</td></tr>
            </tbody>
          </table>`,
        },
      ],
    },
  ];

  // ==================== 模块状态 ====================
  const state = {
    activeChapterId: 'st1',
    clef: 'treble', // 'treble' | 'bass'
    keySigId: 'C',
    accBaseLetter: 'G', // 临时记号实验室基准音 C/D/E/F/G/A/B
    transposeSemis: 0, // -5 .. +7
    completedChapters: loadDone(),
  };

  function loadDone() {
    try {
      const raw = localStorage.getItem('chuncao_staff_pro_done');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveDone() {
    try {
      localStorage.setItem('chuncao_staff_pro_done', JSON.stringify(state.completedChapters));
    } catch {
      // ignore
    }
  }

  // 根据调号返回该调自然音阶的 8 个音（带精确拼写）
  function buildMajorScaleForKeySig(ks, clef) {
    const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    const MAJOR_INT = [0, 2, 4, 5, 7, 9, 11];
    // 高音谱号起音在 C4..B4，低音谱号起音在 C3..G3
    const baseOctaveMidi = clef === 'bass'
      ? (ks.rootPc >= 7 ? 36 + ks.rootPc : 48 + ks.rootPc)
      : (ks.rootPc >= 9 ? 48 + ks.rootPc : 60 + ks.rootPc);

    const refStepBase = clef === 'bass'
      ? 2 * 7 + LETTER_STEP.G // G2 = 18
      : 4 * 7 + LETTER_STEP.E; // E4 = 30

    const makeNote = (idx, octaveAdd = 0) => {
      const semi = MAJOR_INT[idx % 7] + octaveAdd * 12;
      const midi = baseOctaveMidi + semi;
      const pc = (ks.rootPc + MAJOR_INT[idx % 7]) % 12;
      const letter = LETTERS[(ks.rootLetter + idx) % 7];
      const natPc = NATURAL_PC[letter];
      let diff = (pc - natPc + 12) % 12;
      if (diff > 6) diff -= 12;
      const acc = diff === 1 ? '♯' : diff === -1 ? '♭' : '';
      const accOffset = diff === 1 ? 1 : diff === -1 ? -1 : 0;
      const octave = Math.round((midi - (natPc + accOffset)) / 12) - 1;
      const step = octave * 7 + LETTER_STEP[letter] - refStepBase;
      return {
        midi,
        letter,
        acc,
        octave,
        spelled: `${letter}${acc}`,
        label: `${letter}${acc}${octave}`,
        step,
        degree: octaveAdd ? '1(高8度)' : String(idx + 1),
        isRoot: idx === 0,
      };
    };

    const notes = [];
    for (let i = 0; i < 7; i++) notes.push(makeNote(i, 0));
    notes.push(makeNote(0, 1));
    return notes;
  }

  // 绘制带规范调号（Key Signature）的五线谱 SVG（支持高音 / 低音谱号）
  function renderKeySigStaffSVG(container, ks, clef, notes, opts = {}) {
    if (!container) return;
    const lineGap = 12;
    const halfGap = lineGap / 2;
    const topLineY = 40;
    const bottomLineY = topLineY + lineGap * 4;
    const stepToY = (step) => bottomLineY - step * halfGap;

    const absCount = Math.abs(ks.count);
    const sigItems = ks.count > 0
      ? (clef === 'bass' ? BASS_SHARP_STEPS : TREBLE_SHARP_STEPS).slice(0, absCount)
      : ks.count < 0
        ? (clef === 'bass' ? BASS_FLAT_STEPS : TREBLE_FLAT_STEPS).slice(0, absCount)
        : [];
    const sigSymbol = ks.count > 0 ? '♯' : '♭';

    const sigStartX = 62;
    const sigGap = 13;
    const sigEndX = sigStartX + absCount * sigGap;
    const notesStartX = Math.max(106, sigEndX + 30);
    const colGap = opts.colGap || 52;
    const width = Math.max(460, notesStartX + notes.length * colGap + 24);
    const height = 148;
    const left = 12;
    const right = width - 12;

    const parts = [];

    // 五条主线
    for (let i = 0; i < 5; i++) {
      const y = topLineY + i * lineGap;
      parts.push(`<line x1="${left}" y1="${y}" x2="${right}" y2="${y}" stroke="#7d7263" stroke-width="1.2" />`);
    }
    parts.push(`<line x1="${left}" y1="${topLineY}" x2="${left}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.8" />`);
    parts.push(`<line x1="${right - 4}" y1="${topLineY}" x2="${right - 4}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.2" />`);
    parts.push(`<line x1="${right}" y1="${topLineY}" x2="${right}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="2.6" />`);

    // 谱号（高音 𝄞 或低音 𝄢）
    if (clef === 'bass') {
      parts.push(`<text x="${left + 6}" y="${topLineY + lineGap * 3.15}" font-size="46" fill="#2b3d33" font-family="'Apple Symbols','Bravura','Noto Music','Segoe UI Symbol',serif" style="user-select:none;">𝄢</text>`);
    } else {
      parts.push(`<text x="${left + 6}" y="${bottomLineY - 2}" font-size="58" fill="#2b3d33" font-family="'Apple Symbols','Bravura','Noto Music','Segoe UI Symbol',serif" style="user-select:none;">𝄞</text>`);
    }

    // 顶部标题
    if (opts.title) {
      parts.push(`<text x="${left + 6}" y="16" font-size="11.5" font-weight="700" fill="#5d6e64">${opts.title}</text>`);
    }

    // 绘制规范调号区（最后一个升号 / 倒数第二个降号用琥珀色高亮以呼应认调口诀！）
    const highlightSigIdx = ks.count > 0 ? absCount - 1 : ks.count <= -2 ? absCount - 2 : ks.count === -1 ? 0 : -1;
    if (absCount > 0) {
      parts.push(`<rect x="${sigStartX - 8}" y="${topLineY - 12}" width="${absCount * sigGap + 12}" height="${lineGap * 4 + 24}" rx="8" fill="rgba(46,125,91,0.08)" stroke="rgba(46,125,91,0.22)" stroke-dasharray="3 2" />`);
      parts.push(`<text x="${sigStartX + (absCount * sigGap) / 2 - 2}" y="${height - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="#2e7d5b">调号 (${absCount}${sigSymbol})</text>`);
    }

    sigItems.forEach((s, idx) => {
      const sx = sigStartX + idx * sigGap;
      const sy = stepToY(s.step) + 5;
      const isKeyHint = idx === highlightSigIdx;
      const color = isKeyHint ? '#d9822b' : '#2e7d5b';
      parts.push(`<text x="${sx}" y="${sy}" text-anchor="middle" font-size="18" font-weight="800" fill="${color}"><title>${s.note}${isKeyHint ? '（认调关键记号）' : ''}</title>${sigSymbol}</text>`);
    });

    // 绘制音符（由于调号已写在最前面，音阶里的调内音无需重复写临时升降号！）
    notes.forEach((n, idx) => {
      const cx = notesStartX + idx * colGap;
      const cy = stepToY(n.step);
      const fill = n.isRoot ? '#2e7d5b' : n.acc ? '#c76d18' : '#2f453a';

      // 加线
      if (n.step <= -2) {
        for (let st = -2; st >= n.step; st -= 2) {
          const ly = stepToY(st);
          parts.push(`<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`);
        }
      }
      if (n.step >= 10) {
        for (let st = 10; st <= n.step; st += 2) {
          const ly = stepToY(st);
          parts.push(`<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`);
        }
      }

      const stemUp = n.step < 4;
      const stemX = stemUp ? cx + 5.8 : cx - 5.8;
      const stemY2 = stemUp ? cy - 26 : cy + 26;
      parts.push(`<line x1="${stemX}" y1="${cy}" x2="${stemX}" y2="${stemY2}" stroke="${fill}" stroke-width="1.5" />`);

      // 如明确要求显示临时记号（例如临时记号/小节线演示），才在音符左侧画记号
      if (n.explicitAcc) {
        parts.push(`<text x="${cx - 16}" y="${cy + 5}" font-size="15" font-weight="800" fill="${fill}">${n.explicitAcc}</text>`);
      }

      if (n.barlineAfter) {
        const bx = cx + colGap / 2;
        parts.push(`<line x1="${bx}" y1="${topLineY}" x2="${bx}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.8" />`);
        parts.push(`<text x="${bx}" y="${topLineY - 8}" text-anchor="middle" font-size="10" font-weight="700" fill="#c64b4b">小节线(清零)</text>`);
      }

      parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="6.3" ry="4.5" transform="rotate(-18 ${cx} ${cy})" fill="${fill}" data-ks-idx="${idx}" style="cursor:pointer;"><title>${n.label}</title></ellipse>`);
      parts.push(`<text x="${cx}" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="${fill}" data-ks-idx="${idx}" style="cursor:pointer;">${n.spelled}</text>`);
      parts.push(`<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="#5d6e64">${n.subText || n.degree}</text>`);
    });

    container.innerHTML = `<svg class="staff-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="调号五线谱">${parts.join('')}</svg>`;

    if (opts.onNoteClick) {
      container.querySelectorAll('[data-ks-idx]').forEach((el) => {
        el.addEventListener('click', () => {
          const n = notes[Number(el.dataset.ksIdx)];
          if (n) opts.onNoteClick(n);
        });
      });
    }
  }

  // 绘制第 2 讲「小节线自动还原」2 小节示范五线谱
  function renderBarlineDemo(container) {
    const cKey = KEY_SIGNATURES.find((k) => k.id === 'C');
    const demoNotes = [
      { midi: 66, spelled: 'F♯4', explicitAcc: '♯', step: 1, subText: '标♯变F♯', isRoot: false },
      { midi: 67, spelled: 'G4',  explicitAcc: '',  step: 2, subText: '经过G',   isRoot: false },
      { midi: 66, spelled: 'F♯4', explicitAcc: '',  step: 1, subText: '同小节仍是F♯', isRoot: false },
      { midi: 65, spelled: 'F♮4', explicitAcc: '♮', step: 1, subText: '♮手动还原', isRoot: true, barlineAfter: true },
      { midi: 65, spelled: 'F4',  explicitAcc: '',  step: 1, subText: '新小节自动还原', isRoot: true },
      { midi: 64, spelled: 'E4',  explicitAcc: '',  step: 0, subText: '落回E4',  isRoot: false },
    ];

    renderKeySigStaffSVG(container, cKey, 'treble', demoNotes, {
      colGap: 70,
      title: '互动演示：点下方按钮连续听这 2 小节，注意第 3 个音仍是 F♯，过小节线后自动变回 F4！',
      onNoteClick: (n) => window.SoundEngine.playNote(n.midi, { duration: 1.0 }),
    });
  }

  // ==================== 临时记号实验室 ====================
  function renderAccidentalLab() {
    const host = document.getElementById('staff-acc-host');
    if (!host) return;
    const baseMidiMap = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 69, B: 71 };
    const L = state.accBaseLetter;
    const baseMidi = baseMidiMap[L] ?? 67;
    const step = 4 * 7 + LETTER_STEP[L] - (4 * 7 + LETTER_STEP.E);

    const variants = [
      { sym: '♭♭', name: `${L}♭♭`, midi: baseMidi - 2, subText: '重降(-2半音)', isRoot: false },
      { sym: '♭',  name: `${L}♭`,  midi: baseMidi - 1, subText: '降(-1半音)',   isRoot: false },
      { sym: '♮',  name: `${L}♮`,  midi: baseMidi,     subText: '本音(原位)',   isRoot: true },
      { sym: '♯',  name: `${L}♯`,  midi: baseMidi + 1, subText: '升(+1半音)',   isRoot: false },
      { sym: '𝄪', name: `${L}𝄪`, midi: baseMidi + 2, subText: '重升(+2半音)', isRoot: false },
    ].map((v) => ({
      midi: v.midi,
      spelled: v.name,
      label: v.name,
      explicitAcc: v.sym,
      step,
      subText: v.subText,
      isRoot: v.isRoot,
    }));

    const cKey = KEY_SIGNATURES.find((k) => k.id === 'C');
    renderKeySigStaffSVG(host, cKey, 'treble', variants, {
      colGap: 82,
      title: `同一个位置（${L}4）挂上 5 种临时记号：线/间位置不变，实际音高每次差 1 个半音（点音符试听）`,
      onNoteClick: (n) => window.SoundEngine.playNote(n.midi, { duration: 1.05 }),
    });
  }

  // ==================== 调号与升降调（移调）实验室 ====================
  function renderKeySigAndTransposeLab() {
    const ks = KEY_SIGNATURES.find((k) => k.id === state.keySigId) || KEY_SIGNATURES[7];
    const scaleNotes = buildMajorScaleForKeySig(ks, state.clef);

    const staffHost = document.getElementById('staff-keysig-host');
    renderKeySigStaffSVG(staffHost, ks, state.clef, scaleNotes, {
      title: `${ks.major}（关系小调：${ks.minor}）· ${state.clef === 'bass' ? '低音谱号' : '高音谱号'} · 橙色音表示受调号升降影响`,
      onNoteClick: (n) => window.SoundEngine.playNote(n.midi, { duration: 1.1 }),
    });

    const infoEl = document.getElementById('staff-keysig-info');
    if (infoEl) {
      const sigDesc = ks.count === 0
        ? '无升降号（全自然音）'
        : ks.count > 0
          ? `${ks.count} 个升号：${TREBLE_SHARP_STEPS.slice(0, ks.count).map((s) => s.note).join('、')}`
          : `${Math.abs(ks.count)} 个降号：${TREBLE_FLAT_STEPS.slice(0, Math.abs(ks.count)).map((s) => s.note).join('、')}`;
      const capoText = ks.capoFromC === 0
        ? '无需夹变调夹，直接按 C 调开放和弦'
        : `吉他变调夹夹第 <strong>${ks.capoFromC} 品</strong> 按 C 调指型，即可直接弹出 ${ks.major}！`;

      infoEl.innerHTML = `
        <div class="scale-summary-grid" style="margin-bottom:0;">
          <div><span class="meta-k">调名 &amp; 关系小调</span><strong>${ks.major} ↔ ${ks.minor}</strong></div>
          <div><span class="meta-k">调号构成</span><strong>${sigDesc}</strong></div>
          <div><span class="meta-k">1 秒认调秘籍</span><span>${ks.rule}</span></div>
          <div><span class="meta-k">吉他移调（Capo）换算</span><span>${capoText}</span></div>
        </div>
      `;
    }

    // 同步渲染移调短乐句（1-2-3-5-6-5-3-1）
    renderTransposeMelody(ks);
  }

  function renderTransposeMelody(ks) {
    const host = document.getElementById('staff-transpose-host');
    if (!host) return;
    const scale = buildMajorScaleForKeySig(ks, 'treble');
    // 经典明亮乐句级数索引 (0-based): 1, 2, 3, 5, 6, 5, 3, 1
    const pattern = [0, 1, 2, 4, 5, 4, 2, 0];
    const melodyNotes = pattern.map((degIdx) => {
      const n = scale[degIdx];
      return { ...n, subText: `${degIdx + 1}级` };
    });

    const semitoneDiff = ks.rootPc;
    const shiftLabel = semitoneDiff === 0 ? '原调 C（0 半音）' : `相对 C 大调升高 ${semitoneDiff} 个半音`;

    renderKeySigStaffSVG(host, ks, 'treble', melodyNotes, {
      colGap: 50,
      title: `移调实战乐句（1-2-3-5-6-5-3-1）· 当前：${ks.major}（${shiftLabel}）`,
      onNoteClick: (n) => window.SoundEngine.playNote(n.midi, { duration: 0.9 }),
    });
  }

  function playCurrentKeyScale() {
    const ks = KEY_SIGNATURES.find((k) => k.id === state.keySigId) || KEY_SIGNATURES[7];
    const notes = buildMajorScaleForKeySig(ks, state.clef);
    const S = window.SoundEngine;
    const now = S.now();
    notes.forEach((n, i) => {
      S.playNote(n.midi, { when: now + i * 0.27, duration: 0.55, velocity: n.isRoot ? 0.86 : 0.75 });
    });
  }

  function playCurrentTransposedMelody() {
    const ks = KEY_SIGNATURES.find((k) => k.id === state.keySigId) || KEY_SIGNATURES[7];
    const scale = buildMajorScaleForKeySig(ks, 'treble');
    const pattern = [0, 1, 2, 4, 5, 4, 2, 0];
    const S = window.SoundEngine;
    const now = S.now();
    pattern.forEach((degIdx, i) => {
      S.playNote(scale[degIdx].midi, { when: now + i * 0.3, duration: i === 7 ? 0.9 : 0.5, velocity: 0.8 });
    });
  }

  // 演示“副歌升半调”（C 大调 → D♭ 大调）
  function playModulationDemo() {
    const S = window.SoundEngine;
    const cScale = buildMajorScaleForKeySig(KEY_SIGNATURES.find((k) => k.id === 'C'), 'treble');
    const dbScale = buildMajorScaleForKeySig(KEY_SIGNATURES.find((k) => k.id === 'Db'), 'treble');
    const pat = [0, 1, 2, 4, 5, 4, 2, 0];
    const now = S.now();
    pat.forEach((d, i) => S.playNote(cScale[d].midi, { when: now + i * 0.24, duration: 0.42, velocity: 0.78 }));
    pat.forEach((d, i) => S.playNote(dbScale[d].midi, { when: now + 2.15 + i * 0.24, duration: i === 7 ? 0.95 : 0.45, velocity: 0.88 }));
  }

  function playMeterDemo(beats) {
    const S = window.SoundEngine;
    const now = S.now();
    const gap = beats === 6 ? 0.24 : 0.42;
    for (let bar = 0; bar < 2; bar++) {
      for (let b = 0; b < beats; b++) {
        const t = now + (bar * beats + b) * gap;
        const isStrong = b === 0;
        const isSubStrong = (beats === 4 && b === 2) || (beats === 6 && b === 3);
        const midi = isStrong ? 72 : isSubStrong ? 67 : 64;
        const vel = isStrong ? 0.92 : isSubStrong ? 0.68 : 0.44;
        S.playNote(midi, { when: t, duration: 0.22, velocity: vel });
        if (isStrong) S.playDrum('kick', t, 0.75);
        else S.playDrum('hat', t, isSubStrong ? 0.6 : 0.35);
      }
    }
  }

  // ==================== 5 讲侧边栏与正文渲染 ====================
  function renderChapters() {
    const sidebar = document.getElementById('staff-chapter-list');
    const detail = document.getElementById('staff-chapter-detail');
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
        <span class="pro-unit-tag">专业乐理 · 五线谱与升降调专题</span>
        <h2>${cur.num}：${cur.title}</h2>
        <p class="lesson-meta">${cur.summary}</p>
      </div>
    `;

    const api = {
      setClef: (c) => {
        state.clef = c;
        document.querySelectorAll('[data-staff-clef]').forEach((b) => {
          b.classList.toggle('active', b.dataset.staffClef === c);
        });
        renderKeySigAndTransposeLab();
        playCurrentKeyScale();
      },
      playSeq: (midis) => {
        const S = window.SoundEngine;
        const now = S.now();
        midis.forEach((m, i) => S.playNote(m, { when: now + i * 0.42, duration: 0.7, velocity: 0.82 }));
      },
      selectKeySig: (id, play) => {
        state.keySigId = id;
        const sel = document.getElementById('staff-keysig-select');
        if (sel) sel.value = id;
        renderKeySigAndTransposeLab();
        if (play) playCurrentKeyScale();
      },
      playModulationDemo,
      playMeterDemo,
      scrollToTransposer: () => {
        document.getElementById('staff-transpose-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      },
    };

    cur.sections.forEach((sec) => {
      const block = document.createElement('div');
      block.className = 'lesson-block';
      block.innerHTML = `<h3>${sec.heading}</h3><div class="pro-sec-body">${sec.html}</div>`;

      if (sec.hasBarlineDemo) {
        const wrap = document.createElement('div');
        wrap.className = 'lesson-staff-wrap';
        renderBarlineDemo(wrap);
        block.appendChild(wrap);

        const playRow = document.createElement('div');
        playRow.className = 'lesson-demo-row';
        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'btn btn-primary';
        playBtn.textContent = '▶ 连续听这 2 小节（感受小节线自动还原）';
        playBtn.addEventListener('click', () => {
          api.playSeq([66, 67, 66, 65, 65, 64]);
        });
        playRow.appendChild(playBtn);
        block.appendChild(playRow);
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
      nextBtn.textContent = '🎼 衔接学习：专业音阶体系 →';
      nextBtn.addEventListener('click', () => {
        document.querySelector('.nav-tab[data-tab="scales"]')?.click();
      });
    }
    footer.appendChild(doneBtn);
    footer.appendChild(nextBtn);
    detail.appendChild(footer);
  }

  function updateBadge() {
    const el = document.getElementById('staff-pro-progress');
    if (el) el.textContent = `五线谱单元进度：${state.completedChapters.length} / ${CHAPTERS.length} 讲`;
  }

  function stepTranspose(delta) {
    const ks = KEY_SIGNATURES.find((k) => k.id === state.keySigId) || KEY_SIGNATURES[7];
    const nextPc = (ks.rootPc + delta + 12) % 12;
    const nextId = TRANSPOSE_KEYS[nextPc];
    state.keySigId = nextId;
    const sel = document.getElementById('staff-keysig-select');
    if (sel) sel.value = nextId;
    renderKeySigAndTransposeLab();
    playCurrentTransposedMelody();
  }

  function init() {
    const keySel = document.getElementById('staff-keysig-select');
    if (!keySel) return;

    keySel.innerHTML = KEY_SIGNATURES.map((k) => {
      const tag = k.count === 0 ? '0 升降' : k.count > 0 ? `${k.count} 升` : `${Math.abs(k.count)} 降`;
      return `<option value="${k.id}">${tag} · ${k.major} (${k.minor})</option>`;
    }).join('');
    keySel.value = state.keySigId;

    keySel.addEventListener('change', (e) => {
      state.keySigId = e.target.value;
      renderKeySigAndTransposeLab();
    });

    document.querySelectorAll('[data-staff-clef]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.clef = btn.dataset.staffClef;
        document.querySelectorAll('[data-staff-clef]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderKeySigAndTransposeLab();
      });
    });

    document.getElementById('btn-staff-play-scale')?.addEventListener('click', playCurrentKeyScale);

    // 临时记号基准音选择
    const accSel = document.getElementById('staff-acc-letter');
    if (accSel) {
      accSel.addEventListener('change', (e) => {
        state.accBaseLetter = e.target.value;
        renderAccidentalLab();
      });
    }
    document.getElementById('btn-staff-acc-play')?.addEventListener('click', () => {
      const baseMidiMap = { C: 60, D: 62, E: 64, F: 65, G: 67, A: 69, B: 71 };
      const base = baseMidiMap[state.accBaseLetter] ?? 67;
      const S = window.SoundEngine;
      const now = S.now();
      [-2, -1, 0, 1, 2].forEach((d, i) => {
        S.playNote(base + d, { when: now + i * 0.4, duration: 0.65, velocity: d === 0 ? 0.88 : 0.76 });
      });
    });

    // 移调升降半音按钮
    document.getElementById('btn-trans-down2')?.addEventListener('click', () => stepTranspose(-2));
    document.getElementById('btn-trans-down1')?.addEventListener('click', () => stepTranspose(-1));
    document.getElementById('btn-trans-reset')?.addEventListener('click', () => {
      state.keySigId = 'C';
      keySel.value = 'C';
      renderKeySigAndTransposeLab();
      playCurrentTransposedMelody();
    });
    document.getElementById('btn-trans-up1')?.addEventListener('click', () => stepTranspose(1));
    document.getElementById('btn-trans-up2')?.addEventListener('click', () => stepTranspose(2));
    document.getElementById('btn-trans-play')?.addEventListener('click', playCurrentTransposedMelody);

    renderChapters();
    updateBadge();
    renderAccidentalLab();
    renderKeySigAndTransposeLab();
  }

  return {
    KEY_SIGNATURES,
    CHAPTERS,
    buildMajorScaleForKeySig,
    init,
  };
})();
