// 春草的音乐教室 · 高音谱号五线谱 SVG 渲染器

window.StaffRenderer = (() => {
  // 自然音名 -> 音阶步进偏移 (C=0, D=1, E=2, F=3, G=4, A=5, B=6)
  const LETTER_STEP = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

  // 将 pitch class (0..11) 映射为自然字母 + 升降号
  const PC_SPELLING = [
    { letter: 'C', acc: '' },
    { letter: 'C', acc: '♯' },
    { letter: 'D', acc: '' },
    { letter: 'D', acc: '♯' },
    { letter: 'E', acc: '' },
    { letter: 'F', acc: '' },
    { letter: 'F', acc: '♯' },
    { letter: 'G', acc: '' },
    { letter: 'G', acc: '♯' },
    { letter: 'A', acc: '' },
    { letter: 'A', acc: '♯' },
    { letter: 'B', acc: '' },
  ];

  // 计算音高在高音谱号上的自然步进：E4（第一线）= 0，F4（第一间）= 1，G4（第二线）= 2 ...
  function midiToStaffPos(midi) {
    const pc = ((midi % 12) + 12) % 12;
    const octave = Math.floor(midi / 12) - 1;
    const { letter, acc } = PC_SPELLING[pc];
    const absDiatonic = octave * 7 + LETTER_STEP[letter];
    const e4Diatonic = 4 * 7 + LETTER_STEP.E; // 30
    const step = absDiatonic - e4Diatonic;
    return {
      midi,
      letter,
      acc,
      octave,
      label: `${letter}${acc}${octave}`,
      shortLabel: `${letter}${acc}`,
      step,
      positionText: describeStaffStep(step),
    };
  }

  function describeStaffStep(step) {
    const map = {
      '-4': '下加二线',
      '-3': '下加二间',
      '-2': '下加一线(中央C)',
      '-1': '下加一间',
      '0': '第1线',
      '1': '第1间',
      '2': '第2线(G线)',
      '3': '第2间',
      '4': '第3线',
      '5': '第3间',
      '6': '第4线',
      '7': '第4间',
      '8': '第5线',
      '9': '上加一间',
      '10': '上加一线',
      '11': '上加二间',
      '12': '上加二线',
    };
    if (map[String(step)]) return map[String(step)];
    return step < 0 ? '低音加线区' : '高音加线区';
  }

  // 把任意 MIDI 音高整理到高音谱号舒适读谱音区（C4=60 到 A5=81）
  function normalizeToTreble(midi) {
    let m = midi;
    while (m < 57) m += 12; // 最低到 A3（下加二线）
    while (m > 81) m -= 12; // 最高到 A5（上加一线）
    return m;
  }

  // 生成高音谱号和弦构成音五线谱（左侧柱式和弦 + 右侧逐音拆解，均可点击发声）
  function renderChordStaff(container, detail, options = {}) {
    if (!container || !detail) return;
    const compact = Boolean(options.compact);
    const onNoteClick = options.onNoteClick || null;

    // 整理为从根音开始、在中央 C4 附近清晰易读的上升音列
    const baseRoot = 60 + detail.pc - (detail.pc >= 9 ? 12 : 0); // A3..G#4 附近，最适合五线谱展示
    const noteMidis = detail.intervals.map((iv) => baseRoot + iv);
    const notes = noteMidis.map((m, idx) => ({
      ...midiToStaffPos(m),
      role: ['根音', '三音', '五音', '七音'][idx] || '扩展音',
      degreeNum: detail.degreeNums[idx],
      isRoot: idx === 0,
    }));

    const lineGap = compact ? 10 : 12;
    const halfGap = lineGap / 2;
    const topLineY = compact ? 30 : 34; // 第5线 F5
    const bottomLineY = topLineY + lineGap * 4; // 第1线 E4
    const stepToY = (step) => bottomLineY - step * halfGap;

    const width = compact ? Math.max(255, 118 + notes.length * 42) : Math.max(330, 148 + notes.length * 54);
    const height = compact ? 114 : 132;
    const staffLeft = 10;
    const staffRight = width - 10;

    let svgParts = [];

    // 五条主线
    for (let i = 0; i < 5; i++) {
      const y = topLineY + i * lineGap;
      svgParts.push(
        `<line x1="${staffLeft}" y1="${y}" x2="${staffRight}" y2="${y}" stroke="#7d7263" stroke-width="1.2" />`
      );
    }

    // 左端竖线与末尾双小节线
    svgParts.push(`<line x1="${staffLeft}" y1="${topLineY}" x2="${staffLeft}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.6" />`);
    svgParts.push(`<line x1="${staffRight - 4}" y1="${topLineY}" x2="${staffRight - 4}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.2" />`);
    svgParts.push(`<line x1="${staffRight}" y1="${topLineY}" x2="${staffRight}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="2.4" />`);

    // 高音谱号（Unicode G-Clef 居中对准第2线 G4）
    const clefSize = compact ? 50 : 58;
    const clefY = bottomLineY - lineGap * 0.15;
    svgParts.push(
      `<text x="${staffLeft + 6}" y="${clefY}" font-size="${clefSize}" fill="#2b3d33" font-family="'Apple Symbols','Bravura','Noto Music','Segoe UI Symbol',serif" style="user-select:none;">𝄞</text>`
    );

    // 绘制加线的辅助函数
    const drawLedgerLines = (cx, step) => {
      let out = '';
      if (step <= -2) {
        for (let s = -2; s >= step; s -= 2) {
          const ly = stepToY(s);
          out += `<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`;
        }
      }
      if (step >= 10) {
        for (let s = 10; s <= step; s += 2) {
          const ly = stepToY(s);
          out += `<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`;
        }
      }
      return out;
    };

    // 1) 左侧：柱式和弦（叠在一起）
    const chordX = compact ? 64 : 74;
    let prevStep = -999;
    let shiftedPrev = false;
    notes.forEach((n, idx) => {
      const isSecondInterval = n.step - prevStep === 1 && !shiftedPrev;
      const nx = isSecondInterval ? chordX + (compact ? 9 : 11) : chordX;
      shiftedPrev = isSecondInterval;
      prevStep = n.step;
      const ny = stepToY(n.step);
      const fill = n.isRoot ? '#2e7d5b' : '#d9822b';

      svgParts.push(drawLedgerLines(nx, n.step));
      if (n.acc) {
        svgParts.push(
          `<text x="${chordX - (compact ? 16 : 19)}" y="${ny + 4}" font-size="${compact ? 12 : 14}" font-weight="700" fill="${fill}">${n.acc}</text>`
        );
      }
      svgParts.push(
        `<ellipse class="staff-note-head" data-note-idx="${idx}" cx="${nx}" cy="${ny}" rx="${compact ? 5.2 : 6.2}" ry="${compact ? 3.8 : 4.5}" transform="rotate(-18 ${nx} ${ny})" fill="${fill}" style="cursor:pointer;"><title>${n.label}（${n.role} · ${n.positionText}）</title></ellipse>`
      );
    });

    // 分隔虚线（左侧和弦叠置 | 右侧逐音拆解）
    const divX = compact ? 92 : 108;
    svgParts.push(
      `<line x1="${divX}" y1="${topLineY - 6}" x2="${divX}" y2="${bottomLineY + 6}" stroke="#d5ccbc" stroke-width="1.2" stroke-dasharray="3 3" />`
    );

    // 2) 右侧：逐个构成音展开标注（音名 + 位置）
    const startX = divX + (compact ? 26 : 34);
    const colGap = compact ? 40 : 52;
    notes.forEach((n, idx) => {
      const cx = startX + idx * colGap;
      const cy = stepToY(n.step);
      const fill = n.isRoot ? '#2e7d5b' : '#d9822b';
      const stemUp = n.step < 4;
      const stemX = stemUp ? cx + (compact ? 4.8 : 5.8) : cx - (compact ? 4.8 : 5.8);
      const stemY2 = stemUp ? cy - (compact ? 22 : 27) : cy + (compact ? 22 : 27);

      svgParts.push(drawLedgerLines(cx, n.step));
      svgParts.push(
        `<line x1="${stemX}" y1="${cy}" x2="${stemX}" y2="${stemY2}" stroke="${fill}" stroke-width="1.5" />`
      );
      if (n.acc) {
        svgParts.push(
          `<text x="${cx - (compact ? 15 : 17)}" y="${cy + 4}" font-size="${compact ? 12 : 14}" font-weight="700" fill="${fill}">${n.acc}</text>`
        );
      }
      svgParts.push(
        `<ellipse class="staff-note-head" data-note-idx="${idx}" cx="${cx}" cy="${cy}" rx="${compact ? 5.2 : 6.2}" ry="${compact ? 3.8 : 4.5}" transform="rotate(-18 ${cx} ${cy})" fill="${fill}" style="cursor:pointer;"><title>${n.label}（${n.role} · ${n.positionText}）</title></ellipse>`
      );

      // 顶部音名标签（例如 C4）
      svgParts.push(
        `<text x="${cx}" y="${compact ? 14 : 16}" text-anchor="middle" font-size="${compact ? 10.5 : 11.5}" font-weight="800" fill="${fill}" class="staff-note-label" data-note-idx="${idx}" style="cursor:pointer;">${n.label}</text>`
      );
      // 底部线/间位置标签（例如 下加一线 / 第1线）
      const shortPos = n.positionText.replace('(中央C)', '').replace('(G线)', '');
      svgParts.push(
        `<text x="${cx}" y="${height - (compact ? 6 : 8)}" text-anchor="middle" font-size="${compact ? 9.5 : 10.5}" font-weight="600" fill="#5d6e64">${shortPos}</text>`
      );
    });

    // 底部左侧标签
    svgParts.push(
      `<text x="${chordX}" y="${height - (compact ? 6 : 8)}" text-anchor="middle" font-size="${compact ? 9.5 : 10.5}" font-weight="700" fill="#5d6e64">${detail.symbol} 柱式</text>`
    );

    container.innerHTML = `<svg class="staff-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${detail.symbol} 五线谱构成音">${svgParts.join('')}</svg>`;

    if (onNoteClick) {
      container.querySelectorAll('[data-note-idx]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = Number(el.dataset.noteIdx);
          const n = notes[idx];
          if (n) onNoteClick(n);
        });
      });
    }
  }

  // 根据明确拼写（如 "Bb4"、"F#4"、"C4"）精准定位高音谱号位置，严格区分等音（如 C# 与 Db）
  function spelledNoteToStaffPos(midi, spelledName) {
    const fallback = midiToStaffPos(midi);
    if (!spelledName) return fallback;
    const match = String(spelledName).match(/^([A-G])([#♯b♭]?)$/);
    if (!match) return fallback;
    const letter = match[1];
    const rawAcc = match[2];
    const acc = rawAcc === '#' || rawAcc === '♯' ? '♯' : rawAcc === 'b' || rawAcc === '♭' ? '♭' : '';

    // 计算与该字母最接近的八度，保证 B# / Cb 边界也不偏移
    const naturalPcMap = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
    const accOffset = acc === '♯' ? 1 : acc === '♭' ? -1 : 0;
    const expectedOctave = Math.round((midi - (naturalPcMap[letter] + accOffset)) / 12) - 1;

    const absDiatonic = expectedOctave * 7 + LETTER_STEP[letter];
    const e4Diatonic = 4 * 7 + LETTER_STEP.E;
    const step = absDiatonic - e4Diatonic;
    return {
      midi,
      letter,
      acc,
      octave: expectedOctave,
      label: `${letter}${acc}${expectedOctave}`,
      shortLabel: `${letter}${acc}`,
      step,
      positionText: describeStaffStep(step),
    };
  }

  // 生成音阶 / 单音互动五线谱（用于板块 3 三端联动 & 第 5 课教学演示 & 专业音阶实验室）
  function renderNotesStaff(container, items, options = {}) {
    if (!container) return;
    const activeMidi = options.activeMidi ?? null;
    const onNoteClick = options.onNoteClick || null;
    const title = options.title || '';
    const keepOctave = Boolean(options.keepOctave);

    const normalized = items.map((item) => {
      const m = typeof item === 'number' ? item : item.midi;
      const displayMidi = keepOctave ? m : normalizeToTreble(m);
      const spelled = typeof item === 'object' ? item.spelled : null;
      const pos = spelled ? spelledNoteToStaffPos(displayMidi, spelled) : midiToStaffPos(displayMidi);
      return {
        ...pos,
        rawMidi: m,
        subLabel: typeof item === 'object' && item.subLabel ? item.subLabel : pos.positionText.replace('(中央C)', '').replace('(G线)', ''),
        isRoot: typeof item === 'object' ? Boolean(item.isRoot) : false,
        isCharacteristic: typeof item === 'object' ? Boolean(item.isCharacteristic) : false,
      };
    });

    const lineGap = 12;
    const halfGap = lineGap / 2;
    const topLineY = 38;
    const bottomLineY = topLineY + lineGap * 4;
    const stepToY = (step) => bottomLineY - step * halfGap;

    const colGap = normalized.length > 9 ? 46 : normalized.length > 7 ? 56 : 64;
    const startX = 74;
    const width = Math.max(380, startX + normalized.length * colGap + 18);
    const height = 140;
    const staffLeft = 10;
    const staffRight = width - 10;

    const parts = [];
    for (let i = 0; i < 5; i++) {
      const y = topLineY + i * lineGap;
      parts.push(`<line x1="${staffLeft}" y1="${y}" x2="${staffRight}" y2="${y}" stroke="#7d7263" stroke-width="1.2" />`);
    }
    parts.push(`<line x1="${staffLeft}" y1="${topLineY}" x2="${staffLeft}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.6" />`);
    parts.push(`<line x1="${staffRight}" y1="${topLineY}" x2="${staffRight}" y2="${bottomLineY}" stroke="#4a3f34" stroke-width="1.8" />`);
    parts.push(`<text x="${staffLeft + 6}" y="${bottomLineY - 2}" font-size="58" fill="#2b3d33" font-family="'Apple Symbols','Bravura','Noto Music','Segoe UI Symbol',serif" style="user-select:none;">𝄞</text>`);

    if (title) {
      parts.push(`<text x="${staffLeft + 6}" y="15" font-size="11" font-weight="700" fill="#5d6e64">${title}</text>`);
    }

    normalized.forEach((n, idx) => {
      const cx = startX + idx * colGap;
      const cy = stepToY(n.step);
      const isHighlighted = activeMidi !== null && (n.rawMidi === activeMidi || n.midi === activeMidi);
      const fill = isHighlighted
        ? '#e06d1a'
        : n.isRoot
          ? '#2e7d5b'
          : n.isCharacteristic
            ? '#c76d18'
            : '#2f5d48';

      if (n.step <= -2) {
        for (let s = -2; s >= n.step; s -= 2) {
          const ly = stepToY(s);
          parts.push(`<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`);
        }
      }
      if (n.step >= 10) {
        for (let s = 10; s <= n.step; s += 2) {
          const ly = stepToY(s);
          parts.push(`<line x1="${cx - 10}" y1="${ly}" x2="${cx + 10}" y2="${ly}" stroke="#5f5549" stroke-width="1.3" />`);
        }
      }

      const stemUp = n.step < 4;
      const stemX = stemUp ? cx + 5.8 : cx - 5.8;
      const stemY2 = stemUp ? cy - 26 : cy + 26;
      parts.push(`<line x1="${stemX}" y1="${cy}" x2="${stemX}" y2="${stemY2}" stroke="${fill}" stroke-width="1.5" />`);

      if (n.acc) {
        parts.push(`<text x="${cx - 17}" y="${cy + 4}" font-size="14" font-weight="700" fill="${fill}">${n.acc}</text>`);
      }
      if (isHighlighted) {
        parts.push(`<circle cx="${cx}" cy="${cy}" r="11" fill="rgba(224,109,26,0.18)" />`);
      }
      parts.push(
        `<ellipse cx="${cx}" cy="${cy}" rx="6.4" ry="4.6" transform="rotate(-18 ${cx} ${cy})" fill="${fill}" data-seq-idx="${idx}" style="cursor:pointer;"><title>${n.label} · ${n.positionText}</title></ellipse>`
      );
      parts.push(
        `<text x="${cx}" y="20" text-anchor="middle" font-size="11.2" font-weight="800" fill="${fill}" data-seq-idx="${idx}" style="cursor:pointer;">${n.label}</text>`
      );
      parts.push(
        `<text x="${cx}" y="${height - 8}" text-anchor="middle" font-size="10" font-weight="600" fill="#5d6e64">${n.subLabel}</text>`
      );
    });

    container.innerHTML = `<svg class="staff-svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="高音谱号五线谱">${parts.join('')}</svg>`;

    if (onNoteClick) {
      container.querySelectorAll('[data-seq-idx]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const idx = Number(el.dataset.seqIdx);
          const n = normalized[idx];
          if (n) onNoteClick(n);
        });
      });
    }
  }

  return {
    midiToStaffPos,
    spelledNoteToStaffPos,
    describeStaffStep,
    normalizeToTreble,
    renderChordStaff,
    renderNotesStaff,
  };
})();
