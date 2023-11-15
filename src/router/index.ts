import { createRouter, createWebHashHistory } from 'vue-router'
import layout from '@/components/layout/index.vue'

const VERSION = import.meta.env.VITE_APP_BASE_VERSION
export const sysName = VERSION == '1' ? "公路集团管理后台" : "商管平台"
export const moduleIds = ['acqManage', 'vipInfo', 'adminSys']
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
        component: () => import(VERSION == '1' ? '@/view/HomeHighWay.vue' : '@/view/HomeYXH.vue'),
      },
    ]
  },
  {
    path: "/login",
    name: "login",
    hidden: true,
    component: () => import(VERSION == '1' ? '@/view/loginHighWay.vue' : '@/view/loginYXH.vue'),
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
        path: '/vip-depart',
        name: 'vipDepart',
        meta: {
          title: '部门管理',
        },
        component: () => import('@/view/base/vipDepart.vue'),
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
      {
        path: "/paramsManage",
        name: "paramsManage",
        meta: {
          title: '参数管理',
        },
        component: () => import('@/view/base/paramsManage.vue'),
      },
    ]
  },
  // 商城管理
  {
    path: "/shopGoods",
    name: "shopGoods",
    title: "商城管理",
    component: layout,
    children: [
      {
        path: '/goodType',
        name: 'goodType',
        meta: {
          title: '商品类型',
        },
        component: () => import('@/view/shopManage/goodType.vue'),
      },
      {
        path: '/goodSpecs',
        name: 'goodSpecs',
        meta: {
          title: '商品规格',
        },
        component: () => import('@/view/shopManage/goodSpecs.vue'),
      },
      {
        path: '/goods',
        name: 'goods',
        meta: {
          title: '商品管理',
        },
        component: () => import('@/view/shopManage/goods.vue'),
      },
      {
        path: '/goodStock',
        name: 'goodStock',
        meta: {
          title: '商品库存',
        },
        component: () => import('@/view/shopManage/goodStock.vue'),
      },
      {
        path: '/address',
        name: 'address',
        meta: {
          title: '收货地址',
        },
        component: () => import('@/view/shopManage/address.vue'),
      },
      {
        path: '/cart',
        name: 'cart',
        meta: {
          title: '购物车',
        },
        component: () => import('@/view/shopManage/cart.vue'),
      },
      {
        path: '/goodOrder',
        name: 'goodOrder',
        meta: {
          title: '订单管理',
        },
        component: () => import('@/view/shopManage/goodOrder.vue'),
      }
    ]
  },
  // 账户参数
  {
    path: "/acc-params",
    name: "accParams",
    title: "账户管理",
    component: layout,
    children: [
      {
        path: '/sys-issuBank',
        name: 'sysIssuBank',
        meta: {
          title: '机构钱包',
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
          title: '机构账户类型',
        },
        component: () => import('@/view/accParams/sysIssuAccType.vue'),
      },
      {
        path: '/sys-paySequence',
        name: 'sysPaySequence',
        meta: {
          title: '支付顺序',
        },
        component: () => import('@/view/accParams/sysPaySequence.vue'),
      },
      {
        path: '/sys-bank',
        name: 'sysBank',
        meta: {
          title: '资金管理渠道',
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
  // 钱包管理
  {
    path: "/acc-manage",
    name: "accManage",
    title: "账户管理",
    component: layout,
    children: [
      {
        path: '/user-walletInfo',
        name: 'userWalletInfo',
        meta: {
          title: '用户钱包',
        },
        component: () => import('@/view/accManage/userWalletInfo.vue'),
      },
      {
        path: '/walletBalance',
        name: 'walletBalance',
        meta: {
          title: '钱包余额',
        },
        component: () => import('@/view/accManage/walletBalance.vue'),
      },
      {
        path: '/user-account',
        name: 'userAccount',
        meta: {
          title: '账户资金',
        },
        component: () => import('@/view/accManage/userAccount.vue'),
      },
      {
        path: '/trans',
        name: 'trans',
        meta: {
          title: '钱包交易',
        },
        component: () => import('@/view/accManage/trans.vue'),
      },
      {
        path: '/trans-acc',
        name: 'transAcc',
        meta: {
          title: '交易流水',
        },
        component: () => import('@/view/accManage/transAcc.vue'),
      },
      {
        path: '/trans-accLock',
        name: 'transAccLock',
        meta: {
          title: '锁定流水',
        },
        component: () => import('@/view/accManage/transAccLock.vue'),
      },
      {
        path: '/user-walletChg',
        name: 'walletChg',
        meta: {
          title: '资金管理',
        },
        component: () => import('@/view/accManage/userWalletChg.vue'),
      },
      {
        path: '/walletBillChk',
        name: 'walletBillChk',
        meta: {
          title: '钱包充值审核',
        },
        component: () => import('@/view/accManage/walletBillChk.vue'),
      },
      // {
      //   path: '/user-walletTotal',
      //   name: 'userWalletTotal',
      //   meta: {
      //     title: '资金统计',
      //   },
      //   component: () => import('@/view/accManage/userWalletTotal.vue'),
      // },
      {
        path: '/charge-records',
        name: 'chargeRecords',
        meta: {
          title: '充值记录',
        },
        component: () => import('@/view/accManage/chargeRecords.vue'),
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
      // {
      //   path: '/vip-carOperating',
      //   name: 'vipCarOperating',
      //   meta: {
      //     title: '营运车辆',
      //   },
      //   component: () => import('@/view/vip/vipCarOperating.vue'),
      // },
      // {
      //   path: '/vip-car',
      //   name: 'vipCar',
      //   meta: {
      //     title: '会员车辆',
      //   },
      //   component: () => import('@/view/vip/vipCar.vue'),
      // },
    ]
  },

  // 系统公告
  {
    path: "/vipInfo",
    name: "sysBase",
    title: "系统公告",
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
        path: '/sys-menu',
        name: 'sysMenu',
        meta: {
          title: '菜单管理',
        },
        component: () => import('@/view/vipInfo/sysMenu.vue'),
      },

      {
        path: '/sys-img',
        name: 'sysImg',
        meta: {
          title: '轮播图',
        },
        component: () => import('@/view/vipInfo/sysImg.vue'),
      },
      // {
      //   path: '/company-img',
      //   name: 'companyImg',
      //   meta: {
      //     title: '公司简介',
      //   },
      //   component: () => import('@/view/vipInfo/companyImg.vue'),
      // },
    ]
  },
  // 党员管理
  {
    path: "/partyManage",
    name: "partyManage",
    title: "党员管理",
    component: layout,
    children: [
      {
        path: '/party-question',
        name: 'partyQuestion',
        meta: {
          title: '题库管理',
        },
        component: () => import('@/view/vip/partyQuestion.vue'),
      },
      {
        path: '/party-questionCycle',
        name: 'partyQuestionCycle',
        meta: {
          title: '周期控制',
        },
        component: () => import('@/view/vip/partyQuestionCycle.vue'),
      },
      {
        path: '/answer-question',
        name: 'answerQuestion',
        meta: {
          title: '答题汇总',
        },
        component: () => import('@/view/vip/answerQuestion.vue'),
      },
      {
        path: '/answerAvary',
        name: 'answerAvary',
        meta: {
          title: '答题管理',
        },
        component: () => import('@/view/vip/answerAvary.vue'),
      },
    ]
  },
  // 救援管理
  {
    path: "/rescueManage",
    name: "rescueManage",
    title: "救援管理",
    component: layout,
    children: [
      {
        path: '/OneClick-Rescue',
        name: 'OneClickRescue',
        meta: {
          title: '一键救援',
        },
        component: () => import('@/view/vip/OneClickRescue.vue'),
      },
    ]
  },
  // 食堂管理
  {
    path: "/CanteenManage",
    name: "CanteenManage",
    title: "食堂管理",
    component: layout,
    children: [
      {
        path: '/sys-canteen',
        name: 'sysCanteen',
        meta: {
          title: '食堂信息',
        },
        component: () => import('@/view/vipInfo/sysCanteen.vue'),
      },
      {
        path: '/sys-menu-file',
        name: 'sysMenuFile',
        meta: {
          title: '每周菜谱',
        },
        component: () => import('@/view/vipInfo/sysMenuFile.vue'),
      },
      {
        path: '/canteenSup',
        name: 'canteenSup',
        meta: {
          title: '食堂商超',
        },
        component: () => import('@/view/vipInfo/canteenSup.vue'),
      },
      {
        path: '/canteen-order',
        name: 'canteenOrder',
        meta: {
          title: '订单汇总',
        },
        component: () => import('@/view/canteenManage/canteenOrder.vue'),
      },
      {
        path: '/affair-card-sum',
        name: 'affairCardSum',
        meta: {
          title: '公务卡汇总',
        },
        component: () => import('@/view/canteenManage/affairCardSum.vue'),
      },
    ]
  },
  // 基础资料
  {
    path: "/basicData",
    name: "basicData",
    title: "基础资料",
    component: layout,
    children: [
      {
        path: '/scenic-spot',
        name: 'scenicSpot',
        meta: {
          title: '风景区',
        },
        component: () => import('@/view/vipInfo/scenicSpot.vue'),
      },
      {
        path: '/car-park',
        name: 'carPark',
        meta: {
          title: '停车场',
        },
        component: () => import('@/view/vipInfo/carPark.vue'),
      },
      {
        path: '/service-info',
        name: 'serviceInfo',
        meta: {
          title: '服务区信息',
        },
        component: () => import('@/view/vipInfo/serviceInfo.vue'),
      },
      {
        path: '/station-info',
        name: 'stationInfo',
        meta: {
          title: '站点信息',
        },
        component: () => import('@/view/vipInfo/stationInfo.vue'),
      },
    ]
  },
  // 月票管理
  {
    path: "/mTicketManage",
    name: "mTicketManage",
    title: "月票管理",
    component: layout,
    children: [
      {
        path: '/monthlyTApplly',
        name: 'monthlyTApplly',
        meta: {
          title: '月票申请',
        },
        component: () => import('@/view/vipInfo/monthlyTicketApplly.vue'),
      },
      {
        path: '/carManage',
        name: 'carManage',
        meta: {
          title: '车辆管理',
        },
        component: () => import('@/view/vipInfo/carManage.vue'),
      },
      {
        path: '/tPrice',
        name: 'tPrice',
        meta: {
          title: '月票单价',
        },
        component: () => import('@/view/vipInfo/tPrice.vue'),
      }
    ]
  },
  // 营销管理
  {
    path: "/mktAct",
    name: "mktAct",
    title: "营销管理",
    component: layout,
    children: [
      {
        path: '/mkt-act-info',
        name: 'mktActInfo',
        meta: {
          title: '营销活动',
        },
        component: () => import('@/view/mktAct/mktActInfo.vue'),
      },
      {
        path: '/mkt-act-detail',
        name: 'mktActDetail',
        meta: {
          title: '活动详情',
        },
        component: () => import('@/view/mktAct/mktActDetail.vue'),
      },
      {
        path: '/mkt-act-cycle',
        name: 'mktActCycle',
        meta: {
          title: '营销活动-周期',
        },
        component: () => import('@/view/mktAct/mktActCycle.vue'),
      },
      {
        path: '/mkt-order',
        name: 'mktOrder',
        meta: {
          title: '营销订单',
        },
        component: () => import('@/view/mktAct/mktOrder.vue'),
      },
      {
        path: '/mkt-act-type',
        name: 'mktActType',
        meta: {
          title: '活动类型管理',
        },
        component: () => import('@/view/mktAct/mktActType.vue'),
      },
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
        path: '/indexFlow',
        name: 'indexFlow',
        meta: {
          title: '操作流程',
        },
        component: () => import('@/view/merchant/indexFlow.vue'),
      },
      {
        path: '/batchManage',
        name: 'batchManage',
        meta: {
          title: '班次管理',
        },
        component: () => import('@/view/merchant/batchManage.vue'),
      },
      {
        path: '/landManage',
        name: 'landManage',
        meta: {
          title: '车道管理',
        },
        component: () => import('@/view/merchant/landManage.vue'),
      },
      {
        path: '/mch-app',
        name: 'mchApp',
        meta: {
          title: '商户应用',
        },
        component: () => import('@/view/merchant/mchApp.vue'),
      },
      {
        path: '/fee-Type',
        name: 'feeType',
        meta: {
          title: '缴费类型',
        },
        component: () => import('@/view/merchant/feeType.vue'),
      },
      {
        path: '/mch-pay',
        name: 'mchPay',
        meta: {
          title: '收单商户',
        },
        component: () => import('@/view/merchant/mchPay.vue'),
      },
      {
        path: '/shop',
        name: 'shop',
        meta: {
          title: '门店管理',
        },
        component: () => import('@/view/merchant/shop.vue'),
      },
      {
        path: '/posInfo',
        name: 'posInfo',
        meta: {
          title: '终端管理',
        },
        component: () => import('@/view/merchant/posInfo.vue'),
      },
      {
        path: '/posTeller',
        name: 'posTeller',
        meta: {
          title: '终端操作员',
        },
        component: () => import('@/view/merchant/posTeller.vue'),
      },
      {
        path: '/qrcode-params',
        name: 'qrcodeParams',
        meta: {
          title: '二维码参数',
        },
        component: () => import('@/view/merchant/qrcodeParams.vue'),
      },
      {
        path: '/qrcode-url',
        name: 'qrcodeUrl',
        meta: {
          title: '二维码类型',
        },
        component: () => import('@/view/merchant/qrcodeUrl.vue'),
      },
      {
        path: '/qrcode-info',
        name: 'qrcodeInfo',
        meta: {
          title: '二维码信息',
        },
        component: () => import('@/view/merchant/qrcodeInfo.vue'),
      },
      {
        path: '/print-device',
        name: 'printDevice',
        meta: {
          title: '语音播报设备',
        },
        component: () => import('@/view/merchant/printDevice.vue'),
      },
      {
        path: '/entryManage',
        name: 'entryManage',
        meta: {
          title: '入站口管理',
        },
        component: () => import('@/view/merchant/entryManage.vue'),
      },
      {
        path: '/channel',
        name: 'channel',
        meta: {
          title: '设备渠道管理',
        },
        component: () => import('@/view/merchant/channel.vue'),
      }
    ]
  },
  // 收单管理
  {
    path: "/order",
    name: "order",
    title: "订单管理",
    component: layout,
    children: [
      {
        path: '/orders',
        name: 'orders',
        meta: {
          title: '当日交易',
        },
        component: () => import('@/view/order/orders.vue'),
      },
      // {
      //   path: '/orders-his',
      //   name: 'ordersHis',
      //   meta: {
      //     title: '历史交易',
      //   },
      //   component: () => import('@/view/order/ordersHis.vue'),
      // },
      {
        path: '/ordersWeek',
        name: 'ordersWeek',
        meta: {
          title: '周历史交易',
        },
        component: () => import('@/view/order/ordersWeek.vue'),
      },
      {
        path: '/ordersMonth',
        name: 'ordersMonth',
        meta: {
          title: '月历史交易',
        },
        component: () => import('@/view/order/ordersMonth.vue'),
      },
      {
        path: '/ordersYear',
        name: 'ordersYear',
        meta: {
          title: '年历史交易',
        },
        component: () => import('@/view/order/ordersYear.vue'),
      },
      {
        path: '/refund-audit',
        name: 'refundAudit',
        meta: {
          title: '退款审核',
        },
        component: () => import('@/view/order/refundAudit.vue'),
      },
      {
        path: '/invoiceOrder',
        name: 'invoiceOrder',
        meta: {
          title: '发票订单',
        },
        component: () => import('@/view/order/invoiceOrder.vue'),
      },
      {
        path: '/invoiceOrderHis',
        name: 'invoiceOrderHis',
        meta: {
          title: '历史发票订单',
        },
        component: () => import('@/view/order/invoiceOrderHis.vue'),
      },
    ]
  },
  // 汇总管理
  {
    path: "/sumManage",
    name: "sumManage",
    title: "汇总管理",
    component: layout,
    children: [
      {
        path: '/ShopSum',
        name: 'ShopSum',
        meta: {
          title: '站点汇总',
        },
        component: () => import('@/view/sumManage/ShopSum.vue'),
      },
      {
        path: '/shiftSum',
        name: 'shiftSum',
        meta: {
          title: '班次汇总',
        },
        component: () => import('@/view/sumManage/shiftSum.vue'),
      },
      {
        path: '/storeTerminalSum',
        name: 'storeTerminalSum',
        meta: {
          title: '站点终端汇总',
        },
        component: () => import('@/view/sumManage/storeTerminalSum.vue'),
      },
      {
        path: '/PosTellerSum',
        name: 'PosTellerSum',
        meta: {
          title: '站点操作员汇总',
        },
        component: () => import('@/view/sumManage/PosTellerSum.vue'),
      },
      {
        path: '/ByPosTellerSum',
        name: 'ByPosTellerSum',
        meta: {
          title: '终端操作员汇总',
        },
        component: () => import('@/view/sumManage/ByPosTellerSum.vue'),
      },
      {
        path: '/TellershiftSum',
        name: 'TellershiftSum',
        meta: {
          title: '操作员班次汇总',
        },
        component: () => import('@/view/sumManage/TellershiftSum.vue'),
      },
      {
        path: '/ShopPosStationSum',
        name: 'ShopPosStationSum',
        meta: {
          title: '站点终端操作员班次汇总',
        },
        component: () => import('@/view/sumManage/ShopPosStationSum.vue'),
      },
      {
        path: '/transSummary',
        name: 'transSummary',
        meta: {
          title: '交易汇总',
        },
        component: () => import('@/view/sumManage/transSummary.vue'),
      },
      {
        path: '/payTypeSum',
        name: 'payTypeSum',
        meta: {
          title: '支付方式汇总',
        },
        component: () => import('@/view/sumManage/payTypeSum.vue'),
      },
    ]
  },
  // 对账管理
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
  // 账户管理
  {
    path: "/account-manage",
    name: "accountManage",
    title: "账户管理",
    component: layout,
    children: [
      {
        path: '/acc-personal-charge',
        name: 'accPersonalCharge',
        meta: {
          title: '个人充值报表',
        },
        component: () => import('@/view/accountManage/accPersonalCharge.vue'),
      },
      {
        path: '/acc-personal-ledger',
        name: 'accPersonalLedger',
        meta: {
          title: '个人账户总账',
        },
        component: () => import('@/view/accountManage/accPersonalLedger.vue'),
      },
      {
        path: '/accHis-per-ledger',
        name: 'accHisPerLedger',
        meta: {
          title: '个人历史总账',
        },
        component: () => import('@/view/accountManage/accHisPerLedger.vue'),
      },
      {
        path: '/accRptCompany-ledger',
        name: 'accRptComLedger',
        meta: {
          title: '企业历史总账',
        },
        component: () => import('@/view/accountManage/accRptCompanyLedger.vue'),
      },
      {
        path: '/acc-clear-ledger',
        name: 'accClearLedger',
        meta: {
          title: '账户总账',
        },
        component: () => import('@/view/accountManage/accClearLedger.vue'),
      },
      {
        path: '/acc-hisClear-ledger',
        name: 'accHisClearLedger',
        meta: {
          title: '历史总账',
        },
        component: () => import('@/view/accountManage/accHisClearLedger.vue'),
      },

      {
        path: '/accHis-trans',
        name: 'accHisTrans',
        meta: {
          title: '历史交易',
        },
        component: () => import('@/view/accountManage/accHisTrans.vue'),
      },
      {
        path: '/acc-his-acc',
        name: 'accHisTransAcc',
        meta: {
          title: '历史帐户流水',
        },
        component: () => import('@/view/accountManage/accHisTransAcc.vue'),
      },
      {
        path: '/acc-his-accLock',
        name: 'accHisTransAccLock',
        meta: {
          title: '历史帐户锁定流水',
        },
        component: () => import('@/view/accountManage/accHisTransAccLock.vue'),
      },
      {
        path: '/accRptCompany-bill',
        name: 'accRptComBill',
        meta: {
          title: '企业账单',
        },
        component: () => import('@/view/accountManage/accRptCompanyBill.vue'),
      },
      {
        path: '/accRptPersonal-clear',
        name: 'accRptPerClear',
        meta: {
          title: '私车清算',
        },
        component: () => import('@/view/accountManage/accRptPersonalClear.vue'),
      },
      {
        path: '/accRptMch-settle',
        name: 'accRptMchSettle',
        meta: {
          title: '商户结算信息',
        },
        component: () => import('@/view/accountManage/accRptMchSettle.vue'),
      },

      {
        path: '/acc-merInfo',
        name: 'accMerInfo',
        meta: {
          title: '认证商户信息',
        },
        component: () => import('@/view/accountManage/accMerInfo.vue'),
      },
      {
        path: '/acc-merOrder',
        name: 'accMerOrder',
        meta: {
          title: '二清商户订单',
        },
        component: () => import('@/view/accountManage/accMerOrder.vue'),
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
