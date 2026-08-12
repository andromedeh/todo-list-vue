import App from './App.vue'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/css/main.css'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia).mount('#app')
