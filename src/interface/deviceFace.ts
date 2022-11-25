
//deviceType
export interface DeviceTypeDataFace{
  id: string
  orgCode: string
  typeCode: string
  typeName: string
  status: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
// 数据新增修改
export interface DeviceTypeFormFace{
  id?: string
  addType: boolean
  orgCode: string
  typeCode: string
  typeName: string
  status: string
  memo?: string
}
// 数据提交表单
export interface DeviceTypeQueryParamsFace extends DeviceTypeDataFace{ 
  
}



//deviceInfo
export interface DeviceInfoDataFace{
  id: string
  orgCode: string
  communityCode: string
  buildingCode: string
  unitCode: string
  houseCode: string
  companyNo: string 
  deliveryDate: Date  
  deviceImg: string   
  deviceName: string    
  deviceNo: string       
  deviceSn: string     
  deviceTypeId: string    
  installDate: Date  
  scrapDate: Date    
  price: string | number  
  status: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
// 数据新增修改
export interface DeviceInfoFormFace{
  id?: string
  addType: boolean
  orgCode: string
  communityCode: string
  buildingCode: string
  unitCode: string
  houseCode: string
  companyNo: string 
  deliveryDate: Date  
  deviceImg: string   
  deviceName: string    
  deviceNo: string       
  deviceSn: string     
  deviceTypeId: string    
  installDate: Date  
  scrapDate: Date    
  price: string | number  
  status: string
  memo?: string
}
// 数据提交表单
export interface DeviceInfoQueryParamsFace extends DeviceInfoDataFace{ 
  
}

//deviceStock

export interface DeviceStockDataFace{
  id: string
  orgCode: string
  deviceNo: string 
  deviceTypeId: string
  deviceNum: string | number
  numFlag: string
  // status: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string  
}
// 数据新增修改
export interface DeviceStockFormFace{
  id?: string
  addType: boolean
  orgCode: string
  deviceNo: string 
  deviceTypeId: string
  deviceNum: string | number
  numFlag: string
  // status: string
  memo?: string  
}
// 数据提交表单
export interface DeviceStockQueryParamsFace extends DeviceStockDataFace{ 
  
}


//deviceCompany
export interface DeviceCompanyDataFace{
  id: string
  orgCode: string
  companyNo: string
  companyAddress: string
  companyName: string
  companyType: string
  linkMan: string
  linkPhone: string
  status: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string 
}
// 数据新增修改
export interface DeviceCompanyFormFace{
  id?: string
  addType: boolean
  orgCode: string
  companyNo: string
  companyAddress: string
  companyName: string
  companyType: string
  linkMan: string
  linkPhone: string
  status: string
  memo?: string
}
// 数据提交表单
export interface DeviceCompanyQueryParamsFace extends DeviceCompanyDataFace{ 
  
}

//dormSetMeal
export interface DormSetMealDataFace{
  id: string
  orgCode: string
  communityCode: string
  buildingCode: string
  unitCode: string
  houseCode: string
  companyNo: string 
  deliveryDate: Date  
  deviceImg: string   
  deviceName: string    
  deviceNo: string       
  deviceSn: string     
  deviceTypeId: string    
  installDate: Date  
  scrapDate: Date    
  price: string | number  
  status: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}
// 数据新增修改
export interface DormSetMealFormFace{
  id?: string
  addType: boolean
  orgCode: string
  communityCode: string
  buildingCode: string
  unitCode: string
  houseCode: string
  companyNo: string 
  deliveryDate: Date  
  deviceImg: string   
  deviceName: string    
  deviceNo: string       
  deviceSn: string     
  deviceTypeId: string    
  installDate: Date  
  scrapDate: Date    
  price: string | number  
  status: string
  memo?: string
}
// 数据提交表单
export interface DormSetMealQueryParamsFace extends DormSetMealDataFace{ 
  
}

//DeviceLog

export interface DeviceLogDataFace{
  id: string
  orgCode: string
  companyNo: string
  deviceNo: string
  deviceTypeId: string
  operType: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string  
}
// 数据新增修改
export interface DeviceLogFormFace{
  id?: string
  addType: boolean
  orgCode: string
  companyNo: string
  deviceNo: string
  deviceTypeId: string
  operType: string
  memo?: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string 
}
// 数据提交表单
export interface DeviceLogQueryParamsFace extends DeviceLogDataFace{ 
  
}