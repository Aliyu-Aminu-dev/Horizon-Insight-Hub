import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { setupCharts } from './utils/chartSetup'
import './style.css'

// Setup Charts FIRST before mounting
setupCharts()

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Mount and ensure router is ready
router.isReady().then(() => {
  app.mount('#app')
})