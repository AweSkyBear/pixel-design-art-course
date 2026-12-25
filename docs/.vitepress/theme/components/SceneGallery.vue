<script setup lang="ts">
// Every scene of the course as a grid of stills; click one to play it with all controls.
import { nextTick, onMounted, ref } from 'vue'
import { renderScene, type SceneDef } from '../../scenes/_painter'
import PixelScene from './PixelScene.vue'

const loaders = import.meta.glob<{ default: SceneDef }>(['../../scenes/*.ts', '!../../scenes/_*.ts'])
const all = Object.keys(loaders).map((path) => ({ path, id: path.split('/').pop()!.replace('.ts', '') }))
const items = ref(all.map((a) => ({ ...a, title: '', info: '', src: '' })))
const open = ref('')
const player = ref<HTMLElement>()

async function pick(id: string) {
  open.value = id
  await nextTick()
  player.value?.scrollIntoView({ block: 'start', behavior: 'smooth' })
}

onMounted(async () => {
  const cv = document.createElement('canvas')
  for (const it of items.value) {
    const d = (await loaders[it.path]()).default
    const { buf } = renderScene(d, d.poster ?? 0, {})
    cv.width = d.w
    cv.height = d.h
    const img = new ImageData(d.w, d.h)
    buf.forEach((v, i) => {
      if (v >= 0) img.data.set([v >> 16, (v >> 8) & 255, v & 255, 255], i * 4)
    })
    cv.getContext('2d')!.putImageData(img, 0, 0)
    it.src = cv.toDataURL()
    it.title = d.title
    it.info = `${d.w}×${d.h} · ${Object.keys(d.palettes).length} palette${Object.keys(d.palettes).length > 1 ? 's' : ''}`
    await new Promise((r) => setTimeout(r)) // keep the page responsive between scenes
  }
})
</script>

<template>
  <div class="sg">
    <div ref="player" class="stage">
      <PixelScene v-if="open" :key="open" :scene="open" />
    </div>
    <div class="grid">
      <button v-for="it in items" :key="it.id" type="button" :class="{ on: open === it.id }" @click="pick(it.id)">
        <span class="thumb"><img v-if="it.src" :src="it.src" alt="" /></span>
        <strong>{{ it.title || it.id }}</strong>
        <small>{{ it.info }}</small>
      </button>
    </div>
  </div>
</template>

<style scoped>
.stage {
  scroll-margin-top: 90px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 14px;
  margin: 20px 0;
}
button {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0 0 8px;
  border: 2px solid var(--vp-c-divider);
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
}
button:hover,
button:focus-visible,
button.on {
  border-color: var(--vp-c-brand-1);
}
.thumb {
  display: block;
  position: relative;
  aspect-ratio: 16 / 9;
  background: #0d0b14;
}
.thumb img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
}
strong,
small {
  padding: 4px 10px 0;
  line-height: 1.35;
  font-size: 14px;
}
small {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
</style>
