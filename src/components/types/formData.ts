import { FormItemRule } from "element-plus"
//import { TreeType as OrgTreeType } from "@/view/auth/types/orgManage"

type ItemType = "text" | "number" | "password" | "select" | "radio" | "checkbox" | "cascader" | "datePicker" | "timePicker" | "dateTimePicker" | "textarea"
type SizeType = "large" | "default" | "small"	

export interface formItemFace<T>{
    type:ItemType
    size?:SizeType
    label:string
    labelWidth?:string|number
    fieldName:keyof T
    placeholder?:string
    defaultValue?:any
    span:number
    textRows?:number
    // 值改变的回调方法
    change?:Function
    //选中值回调方法
    select?:Function
    disabled?:boolean|(<T>(values:T) => boolean)
    //动态验证设置
    rules?:FormItemRule[]|(<T>(values:T) => FormItemRule[])
    //动态显示设置
    isShow?:Array<object>|(<T>(values:T) => Array<object>)
    // selelct和cascader
    multiple?:boolean
    options?:{label:string,value:any}|cascaderOption[]|[]
    cascaderProps?:{
        multiple?:boolean
        value?:string
        label?:string
        children?:string
        disabled?:string
    }

    // inputnumber
    precision?:number
    max?:number
    min?:number
    step?:number

    // date和time
    isRange?:boolean
    rangeSeparator?:"~" | "To" | "-" | "至"
}

export interface cascaderOption {
    value: string | number
    label?: string
    disabled?: boolean
    children?: cascaderOption[]
}







