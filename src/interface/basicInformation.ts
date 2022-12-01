export interface noticeDataFace {
  id: string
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
  id: string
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
}

export interface companyimgDataFace {
  id: string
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
  id:string
  status: string
  name: string
  crtTime: Date
  crtName: string
  updTime: Date
  updName: string
}