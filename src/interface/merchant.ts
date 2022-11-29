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