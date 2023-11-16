export interface queryParamsFace{
    code:string
    title:string
    sort?:string
    vuePath:string
}

//form参数
export interface formFace{
    id?:string
    parentId?:string
    addType:boolean
    moduleId?:string
}
export interface DataFace{
    id:string
    title:string
    layer:number
    code:string
    icon?:string
    children?:DataFace[]
    parentId:string
    vuePath:string
}

export interface ElementFace{
    id: string
    code: string
    type: number | string
    name: string
    uri?: string
    menuId: string
    method: string
    memo?: string
    parentId?: string
    path?: string
}

export interface formElementFace{
    id?: string
    addType:boolean
    menuId: string
}

export interface ElementDataFace{
    countId?:string
    current?: string | number
    hitCount: boolean
    maxLimit?: string | number | null
    optimizeCountSql: boolean
    orders?: []
    pages?: number
    records:ElementFace[] 
}