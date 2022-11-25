//开票信息-表格
export interface InvoiceInformationDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    serialNo:number
    status:string|number
    stationNo:number
    stationName:string
    vipNo:number
    printTime:Date
    invoiceCode:number
    invoiceNumber:number
    invoiceAddr:string
    invoiceName:string
    vipCard:string|number
    taxTariff:string
    taxName:string
    taxAmount:number
    bankName:string
    bankNum:number
}

//开票信息-查询
export interface InvoiceInformationSelectFace{
    stationNo:number
    stationName:string
    status:string|number
    vipNo:number
    printTime:Date
    invoiceCode:number
    vipCard:number
    taxTariff:number
    bankName:string
}



//发票抬头-表格
export interface InvoiceTitleDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    id:number
    vipNo:number
    phone:number
    email:string
    title:string
    taxTariff:number
    taxAddress:string
    taxPhone:number
    bankName:string
    bankNum:number
    type:string|number
    defaultFlag:string|number
}

//发票抬头-查询
export interface InvoiceTitleSelectFace{
    title:string
    taxTariff:number
    taxAddress:string
    taxPhone:number
    bankName:string
    crtTime:Date
}





