// import { Data } from "ant-design-vue/lib/_util/type"

export interface ReconcileFace {
  orgCode: string
  orgName: string
  merNo: string
  merName: string
  merOrderNo: string
  acqOrderNo: string
  platOrderNo: string
  srcOrderNo: string
  custOrderNo: string
  posNo: string
  operNo: string
  platType: string
  channelType: string
  txnType: string
  payType: string
  paySubType: string
  txnAmt: number
  orderAmt: number
  cry: string
  checkFee: string
  txnDate: Date|any
  txnStatus: string
  merAcc: string
  custAcc: string
  cardNo: string
  merAccType: string
  custAccType: string
  chkDate: Date | any
  chkFlag: string
  txnSrcStatus: string
  txnSrcCode: string
  txnCode: string
  srcFile: string
  txnFee: string
  custName: string
  attachInfo: string
  qdCode: string
  cardFlag: string
  batchNo: string
}

// 对账结果
export interface ReconResultFace{
  orgCode: string
  orgName: string
  merNo: string
  merName: string
  txnDate: Date | any
  cnt: number
  amt: number
  overCnt: number
  overAmt: number
  shortCnt: number
  shortAmt: number
  wrongCnt: number
  wrongAmt: number
  txnFee: number
  clearAmt: number
  clearCnt: number
  orderAmt: number
  orderCnt: number
  lastAmt: number
}

// 错账汇总
export interface ReconErrorFace {
  id: string
  orgCode: string
  orgName: string
  merNo: string
  merOrderNo: string
  acqOrderNo: string
  platOrderNo: string
  posNo: string
  txnType: string
  payType: string
  orderAmt: number
  checkFee: number
  txnStatus: string
  txnDate: Date
  chkDate: Date
  chkFlag: string
  txnCode: string
  srcFile: string
  bankAmt: number
}
