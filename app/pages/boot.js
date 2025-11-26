import { createApp } from 'vue'

// 引入 elementUI
import ElementUI from 'element-plus'
import 'element-plus/theme-chalk/index.css'

// 引入 custom.css
import './assets/custom.css'
// 引入 pinia
import pinia from '$store'
// 引入 vue-router
import { createRouter, createWebHashHistory } from 'vue-router'
/**
 * vue 页面主入口 用于启动vue
 * @param pageComponent vue 入口文件
 * @param routes 页面路由
 * @param libs 引入的第三方库
 */
export default (pageComponent, { routes, libs }) => {
  const app = createApp(pageComponent)
  // 应用 elementUI
  app.use(ElementUI)
  // 引入 pinia
  app.use(pinia)
  // 引入第三方库
  if (libs && libs.length > 0) {
    for(let i = 0; i < libs.length; i++) {
      app.use(libs[i])
    }
  }
  // 页面路由
  if (routes) {
    const router = createRouter({
      history: createWebHashHistory(),
      routes
    })
    app.use(router)
    router.isReady().then(() => {
      app.mount('#root')
    })
  } else {
    app.mount('#root')
  }
}
