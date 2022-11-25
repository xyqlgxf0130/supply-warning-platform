export interface BillDataFace{
  id: string
  orgCode: string
  orgName:string
  posNo: string
  posSn: string
  merNo: string
  merName: null
  address: string
  bankCode: string
  bankName: string
  brandId: string
  keyboardSn: string
  linkMan: string
  linkPhone: string
  memo?: string
  isNew?: string
  status: string
  crtTime:Date
  crtName:string
  updTime:Date
  updName: string
}
// 终端数据新增修改
export interface BillFormFace{
  id?: string
  addType: boolean
  orgCode: string
  posNo: string
  posSn: string
  merNo: string
  address: string
  bankCode: string
  bankName: string
  linkMan: string
  linkPhone: string
  status: string
}
// 终端数据提交表单
export interface BillQueryParamsFace extends BillDataFace{ 
  
}