import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// import './permission'
//------element-plus------------------
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'amfe-flexible'
import 'video.js/dist/video-js.min.css'

const app = createApp(App);
app.use(router)
    .use(ElementPlus)
    .mount('#app')

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}