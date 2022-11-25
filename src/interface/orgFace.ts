// 表格数据
export interface orgTableFace {
    orgCode:string
    id:string
    layer:number
    memo:string
    orgName:string
    parentCode:string
    parentId:string
    path:string
    children?:orgTableFace[]
}

//请求参数
export interface paramsFace{
    orgCode:string
}

//form参数
export interface formFace{
    id?:string
    addType:boolean
    parentName?:string
    parentCode?:string
}
export interface queryParamsFace{
    orgCode:string
    orgName:string
    memo?:string
}

