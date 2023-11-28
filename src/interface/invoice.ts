
export interface invoiceCompanyFace {
  id?: any
  orgCode: string
  companyNo: string
  companyName: string
  appKey: string
  appSecret: string
  taxNum: string
  mobilePhone: string
  companyAddr: string
  extensionNumber: string
  taxRate: number
  clerk: string
  urlPath: string
  status: string | number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  merNo: string
}
export interface invoiceHeader {
  id: string
  vipNo: string
  phone: string
  email: string
  buyerName: string
  buyerTaxNum: string
  buyerTel: string
  buyerAddress: string
  buyerAccount: string
  bankName: string
  type: number
  defaultFlag: number
  crtTime: Date
  updTime: Date
}