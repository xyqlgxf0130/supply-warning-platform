import type { Dayjs } from "dayjs"
export interface DataFace{
    orgCode: number
    vipNo:number
    vipType:string|number
    mobilePhone:number
    status:number|string
    sex:number|string
    vipName:string
    idNum:number
    nickName:string
    departmentNo:number
    shopNo:number
}


// 部门管理查询
export interface vipDepartmentDataFace{
    id:number
    departmentCode:number|string
    departmentName:string
    status:number|string
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgCode:string|number
    orgName:string
}
// 部门管理新增修改
export interface vipDepartmentFormFace{
    addType:boolean
    userId?:string
    communityCode:number
    communityName:string
    departmentCode:string|number
    departmentName:string
    status:number
    orgCode:string|number
}
// 部门管理
export interface vipDepartmentQueryParamsFace{
    id?:number
    orgCode:string|number
    communityCode:number
    communityName:string
    status:number
}



// 小区查询
export interface vipCommunityDataFace{
    id:number
    communityCode:number|string
    communityName:string
    orgCode:string|number
    status:number|string
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgName:string
}
// 小区新增修改
export interface vipCommunityFormFace{
    addType:boolean
    userId?:string
    communityCode:number
    communityName:string
    status:number
    orgCode:string|number
}
// 小区管理
export interface vipCommunityQueryParamsFace{
    id?:number
    orgCode:string|number
    communityCode:number
    communityName:string
    status:number
}





// 楼栋查询
export interface vipBuildingDataFace{
    id:number
    buildingCode:number
    buildingName:string
    communityCode:string
    communityName:string
    status:number|string
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgName:string
    orgCode:string
}
// 楼栋修改
export interface vipBuildingFormFace{
    addType:boolean
    buildingCode:string
    buildingName:string
    communityCode:string
    communityName:string
    status:string | number
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgName:string
}
// 楼栋管理
export interface vipBuildingQueryParamsFace{
    id?:number
    buildingCode:number
    buildingName:string
    communityCode:number
    communityName:string
    status:number
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgName:string
}



// 单元查询
export interface vipUnitDataFace{
    id:number
    unitCode:number
    buildingCode:number
    unitName:string
    status:number|string
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgCode:number
    orgName:string
    communityName:string
    buildingName:string
    communityCode:string|number
}
// 单元修改
export interface vipUnitFormFace{
    addType:boolean
    unitCode:number
    unitName:string
    buildingCode:number
    status:number
}
// 单元管理
export interface vipUnitQueryParamsFace{
    id?:number
    unitCode:number
    unitName:string
    buildingCode:number
    status:NumberConstructor
}



// 房屋查询
export interface vipHouseDataFace{
    id:number
    houseFloor:string | number
    houseCode:string | number
    unitCode:string | number
    buildingCode:string 
    buildingName:string
    unitName: string
    communityCode:string
    communityName:string
    status:number|string
    crtTime:Date|Dayjs
    crtName:string
    updTime:Date|Dayjs
    updName:string
    orgCode:string 
    orgName:string
}
// 房屋修改
export interface vipHouseFormFace{
    addType:boolean
    houseCode:number
    houseFloor:number
    unitCode: number
    status:number
}
// 房屋管理
export interface vipHouseQueryParamsFace{
    id?:number
    houseCode:number
    houseFloor:number
    unitCode:number
}

// 会员修改缴费类型审核查询
export interface queryApprovalDataFace{
    id?:number
    addType:boolean
    checkStatus:number
    vsOrderNo:number|string
    orderType:number|string
    merOrderNo:number
    txnOrderNo:string
    platOrderNo:number
    orgCode:number
    issuOrgCode:string|number
    acqOrgCode:number|string
    shopNo:number
    payChannelNo:string
    merNo:number
    txnAmt:number
    payAmt:number
    actAmt:number
    promiseAmt:number
    refundAmt:number
    actId:number|string
    vipNo:number
    phone:number
    payType:number|string
    sceneType:number|string
    info:string
    status:number|string
    errMsg:string
    mktOrderNo:number|string
    mktStatus:number|string
    refundStatus:number|string
    payParams:string
    plateNo:string
    txnTime:Date|Dayjs
    reqTime:Date|Dayjs
    noticeUrl:string
    crtTime:Date|Dayjs
    updTime:Date|Dayjs
    qrcode:number|string
    posNo:string
    payAccount:string
    posTeller:string
    srcOrderNo:number|string
    memo:string
    merName:string
    merNameOld:string
    replacePhone:number
    replaceName:string
    replacePay:number|string
    orgName:string
    typeName:string
    shopName:string
}

export interface approvalChangePayMerTypeQueryParamsFace{
    id?:number
    houseCode:number
    houseFloor:number
    unitCode:number
}





