<script setup lang="ts">
/**
 * <PixelAnim title="Bounce" :fps="8" :colors="{...}" :frames="[ ['..', ...], { rows: [...], hold: 2 } ]" />
 * Loops a pixel-art animation. Each frame is either an array of rows or { rows, hold } where
 * `hold` repeats the frame for that many ticks (timing!). Learners can pause, step, change fps,
 * toggle onion skin and view the frames as a sprite strip.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { parseRows, sizeOf, toRuns, autoScale, type Colors } from '../pixels'

type FrameIn = string[] | { rows: string[]; hold?: number }

const props = withDefaults(
  defineProps<{ title?: string; colors: Colors; frames: FrameIn[]; fps?: number; scale?: number; caption?: string }>(),
  { title: 'Animation preview', fps: 8, caption: '' },
)

const parsed = computed(() =>
  props.frames.map((f) => {
    const rows = Array.isArray(f) ? f : f.rows
    const hold = Array.isArray(f) ? 1 : Math.max(1, f.hold ?? 1)
    const g = parseRows(rows, props.colors)
    return { grid: g, runs: toRuns(g), hold }
  }),
)
const size = computed(() => {
  let w = 0
  let h = 0
  for (const f of parsed.value) {
    const s = sizeOf(f.grid)
    w = Math.max(w, s.w)
    h = Math.max(h, s.h)
  }
  return { w, h }
})
const px = computed(() => props.scale ?? autoScale(Math.max(size.value.w, size.value.h), 224, 3, 20))

const idx = ref(0)
const fps = ref(props.fps)
const playing = ref(true)
const onion = ref(false)
const strip = ref(false)
let tick = 0
let timer: ReturnType<typeof setInterval> | undefined
let reduced = false

function start() {
  stop()
  timer = setInterval(() => {
    tick++
    if (tick >= parsed.value[idx.value].hold) {
      tick = 0
      idx.value = (idx.value + 1) % parsed.value.length
    }
  }, 1000 / fps.value)
}
function stop() {
  if (timer) clearInterval(timer)
  timer = undefined
}
watch([fps, playing], () => (playing.value ? start() : stop()))
onMounted(() => {
  reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  if (reduced) playing.value = false
  else start()
})
onBeforeUnmount(stop)

function step(d: number) {
  playing.value = false
  tick = 0
  idx.value = (idx.value + d + parsed.value.length) % parsed.value.length
}
const prevRuns = computed(() => parsed.value[(idx.value - 1 + parsed.value.length) % parsed.value.length].runs)
const totalTicks = computed(() => parsed.value.reduce((a, f) => a + f.hold, 0))
</script>

<template>
  <figure class="pan">
    <figcaption class="head">
      <span class="badge">▶ ANIMATION</span>
      <span class="t">{{ title }}</span>
      <span class="meta">{{ frames.length }} frames · {{ totalTicks }} ticks · {{ (totalTicks / fps).toFixed(2) }} s loop</span>
    </figcaption>
    <div class="stage">
      <svg
        class="checker main"
        :width="size.w * px"
        :height="size.h * px"
        :viewBox="`0 0 ${size.w} ${size.h}`"
        shape-rendering="crispEdges"
        role="img"
        :aria-label="title"
      >
        <g v-if="onion && frames.length > 1" opacity="0.3">
          <rect v-for="(r, i) in prevRuns" :key="'o' + i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
        </g>
        <rect v-for="(r, i) in parsed[idx].runs" :key="idx + '-' + i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
      </svg>
      <div class="side">
        <span>1×</span>
        <svg :width="size.w" :height="size.h" :viewBox="`0 0 ${size.w} ${size.h}`" shape-rendering="crispEdges">
          <rect v-for="(r, i) in parsed[idx].runs" :key="i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
        </svg>
        <span>Frame {{ idx + 1 }} / {{ frames.length }}<template v-if="parsed[idx].hold > 1"> (held ×{{ parsed[idx].hold }})</template></span>
      </div>
    </div>
    <div v-if="strip" class="strip">
      <button
        v-for="(f, i) in parsed"
        :key="i"
        :class="{ on: i === idx }"
        @click="playing = false; idx = i"
        :aria-label="`Show frame ${i + 1}`"
      >
        <svg :width="size.w * 3" :height="size.h * 3" :viewBox="`0 0 ${size.w} ${size.h}`" shape-rendering="crispEdges">
          <rect v-for="(r, j) in f.runs" :key="j" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
        </svg>
        <span>{{ i + 1 }}<template v-if="f.hold > 1">×{{ f.hold }}</template></span>
      </button>
    </div>
    <p v-if="caption" class="cap" v-html="caption" />
    <div class="controls">
      <button @click="step(-1)" aria-label="Previous frame">⏮</button>
      <button class="primary" @click="playing = !playing">{{ playing ? '⏸ Pause' : '▶ Play' }}</button>
      <button @click="step(1)" aria-label="Next frame">⏭</button>
      <label>FPS <input type="range" min="1" max="24" v-model.number="fps" /> {{ fps }}</label>
      <label><input type="checkbox" v-model="onion" /> Onion skin</label>
      <label><input type="checkbox" v-model="strip" /> Frame strip</label>
    </div>
  </figure>
</template>

<style scoped>
.pan {
  margin: 24px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
.head {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.badge {
  font-family: var(--pc-font-pixel);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: #fff;
  background: var(--pc-accent);
  padding: 2px 8px;
  border-radius: 4px;
}
.t {
  font-weight: 600;
  flex: 1 1 160px;
}
.meta {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.stage {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 14px;
  background: var(--vp-c-bg);
  overflow-x: auto;
}
.main {
  display: block;
  flex-shrink: 0;
  outline: 1px solid var(--vp-c-divider);
  border-radius: 4px;
}
.side {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.side svg {
  outline: 1px solid var(--vp-c-divider);
}
.strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}
.strip button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 11px;
  color: var(--vp-c-text-2);
}
.strip button.on {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}
.cap {
  margin: 0 !important;
  padding: 10px 14px;
  font-size: 14px;
  border-top: 1px solid var(--vp-c-divider);
}
.controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-size: 13px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}
.controls button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  padding: 4px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.controls button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
  min-width: 90px;
}
.controls label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.controls input[type='range'] {
  width: 90px;
}
</style>
