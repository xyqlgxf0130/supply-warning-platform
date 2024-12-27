//import { FormItemRule } from "element-plus"
type ItemType = 'orgSelect' | "text" | "number" | "password" | "select" | "radio" | "checkbox" | "cascader" | "datePicker" | "timePicker" | "dateTimePicker" | "textarea"
export type SizeType = "" | "default" | "small" | "large"
export type AlignType = 'left' | "center" | "right"

interface CommonUiFace {
    name?: string
    label?: string
    width?: number | string
    minWidth?: number | string
    span?: number
    size?: SizeType
    color?: string
    iconName: string
    disabled?: boolean | (<T>(values: T) => boolean)

    align?: AlignType
    labelAlign?: AlignType
    labelWidth?: string | number
    allowClear?: boolean
    //显示设置
    visible?: boolean | (<T>(row: T) => boolean)
}
type ColumnsType<T> = ColumnFace<T>[]
export interface ColumnFace<T = any> extends CommonUiFace {
    propName: string
    propShow?: string
    propCode?: string
    //type?:ItemType
    tagProps?: Partial<TagFace>
    titleProps: any
    dividerProps: any
    inputProps?: Partial<InputFace>
    switchProps?: Partial<SwitchFace>
    numberProps?: NumberFace //input Number
    imageProps: ImageFace
    options?: { label: string, value: any }[] | OptionFace[] | []
    precision?: number //货币是否格式化 精确到小数点和千位符的设定
    fixed?: string
    overflow?: boolean //超长文本悬浮显示
    copy?: boolean //复制
    expand?: boolean //是否展开显示字段
    expandTable?: boolean //是否展开显示字段
    slot?: string //插槽名称
    preview: boolean // 是否预览图片（单张）
}

export interface FormItemFace<T = any> extends ColumnFace<T> {
    placeholder?: string
    defaultValue?: any
    propNames?: any,
    // 触发事件
    onChange?: Function
    onSelect?: Function
    //动态验证设置 //rules?:FormItemRule[]|(<T>(values:T) => FormItemRule[])
    rules?: any[]
    // selelct和cascader
    multiple?: boolean
    selectProps?: {
        multiple: boolean
    }
    cascaderProps?: {
        multiple: boolean
        showAllLevels: boolean
    }
    datePicker?: dateFace
    timePicker: any
    radioProps: any
    checkGrpProps: any
    uploadProps?: any
    orgSelect?: any
    merSelect?: any
}

export interface dateFace {
    // date和time
    showTime: boolean
    isRange?: boolean
    rangeSeparator?: "~" | "To" | "-" | "至"
}

export interface PaginationFace {
    pageSizes: number[]
    total: number
    current: number
    pageSize: number
    layout: string
}

export interface OptionFace {
    value: string | number
    label?: string
    disabled?: boolean
}
export interface CascaderFace extends OptionFace {
    value: string | number
    label?: string
    children?: OptionFace[]
}
export interface Tree {
    id: number
    label: string
    isPenultimate?: boolean
    children?: Tree[]
}

export interface ImageFace extends CommonUiFace {
}
export interface BtnFace<T = any> extends CommonUiFace {
    label?: string
    icon?: string
    shape?: string
    type?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
    onClick?: (row: T) => void
}

interface TagFace extends CommonUiFace {
    color: string
    size: SizeType
    effect: 'dark' | 'light' | 'plain'
    round: boolean
    closable: <T>(row: T) => boolean
    type: <T>(row: T) => string
}

interface InputFace extends CommonUiFace {
    size: SizeType
    type: 'pasword' | 'text' | 'textarea'
    showPassword: boolean
    prefixIcon: string
    suffixIcon: string
    textRows?: number
    onBlur: <T>(row: T) => void
    onChange: <T>(row: T) => void
    onFocus: <T>(row: T) => void
    onClear: <T>(row: T) => void
}
interface NumberFace extends InputFace {
    max: string | number
    min: string | number
    step?: number
    precision?: number
}

interface SwitchFace {
    name: string
    options: []
    propName: string
    scope: any
    title: string
    disabled: <T>(row: T) => boolean
    onChange: <T>(row: T) => void
}
// interface SwitchFace {
//     activeValue:string|number
//     inactiveValue:string|number
//     size:SizeType
//     width:string|number
//     activeIcon:string
//     inactiveIcon:string
//     activeText:string
//     inactiveText:string
//     activeColor:string
//     inactiveColor:string
//     name:string
//     disabled:<T>(row:T) => boolean
//     change:<T>(row:T) => void
// }

export interface CountFace<T> extends CommonUiFace {
    label: string
    key: T
    value: number
    precision?: number
}
