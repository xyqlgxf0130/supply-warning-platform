export interface SpecsDataFace {
  specsId?: string
  orgCode: string
  specsName: string
  status: string
  crtTime: string
  crtName: string
  updTime: string
  updName: string
}

export interface TypeDataFace {
  typeId?: string
  orgCode: string
  typeName: string
  status: string
  crtTime: string
  crtName: string
  updTime: string
  updName: string
}

export interface AddressDataFace {
  id: string
  userId: string
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  defaultType: string | number
  province: string
  provinceCode: string
  city: string
  cityCode: string
  area: string
  areaCode: string
  crtTime: string
  updTime: string
}

export interface CartDataFace {
  id: string
  userId: string
  shopNo: string
  productId: string
  prodNums: number
  choice: number
  crtTime: string
  updTime: string
  salePrice: number,
  productName: string
  productImg: string
  specsId: string
  specsName: string
  buyLimitMax: number
  buyLimitMin: number
  productDesc: string
  realStock: number
}

export interface OrderDataFace {
  orderId: string
  orgCode: string
  shopNo: string
  userId: string
  payAmt: number
  totalAmt: number
  status: number | string
  payTime: string
  payType: number | string
  payTransId: string
  platOrderNo: string
  payStatus: number | string
  receiverFlag: number | string
  addressId: string
  receiverName: string
  receiverPhone: string
  receiverAddress: string
  logisticOrderNo: string
  crtTime: string
  updTime: string
  delayTime: string
  refundPayTime: string
  refundTotalAmt: number | string
  refundOrderNo: string
  refundPlatOrderNo: string
  refundPayState: number | string
  shTeller: string
  shTime: string
  shDesc: string
  shopName: string
  linkMan: string
  linkTel: string
  maddress: string
}

export interface OrderDetailDataFace {
  orderId: string
  shopNo: string
  userId: string
  productId: string
  purchasPrice: number | string
  salePrice: number
  saleNums: number
  totalAmt: number
  refundNums: number | string
  refundAmt: number | string
  refundPayTime: string
  refundOrderNo: string
  refundPlatOrderNo: string
  refundPayState: string
  shopName: string
  productImg: string
  productDesc: string
  productNo: string
  productName: string
  specsId: string
  typeId: string
  typeName: string
  specsName: string
}

export interface GoodsDataFace {
  productId?: string
  productNo: string
  orgCode: string
  shopNo: string
  productName: string
  specsId: string
  typeId: string
  status: string
  productImg: string
  imgCarousel: string
  salePrice: string | number
  purchasPrice: string | number
  buyLimitMax: string | number
  buyLimitMin: string | number
  productDesc: string
  productDetail: string
  sort: string | number
  crtTime: string
  crtName: string
  updTime: string
  updName: string
  salePriceMin: string | number
  salePriceMax: string | number
  specsName: string
  typeName: string
  realStock: string | number
  saleNums: string | number
  shopName: string
  paramName:string
  stock:string
  startTime:string
}

export interface StockDataFace {
  stockId?: string
  productId: string
  orgCode: string
  status: string
  startTime: string
  endTime: string
  stock: number | string
  realStock: number | string
}