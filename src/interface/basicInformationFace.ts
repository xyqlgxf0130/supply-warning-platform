import { dateFace } from "@/components/types/uiFace"

//终端管理-pos机-表格
export interface posMachineDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    id:number
    posNo:string|number
    merNo:number
    channelNo:string|number
    channelType:string
    posName:string
    orgCode:number
    belong:number
    model:string
    serialNo:string
    depositFee:string
    status:string|number
    mname:string
    orgName:string
}

//终端管理-pos机-查询
export interface posMachineSelectFace{
    merNo:number
    posNo:string|number
    posName:string
    channelNo:number
    channelType:string
    belong:string|number
    model:string|number
    serialNo:string|number
    depositFee:string|number
    status:string|number
    crtTime:Date
}



//商户分组明细-表格
export interface shopGroupDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    merGroupId:number
    orgCode:number
    groupName:string
    orgName:string
}

//商户分组明细-查询
export interface shopGroupSelectFace{
    merGroupId:number
    groupName:string
    crtTime:Date
}

//商户分组明细-添加修改
export interface shopGroupAddEditFace{
    merGroupId:number
    groupName:string
    orgCode:number
}



//商户分组集合明细-表格
export interface shopGroupGatherDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    id:number
    merGroupId:number
    merNo:number
    mname:string
    groupName:string
}

//商户分组集合明细-查询
export interface shopGroupGatherSelectFace{
    merGroupId:number
    merNo:number
    crtTime:Date
}

//商户分组集合明细-添加修改
export interface shopGroupGatherAddEditFace{
    merGroupId:number
    merNo:number
    groupName:string
    id:number
    merName:string
}



//商户明细-表格
export interface shopDetailDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    id:number
    orgCode:number
    merNo:number
    mname:string
    province:string|number
    city:string|number
    provinceName:string|number
    cityName:string|number
    maddress:string
    linkMan:string
    linkTel:number
    mcc:string|number
    merType:string|number
    email:string
    signDate:Date|string
    expDate:Date|string
    contractNo:number
    asyncQueue:string|number
    queueName:string
    posMd5Key:string
    orgId:number
    fax:string|number
    lawMan:string
    certType:string|number
    certNo:string|number
    settleBank:string
    settleAccno:number|string
    bankName:number
    status:number|string
    isDefault:string|number
    signType:string|number
    macFlag:string|number
    settleAccnoName:string
    merName:string
    orgName:string
    managerPwd:string
    provinceCity:any
}

//商户明细-查询
export interface shopDetailSelectFace{
    merNo:number
    merName:string
    province:string
    maddress:string
    mcc:string
    contractNo:number
    status:string|number
    lawMan:string
    certType:string|number
    certNo:string|number
    crtTime:Date
    provinceCity:any
}

//商户明细-添加修改
export interface shopDetailAddEditFace{
    id?:number
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    orgCode:number
    merNo:number
    mname:string
    province:string
    city:string
    maddress:string
    linkMan:string
    linkTel:number
    mcc:string|number
    merType:string|number
    email:string
    signDate:Date|string|number
    expDate:Date|string|number
    contractNo:number
    asyncQueue:string|number
    queueName:string
    posMd5Key:string
    orgId:number
    fax:string|number
    lawMan:string
    certType:string|number
    certNo:string|number
    settleBank:string
    settleAccno:number|string
    bankName:number
    status:number|string
    isDefault:string|number
    signType:string|number
    macFlag:string|number
    settleAccnoName:string
    merName:string
    orgName:string
    managerPwd:string
    provinceCity:any
}



//商户类型明细-表格
export interface shopTypeDetailDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    id:number
    orgCode:number
    merTypeCode:number
    typeName:string
    orgName:string
}

//商户类型明细-查询
export interface shopTypeDetailSelectFace{
    typeName:string
    crtTime:Date
}

//商户类型明细-添加修改
export interface shopTypeDetailAddEditFace{
    orgCode:number
    merTypeCode:number
    typeName:string
    orgName:string
    id?:number
}


//小程序广告轮播图-表格
export interface wxAppAdRotationDataFace{
    id:number
    imagePath:string
    status:string|number
    imageTitle:string
}

//小程序广告轮播图-查询
export interface wxAppAdRotationSelectFace{
    status:string|number
    imageTitle:string
}

//小程序广告轮播图-添加修改
export interface wxAppAdRotationAddEditFace{
    id?:any
    status:string|number
    imagePath:string
    imageTitle:string
}



//油枪管理-表格
export interface stationOilMachDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    machNo:number
    machName:string
    posNo:number
    teller:string
    crtDate:Date
    modDate:Date
}

//油枪管理-查询
export interface stationOilMachSelectFace{
    machNo:number
    machName:string
    posNo:number
}

//油枪管理-添加修改
export interface stationOilMachAddEditFace{
    id?:any
    machNo:number
    machName:string
    posNo:number
    orgCode:number
}


//站点管理-表格
export interface stationParamsDataFace{
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    id:number
    orgCode:number
    gradeId:number
    orgName:string
    longitude:string|number
    latitude:string|number
    orgAddr:string
    orgJson:string
    status:string|number
    mobilePhone:string|number
    oilType:string
    distance:any
    sstationNoticeList:string
}

//站点管理-查询
export interface stationParamsSelectFace{
    status:string|number
    orgCode:number
    mobilePhone:string|number
    oilType:string
    startTime:Date
    endTime:Date
}

//站点管理-添加修改
export interface stationParamsAddEditFace{
    id?:any
    orgCode:number
    gradeId:number
    orgName:string
    longitude:string|number
    latitude:string|number
    orgAddr:string
    orgJson:string
    status:string|number
    mobilePhone:string|number
    oilType:string
    distance:any
    sstationNoticeList:string
}


