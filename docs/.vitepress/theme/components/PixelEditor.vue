<script setup lang="ts">
/**
 * <PixelEditor :width="16" :height="16" palette="craft16" id="m01-lab-icon" />
 * <PixelEditor :width="32" :height="32" palette="ramp8" animate :fps="8" id="m08-bounce" />
 *
 * The course's practice canvas. Pencil (pixel-perfect option), eraser, fill, line, eyedropper,
 * mirror, grid, undo/redo, 1×/2× previews, optional animation frames with onion skin and playback,
 * PNG / sprite-sheet export and "copy as course text". Work is autosaved in localStorage.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { palettes, resolvePalette } from '../palettes'

type Px = string | null
type Tool = 'pencil' | 'eraser' | 'fill' | 'line' | 'picker'

const props = withDefaults(
  defineProps<{
    width?: number
    height?: number
    palette?: string | string[]
    id?: string
    animate?: boolean
    fps?: number
    title?: string
  }>(),
  { width: 16, height: 16, palette: 'craft16', animate: false, fps: 8, title: 'Practice canvas' },
)

const route = useRoute()
const W = props.width
const H = props.height
const storageKey = computed(() => `pixelcraft-editor:${props.id ?? route.path}:${W}x${H}`)

const blank = (): Px[] => new Array(W * H).fill(null)
const frames = ref<Px[][]>([blank()])
const cur = ref(0)
const tool = ref<Tool>('pencil')
const basePalette = computed(() => resolvePalette(props.palette))
const extra = ref<string[]>([])
const allColors = computed(() => [...basePalette.value, ...extra.value])
const color = ref(basePalette.value[0])
const opts = reactive({ grid: true, mirror: false, pixelPerfect: true, onion: true })
const playing = ref(false)
const fps = ref(props.fps)
const playIdx = ref(0)
const thumbs = ref<string[]>([])
const status = ref('')
const paletteName = computed(() =>
  typeof props.palette === 'string' ? (palettes[props.palette]?.title ?? props.palette) : 'Custom',
)

// ---------- history ----------
const undoStack: string[] = []
const redoStack: string[] = []
const snapshot = () => JSON.stringify({ f: frames.value, c: cur.value })
function pushHistory() {
  undoStack.push(snapshot())
  if (undoStack.length > 80) undoStack.shift()
  redoStack.length = 0
}
function restore(s: string) {
  const o = JSON.parse(s)
  frames.value = o.f
  cur.value = Math.min(o.c, o.f.length - 1)
}
function undo() {
  const s = undoStack.pop()
  if (!s) return
  redoStack.push(snapshot())
  restore(s)
}
function redo() {
  const s = redoStack.pop()
  if (!s) return
  undoStack.push(snapshot())
  restore(s)
}

// ---------- canvas & rendering ----------
const wrap = ref<HTMLElement>()
const canvas = ref<HTMLCanvasElement>()
const prev1 = ref<HTMLCanvasElement>()
const prev2 = ref<HTMLCanvasElement>()
const cell = ref(16)
const hover = ref<{ x: number; y: number } | null>(null)
let lineStart: { x: number; y: number } | null = null
let linePreview: [number, number][] = []

function fitCell() {
  const avail = Math.min(wrap.value?.clientWidth ?? 512, 560)
  cell.value = Math.max(2, Math.min(32, Math.floor(avail / Math.max(W, H))))
}

function drawFrame(ctx: CanvasRenderingContext2D, data: Px[], s: number, alpha = 1) {
  ctx.globalAlpha = alpha
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const c = data[y * W + x]
      if (c) {
        ctx.fillStyle = c
        ctx.fillRect(x * s, y * s, s, s)
      }
    }
  ctx.globalAlpha = 1
}

function render() {
  const cv = canvas.value
  if (!cv) return
  const s = cell.value
  cv.width = W * s
  cv.height = H * s
  const ctx = cv.getContext('2d')!
  // checkerboard
  const h = Math.max(4, s / 2)
  for (let y = 0; y < H * s; y += h)
    for (let x = 0; x < W * s; x += h) {
      ctx.fillStyle = (Math.floor(x / h) + Math.floor(y / h)) % 2 ? '#d9d9de' : '#f2f2f5'
      ctx.fillRect(x, y, h, h)
    }
  if (props.animate && opts.onion && cur.value > 0) drawFrame(ctx, frames.value[cur.value - 1], s, 0.28)
  drawFrame(ctx, frames.value[cur.value], s)
  // line preview
  if (linePreview.length) {
    ctx.fillStyle = tool.value === 'eraser' ? 'rgba(255,255,255,0.7)' : color.value
    for (const [x, y] of linePreview) ctx.fillRect(x * s, y * s, s, s)
  }
  // grid
  if (opts.grid && s >= 6) {
    ctx.strokeStyle = 'rgba(80,80,100,0.22)'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 1; x < W; x++) {
      ctx.moveTo(x * s + 0.5, 0)
      ctx.lineTo(x * s + 0.5, H * s)
    }
    for (let y = 1; y < H; y++) {
      ctx.moveTo(0, y * s + 0.5)
      ctx.lineTo(W * s, y * s + 0.5)
    }
    ctx.stroke()
    // stronger lines every 8 pixels
    ctx.strokeStyle = 'rgba(80,80,100,0.45)'
    ctx.beginPath()
    for (let x = 8; x < W; x += 8) {
      ctx.moveTo(x * s + 0.5, 0)
      ctx.lineTo(x * s + 0.5, H * s)
    }
    for (let y = 8; y < H; y += 8) {
      ctx.moveTo(0, y * s + 0.5)
      ctx.lineTo(W * s, y * s + 0.5)
    }
    ctx.stroke()
  }
  if (opts.mirror) {
    ctx.strokeStyle = 'rgba(226, 64, 106, 0.8)'
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo((W * s) / 2, 0)
    ctx.lineTo((W * s) / 2, H * s)
    ctx.stroke()
    ctx.setLineDash([])
  }
  if (hover.value) {
    ctx.strokeStyle = 'rgba(20,20,30,0.85)'
    ctx.lineWidth = 2
    ctx.strokeRect(hover.value.x * s + 1, hover.value.y * s + 1, s - 2, s - 2)
  }
  renderPreviews()
}

function renderPreviews() {
  const data = frames.value[playing.value ? playIdx.value : cur.value]
  for (const [cv, s] of [
    [prev1.value, 1],
    [prev2.value, 2],
  ] as const) {
    if (!cv) continue
    cv.width = W * s
    cv.height = H * s
    const ctx = cv.getContext('2d')!
    ctx.clearRect(0, 0, cv.width, cv.height)
    drawFrame(ctx, data, s)
  }
}

function renderToCanvas(list: Px[][], s: number) {
  const c = document.createElement('canvas')
  c.width = W * s * list.length
  c.height = H * s
  const ctx = c.getContext('2d')!
  list.forEach((f, i) => {
    ctx.save()
    ctx.translate(i * W * s, 0)
    drawFrame(ctx, f, s)
    ctx.restore()
  })
  return c
}

function updateThumbs() {
  if (!props.animate || typeof document === 'undefined') return
  thumbs.value = frames.value.map((f) => renderToCanvas([f], 2).toDataURL())
}

// ---------- painting ----------
let drawing = false
let strokeColor: Px = null
let strokePts: { x: number; y: number }[] = []
let strokeOrig = new Map<number, Px>()

function setPx(x: number, y: number, c: Px) {
  if (x < 0 || y < 0 || x >= W || y >= H) return
  const f = frames.value[cur.value]
  const targets = opts.mirror ? [x, W - 1 - x] : [x]
  for (const tx of targets) {
    const i = y * W + tx
    if (!strokeOrig.has(i)) strokeOrig.set(i, f[i])
    f[i] = c
  }
}
function restorePx(x: number, y: number) {
  const f = frames.value[cur.value]
  const targets = opts.mirror ? [x, W - 1 - x] : [x]
  for (const tx of targets) {
    const i = y * W + tx
    if (strokeOrig.has(i)) f[i] = strokeOrig.get(i)!
  }
}

function addStrokePoint(p: { x: number; y: number }) {
  const last = strokePts[strokePts.length - 1]
  if (last && last.x === p.x && last.y === p.y) return
  if (opts.pixelPerfect && tool.value === 'pencil' && strokePts.length >= 2) {
    const a = strokePts[strokePts.length - 2]
    const b = last
    const diagonal = Math.abs(p.x - a.x) === 1 && Math.abs(p.y - a.y) === 1
    const corner = (b.x === a.x || b.y === a.y) && (b.x === p.x || b.y === p.y)
    if (diagonal && corner) {
      restorePx(b.x, b.y)
      strokePts.pop()
    }
  }
  strokePts.push(p)
  setPx(p.x, p.y, strokeColor)
}

function bresenham(x0: number, y0: number, x1: number, y1: number): [number, number][] {
  const pts: [number, number][] = []
  const dx = Math.abs(x1 - x0)
  const dy = -Math.abs(y1 - y0)
  const sx = x0 < x1 ? 1 : -1
  const sy = y0 < y1 ? 1 : -1
  let err = dx + dy
  for (;;) {
    pts.push([x0, y0])
    if (x0 === x1 && y0 === y1) break
    const e2 = 2 * err
    if (e2 >= dy) {
      err += dy
      x0 += sx
    }
    if (e2 <= dx) {
      err += dx
      y0 += sy
    }
  }
  return pts
}

function flood(x: number, y: number, c: Px) {
  const f = frames.value[cur.value]
  const target = f[y * W + x]
  if (target === c) return
  const stack = [[x, y]]
  while (stack.length) {
    const [px, py] = stack.pop()!
    if (px < 0 || py < 0 || px >= W || py >= H) continue
    const i = py * W + px
    if (f[i] !== target) continue
    f[i] = c
    stack.push([px + 1, py], [px - 1, py], [px, py + 1], [px, py - 1])
  }
}

function cellAt(e: PointerEvent) {
  const r = canvas.value!.getBoundingClientRect()
  const x = Math.floor(((e.clientX - r.left) / r.width) * W)
  const y = Math.floor(((e.clientY - r.top) / r.height) * H)
  return { x: Math.max(0, Math.min(W - 1, x)), y: Math.max(0, Math.min(H - 1, y)) }
}

function onDown(e: PointerEvent) {
  if (playing.value) playing.value = false
  const p = cellAt(e)
  const erase = e.button === 2 || tool.value === 'eraser'
  canvas.value!.setPointerCapture(e.pointerId)
  if (tool.value === 'picker') {
    const c = frames.value[cur.value][p.y * W + p.x]
    if (c) {
      color.value = c
      if (!allColors.value.includes(c)) extra.value.push(c)
    }
    tool.value = 'pencil'
    return
  }
  pushHistory()
  if (tool.value === 'fill') {
    flood(p.x, p.y, erase ? null : color.value)
    if (opts.mirror) flood(W - 1 - p.x, p.y, erase ? null : color.value)
    commit()
    return
  }
  strokeColor = erase ? null : color.value
  strokeOrig = new Map()
  if (tool.value === 'line') {
    lineStart = p
    linePreview = [[p.x, p.y]]
    drawing = true
    render()
    return
  }
  drawing = true
  strokePts = []
  addStrokePoint(p)
  render()
}

function onMove(e: PointerEvent) {
  const p = cellAt(e)
  hover.value = p
  if (!drawing) return render()
  if (tool.value === 'line' && lineStart) {
    linePreview = bresenham(lineStart.x, lineStart.y, p.x, p.y)
    if (opts.mirror) linePreview = [...linePreview, ...linePreview.map(([x, y]) => [W - 1 - x, y] as [number, number])]
    return render()
  }
  const last = strokePts[strokePts.length - 1]
  if (last) for (const [x, y] of bresenham(last.x, last.y, p.x, p.y).slice(1)) addStrokePoint({ x, y })
  render()
}

function onUp() {
  if (!drawing) return
  drawing = false
  if (tool.value === 'line' && lineStart) {
    for (const [x, y] of linePreview) {
      const f = frames.value[cur.value]
      f[y * W + x] = strokeColor
    }
    lineStart = null
    linePreview = []
  }
  commit()
}

function commit() {
  frames.value = [...frames.value] // trigger watchers after in-place edits
  render()
}

function clearFrame() {
  pushHistory()
  frames.value[cur.value] = blank()
  commit()
}

// ---------- frames ----------
function addFrame(copy: boolean) {
  pushHistory()
  const f = copy ? [...frames.value[cur.value]] : blank()
  frames.value.splice(cur.value + 1, 0, f)
  cur.value++
  commit()
}
function deleteFrame() {
  if (frames.value.length <= 1) return
  pushHistory()
  frames.value.splice(cur.value, 1)
  cur.value = Math.max(0, cur.value - 1)
  commit()
}
function moveFrame(d: number) {
  const j = cur.value + d
  if (j < 0 || j >= frames.value.length) return
  pushHistory()
  const f = frames.value
  ;[f[cur.value], f[j]] = [f[j], f[cur.value]]
  cur.value = j
  commit()
}
let playTimer: ReturnType<typeof setInterval> | undefined
watch([playing, fps], () => {
  if (playTimer) clearInterval(playTimer)
  playTimer = undefined
  if (playing.value) {
    playIdx.value = cur.value
    playTimer = setInterval(() => {
      playIdx.value = (playIdx.value + 1) % frames.value.length
      renderPreviews()
    }, 1000 / fps.value)
  } else renderPreviews()
})

// ---------- export ----------
function download(name: string, url: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
}
const baseName = computed(() => (props.id ?? 'pixelcraft').replace(/[^a-z0-9-_]/gi, '-'))
function exportPng(scale: number) {
  download(`${baseName.value}-${scale}x.png`, renderToCanvas([frames.value[cur.value]], scale).toDataURL('image/png'))
}
function exportSheet(scale: number) {
  download(`${baseName.value}-sheet-${scale}x.png`, renderToCanvas(frames.value, scale).toDataURL('image/png'))
}
async function copyText() {
  const keys = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const map = new Map<string, string>()
  const toRows = (f: Px[]) =>
    Array.from({ length: H }, (_, y) =>
      Array.from({ length: W }, (_, x) => {
        const c = f[y * W + x]
        if (!c) return '.'
        if (!map.has(c)) map.set(c, keys[map.size] ?? '?')
        return map.get(c)!
      }).join(''),
    )
  const rowsList = frames.value.map(toRows)
  const colorsStr = '{ ' + [...map].map(([c, k]) => `${k}: '${c}'`).join(', ') + ' }'
  const fmt = (rows: string[]) => '[\n' + rows.map((r) => `    '${r}',`).join('\n') + '\n  ]'
  const text = props.animate
    ? `:colors="${colorsStr}"\n:frames="[\n${rowsList.map((r) => '  ' + fmt(r)).join(',\n')}\n]"`
    : `:colors="${colorsStr}"\n:rows="${fmt(rowsList[cur.value])}"`
  try {
    await navigator.clipboard.writeText(text)
    flash('Copied as course text ✔')
  } catch {
    flash('Clipboard blocked by the browser')
  }
}
function flash(msg: string) {
  status.value = msg
  setTimeout(() => (status.value = ''), 2200)
}

function pickSwatch(c: string) {
  color.value = c
  if (tool.value === 'eraser' || tool.value === 'picker') tool.value = 'pencil'
}

function addColor(e: Event) {
  const v = (e.target as HTMLInputElement).value
  if (!allColors.value.includes(v)) extra.value.push(v)
  color.value = v
}

// ---------- persistence ----------
let saveTimer: ReturnType<typeof setTimeout> | undefined
function save() {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(storageKey.value, JSON.stringify({ frames: frames.value, extra: extra.value }))
    } catch {
      /* storage unavailable */
    }
    updateThumbs()
  }, 250)
}
watch(frames, save, { deep: false })
watch(extra, save, { deep: true })
watch([cur, () => opts.grid, () => opts.mirror, () => opts.onion, cell], () => nextTick(render))

