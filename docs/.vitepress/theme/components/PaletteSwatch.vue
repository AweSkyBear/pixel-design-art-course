<script setup lang="ts">
/**
 * <PaletteSwatch name="craft16" />  or  <PaletteSwatch title="My ramp" :colors="['#1a1423', '#3d2b4a']" />
 * Shows a palette with hex codes (click a swatch to copy) and downloads as .hex / .gpl
 * (both import into Aseprite, LibreSprite, Pixelorama and most editors).
 */
import { computed, ref } from 'vue'
import { palettes } from '../palettes'

const props = withDefaults(defineProps<{ name?: string; colors?: string[]; title?: string; ramp?: boolean }>(), {
  ramp: false,
})
const list = computed(() => props.colors ?? palettes[props.name ?? 'craft16']?.colors ?? [])
const label = computed(() => props.title ?? palettes[props.name ?? '']?.title ?? 'Palette')
const note = computed(() => (props.name ? palettes[props.name]?.note : ''))
const copied = ref('')

async function copy(c: string) {
  try {
    await navigator.clipboard.writeText(c)
    copied.value = c
    setTimeout(() => (copied.value = ''), 1500)
  } catch {
    /* ignore */
  }
}
function download(kind: 'hex' | 'gpl') {
  const slug = label.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const body =
    kind === 'hex'
      ? list.value.map((c) => c.replace('#', '')).join('\n') + '\n'
      : 'GIMP Palette\nName: ' +
        label.value +
        '\nColumns: 8\n#\n' +
        list.value
          .map((c) => {
            const n = parseInt(c.slice(1), 16)
            const r = (n >> 16) & 255
            const g = (n >> 8) & 255
            const b = n & 255
            return `${String(r).padStart(3)} ${String(g).padStart(3)} ${String(b).padStart(3)}\t${c}`
          })
          .join('\n') +
        '\n'
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/plain' }))
  a.download = `${slug}.${kind}`
  a.click()
  URL.revokeObjectURL(a.href)
}
function lum(c: string) {
  const n = parseInt(c.slice(1), 16)
  return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
}
</script>

<template>
  <figure class="ps">
    <figcaption>
      <span class="badge">🎨 PALETTE</span>
      <strong>{{ label }}</strong>
      <span class="n">{{ list.length }} colors</span>
      <span class="dl">
        <button @click="download('hex')">.hex</button>
        <button @click="download('gpl')">.gpl</button>
      </span>
    </figcaption>
    <div class="row" :class="{ ramp }">
      <button
        v-for="c in list"
        :key="c"
        class="sw"
        :style="{ background: c, color: lum(c) > 0.55 ? '#111' : '#fff' }"
        :title="`Copy ${c}`"
        @click="copy(c)"
      >
        <span>{{ copied === c ? 'copied' : c }}</span>
      </button>
    </div>
    <p v-if="note" class="note">{{ note }}</p>
  </figure>
</template>

<style scoped>
.ps {
  margin: 20px 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
}
figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  font-size: 14px;
}
.badge {
  font-family: var(--pc-font-pixel);
  font-size: 12px;
  letter-spacing: 0.06em;
  background: var(--pc-accent);
  color: #fff;
  padding: 2px 8px;
  border-radius: 4px;
}
.n {
  color: var(--vp-c-text-2);
  font-size: 12px;
}
.dl {
  margin-left: auto;
  display: flex;
  gap: 6px;
}
.dl button {
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 12px;
  background: var(--vp-c-bg);
}
.row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(72px, 1fr));
}
.row.ramp {
  grid-template-columns: repeat(auto-fit, minmax(48px, 1fr));
}
.sw {
  height: 56px;
  border: 0;
  display: flex;
  align-items: flex-end;
  padding: 4px 6px;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  cursor: copy;
}
.note {
  margin: 0 !important;
  padding: 8px 14px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
