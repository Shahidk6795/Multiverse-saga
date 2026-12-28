import { useSyncExternalStore } from 'react';

let enabled = false;
let chosen = false;
let context = null;
const listeners = new Set();

const publish = (value) => {
  enabled = value;
  listeners.forEach((listener) => listener());
};

const getContext = () => {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  context ||= new Context();
  if (context.state === 'suspended') context.resume().catch(() => {});
  return context;
};

const envelope = (audio, start, duration, level) => {
  const gain = audio.createGain();
  gain.gain.setValueAtTime(level, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  gain.connect(audio.destination);
  return gain;
};

const noise = (audio, delay, duration, frequency, level) => {
  const start = audio.currentTime + delay;
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 1.4;
  source.connect(filter);
  filter.connect(envelope(audio, start, duration, level));
  source.start(start);
};

const tone = (audio, type, from, to, duration, level) => {
  const start = audio.currentTime;
  const oscillator = audio.createOscillator();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
  oscillator.connect(envelope(audio, start, duration, level));
  oscillator.start(start);
  oscillator.stop(start + duration);
};

const play = (recipe) => () => {
  if (!enabled) return;
  const audio = getContext();
  if (audio) recipe(audio);
};

export const sfx = {
  click: play((audio) => {
    noise(audio, 0, 0.018, 3200, 0.35);
    tone(audio, 'square', 1400, 500, 0.025, 0.06);
  }),
  shutter: play((audio) => {
    noise(audio, 0, 0.035, 4200, 0.45);
    noise(audio, 0.075, 0.06, 1900, 0.35);
  }),
  thump: play((audio) => {
    tone(audio, 'sine', 95, 32, 0.45, 0.6);
    noise(audio, 0, 0.05, 220, 0.3);
  }),
};

export const toggleSfx = () => {
  chosen = true;
  publish(!enabled);
  sfx.click();
};

// Sound stays muted until the first gesture, as browser autoplay rules require.
const arm = (event) => {
  if (chosen || event.target.closest?.('[data-sfx-toggle]')) return;
  chosen = true;
  publish(true);
};

if (typeof window !== 'undefined') {
  window.addEventListener('pointerup', arm, true);
  window.addEventListener('keydown', arm, true);
}

export const useSfxEnabled = () => useSyncExternalStore(
  (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  () => enabled,
);