function load() {
  try {
    const raw = localStorage.getItem(storageKey.value)
    if (!raw) return
    const o = JSON.parse(raw)
    if (Array.isArray(o.frames) && o.frames.every((f: Px[]) => f.length === W * H)) {
      frames.value = props.animate ? o.frames : [o.frames[0]]
      extra.value = o.extra ?? []
    }
  } catch {
    /* ignore */
  }
}

function onKey(e: KeyboardEvent) {
  const k = e.key.toLowerCase()
  if ((e.ctrlKey || e.metaKey) && k === 'z') {
    e.preventDefault()
    e.shiftKey ? redo() : undo()
  } else if ((e.ctrlKey || e.metaKey) && k === 'y') {
    e.preventDefault()
    redo()
  } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
    const map: Record<string, Tool> = { b: 'pencil', e: 'eraser', g: 'fill', l: 'line', i: 'picker' }
    if (map[k]) tool.value = map[k]
    else if (k === 'm') opts.mirror = !opts.mirror
    else if (k === '#') opts.grid = !opts.grid
    else return
    e.preventDefault()
  }
}

let ro: ResizeObserver | undefined
onMounted(() => {
  load()
  fitCell()
  render()
  updateThumbs()
  if (typeof ResizeObserver !== 'undefined' && wrap.value) {
    ro = new ResizeObserver(() => {
      fitCell()
      render()
    })
    ro.observe(wrap.value)
  }
})
onBeforeUnmount(() => {
  ro?.disconnect()
  if (playTimer) clearInterval(playTimer)
})

