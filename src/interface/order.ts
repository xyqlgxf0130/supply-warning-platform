// 表格数据
export interface transFace {
    id: string
    orderNo: string
    transOrderId: string
    orgCode: string
    orgName: string
    txnType: string
    walletId: string
    bankId: string
    vipNo: string
    carProperty: string
    txnAmt: number
    payAmt: number
    disctAmt: number
    orderAmt: number
    merYhAmt: number
    marketingYhAmt: number
    balAmt: number
    mch: string
    srcId: string
    checkedAmt: number
    extraInfo: string
    extendInfo: string
    category: string
    status: string
    clearDate: Date
    fee: number
    tmpCheckFlag: string
    settleDate: Date
    platformTransId1: string
    platformStatus1: string
    platformMsg1: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}

// 表格数据
export interface transOrderFace {
    id: string
    issuId: string
    orderNo: string
    txnType: string
    txnAmt: number
    extendInfo: string
    requestParams: string
    status: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}