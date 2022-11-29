import { createRouter, createWebHashHistory } from 'vue-router'
import layout from '@/components/layout/index.vue'

export const sysName = "农村医疗互助平台"
export const moduleIds = ['adminSys', 'basicInformation']
/***
 * showItem: true,   not show subMenu, will only show children MenuItem
 * hidden: true      if set true, item will not show in the sidebar(default is false)
 */
// 路由信息
export const routes = [
  {
    path: '',
    redirect: '/index',
    showItem: true,
    component: layout,
    children: [
      {
        path: '/index',//以“/”开头的嵌套路径会被当作根路径，所以子路由上不用加“/”;在生成路由时，主路由上的path会被自动添加到子路由之前，所以子路由上的path不用在重新声明主路由上的path了。
        title: '首页',
        name: "index",
        meta: {
          title: '首页',
        },
        component: () => import('@/view/Home.vue'),
      },
    ]
  },
  {
    path: "/login",
    name: "login",
    hidden: true,
    //component: Test,
    component: () => import('@/view/login.vue'),
  },
]

export const asyncRouterMap = [
  {
    path: "/base",
    name: "base",
    title: "组织机构",
    component: layout,
    children: [
      {
        path: '/org-info',
        name: 'orgInfo',
        meta: {
          title: '机构管理',
        },
        component: () => import('@/view/base/orgInfo.vue'),
      },
      {
        path: "/base-user",
        name: "member",
        meta: {
          title: '用户管理',
        },
        component: () => import('@/view/base/baseUser.vue'),
      },
      {
        path: "/partner",
        name: "partner",
        meta: {
          title: '合作伙伴',
        },
        component: () => import('@/view/base/partner.vue'),
      },
    ]
  },
  {
    path: "/auth",
    name: "auth",
    title: "权限管理",
    component: layout,
    children: [
      {
        path: '/role-info',
        name: 'roleInfo',
        meta: {
          title: '角色管理',
        },
        component: () => import('@/view/base/roleManager.vue'),
      },
      {
        path: "/menu-info",
        name: "menuInfo",
        meta: {
          title: '菜单功能',
        },
        component: () => import('@/view/base/menu.vue'),
      },
      {
        path: "/module",
        name: "module",
        meta: {
          title: '模块管理',
        },
        component: () => import('@/view/base/module.vue'),
      },
    ]
  },
  // 基本参数
  {
    path: "/basicInformation",
    name: "basicInformation",
    title: "基本参数",
    component: layout,
    children: [
      {
        path: '/sys-notice',
        name: 'sysNotice',
        meta: {
          title: '公告信息',
        },
        component: () => import('@/view/basicInformation/sysNotice.vue'),
      },
      {
        path: '/sys-img',
        name: 'sysImg',
        meta: {
          title: '轮播图',
        },
        component: () => import('@/view/basicInformation/sysImg.vue'),
      },
      {
        path: '/company-img',
        name: 'companyImg',
        meta: {
          title: '公司简介',
        },
        component: () => import('@/view/basicInformation/companyImg.vue'),
      },
      {
        path: '/sys-bank',
        name: 'sysBank',
        meta: {
          title: '渠道方/银行',
        },
        component: () => import('@/view/basicInformation/sysBank.vue'),
      }
    ]
  },
  // 商户管理
  {
    path: "/merchant",
    name: "merchant",
    title: "商户管理",
    component: layout,
    children: [
      {
        path: '/sys-issuBank',
        name: 'sysIssuBank',
        meta: {
          title: '银行信息',
        },
        component: () => import('@/view/merchant/sysIssuBank.vue'),
      },
      {
        path: '/trans-type',
        name: 'transType',
        meta: {
          title: '银行信息',
        },
        component: () => import('@/view/merchant/transType.vue'),
      },
    ]
  },
]

// 导出路由
const router = createRouter({
  history: createWebHashHistory('propay-admin'),
  routes
});

export default router;
