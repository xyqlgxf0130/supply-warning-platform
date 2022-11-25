//dormSetMeal
export interface DormSetMealDataFace{
  id: string
  orgCode:string
  comboCode: string
  deposit: string
  grade: string
  preExpenses: string
  totalPrice: number
  protocolNo:string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
// 数据新增修改
export interface DormSetMealFormFace{
  id?: string
  addType: boolean
  orgCode:string
  comboCode: string
  deposit: number
  grade: string
  preExpenses: number
  totalPrice: number
  protocolNo:string
}
// 数据提交表单
export interface DormSetMealQueryParamsFace extends DormSetMealDataFace{ 
  
}

// 协议
export interface AgreementDataFace{
  id: string
  orgCode: string
  orgName: string
  protocolNo: string
  content:string
  status: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
// 数据新增修改
export interface AgreementFormFace{
  id?: string
  addType: boolean
  orgCode: string
  // orgName: string
  protocolNo: string
  content:string
  status: string
}
// 数据提交表单
export interface AgreementQueryParamsFace extends AgreementDataFace{ 
  
}
