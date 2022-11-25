import { createRouter, createWebHashHistory } from 'vue-router'
import layout from '@/components/layout/index.vue'

export const sysName = "农村医疗互助平台"
export const moduleIds = ['payOrder', 'svip', 'actInfo', 'adminSys', 'devices']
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
  //收单=========================
  {
    path: "/order",
    name: "orders",
    title: "订单查询",
    component: layout,
    children: [
      {
        path: '/order',
        name: 'order',
        meta: {
          title: '当日交易',
        },
        component: () => import('@/view/order/order.vue'),
      },
      {
        path: '/order-his',
        name: 'orderHis',
        meta: {
          title: '历史交易',
        },
        component: () => import('@/view/order/orderHis.vue'),
      },
      {
        path: '/refund-audit',
        name: 'refundAudit',
        meta: {
          title: '退款审核',
        },
        component: () => import('@/view/order/refundAudit.vue'),
      },
      // {
      //   path: '/change-feetype',
      //   name: 'queryApproval',
      //   meta: {
      //       title: '修改缴费类型审核',
      //   },
      //   component:  () => import('@/view/order/changeFeeType.vue'),
      // },
      // {
      //   path: '/order-chk',
      //   name: 'orderChk',
      //   meta: {
      //       title: '入账交易',
      //   },
      //   component:  () => import('@/view/order/orderChk.vue'),
      // },
      // {
      //   path: '/downloadRpt',
      //   name: 'downloadRpt',
      //   component:  () => import('@/view/order/downloadRpt.vue'),
      // },
      //  {
      //   path: '/order-import',
      //   name: 'orderImport',
      //   component:  () => import('@/view/order/orderImport.vue'),
      // },
    ]
  }, {
    path: "/orderRpt",
    name: "orderRpt",
    title: "收款汇总",
    component: layout,
    children: [
      {
        path: '/order-sum-today',
        name: 'orderSumToday',
        hidden: true,
        meta: {
          title: '当日汇总',
        },
        component: () => import('@/view/order/orderSumToday.vue'),
      },
      {
        path: '/order-day-sum',
        name: 'orderDaySum',
        meta: {
          title: '历史日汇总',
        },
        component: () => import('@/view/order/orderSum.vue'),
      },
      {
        path: '/ordersum-feetype',
        name: 'orderQueryMerType',
        meta: {
          title: '历史日汇总-缴费类型',
        },
        component: () => import('@/view/order/orderSumFeeType.vue'),
      },
      {
        path: '/ordersum-paytype',
        name: 'orderQueryPayType',
        meta: {
          title: '历史日汇总-支付类型',
        },
        component: () => import('@/view/order/orderSumPayType.vue'),
      },
    ]
  },
  //商户管理==========================================
  {
    path: "/merchant",
    name: "merchant",
    title: "商户配置",
    component: layout,
    children: [
      //  {
      //     path: '/shop',
      //     name: 'shop',
      //     meta: {
      //         title: '门店信息',
      //     },
      //     component:  () => import('@/view/merchant/shop.vue'),
      // },
      {
        path: '/mch-pay',
        name: 'mchPay',
        meta: {
          title: '收单商户',
        },
        component: () => import('@/view/merchant/mchPay.vue'),
      },
      // {
      //   path: '/mch-group',
      //   name: 'mchGroup',
      //   meta: {
      //       title: '商户组管理',
      //   },
      //   component:  () => import('@/view/merchant/mchGroup.vue'),
      // },    
      // {
      //   path: '/fee-Type',
      //   name: 'feeType',
      //   meta: {
      //       title: '缴费类型',
      //   },
      //   component:  () => import('@/view/merchant/feeType.vue'),
      // },
      // {
      //   path: '/mch-Fee',
      //   name: 'mchFee',
      //   meta: {
      //       title: '缴费商户',
      //   },
      //   component:  () => import('@/view/merchant/mchFee.vue'),
      // }, 
      // {
      //   path: '/mch-type',
      //   name: 'mchType',
      //   meta: {
      //       title: '商户类型',
      //   },
      //   component:  () => import('@/view/merchant/mchType.vue'),
      // },
      {
        path: '/mch-app',
        name: 'mchApp',
        meta: {
          title: '商户应用',
        },
        component: () => import('@/view/merchant/mchApp.vue'),
      },
      // {
      //   path: '/pos-info',
      //   name: 'posInfo',
      //   meta: {
      //       title: '终端信息',
      //   },
      //   component:  () => import('@/view/merchant/posInfo.vue'),
      // },
      // {
      //   path: '/pos-teller',
      //   name: 'posTeller',
      //   meta: {
      //       title: '终端操作员',
      //   },
      //   component:  () => import('@/view/merchant/posTeller.vue'),
      // },
      {
        path: '/print-device',
        name: 'printDevice',
        meta: {
          title: '语音播报设备',
        },
        component: () => import('@/view/merchant/printDevice.vue'),
      },
      {
        path: '/qrcodeInfo',
        name: 'qrcode',
        meta: {
          title: '二维码信息',
        },
        component: () => import('@/view/merchant/qrcodeInfo.vue'),
      },
      {
        path: '/qrcode-url',
        name: 'qrcodeUrl',
        meta: {
          title: '二维码类型',
        },
        component: () => import('@/view/merchant/qrcodeUrl.vue'),
      },
    ]
  },
  {
    path: "/reconcile",
    name: "reconcile",
    title: "对账信息",
    component: layout,
    children: [
      {
        path: '/recon-mer-trans',
        name: 'reconMerTrans',
        meta: {
          title: '商户对账',
        },
        component: () => import('@/view/reconcile/reconMerTrans.vue'),
      },
      {
        path: '/recon-acq-trans',
        name: 'reconAcqTrans',
        meta: {
          title: '银行对账',
        },
        component: () => import('@/view/reconcile/reconAcqTrans.vue'),
      },
      {
        path: '/recon-result',
        name: 'reconResult',
        meta: {
          title: '对账结果查询',
        },
        component: () => import('@/view/reconcile/reconResult.vue'),
      },
      {
        path: '/recon-error',
        name: 'reconError',
        meta: {
          title: '错账汇总',
        },
        component: () => import('@/view/reconcile/reconError.vue'),
      },
    ]
  },
  //  {
  //   path: "/device",
  //   name:"device",
  //   title: "设备管理",
  //   component: layout,
  //   children: [
  //   {
  //     path: '/device-info',
  //     name: 'deviceInfo',
  //     meta: {
  //         title: '设备信息',
  //     },
  //     component:  () => import('@/view/device/deviceInfo.vue'),
  //   },
  //   {
  //     path: '/device-type',
  //     name: 'deviceType',
  //     meta: {
  //         title: '设备类型',
  //     },
  //     component:  () => import('@/view/device/deviceType.vue'),
  //   },
  //   {
  //       path: '/device-model',
  //       name: 'deviceModel',
  //       meta: {
  //           title: '设备型号',
  //       },
  //       component:  () => import('@/view/device/deviceModel.vue'),
  //     },
  //   {
  //     path: '/device-company',
  //     name: 'deviceCompany',
  //     meta: {
  //         title: '设备供应商',
  //     },
  //     component:  () => import('@/view/device/deviceCompany.vue'),
  //     },
  //    {
  //     path: '/device-log',
  //     name: 'deviceLog',
  //     meta: {
  //         title: '设备日志',
  //     },
  //     component:  () => import('@/view/device/deviceLog.vue'),
  //     },
  //     {
  //       path: '/device-import',
  //       name: 'deviceImport',
  //       meta: {
  //           title: '设备信息导入',
  //       },
  //       component:  () => import('@/view/device/deviceImport.vue'),
  //     },

  // ]
  // },
  // {
  //   path: "/setMeal",
  //   name:"setMeal",
  //   title: "套餐管理",
  //   component: layout,
  //   children: [
  //     {
  //       path: '/dorm-set-meal',
  //       name: 'dormSetMeal',
  //       meta: {
  //           title: '宿舍套餐配置',
  //       },
  //       component:  () => import('@/view/setMeal/dormSetMeal.vue'),
  //     },
  //      {
  //       path: '/agreement-info',
  //       name: 'agreementInfo',
  //       meta: {
  //           title: '协议信息',
  //       },
  //       component:  () => import('@/view/setMeal/agreementInfo.vue'),
  //     },
  //   ]
  // },

  // {
  //   path: "/studentVip",
  //   name:"studentVip",
  //   title: "学员管理",
  //   component: layout,
  //   children: [
  //     {
  //       path: '/student-info',
  //       name: 'studentInfo',
  //       meta: {
  //           title: '学生信息',
  //       },
  //       component:  () => import('@/view/studentVip/studentInfo.vue'),
  //     },
  //     {
  //       path: '/student-count',
  //       name: 'studentCount',
  //       meta: {
  //           title: '学生统计',
  //       },
  //       component:  () => import('@/view/studentVip/studentCount.vue'),
  //     },
  //      {
  //       path: '/student-rate',
  //       name: 'studentRate',
  //       meta: {
  //           title: '用户评价',
  //       },
  //       component:  () => import('@/view/studentVip/studentRate.vue'),
  //     },
  //   ]
  // },
  //会员========================= 已兑
  // {
  //   path: "/sVipBase",
  //   name:"vipBase",
  //   title: "基础资料",
  //   component: layout,
  //   children: [
  //     {
  //       path: '/vip-community',
  //       name: 'vipCommunity',
  //       meta: {
  //           title: '小区信息',
  //       },
  //       component:  () => import('@/view/vip/vipCommunity.vue'),
  //     },
  //     {
  //       path: '/vip-building',
  //       name: 'vipBuilding',
  //       meta: {
  //           title: '楼栋信息',
  //       },
  //       component:  () => import('@/view/vip/vipBuilding.vue'),
  //     },
  //     {
  //       path: '/vip-unit',
  //       name: 'vipUnit',
  //       meta: {
  //           title: '单元信息',
  //       },
  //       component:  () => import('@/view/vip/vipUnit.vue'),
  //     },
  //     {
  //       path: '/vip-house',
  //       name: 'vipHouse',
  //       meta: {
  //           title: '房屋信息',
  //       },
  //       component:  () => import('@/view/vip/vipHouse.vue'),
  //     },
  //     {
  //       path: '/vip-address-import',
  //       name: 'vipAddressImport',
  //       meta: {
  //           title: '地址导入',
  //       },
  //       component:  () => import('@/view/vip/vipAddressImport.vue'),
  //     },
  //   ]
  // },
  {
    path: "/vipManage",
    name:"vipManage",
    title: "缴费注册",
    component: layout,
    children: [
      {
        path: '/vip-info',
        name: 'vipInfo',
        meta: {
            title: '注册信息',
        },
        component:  () => import('@/view/vip/vipInfo.vue'),
      },
      // {
      //   path: '/vip-mch-type',
      //   name: 'vipMchType',
      //   meta: {
      //       title: '缴费名目',
      //   },
      //   component:  () => import('@/view/vip/vipMchType.vue'),
      // },
    ]
  }, // 会员管理已对
  {
    path: "/svip",
    name: "townVip",
    title: "乡镇管理",
    component: layout,
    children: [
      {
        path: '/vip-town-info',
        name: 'vipTownInfo',
        meta: {
          title: '乡镇居民',
        },
        component: () => import('@/view/townVip/vipTownInfo.vue'),
      },
      {
        path: '/vip-town-join',
        name: 'vipTownJoin',
        meta: {
          title: '参保居民',
        },
        component: () => import('@/view/townVip/vipTownJoin.vue'),
      },
      {
        path: '/vip-town-pay',
        name: 'vipTownPay',
        meta: {
          title: '乡镇缴费标准',
        },
        component: () => import('@/view/townVip/vipTownPay.vue'),
      },
      {
        path: '/town-reimburse',
        name: 'townReimburse',
        meta: {
          title: '居民报销信息',
        },
        component: () => import('@/view/townVip/townReimburse.vue'),
      },
      {
        path: '/reimburseWarning',
        name: 'reimburseWarning',
        meta: {
          title: '报销异常信息',
        },
        component: () => import('@/view/townVip/reimburseWarning.vue'),
      },
      {
        path: '/residentCard',
        name: 'residentCard',
        meta: {
          title: '居民银行卡',
        },
        component: () => import('@/view/townVip/residentCard.vue'),
      },
      // {
      //   path: '/vip-town-import',
      //   name: 'vipTownImport',
      //   meta: {
      //     title: '居民信息导入',
      //   },
      //   component: () => import('@/view/townVip/vipTownImport.vue'),
      // },
      // {
      //   path: '/town-pay-import',
      //   name: 'townPayImport',
      //   meta: {
      //       title: '缴费标准导入',
      //   },
      //   component:  () => import('@/view/townVip/townPayImport.vue'),
      // },

      // {
      //   path: '/reimburse-import',
      //   name: 'reimburseImport',
      //   meta: {
      //       title: '报销信息导入',
      //   },
      //   component:  () => import('@/view/townVip/reimburseImport.vue'),
      // },
    ]
  },
  //===营销=======   
  // {
  //   path: "/mktAct",
  //   name:"mktAct",
  //   title: "营销管理",
  //   component: layout,
  //    children: [
  //      {
  //       path: '/mkt-act-info',
  //       name: 'mktActInfo',
  //       meta: {
  //           title: '活动信息',
  //       },
  //       component:  () => import('@/view/mktAct/mktActInfo.vue'),
  //      },
  //     {
  //       path: "/add-mkt-act",
  //       name: "addMktAct",
  //       // hidden: true,
  //       meta: {
  //           title: '创建活动',
  //       },
  //       component: () => import('@/view/mktAct/addMktAct.vue'),
  //      },
  //      {
  //       path: '/vip-coupon',
  //       name: 'vipCoupon',
  //       meta: {
  //           title: '优惠券信息',
  //       },
  //       component:  () => import('@/view/mktAct/vipCoupon.vue'),
  //      },
  //     {
  //       path: '/coupon-give',
  //       name: 'couponGive',
  //       meta: {
  //           title: '优惠券发放',
  //       },
  //       component:  () => import('@/view/mktAct/couponGive.vue'),
  //      },
  //     {
  //       path: '/vip-coupon-pre',
  //       name: 'vipCouponPre',
  //       meta: {
  //           title: '预发放优惠券',
  //       },
  //       component:  () => import('@/view/mktAct/vipCouponPre.vue'),
  //     },
  //      {
  //       path: '/mkt-act-detail',
  //       name: 'mktActDetail',
  //       meta: {
  //           title: '营销活动-详细',
  //       },
  //       component:  () => import('@/view/mktAct/mktActDetail.vue'),
  //      },
  //        {
  //       path: "/add-mkt-act-detail",
  //       name: "addMktActDetail",
  //       hidden: true,
  //       meta: {
  //           title: '创建活动详细',
  //       },
  //       component: () => import('@/view/mktAct/addMktActDetail.vue'),
  //     },
  //      {
  //       path: '/mkt-act-cycle',
  //       name: 'mktActCycle',
  //       meta: {
  //           title: '营销活动-周期',
  //       },
  //       component:  () => import('@/view/mktAct/mktActCycle.vue'),
  //     },
  //   ]
  // },
  // {
  //   path: "/vipPoint",
  //   name:"vipPoint",
  //   title: "积分管理",
  //   component: layout,
  //   children: [
  //     {
  //       path: '/point-sort',
  //       name: 'pointSort',
  //       meta: {
  //           title: '积分排名',
  //       },
  //       component:  () => import('@/view/point/querySort.vue'),
  //     },
  //     {
  //       path: '/point-day',
  //       name: 'dayPoint',
  //       meta: {
  //           title: '每日积分',
  //       },
  //       component:  () => import('@/view/point/dayPoint.vue'),
  //     },
  //     {
  //       path: '/point-edit',
  //       name: 'pointEdit',
  //       meta: {
  //           title: '积分调整',
  //       },
  //       component:  () => import('@/view/point/editPoint.vue'),
  //     },
  //     {
  //       path: '/jsl-import',
  //       name: 'jslImport',
  //       meta: {
  //           title: '金丝利导入',
  //       },
  //       component:  () => import('@/view/point/jslImport.vue'),
  //     },
  //   ]
  // },
]

// 导出路由
const router = createRouter({
  history: createWebHashHistory('propay-admin'),
  routes
});

export default router;
