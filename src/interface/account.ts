export interface userAccountDataFace {
  id: string
  walletId: string
  accType: string
  issuId: string
  bankId: string
  carProperty: string
  amt: number
  lockAmt: number
  lastAmt: number
  lastLockAmt: number
  clearAmt: number
  clearLockAmt: number
  status: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

// 表格数据
export interface transAccFace {
  id: string
  transId: string
  txnType: string
  account: string
  accType: string
  accProperty: string
  walletId: string
  carProperty: string
  orgCode: string
  orgName: string
  bankId: string
  vipNo: string
  mch: string
  txnAmt: number
  balAmt: number
  srcId: string
  checkedAmt: number
  clearDate: Date
  tmpCheckFlag: string
  settleDate: Date
  serviceChargeMch: string
  serviceCharge: string | number
  serviceChargeBizBatchNo: string
  serviceChargeBizNo: string
  serviceChargeBizStatus: string
  sinopecBizBatchNo: string
  sinopecBizNo: string
  sinopecBizStatus: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

// 表格数据
export interface sysAccTypeFace {
  id: string
  name: string
  property: string
  series: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface sysPaySequenceFace {
  id: string
  accType: string
  sequence: number | string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface sysIssuAccTypeFace {
  id: string
  orgCode: string
  orgName: string
  accType:string
  cashFlag:string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}