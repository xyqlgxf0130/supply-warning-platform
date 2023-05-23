import { createApp } from 'vue'
import App from './App.vue'
import store from './store'
import router from './router'
//------element-plus------------------
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import CuComponents from '@/components-ele/'
import './permission'
import 'virtual:svg-icons-register'
import print from 'vue3-print-nb'

const app = createApp(App);
//app.config.globalProperties
app.use(router)
    .use(ElementPlus)
    .use(CuComponents)
    .use(store)
    .use(print)
    .mount('#app')

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}