const tools: { id: Tool; label: string; key: string }[] = [
  { id: 'pencil', label: '✏️ Pencil', key: 'B' },
  { id: 'eraser', label: '🧽 Eraser', key: 'E' },
  { id: 'fill', label: '🪣 Fill', key: 'G' },
  { id: 'line', label: '📏 Line', key: 'L' },
  { id: 'picker', label: '💧 Pick', key: 'I' },
]
</script>

<template>
  <section class="pe" tabindex="0" @keydown="onKey" aria-label="Pixel editor">
    <header class="pe-head">
      <span class="pe-badge">🖌 CANVAS</span>
      <strong>{{ title }}</strong>
      <span class="pe-meta">{{ W }}×{{ H }} · {{ paletteName }} palette · autosaved in this browser</span>
    </header>

    <div class="pe-tools">
      <button
        v-for="t in tools"
        :key="t.id"
        :class="{ on: tool === t.id }"
        :title="`${t.label} (${t.key})`"
        @click="tool = t.id"
      >
        {{ t.label }}
      </button>
      <span class="sep" />
      <button @click="undo" title="Undo (Ctrl+Z)">↶ Undo</button>
      <button @click="redo" title="Redo (Ctrl+Y)">↷ Redo</button>
      <button @click="clearFrame" title="Clear this frame">🗑 Clear</button>
    </div>

    <div class="pe-body">
      <div class="pe-canvas" ref="wrap">
        <canvas
          ref="canvas"
          @pointerdown.prevent="onDown"
          @pointermove="onMove"
          @pointerup="onUp"
          @pointercancel="onUp"
          @pointerleave="hover = null; render()"
          @contextmenu.prevent
        />
      </div>
      <aside class="pe-side">
        <div class="pe-palette">
          <button
            v-for="c in allColors"
            :key="c"
            class="sw"
            :class="{ on: c === color && tool !== 'eraser' }"
            :style="{ background: c }"
            :title="c"
            @click="pickSwatch(c)"
          />
          <label class="sw add" title="Add a custom color">
            +
            <input type="color" :value="color" @change="addColor" />
          </label>
        </div>
        <div class="pe-current">
          <span class="sw big" :style="{ background: color }" />
          <code>{{ color }}</code>
        </div>
        <div class="pe-opts">
          <label><input type="checkbox" v-model="opts.grid" /> Grid</label>
          <label><input type="checkbox" v-model="opts.mirror" /> Mirror X</label>
          <label title="Removes L-shaped corners while you draw freehand"><input type="checkbox" v-model="opts.pixelPerfect" /> Pixel-perfect</label>
          <label v-if="animate"><input type="checkbox" v-model="opts.onion" /> Onion skin</label>
        </div>
        <div class="pe-previews">
          <div><span>1×</span><canvas ref="prev1" /></div>
          <div><span>2×</span><canvas ref="prev2" /></div>
        </div>
        <p class="pe-hint">Right-click erases. Keys: B E G L I · M mirror · Ctrl+Z.</p>
      </aside>
    </div>

    <div v-if="animate" class="pe-frames">
      <button
        v-for="(t, i) in frames"
        :key="i"
        class="fr"
        :class="{ on: i === cur, play: playing && i === playIdx }"
        @click="cur = i"
      >
        <img v-if="thumbs[i]" :src="thumbs[i]" :width="W * 2" :height="H * 2" alt="" />
        <span>{{ i + 1 }}</span>
      </button>
      <div class="fr-actions">
        <button @click="addFrame(false)">＋ Frame</button>
        <button @click="addFrame(true)">⧉ Duplicate</button>
        <button @click="moveFrame(-1)" title="Move frame left">◀</button>
        <button @click="moveFrame(1)" title="Move frame right">▶</button>
        <button @click="deleteFrame" :disabled="frames.length <= 1">✕ Delete</button>
        <button class="primary" @click="playing = !playing">{{ playing ? '⏸ Stop' : '▶ Play' }}</button>
        <label>FPS <input type="range" min="1" max="24" v-model.number="fps" /> {{ fps }}</label>
      </div>
    </div>

    <footer class="pe-export">
      <span>Export:</span>
      <button @click="exportPng(1)">PNG 1×</button>
      <button @click="exportPng(8)">PNG 8×</button>
      <template v-if="animate">
        <button @click="exportSheet(1)">Sprite sheet 1×</button>
        <button @click="exportSheet(4)">Sprite sheet 4×</button>
      </template>
      <button @click="copyText" title="Copy as :rows / :colors text you can paste into the course components">Copy as text</button>
      <span class="status">{{ status }}</span>
    </footer>
  </section>
