export interface noticeDataFace {
  id: any
  orgCode: string
  orgName: string
  noticeTitle: string
  noticeContent: string
  status: string | number
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface imgDataFace {
  id: any
  orgName: string
  orgCode: string
  imageTitle: string
  imagePath: string
  imageContent: string
  status: string
  type: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
  titlePath: string
  actId: string
  titleName: string
}

export interface companyimgDataFace {
  id: any
  orgName: string
  orgCode: string
  sysName: string
  sysContant: string
  status: string
  type: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

export interface sysBankDataFace {
  id: string
  status: string
  name: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}

// 风景区
export interface scenicSpotDataFace {
  id: any
  orgCode: string
  orgName: string
  mobilePhone: string
  attractionsNo: string
  attractionsName: string
  attractionsAddress: string
  operNo: string
  distance: number
  imgUrl: string
  latitude: number
  longitude: number
  memo: string
  status: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}


// 停车场
export interface carParkDataFace {
  id: any
  orgCode: string
  orgName: string
  parkingNo: string
  parkingName: string
  parkingAddress: string
  mobilePhone: string
  latitude: number
  longitude: number
  distance: number
  imgUrl: string
  status: string
  operNo: string
  memo: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}

// 服务区
export interface serviceDataFace {
  id: any
  orgCode: string
  orgName: string
  serviceNo: string
  serviceName: string
  gradeId: string
  mobilePhone: string
  latitude: number
  longitude: number
  orgAddr: string
  oilType: any
  orgJson: any
  operNo: string
  status: string
  serviceImgUrl: string
  stationImgUrl: string
  stationName: string
  stationNo: string
  // terminalCode: string
  // terminalType: string
  // tersecceInfo: string
  // terseccerCode: string
  machNo: string
  nodeNo: string
  oprpswd: string
  distance: number
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}

// 站点
export interface stationDataFace {
  id: any
  serviceNo: string
  serviceName: string
  stationNo: string
  stationName: string
  stationGradeId: string
  stationType: string
  latitude: number
  longitude: number
  oilType: any
  phone: string
  status: string
  distance: number
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}

//菜单管理
export interface sysMenuDataFace {
  id: any
  appId: string
  orgCode: string
  orgName: string
  menuImg: string
  menuName: string
  menuPath: string
  menuType: string
  priority: number
  status: string
  vipRightsType: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
  isDisplay: string
}

//菜单文件管理
export interface MenuFileDataFace {
  id: any
  orgCode: string
  orgName: string
  documentName: string
  documentNo: string
  documentUrl: string
  type: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
  canteenId: string
  endDate: Date
  startDate: Date
  mondayMenu: string
  tuesdayMenu: string
  wednesdayMenu: string
  thursdayMenu: string
  fridayMenu: string
  saturdayMenu: string
  sundayMenu: string
}

//食堂管理
export interface sysCanteenDataFace {
  id: any
  canteenAddress: string
  canteenName: string
  canteenNo: string
  distance: string
  imgUrl: string
  latitude: number
  longitude: number
  memo: string
  orgCode: string
  orgName: string
  status: string
  crtName: string
  crtTime: Date
  updName: string
  updTime: Date
}