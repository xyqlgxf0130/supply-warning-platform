
export type SearchType = Partial<MktActInfoFace>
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
  payType?: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
  shareTitle?: string | null
  actPic: string
  actSharePic: string
}
export interface MktActInfoFormFace {
  editType: boolean
  actId?: string | number
  status: string
  actName: string
  showFlag: string
  orgCode: string
  acqOrgCode: string
  actType: string
  subFlag: string
  startTime: Date | any
  expTime: Date | any
  priority: string
  multiFlag: string
  merFlag: string
  sumType: string
  sumNum: number
  useNum: number
  promiseId: string
  martekType: string
  actShowName?: string | null
  merId?: string | null
  payType?: string | null
  actPic?: string | null
  actSharePic?: string | null
  shareTitle?: string | null
  actParam?: string | null
  invNum?: number | null
  expNum?: number | null
  memo?: string | null
  vehicleType?: string | null
}

export interface MartekType {
  actPartnerCode: string
  apiUrl: string
  appId: string
  bak?: null | string
  bak1?: null | string
  bak2?: null | string
  bak3?: null | string
  bak4?: null | string
  bak5?: null | string
  bak6?: null | string
  bak7?: null | string
  bak8?: null | string
  bak9?: null | string
  crtName?: string
  crtTime?: Date | any
  orgCode: string
  partnerCode: string
  partnerKey: string
  sceneId: string
  signType?: string
  updName?: string
  updTime?: Date | any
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

export interface DetailDataFace {
  // id: string
  // rightsType: string
  // calcType: string
  // rightsName: string
  // rightsImg: string
  // actId: string
  // calcCondition: string
  // useStart: Date
  // useExp: Date
  // useCondition: string
  // memo: string
  // status: string
  // useSubFlag: string
  // useMultiFlag: string
  // usePriority: number
  // giveType: string
  // giveDay: string
  // payType: string
  // actChance: number
  // sort: null
  // stock: null
  // updName: string
  // updTime: Date
  // crtName: string
  // crtTime: Date

  id?: number | string
  actId: number | string
  calcCondition: string
  calcType: string
  rightsImg?: string | null
  rightsName: string
  rightsType: string
  useStart?: Date | any
  useExp?: Date | any
  useCondition?: string
  memo: string | null
  status: string
  hdCycleFlag: string
  useSubFlag?: string
  useMultiFlag?: string
  usePriority?: number
  giveType?: boolean
  giveDay?: boolean
  crtName: string
  crtTime: Date | any
  updName: string
  updTime: Date | any
}
export interface DetailFormFace {
  editType: boolean
  id?: number | string
  actId: number | string
  calcCondition: string
  calcType: string
  memo: string
  rightsImg: string | null
  rightsName: string
  rightsType: string
  status: string
  startAmt?: string | number | null
  point?: string | number | null
  initPoint?: string | number | null
  stepPoint?: string | number | null
  maxPoint?: string | number | null
  discount?: string | number | null
  giveMax?: string | number | null
  hdCycleFlag?: string | null
  amtValue?: string | null
  calcParam?: string | null
  useCondition?: string
  useExp?: Date | any
  useStart?: Date | any
  useMultiFlag?: string
  usePriority?: number
  useSubFlag?: string
  giveDay?: boolean
  giveType?: boolean
}
export interface DetailParamsFace extends DetailFormFace {
  startTime?: Date | any
  expTime?: Date | any
}

export interface InfoFace {
  startAmt: string | number | null
  point?: string | number | null
  initPoint?: string | number | null
  stepPoint?: string | number | null
  maxPoint?: string | number | null
  discount?: string | number | null
  hdCycleFlag?: string | null
  giveMax?: string | number | null
  calcParam?: string | null
  amtValue?: string | number | null
}

export interface couponFormFace {
  addType: boolean
  id?: number | string
  orgCode: number | string
  merNo: number | string
  actId: number | string
  phone: string
  couponNum: number
}
export interface CouponParamsFace extends couponFormFace {
  addType: boolean
  id?: number | string
  orgCode: number | string
  merNo: number | string
  actId: number | string
  phone: string
  couponNum: number
  vipNoList: Phone[]
}
export interface Phone {
  phone: string;
  couponNum: number;
}
export interface CycleDataFace {
  id?: number | string
  rightsId: number | string
  rightsName?: string
  cycleType: string
  actCycle: string
  cycleNum: string
  cycleJson: string
  status: string
  crtTime: Date | any
  crtName: string
  updTime: Date | any
  updName: string
}

export interface CycleFormFace {
  operType: boolean
  id?: number | string
  rightsId: number | string
  rightsName?: string
  cycleType: string
  actCycle: string
  cycleNum: string
  cycleJson: string
  amt: number
  cnt: number
  num: number
  status: string
  crtTime: Date | any
  crtName: string
  updTime: Date | any
  updName: string
}

export interface VipCouponFace {
  couponNo: string | number
  couponName: string
  orgCode: number | string
  acqOrgCode: number | string
  vipNo: number | string
  actId: number | string
  actSubId: number | string
  couponType: number | string
  faceAmt: number
  startTime: Date | any
  expTime: Date | any
  useCondition: string
  useSubFlag: string
  useMultiFlag: string
  usePriority: number
  payAmt: number
  merOrderNo: number | string
  ckOrderNo: number | string
  status: string
  crtTime: Date | any
  crtName: string
  updTime: Date | any
  updName: string
}