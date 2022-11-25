/**
 * 页面基本数据的ref注册 
 * */ 
import { ref,reactive} from "vue"
import { OperFace } from "@/interface/indexFace"
import { FormItemFace,PaginationFace,ColumnFace} from "@/components/types/uiFace"

export const refdata={
    boolRef(x:boolean=false){
        return ref(x)
    },
    itemsRef<T>(fieldArray:any[]=[]){
        let formItems = ref<FormItemFace<T>[]>([])
        if(fieldArray && fieldArray.length>0 )
            formItems.value = fieldArray //as FormItemFace<T>[]
        return formItems
    }, 
    columnsRef<T>(colsValue:any[]=[]){
        let colsRef = ref<ColumnFace<T>[]>([]) //([] as ColumnFace<T>[])
        if(colsValue && colsValue.length > 0)
            colsRef.value = colsValue
        return colsRef;
    },
    filterCols(cols:any,showColsName=''):[]{
        if(showColsName){
            return cols.filter((item:any)=>{
                if(item.propName === undefined) return true
                return showColsName.indexOf(item.propName) > 0
            })
        }
        return cols
    },
    pageOptions(){
        return reactive<PaginationFace>({
            pageSizes:[10, 20, 50, 100],
            total:0,
            current:1,
            pageSize:20,
            layout:"total,prev, pager, next,jumper," ,
            // layout:"total,prev, pager, next,jumper,sizes" ,
        })
    },
    formOper(){
        return ref<OperFace>({operType:true})
    }
}
// export const tableData = ref([])
// export let form=ref({} )
