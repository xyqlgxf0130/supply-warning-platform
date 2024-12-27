//会员类型
export const vipType = [
  { value: '1', label: '支付宝', color: 'blue' },
  { value: '2', label: '微信公众号', color: 'green' },
  { value: '3', label: '微信小程序', color: 'green' },
  { value: '4', label: '云闪付', color: 'red' },
  { value: '5', label: 'pos支付', color: 'orange' },
  { value: '6', label: '农行掌银', color: 'pink' },
]

//会员状态
export const vipStatus = [
  { value: '1', label: '正常', color: 'green' },
  { value: '2', label: '停用', color: 'gray' },
]

//会员车辆类型
export const carType = [
  { value: '1', label: '私家车', color: 'green' },
  { value: '2', label: '营运车辆', color: 'gray' },
]

//车牌颜色
export const plateType = [
  { value: '0', label: '蓝色', color: 'blue' },
  { value: '1', label: '黄色', color: 'orange' },
  { value: '2', label: '黑色', color: 'blank' },
  { value: '3', label: '白色', color: 'blue' },
  { value: '4', label: '渐变绿色', color: 'green' },
  { value: '5', label: '黄绿双拼色', color: 'orange' },
  { value: '6', label: '蓝白渐变色', color: 'blue' },
  { value: '9', label: '未确定', color: 'blue' },
  { value: '11', label: '绿色', color: 'green' },
  { value: '12', label: '红色', color: 'red' },
]

//车类型
export const carTypeList = [
  { value: '1', label: '小型车', color: 'blue' },
  { value: '2', label: '大型车', color: 'green' },
  // { value: '3', label: '私家车', color: 'gray' },
]

export const PlateInfo = [
  { value: '0', label: '蓝色' },
  { value: '1', label: '黄色' },
  { value: '2', label: '黑色' },
  { value: '3', label: '白色' },
  { value: '4', label: '渐变绿色' },
  { value: '5', label: '黄绿双拼色' },
  { value: '6', label: '蓝白渐变色' },
  { value: '9', label: '未确定' },
  { value: '11', label: '绿色' },
  { value: '12', label: '红色' },
]

export const entryVehicleClass = [
  { value: '0', label: '未确定' },
  { value: '1', label: '一型客车' },
  { value: '2', label: '二型客车' },
  { value: '3', label: '三型客车' },
  { value: '4', label: '四型客车' },
  { value: '11', label: '一型货车' },
  { value: '12', label: '二型货车' },
  { value: '13', label: '三型货车' },
  { value: '14', label: '四型货车' },
  { value: '15', label: '五型货车' },
  { value: '16', label: '六型货车' },
  { value: '21', label: '一型专项作业车' },
  { value: '22', label: '二型专项作业车' },
  { value: '23', label: '三型专项作业车' },
  { value: '24', label: '四型专项作业车' },
  { value: '25', label: '五型专项作业车' },
  { value: '26', label: '六型专项作业车' },
]

export const payMethodList = [
  { value: '0', label: '现金' },
  { value: '16', label: '线上支付' },
]

export const ticketType = [
  { value: '0', label: '未开票' },
  { value: '1', label: '已开票' },
]

export const statusList = [
  { value: '1', label: '线上支付发送' },
  { value: '2', label: '现金支付发送' },
  { value: '3', label: '未匹配发送' },
  { value: '4', label: '待推送' },
  { value: '5', label: '待审核' },
  { value: '6', label: '审核不通过' },
  { value: '7', label: '作废' },
]

export const invoiceCheckFlag = [
  { value: '1', label: '无需处理' },
  { value: '2', label: '待处理' },
  { value: '3', label: '已处理' },

]

//钱包类型
export const moneyTypes = [
  { value: '1', label: '个人钱包', color: 'green' },
  { value: '2', label: '企业钱包', color: 'blue' },
]

//账户状态
export const accStatus = [
  { value: 'S', label: '正常', color: 'green' },
  { value: 'F', label: '停用', color: 'gray' },
]

//券类型
export const couponsType = [
  { value: "1", label: '优惠券', color: 'green' },
  { value: "2", label: '礼品券', color: 'gray' },
  { value: "3", label: '折扣券', color: 'blue' },
  { value: "4", label: '计次券', color: 'pink' },
]

//券状态
export const couponsStatus = [
  { value: "O", label: '初始', color: '' },
  { value: "R", label: '发券中', color: 'green' },
  { value: "T", label: '交易中', color: '' },
  { value: "S", label: '成功', color: 'green' },
  { value: "N", label: '未知', color: 'gray' },
  { value: "U", label: '未知', color: 'gray' },
  { value: "E", label: '失败', color: 'red' },
  { value: "C", label: '订单关闭', color: 'gray' },
  { value: "CK", label: '已核销', color: 'green' },
  { value: "P", label: '退款中', color: 'orange' },
  { value: "F", label: '被禁止', color: 'red' },
]

//券类型
export const sendStatuss = [
  { value: "1", label: '发放成功', color: 'green' },
  { value: "2", label: '发放失败', color: 'red' },
]

