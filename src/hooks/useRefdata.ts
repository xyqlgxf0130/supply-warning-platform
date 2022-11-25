/**
 * 页面基本数据的ref注册 
 * */ 
import {ref,reactive} from "vue"
//import { formItemFace,pageFace,columnFace} from "@/interface/indexFace"
import { FormItemFace,PaginationFace,ColumnFace} from "@/components/types/uiFace"
export const loading=ref(false)
//export let dlgVisible=ref(false)
// export const pageOptions=reactive<PaginationFace>({
//     pageSizes:[10, 20, 50, 100],
//     total:0,
//     current:1,
//     pageSize:20,
//     layout:"prev, pager, next" ,
// })

export const fieldData=ref([] as FormItemFace<any>[])
export const seachFiled=ref([] as FormItemFace<any>[])
export const tableCols =ref([] as ColumnFace<any>[])
//无法提前定义table的interface
