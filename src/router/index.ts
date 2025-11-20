import { createRouter, createWebHashHistory, Router, RouteRecordRaw } from 'vue-router'

// 路由信息
export const routes: Array<RouteRecordRaw & { hidden?: boolean; showItem?: boolean; title?: string }> = [
  {
    path: "/login",
    children: [
      {
        path: '/login',
        name: 'login',
        meta: {
          title: '登录'
        },
        component: () => import('@/views/login.vue'),
      },
      {
        path: '/home',
        name: 'home',
        meta: {
          title: '首页'
        },
        component: () => import('@/views/home.vue'),
      },
      {
        path: '/event',
        name: 'event',
        meta: {
          title: '事件列表'
        },
        component: () => import('@/views/event.vue'),
      },
    ]
  }
]


// 导出路由
const router = createRouter({
  history: createWebHashHistory('drone-screen'),
  routes
}) as Router;

export default router;
