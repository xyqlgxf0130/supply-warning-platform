export interface queryParamsFace{
    roleName:string
    memo?:string
}

//form参数
export interface formFace{
    roleId:string
    addType:boolean
}
export interface DataFace{
    roleName:string
    memo:string
    roleId:string
    orgName:string
    orgCode:string
    
}

export interface authFromFace{
    roleId:string
    menu:{
        moduleId:string|number
        menuIds:string[]
        elementIds:string[]
    }[]
}