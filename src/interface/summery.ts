export interface PosNoDataFace {
    transDate: string
    shopNo: string
    shopName: string
    posNo: string
    posName: string
    txnAmt: string
}

export interface PayTypeDataFace {
    transDate: string
    shopNo: string
    shopName: string
    txnAmt: string
    payType: string
}

export interface PosTellerDataFace {
    shopNo: string
    posNo: string
    transDate: string
    posTeller: string
    shiftNo: string
    payType:string
    txnAmt:string | number
    crtTime:string 
    crtName:string 
    updTime:string 
    updName:string 
    shopName:string 
    tellerName:string 
    shiftName:string
}

export interface ShiftNoDataFace {
    shopNo: string
    posNo: string
    transDate: string
    posTeller: string
    shiftNo: string
    payType:string
    txnAmt:string | number
    crtTime:string 
    crtName:string 
    updTime:string 
    updName:string 
    shopName:string 
    tellerName:string 
    shiftName:string
}

export interface TellerShiftNoDataFace {
    shopNo: string
    posNo: string
    transDate: string
    posTeller: string
    shiftNo: string
    payType:string
    txnAmt:string | number
    crtTime:string 
    crtName:string 
    updTime:string 
    updName:string 
    shopName:string 
    tellerName:string 
    shiftName:string
}

export interface BaseDataFace {
    transDate: string
    shopNo: string
    shopName: string
    posNo: string
    posName: string
    posTeller:string
    tellerName:string | number
    shiftNo:string 
    shiftName:string 
    txnAmt:string 
}