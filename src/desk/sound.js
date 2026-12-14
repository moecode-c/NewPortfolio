import { useSyncExternalStore } from 'react'

// Every sound is made here with the browser's own audio, so there are no files to download.
// A link or button picks one with data-sound="name"; without it, it plays "tap".

const tone = (ctx, out, at, { f, to = f, type = 'sine', len = 0.12, vol = 0.3, attack = 0.005 }) => {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(f, at)
  osc.frequency.exponentialRampToValueAtTime(to, at + len)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(vol, at + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + len)
  osc.connect(gain).connect(out)
  osc.start(at)
  osc.stop(at + len + 0.02)
}

const noise = (ctx, out, at, { f, to = f, len = 0.2, vol = 0.3, attack = 0.01, q = 1, type = 'bandpass', shake = 0 }) => {
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i++) {
    const beat = shake ? 0.5 + 0.5 * Math.sin((2 * Math.PI * shake * i) / ctx.sampleRate) : 1
    data[i] = (Math.random() * 2 - 1) * beat
  }
  const src = ctx.createBufferSource()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  src.buffer = buffer
  filter.type = type
  filter.Q.value = q
  filter.frequency.setValueAtTime(f, at)
  filter.frequency.exponentialRampToValueAtTime(to, at + len)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(vol, at + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + len)
  src.connect(filter).connect(gain).connect(out)
  src.start(at)
}

const meow = (ctx, out, at) => {
  const osc = ctx.createOscillator()
  const mouth = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(520, at)
  osc.frequency.linearRampToValueAtTime(790, at + 0.14)
  osc.frequency.linearRampToValueAtTime(700, at + 0.3)
  osc.frequency.linearRampToValueAtTime(430, at + 0.55)
  mouth.type = 'bandpass'
  mouth.Q.value = 2.5
  mouth.frequency.setValueAtTime(800, at)
  mouth.frequency.linearRampToValueAtTime(2100, at + 0.18)
  mouth.frequency.linearRampToValueAtTime(700, at + 0.55)
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.linearRampToValueAtTime(0.42, at + 0.08)
  gain.gain.linearRampToValueAtTime(0.32, at + 0.32)
  gain.gain.linearRampToValueAtTime(0.0001, at + 0.58)
  osc.connect(mouth).connect(gain).connect(out)
  osc.start(at)
  osc.stop(at + 0.6)
}

const purr = (ctx, out, at) => noise(ctx, out, at, { f: 190, len: 1.1, vol: 0.9, attack: 0.2, type: 'lowpass', shake: 24 })
const notes = (list, step, opts) => (ctx, out, at) => list.forEach((f, i) => tone(ctx, out, at + i * step, { f, ...opts }))
const both = (...parts) => (ctx, out, at) => parts.forEach((p) => p(ctx, out, at))
const after = (wait, part) => (ctx, out, at) => part(ctx, out, at + wait)
const t = (opts) => (ctx, out, at) => tone(ctx, out, at, opts)
const n = (opts) => (ctx, out, at) => noise(ctx, out, at, opts)

const drawer = both(n({ f: 350, to: 900, len: 0.3, vol: 0.4, attack: 0.08 }), after(0.28, t({ f: 150, to: 75, len: 0.12, vol: 0.5 })))

export const sounds = {
  tap: both(t({ f: 620, to: 380, len: 0.07, vol: 0.22, type: 'triangle' })),
  back: notes([520, 390], 0.07, { len: 0.1, vol: 0.2, type: 'triangle' }),
  projects: notes([392, 523, 784], 0.08, { len: 0.2, vol: 0.2, type: 'triangle' }),
  about: both(n({ f: 2600, to: 1100, len: 0.22, vol: 0.28, attack: 0.05 }), after(0.18, t({ f: 170, to: 80, len: 0.12, vol: 0.45 }))),
  awards: both(notes([523, 659, 784], 0.1, { len: 0.16, vol: 0.2, type: 'triangle' }), after(0.3, notes([1047, 784], 0, { len: 0.55, vol: 0.18, type: 'triangle' }))),
  apps: notes([880, 1319], 0.09, { len: 0.16, vol: 0.22 }),
  teaching: both(t({ f: 200, to: 110, len: 0.08, vol: 0.5 }), after(0.16, t({ f: 220, to: 120, len: 0.08, vol: 0.5 }))),
  contact: both(t({ f: 2093, len: 0.5, vol: 0.16 }), t({ f: 3322, len: 0.3, vol: 0.08 })),
  drawer,
  lamp: both(n({ f: 3200, len: 0.03, vol: 0.5, attack: 0.002 }), after(0.05, t({ f: 900, to: 500, len: 0.04, vol: 0.25, type: 'triangle' }))),
  meow: both(meow, after(0.6, purr)),
  purr,
  balloon: both(notes([523, 659, 784, 1047, 1319], 0.08, { len: 0.22, vol: 0.2, type: 'triangle' }), after(0.5, meow)),
}

let ctx
let master
let on = localStorage.getItem('sound') !== 'off'
const listeners = new Set()

export const play = (name = 'tap') => {
  if (!on || !sounds[name]) return
  try {
    if (!ctx) {
      ctx = new AudioContext()
      master = ctx.createGain()
      master.gain.value = 0.85
      master.connect(ctx.destination)
    }
    ctx.resume()
    sounds[name](ctx, master, ctx.currentTime + 0.01)
  } catch {
    // No audio on this device: the site works the same, silently.
  }
}

export const toggleSound = () => {
  on = !on
  localStorage.setItem('sound', on ? 'on' : 'off')
  listeners.forEach((tell) => tell())
  play('tap')
}

const subscribe = (tell) => {
  listeners.add(tell)
  return () => listeners.delete(tell)
}
export const useSoundOn = () => useSyncExternalStore(subscribe, () => on)

// One listener for the whole site: any link or button makes its sound.
export const listenForClicks = () => {
  const onClick = (e) => {
    const el = e.target.closest?.('a, button')
    if (el && el.dataset.sound !== 'none') play(el.dataset.sound)
  }
  document.addEventListener('click', onClick, true)
  return () => document.removeEventListener('click', onClick, true)
}
