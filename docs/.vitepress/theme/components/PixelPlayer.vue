<script setup lang="ts">
/**
 * <PixelPlayer> — the course's built-in "video".
 * A narrated, step-by-step pixel painting: every step shows a frame, highlights the pixels that
 * changed since the previous step, and shows (and optionally speaks) a caption.
 *
 *   <PixelPlayer title="..." :colors="{ k: '#1a1423' }" :steps="[
 *     { label: 'Block in', rows: ['..kk..', ...], say: 'First we block in the silhouette.' },
 *     { label: 'Look', say: 'A step without rows keeps the previous frame.' },
 *   ]" />
 * See docs/SPEC.md for the data format.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { parseRows, sizeOf, toRuns, diff, autoScale, type Colors, type Grid } from '../pixels'

interface Step {
  rows?: string[]
  say: string
  label?: string
  mark?: [number, number][] // extra pixels to highlight
}

const props = withDefaults(defineProps<{ title?: string; colors: Colors; steps: Step[]; scale?: number }>(), {
  title: 'Pixel walkthrough',
})

// Resolve every step to a full frame (steps without rows inherit the previous frame).
const frames = computed<Grid[]>(() => {
  const out: Grid[] = []
  let prev: Grid = []
  for (const s of props.steps) {
    const g = s.rows ? parseRows(s.rows, props.colors) : prev
    out.push(g)
    prev = g
  }
  return out
})
const size = computed(() => {
  let w = 0
  let h = 0
  for (const f of frames.value) {
    const s = sizeOf(f)
    w = Math.max(w, s.w)
    h = Math.max(h, s.h)
  }
  return { w, h }
})
const px = computed(() => props.scale ?? autoScale(Math.max(size.value.w, size.value.h), 320, 4, 28))

const current = ref(-1)
const playing = ref(false)
const narrate = ref(false)
const speed = ref(1)
const showGrid = ref(true)
const showChanges = ref(true)
const showTranscript = ref(false)
const canSpeak = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
let runToken = 0

const frame = computed<Grid>(() => (current.value < 0 ? [] : frames.value[current.value]))
const runs = computed(() => toRuns(frame.value))
const changed = computed(() => {
  const i = current.value
  if (i < 0) return []
  const d = props.steps[i].rows ? diff(i > 0 ? frames.value[i - 1] : undefined, frame.value) : []
  return [...d, ...(props.steps[i].mark ?? [])]
})

function stepDuration(i: number) {
  const text = props.steps[i]?.say ?? ''
  return Math.max(2600, text.length * 58) / speed.value
}
function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices().filter((v) => v.lang?.toLowerCase().startsWith('en'))
  return (
    voices.find((v) => /natural|neural|google us|samantha|aria|jenny/i.test(v.name)) ??
    voices.find((v) => v.default) ??
    voices[0]
  )
}
function speak(text: string, onEnd: () => void) {
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  const v = pickVoice()
  if (v) u.voice = v
  u.rate = Math.min(2, Math.max(0.6, speed.value))
  u.onend = onEnd
  u.onerror = onEnd
  synth.speak(u)
}
function stopAudio() {
  if (canSpeak.value) window.speechSynthesis.cancel()
}
function clear() {
  if (timer) clearTimeout(timer)
  timer = undefined
  runToken++
  stopAudio()
}
function show(i: number) {
  clear()
  current.value = Math.max(0, Math.min(props.steps.length - 1, i))
  if (playing.value) schedule()
}
function schedule() {
  const token = ++runToken
  const advance = () => {
    if (token !== runToken || !playing.value) return
    if (current.value >= props.steps.length - 1) {
      playing.value = false
      return
    }
    current.value++
    schedule()
  }
  if (narrate.value && canSpeak.value) {
    speak(props.steps[current.value].say, () => {
      timer = setTimeout(advance, 450)
    })
  } else {
    timer = setTimeout(advance, stepDuration(current.value))
  }
}
function play() {
  if (current.value >= props.steps.length - 1 || current.value < 0) current.value = 0
  playing.value = true
  clear()
  schedule()
}
function pause() {
  playing.value = false
  clear()
}
const toggle = () => (playing.value ? pause() : play())
const next = () => show(current.value + 1)
const prev = () => show(current.value - 1)
function restart() {
  playing.value = true
  show(0)
}
watch(narrate, () => {
  if (playing.value) {
    clear()
    schedule()
  } else stopAudio()
})
function onKey(e: KeyboardEvent) {
  if (e.key === ' ' || e.key === 'k') {
    e.preventDefault()
    toggle()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  }
}
onMounted(() => {
  canSpeak.value = typeof window !== 'undefined' && 'speechSynthesis' in window
  if (canSpeak.value) window.speechSynthesis.getVoices()
})
onBeforeUnmount(clear)

const caption = computed(() =>
  current.value < 0 ? 'Press ▶ to start the walkthrough, or step through it with ⏭.' : props.steps[current.value].say,
)
const progress = computed(() => ((current.value + 1) / props.steps.length) * 100)
function seek(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const ratio = (e.clientX - el.getBoundingClientRect().left) / el.clientWidth
  show(Math.floor(ratio * props.steps.length))
}
</script>

<template>
  <figure class="pp" tabindex="0" @keydown="onKey" :aria-label="`Pixel walkthrough: ${title}`">
    <figcaption class="pp-head">
      <span class="pp-badge">▶ WALKTHROUGH</span>
      <span class="pp-title">{{ title }}</span>
      <span class="pp-count" v-if="current >= 0">{{ current + 1 }} / {{ steps.length }}</span>
    </figcaption>

    <div class="pp-stage">
      <div class="pp-step" v-if="current >= 0 && steps[current].label">
        Step {{ current + 1 }} · {{ steps[current].label }}
      </div>
      <div class="pp-canvas-wrap">
        <svg
          class="pp-canvas checker"
          :width="size.w * px"
          :height="size.h * px"
          :viewBox="`0 0 ${size.w} ${size.h}`"
          shape-rendering="crispEdges"
          role="img"
          :aria-label="title"
          @click="next"
        >
          <rect v-for="(r, i) in runs" :key="current + '-' + i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
          <g v-if="showGrid" class="gridlines">
            <line v-for="x in size.w - 1" :key="'x' + x" :x1="x" :x2="x" y1="0" :y2="size.h" />
            <line v-for="y in size.h - 1" :key="'y' + y" x1="0" :x2="size.w" :y1="y" :y2="y" />
          </g>
          <g v-if="showChanges" :key="'c' + current" class="changed">
            <rect v-for="([x, y], i) in changed" :key="i" :x="x + 0.06" :y="y + 0.06" width="0.88" height="0.88" />
          </g>
        </svg>
        <div class="pp-previews" aria-hidden="true">
          <span>1×</span>
          <svg :width="size.w" :height="size.h" :viewBox="`0 0 ${size.w} ${size.h}`" shape-rendering="crispEdges">
            <rect v-for="(r, i) in runs" :key="i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
          </svg>
          <span>2×</span>
          <svg :width="size.w * 2" :height="size.h * 2" :viewBox="`0 0 ${size.w} ${size.h}`" shape-rendering="crispEdges">
            <rect v-for="(r, i) in runs" :key="i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
          </svg>
        </div>
      </div>
    </div>

    <div class="pp-caption" aria-live="polite">{{ caption }}</div>

    <div class="pp-bar" @click="seek" title="Jump to step">
      <div class="pp-bar-fill" :style="{ width: `${Math.max(0, progress)}%` }" />
    </div>

    <div class="pp-controls">
      <button @click="prev" :disabled="current <= 0" aria-label="Previous step">⏮</button>
      <button class="primary" @click="toggle" :aria-label="playing ? 'Pause' : 'Play'">
        {{ playing ? '⏸ Pause' : current >= steps.length - 1 ? '↺ Replay' : '▶ Play' }}
      </button>
      <button @click="next" :disabled="current >= steps.length - 1" aria-label="Next step">⏭</button>
      <button @click="restart" aria-label="Restart">↺</button>
      <label class="pp-opt" v-if="canSpeak" title="Read captions aloud using your browser's voice">
        <input type="checkbox" v-model="narrate" /> 🔊 Narrate
      </label>
      <label class="pp-opt">
        Speed
        <select v-model.number="speed">
          <option :value="0.75">0.75×</option>
          <option :value="1">1×</option>
          <option :value="1.25">1.25×</option>
          <option :value="1.5">1.5×</option>
        </select>
      </label>
      <label class="pp-opt"><input type="checkbox" v-model="showGrid" /> Grid</label>
      <label class="pp-opt"><input type="checkbox" v-model="showChanges" /> Show changes</label>
      <button class="link" @click="showTranscript = !showTranscript">
        {{ showTranscript ? 'Hide' : 'Show' }} transcript
      </button>
    </div>

    <ol v-if="showTranscript" class="pp-transcript">
      <li v-for="(s, i) in steps" :key="i" :class="{ active: i === current }" @click="show(i)">
        <strong v-if="s.label">{{ s.label }}: </strong>{{ s.say }}
      </li>
    </ol>
  </figure>
</template>

<style scoped>
.pp {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  outline: none;
}
.pp:focus-visible {
  box-shadow: 0 0 0 2px var(--vp-c-brand-1);
}
.pp-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.pp-badge {
  font-family: var(--pc-font-pixel);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--vp-c-white);
  background: var(--vp-c-brand-1);
  padding: 2px 8px;
  border-radius: 4px;
}
.pp-title {
  font-weight: 600;
  flex: 1 1 220px;
  min-width: 0;
}
@media (max-width: 520px) {
  .pp-head .pp-title {
    order: 3;
    flex-basis: 100%;
  }
}
.pp-count {
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}
.pp-stage {
  padding: 14px;
  background: var(--vp-c-bg);
  overflow-x: auto;
}
.pp-step {
  font-family: var(--pc-font-pixel);
  font-size: 15px;
  color: var(--vp-c-brand-1);
  margin-bottom: 10px;
}
.pp-canvas-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-start;
}
.pp-canvas {
  display: block;
  flex-shrink: 0;
  border-radius: 4px;
  outline: 1px solid var(--vp-c-divider);
  cursor: pointer;
}
.pp-previews {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.pp-previews svg {
  outline: 1px solid var(--vp-c-divider);
  margin-bottom: 8px;
}
.gridlines line {
  stroke: rgba(127, 127, 127, 0.3);
  stroke-width: 0.035;
}
.changed rect {
  fill: none;
  stroke: var(--pc-highlight);
  stroke-width: 0.12;
  animation: pp-pulse 1.4s ease-out 2;
}
@keyframes pp-pulse {
  0% { stroke-opacity: 1; }
  50% { stroke-opacity: 0.25; }
  100% { stroke-opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .changed rect { animation: none; }
}
.pp-caption {
  min-height: 64px;
  padding: 12px 16px;
  font-size: 15px;
  line-height: 1.55;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}
.pp-bar {
  height: 6px;
  background: var(--vp-c-default-soft);
  cursor: pointer;
}
.pp-bar-fill {
  height: 100%;
  background: var(--vp-c-brand-1);
  transition: width 0.3s;
}
.pp-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 13px;
}
.pp-controls button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
}
.pp-controls button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.pp-controls button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pp-controls button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
  min-width: 96px;
}
.pp-controls button.link {
  border: none;
  background: none;
  color: var(--vp-c-brand-1);
  margin-left: auto;
}
.pp-opt {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--vp-c-text-2);
}
.pp-opt select {
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 2px 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.pp-transcript {
  margin: 0 !important;
  padding: 12px 16px 14px 40px !important;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.pp-transcript li {
  cursor: pointer;
  color: var(--vp-c-text-2);
}
.pp-transcript li.active {
  color: var(--vp-c-text-1);
}
</style>
