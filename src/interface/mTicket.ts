export interface MCarDataFace {
  id: string
  address: string
  applyCrtTime: string | Date
  applyId: string
  applyUpdTime: string | Date
  businessLicense: string
  householdRegistrationBook: string
  idCard: any
  leaseContract: string
  linkMan: string
  monthlyTicket: string
  vipNo: string
  monthCarId: string
  applyName: string
  applyStartDate: string | Date
  applyEndDate: string | Date
  crtTime: string | Date
  updTime: string | Date
  status: string
  mobilePhone: string
  plateNo: string
  plateType: string
  carType: string
  cardNumber: string
  vehicleLicenceDisc: any
  oilType: string
  otherImg: string
  carProperties: string
  isMonthCar: string
  auditRemark: string
  auditRemarkFirst: string
  auditRemarkSecond: string
  chooseDate:string
  payType:string
  plateTypeAmt?:string
}

export interface MPriceFace {
  orgCode:string
  id?: string
  carType: string
  typePrice: string | number
  crtTime: string | Date
  crtName: string
  updTime: string | Date
  updName: string
  merNo: string
}
