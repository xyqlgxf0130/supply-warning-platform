// 部门管理查询
export interface MchAppDataFace{
    id?:number
    orgCode:number
    appType:number|string
    appParam:string
    memo:string
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
}
// 部门管理新增修改
export interface MchAppFormFace extends MchAppDataFace{
    addType:boolean
}
// 部门管理
export interface MchAppQueryParamsFace extends MchAppDataFace{

}


// 商户组查询
export interface MchGroupDataFace{
    id?:number
    merGroupId:number
    orgCode:number
    groupName:string
    updTime:Date
    updName:string
    merNo:number
    orgName:string
}
// 商户组新增修改
export interface MchGroupFormFace extends MchGroupDataFace{
    addType:boolean
}
// 商户组管理
export interface MchGroupQueryParamsFace extends MchGroupDataFace{

}



// 支付商户查询
export interface MchPayDataFace{
    id?:number
    orgCode:string
    issuOrgCode:string
	merTeller:string
	status:string|number
	crtTime:Date
	crtName:string
	updTime:Date
	updName:string
    shopNo: number | string
    merPosNo: number | string
    merNo:string
	merName:string
	posMd5Key:string
	chanId:string
	payUrl:string
	notifyUrl:string
    certName:string
    sceneType:number|string
    orgName:string
}
// 支付商户新增修改
export interface MchPayFormFace extends MchPayDataFace{
    addType:boolean
}
// 支付商户管理
export interface MchPayQueryParamsFace extends MchPayDataFace{
    
}


// 支付商户类型查询
export interface MchTypeDataFace{
    id?:number
    orgCode:number
	orgName:string
    merTypeCode:number|string
	typeName:string
	posRate:string|number
	lineRate:string|number
	urlPath:string
    updTime:Date
    updName:string
}
// 支付商户类型新增修改
export interface MchTypeFormFace extends MchTypeDataFace{
    addType:boolean
}
// 支付商户类型管理
export interface MchTypeQueryParamsFace extends MchTypeDataFace{
    
}


// 终端信息查询
export interface PosInfoDataFace{
    id?:number
    orgCode:string
	orgName:string
    posNo:string
	merNo:string
	channelNo:string|number
	channelType:string
	posName:string
    belong:string
    model:string
    serialNo:string
    depositFee:string|number
    status:string|number
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
}
// 终端信息新增修改
export interface PosInfoFormFace extends PosInfoDataFace{
    addType:boolean
}
// 终端信息管理
export interface PosInfoQueryParamsFace extends PosInfoDataFace{ 

}


// 终端操作员信息查询
export interface PosTellerDataFace{
    id?:number
    orgCode:number
	orgName:string
    posNo:string
	posName:string
	tellerNo:string
	tellerName:string
	pwd:string
    tellerFunc:string|number
    updTime:Date
    updName:string
}
// 终端操作员信息新增修改
export interface PosTellerFormFace extends PosTellerDataFace{
    addType:boolean
}
// 终端操作员信息管理
export interface PosTellerQueryParamsFace extends PosTellerDataFace{ 

}


// 语音播报设备查询
export interface PrintDeviceDataFace{
    id?:number
    orgCode:number
	orgName:string
    mchNo:string
	shopNo:string
	printType:string
	printMethod:string
	deviceId:number
    printUserId:string|number
    printToken:string
    printVol:string|number
    printCnt:number
    printSuffix:string|number
    printContext:string
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
}
// 语音播报设备新增修改
export interface PrintDeviceFormFace extends PrintDeviceDataFace{
    addType:boolean
}
// 语音播报设备管理
export interface PrintDeviceQueryParamsFace extends PrintDeviceDataFace{ 

}
/***
 * 
 * crtName: "admin"
crtTime: "2022-04-15 14:23:56"




updName: "root"
updTime: "2022-05-16 19:01:50"
 */
// 二维码类型查询
export interface QrcodeUrlDataFace{
    id: number
    orgCode:number
	orgName:string
    qrcodeUrl: string
    type: string | number
    crtTime:Date
    crtName:string
    updTime:Date
    updName: string   
}
// 二维码类型新增修改
export interface QrcodeUrlFormFace{
    addType: boolean
    id?: number
    orgCode: number
    orgName: string
    type: string | number
    qrcodeUrl: string
}
// 二维码类型管理
export interface QrcodeUrlQueryParamsFace{ 
    orgCode: number
    type: string | number
    qrcodeUrl: string
}



// 二维码信息查询
export interface QrcodeDataFace{
    id?:number
    orgCode:string
	orgName:string
    qrcodeId:string
	shopNo:string
	merNo:string
	bankCode:number
	bankName:string
    status:string|number
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    qrcodeUrl:string
    qrcodeName:string
    type:string|number
}
// 二维码信息新增修改
export interface QrcodeFormFace extends QrcodeDataFace{
    addType:boolean
}
// 二维码信息管理
export interface QrcodeQueryParamsFace extends QrcodeDataFace{ 

}


// 门店信息查询
export interface ShopDataFace{
    id?:number
    orgCode:string
	orgName:string
	shopNo:number
    shopName:string
	regName:string
	floor:number|string
	mchAlias:string
    mchPic:string
    status:number|string
    crtTime:Date
    crtName:string
    updTime:Date
    updName:string
    provinceName:string
    cityCodeName:string
    areaCodeName:string
    province:number|string
    city:number|string
    area:number|string
    maddress:string
    linkMan:string
    linkTel:number
    emall:string
    merType:number|string
    signDate:Date|any
    expDate:Date|any
    sign_date:any|Date
    exp_date:any|Date
    contractNo:number|string
    settleBank:string
    bankName:string
    settleAccno:number|string
    settleAccnoName:string
    mchDesc:string
    provinceCity:number[]|string[]|any[]
    merNo:number
}
// 门店信息新增修改
export interface ShopFormFace extends ShopDataFace{
    addType:boolean
}
// 门店信息管理
export interface ShopQueryParamsFace extends ShopDataFace{ 

}


// 缴费类型
export interface FeeTypeDataFace{
    id?:number
    orgCode:string
	orgName:string
	feeTypeCode:number|string
    feeTypeName:string
	urlPath:string
    updTime:Date
    updName:string
}
// 缴费类型新增修改
export interface FeeTypeFormFace extends FeeTypeDataFace{
    addType:boolean
}
// 缴费类型管理
export interface FeeTypeQueryParamsFace extends FeeTypeDataFace{ 

}
/**
 * 
crtName: "admin"
crtTime: "2021-11-03 11:18:51"




urlPath: null
 */

// 商户支付类型
export interface MchFeeDataFace{
    id:number
    orgCode:string
	orgName:string
	feeTypeCode:string
    feeTypeName:string
    merNo: string
    merName:string
    updTime:Date
    updName:string
}
// 商户支付类型新增修改
export interface MchFeeFormFace{
    addType: boolean
    id?:number
    orgCode:string
    orgName: string
    merNo: string
    merName:string
	feeTypeCode:number|string
    feeTypeName:string
}
// 商户支付类型管理
export interface MchFeeQueryParamsFace{ 
    id?:number
    orgCode:string
    orgName: string
    merNo: string
    merName:string
	feeTypeCode:number|string
    feeTypeName:string
}