//保险代理状态
export const InsuranceCouponStatus = [
  { value: "T", label: '待复核', color: 'blue' },
  { value: "S", label: '待付款', color: 'blue' },
  { value: "E", label: '付款失败', color: 'red' },
  { value: "C", label: '关闭', color: 'gray' },
  { value: "CK", label: '付款成功', color: 'green' },
]

//保险代理汇总状态
export const InsuranceSumStatus = [
  { value: "T", label: '待复核', color: '' },
  { value: "S", label: '复核成功', color: 'green' },
  { value: "C", label: '复核回滚', color: 'red' },
  { value: "R", label: '回执完成', color: 'green' },
]

//券的适用状态
export const useSubFlagType = [
  { value: 'F', label: '仅限本机构', color: 'green' },
  { value: 'Y', label: '适用下属机构', color: 'gray' },
]

//是否支持活动叠加
export const useMultiFlagType = [
  { value: 'Y', label: '是', color: 'green' },
  { value: 'N', label: '否', color: 'gray' },
]

//是否消耗积分
export const usePointsType = [
  { value: '1', label: '是', color: 'green' },
  { value: '0', label: '否', color: 'gray' },
]

//发票状态
export const invoiceStatus = [
  { value: '0', label: '未开票', color: 'green' },
  { value: '1', label: '开票中', color: 'gray' },
  { value: '2', label: '开票失败', color: 'red' },
  { value: '3', label: '开票成功', color: 'blue' },
]

//企业类型
export const enterpriseType = [
  { value: 1, label: '企业', color: 'green' },
  { value: 2, label: '个人', color: 'gray' },
]

//pos机激活状态
export const posStatus = [
  { value: '1', label: '初始', color: '' },
  { value: '2', label: '有效', color: 'green' },
  { value: '3', label: '无效', color: 'red' },
]

//渠道类型
export const channelType = [
  { value: 'cups', label: '银联商户' },
  { value: 'o2o', label: 'o2o商户' },
]

//语音播报渠道
export const deviceChannelTypes = [
  { value: 'ZHIWANG', label: '智网' },
  { value: 'MOTT', label: 'MOTT' },
]

export const printMethodList = [
  { value: 'print', label: '打印', color: 'green' },
  { value: 'notify', label: '播报' },
]

export const printTemplates = [
  { value: '1', label: '招行模板', color: 'red' },
  { value: '2', label: '加油站' },
]

export const carPropertiesList = [
  { value: '1', label: '公交车' },
  { value: '2', label: '单位车' },
  { value: '3', label: '私家车' },
  { value: '4', label: '营运车' },
]


export const carPayType = [
  { value: "3", label: "微信" },
  { value: "101", label: "公对公" },
  { value: "102", label: "免票" },
]

// 商户是不是默认商户
export const shopIsDefault = [
  { value: "0", label: '否', color: '' },
  { value: "1", label: '是', color: 'green' },
]

// 默认地址
export const addressDefault = [
  { value: 0, label: '否', color: 'red' },
  { value: 1, label: '是', color: 'green' },
]

// 银行是不是默认商户
export const bankDefault = [
  { value: "2", label: '否', color: '' },
  { value: "1", label: '是', color: 'green' },
]

export const carTypeMap = [
  { value: "1", label: '月票车辆', color: 'green' },
  { value: "2", label: '普通车辆', },
  { value: "3", label: '内部车辆', color: 'orange' },
]

export const carTypeMap1 = [
  { value: "1", label: '月票车辆', color: 'green' },
  { value: "3", label: '内部车辆', color: 'orange' },
]


//法人有效证件种类
export const certType = [
  { value: '1', label: '身份证' },
  { value: '2', label: '其他证件' }
]

//该商户交易信息是否放入到异步队列中
export const asyncQueueType = [
  { value: '0', label: '不放队列' },
  { value: '1', label: '放入队列' }
]

//商户终端验证标志
export const macFlagType = [
  { value: '0', label: '不验证' },
  { value: '1', label: '验证' }
]

//签名类型
export const signType = [
  { value: '1', label: 'MD5' }
]


//车辆状态
export const tCarType = [
  { value: '0', label: '初审', color: 'blue' },
  { value: '1', label: '正常', color: 'green' },
  { value: '2', label: '解绑', color: 'red' },
  { value: '3', label: '复审', color: 'blue' }
]

//启用状态
export const openType = [
  { value: '1', label: '启用', color: 'green', active: true },
  { value: '2', label: '禁用', color: 'red' }
]

// 处理状态
export const handleType = [
  { value: '1', label: '未处理', color: 'red', },
  { value: '2', label: '已处理', color: 'blue', active: true }
]

//上传图片图片类型
export const upimgType = [
  { value: '1', label: '首页静态图（710px*120px）' },
  { value: '2', label: '个人静态图（710px*160px）' },
  { value: '3', label: '首页轮播图（710px*240px）' },
  { value: '4', label: '个人轮播图（710px*160px）' }
]

//公司简介图片类型
export const imgType = [
  { value: '1', label: '联系我们' },
  { value: '2', label: '公司简介' }
]

