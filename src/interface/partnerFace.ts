
import type { Dayjs } from "dayjs"
export interface DataFace{
    id:string
    orgCode:string
    orgName:string
    partnerCode:string
    partnerName:string
    partnerKey:string|number
    status:number|string
    expDate:string|Dayjs
    memo:string
    crtTime?:string
    crtName?:string
    updTime?:string
    updName?:string
}
//添加
export interface formFace{
    addType:boolean
    userId?:string
}
//修改
export interface queryParamsFace{
    id?:number
    orgCode:string|string[]
    loginName:string
    realName:string
    expDate:any
}



