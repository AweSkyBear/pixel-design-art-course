<script setup lang="ts">
/**
 * <PixelArt :rows="['..kk..', '.krrk.']" :colors="{ k: '#1a1423', r: '#c83f49' }" caption="..." />
 * Static, crisp pixel-art figure rendered as SVG (works without JavaScript).
 * Optional: :scale (CSS px per pixel), grid, verdict="good" | "bad", :actual (show 1× preview).
 */
import { computed } from 'vue'
import { parseRows, sizeOf, toRuns, autoScale, type Colors } from '../pixels'

const props = withDefaults(
  defineProps<{
    rows: string[]
    colors: Colors
    caption?: string
    scale?: number
    grid?: boolean
    verdict?: '' | 'good' | 'bad'
    actual?: boolean
    bg?: string
  }>(),
  { caption: '', grid: false, verdict: '', actual: true, bg: '' },
)

const cells = computed(() => parseRows(props.rows, props.colors))
const size = computed(() => sizeOf(cells.value))
const runs = computed(() => toRuns(cells.value))
const px = computed(() => props.scale ?? autoScale(Math.max(size.value.w, size.value.h), 192))
</script>

<template>
  <figure class="pa" :class="verdict">
    <div class="stage" :class="{ checker: !bg }" :style="bg ? { background: bg } : undefined">
      <svg
        :width="size.w * px"
        :height="size.h * px"
        :viewBox="`0 0 ${size.w} ${size.h}`"
        shape-rendering="crispEdges"
        role="img"
        :aria-label="caption || 'Pixel art example'"
      >
        <rect v-for="(r, i) in runs" :key="i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
        <g v-if="grid" class="gridlines">
          <line v-for="x in size.w - 1" :key="'x' + x" :x1="x" :x2="x" y1="0" :y2="size.h" />
          <line v-for="y in size.h - 1" :key="'y' + y" x1="0" :x2="size.w" :y1="y" :y2="y" />
        </g>
      </svg>
      <svg
        v-if="actual && px > 3"
        class="actual"
        :width="size.w"
        :height="size.h"
        :viewBox="`0 0 ${size.w} ${size.h}`"
        shape-rendering="crispEdges"
        aria-hidden="true"
      >
        <rect v-for="(r, i) in runs" :key="i" :x="r.x" :y="r.y" :width="r.w" height="1" :fill="r.c" />
      </svg>
    </div>
    <figcaption v-if="caption || verdict">
      <span v-if="verdict === 'good'" class="v ok">✔ Do</span>
      <span v-else-if="verdict === 'bad'" class="v ko">✘ Avoid</span>
      <span v-html="caption" />
    </figcaption>
  </figure>
</template>

<style scoped>
.pa {
  display: inline-flex;
  flex-direction: column;
  margin: 12px 0;
  max-width: 100%;
  vertical-align: top;
}
.stage {
  position: relative;
  display: inline-flex;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  max-width: 100%;
  overflow: auto;
}
.pa.good .stage {
  border-color: var(--vp-c-success-1);
}
.pa.bad .stage {
  border-color: var(--vp-c-danger-1);
}
svg {
  display: block;
  image-rendering: pixelated;
  flex-shrink: 0;
}
.actual {
  position: absolute;
  right: 6px;
  bottom: 6px;
  outline: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}
.gridlines line {
  stroke: rgba(127, 127, 127, 0.35);
  stroke-width: 0.04;
}
figcaption {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.4;
  color: var(--vp-c-text-2);
  max-width: 280px;
}
.v {
  font-weight: 700;
  margin-right: 6px;
}
.v.ok {
  color: var(--vp-c-success-1);
}
.v.ko {
  color: var(--vp-c-danger-1);
}
</style>
