// 春草的音乐教室 · Web Audio 实时乐器与鼓组合成引擎

window.SoundEngine = (() => {
  let ctx = null;
  let masterGain = null;
  let noiseBuffer = null;
  let currentTimbre = 'guitar';

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();

      // 柔和动态压缩器，保证多音同时发声也不会破音
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.attack.value = 0.005;
      comp.release.value = 0.16;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.78;

      masterGain.connect(comp);
      comp.connect(ctx.destination);

      // 预生成白噪声 buffer 供鼓组使用
      const len = ctx.sampleRate * 0.5;
      noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function setTimbre(timbre) {
    currentTimbre = timbre === 'epiano' ? 'epiano' : 'guitar';
  }

  function getTimbre() {
    return currentTimbre;
  }

  // 温暖清音/原声吉他拨弦合成
  function triggerGuitar(midi, when, duration = 1.4, velocity = 0.72) {
    const c = ensureContext();
    const t = when ?? c.currentTime;
    const freq = window.MusicTheory.midiToFreq(midi);

    const osc1 = c.createOscillator();
    const osc2 = c.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, t);
    osc2.frequency.setValueAtTime(freq * 1.0015, t);

    const mix1 = c.createGain();
    const mix2 = c.createGain();
    mix1.gain.value = 0.72;
    mix2.gain.value = 0.28;

    // 拨弦亮度衰减滤波器
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    const peakCutoff = Math.min(4800, freq * 7.5);
    filter.frequency.setValueAtTime(peakCutoff, t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.8), t + Math.min(0.45, duration));
    filter.Q.value = 1.1;

    const env = c.createGain();
    const peak = 0.24 * velocity;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(peak, t + 0.007);
    env.gain.exponentialRampToValueAtTime(peak * 0.42, t + 0.16);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc1.connect(mix1);
    osc2.connect(mix2);
    mix1.connect(filter);
    mix2.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + duration + 0.03);
    osc2.stop(t + duration + 0.03);
  }

  // 柔和 Rhodes 电钢合成
  function triggerEPiano(midi, when, duration = 1.5, velocity = 0.72) {
    const c = ensureContext();
    const t = when ?? c.currentTime;
    const freq = window.MusicTheory.midiToFreq(midi);

    const fundamental = c.createOscillator();
    const tine = c.createOscillator();
    fundamental.type = 'sine';
    tine.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, t);
    tine.frequency.setValueAtTime(freq * 3, t);

    const tineGain = c.createGain();
    tineGain.gain.setValueAtTime(0.08 * velocity, t);
    tineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);

    const bodyEnv = c.createGain();
    const peak = 0.22 * velocity;
    bodyEnv.gain.setValueAtTime(0.0001, t);
    bodyEnv.gain.linearRampToValueAtTime(peak, t + 0.012);
    bodyEnv.gain.exponentialRampToValueAtTime(peak * 0.55, t + 0.25);
    bodyEnv.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    fundamental.connect(bodyEnv);
    tine.connect(tineGain);
    tineGain.connect(bodyEnv);
    bodyEnv.connect(masterGain);

    fundamental.start(t);
    tine.start(t);
    fundamental.stop(t + duration + 0.04);
    tine.stop(t + 0.22);
  }

  function playNote(midi, opts = {}) {
    const c = ensureContext();
    const when = opts.when ?? c.currentTime;
    const duration = opts.duration ?? 1.25;
    const velocity = opts.velocity ?? 0.75;
    const timbre = opts.timbre ?? currentTimbre;

    if (timbre === 'epiano') {
      triggerEPiano(midi, when, duration, velocity);
    } else {
      triggerGuitar(midi, when, duration, velocity);
    }
  }

  // 扫弦/柱式和弦（微错开模拟真实吉他拨弦）
  function playChord(midis, opts = {}) {
    const c = ensureContext();
    const start = opts.when ?? c.currentTime;
    const duration = opts.duration ?? 1.5;
    const velocity = opts.velocity ?? 0.68;
    const strumGap = opts.strumGap ?? (currentTimbre === 'guitar' ? 0.024 : 0.01);
    const timbre = opts.timbre ?? currentTimbre;

    midis.forEach((m, i) => {
      const vel = velocity * (0.9 + (i / Math.max(1, midis.length)) * 0.14);
      playNote(m, {
        when: start + i * strumGap,
        duration: Math.max(0.25, duration - i * strumGap * 0.5),
        velocity: vel,
        timbre,
      });
    });
  }

  // 分解琶音试听
  function playArpeggio(midis, opts = {}) {
    const c = ensureContext();
    const start = opts.when ?? c.currentTime;
    const step = opts.step ?? 0.14;
    midis.forEach((m, i) => {
      playNote(m, {
        when: start + i * step,
        duration: 1.15,
        velocity: 0.76,
        timbre: opts.timbre ?? currentTimbre,
      });
    });
  }

  // 温暖贝斯托底
  function playBass(midi, when, duration = 0.55, velocity = 0.65) {
    const c = ensureContext();
    const t = when ?? c.currentTime;
    const freq = window.MusicTheory.midiToFreq(midi);

    const osc = c.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, t);

    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.28 * velocity, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc.start(t);
    osc.stop(t + duration + 0.03);
  }

  // 鼓组合成器：Kick / Snare(Rim) / Hat / Perc
  function playDrum(voice, when, velocity = 0.8) {
    const c = ensureContext();
    const t = when ?? c.currentTime;

    if (voice === 'kick') {
      const osc = c.createOscillator();
      const env = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(142, t);
      osc.frequency.exponentialRampToValueAtTime(46, t + 0.11);

      env.gain.setValueAtTime(0.55 * velocity, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.24);

      osc.connect(env);
      env.connect(masterGain);
      osc.start(t);
      osc.stop(t + 0.26);
      return;
    }

    if (voice === 'snare') {
      // 噪音部分
      const src = c.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1850, t);
      bp.Q.value = 1.1;

      const nEnv = c.createGain();
      nEnv.gain.setValueAtTime(0.28 * velocity, t);
      nEnv.gain.exponentialRampToValueAtTime(0.001, t + 0.13);

      src.connect(bp);
      bp.connect(nEnv);
      nEnv.connect(masterGain);
      src.start(t);
      src.stop(t + 0.15);

      // 鼓腔基频
      const osc = c.createOscillator();
      const oEnv = c.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(130, t + 0.06);
      oEnv.gain.setValueAtTime(0.2 * velocity, t);
      oEnv.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      osc.connect(oEnv);
      oEnv.connect(masterGain);
      osc.start(t);
      osc.stop(t + 0.1);
      return;
    }

    if (voice === 'hat') {
      const src = c.createBufferSource();
      src.buffer = noiseBuffer;
      const hp = c.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(6800, t);

      const env = c.createGain();
      env.gain.setValueAtTime(0.14 * velocity, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.055);

      src.connect(hp);
      hp.connect(env);
      env.connect(masterGain);
      src.start(t);
      src.stop(t + 0.07);
      return;
    }

    if (voice === 'perc') {
      const osc = c.createOscillator();
      const env = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(290, t + 0.075);

      env.gain.setValueAtTime(0.22 * velocity, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.11);

      osc.connect(env);
      env.connect(masterGain);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  }

  function now() {
    return ensureContext().currentTime;
  }

  return {
    setTimbre,
    getTimbre,
    playNote,
    playChord,
    playArpeggio,
    playBass,
    playDrum,
    now,
  };
})();
