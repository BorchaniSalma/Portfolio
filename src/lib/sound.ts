/**
 * Tiny synthesised sound effects (Web Audio, no audio files).
 * Off by default: nothing plays until the visitor turns sound on with the
 * toggle in the header. The choice is remembered in localStorage.
 */
export type Sfx =
  | 'blip' | 'land' | 'close' | 'pop' | 'tick' | 'go' | 'liftoff'
  | 'chime' | 'fanfare' | 'sparkle' | 'sing' | 'toggle' | 'tennis';

const KEY = 'salma-sound';
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

export const soundOn = (): boolean => {
  try { return localStorage.getItem(KEY) === 'on'; } catch { return false; }
};

export function setSound(on: boolean) {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {}
  dispatchEvent(new CustomEvent('sound:change', { detail: on }));
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** One oscillator note with a soft attack and decay. */
function tone(freq: number, at: number, dur: number, { type = 'sine' as OscillatorType, vol = 0.5, to = 0, vibrato = 0 } = {}) {
  const a = ctx!, t = a.currentTime + at;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  if (vibrato) {
    const lfo = a.createOscillator(), lg = a.createGain();
    lfo.frequency.value = 6.5; lg.gain.value = vibrato;
    lfo.connect(lg).connect(o.frequency); lfo.start(t); lfo.stop(t + dur + 0.05);
  }
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.02, dur / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master!);
  o.start(t); o.stop(t + dur + 0.05);
}

/** Filtered noise sweep: whooshes and rumbles. */
function noise(at: number, dur: number, { from = 400, to = 2400, vol = 0.35, q = 0.8 } = {}) {
  const a = ctx!, t = a.currentTime + at;
  const buf = a.createBuffer(1, Math.ceil(a.sampleRate * dur), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf;
  f.type = 'bandpass'; f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(master!);
  src.start(t); src.stop(t + dur);
}

const C5 = 523.25, E5 = 659.25, G5 = 783.99, C6 = 1046.5;

export function sfx(name: Sfx, { force = false } = {}) {
  if (!force && !soundOn()) return;
  if (!audio()) return;
  switch (name) {
    case 'blip': tone(880, 0, 0.08, { vol: 0.12, to: 1100 }); break;
    case 'pop': tone(700, 0, 0.12, { type: 'triangle', vol: 0.35, to: 260 }); break;
    case 'land': noise(0, 0.7, { from: 2600, to: 300, vol: 0.25 }); tone(220, 0.15, 0.5, { vol: 0.18, to: 330 }); break;
    case 'close': noise(0, 0.4, { from: 300, to: 2200, vol: 0.18 }); break;
    case 'tick': tone(660, 0, 0.14, { type: 'square', vol: 0.12 }); break;
    case 'liftoff': noise(0, 1.2, { from: 120, to: 500, vol: 0.3, q: 0.5 }); break;
    case 'go':
      tone(330, 0, 1.0, { type: 'sawtooth', vol: 0.12, to: 1320 });
      noise(0, 1.1, { from: 200, to: 5000, vol: 0.35 });
      break;
    case 'chime': [C5, E5, G5, C6].forEach((f, i) => tone(f, i * 0.09, 0.45, { type: 'triangle', vol: 0.3 })); break;
    case 'fanfare':
      [C5, E5, G5, C6, G5, C6].forEach((f, i) => tone(f, i * 0.13, i === 5 ? 0.9 : 0.25, { type: 'triangle', vol: 0.32 }));
      break;
    case 'sparkle':
      for (let i = 0; i < 7; i++) tone(1800 + Math.random() * 1800, i * 0.05, 0.25, { vol: 0.1 });
      break;
    case 'sing': {
      // A cheerful little tune, sung slightly off-key on purpose.
      const notes = [392, 440, 494, 392, 523, 470, 440, 349, 392];
      notes.forEach((f, i) => tone(f * (1 + (Math.random() - 0.5) * 0.06), i * 0.26, 0.3, { type: 'triangle', vol: 0.28, vibrato: 9 }));
      break;
    }
    case 'tennis': tone(180, 0, 0.09, { type: 'square', vol: 0.3, to: 90 }); noise(0.02, 0.5, { from: 3000, to: 600, vol: 0.12 }); break;
    case 'toggle': tone(C6, 0, 0.12, { vol: 0.2 }); tone(G5 * 2, 0.08, 0.18, { vol: 0.18 }); break;
  }
}
