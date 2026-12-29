// 春草的音乐教室 · 交互控制与教学模块

(() => {
  const T = window.MusicTheory;
  const S = window.SoundEngine;
  const Staff = window.StaffRenderer;

  // ==================== 全局状态 ====================
  const state = {
    keyId: 'C',
    quality: 'triad', // 'triad' | 'seventh'
    vizMode: 'chord', // 'chord' | 'scale'
    bars: [1, 6, 4, 5],
    selectedBarIdx: 0,
    activeDegree: 1,
    bpm: 90,
    withDrums: true,
    progDrumStyle: 'pop',
    isProgPlaying: false,
    progTimer: null,
    progStep: 0,

    // 鼓机状态
    drumBpm: 90,
    drumPattern: clonePattern(T.DRUM_PRESETS.pop.pattern),
    isDrumPlaying: false,
    drumTimer: null,
    drumStep: 0,

    // 课程与测验状态
    activeLessonId: 'l1',
    completedLessons: loadJSON('chuncao_lessons_done', []),
    quizMode: 'quality',
    quizCurrent: null,
    quizAnswered: false,
    quizStreak: loadJSON('chuncao_quiz_streak', 0),
    quizRight: loadJSON('chuncao_quiz_right', 0),
    quizTotal: loadJSON('chuncao_quiz_total', 0),
  };

  function clonePattern(p) {
    return {
      kick: [...p.kick],
      snare: [...p.snare],
      hat: [...p.hat],
      perc: [...p.perc],
    };
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // 忽略无痕模式等存储限制
    }
  }

  // ==================== 课程内容数据 ====================
  const LESSONS = [
    {
      id: 'l1',
      num: '第 1 课',
      title: '用吉他秒懂「级数」与 1–6–4–5',
      duration: '约 5 分钟 · 零乐理起点',
      blocks: [
        {
          heading: '1. 为什么先学 C 大调的「数字密码」？',
          body: '在 C 大调里，7 个音按顺序编号就是 <strong>1=C、2=D、3=E、4=F、5=G、6=A、7=B</strong>（完全没有升降号，钢琴上正好全是白键）。用数字记和弦，以后换任何调都能一眼看懂！',
          demos: [
            { label: '▶ 听一遍 C 大调音阶 (1–7)', action: () => playScaleDemo('C') },
          ],
        },
        {
          heading: '2. 一句话记住三和弦怎么拼',
          body: '在 <code>1 2 3 4 5 6 7</code> 里<strong>隔一个抓一个，抓 3 个音</strong>就是三和弦：<ul><li><strong>C（1 级）</strong> = 1–3–5（C–E–G）→ 明亮踏实</li><li><strong>Am（6 级）</strong> = 6–1–3（A–C–E）→ 温柔微酸</li><li><strong>F（4 级）</strong> = 4–6–1（F–A–C）→ 情绪打开</li><li><strong>G（5 级）</strong> = 5–7–2（G–B–D）→ 张力拉扯，最想回到 C</li></ul>',
          demos: [
            { label: '🔊 听 1 级 C（稳定）', action: () => playSingleChordDemo('C', 1, 'triad') },
            { label: '🔊 听 6 级 Am（温柔）', action: () => playSingleChordDemo('C', 6, 'triad') },
            { label: '✨ 听 G → C 的“回家解决感”', action: () => playResolutionDemo() },
          ],
        },
        {
          heading: '3. 马上实操',
          body: '回到「和弦与指板实验台」，点一下 <strong>1–6–4–5 清爽流行</strong> 并播放，一边听一边观察吉他指板和钢琴上亮起的音！',
          demos: [
            {
              label: '🎸 在实验台载入 1–6–4–5 并播放',
              action: () => {
                switchTab('studio');
                applyPreset('pop1645');
                startProgression();
              },
            },
          ],
        },
      ],
    },
    {
      id: 'l2',
      num: '第 2 课',
      title: '多加 1 个音：三和弦一秒变高级 R&B',
      duration: '约 5 分钟 · 色彩魔法',
      blocks: [
        {
          heading: '1. 什么是七和弦？',
          body: '三和弦是“隔一个抓 3 个音”（1–3–5），<strong>七和弦就是再多隔一个多抓第 4 个音（1–3–5–7）</strong>！比如 C 和弦原本是 C–E–G，加上第 7 个音 B，就变成了 <strong>Cmaj7</strong>。',
        },
        {
          heading: '2. 吉他手偷懒福利：七和弦往往更好按！',
          body: '<ul><li>按住 <strong>C</strong>，抬起食指 → 秒变 <strong>Cmaj7</strong>！</li><li>按住 <strong>Am</strong>，抬起无名指 → 秒变 <strong>Am7</strong>！</li><li>大横按 <strong>F</strong> 太累？一弦空弦不横按 → 就是超好听的 <strong>Fmaj7</strong>！</li></ul>',
          demos: [
            { label: '对比 1：普通 C（干净直白）', action: () => playSingleChordDemo('C', 1, 'triad') },
            { label: '对比 2：Cmaj7（梦幻 R&B）', action: () => playSingleChordDemo('C', 1, 'seventh') },
            { label: '对比 3：Am → Am7 连续听', action: () => playABDemo('C', 6) },
          ],
        },
        {
          heading: '3. 听听 4–5–3–6 浪漫 R&B 进行',
          body: '华语 R&B、日系流行最爱的黄金走向 <code>Fmaj7 → G7 → Em7 → Am7</code>，点下方按钮直接感受！',
          demos: [
            {
              label: '✨ 去实验台听 4–5–3–6 七和弦版',
              action: () => {
                switchTab('studio');
                applyPreset('rnb4536');
                startProgression();
              },
            },
          ],
        },
      ],
    },
    {
      id: 'l3',
      num: '第 3 课',
      title: '拍子、BPM 与鼓组骨架（为什么听着想晃？）',
      duration: '约 6 分钟 · 律动入门',
      blocks: [
        {
          heading: '1. BPM 和 4/4 拍是什么？',
          body: '<strong>BPM（每分钟拍数）</strong>决定整首歌的快慢：75–85 偏慵懒 Lo-fi，88–96 是清爽流行/R&B，100–110 是 Afrobeats 黄金速度，120 左右是舞曲。<strong>4/4 拍</strong>就是每小节数「1 - 2 - 3 - 4」。',
        },
        {
          heading: '2. 编曲鼓组三巨头',
          body: '<ul><li><strong>底鼓（Kick）</strong>：低频心脏，通常踩在第 1、3 拍附近</li><li><strong>军鼓 / 边击（Snare / Rim）</strong>：决定曲风灵魂！流行/R&B 稳在 2、4 拍，Afro 则错开到弱拍切分</li><li><strong>踩镲 / 沙锤（Hi-Hat）</strong>：像吉他右手持续扫弦的律动齿轮</li></ul>',
          demos: [
            {
              label: '🥁 去节奏工坊试听 R&B 鼓组',
              action: () => {
                switchTab('rhythm');
                loadDrumPreset('pop');
                startDrumMachine();
              },
            },
            {
              label: '🌍 对比 Afrobeats 切分鼓组',
              action: () => {
                switchTab('rhythm');
                loadDrumPreset('afro');
                startDrumMachine();
              },
            },
          ],
        },
      ],
    },
    {
      id: 'l4',
      num: '第 4 课',
      title: '从吉他弹唱到完整编曲（乐队四件套分工）',
      duration: '约 6 分钟 · 编曲思维',
      blocks: [
        {
          heading: '1. 编曲就像分配频率“楼层”',
          body: '新手最容易犯的错是把所有乐器挤在中音区。记住简单的四层分工：<ul><li><strong>一楼（低频）</strong>：底鼓 + 贝斯（贝斯跟着和弦根音走，咬住底鼓节奏）</li><li><strong>二楼（中低频）</strong>：吉他 / 电钢和弦（撑起温暖厚度）</li><li><strong>三楼（中高频）</strong>：主旋律 / 人声（全曲主角，给它留空间！）</li><li><strong>楼顶（高频空气感）</strong>：踩镲、沙锤、轻盈高音点缀</li></ul>',
        },
        {
          heading: '2. 把 4 小节变成一首歌的万能公式（加减法）',
          body: '你不需要写 20 套不同的和弦！同一套 4 小节进行，靠<strong>乐器进出</strong>就能撑起整首歌：<ul><li><strong>前奏（4 小节）</strong>：只有吉他和弦</li><li><strong>主歌（8 小节）</strong>：吉他 + 轻鼓 + 贝斯</li><li><strong>副歌（8 小节）</strong>：全部乐器打开 + 吉他扫弦更有力 + 加上主旋律！</li></ul>',
          demos: [
            {
              label: '🎼 下一课：零基础看懂五线谱',
              action: () => {
                state.activeLessonId = 'l5';
                renderLessons();
              },
            },
            {
              label: '👂 去练耳小测验检验成果',
              action: () => switchTab('quiz'),
            },
          ],
        },
      ],
    },
    {
      id: 'l5',
      num: '第 5 课',
      title: '五线谱秒懂指南（线、间、高音谱号与口诀）',
      duration: '约 6 分钟 · 吉他手读谱必修',
      blocks: [
        {
          heading: '1. 五条线、四个间，永远「从下往上」数',
          body: '五线谱就像一座音高梯子：<strong>越往上音越高，越往下音越低</strong>。最下面叫「第 1 线」，往上是「第 1 间」「第 2 线」……一直到「第 5 线」。音太低或太高超出五条线时，就临时画一条短横线，叫做<strong>加线</strong>——最著名的就是<strong>中央 C（C4）= 下加一线</strong>！',
        },
        {
          heading: '2. 为什么叫「高音谱号（G 谱号）」？',
          body: '谱子最左侧那个像蜗牛的符号 <strong>𝄞</strong> 叫<strong>高音谱号</strong>（也叫 G 谱号），它肚子里螺旋圈正中心牢牢锁住<strong>第 2 线</strong>，意思是：<strong>「第 2 线永远是 G（5 / Sol）」</strong>！<br/>💡 <em>吉他手小冷知识</em>：吉他通常也用高音谱号记谱，但为了避免画满屏下加线，传统吉他谱记的音比实际弹出来的<strong>高一个八度</strong>；教室里的五线谱已经自动帮你排在中央 C 附近最舒服的位置。',
        },
        {
          heading: '3. 两个 10 秒记住全谱位置的黄金口诀（点下方音符直接听！）',
          body: '<ul><li><strong>四间口诀 <code>F - A - C - E</code>（英语“脸 FACE”）</strong>：从下往上 4 个间正好依次是 <strong>F4、A4、C5、E5</strong>！</li><li><strong>五线口诀 <code>E - G - B - D - F</code></strong>（可记成 <em>Every Good Boy Does Fine</em> 或简谱 <code>3-5-7-2-4</code>）：从下往上 5 条线依次是 <strong>E4、G4、B4、D5、F5</strong>！</li></ul>',
          staffDemoNotes: [
            { midi: 60, subLabel: '下加一线', isRoot: true },
            { midi: 62, subLabel: '下加一间' },
            { midi: 64, subLabel: '第1线(E)' },
            { midi: 65, subLabel: '第1间(F)' },
            { midi: 67, subLabel: '第2线(G)' },
            { midi: 69, subLabel: '第2间(A)' },
            { midi: 71, subLabel: '第3线(B)' },
            { midi: 72, subLabel: '第3间(C)', isRoot: true },
          ],
          demos: [
            { label: '▶ 听四间口诀 F–A–C–E', action: () => playMidiSequenceDemo([65, 69, 72, 76]) },
            { label: '▶ 听五线口诀 E–G–B–D–F', action: () => playMidiSequenceDemo([64, 67, 71, 74, 77]) },
            { label: '▶ 听锚点：中央C → 第2线G → 高音C', action: () => playMidiSequenceDemo([60, 67, 72]) },
          ],
        },
        {
          heading: '4. 音符长短怎么看？（4/4 拍速查表）',
          body: `<table class="rhythm-note-table">
            <thead><tr><th>符号</th><th>名称</th><th>拍数（4/4 拍）</th><th>外形记忆法</th></tr></thead>
            <tbody>
              <tr><td class="note-glyph">𝅝</td><td><strong>全音符</strong></td><td>4 拍（一整小节）</td><td>空心圆，没有小尾巴（符干）</td></tr>
              <tr><td class="note-glyph">𝅗𝅥</td><td><strong>二分音符</strong></td><td>2 拍（半小节）</td><td>空心圆 + 一根竖线（符干）</td></tr>
              <tr><td class="note-glyph">𝅘𝅥</td><td><strong>四分音符</strong></td><td>1 拍（数 1-2-3-4）</td><td>实心黑圆 + 符干</td></tr>
              <tr><td class="note-glyph">𝅘𝅥𝅮</td><td><strong>八分音符</strong></td><td>半拍（1拍2个音）</td><td>实心圆 + 符干 + 1条符尾</td></tr>
              <tr><td class="note-glyph">𝅘𝅥𝅯</td><td><strong>十六分音符</strong></td><td>1/4 拍（1拍4个音）</td><td>实心圆 + 符干 + 2条符尾</td></tr>
            </tbody>
          </table>`,
        },
        {
          heading: '5. 升号 ♯、降号 ♭ 与调号',
          body: '<ul><li><strong>升号 ♯</strong>：把音升高半音（吉他向右移 1 品 / 钢琴往右移 1 键）。比如 F 加上 ♯ 就是 <strong>F♯</strong>。</li><li><strong>降号 ♭</strong>：把音降低半音（吉他向左移 1 品 / 钢琴往左移 1 键）。</li><li><strong>调号</strong>：写在谱号右边、固定生效一整首的升降号。比如 <strong>G 大调</strong> 在 F 线上有一个 ♯，代表全曲所有 F 都要自动弹成 F♯！</li></ul>',
          demos: [
            {
              label: '🎸 回到实验台切到 G 大调看五线谱上的 F♯',
              action: () => {
                switchTab('studio');
                state.keyId = 'G';
                document.getElementById('key-select').value = 'G';
                state.vizMode = 'scale';
                document.querySelectorAll('[data-viz]').forEach((b) => {
                  b.classList.toggle('active', b.dataset.viz === 'scale');
                });
                const detail = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
                renderDegreeGrid();
                renderBarsGrid();
                renderChordInspector(detail);
                updateVisualizations();
              },
            },
          ],
        },
      ],
    },
  ];

  // ==================== 顶栏与标签切换 ====================
  function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });
  }

  function initHeaderAndNav() {
    document.getElementById('global-timbre').addEventListener('change', (e) => {
      S.setTimbre(e.target.value);
    });

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.tab !== 'studio') stopProgression();
        if (btn.dataset.tab !== 'rhythm') stopDrumMachine();
        switchTab(btn.dataset.tab);
      });
    });

    updateProgressBadge();
  }

  function updateProgressBadge() {
    const done = state.completedLessons.length;
    document.getElementById('progress-text').textContent = `已完成 ${done} / ${LESSONS.length} 课`;
  }

  // ==================== 音阶卡片 ====================
  const CHORD_TONE_ROLES = ['根音', '三音', '五音', '七音'];

  function getChordNoteMidis(detail) {
    const baseRoot = 48 + detail.pc + (detail.pc < 5 ? 12 : 0);
    return detail.intervals.map((iv) => baseRoot + iv);
  }

  function renderNotePillsInto(container, detail) {
    container.innerHTML = '';
    const midis = getChordNoteMidis(detail);

    detail.noteNames.forEach((name, idx) => {
      const midi = midis[idx];
      const degNum = detail.degreeNums[idx];
      const role = CHORD_TONE_ROLES[idx] || '扩展音';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `note-pill${idx === 0 ? ' is-root-pill' : ''}`;
      btn.innerHTML = `<span>${name}</span><span class="pill-role">${role} · ${degNum}</span>`;
      btn.title = `点击单独试听 ${name}`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        S.playNote(midi, { duration: 1.25 });
        triggerLiveReadout(midi, `${detail.symbol} ${role}`);
        highlightPlayedMidis([midi]);
      });
      container.appendChild(btn);
    });
  }

  function renderDegreeNotesBar(detail) {
    const bar = document.getElementById('degree-notes-bar');
    if (!bar) return;
    bar.innerHTML = `
      <div class="degree-notes-left">
        <div class="degree-notes-title">
          <span class="chord-pill" style="font-size:14px;padding:2px 10px;">${detail.symbol}</span>
          <span>构成音（点单个音或五线谱音符可单独听）：</span>
        </div>
        <div class="note-pills-row"></div>
      </div>
      <div class="degree-staff-wrap">
        <div class="degree-staff-host"></div>
      </div>
    `;
    renderNotePillsInto(bar.querySelector('.note-pills-row'), detail);
    if (Staff) {
      Staff.renderChordStaff(bar.querySelector('.degree-staff-host'), detail, {
        compact: true,
        onNoteClick: (n) => {
          S.playNote(n.midi, { duration: 1.25 });
          triggerLiveReadout(n.midi, `${detail.symbol} ${n.role} · ${n.positionText}`);
          highlightPlayedMidis([n.midi]);
        },
      });
    }
  }

  function renderDegreeGrid() {
    const container = document.getElementById('degree-grid');
    const chords = T.getScaleChords(state.keyId);
    container.innerHTML = '';

    chords.forEach((ch) => {
      const isActive = state.activeDegree === ch.degree;
      const detail = T.getChordDetail(state.keyId, ch.degree, state.quality);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `degree-card${isActive ? ' active' : ''}`;
      card.innerHTML = `
        <span class="deg-num">${ch.degree} 级</span>
        <div class="deg-note">${ch.noteName}</div>
        <div class="deg-chord">${detail.symbol}</div>
        ${isActive ? `<div class="deg-notes">${detail.noteNames.join(' · ')}</div>` : `<div class="deg-role">${ch.role.split(' ')[0]}</div>`}
      `;
      card.addEventListener('click', () => {
        state.activeDegree = ch.degree;
        const activeDetail = T.getChordDetail(state.keyId, ch.degree, state.quality);
        S.playChord(activeDetail.voicingMidis, { duration: 1.5 });
        highlightPlayedMidis(activeDetail.voicingMidis);
        renderDegreeGrid();
        renderChordInspector(activeDetail);
        updateVisualizations();
      });
      container.appendChild(card);
    });

    const currentDetail = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
    renderDegreeNotesBar(currentDetail);
  }

  function playScaleDemo(keyId) {
    const chords = T.getScaleChords(keyId);
    const now = S.now();
    chords.forEach((c, idx) => {
      S.playNote(c.scaleMidi, { when: now + idx * 0.28, duration: 0.55, velocity: 0.78 });
    });
    // 补上高八度主音，听起来圆满
    S.playNote(chords[0].scaleMidi + 12, { when: now + chords.length * 0.28, duration: 0.9, velocity: 0.85 });
  }

  function playMidiSequenceDemo(midis) {
    const now = S.now();
    midis.forEach((m, idx) => {
      S.playNote(m, { when: now + idx * 0.34, duration: 0.65, velocity: 0.8 });
    });
  }

  function playSingleChordDemo(keyId, degree, quality) {
    const detail = T.getChordDetail(keyId, degree, quality);
    S.playChord(detail.voicingMidis, { duration: 1.65 });
  }

  function playResolutionDemo() {
    const gChord = T.getChordDetail('C', 5, 'seventh');
    const cChord = T.getChordDetail('C', 1, 'triad');
    const now = S.now();
    S.playChord(gChord.voicingMidis, { when: now, duration: 1.15 });
    S.playChord(cChord.voicingMidis, { when: now + 1.25, duration: 1.8 });
  }

  function playABDemo(keyId, degree) {
    const triad = T.getChordDetail(keyId, degree, 'triad');
    const sev = T.getChordDetail(keyId, degree, 'seventh');
    const now = S.now();
    S.playChord(triad.voicingMidis, { when: now, duration: 1.2 });
    S.playChord(sev.voicingMidis, { when: now + 1.35, duration: 1.7 });
  }

  // ==================== 4小节和弦进行实验台 ====================
  function renderBarsGrid() {
    const container = document.getElementById('bars-grid');
    const scaleChords = T.getScaleChords(state.keyId);
    container.innerHTML = '';

    state.bars.forEach((deg, idx) => {
      const detail = T.getChordDetail(state.keyId, deg, state.quality);
      const isSelected = state.selectedBarIdx === idx;
      const slot = document.createElement('div');
      slot.className = `bar-slot${isSelected ? ' selected' : ''}`;
      slot.dataset.bar = String(idx);

      const optionsHtml = scaleChords
        .map((c) => {
          const sym = state.quality === 'seventh' ? c.seventhSymbol : c.triadSymbol;
          return `<option value="${c.degree}" ${c.degree === deg ? 'selected' : ''}>${c.degree} 级 · ${sym}</option>`;
        })
        .join('');

      slot.innerHTML = `
        <div class="bar-header">
          <span>第 ${idx + 1} 小节</span>
          <span>${deg} 级</span>
        </div>
        <div class="bar-chord-name">${detail.symbol}</div>
        ${isSelected ? '<div class="bar-chord-notes"></div>' : ''}
        <select class="bar-select" aria-label="第 ${idx + 1} 小节和弦">${optionsHtml}</select>
      `;

      if (isSelected) {
        const notesHost = slot.querySelector('.bar-chord-notes');
        const midis = getChordNoteMidis(detail);
        detail.noteNames.forEach((n, nIdx) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = `bar-note-chip${nIdx === 0 ? ' root-chip' : ''}`;
          chip.textContent = n;
          chip.title = `点击试听构成音 ${n}`;
          chip.addEventListener('click', (e) => {
            e.stopPropagation();
            S.playNote(midis[nIdx], { duration: 1.15 });
            triggerLiveReadout(midis[nIdx], `${detail.symbol} 构成音`);
            highlightPlayedMidis([midis[nIdx]]);
          });
          notesHost.appendChild(chip);
        });
        const degLabel = document.createElement('span');
        degLabel.className = 'bar-note-deg';
        degLabel.textContent = `(${detail.degreeNums.join('-')})`;
        notesHost.appendChild(degLabel);
      }

      slot.addEventListener('click', (e) => {
        if (e.target.tagName === 'SELECT' || e.target.closest('.bar-note-chip')) return;
        state.selectedBarIdx = idx;
        state.activeDegree = deg;
        S.playChord(detail.voicingMidis, { duration: 1.45 });
        highlightPlayedMidis(detail.voicingMidis);
        renderBarsGrid();
        renderDegreeGrid();
        renderChordInspector(detail);
        updateVisualizations();
      });

      const sel = slot.querySelector('select');
      sel.addEventListener('change', (e) => {
        const newDeg = Number(e.target.value);
        state.bars[idx] = newDeg;
        state.selectedBarIdx = idx;
        state.activeDegree = newDeg;
        const nextDetail = T.getChordDetail(state.keyId, newDeg, state.quality);
        S.playChord(nextDetail.voicingMidis, { duration: 1.35 });
        renderBarsGrid();
        renderDegreeGrid();
        renderChordInspector(nextDetail);
        updateVisualizations();
      });

      container.appendChild(slot);
    });
  }

  function renderChordInspector(detail) {
    document.getElementById('insp-symbol').textContent = detail.symbol;
    document.getElementById('insp-degree').textContent = `${detail.degree} 级 · ${detail.role}`;
    document.getElementById('insp-formula').innerHTML =
      `构成音：<strong>${detail.noteNames.join(' – ')}</strong>（调内级数：${detail.degreeNums.join('–')}）`;
    const pillsHost = document.getElementById('insp-note-pills');
    if (pillsHost) renderNotePillsInto(pillsHost, detail);
    document.getElementById('insp-feel').textContent = detail.feel;

    const svgHost = document.getElementById('chord-svg-host');
    svgHost.innerHTML = buildChordDiagramSVG(detail.guitarShape, detail.symbol);

    const staffHost = document.getElementById('chord-staff-host');
    if (staffHost && Staff) {
      Staff.renderChordStaff(staffHost, detail, {
        compact: false,
        onNoteClick: (n) => {
          S.playNote(n.midi, { duration: 1.25 });
          triggerLiveReadout(n.midi, `${detail.symbol} ${n.role} · ${n.positionText}`);
          highlightPlayedMidis([n.midi]);
        },
      });
    }
  }

  function buildChordDiagramSVG(shape, symbol) {
    if (!shape) {
      return `<div style="font-size:12px;color:#5d6e64;padding:18px 8px;">暂未收录 ${symbol} 开放指型<br/>可查看下方指板高亮音</div>`;
    }
    const positiveFrets = shape.filter((f) => f > 0);
    const maxFret = positiveFrets.length ? Math.max(...positiveFrets) : 3;
    const minFret = positiveFrets.length ? Math.min(...positiveFrets) : 1;
    const baseFret = maxFret > 4 ? minFret : 1;

    const w = 128;
    const h = 114;
    const left = 24;
    const top = 22;
    const stringGap = 16;
    const fretGap = 19;

    let lines = '';
    // 琴枕或起始品位标号
    if (baseFret === 1) {
      lines += `<line x1="${left}" y1="${top}" x2="${left + stringGap * 5}" y2="${top}" stroke="#1f2e26" stroke-width="4" />`;
    } else {
      lines += `<text x="6" y="${top + 14}" font-size="11" font-weight="700" fill="#5d6e64">${baseFret}fr</text>`;
    }

    // 4 品横线
    for (let f = 0; f <= 4; f++) {
      const y = top + f * fretGap;
      lines += `<line x1="${left}" y1="${y}" x2="${left + stringGap * 5}" y2="${y}" stroke="#b9afa0" stroke-width="1.2" />`;
    }
    // 6 根弦竖线（左 6 弦 -> 右 1 弦）
    for (let s = 0; s < 6; s++) {
      const x = left + s * stringGap;
      lines += `<line x1="${x}" y1="${top}" x2="${x}" y2="${top + fretGap * 4}" stroke="#7b6f60" stroke-width="${1.8 - s * 0.15}" />`;
    }

    // 按点 / x / o
    shape.forEach((fret, sIdx) => {
      const x = left + sIdx * stringGap;
      if (fret === -1) {
        lines += `<text x="${x}" y="${top - 7}" text-anchor="middle" font-size="11" font-weight="700" fill="#c64b4b">×</text>`;
      } else if (fret === 0) {
        lines += `<circle cx="${x}" cy="${top - 10}" r="3.8" fill="none" stroke="#2e7d5b" stroke-width="1.8" />`;
      } else {
        const rel = fret - baseFret + 1;
        if (rel >= 1 && rel <= 4) {
          const cy = top + (rel - 0.5) * fretGap;
          lines += `<circle cx="${x}" cy="${cy}" r="5.5" fill="#2e7d5b" />`;
        }
      }
    });

    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${symbol} 吉他指型">${lines}</svg>`;
  }

  function applyPreset(presetId) {
    const p = T.PROGRESSION_PRESETS[presetId];
    if (!p) return;
    state.bars = [...p.degrees];
    state.bpm = p.bpm;
    state.quality = p.quality;
    state.progDrumStyle = p.drumPreset;
    state.selectedBarIdx = 0;
    state.activeDegree = state.bars[0];

    document.getElementById('bpm-slider').value = String(p.bpm);
    document.getElementById('bpm-val').textContent = String(p.bpm);

    document.querySelectorAll('#preset-chips .chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.preset === presetId);
    });
    document.querySelectorAll('[data-quality]').forEach((b) => {
      b.classList.toggle('active', b.dataset.quality === state.quality);
    });

    const detail = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
    renderDegreeGrid();
    renderBarsGrid();
    renderChordInspector(detail);
    updateVisualizations();

    if (state.isProgPlaying) {
      stopProgression();
      startProgression();
    }
  }

  // 和弦进行循环播放器（每小节 16 步，4 小节共 64 步）
  function startProgression() {
    stopDrumMachine();
    if (state.isProgPlaying) return;
    state.isProgPlaying = true;
    state.progStep = 0;
    document.getElementById('btn-prog-play').textContent = '⏸ 播放中...';

    const tick = () => {
      if (!state.isProgPlaying) return;
      const stepInBar = state.progStep % 16;
      const barIdx = Math.floor(state.progStep / 16) % 4;
      const stepDur = 60 / state.bpm / 4;
      const now = S.now();

      const degree = state.bars[barIdx];
      const detail = T.getChordDetail(state.keyId, degree, state.quality);

      // 小节起始：更新高亮 + 弹主和弦 + 贝斯
      if (stepInBar === 0) {
        state.selectedBarIdx = barIdx;
        state.activeDegree = degree;
        renderBarsGrid();
        renderDegreeGrid();
        document.querySelectorAll('.bar-slot').forEach((el, i) => {
          el.classList.toggle('playing', i === barIdx);
        });
        renderChordInspector(detail);
        updateVisualizations();

        S.playChord(detail.voicingMidis, { when: now, duration: stepDur * 7.5, velocity: 0.72 });
        S.playBass(detail.bassMidi, now, stepDur * 5.5, 0.7);
      }

      // 吉他轻扫切分点缀（让 4 小节听起来像真乐队！）
      if (stepInBar === 6) {
        const upper = detail.voicingMidis.slice(-3);
        S.playChord(upper, { when: now, duration: stepDur * 3.5, velocity: 0.5, strumGap: 0.016 });
      }
      if (stepInBar === 10) {
        S.playBass(detail.bassMidi, now, stepDur * 3.5, 0.58);
      }
      if (stepInBar === 12) {
        const upper = detail.voicingMidis.slice(-3);
        S.playChord(upper, { when: now, duration: stepDur * 3.2, velocity: 0.54, strumGap: 0.015 });
      }

      // 鼓组伴奏
      if (state.withDrums) {
        const drumPat = T.DRUM_PRESETS[state.progDrumStyle]?.pattern || T.DRUM_PRESETS.pop.pattern;
        if (drumPat.kick[stepInBar]) S.playDrum('kick', now, 0.78);
        if (drumPat.snare[stepInBar]) S.playDrum('snare', now, 0.72);
        if (drumPat.hat[stepInBar]) S.playDrum('hat', now, stepInBar % 4 === 0 ? 0.65 : 0.38);
        if (drumPat.perc[stepInBar]) S.playDrum('perc', now, 0.55);
      }

      state.progStep = (state.progStep + 1) % 64;
      state.progTimer = setTimeout(tick, stepDur * 1000);
    };

    tick();
  }

  function stopProgression() {
    state.isProgPlaying = false;
    if (state.progTimer) {
      clearTimeout(state.progTimer);
      state.progTimer = null;
    }
    document.getElementById('btn-prog-play').textContent = '▶ 播放循环';
    document.querySelectorAll('.bar-slot').forEach((el) => el.classList.remove('playing'));
  }

  // ==================== 吉他指板 × 钢琴键盘联动 ====================
  function buildGuitarFretboard() {
    const fb = document.getElementById('guitar-fretboard');
    fb.innerHTML = '';

    T.GUITAR_STRINGS.forEach((str) => {
      const row = document.createElement('div');
      row.className = 'fb-row';
      row.style.setProperty('--string-thickness', `${str.thickness}px`);

      const label = document.createElement('span');
      label.className = 'fb-string-label';
      label.textContent = `${str.num}弦`;
      row.appendChild(label);

      for (let fret = 0; fret <= 12; fret++) {
        const midi = str.openMidi + fret;
        const pc = midi % 12;
        const cell = document.createElement('div');
        cell.className = `fb-cell${fret === 0 ? ' nut' : ''}`;
        cell.dataset.midi = String(midi);
        cell.dataset.pc = String(pc);

        const dot = document.createElement('span');
        dot.className = 'fb-dot';
        dot.textContent = T.NOTE_NAMES[pc];
        cell.appendChild(dot);

        cell.addEventListener('click', () => {
          S.playNote(midi, { duration: 1.3 });
          triggerLiveReadout(midi, `${str.num}弦 ${fret}品`);
          highlightPlayedMidis([midi]);
        });
        row.appendChild(cell);
      }
      fb.appendChild(row);
    });

    // 品格数字行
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

  function buildPianoKeyboard() {
    const piano = document.getElementById('piano-keyboard');
    piano.innerHTML = '';

    // C3 (48) 到 B4 (71)，共 2 个八度 14 个白键 + 10 个黑键
    const startMidi = 48;
    const endMidi = 71;
    const whiteIndices = [];

    for (let m = startMidi; m <= endMidi; m++) {
      const pc = m % 12;
      const isBlack = [1, 3, 6, 8, 10].includes(pc);
      if (!isBlack) {
        whiteIndices.push(m);
        const key = document.createElement('div');
        key.className = 'piano-white';
        key.dataset.midi = String(m);
        key.dataset.pc = String(pc);
        key.textContent = T.midiToName(m);
        key.addEventListener('click', () => {
          S.playNote(m, { duration: 1.25 });
          triggerLiveReadout(m, '钢琴键');
          highlightPlayedMidis([m]);
        });
        piano.appendChild(key);
      }
    }

    // 定位黑键
    const whiteCount = whiteIndices.length;
    let whiteSoFar = 0;
    for (let m = startMidi; m <= endMidi; m++) {
      const pc = m % 12;
      const isBlack = [1, 3, 6, 8, 10].includes(pc);
      if (!isBlack) {
        whiteSoFar++;
      } else {
        const bKey = document.createElement('div');
        bKey.className = 'piano-black';
        bKey.dataset.midi = String(m);
        bKey.dataset.pc = String(pc);
        bKey.style.left = `${(whiteSoFar / whiteCount) * 100}%`;
        bKey.textContent = T.NOTE_NAMES[pc];
        bKey.addEventListener('click', (e) => {
          e.stopPropagation();
          S.playNote(m, { duration: 1.25 });
          triggerLiveReadout(m, '钢琴黑键');
          highlightPlayedMidis([m]);
        });
        piano.appendChild(bKey);
      }
    }
  }

  function triggerLiveReadout(midi, sourceLabel) {
    const name = T.midiToName(midi);
    const scaleChords = T.getScaleChords(state.keyId);
    const match = scaleChords.find((c) => c.pc === midi % 12);
    const staffInfo = Staff ? Staff.midiToStaffPos(Staff.normalizeToTreble(midi)) : null;
    const posTag = staffInfo ? ` · 五线谱${staffInfo.positionText}` : '';
    const degreeInfo = match ? ` · ${T.KEYS[state.keyId].label} 第 ${match.degree} 级` : ' · 调外经过音';
    document.getElementById('live-note-readout').textContent = `🔊 ${name}（${sourceLabel}）${posTag}${degreeInfo}`;

    // 在板块 3 五线谱中同步高亮刚点击的音
    if (Staff) {
      renderLiveStaff(midi);
    }
  }

  function renderLiveStaff(highlightMidi = null) {
    const liveHost = document.getElementById('live-staff-host');
    if (!liveHost || !Staff) return;

    if (state.vizMode === 'scale') {
      const scaleChords = T.getScaleChords(state.keyId);
      const items = scaleChords.map((c) => ({
        midi: c.scaleMidi,
        subLabel: `${c.degree}级`,
        isRoot: c.degree === 1,
      }));
      // 补上高八度主音
      items.push({ midi: scaleChords[0].scaleMidi + 12, subLabel: '高8度1级', isRoot: true });
      Staff.renderNotesStaff(liveHost, items, {
        title: `${T.KEYS[state.keyId].label} 音阶五线谱（点击音符试听）`,
        activeMidi: highlightMidi,
        onNoteClick: (n) => {
          S.playNote(n.midi, { duration: 1.25 });
          triggerLiveReadout(n.midi, '五线谱音阶');
          highlightPlayedMidis([n.midi]);
        },
      });
    } else {
      const activeChord = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
      Staff.renderChordStaff(liveHost, activeChord, {
        compact: false,
        onNoteClick: (n) => {
          S.playNote(n.midi, { duration: 1.25 });
          triggerLiveReadout(n.midi, `${activeChord.symbol} ${n.role}`);
          highlightPlayedMidis([n.midi]);
        },
      });
    }
  }

  function highlightPlayedMidis(midis) {
    const midiSet = new Set(midis);
    const pcSet = new Set(midis.map((m) => m % 12));

    document.querySelectorAll('.fb-cell').forEach((cell) => {
      const m = Number(cell.dataset.midi);
      const dot = cell.querySelector('.fb-dot');
      if (midiSet.has(m)) {
        dot.classList.add('ringing');
        setTimeout(() => dot.classList.remove('ringing'), 460);
      }
    });

    document.querySelectorAll('.piano-white, .piano-black').forEach((k) => {
      const m = Number(k.dataset.midi);
      const pc = Number(k.dataset.pc);
      if (midiSet.has(m) || (midis.length > 1 && pcSet.has(pc))) {
        k.classList.add('ringing');
        setTimeout(() => k.classList.remove('ringing'), 460);
      }
    });
  }

  function updateVisualizations() {
    const scaleChords = T.getScaleChords(state.keyId);
    const scalePcs = new Set(scaleChords.map((c) => c.pc));
    const activeChord = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
    const chordPcs = new Set(activeChord.notePcs);
    const rootPc = state.vizMode === 'scale' ? T.KEYS[state.keyId].rootPc : activeChord.pc;

    // 更新指板
    document.querySelectorAll('.fb-cell').forEach((cell) => {
      const pc = Number(cell.dataset.pc);
      const dot = cell.querySelector('.fb-dot');
      dot.classList.remove('in-scale', 'in-chord', 'is-root');
      if (state.vizMode === 'scale') {
        if (pc === rootPc) dot.classList.add('is-root');
        else if (scalePcs.has(pc)) dot.classList.add('in-scale');
      } else {
        if (pc === rootPc) dot.classList.add('is-root');
        else if (chordPcs.has(pc)) dot.classList.add('in-chord');
      }
    });

    // 更新钢琴
    document.querySelectorAll('.piano-white, .piano-black').forEach((k) => {
      const pc = Number(k.dataset.pc);
      k.classList.remove('in-scale', 'in-chord', 'is-root');
      if (state.vizMode === 'scale') {
        if (pc === rootPc) k.classList.add('is-root');
        else if (scalePcs.has(pc)) k.classList.add('in-scale');
      } else {
        if (pc === rootPc) k.classList.add('is-root');
        else if (chordPcs.has(pc)) k.classList.add('in-chord');
      }
    });

    // 同步更新板块 3 五线谱
    renderLiveStaff();
  }

  // ==================== 课程板块 ====================
  function renderLessons() {
    const sidebar = document.getElementById('lesson-list');
    sidebar.innerHTML = '';

    LESSONS.forEach((l) => {
      const isDone = state.completedLessons.includes(l.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lesson-nav-item${state.activeLessonId === l.id ? ' active' : ''}`;
      btn.innerHTML = `
        <div class="lesson-nav-top">
          <span>${l.num}</span>
          <span>${isDone ? '✅ 已学完' : '未打卡'}</span>
        </div>
        <div class="lesson-nav-title">${l.title}</div>
      `;
      btn.addEventListener('click', () => {
        state.activeLessonId = l.id;
        renderLessons();
      });
      sidebar.appendChild(btn);
    });

    const cur = LESSONS.find((x) => x.id === state.activeLessonId) || LESSONS[0];
    const isDone = state.completedLessons.includes(cur.id);
    const detailEl = document.getElementById('lesson-detail');
    detailEl.innerHTML = `
      <h2>${cur.num}：${cur.title}</h2>
      <div class="lesson-meta">${cur.duration}</div>
    `;

    cur.blocks.forEach((b) => {
      const block = document.createElement('div');
      block.className = 'lesson-block';
      block.innerHTML = `<h3>${b.heading}</h3><div>${b.body}</div>`;
      if (b.staffDemoNotes && Staff) {
        const staffWrap = document.createElement('div');
        staffWrap.className = 'lesson-staff-wrap';
        const drawLessonStaff = (activeMidi = null, customTitle = '互动高音五线谱：点任意音符试听并记下位置') => {
          Staff.renderNotesStaff(staffWrap, b.staffDemoNotes, {
            title: customTitle,
            activeMidi,
            onNoteClick: (n) => {
              S.playNote(n.midi, { duration: 1.25 });
              drawLessonStaff(n.midi, `🔊 刚才点了 ${n.label} · ${n.positionText}`);
            },
          });
        };
        drawLessonStaff();
        block.appendChild(staffWrap);
      }
      if (b.demos && b.demos.length) {
        const row = document.createElement('div');
        row.className = 'lesson-demo-row';
        b.demos.forEach((d) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'btn btn-soft';
          btn.textContent = d.label;
          btn.addEventListener('click', d.action);
          row.appendChild(btn);
        });
        block.appendChild(row);
      }
      detailEl.appendChild(block);
    });

    const footer = document.createElement('div');
    footer.className = 'lesson-footer';
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = isDone ? 'btn btn-ghost' : 'btn btn-primary';
    toggleBtn.textContent = isDone ? '取消本课打卡' : '✅ 学完了！打卡本课';
    toggleBtn.addEventListener('click', () => {
      if (isDone) {
        state.completedLessons = state.completedLessons.filter((id) => id !== cur.id);
      } else {
        state.completedLessons = [...new Set([...state.completedLessons, cur.id])];
      }
      saveJSON('chuncao_lessons_done', state.completedLessons);
      updateProgressBadge();
      renderLessons();
    });

    const curIdx = LESSONS.findIndex((x) => x.id === cur.id);
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-soft';
    if (curIdx < LESSONS.length - 1) {
      nextBtn.textContent = `下一课：${LESSONS[curIdx + 1].num} →`;
      nextBtn.addEventListener('click', () => {
        state.activeLessonId = LESSONS[curIdx + 1].id;
        renderLessons();
      });
    } else {
      nextBtn.textContent = '👂 去练耳小测验 →';
      nextBtn.addEventListener('click', () => switchTab('quiz'));
    }

    footer.appendChild(toggleBtn);
    footer.appendChild(nextBtn);
    detailEl.appendChild(footer);
  }

  // ==================== 16 步编鼓机 ====================
  const DRUM_ROWS = [
    { key: 'kick',  title: '底鼓 Kick',        sub: '低频脉冲' },
    { key: 'snare', title: '军鼓/边击 Snare',  sub: '律动重心' },
    { key: 'hat',   title: '踩镲/沙锤 Hat',    sub: '细节推进' },
    { key: 'perc',  title: '打击乐 Perc',      sub: '趣味加花' },
  ];

  function renderDrumSequencer() {
    const seq = document.getElementById('drum-sequencer');
    seq.innerHTML = '';

    // 拍号表头
    const head = document.createElement('div');
    head.className = 'seq-row';
    head.innerHTML = `<div class="seq-label">节拍刻度</div>`;
    for (let i = 0; i < 16; i++) {
      const beat = Math.floor(i / 4) + 1;
      const sub = ['1', 'e', '&', 'a'][i % 4];
      const cell = document.createElement('div');
      cell.className = `seq-header-cell${i % 4 === 0 ? ' beat-start' : ''}`;
      cell.textContent = i % 4 === 0 ? `第${beat}拍` : sub;
      head.appendChild(cell);
    }
    seq.appendChild(head);

    DRUM_ROWS.forEach((rowDef) => {
      const row = document.createElement('div');
      row.className = 'seq-row';

      const lbl = document.createElement('div');
      lbl.className = 'seq-label';
      lbl.innerHTML = `<span>${rowDef.title}</span><small>${rowDef.sub}</small>`;
      lbl.style.cursor = 'pointer';
      lbl.addEventListener('click', () => S.playDrum(rowDef.key));
      row.appendChild(lbl);

      for (let step = 0; step < 16; step++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isOn = Boolean(state.drumPattern[rowDef.key][step]);
        const isAltBeat = Math.floor(step / 4) % 2 === 1;
        btn.className = `seq-step${isAltBeat ? ' beat-group' : ''}${isOn ? ' on' : ''}`;
        btn.dataset.voice = rowDef.key;
        btn.dataset.step = String(step);
        btn.setAttribute('aria-label', `${rowDef.title} 第 ${step + 1} 格`);
        btn.addEventListener('click', () => {
          state.drumPattern[rowDef.key][step] = state.drumPattern[rowDef.key][step] ? 0 : 1;
          btn.classList.toggle('on', Boolean(state.drumPattern[rowDef.key][step]));
          if (state.drumPattern[rowDef.key][step]) S.playDrum(rowDef.key);
        });
        row.appendChild(btn);
      }

      seq.appendChild(row);
    });
  }

  function loadDrumPreset(id) {
    const p = T.DRUM_PRESETS[id];
    if (!p) return;
    state.drumPattern = clonePattern(p.pattern);
    state.drumBpm = p.bpm;
    document.getElementById('drum-bpm-slider').value = String(p.bpm);
    document.getElementById('drum-bpm-val').textContent = String(p.bpm);
    document.getElementById('drum-tip').innerHTML = `💡 <strong>${p.name}：</strong>${p.tip}`;
    document.querySelectorAll('#drum-presets .chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.drumPreset === id);
    });
    renderDrumSequencer();
  }

  function startDrumMachine() {
    stopProgression();
    if (state.isDrumPlaying) return;
    state.isDrumPlaying = true;
    state.drumStep = 0;
    document.getElementById('btn-drum-play').textContent = '⏸ 播放中...';

    const tick = () => {
      if (!state.isDrumPlaying) return;
      const step = state.drumStep % 16;
      const stepDur = 60 / state.drumBpm / 4;
      const now = S.now();

      document.querySelectorAll('.seq-step').forEach((el) => {
        el.classList.toggle('current', Number(el.dataset.step) === step);
      });

      if (state.drumPattern.kick[step]) S.playDrum('kick', now, 0.9);
      if (state.drumPattern.snare[step]) S.playDrum('snare', now, 0.85);
      if (state.drumPattern.hat[step]) S.playDrum('hat', now, step % 4 === 0 ? 0.72 : 0.44);
      if (state.drumPattern.perc[step]) S.playDrum('perc', now, 0.65);

      state.drumStep = (state.drumStep + 1) % 16;
      state.drumTimer = setTimeout(tick, stepDur * 1000);
    };

    tick();
  }

  function stopDrumMachine() {
    state.isDrumPlaying = false;
    if (state.drumTimer) {
      clearTimeout(state.drumTimer);
      state.drumTimer = null;
    }
    document.getElementById('btn-drum-play').textContent = '▶ 播放鼓组';
    document.querySelectorAll('.seq-step').forEach((el) => el.classList.remove('current'));
  }

  // ==================== 练耳小测验 ====================
  function updateQuizStats() {
    document.getElementById('quiz-streak').textContent = String(state.quizStreak);
    document.getElementById('quiz-score').textContent = `${state.quizRight} / ${state.quizTotal}`;
  }

  function generateQuizQuestion() {
    state.quizAnswered = false;
    document.getElementById('quiz-feedback').textContent = '';
    const refBtn = document.getElementById('btn-quiz-ref');
    const promptEl = document.getElementById('quiz-prompt');

    if (state.quizMode === 'quality') {
      refBtn.style.display = 'none';
      promptEl.textContent = '点击「播放题目」，听一听这是阳光明亮的大三和弦，还是温柔微酸的小三和弦？';
      const rootMidi = 53 + Math.floor(Math.random() * 10); // F3..D4
      const isMajor = Math.random() < 0.5;
      const midis = isMajor ? [rootMidi, rootMidi + 4, rootMidi + 7] : [rootMidi, rootMidi + 3, rootMidi + 7];
      const rootName = T.NOTE_NAMES[rootMidi % 12];
      state.quizCurrent = {
        midis,
        answer: isMajor ? 'major' : 'minor',
        explain: `正确答案是 ${rootName}${isMajor ? '（大三和弦，明亮开阔）' : 'm（小三和弦，温柔带点忧郁）'}`,
        options: [
          { value: 'major', label: '☀️ 大三和弦（明亮稳定）' },
          { value: 'minor', label: '🌙 小三和弦（温柔走心）' },
        ],
      };
    } else if (state.quizMode === 'degree') {
      refBtn.style.display = 'inline-block';
      promptEl.textContent = '先听主和弦 C（1 级）找基准，再播放题目，猜猜这是 C 大调的第几级？';
      const choices = [1, 4, 5, 6];
      const deg = choices[Math.floor(Math.random() * choices.length)];
      const detail = T.getChordDetail('C', deg, 'triad');
      state.quizCurrent = {
        midis: detail.voicingMidis,
        answer: String(deg),
        explain: `正确答案是 ${deg} 级（${detail.symbol}）—— ${detail.feel}`,
        options: [
          { value: '1', label: '1 级 · C（稳定回家）' },
          { value: '4', label: '4 级 · F（情绪抬升）' },
          { value: '5', label: '5 级 · G（张力想回C）' },
          { value: '6', label: '6 级 · Am（温柔微酸）' },
        ],
      };
    } else if (state.quizMode === 'seventh') {
      refBtn.style.display = 'none';
      promptEl.textContent = '听一听这是干净直白的「三和弦」，还是带爵士/R&B 氛围的「七和弦」？';
      const degrees = [1, 4, 6];
      const deg = degrees[Math.floor(Math.random() * degrees.length)];
      const isSev = Math.random() < 0.5;
      const detail = T.getChordDetail('C', deg, isSev ? 'seventh' : 'triad');
      state.quizCurrent = {
        midis: detail.voicingMidis,
        answer: isSev ? 'seventh' : 'triad',
        explain: `正确答案是 ${detail.symbol}（${isSev ? '七和弦，多加了第 7 音，更有色彩层次' : '三和弦，三音结构更干净利落'}）`,
        options: [
          { value: 'triad', label: '🎵 三和弦（清爽直白）' },
          { value: 'seventh', label: '✨ 七和弦（梦幻 R&B 味）' },
        ],
      };
    } else if (state.quizMode === 'scale') {
      // 模式 D：专业音阶听辨
      refBtn.style.display = 'none';
      promptEl.textContent = '点击「播放题目」，仔细听这段上行音阶的色彩，判断它是哪一种音阶？';
      const pool = [
        { id: 'major', label: '☀️ 自然大调 (1-2-3-4-5-6-7)' },
        { id: 'natural_minor', label: '🌙 自然小调 (1-2-♭3-4-5-♭6-♭7)' },
        { id: 'harmonic_minor', label: '🔥 和声小调 (升高 ♮7 · 增二度张力)' },
        { id: 'minor_pentatonic', label: '🎸 小调五声音阶 (1-♭3-4-5-♭7)' },
        { id: 'lydian', label: '🌌 利底亚 Lydian (升高 ♯4 梦幻感)' },
      ];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const rootPool = ['C', 'D', 'G', 'A'];
      const rootId = rootPool[Math.floor(Math.random() * rootPool.length)];
      const built = window.ScalesPro.buildScaleData(rootId, pick.id);
      const seqMidis = [...built.notes.map((n) => n.midi), built.octaveNote.midi];
      state.quizCurrent = {
        isSequence: true,
        midis: seqMidis,
        answer: pick.id,
        explain: `正确答案是 ${built.root.label} ${built.scale.name}（公式：${built.scale.formula}）`,
        options: pool.map((p) => ({ value: p.id, label: p.label })),
      };
    } else {
      // 模式 E：音程关系听辨
      refBtn.style.display = 'none';
      promptEl.textContent = '点击「播放题目」（先先后弹奏、再同时弹奏），判断这两个音之间是什么音程关系？';
      const pool = [
        { id: 'M2', label: '大二度 (2半音 · 全音步进)' },
        { id: 'm3', label: '小三度 (3半音 · 温柔小调)' },
        { id: 'M3', label: '大三度 (4半音 · 明亮大调)' },
        { id: 'P4', label: '纯四度 (5半音 · 婚礼进行曲)' },
        { id: 'TT', label: '三全音 (6半音 · 极强张力)' },
        { id: 'P5', label: '纯五度 (7半音 · 小星星/强力和弦)' },
        { id: 'M6', label: '大六度 (9半音 · 温暖上扬)' },
        { id: 'P8', label: '纯八度 (12半音 · 同音高八度)' },
      ];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const rootPool = ['C', 'D', 'E', 'F', 'G'];
      const rootId = rootPool[Math.floor(Math.random() * rootPool.length)];
      const pair = window.IntervalsPro.computeIntervalPair(rootId, pick.id);
      state.quizCurrent = {
        isInterval: true,
        midis: [pair.rootMidi, pair.targetMidi],
        answer: pick.id,
        explain: `正确答案是 ${pair.iv.name}（${pair.rootSpelled} → ${pair.targetSpelled}，${pair.iv.semis} 个半音 · ${pair.iv.songRef}）`,
        options: pool.map((p) => ({ value: p.id, label: p.label })),
      };
    }

    renderQuizOptions();
  }

  function renderQuizOptions() {
    const box = document.getElementById('quiz-options');
    box.innerHTML = '';
    state.quizCurrent.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => handleQuizAnswer(opt.value, btn));
      box.appendChild(btn);
    });
  }

  function handleQuizAnswer(val, clickedBtn) {
    if (state.quizAnswered) return;
    state.quizAnswered = true;
    state.quizTotal += 1;

    const isCorrect = val === state.quizCurrent.answer;
    if (isCorrect) {
      state.quizRight += 1;
      state.quizStreak += 1;
      clickedBtn.classList.add('correct');
      document.getElementById('quiz-feedback').innerHTML = `🎉 答对啦！${state.quizCurrent.explain}`;
    } else {
      state.quizStreak = 0;
      clickedBtn.classList.add('wrong');
      document.querySelectorAll('.quiz-opt').forEach((b, i) => {
        if (state.quizCurrent.options[i].value === state.quizCurrent.answer) {
          b.classList.add('correct');
        }
      });
      document.getElementById('quiz-feedback').innerHTML = `差一点点～ ${state.quizCurrent.explain}（可以再点“播放题目”多听两遍！）`;
    }

    saveJSON('chuncao_quiz_streak', state.quizStreak);
    saveJSON('chuncao_quiz_right', state.quizRight);
    saveJSON('chuncao_quiz_total', state.quizTotal);
    updateQuizStats();
  }

  // ==================== 事件绑定与初始化 ====================
  function bindEvents() {
    // 调式选择
    document.getElementById('key-select').addEventListener('change', (e) => {
      state.keyId = e.target.value;
      const detail = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
      renderDegreeGrid();
      renderBarsGrid();
      renderChordInspector(detail);
      updateVisualizations();
    });

    document.getElementById('btn-play-scale').addEventListener('click', () => {
      playScaleDemo(state.keyId);
    });

    // 预设进行
    document.querySelectorAll('#preset-chips .chip').forEach((chip) => {
      chip.addEventListener('click', () => applyPreset(chip.dataset.preset));
    });

    // 三和弦 / 七和弦切换
    document.querySelectorAll('[data-quality]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quality = btn.dataset.quality;
        document.querySelectorAll('[data-quality]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        const detail = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
        S.playChord(detail.voicingMidis, { duration: 1.4 });
        renderDegreeGrid();
        renderBarsGrid();
        renderChordInspector(detail);
        updateVisualizations();
      });
    });

    // 鼓组伴奏开关 & BPM
    document.getElementById('toggle-drums').addEventListener('change', (e) => {
      state.withDrums = e.target.checked;
    });

    document.getElementById('bpm-slider').addEventListener('input', (e) => {
      state.bpm = Number(e.target.value);
      document.getElementById('bpm-val').textContent = String(state.bpm);
    });

    document.getElementById('btn-prog-play').addEventListener('click', startProgression);
    document.getElementById('btn-prog-stop').addEventListener('click', stopProgression);

    // 检视器试听按钮
    document.getElementById('btn-insp-strum').addEventListener('click', () => {
      const d = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
      S.playChord(d.voicingMidis, { duration: 1.6 });
      highlightPlayedMidis(d.voicingMidis);
    });

    document.getElementById('btn-insp-arp').addEventListener('click', () => {
      const d = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
      S.playArpeggio(d.voicingMidis, { step: 0.14 });
      highlightPlayedMidis(d.voicingMidis);
    });

    // 指板高亮模式切换
    document.querySelectorAll('[data-viz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.vizMode = btn.dataset.viz;
        document.querySelectorAll('[data-viz]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        updateVisualizations();
      });
    });

    // 编鼓机按钮
    document.querySelectorAll('#drum-presets .chip').forEach((chip) => {
      chip.addEventListener('click', () => loadDrumPreset(chip.dataset.drumPreset));
    });

    document.getElementById('drum-bpm-slider').addEventListener('input', (e) => {
      state.drumBpm = Number(e.target.value);
      document.getElementById('drum-bpm-val').textContent = String(state.drumBpm);
    });

    document.getElementById('btn-drum-play').addEventListener('click', startDrumMachine);
    document.getElementById('btn-drum-stop').addEventListener('click', stopDrumMachine);
    document.getElementById('btn-drum-clear').addEventListener('click', () => {
      state.drumPattern = {
        kick: Array(16).fill(0),
        snare: Array(16).fill(0),
        hat: Array(16).fill(0),
        perc: Array(16).fill(0),
      };
      renderDrumSequencer();
    });

    // 练耳测验
    document.querySelectorAll('[data-quiz-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizMode = btn.dataset.quizMode;
        document.querySelectorAll('[data-quiz-mode]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        generateQuizQuestion();
      });
    });

    const playQuizItem = () => {
      if (!state.quizCurrent) return;
      if (state.quizCurrent.isInterval) {
        const [m1, m2] = state.quizCurrent.midis;
        const now = S.now();
        S.playNote(m1, { when: now, duration: 0.55, velocity: 0.82 });
        S.playNote(m2, { when: now + 0.42, duration: 0.65, velocity: 0.82 });
        S.playNote(m1, { when: now + 1.05, duration: 1.3, velocity: 0.76 });
        S.playNote(m2, { when: now + 1.05, duration: 1.3, velocity: 0.76 });
      } else if (state.quizCurrent.isSequence) {
        const now = S.now();
        state.quizCurrent.midis.forEach((m, i) => {
          S.playNote(m, { when: now + i * 0.28, duration: 0.55, velocity: 0.8 });
        });
      } else {
        S.playChord(state.quizCurrent.midis, { duration: 1.6 });
      }
    };

    document.getElementById('btn-quiz-play').addEventListener('click', playQuizItem);

    document.getElementById('btn-quiz-ref').addEventListener('click', () => {
      const c = T.getChordDetail('C', 1, 'triad');
      S.playChord(c.voicingMidis, { duration: 1.4 });
    });

    document.getElementById('btn-quiz-next').addEventListener('click', () => {
      generateQuizQuestion();
      playQuizItem();
    });
  }

  // ==================== 启动 ====================
  function init() {
    initHeaderAndNav();
    buildGuitarFretboard();
    buildPianoKeyboard();
    bindEvents();

    const initialDetail = T.getChordDetail(state.keyId, state.activeDegree, state.quality);
    renderDegreeGrid();
    renderBarsGrid();
    renderChordInspector(initialDetail);
    updateVisualizations();
    renderLessons();
    renderDrumSequencer();
    updateQuizStats();
    generateQuizQuestion();
    if (window.ScalesPro) {
      window.ScalesPro.init();
    }
    if (window.StaffPro) {
      window.StaffPro.init();
    }
    if (window.IntervalsPro) {
      window.IntervalsPro.init();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