</template>

<style scoped>
.pe {
  margin: 24px 0;
  border: 2px solid var(--vp-c-brand-1);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  outline: none;
}
.pe-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 14px;
}
.pe-badge {
  font-family: var(--pc-font-pixel);
  font-size: 12px;
  letter-spacing: 0.06em;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  padding: 2px 8px;
  border-radius: 4px;
}
.pe-meta {
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.pe-tools,
.pe-export,
.fr-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 13px;
}
.pe-tools {
  border-bottom: 1px solid var(--vp-c-divider);
}
.sep {
  width: 1px;
  height: 20px;
  background: var(--vp-c-divider);
  margin: 0 4px;
}
button {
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
}
button.on {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  font-weight: 600;
}
button.primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
}
.pe-body {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 14px;
  background: var(--vp-c-bg);
}
.pe-canvas {
  flex: 1 1 300px;
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
.pe-canvas canvas {
  display: block;
  touch-action: none;
  cursor: crosshair;
  image-rendering: pixelated;
  outline: 1px solid var(--vp-c-divider);
  max-width: 100%;
}
.pe-side {
  flex: 0 1 220px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 13px;
}
.pe-palette {
  display: grid;
  grid-template-columns: repeat(8, 24px);
  gap: 4px;
}
.sw {
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.25);
  cursor: pointer;
  position: relative;
}
.sw.on {
  outline: 2px solid var(--vp-c-text-1);
  outline-offset: 1px;
}
.sw.add {
  display: grid;
  place-items: center;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-weight: 700;
}
.sw.add input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}
.pe-current {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sw.big {
  display: inline-block;
  width: 32px;
  height: 32px;
}
.pe-opts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  color: var(--vp-c-text-2);
}
.pe-opts label {
  display: inline-flex;
  gap: 4px;
  align-items: center;
}
.pe-previews {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}
.pe-previews div {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
  color: var(--vp-c-text-2);
}
.pe-previews canvas {
  outline: 1px solid var(--vp-c-divider);
  image-rendering: pixelated;
  background: var(--vp-c-bg-soft);
}
.pe-hint {
  margin: 0 !important;
  font-size: 12px;
  color: var(--vp-c-text-3);
  line-height: 1.4;
}
.pe-frames {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 10px 14px 0;
  border-top: 1px solid var(--vp-c-divider);
}
.fr {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 3px;
  font-size: 11px;
}
.fr img {
  image-rendering: pixelated;
  background: #eee;
}
.fr.play {
  border-color: var(--pc-accent);
}
.fr-actions {
  padding: 8px 0;
  width: 100%;
}
.fr-actions label {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  color: var(--vp-c-text-2);
}
.fr-actions input[type='range'] {
  width: 90px;
}
.pe-export {
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}
.status {
  color: var(--vp-c-success-1);
  font-weight: 600;
}
</style>
