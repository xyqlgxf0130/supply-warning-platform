// 表格数据
export interface SupplyDataFace {
  id:string
  orgCode:string
  shopNo:string
  userId:string
  userName:string
  payAmt:string | number
  totalAmt:string | number
  status:string
  receiverFlag:string
  receiverName:string
  receiverPhone:string
  receiverAddress:string
  deliverPhone:string
  logisticOrderNo:string
  crtTime:string
  updTime:string
  payImage:string
  shTeller:string
  shTime:string
  shDesc:string
}