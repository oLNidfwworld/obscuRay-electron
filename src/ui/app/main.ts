import { createApp } from 'vue'
import App from './App.vue'
import '@shared/styles/main.css'
import router from './router'
import { i18n } from '@shared/config/i18n'

createApp(App)
  .use(router)
  .use(i18n)
  .mount('#app')
  .$nextTick(() => {
  // Use contextBridge
  window.ipcRenderer.on('main-process-message', (_event, _message) => {
    // some do
  })
})
