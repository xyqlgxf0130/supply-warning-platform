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

export interface orderFace {
    id: string
    orderType: string
    orgCode: string
    merNo: string
    shopNo: string
    merOrderNo: string
    txnOrderNo: string
    platOrderNo: string
    payType: string
    txnAmt: number
    payAmt: number
    refundAmt: number
    txnTime: Date
    reqTime: Date
    vipNo: string
    status: string
    payAccount: string
    qrcode: string
    posNo: string
    posTeller: string
    srcOrderNo: string
    info: string
    errMsg: string
    payParams: string
    noticeUrl: string
    crtTime: Date
    updTime: Date
    memo: string
    orgName: string
    invoiceFlag: string | null
    invoiceHeaderId: string
    invoiceId: string
    invoiceImg: string
    invoiceNo: string
    invoiceUrl: string
}

//查询提交参数
export interface OrderLookupFace {
    merOrderNo: number | string
    orgCode: string
}

//退款
export interface OrderRefundFormFace {
    addType: boolean
    merOrderNo?: number | string
    payAmt: number
    amount: number
    memo: string
    srcMerOrderNo: string
    orgCode?: string
}

export interface RefundFormFace {
    addType: boolean
}
//退款提交参数
export interface OrderRefundHandleFace {
    merOrderNo?: number | string
    amount: number
    memo?: string
    srcMerOrderNo: string
    orgCode?: string
}

//退款审核参数
export interface OrderAuditFace {
    merOrderNo: number | string
    orgCode: string
    statue: string
}

export interface OrderJoggleFace {
    id: string
    enStationHex: string
    entryTime: Date
    entryVehicleLicense: string
    entryVehicleClass: string
    exitStation: string
    exitTime: Date
    vehicleClass: string
    payMethod: string
    mvLicense: string
    mblPayPlatNumber: string
    totalToll: string | number
    ticketType: string
    invoiceId: string
    status: string
    ecardId: string
    enTime: string
    exTime: string
    carType: string
    carPlate: string
    img: string
    statusStr: string
    checkFlag?: string
}

export interface troubleInvoiceFace {
    billNo: string
    billStatus: string
    billUuid: string
    companyName: string
    companyNo: string
    crtName: string
    crtTime: string
    headId: string
    id: string
    invoiceCode: string
    invoiceFlag: string
    invoiceId: string
    invoiceImg: string
    invoiceNo: string
    invoiceUrl: string
    merOrderNo: string
    mobilePhone: string
    orgCode: string
    transId: string
    transType: string
    txnAmt: number
    updName: string
    updTime: string
    invoiceLine: string
}

export interface OrderPreFace {
    id: string
    orgCode: string
    userId: string
    userName: string
    amount: number
    fee: number
    qrCode: string
    crtTime: Date
    crtName: string
    merOrderNoPay: string
    payType: string
    status: string
    merOrderNoRefund: string
    refundStatus: string
    refundAmt: number
    orderType: string
}

// 表格数据
export interface OrderMixFace {
    id: string
    orderType: string
    orgCode: string
    merOrderNo: string
    shopNo: string
    posNo: string
    posTeller: string
    txnAmt: string | number
    txnTime: string
    reqTime: string
    vipNo: string
    status: string
    updTime: string
    memo: string
    qrId: string
    orderCode: string
    orderApp: string
    channelClientCode: string
    businessApp: string
    srcMerOrderNo: string
    deliverCode: string
}

export interface OrderPartyFace {
    id: string,
    vipNo: string,
    vipName: string,
    mobilePhone: string,
    departNo: string,
    departName: string,
    payAmt: string | number,
    payDate: string,
    status: string,
    remark: string,
    crtTime: string,
    updTime: string,
    crtName: string,
    updName: string,
    merOrderNoPay: string,
    payType: string,
    payStatus: string,
}

export interface DepartPayFace {
    id?: string,
    orgCode: string,
    orgName: string,
    departNo: string,
    departName: string,
    crtTime: string,
    crtName: string,
    updTime: string,
    updName: string,
}

export interface BaishiOrderFace {
    id: string,
    billNo: string,
    amount: string,
    merchantNo: string,
    customerName: string,
    position: string,
    cTdm: string,
    crtTime: string,
    crtName: string,
    updTime: string,
    updName: string,
    payAmt: string,
    custFlag: string,
    orgCode: string,
    orgName: string,
    merOrderNo: string,
    refNo: string,
    flowId: string,
    returnCode: string,
}
