import { createRouter, createWebHashHistory, Router, RouteRecordRaw } from 'vue-router'

// 路由信息
export const routes: Array<RouteRecordRaw & { hidden?: boolean; showItem?: boolean; title?: string }> = [
  {
    path: '/',
    name: 'login',
    meta: {
      title: '登录',
    },
    component: () => import('@/views/login.vue'),
  },
  {
    path: '/home',
    title: '欢迎页',
    children: [
      {
        path: '/home', //以“/”开头的嵌套路径会被当作根路径，所以子路由上不用加“/”;在生成路由时，主路由上的path会被自动添加到子路由之前，所以子路由上的path不用在重新声明主路由上的path了。
        component: () => import('@/views/home.vue'),
      },
    ],
  },
]


// 导出路由
const router = createRouter({
  history: createWebHashHistory('drone-screen'),
  routes
}) as Router;

export default router;
