
import { DataFace as menuDataFace } from "./menuFace"
import { DataFace as moduleDataFace } from "./moduleFace"
import { orgTableFace as orgDataFace } from "./orgFace"
import { DataFace as roleDataFace } from "./roleFace"
export interface mchFace {
    loginName: string
    orgCode: string
    orgName: string
    mchNo: string
    mchName: string
}

// export interface formFace{
//     addType:boolean
//     userId?:string
// }

export interface queryParamsFace {
    orgCode: string | string[]
    loginName: string
    realName: string
}

export interface userInfoFace {
    tellerPwd: string
    userId: string
    loginName: string
    mobilePhone: string
    orgs: orgDataFace[]
    orgCode: string
    realName: string
    password: string
    status: number
    roles: roleDataFace[]
    modules: modulesFace[]
    funcElems: any[]
    memo: string
    routerList: string[]
    departId: string
}

export interface modulesFace {
    funcMenus: menuDataFace[]
    moduleId: string
    moduleName: string
}

export interface vipDepartFace {
    id: any
    orgCode: string
    orgName: string
    departName: string
    departNo: string
    departDis: string
    parentId: string
    crtName: string
    crtTime: Date
    updName: string
    updTime: Date
    path: string
    bankId: string
    parentNo: string
    departFlag: string
}

export interface ArgFace {
    name: string
    value: string
    orgCode: string
    memo: string
    description: string
}