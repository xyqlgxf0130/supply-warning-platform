import type { Dayjs } from "dayjs"
export interface vipTownDataFace {
  id?: any
  orgCode: string | number
  orgName: string
  realName: string
  phone: string
  idCard: string
  idCardHolder: string
  sex: string
  type: string
  provinceCode: string
  provinceName: string
  cityCode: string
  cityName: string
  districtCode: string
  districtName: string
  townCode: string
  townName: string
  householdCode: string
  groupCode: string
  merNo: string
  payAmt: number
  crtTime: Date | Dayjs
  crtName: string
  updTime: Date | Dayjs
  updName: string
}

export interface vipTownFormFace {
  addType: boolean
  id?: string
  orgCode: string | number
  orgName: string
  realName: string
  phone: string
  idCard: string
  idCardHolder: string
  sex: string
  type: string
  provinceCode: string
  provinceName: string
  cityCode: string
  cityName: string
  districtCode: string
  districtName: string
  townCode: string
  townName: string
  householdCode: string
  groupCode: string
  merNo: string
  payAmt: number
}

export interface vipTownQueryParamsFace extends vipTownDataFace {

}


export interface vipTownCardFace {
  idCardHolder: string
}

export interface FormState {
  idCard: string
}

export interface vipTownCardFace {
  id: string
  orgCode: string | number
  orgName: string
  name:string
  idCard: string
  othBankFlag: string | number
  crAccNo: string
  crAccName: string
  crBankNo: string
  crProv: string
  crCur: string
  crtTime: Date | Dayjs
  crtName: string
  updTime: Date | Dayjs
  updName: string
  status: string
}


export interface vipTownJoinDataFace {
  id: string | number
  orgCode: string | number
  householdCode: string
  realName: string
  idCard: string
  sex: string
  phone: string
  crtTime: Date | Dayjs
  crtName: string
  updTime: Date | Dayjs
  updName: string
  status: string
  insuredTime: Date | Dayjs
  expTime: Date | Dayjs
}

export interface vipTownPayDataFace {
  id: string
  orgCode: string | number
  provinceCode: string
  cityCode: string
  districtCode: string
  townCode: string
  payAmt: number
  crtTime: Date | Dayjs
  crtName: string
  updTime: Date | Dayjs
  updName: string
}

export interface vipTownPayFormFace {
  addType: boolean
  id?: string
  orgCode: string | number
  provinceCode: string
  cityCode: string
  districtCode: string
  townCode: string
  payAmt: number
}

export interface vipTownPayQueryParamsFace extends vipTownPayDataFace {

}

export interface TownReimburseDataFace {
  id: string
  name: string
  orgCode: string
  idCard: string
  phone: string
  orgName: string
  townCode: string
  groupCode: string
  householdCode: string
  diseaseCode: string
  diseaseName: string
  diseaseDate: Date | any
  shouldAmount: number
  actualAmount: number
  crtTime: Date | Dayjs
  crtName: string
  updTime: Date | Dayjs
  updName: string
  status: string | number
}

export interface TownReimburseFormFace {
  addType: boolean
  id?: string
  name: string
  idCard: string
  phone: string
  orgName: string
  townCode: string
  groupCode: string
  householdCode: string
  diseaseCode: string
  diseaseName: string
  diseaseDate: Date | Dayjs
  shouldAmount: number
  actualAmount: number
}

export interface TownReimburseQueryParamsFace extends TownReimburseDataFace {

}