//子母站
export const gradeStatus = [
  { value: '1', label: '母站', color: 'green' },
  { value: '2', label: '子站', color: 'red' }
]

//站点类型
export const stationTypes = [
  { value: '1', label: '油站', color: 'blue' },
  { value: '2', label: '充电站', color: 'green' },
  { value: '3', label: '无感加油', color: 'red' },
]



//油品类型
export const oilType = [
  { value: '0#', label: '0#', color: 'green' },
  { value: '92#', label: '92#', color: 'red' },
  { value: '95#', label: '95#', color: 'blue' },
  { value: '98#', label: '98#', color: 'gray' }
]

//站点建筑
export const orgBuildType = [
  { value: 'car', label: 'car', color: 'green' },
  { value: 'eat', label: 'eat', color: 'green' },
  { value: 'oil', label: 'oil', color: 'green' },
  { value: 'park', label: 'park', color: 'green' },
  { value: 'wc', label: 'wc', color: 'green' },
  { value: 'shop', label: 'shop', color: 'green' }
]

export const vipstatus = [
  { value: '1', label: '初始', color: 'blue' },
  { value: '2', label: '正常', color: 'green' },
  { value: '3', label: '停用', color: 'red' },
  { value: '4', label: '注销', color: 'gray' },
]

//参保居民状态
export const statusJoinType = [
  { value: '1', label: '正常', color: 'green' },
  { value: '2', label: '过期', color: 'red' },
]

export const isAutos = [
  { value: '1', label: '生成', color: 'green' },
  { value: '2', label: '不生成', color: 'red' },
]

//交易类型
export const txnTypes = [
  { value: '31', label: '银行卡', color: 'cyan' },
  { value: '32', label: '商户主扫', color: 'green' },
  { value: '33', label: '商户被扫', color: 'blue' },
  { value: '34', label: '二码合一', color: 'pink' },
  { value: '35', label: '网通消费', color: 'yellow' },
  { value: '40', label: '撤销订单', color: 'red' },
  { value: '60', label: '退款', color: 'red' },
]

// 支付方式
export const paySubTypes = [
  { value: '01', label: '支付宝扫码', color: 'blue' },
  { value: '02', label: '小程序扫码', color: 'green' },
  { value: '03', label: 'pos刷卡', color: 'green' },
  { value: '04', label: 'pos主动扫码微信', color: 'green' },
  { value: '05', label: 'pos主动扫码支付宝', color: 'green' },
  { value: '06', label: '微信小程序', color: 'green' },
]

//对账类型
export const chkFlags = [
  { value: '0', label: '未对账', color: 'purple' },
  { value: '1', label: '对账成功', color: 'green' },
  { value: '2', label: '长款', color: 'orange' },
  { value: '3', label: '短款', color: 'blue' },
  { value: '4', label: '错账', color: 'red' },
]

//报销类型
export const voidFlags = [
  { value: '0', label: '初始' },
  { value: '1', label: '通过' },
  { value: '2', label: '作废', color: 'red' },
  { value: '3', label: '放款中' },
  { value: '4', label: '放款完成', color: 'green' },
  { value: '5', label: '放款异常', color: 'orange' },
]

//账户类型
export const accTypes = [
  { value: '0', label: '基本存款账户' },
  { value: '1', label: '辅助存后账户' },
  { value: '2', label: '专用存款账户' },
  { value: '3', label: '一般存款账户' },
  { value: '4', label: '个人支票户' },
  { value: '5', label: '可透支户' },
  { value: '6', label: '临时存款账户' },
  { value: '7', label: '注册验资临时存款户' },
  { value: '8', label: '保证金户' },
]

//账户状态
export const accStss = [
  { value: '0', label: '正常' },
  { value: '1', label: '全封' },
  { value: '2', label: '只收不付' },
  { value: '3', label: '部分冻结' },
  { value: '4', label: '销户' },
]

export const othBankFlags = [
  { value: '0', label: '本行' },
  { value: '1', label: '他行' },
]

export const statuss = [
  { value: '1', label: '待付款', color: 'blue' },
  { value: '2', label: '已付款', color: 'green' },
]

export const partyQuesStatus = [
  { value: '1', label: '待处理', color: 'blue' },
  { value: '2', label: '已处理', color: 'red' },
  { value: '3', label: '已过期', color: 'green' },
]

export const isPayList = [
  { value: '1', label: '不续费', color: 'red' },
  { value: '2', label: '续费', color: 'blue' },
]

//党员类型
export const isPartys = [
  { value: '党员', label: '党员', color: 'blue' },
  { value: '非党员', label: '非党员', color: 'red' },
]

export const sysBankstatus = [
  { value: 'S', label: '正常', color: 'green' },
  { value: 'F', label: '禁止', color: 'red' },
]

export const balanceDirs = [
  { value: 0, label: '不计入账务平衡检查' },
  { value: 1, label: '充值' },
  { value: -1, label: '消费' },
]

export const clearFlags = [
  { value: '0', label: '延迟清算' },
  { value: '1', label: '立即清算' },
]

