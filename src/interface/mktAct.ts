
export type SearchType = Partial<MktActInfoFace>
export interface MktActInfoFace {
  orgCode: string
  orgName: string
  acqOrgCode: string
  acqOrgName: string
  actId: string
  actName: string
  actImg: string
  actNum: number
  actParam: string
  actShowName: string
  actType: string
  actTypeName: string
  auditMemo: string
  auditName: string
  auditStatus: string
  auditTime: Date
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
  cycleFlag: string
  dayLimitCnt: number
  start: Date
  exp: Date
  expNum: number
  hdHelpState: string
  hdHelpStatus: string
  hdStatus: string
  invNum: number
  martekType: string
  memo: string
  merFlag: string
  merId: string
  multiFlag: string
  priority: number
  promiseId: string
  status: string
  showFlag: string
  subFlag: string
  sumType: string
  sumNum: number
  useNum: number
  usePoint: number
  vehicleType: string
  salePrice: number
  type: string
  appId: string
  turnUrl: string
  titleImg: string
  otherActId: string
  wxAppId: string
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
  id: any
  actId: string
  actName: string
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
  startTime?: Date
  expTime?: Date
  actChance: string | number
  sort: number
  stock: number
  startAmt: string
  initPoint: string
  stepPoint: string
  maxPoint: string
}

export interface ReduceFace {
  id?: string
  actId: string
  probability: string | number
  minReduAmt: string | number
  maxReduAmt: string | number
  crtName: string
  crtTime: string
  cycleCnt: number
  cycleIcon: string
  maxCnt: number
  updName: string
  updTime: string
}

export interface ActInfoFace {
  mktActCycleList: []
  mktActDetailList: []
  mktActInfo: MktActInfoFace
}

export interface calcTypeFace {
  value: string
  label: string
  color: string
}


export interface InfoFace {
  startAmt?: string | number | null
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



export interface Phone {
  phone: string;
  couponNum: number;
}
export interface CycleDataFace {
  editType?: boolean
  id: any
  actId: string
  actName: string
  rightsId: number | string
  rightsName?: string
  cycleType: string
  actCycle: string
  cycleNum: number
  cycleJson: string
  status: string
  crtTime: Date | any
  crtName: string
  updTime: Date | any
  updName: string
}

// export interface CycleFormFace {
//   operType: boolean
//   id?: string
//   rightsId: number | string
//   rightsName?: string
//   cycleType: string
//   actCycle: string
//   cycleNum: string
//   cycleJson: string
//   amt: number
//   cnt: number
//   num: number
//   status: string
//   crtTime: Date | any
//   crtName: string
//   updTime: Date | any
//   updName: string
// }

export interface MktActTypeFace {
  id: string
  orgCode: string
  actTypeCode: string
  actTypeName: string
  status: string
  martekType: string
  updName: string
  updTime: Date
  turnFlag: string | number
}

export interface MktRightManageFace {
  id: string
  orgCode: string
  couponFlag: string | number
  invitingFlag: string | number
  turnFlag: string | number
  pointFlag: string | number
  updTime: string
  updName: string
}

export interface MktGroupMerFace {
  id: string
  actId: string
  merType: string
  merNo: string
  merName: string
  merAddr: string
  status: string
  crtTime: string
  crtName: string
  updTime: string
  updName: string
}

export interface MktWhiteListFace {
  id: string
  actId: string
  mobilePhone: string
  userName: string
  startTime: string
  expTime: string
}

export interface ThirdInfoFace {
  id?: string
  actId: string
  actType: string
  actName: string
  startTime: string
  endTime: string
  status: string
  actLimitType: string
  actMark: string
  actMarkStart: string
  actCnt: number
  useCnt: number
  remainCnt: number
  crtTime: string
  crtName: string
  updTime: string
  updName: string
  chnlId: string
}

export interface CouponInfoFace {
  batchNo?: string
  couponNo: string
  couponName: string
  orgCode: string
  vipNo: string
  actId: string
  actSubId: string
  couponType: string
  faceAmt: number
  startTime: string
  expTime: string
  useCondition: string
  useSubFlag: string
  useMultiFlag: string
  usePriority: string
  payAmt: number
  merOrderNo: string
  status: string
  crtTime: string
  crtName: string
  updTime: string
  updName: string
  acqOrgCode: string
  ckOrderNo: string
  couponCnt: string
  useCnt: string
  otherCouponNo: string
  receiptImg?: string
  receiptRemark?: string
  id?: string
}