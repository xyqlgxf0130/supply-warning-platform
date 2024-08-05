export interface PosNoDataFace {
    transDate: string
    shopNo: string
    shopName: string
    posNo: string
    posName: string
    txnAmt: string
    txnCnt: string | number
}

export interface PayTypeDataFace {
    transDate: string
    shopNo: string
    shopName: string
    txnAmt: string
    payType: string
    txnCnt: string | number
}

export interface PosTellerDataFace {
    shopNo: string
    posNo: string
    transDate: string
    posTeller: string
    shiftNo: string
    payType: string
    txnAmt: string | number
    crtTime: string
    crtName: string
    updTime: string
    updName: string
    shopName: string
    tellerName: string
    shiftName: string
    txnCnt: string | number
}

export interface ShiftNoDataFace {
    shopNo: string
    posNo: string
    transDate: string
    posTeller: string
    shiftNo: string
    payType: string
    txnAmt: string | number
    crtTime: string
    crtName: string
    updTime: string
    updName: string
    shopName: string
    tellerName: string
    shiftName: string
    txnCnt: string | number
}

export interface TellerShiftNoDataFace {
    shopNo: string
    posNo: string
    transDate: string
    posTeller: string
    shiftNo: string
    payType: string
    txnAmt: string | number
    crtTime: string
    crtName: string
    updTime: string
    updName: string
    shopName: string
    tellerName: string
    shiftName: string
    txnCnt: string | number
}

export interface OrderPreDataFace {
    settDate: string
    userId: string
    userName: string
    realName: string
    settAmtSum: string | number
    txnAmtSum: string | number
    feeSum: string | number
    txnCntSum: string | number
}

export interface BaseDataFace {
    transDate: string
    shopNo: string
    shopName: string
    posNo: string
    posName: string
    posTeller: string
    tellerName: string | number
    shiftNo: string
    shiftName: string
    txnAmt: string
    txnCnt: string | number
}

export interface TransSumDataFace {
    transDate: string
    chargeSum: string | number
    qxSaleAmt: string | number
    zxSaleAmt: string | number
    fsSaleAmt: string | number
    saleSum: string | number
    gwSaleAmt: string | number
    accSum: string | number
}

export interface SettTransDataFace {
    transDate: string
    posTeller: string
    txnAmtSum: string | number
    txnCntsum: string | number
    aliPatAmt: string | number
    wxPatAmt: string | number
    ysfPatAmt: string | number
    sbPatAmt: string | number
}

export interface TroubleInvocieDataFace {
    orgcode: string
    orgName: string
    txnDate: string
    transType: string
    txnAmtSum: string | number
    txnCnt: string | number
}