export const billFlags = [
  { value: '0', label: '非账单交易' },
  { value: '1', label: '账单交易' },
]


//流水交易类型
export const accTxnType = [
  { value: '1', label: '充值' },
  { value: '2', label: '消费' },
  { value: '3', label: '提现' },
  { value: '4', label: '退款' },
  { value: '5', label: '预授权' },
  { value: '6', label: '预授权取消' },
  { value: '7', label: '预授权完成' },
  { value: '8', label: '开户' },
]

export const accProperty = [
  { value: '1', label: '储值' },
  { value: '2', label: '返利' },
  { value: '3', label: '押金' }
]

export const accSeries = [
  { value: '1', label: '主账户' },
  { value: '2', label: '礼品卡' },
  { value: '3', label: '押金' }
]

export const carProperty = [
  { value: '1', label: '私车' },
  { value: '2', label: '公车' }
]

export const transStatus = [
  { value: 'O', label: '初始', color: 'purple' },
  { value: 'S', label: '成功', color: 'green' },
  { value: 'T', label: '处理中' },
  { value: 'C', label: '取消', color: 'orange' },
  { value: 'CK', label: '核销' }
]

export const cashFlag = [
  { value: '1', label: '可提现' },
  { value: '0', label: '不可提现' }
]

export const openSign = [
  { value: '0', label: '用户（买家）开户' },
  { value: '1', label: '商户（卖家）开户' },
]

export const openTypes = [
  { value: '0', label: '个人开户' },
  { value: '1', label: '企业开户' },
]

export const certTypes = [
  { value: '0', label: '身份证' },
  { value: '1', label: '营业执照号' },
]

export const merstatus = [
  { value: 'T', label: '开户待打款' },
  { value: 'S', label: '正常' },
  { value: 'F', label: '销户' },
  { value: 'OP', label: '开户中' },
  { value: 'UP', label: '修改信息中' },
]

export const transstatus = [
  { value: 'T', label: '交易中' },
  { value: 'S', label: '交易成功', color: 'green' },
  { value: 'E', label: '交易失败', color: 'red' },
  { value: 'C', label: '交易关闭', color: 'gray' },
  { value: 'N', label: '未知状态', color: 'gray' },
  { value: 'F', label: '转入退款', color: 'green' },
]

export const clearStatus = [
  { value: 'T', label: '清算中' },
  { value: 'S', label: '清算成功', color: 'green' },
  { value: 'O', label: '初始' },
]

export const settleStatus = [
  { value: 'T', label: '结算中' },
  { value: 'S', label: '结算成功', color: 'green' },
  { value: 'O', label: '初始' },
]

export const settFlagList = [
  { value: '0', label: '未结算', color: 'red' },
  { value: '1', label: '已结算', color: 'green' },
]

export const menuTypes = [
  { value: '1', label: '宁通宝', color: 'green' },
  { value: '2', label: '第三方小程序', color: 'blue' },
  { value: '3', label: 'web-view', color: 'orange' },
  { value: '4', label: '联合登陆web-view', color: 'red' },
  { value: '5', label: '第三方小程序带参数', color: 'gray' },
  { value: '6', label: '带参数web-view', color: 'blue' },
]

export const displayList = [
  { value: '0', label: '会员', color: 'red' },
  { value: '1', label: '员工', color: 'green' },
  { value: '2', label: '员工权限', color: 'blue' },
]

export const menuFileTypes = [
  { value: 'pdf', label: 'pdf', color: 'green' },
  // { value: '2', label: '外部', color: 'blue' },
]

export const transTypes = [
  { value: '624', label: '早餐-栖霞', color: 'green' },
  { value: '625', label: '中餐-栖霞', color: 'blue' },
  { value: '626', label: '晚餐-栖霞', color: 'orange' },
  { value: '630', label: '零食-栖霞', color: 'red' },
  { value: '631', label: '无条码-栖霞', color: 'gray' },
  { value: '627', label: '早餐-主线', color: 'green' },
  { value: '628', label: '中餐-主线', color: 'blue' },
  { value: '629', label: '晚餐-主线', color: 'orange' },
  { value: '641', label: '零食-主线', color: 'red' },
  { value: '633', label: '早餐-方山', color: 'green' },
  { value: '634', label: '面点-方山', color: 'orange' },
  { value: '635', label: '大荤-方山', color: 'red' },
  { value: '636', label: '小荤-方山', color: 'red' },
  { value: '637', label: '素菜-方山', color: 'green' },
  { value: '638', label: '超市-方山', color: 'orange' },
  { value: '639', label: '套餐-方山', color: 'gray' },
  { value: '640', label: '外卖-方山', color: 'pink' },
  { value: '642', label: '中餐-方山', color: 'blue' },
  { value: '643', label: '中餐点餐-方山', color: 'blue' },
  { value: '644', label: '其他-方山', color: 'gray' },
]
export const payPlatforms = [
  { value: '30', label: '钱包', color: 'green' },
  { value: '0', label: '现金', color: 'blue' },
]

