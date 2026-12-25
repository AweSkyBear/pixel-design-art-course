import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import PixelArt from './components/PixelArt.vue'
import PixelPlayer from './components/PixelPlayer.vue'
import PixelAnim from './components/PixelAnim.vue'
import PixelEditor from './components/PixelEditor.vue'
import PaletteSwatch from './components/PaletteSwatch.vue'
import PixelScene from './components/PixelScene.vue'
import SceneGallery from './components/SceneGallery.vue'
import Quiz from './components/Quiz.vue'
import VideoEmbed from './components/VideoEmbed.vue'
import LessonMeta from './components/LessonMeta.vue'
import LessonFooter from './components/LessonFooter.vue'
import CourseProgress from './components/CourseProgress.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(LessonMeta),
      'doc-after': () => h(LessonFooter),
    })
  },
  enhanceApp({ app }) {
    app.component('PixelArt', PixelArt)
    app.component('PixelPlayer', PixelPlayer)
    app.component('PixelAnim', PixelAnim)
    app.component('PixelEditor', PixelEditor)
    app.component('PaletteSwatch', PaletteSwatch)
    app.component('PixelScene', PixelScene)
    app.component('SceneGallery', SceneGallery)
    app.component('Quiz', Quiz)
    app.component('VideoEmbed', VideoEmbed)
    app.component('CourseProgress', CourseProgress)
  },
} satisfies Theme
