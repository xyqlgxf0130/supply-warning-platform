import type { Dayjs } from "dayjs"

export interface DataFace{
    id:number
    vsOrderNo:number
    orderType:number|string
    merOrderNo:number|string
    txnOrderNo:number|string
    platOrderNo:number|string
    orgCode:number
    issuOrgCode:number
    acqOrgCode:number
    shopNo:number
    payChannelNo:number|string
    merNo:number
    txnAmt:number
    payAmt:number
    actAmt:number
    promiseAmt:number|string
    refundAmt:number
    actId:number
    vipNo:number
    phone:number
    payType:number|string
    sceneType:number
    info:number|string
    status:number|string
    errMsg:string
    mktOrderNo:number
    mktStatus:number
    refundStatus:number
    payParams:string
    plateNo:string
    txnTime:Date
    reqTime:Date
    noticeUrl:string
    crtTime:Date
    updTime:Date
    qrcode:number|string
    posNo:number
    payAccount:string
    posTeller:string
    srcOrderNo:number|string
    memo:string
    merType:number|string
    replacePhone:number
    replaceName:string
    replacePay:number|string
}

export interface OrderSumTodayDataFace{
    id:number
    vsOrderNo:number
    orderType:number|string
    merOrderNo:number|string
    txnOrderNo:number|string
    platOrderNo:number|string
    orgCode:number
    issuOrgCode:number
    acqOrgCode:number
    shopNo:number
    payChannelNo:number|string
    merNo:number
    txnAmt:number|string
    payAmt:number|string
    actAmt:number|string
    promiseAmt:number|string
    refundAmt:number|string
    actId:number
    vipNo:number
    phone:number
    payType:number
    sceneType:number
    info:number|string
    status:number|string
    errMsg:string
    mktOrderNo:number
    mktStatus:number
    refundStatus:number
    payParams:string
    plateNo:string
    txnTime:Date
    reqTime:Date
    noticeUrl:string
    crtTime:Date
    updTime:Date
    qrcode:number|string
    posNo:number
    payAccount:string
    posTeller:string
    srcOrderNo:number|string
    memo:string
    merType:number|string
    replacePhone:number
    replaceName:string
    replacePay:number|string
}

export interface OrderSumDataFace{
    id:number
    txnDate:Date
    checkFlag:number|string
    orgCode:number
    merNo:number|string
    shopNo:number|string
    payType:number
    merType:number|string
    txnAmt:number|string
    txnCnt:number
    crtTime:string
    txnCntSum:number
    txnAmtSum:number|string
    typeName:string
}

export interface OrderQueryMerTypeDataFace{
	id:number
	txnDate:Date
	checkFlag:number|string
	orgCode:number
	merNo:number|string
	shopNo:number|string
	payType:number
	merType:number|string
	txnAmt:number|string
	txnCnt:number
	crtTime:string
	txnCntSum:number
	txnAmtSum:number|string
	typeName:string
}

export interface OrderQueryPayTypeDataFace{
	id:number
	txnDate:Date
	checkFlag:number|string
	orgCode:number
	merNo:number|string
	shopNo:number|string
	payType:number
	merType:number|string
	txnAmt:number|string
	txnCnt:number
	crtTime:string
	txnCntSum:number
	txnAmtSum:number|string
	typeName:string
}

export interface OrderHisDataFace{
    id:number
    vsOrderNo:number
    orderType:number|string
    merOrderNo:number|string
    txnOrderNo:number|string
    platOrderNo:number|string
    orgCode:number
    issuOrgCode:number
    acqOrgCode:number
    shopNo:number
    payChannelNo:number|string
    merNo:number
    txnAmt:number|string
    payAmt:number|string
    actAmt:number|string
    promiseAmt:number|string
    refundAmt:number|string
    actId:number
    vipNo:number
    phone:number
    payType:number
    sceneType:number
    info:number|string
    status:number|string
    errMsg:string
    mktOrderNo:number
    mktStatus:number
    refundStatus:number
    payParams:string
    plateNo:string
    txnTime:Date
    reqTime:Date
    noticeUrl:string
    crtTime:Date
    updTime:Date
    qrcode:number|string
    posNo:number
    payAccount:string
    posTeller:string
    srcOrderNo:number|string
    memo:string
    merType:number|string
    replacePhone:number
    replaceName:string
    replacePay:number|string
}

//查询提交参数
export interface OrderLookupFace{
    merOrderNo: number|string
}

//退款
export interface OrderRefundFormFace{
    addType:boolean
    merOrderNo: number | string
    payAmt: number
    amount: number
    memo: string
}

export interface RefundFormFace{
    addType:boolean
}
//退款提交参数
export interface OrderRefundHandleFace{
    merOrderNo: number | string
    amount: number
    memo?: string
}
//退款审核参数
export interface OrderAuditFace{
    merOrderNo: number | string
    status: number | string
    txnTime: Date   
}