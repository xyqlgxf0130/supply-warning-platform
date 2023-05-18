export interface canteenOrderFace {
  id: any
  transDate: Date
  shopId: string
  payPlatform: string
  shopName: string
  transType: string
  transName: string
  goodsId: string
  goodsName: string
  transCnt: number
  transAmt: number
  originalPrice: number
  temporaryAmt: number
  subsidyAmt: number
  memo: string
  totalPrice: number
  crtTime: Date
  updTime: Date
  other: otherFace
}

export interface otherFace {
  breakFastAmt: number
  dinTemporaryAmt: number
  dinnerAmt: number
  dinnerCnt: number
  dinnerOriginalPrice: number
  endTime: Date
  startTime: Date
  lunchAmt: number
  lunchCnt: number
  lunchOriginalPrice: number
  lunchTemporaryAmt: number
  noneCodeAmt: number
  superMarketAmt: number
  totalPrice: number
}

export interface canteenListFace {
  canteenAddress: string
  canteenName: string
  canteenNo: string
  crtName: string
  crtTime: Date
  distance: string
  id: string
  imgUrl: string
  latitude: number
  longitude: number
  memo: string
  orgCode: string
  orgName: string
  status: string
  updName: string
  updTime: Date

}

export interface departListFace {
  crtName: string
  crtTime: Date
  departDis: string
  departName: string
  departNo: string
  id: string
  orgCode: string
  orgName: null
  parentId: null
  updName: string
  updTime: Date

}


export interface CardSumFace {
  departName: string
  departNo: string
  shopId: string
  shopName: string
  subsidyAmt: number
  transDate: Date

}


export interface KhdGoodFace {
  canteenName: string
  canteenNo: string
  categoryId: string
  categoryName: string
  crtName: string
  crtTime: string | Date
  goodsId: string
  goodsImg: string
  goodsName: string
  goodsPricce: number | string
  id: string
  updName: string
  updTime: string | Date

}