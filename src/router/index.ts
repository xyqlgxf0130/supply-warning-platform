import { createRouter, createWebHashHistory } from 'vue-router'
import layout from '@/components/layout/index.vue'

export const sysName = "会员缴费中心"
export const moduleIds = ['acqManage','vipInfo','adminSys']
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
  
  // 收单管理
  {
    path: "/order",
    name: "order",
    title: "收单管理",
    component: layout,
    children: [
    ]
  },
  // 商户管理
  {
    path: "/mer",
    name: "mer",
    title: "商户管理",
    component: layout,
    children: [
      {
        path: '/trans-operation',
        name: 'transOperation',
        meta: {
          title: '操作记录',
        },
        component: () => import('@/view/merchant/transOperation.vue'),
      },
      {
        path: '/wx-app',
        name: 'wxApp',
        meta: {
          title: 'appId管理',
        },
        component: () => import('@/view/merchant/wxApp.vue'),
      },
    ]
  },
  // 钱包管理
  {
    path: "/acc-manage",
    name: "accManage",
    title: "账户管理",
    component: layout,
    children: [
      {
        path: '/user-walletChg',
        name: 'walletChg',
        meta: {
          title: '钱包变更',
        },
        component: () => import('@/view/accManage/userWalletChg.vue'),
      },
      {
        path: '/user-account',
        name: 'userAccount',
        meta: {
          title: '账户资金查询',
        },
        component: () => import('@/view/accManage/userAccount.vue'),
      },
      {
        path: '/user-walletTotal',
        name: 'userWalletTotal',
        meta: {
          title: '资金统计',
        },
        component: () => import('@/view/accManage/userWalletTotal.vue'),
      },      
      {
        path: '/user-walletInfo',
        name: 'userWalletInfo',
        meta: {
          title: '钱包信息查询',
        },
        component: () => import('@/view/accManage/userWalletInfo.vue'),
      },
      {
        path: '/trans',
        name: 'trans',
        meta: {
          title: '账户交易',
        },
        component: () => import('@/view/accManage/trans.vue'),
      },
      {
        path: '/trans-acc',
        name: 'transAcc',
        meta: {
          title: '账户流水',
        },
        component: () => import('@/view/accManage/transAcc.vue'),
      },
      {
        path: '/trans-accLock',
        name: 'transAccLock',
        meta: {
          title: '账户锁定流水',
        },
        component: () => import('@/view/accManage/transAccLock.vue'),
      },
    ]
  },
  // 会员管理
  {
    path: "/vip",
    name: "vip",
    title: "会员管理",
    component: layout,
    children: [
      {
        path: '/vip-manage',
        name: 'vipManage',
        meta: {
          title: '会员信息',
        },
        component: () => import('@/view/vip/vipManage.vue'),
      },
      {
        path: '/vip-point',
        name: 'vipPoint',
        meta: {
          title: '会员积分',
        },
        component: () => import('@/view/vip/vipPoint.vue'),
      },
      {
        path: '/vip-coupon',
        name: 'vipCoupon',
        meta: {
          title: '会员优惠券',
        },
        component: () => import('@/view/vip/vipCoupon.vue'),
      },
    ]
  },
  
  // 账户参数
  {
    path: "/acc-params",
    name: "accParams",
    title: "账户参数",
    component: layout,
    children: [
      {
        path: '/sys-issuBank',
        name: 'sysIssuBank',
        meta: {
          title: '银行信息',
        },
        component: () => import('@/view/accParams/sysIssuBank.vue'),
      },
      {
        path: '/trans-type',
        name: 'transType',
        meta: {
          title: '交易类型',
        },
        component: () => import('@/view/accParams/transType.vue'),
      },
      {
        path: '/sys-accType',
        name: 'sysAccType',
        meta: {
          title: '账户类型',
        },
        component: () => import('@/view/accParams/sysAccType.vue'),
      },
      {
        path: '/sys-issuAccType',
        name: 'sysIssuAccType',
        meta: {
          title: '账户支付顺序',
        },
        component: () => import('@/view/accParams/sysIssuAccType.vue'),
      },
      {
        path: '/sys-paySequence',
        name: 'sysPaySequence',
        meta: {
          title: '账户支付顺序',
        },
        component: () => import('@/view/accParams/sysPaySequence.vue'),
      },
      {
        path: '/sys-bank',
        name: 'sysBank',
        meta: {
          title: '渠道方/银行',
        },
        component: () => import('@/view/accParams/sysBank.vue'),
      },
      {
        path: '/sys-batch',
        name: 'sysBatch',
        meta: {
          title: '批处理',
        },
        component: () => import('@/view/accParams/sysBatch.vue'),
      }
    ]
  },

  // 基本参数
  {
    path: "/vipInfo",
    name: "sysBase",
    title: "基本参数",
    component: layout,
    children: [
      {
        path: '/sys-notice',
        name: 'sysNotice',
        meta: {
          title: '公告管理',
        },
        component: () => import('@/view/vipInfo/sysNotice.vue'),
      },
      {
        path: '/sys-img',
        name: 'sysImg',
        meta: {
          title: '轮播图',
        },
        component: () => import('@/view/vipInfo/sysImg.vue'),
      },
      {
        path: '/company-img',
        name: 'companyImg',
        meta: {
          title: '公司简介',
        },
        component: () => import('@/view/vipInfo/companyImg.vue'),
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
