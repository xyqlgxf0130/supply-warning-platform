export interface MktActInfoFace {
  orgCode: string
  orgName: string
  actId: string
  actName: string
  showFlag: string
  actType: string
  subFlag: string
  start: Date
  exp: Date
  priority: number
  multiFlag: string
  merFlag: string
  merId: string
  sumType: string
  sumNum: number
  useNum: number
  actImg: string
  actParam: string
  memo: string
  status: string
  auditName: string
  auditTime: Date
  auditMemo: string
  vehicleType: string
  promiseId: string
  acqOrgCode: string
  acqOrgName: string
  martekType: string
  cycleFlag: string
  dayLimitCnt: number
  userPoints: number

  actShowName: string
  actNum: string
  expNum: null
  invNum: null
  hdHelpState: null
  hdHelpStatus: null
  hdStatus: null
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}


export interface MktOrderFace {
  orgCode: string
  orgName: string
  acqOrgCode: string
  acqOrgName: string
  orderNo: string
  merOrderNo: string
  orderType: string
  reqParams: string
  txnAmt: number
  givePoint: number
  currDisAmt: number
  couponAmt: number
  otherDisAmt: number
  lockFlag: string
  status: string
  mktVo: string
  checkOutStatus: string
  signCnt: number
  vipNo: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}