export const mealTypes = [
  { value: '1', label: '套餐', color: 'green' },
  { value: '2', label: '非套餐', color: 'blue' },
]

//题目类型
export const quesTypes = [
  { value: '1', label: '单选', color: 'green' },
  { value: '2', label: '多选', color: 'blue' },
  { value: '3', label: '判断', color: 'red' },
]

//题目答案
export const quesAnswers = [
  { value: 'A', label: 'A' },
  { value: 'B', label: 'B' },
  { value: 'C', label: 'C' },
  { value: 'D', label: 'D' },
]

//规格
export const specsTypes = [
  { value: '0', label: '无效' },
  { value: '1', label: '有效', active: true },
]

//标签
export const labelStatuss = [
  { value: '1', label: '有效', active: true, color: 'green' },
  { value: '2', label: '禁用', color: 'red' },
]

export const pathTypes = [
  { value: '1', label: 'H5', color: 'blue' },
  { value: '2', label: '小程序', color: 'green' },
]

//规格
export const receiverFlags = [
  { value: '2', label: '邮寄' },
  { value: '1', label: '派送' },
]

//商城订单状态
export const goodOrdersOpts = [
  { value: 0, label: '待付款', color: 'blue' },
  { value: 1, label: '已完成', color: 'green' },
  { value: 2, label: '已退款', color: 'green' },
  { value: 3, label: '待发货', color: 'blue' },
  { value: 4, label: '待收货', color: 'blue' },
  { value: 5, label: '未付款超时系统取消', color: 'gray' },
  { value: 6, label: '已付款用户取消', color: 'gray' },
  { value: 7, label: '手工退款', color: 'pink' },
  { value: 8, label: '未付款用户取消', color: 'gray' },
  { value: 9, label: '支付中', color: 'orange' },
  { value: 10, label: '退款中', color: 'orange' },
  { value: 11, label: '退款失败', color: 'red' },
  { value: 12, label: '未抢购成功，已退款', color: 'red' },
  { value: 13, label: '出劵中', color: 'orange' },
  { value: 14, label: '出劵失败', color: 'red' },
  { value: 15, label: '下单成功，请及时付款', color: 'red' },
]

//取货方式
export const receiverOpts = [
  { value: '1', label: '自取' },
  { value: '2', label: '邮寄', color: 'green' },
]

export const authData = [
  { value: '1', label: '全部数据权限' },
  { value: '2', label: '本部门及以下数据权限' },
  { value: '3', label: '本部门数据权限' },
  { value: '4', label: '自定数据权限' },
]

export const payOrRefunds = [
  { value: 'P', label: '收款' },
  { value: 'R', label: '退款' },
]

export const logStatus = [
  { value: '0000', label: '成功', color: 'green' },
  { value: '0001', label: '未知错误', color: 'red' },
  { value: '0002', label: 'SN不存在', color: 'red' },
  { value: '0003', label: 'SN已经被其他用户ID绑走', color: 'red' },
  { value: '0004', label: 'SN已经被同一用户ID绑走', color: 'red' },
  { value: '0005', label: 'SN未被任何用户ID绑定', color: 'red' },
  { value: '0006', label: '参数不齐', color: 'red' },
  { value: '0007', label: '请求数据格式错误', color: 'red' },
  { value: '0008', label: '此token无此SN操作权限', color: 'red' },
  { value: '0009', label: '无效的token', color: 'red' },
  { value: '0010', label: '此业务权限未开通', color: 'red' },
  { value: '0011', label: '设备已离线', color: 'red' },
  { value: '0017', label: '重复的请求', color: 'red' },
]

export const custFlags = [
  { value: 'goodsPay', label: '货款', color: 'blue' },
  { value: 'deposit', label: '押金', color: 'red' },
  { value: 'initiateCollection', label: '发起收款', color: 'orange' },
]

export const isFollowUps = [
  { value: '1', label: '否', color: 'red' },
  { value: '2', label: '是', color: 'green' },
]

export const otherActTypes = [
  { value: '01', label: '精准营销', color: 'blue' },
  { value: '02', label: '优惠券', color: 'green' },
  { value: '03', label: '立减', color: 'red' },
]

export const otherStatus = [
  { value: 'O', label: '初始', color: 'blue' },
  { value: 'S', label: '启用', color: 'green' },
  { value: 'F', label: '禁用', color: 'red' },
]

export const feeCodes = [
  { value: 'goodsPay', label: '货款', color: 'blue' },
  { value: 'deposit', label: '押金', color: 'red' },
  { value: 'initiateCollection', label: '发起收款', color: 'green' },
  { value: 'guaranteeDeposit', label: '保证金', color: 'orange' },
]

// ---------上面为新的---------------分割-------------------


//通用状态
export const statusOpts = [
  { value: '1', label: '新建', color: '' },
  { value: '2', label: '有效', color: 'green', active: true },
  { value: '3', label: '禁用', color: 'red' },
  //{value:'4' , label:'注销', color:''},
]
export const statusSwitch = [
  { value: '1', label: '新建', color: '' },
  { value: '2', label: '有效', color: 'green', active: true },
  { value: '3', label: '禁用', color: 'red' },
]

