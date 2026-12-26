// 春草的音乐教室 · 核心乐理数据与吉他和弦指型库

window.MusicTheory = (() => {
  const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const SOLFEGE = ['1 (Do)', '2 (Re)', '3 (Mi)', '4 (Fa)', '5 (Sol)', '6 (La)', '7 (Si)'];

  // 吉他标准调弦：从 1 弦(最细高音E) 到 6 弦(最粗低音E)
  const GUITAR_STRINGS = [
    { num: 1, name: '1弦 E4', openMidi: 64, thickness: 1.3 },
    { num: 2, name: '2弦 B3', openMidi: 59, thickness: 1.6 },
    { num: 3, name: '3弦 G3', openMidi: 55, thickness: 2.0 },
    { num: 4, name: '4弦 D3', openMidi: 50, thickness: 2.4 },
    { num: 5, name: '5弦 A2', openMidi: 45, thickness: 2.9 },
    { num: 6, name: '6弦 E2', openMidi: 40, thickness: 3.4 },
  ];

  // 真实吉他常用指型（数组顺序：6弦 -> 1弦，-1 表示不弹 x，0 表示空弦 o）
  const GUITAR_SHAPES = {
    C:      [-1, 3, 2, 0, 1, 0],
    Cmaj7:  [-1, 3, 2, 0, 0, 0],
    Dm:     [-1, -1, 0, 2, 3, 1],
    Dm7:    [-1, -1, 0, 2, 1, 1],
    Em:     [0, 2, 2, 0, 0, 0],
    Em7:    [0, 2, 0, 0, 0, 0],
    F:      [1, 3, 3, 2, 1, 1],
    Fmaj7:  [-1, -1, 3, 2, 1, 0],
    G:      [3, 2, 0, 0, 0, 3],
    G7:     [3, 2, 0, 0, 0, 1],
    Gmaj7:  [3, 2, 0, 0, 0, 2],
    Am:     [-1, 0, 2, 2, 1, 0],
    Am7:    [-1, 0, 2, 0, 1, 0],
    Bdim:   [-1, 2, 3, 4, 3, -1],
    Bm7b5:  [-1, 2, 3, 2, 3, -1],
    D:      [-1, -1, 0, 2, 3, 2],
    Dmaj7:  [-1, -1, 0, 2, 2, 2],
    D7:     [-1, -1, 0, 2, 1, 2],
    A:      [-1, 0, 2, 2, 2, 0],
    A7:     [-1, 0, 2, 0, 2, 0],
    Bm:     [-1, 2, 4, 4, 3, 2],
    Bm7:    [-1, 2, 4, 2, 3, 2],
    'F#m':  [2, 4, 4, 2, 2, 2],
    'F#m7': [2, 4, 2, 2, 2, 2],
    'F#dim':[2, -1, 1, 2, 1, -1],
    'F#m7b5':[2, -1, 2, 2, 1, -1],
    'C#dim':[-1, 4, 5, 6, 5, -1],
    'C#m7b5':[-1, 4, 5, 4, 5, -1],
  };

  const MAJOR_INTERVALS = [0, 2, 4, 5, 7, 9, 11];
  const MINOR_INTERVALS = [0, 2, 3, 5, 7, 8, 10];

  const MAJOR_META = [
    { triadSuffix: '',    sevSuffix: 'maj7', triadInt: [0, 4, 7], sevInt: [0, 4, 7, 11], role: '主和弦 (I)',   feel: '像“家”一样稳定、明亮、踏实，通常作为起点或终点。' },
    { triadSuffix: 'm',   sevSuffix: 'm7',   triadInt: [0, 3, 7], sevInt: [0, 3, 7, 10], role: '上主和弦 (ii)', feel: '温和流畅，常用来温柔地引出 5 级和弦（构成 2-5-1）。' },
    { triadSuffix: 'm',   sevSuffix: 'm7',   triadInt: [0, 3, 7], sevInt: [0, 3, 7, 10], role: '中和弦 (iii)', feel: '带有淡淡的忧郁与抒情感，在华语流行和 R&B 里超常用。' },
    { triadSuffix: '',    sevSuffix: 'maj7', triadInt: [0, 4, 7], sevInt: [0, 4, 7, 11], role: '下属和弦 (IV)', feel: '视野打开、情绪上升，副歌一进 4 级会特别有推进感。' },
    { triadSuffix: '',    sevSuffix: '7',    triadInt: [0, 4, 7], sevInt: [0, 4, 7, 10], role: '属和弦 (V)',   feel: '充满张力和“拉扯感”，听完最想落回 1 级主和弦完成解决。' },
    { triadSuffix: 'm',   sevSuffix: 'm7',   triadInt: [0, 3, 7], sevInt: [0, 3, 7, 10], role: '下中和弦 (vi)', feel: '走心、温柔微酸，是大调里最受欢迎的情感转折点。' },
    { triadSuffix: 'dim', sevSuffix: 'm7b5', triadInt: [0, 3, 6], sevInt: [0, 3, 6, 10], role: '导和弦 (vii°)', feel: '极强的紧张感，较少单独长留，常作为过渡和弦。' },
  ];

  const MINOR_META = [
    { triadSuffix: 'm',   sevSuffix: 'm7',   triadInt: [0, 3, 7], sevInt: [0, 3, 7, 10], role: '小调主和弦 (i)', feel: '沉静、故事感强，是小调歌曲的情绪中心。' },
    { triadSuffix: 'dim', sevSuffix: 'm7b5', triadInt: [0, 3, 6], sevInt: [0, 3, 6, 10], role: '减和弦 (ii°)',  feel: '带一点悬疑和深沉色彩，常见于 R&B / 爵士过渡。' },
    { triadSuffix: '',    sevSuffix: 'maj7', triadInt: [0, 4, 7], sevInt: [0, 4, 7, 11], role: '关系大调 (III)', feel: '瞬间透进一束阳光，让忧郁小调变得温暖开阔。' },
    { triadSuffix: 'm',   sevSuffix: 'm7',   triadInt: [0, 3, 7], sevInt: [0, 3, 7, 10], role: '小下属 (iv)',   feel: '情绪深情加重，非常催泪、有画面感。' },
    { triadSuffix: 'm',   sevSuffix: 'm7',   triadInt: [0, 3, 7], sevInt: [0, 3, 7, 10], role: '小属和弦 (v)',  feel: '克制而酷，现代 Afro、Lo-fi 和 R&B 很爱用。' },
    { triadSuffix: '',    sevSuffix: 'maj7', triadInt: [0, 4, 7], sevInt: [0, 4, 7, 11], role: '大六级 (VI)',   feel: '大气、浪漫、带一点史诗感或都市夜景感。' },
    { triadSuffix: '',    sevSuffix: '7',    triadInt: [0, 4, 7], sevInt: [0, 4, 7, 10], role: '大七级 (VII)',  feel: '充满律动推力，很自然地把音乐推回小调主和弦。' },
  ];

  const KEYS = {
    C:  { id: 'C',  label: 'C 大调',   rootPc: 0, mode: 'major' },
    G:  { id: 'G',  label: 'G 大调',   rootPc: 7, mode: 'major' },
    D:  { id: 'D',  label: 'D 大调',   rootPc: 2, mode: 'major' },
    Am: { id: 'Am', label: 'A 自然小调', rootPc: 9, mode: 'minor' },
  };

  const PROGRESSION_PRESETS = {
    pop1645:  { name: '1–6–4–5 清爽流行', degrees: [1, 6, 4, 5], bpm: 90,  drumPreset: 'pop',  quality: 'triad' },
    rnb4536:  { name: '4–5–3–6 浪漫 R&B', degrees: [4, 5, 3, 6], bpm: 88,  drumPreset: 'pop',  quality: 'seventh' },
    jazz251:  { name: '2–5–1–6 爵士/Lo-fi', degrees: [2, 5, 1, 6], bpm: 80, drumPreset: 'lofi', quality: 'seventh' },
    afro6451: { name: '6–4–5–6 Afro 律动', degrees: [6, 4, 5, 6], bpm: 104, drumPreset: 'afro', quality: 'seventh' },
  };

  const DRUM_PRESETS = {
    pop: {
      name: '清爽流行 / R&B',
      bpm: 90,
      tip: '流行与 R&B 的秘诀：军鼓稳稳落在第 2、4 拍（第 5、13 格），底鼓在 1 拍和 3 拍附近做轻微切分，留出空间给吉他和人声！',
      pattern: {
        kick:  [1,0,0,0, 0,0,0,1, 0,0,1,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,1],
        perc:  [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,0],
      },
    },
    afro: {
      name: 'Afrobeats 切分',
      bpm: 104,
      tip: 'Afrobeats 的灵魂：底鼓稳住四拍（1、5、9、13 格），而边击（Snare/Rim）故意错开落在 4、7、11、15 格，立刻产生标志性西非摇摆感！',
      pattern: {
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,1],
        snare: [0,0,0,1, 0,0,1,0, 0,0,1,0, 0,0,1,0],
        hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        perc:  [0,0,0,0, 0,0,0,1, 0,0,0,0, 0,1,0,1],
      },
    },
    lofi: {
      name: '慵懒 Lo-fi',
      bpm: 78,
      tip: 'Lo-fi 靠“留白和慢速”营造放松感：78 BPM，稀疏的底鼓 + 轻柔的 2/4 拍军鼓 + 稳定的八分音符踩镲，特别配七和弦！',
      pattern: {
        kick:  [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hat:   [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        perc:  [0,0,0,1, 0,0,0,0, 0,0,0,0, 0,0,0,0],
      },
    },
    four: {
      name: '四拍舞曲 / House',
      bpm: 120,
      tip: 'House / 舞曲的经典“动次打次”：每拍都有底鼓（1、5、9、13），军鼓叠在 2、4 拍，反拍（3、7、11、15）踩镲带来推进力。',
      pattern: {
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        hat:   [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
        perc:  [0,0,0,0, 0,0,0,1, 0,0,0,0, 0,0,1,0],
      },
    },
  };

  function midiToName(midi) {
    const name = NOTE_NAMES[((midi % 12) + 12) % 12];
    const octave = Math.floor(midi / 12) - 1;
    return `${name}${octave}`;
  }

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function getScaleChords(keyId) {
    const key = KEYS[keyId] || KEYS.C;
    const intervals = key.mode === 'major' ? MAJOR_INTERVALS : MINOR_INTERVALS;
    const metas = key.mode === 'major' ? MAJOR_META : MINOR_META;

    return intervals.map((semi, idx) => {
      const pc = (key.rootPc + semi) % 12;
      const noteName = NOTE_NAMES[pc];
      const meta = metas[idx];
      const triadSymbol = noteName + meta.triadSuffix;
      const seventhSymbol = noteName + meta.sevSuffix;
      const scaleMidi = 60 + key.rootPc + semi - (key.rootPc >= 7 ? 12 : 0);

      return {
        degree: idx + 1,
        solfege: SOLFEGE[idx],
        pc,
        noteName,
        scaleMidi,
        triadSymbol,
        seventhSymbol,
        triadInt: meta.triadInt,
        sevInt: meta.sevInt,
        role: meta.role,
        feel: meta.feel,
      };
    });
  }

  function getChordDetail(keyId, degree, quality = 'triad') {
    const chords = getScaleChords(keyId);
    const item = chords[(degree - 1 + 7) % 7];
    const isSeventh = quality === 'seventh';
    const symbol = isSeventh ? item.seventhSymbol : item.triadSymbol;
    const intervals = isSeventh ? item.sevInt : item.triadInt;
    const notePcs = intervals.map((iv) => (item.pc + iv) % 12);
    const noteNames = notePcs.map((pc) => NOTE_NAMES[pc]);

    // 优先使用真实吉他指型换算成 MIDI 音高，听感最像真吉他
    const shape = GUITAR_SHAPES[symbol];
    let voicingMidis;
    if (shape) {
      // shape 是 6弦 -> 1弦，对应 openMidi [40, 45, 50, 55, 59, 64]
      const lowToHighOpen = [40, 45, 50, 55, 59, 64];
      voicingMidis = [];
      shape.forEach((fret, sIdx) => {
        if (fret >= 0) {
          voicingMidis.push(lowToHighOpen[sIdx] + fret);
        }
      });
    } else {
      const baseRoot = 48 + item.pc;
      voicingMidis = intervals.map((iv) => baseRoot + iv);
    }

    const bassMidi = 36 + item.pc + (item.pc < 4 ? 12 : 0);

    // 构成音的调内级数编号
    const degreeNums = isSeventh
      ? [item.degree, ((item.degree + 1) % 7) + 1, ((item.degree + 3) % 7) + 1, ((item.degree + 5) % 7) + 1]
      : [item.degree, ((item.degree + 1) % 7) + 1, ((item.degree + 3) % 7) + 1];

    return {
      ...item,
      quality,
      symbol,
      intervals,
      notePcs,
      noteNames,
      degreeNums,
      voicingMidis,
      bassMidi,
      guitarShape: shape || null,
    };
  }

  return {
    NOTE_NAMES,
    GUITAR_STRINGS,
    KEYS,
    PROGRESSION_PRESETS,
    DRUM_PRESETS,
    midiToName,
    midiToFreq,
    getScaleChords,
    getChordDetail,
  };
})();
