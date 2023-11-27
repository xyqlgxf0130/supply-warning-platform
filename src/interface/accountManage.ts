export interface accPersonalChargeFace {
    id: string
    orgCode: string
    bankId: string
    accType: string
    accProperty: string
    lastAmt: number
    amt: number
    diffAmt: number
    cnt: number
    clearDate: Date
    crtTime: Date
    crtNam: string
    updTime: Date
    updName: string
    orgName: string
}

export interface accHisTransFace {
    id: string
    orderNo: string
    transOrderId: string
    orgCode: string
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
    orgName: string
}

export interface accMerInfoFace {
    id?: string
    orgCode: string
    bankId: string
    userId: string
    userNo: string
    acctNo: string
    openSign: string
    openType: string
    certType: string
    settleFlag: string
    yunhuaSettleFlag: string
    serviceChargeFlag: string
    refundFlag: string
    status: string
    userName: string
    certNo: string
    certValidDate: Date
    preMobile: string
    bankCardNo: string
    legalName: string
    legalCertNo: string
    icCheck: string
    memo: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    orgName: string
}

export interface accMerOrderFace {
    id: string
    orgCode: string
    orderNo: string
    bankOrderNo: string
    txnType: string
    mch: string
    vipNo: string
    bankId: string
    txnAmt: number
    status: string
    sourceMch: string
    errMsg: string
    srcId: string
    notifyUrl: string
    accSysId: string
    accSysStatus: string
    accSysMsg: string
    bankTxnDate: Date
    bankReturnCode: string
    clearDate: Date
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    orgName: string
}

export interface accPlatformMchInfoFace {
    id: string
    platformId: string
    mid: string
    mchKey: string
    posNo: string
    operNo: string
    cashChannel: string
    appId: string
    memo: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}


export interface accRptCompanyBillFace {
    id: string
    orgCode: string
    bankId: string
    mch: string
    srcMch: string
    clearDate: Date
    clearAmt: number
    clearRebateAmt: number
    clearStatus: string
    merOrderId: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    vipNo: string
    orgName: string
}

export interface accRptCompanyLedgerFace {
    id: string
    orgCode: string
    bankId: string
    vipNo: string
    clearDate: Date | string
    amt: number
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
    orgName: string
}

export interface accRptMchSettleFace {
    id: string
    orgCode: string
    bankId: string
    mch: string
    clearDate: Date
    settleDate: Date
    settleAmt: number
    merOrderId: string
    settleStatus: string
    setFlag: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}


export interface accSysIssuAccTypeFace {
    id: string
    argName: string
    argValue: string
    memo: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}

export interface accPlatformTransFace {
    id: string
    transId: string
    platformSysId: string
    platformId: string
    txnType: string
    txnAmt: number
    status: string
    errMsg: string
    crtTime: Date
    crtName: string
    updTime: Date
    updName: string
}