//交易状态
export const txnStatus = [
  { value: 'E', label: '失败', color: 'red' },
  { value: 'O', label: '初始', color: '' },
  { value: 'T', label: '交易中', color: 'blue' },
  { value: 'U', label: '未知', color: '' },
  { value: 'S', label: '成功', color: 'green' },
  { value: 'V', label: '待审核', color: '' },
  { value: 'C', label: '关闭', color: 'gray' },
]
//交易场景
export const sceneTypes = [
  { value: '1', label: '支付宝JSAPI', color: 'green' },
  { value: '2', label: 'JSAPI', color: 'green' },
  { value: '4', label: '小程序JSAPI', color: 'green' },
  { value: '5', label: '预下单聚合', color: 'blue' },
]
//订单类型
export const orderTypes = [
  { value: '02', label: '支付订单', color: 'blue' },
  { value: '03', label: '退款订单', color: 'red' },
  { value: '01', label: '预订单', color: 'green' },
]

//门店状态
export const shopStatus = [
  { value: '1', label: '录入', color: '' },
  { value: '2', label: '激活', color: 'blue', active: true },
  { value: '3', label: '注销', color: 'red' },
]


//门店分组成员状态
export const memberTypes = [
  { value: -1, label: '分组' },
  { value: 0, label: '操作员', color: 'green' },
  { value: 1, label: 'POS机', color: 'red' },
]

//支付类型
export const payTypes = [
  { value: '3', label: '微信', color: 'green' },
  { value: '2', label: '支付宝', color: 'blue' },
  { value: '4', label: '云闪付', color: 'red' },
  { value: '1', label: '银行卡', color: 'gray' },
  { value: '32', label: '数币', color: 'orange' },
  { value: '99', label: '现金', color: 'orange' },
  { value: '0', label: '未知', color: 'gray' },
  { value: '25', label: '未知', color: 'gray' },
  { value: '10001', label: '活动类交易', color: 'blue' },
  { value: '10002', label: '券类交易', color: 'blue' },
  { value: '10003', label: '卡类交易', color: 'blue' },
]
//代缴类型
export const replacePays = [
  { value: '01', label: '代付', color: 'green' },
  { value: '02', label: '自付', color: 'blue' },
]

//对账状态
export const checkFlags = [
  { value: '0', label: '未对账', color: 'red' },
  { value: '1', label: '已对账', color: 'blue' },
]

//用户功能权限
export const tellerFuncStr = [
  { value: '1', label: '退款权限', color: 'red' },
  { value: '2', label: '无退款权限', color: 'blue' },
]

//二维码类型
export const qrcodeTypeStr = [
  { value: '1', label: '金额二维码', color: 'red' },
  { value: '2', label: '金额房号码', color: 'blue' },
  { value: '3', label: '机构金额码', color: 'green' },
  { value: '4', label: '订单二维码', color: 'gray' },
]

//上下架状态
export const uppStatusStr = [
  { value: '0', label: '下架', color: 'red' },
  { value: '1', label: '上架', color: 'green' },
  { value: '2', label: '待上架', color: 'red' },
]

//合作伙伴状态
export const validStatusStr = [
  { value: '1', label: '有效', color: 'green' },
  { value: '2', label: '无效', color: 'red' },
]

export const headNameList = [
  { value: 'AlipayClient', label: '支付宝', color: 'blue' },
  { value: 'MicroMessenger', label: '微信', color: 'green' },
  { value: 'Bankabc', label: '农行', color: 'green' },
]

//APP类型
export const appTypeStr = [
  { value: '1', label: '支付宝', color: 'blue' },
  { value: '2', label: '公众号', color: 'orange' },
  { value: '3', label: '小程序', color: 'green' },
  { value: '4', label: 'APP', color: 'pink' },
  { value: '5', label: '农行', color: 'green' },
]

//性别
export const sexStr = [
  { value: '1', label: '男', color: 'blue' },
  { value: '2', label: '女', color: 'pink' }
]

//证件类型
export const idType = [
  { value: '1', label: '身份证' },
  { value: '2', label: '护照' }
]

//是与否 通用
export const whetherTypes = [
  { value: "1", label: '是', color: 'blue' },
  { value: "2", label: '否', color: 'red' },
]

export const departFlags = [
  { value: "1", label: '部门', color: 'blue' },
  { value: "2", label: '党支部', color: 'red' },
]


//活动类型
export const actTypes = [
  { value: 'register', label: '注册', color: 'orange' },
  { value: 'sign', label: '签到', color: 'blue' },
  { value: 'pay', label: '消费', color: 'green' },
  { value: 'birthday', label: '生日', color: 'pink' },
  { value: 'invitation', label: '邀请', color: 'cyan' },
  { value: 'turntable', label: '转盘', color: 'purple' },
]
//营销类型
export const mktTypes = [
  { value: '0001', label: '赠送', color: 'orange' },
  { value: '0002', label: '核销', color: 'blue' },
  { value: '0003', label: '立减', color: 'green' },
  { value: '0004', label: '打折', color: 'pink' },
  { value: '0005', label: '积分', color: 'cyan' },
  { value: '0600', label: '签到', color: 'purple' },
  { value: '9999', label: '混合', color: 'purple' },
]

