export interface lssuBankDataFace {
  id: string
  orgCode: string
  orgName: string
  bankId: string
  name: string
  description: string
  walletName: string
  displayOrder: string | number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  defaultFlag: string
  userWalletInfo: string | object
}

export interface transDataFace {
  id: string
  name: string
  balanceDir: string
  lockBalanceDir: string
  clearFlag: string
  billFlag: string
  transAccFlag: string
  transLockFlag: string
  showFlag: string
  settleFlag: string
  chargeFlag: string
}

export interface transOperationDataFace {
  id: string
  issuId: string
  bankId: string
  userId: string
  oprType: string
  oldParams: string
  newParams: string
  status: string
  errMsg: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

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


export interface userWalletInfoDataFace {
  id: string
  name: string
  orgCode: string
  bankId: string
  vipNo: string
  status: string
  phone: string
  actId: string
  lowAmtNotifyNum: number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  avaAmt: number
  amt: number
  lockAmt: number
  feeAmt: number
  timeUnit: string
  timeNum: number
  merYhAmt: number
  marketingYhAmt: number
  chargeAmt: number
  saleAmt: number
  orgName: string
}


export interface userWalletTotalDataFace {
  id: string
  orgCode: string
  orgName: string
  bankId: string
  vipNo: string
  merYhAmt: number
  marketingYhAmt: number
  chargeAmt: number
  saleAmt: number
  vipFeeAmt: number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface wxAppDataFace {
  appId: string
  appSecret: string
  appType: string
  appDesc: string
}