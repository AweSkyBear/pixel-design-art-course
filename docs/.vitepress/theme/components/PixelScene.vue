<script setup lang="ts">
/**
 * <PixelScene scene="lakeside" />
 * <PixelScene scene="lakeside" title="Building the lake" :steps="[
 *   { show: ['Sky'], label: 'Sky first', say: 'Plain narration text.' },
 *   { show: ['Sky', 'Hills'], grey: true, say: '...' },
 *   { say: 'A step without show turns every layer on.' },
 * ]" />
 * Plays an animated scene from docs/.vitepress/scenes/<scene>.ts. Learners can pause, scrub, switch
 * layers off, change palette and check values in grey. With :steps it is a narrated walkthrough.
 */
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { renderScene, type SceneDef } from '../../scenes/_painter.ts'

interface Step {
  show?: string[]
  label?: string
  say: string
  grey?: boolean
  variant?: string
  tick?: number // freeze the scene on this tick
}
const props = withDefaults(
  defineProps<{
    scene: string
    title?: string
    caption?: string
    variant?: string
    steps?: Step[]
    bare?: boolean // just the picture, no controls (landing page, gallery)
  }>(),
  { title: '', caption: '', variant: '', bare: false },
)

const files = import.meta.glob(['../../scenes/*.ts', '!../../scenes/_*.ts'])
const def = shallowRef<SceneDef>()
const error = ref('')
const wrap = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const tick = ref(0)
const playing = ref(true)
const visible = ref(false)
const hidden = ref<string[]>([])
const pal = ref(props.variant)
const grey = ref(false)
const speed = ref(1)
const cam = ref(0)
const px = ref(1)
const showLayers = ref(false)
const step = ref(0)
const narrate = ref(false)
const canSpeak = ref(false)

const cur = computed(() => props.steps?.[step.value])
const names = computed(() => def.value?.layers.map((l) => l.name) ?? [])
const shown = computed(() => (cur.value ? (cur.value.show ?? names.value) : names.value.filter((n) => !hidden.value.includes(n))))
const isGrey = computed(() => cur.value?.grey ?? grey.value)
const variants = computed(() => Object.keys(def.value?.palettes ?? {}))
const active = computed(() => cur.value?.variant ?? pal.value)

function draw() {
  const d = def.value
  const cv = canvas.value
  if (!d || !cv) return
  const p = renderScene(d, cur.value?.tick ?? tick.value, { variant: active.value, cam: cam.value, show: shown.value })
  const ctx = cv.getContext('2d')!
  const img = ctx.createImageData(d.w, d.h)
  for (let i = 0; i < p.buf.length; i++) {
    const v = p.buf[i]
    if (v < 0) continue
    let r = v >> 16
    let g = (v >> 8) & 255
    let b = v & 255
    if (isGrey.value) r = g = b = Math.round(0.2126 * r + 0.7152 * g + 0.0722 * b)
    img.data.set([r, g, b, 255], i * 4)
  }
  ctx.putImageData(img, 0, 0)
}

let raf = 0
let last = 0
let acc = 0
function frame(now: number) {
  raf = requestAnimationFrame(frame)
  const d = def.value
  const dt = Math.min(250, now - last)
  last = now
  if (!d || !playing.value || !visible.value) return
  acc += dt
  const ms = 1000 / (d.fps * speed.value)
  if (acc < ms) return
  const n = Math.floor(acc / ms)
  acc -= n * ms
  tick.value = (tick.value + n) % d.loop
}
watch([tick, shown, active, isGrey, cam, step], draw, { flush: 'post' })

function fit() {
  // Every art pixel covers a whole number of screen pixels, so all pixels stay the same size.
  if (!def.value || !wrap.value) return
  const dpr = window.devicePixelRatio || 1
  px.value = Math.max(1, Math.floor((wrap.value.clientWidth * dpr) / def.value.w)) / dpr
}
function jump(d: number) {
  playing.value = false
  tick.value = (tick.value + d + def.value!.loop) % def.value!.loop
}
function scrub(e: Event) {
  playing.value = false
  tick.value = +(e.target as HTMLInputElement).value
}
function toggleLayer(n: string) {
  hidden.value = hidden.value.includes(n) ? hidden.value.filter((x) => x !== n) : [...hidden.value, n]
}
function solo(n: string) {
  const others = names.value.filter((x) => x !== n)
  hidden.value = hidden.value.length === others.length && !hidden.value.includes(n) ? [] : others
}
function speak() {
  if (!canSpeak.value) return
  window.speechSynthesis.cancel()
  if (narrate.value && cur.value) window.speechSynthesis.speak(new SpeechSynthesisUtterance(cur.value.say))
}
watch([step, narrate], speak)
function savePng() {
  const a = document.createElement('a')
  a.href = canvas.value!.toDataURL('image/png')
  a.download = `${props.scene}-1x.png`
  a.click()
}

let ro: ResizeObserver | undefined
let io: IntersectionObserver | undefined
onMounted(async () => {
  canSpeak.value = 'speechSynthesis' in window
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) playing.value = false
  const load = files[`../../scenes/${props.scene}.ts`]
  if (!load) {
    error.value = `Scene "${props.scene}" not found.`
    return
  }
  io = new IntersectionObserver((e) => (visible.value = e[e.length - 1].isIntersecting))
  ro = new ResizeObserver(fit)
  def.value = ((await load()) as { default: SceneDef }).default
  if (!wrap.value) return // left the page while loading
  if (!pal.value) pal.value = variants.value[0]
  ro.observe(wrap.value)
  io.observe(wrap.value)
  requestAnimationFrame(() => {
    fit()
    draw()
  })
  raf = requestAnimationFrame(frame)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  ro?.disconnect()
  io?.disconnect()
  if (canSpeak.value && narrate.value) window.speechSynthesis.cancel()
})
</script>