//活动状态status
export const actStatus = [
  { value: 'O', label: '初始', color: 'orange' },
  { value: 'S', label: '启用', color: 'green', active: true },
  { value: 'F', label: '禁用', color: 'red' },
  { value: 'E', label: '审核不通过', color: 'orange' },
]
//活动类型状态status
export const actTypeStatus = [
  { value: 'O', label: '初始', color: 'orange' },
  { value: 'S', label: '启用', color: 'green', active: true },
  { value: 'F', label: '禁用', color: 'red' },
]
// 审核状态
export const auditStatusFlags = [
  { value: 'O', label: '通过', color: 'green' },
  { value: 'S', label: '不通过', color: 'red' },
]

//showFlag动展示
export const showFlags = [
  { value: 'Y', label: '是', active: true },
  { value: 'N', label: '否' },
]
// 锁定标志
export const lockFlags = [
  { value: 'unlock', label: '只查询', color: 'orange' },
  { value: 'lock', label: '先锁定后扣库存', color: 'green' },
  { value: 'immediately', label: '立即扣减库存', color: 'blue' },
]
// 优惠状态
export const disStatus = [
  { value: 'O', label: '初始', color: 'orange' },
  { value: 'S', label: '成功', color: 'green' },
  { value: 'E', label: '失败', color: 'red' },
  { value: 'C', label: '取消', color: 'gray' },
]

//装填
export const checkOutStatus = [
  { value: 'O', label: '初始', color: 'orange' },
  { value: 'T', label: '处理中', color: 'blue' },
  { value: 'S', label: '成功', color: 'green' },
  { value: 'E', label: '失败', color: 'red' },
  { value: 'N', label: '无优惠', color: 'gray' },
]

//subFlag活动范围
export const subFlag = [
  { value: 'F', label: '仅限本机构', color: 'blue' },
  { value: 'Y', label: '适用下属机构', color: 'green' },
]

//支持活动叠加
export const multiFlag = [
  { value: 'Y', label: '是', color: 'green' },
  { value: 'N', label: '否', color: 'red' },
]

//商户控制类型
export const merFlags = [
  { value: '1', label: '商户组', color: 'green' },
  { value: '2', label: '商户号', color: 'blue' },
  { value: '-1', label: '不限', color: 'purple' },
]

//sumType数量类型
export const sumTypes = [
  { value: '1', label: '次数', color: 'blue' },
  { value: '2', label: '金额', color: 'red' },
  { value: '3', label: '混合', color: 'orange' },
  { value: '-1', label: '不限', color: 'green' },
]

//martekType营销模式
export const martekTypes = [
  { value: 'other', label: '第三方', color: 'blue' },
  { value: 'self', label: '自营', color: 'green' }
]

export const turnFlags = [
  { value: '1', label: '跳转', color: 'blue' },
  { value: '2', label: '不跳转', color: 'red' }
]

export const rightCodes = [
  { value: '1', label: '可使用', color: 'blue' },
  { value: '0', label: '敬请期待', color: 'gray' }
]

export const groupMers = [
  { value: 'O', label: '初始', color: 'blue' },
  { value: 'S', label: '启用', color: 'green' },
  { value: 'F', label: '禁止', color: 'red' }
]

export const merTypes = [
  { value: '1', label: '微信', color: 'green' },
  { value: '2', label: '云闪付', color: 'red' },
  { value: '3', label: '支付宝', color: 'blue' },
  { value: '4', label: '数字人民币', color: 'red' }
]

// 
export const otherType = [
  { value: '1', label: 'H5', color: 'blue' },
  { value: '2', label: '小程序', color: 'green' }
]
//活动针对类型
export const vehicleTypes = [
  { value: 'A', label: 'all', color: 'green' },
  { value: 'P', label: '个人', color: 'blue' },
  { value: 'E', label: '企业', color: 'cyan' }
]

//权益类型
export const rightsTypes = [
  { value: 'none', label: '谢谢惠顾', color: 'gray' },
  { value: 'discount', label: '打折', color: 'red' },
  { value: 'point', label: '积分', color: 'blue' },
  { value: 'pointSign', label: '签到积分', color: 'blue' },
  { value: 'gift', label: '礼品券', color: 'orange' },
  { value: 'coupon', label: '赠券', color: 'green' },
  { value: 'preCoupon', label: '预赠券', color: 'green' },
  { value: 'preGift', label: '预礼品券', color: 'green' },
  { value: 'check', label: '核销', color: 'red' },
  { value: 'reduce', label: '立减', color: 'pink' },
  // { value: 'stored', label: '储值', color: 'blue' },
  // { value: 'coupon', label: '折扣券', color: 'purple' }
]


