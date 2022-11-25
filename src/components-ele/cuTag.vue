<template>
    <el-tag v-show="visible" :style="{color:color}" :type="type"  >
        <slot></slot>{{text}}
    </el-tag>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref } from 'vue'
export default defineComponent({
  name:'cuTag'
})
</script>

<script lang="ts" setup>
const props = defineProps({
      options:{
          type:Array,
          default:[]
      },
      value:{
          type: [Number, String,] ,
          default:''
      },
      /** 颜色 */
      color: {
        type: String,
        default: 'blue'
      },
      /** 是否显示 */
      visible: {
        type: Boolean,
        default: true
      },
      fieldNames:{
        type:Object,
        default:()=>{
          return {
            value: 'value',
            label: 'label',
            color: 'color'
          }
        }
      }
  })

  //const text=ref('CU示例')
  const color = ref()
  const type = ref()
  const text=computed(()=>{
    let item = getOption(props.value)   
    let text 
    if(item){
       color.value =  item[props.fieldNames.color]
       type.value =  item[props.fieldNames.type]
       text = item[props.fieldNames.label]
    }else{
      text = props.value
      color.value = props.color
    }
    //console.log("=======tag computed===========>", item)
    return text 
  })

  let tagOptions = new Map()
  function getOption(key:any ){
      return tagOptions.get(key)
  }
  if(props.options)
    props.options.forEach((item:any)=>{
        //const { id,name} = item
        tagOptions.set(item[props.fieldNames.value],item)
        //console.log("=======tagOptions===========>", item)
    })
  
  
</script>

<style scoped lang="less">
  .container {
    width: 100%;
    height: 100%;
    position: relative;
    background: #e9eef3;
  }
  /** 工具栏样式 */
  .toolbar {
    display: flex;
    align-items: center;
    
    border-bottom: 1px solid #e6ebf5;
    background-color: #fff;
    padding: 15px 0;
  }
  .inner-toolbar {
    display: flex;
    width: 100%;
    justify-content: space-between;
    padding: 0;
    height: 44px;
    margin-top: 20px;
  }

  .toolbar-search {
    margin-right: 10px;
  }
  /** 分页样式 */
  .pagination {
    display: flex;
    justify-content: space-between;
    padding: 5px 20px;
    text-align: right;
    background-color: #ffffff;
    .pagination-toolbar {
      display: flex;
      align-items: center;
    }
  }
  :deep(.el-table td:not(.is-left))  {
    text-align: center;
  }
  /** 操作提示样式 */
  .tips-info {
    background: #fff;
    color: #31708f;
    padding: 1px 10px;
    margin-bottom: 10px;
    border-radius: 4px;
    h4 {
      font-weight: 500;
      line-height: 5px;
    }
    li{
      font-size:12px;
    }
  }
</style>