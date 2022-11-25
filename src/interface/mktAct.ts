// import type { Dayjs } from "dayjs"
export interface DataFace{
  actId?: string | number
  actName: string
  showFlag: string
  orgCode: string
  orgName?:string
  acqOrgCode: string
  acqOrgName?:string
  actType: string
  status:string
  subFlag: string
  start: Date|any
  exp: Date|any
  priority: string
  multiFlag: string
  merFlag: string
  sumType: string
  sumNum: number
  useNum: number | null
  promiseId: string | null
  martekType: string
  actShowName?: string | null
  merId?: string | null
  payType?: string | null
  actPic?: string | null
  actSharePic?: string | null
  shareTitle?: string | null
  actParam?: string | null
  memo?: string | null
  vehicleType?: string | null
  actImg?: string | null
  auditMemo?: string | null
  auditName?: string | null
  auditTime?: string | null
  invNum?: string | number | null
  expNum?: string | number | null
}

export interface mktFormFace{
  editType: boolean
  actId?: string | number
  status:string
  actName: string
  showFlag: string
  orgCode: string
  acqOrgCode: string
  actType: string
  subFlag: string
  startTime: Date|any
  expTime: Date|any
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
  expNum?:number | null
  memo?: string | null
  vehicleType?: string | null
}


export interface MktQueryParamsFace extends mktFormFace{

}

//营销活动-详细
export interface DetailDataFace {
  id?: number | string
  actId: number | string
  calcCondition: string
  calcType: string
  rightsImg?: string | null
  rightsName: string
  rightsType: string
  useStart?: Date|any
  useExp?: Date|any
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
  crtTime: Date
  updName: string
  updTime: Date
}

export interface DetailFormFace{
  editType: boolean
  id?: number|string
  actId: number | string
  calcCondition: string
  calcType: string
  memo: string
  rightsImg: string | null
  rightsName: string
  rightsType: string
  status: string
  startAmt?: string | number | null
  point?:  string | number | null
  initPoint?:  string | number | null
  stepPoint?:  string | number | null
  maxPoint?: string | number | null
  discount?: string | number | null
  giveMax?: string | number | null
  hdCycleFlag?: string | null
  amtValue?: string | null
  calcParam?: string |null
  useCondition?: string
  useExp?: Date|any
  useStart?: Date|any
  useMultiFlag?: string
  usePriority?: number
  useSubFlag?: string
  giveDay?: boolean
  giveType?: boolean
}

export interface DiscountData{
  startAmt?: string | number | null
  discount?: string | number | null
  giveMax?: string | number | null
  hdCycleFlag?: string | null
}


export interface DetailParamsFace extends DetailFormFace{
   startTime?: Date | any
   expTime?:Date | any
}

export interface InfoFace{
  startAmt: string | number | null
  point?:  string | number | null
  initPoint?:  string | number | null
  stepPoint?:  string | number | null
  maxPoint?: string | number | null
  discount?: string | number | null
  hdCycleFlag?: string | null
  giveMax?: string | number | null
  calcParam?: string | null
  amtValue?: string | number | null
}

//营销活动-周期
export interface CycleDataFace {
  id?: number | string
  rightsId: number | string
  rightsName?: string
  cycleType: string
  actCycle: string
  cycleNum: string
  cycleJson: string
  status: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
export interface CycleFormFace {
  addType: boolean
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
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
export interface CycleParamsFace extends CycleFormFace{

}


export interface Phone {
  phone: string;
  couponNum: number;
}

export interface ResInfo {
  phone: string;
  num?: number | string;
}


export interface couponFormFace{
  addType: boolean
  id?: number | string
  orgCode: number | string
  merNo: number | string
  actId: number | string
  phone: string
  couponNum: number
}
export interface CouponParamsFace extends couponFormFace{
  addType: boolean
  id?: number | string
  orgCode: number | string
  merNo: number | string
  actId: number | string
  phone: string
  couponNum: number
  vipNoList: Phone[]
}

export interface MartekType{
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
  crtTime?: Date
  orgCode: string
  partnerCode: string
  partnerKey: string
  sceneId: string
  signType?: string
  updName?: string
  updTime?: Date
}

