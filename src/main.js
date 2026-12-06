import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import { applySeo } from './composables/useSeo'

router.afterEach((to) => applySeo(to))

createApp(App).use(router).use(i18n).mount('#app')
