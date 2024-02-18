// interface ComProps{    
//     name?:string
//     slot?:string
//     label?:string
//     fieldNames?:any
//     colSpan?:number
//     width?:string    
//     align?:string 
//     disabled?:boolean
//     precision?:number
//     visible?:boolean
//     options?:Array<object>|cascaderOption[]|optionFace[]
//     extProps?:{
//         [x:string]:any
//     }
// }
// export interface formItemFace extends ComProps{
//     type: 'orgSelect' | 'feeType' | 'merSelect' | 'title' | 'divider' | 'upload' | 'tag' |'image'
//                 |'text'| 'number'| 'amt'| 'radio'|'checkbox'|'textarea'|'select' | 'cascader' |
//              'date' | 'dateRange'   | 'datetime' | 'datetimeRange' | 'timepicker' |  'treeSelect'
//     name:string
//     placeholder?:string|Array<string>
//     labelCol?:object
//     rules?:Array<object>
//     allowClear?:boolean
//     defaultValue?: any
//     min?: number
//     max?: number
//     step?:number
//     replaceFields?:{
//         children:string
//         label:string
//         key:string
//         value:string
//     }
//     onChange?:Function
//     onSelect?:Function
//     query?:any
// }

// export interface columnFace extends ComProps{
//     title?:string
//     key?:string|number
//     type?:'number'|'amt'|'date'|'datetime'|'image'|'mask'
//     fixed?:string
//     ellipsis?:boolean
//     //slots?:{[key:string]:string}
// }
// export type columnsType = columnFace[]
// export type itemsType = formItemFace[]

// export interface pageFace{
//     total:number
//     pageSizeOptions:string[]
//     showSizeChanger:boolean
//     current:number
//     pageSize:number
// }

// export interface cascaderOption {
//     value: string | number
//     label?: string
//     disabled?: boolean
//     children?: cascaderOption[]
//     [key:string|number]:any
// }
// export interface optionFace{
//     label:string
//     value:string|number
//     color?:string
// }
// export interface buttonFace{
//     danger?:string
//     label:string
//     name:string
//     type?:string
//     value?:string|number
//     color?:string
//     shape?:string
//     size?:string
//     iconName?:string
//     visible?:boolean | (<T>(scope:T)=> boolean)
//     onClick:(value:object)=>void
// }

export interface OperFace {
    operType: boolean | String
    isUser?: any
    row?: any
    [key: string]: any
}

export interface respFace<Data> {
    page: number
    rows: Data[]
    total: number
    showCol?: string
    map: Data[]
    other: {}
    paged?:any
    tOrderSettVos?:any
    pageList?:any
    orderPreVo:any
}

// 省市
export interface provinceCityFace {
    label: string
    value: number | string
    parentValue: string
    children: {
        label: string
        value: number | string
        parentValue: string
    }
}