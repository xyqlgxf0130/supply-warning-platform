export interface lssuBankDataFace {
  id: any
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

export interface FeeTypeDataFace {
  id?: string
  orgCode: string
  orgName: string
  feeTypeCode: number | string
  feeTypeName: string
  urlPath: string
  updTime: Date
  updName: string
  addType: boolean
}

interface BankInfo {
  id: string,
  name: string
}


export interface transDataFace {
  id: any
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

export interface WalletBalanceDataFace {
  vipNo: string
  vipName: string
  departNo: string
  departName: string
  amt: string | number
  saleAmt: string | number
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

export interface mchAppDataFace {
  id: any
  orgCode: string
  orgName: string
  appType: string
  appParam: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  memo: string
}

// 支付商户查询
export interface MchPayDataFace {
  id: any
  orgCode: string
  merNo: string
  merName: string
  posMd5Key: string
  merTeller: string
  status: string | number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  payUrl: string
  notifyUrl: string
  certName: string
  merPosNo: number | string
  certPasswd: string
  isNew: string
  channelCode: string
  transCode: string
  orgName: string
  posNo: string
}

// 语音播报设备查询
export interface PrintDeviceDataFace {
  id: any
  orgCode: number
  orgName: string
  channelCode: string
  mchNo: string
  posNo: string
  woyeeSn: string
  deviceId: number
  printUserId: string | number
  printToken: string
  printSecret: string
  printVol: string | number
  printSuffix: string | number
  printContext: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  shopNo: string
  printType: string
  printMethod: string
  printCnt: number
  qrCode: string
  isChecked: string
  printTemplate: string
}

// 语音播报日志
export interface PrintDeviceLogDataFace {
  id: string,
  deviceId: string,
  orgCode: string,
  content: string,
  payOrRefund: string,
  mchName: string,
  storeName: string,
  tradeTime: string,
  tradeNo: string,
  mchOrderNo: string,
  oriTradeNo: string,
  tradeType: string,
  tradeStatus: string,
  memo: string,
  tradeAmount: string,
  payAmount: string,
  oriTradeAmount: string,
  crtTime: string,
  status: string,
  printText: string,
  orgName: string
}


// 二维码信息查询
export interface QrcodeDataFace {
  id: string
  posNo: string
  orgCode: string
  orgName: string
  qrcodeId: string
  shopNo: string
  shopName: string
  merName: string
  merNo: string
  status: string | number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  qrcodeUrl: string
  qrcodeName: string
  qrcodeParam: string
  type: string | number
}

// 二维码信息查询
export interface QrcodeUrlDataFace {
  id: any
  orgCode: string
  orgName: string
  qrcodeUrl: string
  type: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

// 二维码信息查询
export interface QrcodeParamsDataFace {
  id: any
  orgCode: string
  orgName: string
  headName: string
  headUrl: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  type: string
}

// 门店信息查询
export interface ShopDataFace {
  id: any
  orgCode: string
  orgName: string
  shopNo: number
  shopName: string
  merNo: number | string
  regName: string
  floor: number | string
  mchAlias: string
  mchPic: string
  status: number | string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  provinceName: string
  cityCodeName: string
  areaCodeName: string
  province: number | string
  city: number | string
  area: number | string
  maddress: string
  linkMan: string
  linkTel: number
  emall: string
  merType: number | string
  signDate: Date | any
  expDate: Date | any
  contractNo: number | string
  settleBank: string
  bankName: string
  settleAccno: number | string
  settleAccnoName: string
  mchDesc: string
  merTeller: string
  provinceCity: number[] | string[] | any[]
  channelNo: string
  merNoLine: string
  plazaCode: string
  plazaName: string
  salesclerkId: string
  storeCode: string
  storeName: string
  lat: Number | string
  lng: Number | string
  merPosNo: string
}


export interface posInfoDataFace {
  id: any
  posNo: string
  shopNo: string
  shopName: string
  channelNo: string
  channelType: string
  posName: string
  orgCode: string
  orgName: string
  belong: string
  model: string
  serialNo: string
  depositFee: string
  status: string
  crtTime: Date
  updTime: Date
  updName: string
  crtName: string
  laneNo: string
}

export interface posTellerDataFace {
  orgCode: string
  id: any
  tellerNo: string
  tellerName: string
  posNo: string
  posName: string
  pwd: string
  tellerFunc: string
  updTime: Date
  updName: string
  shopNo: string
  shopName: string
}

export interface LandDataFace {
  id?: string
  stationNo: string
  stationName: string
  landName: string
  landNo: string
  status: string | number
  priority: string | number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface BatchDataFace {
  id?: string
  orgCode: string
  shiftNo: string
  shiftName: string
  status: string | number
  priority: string | number
  startTime: Date | string
  endTime: Date | string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  orgName: string
}

export interface EntryDataFace {
  id?: string
  stationHex: string
  stationName: string
  stationNo: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface ChannelDataFace {
  id?: string
  channelNo: string
  channelName: string
  userId: string
  userToken: string
  memo: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface BaishiCheckDataFace {
  id: string
  orgCode: string
  orgName: string
  beginTimeString: string
  endTimeString: string
  beginTime: string
  endTime: string
  txnAmt: string
  useAmt: string
  crtTime: string
  crtName: string
  updTime: string
  updName: string
  feeCode: string
}