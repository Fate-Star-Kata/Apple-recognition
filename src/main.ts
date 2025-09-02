import './assets/styles/theme.scss'
import './assets/styles/style.scss'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { useCounterStore } from './stores/counter'
import { watch } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// ECharts 配置
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import {
  LineChart,
  BarChart,
  PieChart
} from 'echarts/charts'

// 注册必要的组件
use([
  CanvasRenderer,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  LineChart,
  BarChart,
  PieChart
])

import App from './App.vue'
import router from './router'
import { isRouting } from './stores/routing'

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
app.use(ElementPlus)
app.use(router)

app.mount('#app')

const counterStore = useCounterStore()

watch(
  () => counterStore.theme,
  (newTheme) => {
    document.documentElement.className = newTheme
  },
  { immediate: true }
)

router.beforeEach((to, from, next) => {
  isRouting.value = true
  next()
})
router.afterEach(() => {
  isRouting.value = false
})
router.onError(() => {
  isRouting.value = false
})

if (process.env.NODE_ENV === 'production') {
  console.log = () => {}
}