//算法
export const calcTypes = [
  { value: 'fixValue', label: '固定值', color: 'purple' },
  { value: 'fixPoint', label: '固定积分', color: 'blue' },
  { value: 'stepPoint', label: '阶梯积分', color: 'orange' },
  { value: 'discount', label: '打折', color: 'red' },
  { value: 'randomReduce', label: '随机立减', color: 'green' },
  // { value: 'stairAmt', label: '优惠券金额-订单金额换算', color: 'pink' },
]
//权益周期
export const hdCycleFlags = [
  { value: 'Y', label: '控制', color: 'blue' },
  { value: 'N', label: '不控制', color: 'red' },
]

//是否消耗积分
export const usePoint = [
  { value: '1', label: '是', color: 'blue' },
  { value: '0', label: '否', color: 'red' },
]

//giveTypes赠送有效期标识
export const giveTypes = [
  { value: '1', label: '天', color: 'cyan' },
  { value: '2', label: '月', color: 'blue' },
  { value: '3', label: '年', color: 'purple' },
]

//cycleType周期类型
export const cycleTypes = [
  { value: 'all', label: '整个活动周期', color: 'green' },
  { value: 'user', label: '单个用户周期', color: 'orange' },
  { value: 'mch', label: '商户活动周期', color: 'blue' },
]

// actCycle
export const actCycles = [
  { value: 'all', label: '不限', color: 'green' },
  { value: 'day', label: '日', color: 'orange' },
  { value: 'week', label: '周', color: 'blue' },
  { value: 'month', label: '月', color: 'purple' },
]
//calcParam 换算条件
export const calcParams = [
  { value: 'txnAmt', label: '金额', color: 'green' },
]

//设备状态
export const deviceStatus = [
  { value: '1', label: '正常', color: 'green', active: true },
  { value: '2', label: '报废', color: 'red' },
]
//设备类型
export const deviceTypes = [
  { value: '1', label: '空调', color: 'green' },
  { value: '2', label: '零部件', color: 'orange' },
]


//身份类别
export const typeStr = [
  { value: '1', label: '户主', color: 'green' },
  { value: '2', label: '成员', color: 'orange' }
]

//2023/1/16 新加
//券类型
export const couponTypes = [
  { value: '1', label: '优惠券', color: 'green' },
  { value: '2', label: '礼品券', color: 'orange' },
  { value: '3', label: '折扣券', color: 'blue' },
  { value: '4', label: '计次券', color: 'red' },
]
//优惠券状态
export const couponStatus = [
  { value: 'O', label: '初始', color: 'orange' },
  { value: 'R', label: '准备完成', color: 'cyan' },
  { value: 'T', label: '交易中', color: 'blue' },
  { value: 'S', label: '成功', color: 'green' },
  { value: 'N', label: '未知', color: 'purple' },
  { value: 'U', label: '未知', color: 'purple' },
  { value: 'E', label: '失败', color: 'red' },
  { value: 'C', label: '订单关闭', color: 'red' },
  { value: 'CK', label: '已核销', color: 'pink' },
  { value: 'P', label: '退款中', color: 'red' },
]

//会员等级
export const vipLevels = [
  { value: '1', label: '一级', color: 'green' },
  { value: '2', label: '二级', color: 'blue' },
  { value: '3', label: '三级', color: 'purple' },
  { value: '4', label: '四级', color: 'cyan' },
]

//企业会员
export const companyTypes = [
  { value: '1', label: '企业会员', color: 'green' },
  { value: '2', label: '非企业会员', color: 'blue' },
]

export const auditTypes = [
  { value: '1', label: '月票车辆审核' },
  { value: '2', label: '白名单车辆审核' },
]

export const auditLevels = [
  { value: '1', label: '初审' },
  { value: '2', label: '复审' },
]

export const invoiceFlags = [
  { value: null, label: '未开票', color: 'gray' },
  { value: '0', label: '未开票', color: 'gray' },
  { value: '1', label: '开票中', color: 'blue' },
  { value: '2', label: '已开票', color: 'green' },
  { value: '3', label: '待重开', color: 'red' },
  { value: '4', label: '红冲中', color: 'red' },
  { value: '5', label: '红冲待查询', color: 'blue' },
  { value: '6', label: '红冲完成待重开', color: 'red' },
]

export const troubletransTypes = [
  { value: 'open', label: '开票', color: 'blue' },
  { value: 'red', label: '红冲', color: 'red' },
  { value: 'redfast', label: '红冲开票', color: 'red' },
]

export const billStatuss = [
  { value: '01', label: '无需确认', color: 'blue' },
  { value: '02', label: '销方录入待购方确认', color: 'orange' },
  { value: '03', label: '购方录入待销方确认', color: 'orange' },
  { value: '04', label: '购销双方已确认', color: 'green' },
  { value: '05', label: '作废（销方录入购方否认）', color: 'red' },
  { value: '06', label: '作废（购方录入销方否认）', color: 'red' },
  { value: '07', label: '作废（超72小时未确认）', color: 'red' },
  { value: '08', label: '作废（发起方已撤销）', color: 'red' },
  { value: '09', label: '作废（确认后撤销）', color: 'red' },
  { value: '15', label: '申请中', color: 'blue' },
  { value: '16', label: '申请失败', color: 'red' },
]