import { createRouter, createWebHashHistory, Router, RouteRecordRaw } from 'vue-router'
import layout from '@/components/layout/index.vue'

const VERSION = import.meta.env.VITE_APP_BASE_VERSION
export const sysName = "沃付通管理后台"
export const moduleIds: any = []
/***
 * showItem: true,   not show subMenu, will only show children MenuItem
 * hidden: true      if set true, item will not show in the sidebar(default is false)
 */
// 路由信息
export const routes: Array<RouteRecordRaw & { hidden?: boolean; showItem?: boolean; title?: string }> = [
  {
    path: '',
    redirect: '/index',
    showItem: true,
    component: layout,
    title: '首页',
    children: [
      {
        path: '/index',//以“/”开头的嵌套路径会被当作根路径，所以子路由上不用加“/”;在生成路由时，主路由上的path会被自动添加到子路由之前，所以子路由上的path不用在重新声明主路由上的path了。
        name: "index",
        meta: {
          title: '首页',
        },
        component: () => import(VERSION == '1' ? '@/view/HomeHighWay.vue' : '@/view/HomeYXH.vue'),
      },
    ]
  },
  {
    path: "/login",
    name: "login",
    hidden: true,
    component: () => import(VERSION == '1' ? '@/view/loginHighWay.vue' : '@/view/loginYXH.vue'),
  }
]

// 导出路由
const router = createRouter({
  history: createWebHashHistory('propay-admin'),
  routes
}) as Router;

export default router;