<template>
  <figure class="sc" :class="{ bare }">
    <figcaption v-if="!bare" class="head">
      <span class="badge">{{ steps ? '▶ SCENE WALKTHROUGH' : '🌄 LIVE SCENE' }}</span>
      <span class="t">{{ title || def?.title || scene }}</span>
      <span v-if="def" class="meta">{{ def.w }}×{{ def.h }} · {{ (def.loop / def.fps).toFixed(1) }} s loop</span>
    </figcaption>
    <div class="stage" ref="wrap">
      <p v-if="error">{{ error }}</p>
      <canvas
        v-else
        ref="canvas"
        :width="def?.w ?? 160"
        :height="def?.h ?? 90"
        :style="def ? { width: def.w * px + 'px', height: def.h * px + 'px' } : { width: '100%' }"
        role="img"
        :aria-label="title || def?.title || 'Animated pixel-art scene'"
      />
    </div>
    <template v-if="!bare">
      <div v-if="steps && cur" class="say" aria-live="polite">
        <strong v-if="cur.label">{{ step + 1 }} · {{ cur.label }}</strong>
        {{ cur.say }}
      </div>
      <div v-if="steps" class="controls">
        <button :disabled="step === 0" aria-label="Previous step" @click="step--">⏮ Back</button>
        <button class="primary" :disabled="step >= steps.length - 1" @click="step++">Next step ⏭</button>
        <span class="n">{{ step + 1 }} / {{ steps.length }}</span>
        <label v-if="canSpeak"><input type="checkbox" v-model="narrate" /> 🔊 Narrate</label>
        <button class="end" @click="playing = !playing">{{ playing ? '⏸ Freeze motion' : '▶ Play motion' }}</button>
      </div>
      <template v-else>
        <div class="controls">
          <button aria-label="Previous tick" @click="jump(-1)">⏮</button>
          <button class="primary" @click="playing = !playing">{{ playing ? '⏸ Pause' : '▶ Play' }}</button>
          <button aria-label="Next tick" @click="jump(1)">⏭</button>
          <input
            v-if="def"
            class="scrub"
            type="range"
            min="0"
            :max="def.loop - 1"
            :value="tick"
            aria-label="Position in the loop"
            @input="scrub"
          />
          <span v-if="def" class="tick">tick {{ Math.floor(tick) }} / {{ def.loop }}</span>
          <label>
            Speed
            <select v-model.number="speed">
              <option :value="0.25">¼×</option>
              <option :value="0.5">½×</option>
              <option :value="1">1×</option>
              <option :value="2">2×</option>
            </select>
          </label>
        </div>
        <div class="controls second">
          <label v-if="variants.length > 1">
            Palette
            <select v-model="pal">
              <option v-for="v in variants" :key="v">{{ v }}</option>
            </select>
          </label>
          <label v-if="def?.camera">Camera <input type="range" min="0" :max="def.camera" v-model.number="cam" /></label>
          <label><input type="checkbox" v-model="grey" /> Value check</label>
          <button :aria-expanded="showLayers" @click="showLayers = !showLayers">
            Layers ({{ shown.length }}/{{ names.length }})
          </button>
          <button @click="savePng">PNG 1×</button>
        </div>
        <ul v-if="showLayers && def" class="layers">
          <li v-for="l in [...def.layers].reverse()" :key="l.name">
            <label><input type="checkbox" :checked="!hidden.includes(l.name)" @change="toggleLayer(l.name)" /> {{ l.name }}</label>
            <button @click="solo(l.name)">Solo</button>
            <span v-if="l.note">{{ l.note }}</span>
          </li>
        </ul>
      </template>
    </template>
    <p v-if="caption" class="cap" v-html="caption" />
  </figure>
</template>

<style scoped>
.sc {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
.sc.bare {
  margin: 0;
}
.head {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px 14px;
  font-size: 14px;
}
.badge {
  font-family: var(--pc-font-pixel);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: #fff;
  background: #6b4e9b;
  padding: 2px 8px;
  border-radius: 4px;
}
.t {
  font-weight: 600;
  flex: 1 1 160px;
}
.meta,
.n {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.stage {
  background: #0d0b14;
  overflow: hidden;
}
canvas {
  display: block;
  margin: 0 auto;
  image-rendering: pixelated;
}
.say {
  min-height: 78px;
  padding: 12px 16px;
  font-size: 15px;
  line-height: 1.55;
}
.say strong {
  display: block;
  font-family: var(--pc-font-pixel);
  color: var(--vp-c-brand-1);
}
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.controls.second {
  padding-top: 0;
}
.controls label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
button,
select {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
}
button:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
  min-width: 92px;
}
.end {
  margin-left: auto;
}
.tick {
  min-width: 92px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--vp-c-text-2);
}
.scrub {
  flex: 1 1 120px;
  min-width: 80px;
}
.layers {
  list-style: none !important;
  margin: 0 !important;
  padding: 8px 14px 12px !important;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 13px;
}
.layers li {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 4px 0 !important;
}
.layers li button {
  padding: 0 8px;
  font-size: 12px;
}
.layers li span {
  color: var(--vp-c-text-2);
}
.cap {
  margin: 0 !important;
  padding: 0 16px 12px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.bare .cap {
  padding-top: 10px;
}
</style>
