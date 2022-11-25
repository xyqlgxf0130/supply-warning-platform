<template>
  <el-tooltip
    v-bind="props" 
        class="box-item"
        effect="dark"
        placement="top-start"
      >
        <template #content >
            <div v-if="props.length" style="{width:200px;}" >{{props.value}}</div>
            <span v-else>点击复制</span>
        </template>
        <span @click="copyText" ><slot></slot>{{text}}</span>
    </el-tooltip>
</template>
<script lang="ts">
import jsonTool from '@/utils/jsonTool'
import { computed, defineComponent, PropType, ref } from 'vue'
export default defineComponent({
  name:'cuTip'
})
</script>

<script lang="ts" setup>
const props = defineProps({
      value:{
          type:  String ,
          default:''
      },
      /** 颜色 */
      color: {
        type: String,
      },
      placement: {
        type: String,
      },
      length: {
        type: Number,
        default: 32
      },
      /** 是否显示 */
      // visible: {
      //   type: Boolean,
      // },
  })

  //const text=ref('CU示例')
  const color = ref()
  const text=computed(()=>{
    //console.log("=======tag computed===========>", item)
    let tmp = '' 
    if(!props.length) return props.value
    if(props.value?.length > props.length ){
        tmp = props.value.substring(0, props.length) 
        return tmp + '......'
    } 
    return props.value
  })

  let tagOptions = new Map()
  function getOption(key:any ){
      return tagOptions.get(key)
  }
  // if(props.options)
  //   props.options.forEach((item:any)=>{
  //       //const { id,name} = item
  //       tagOptions.set(item[props.fieldNames.value],item)
  //       //console.log("=======tagOptions===========>", item)
  //   })
  function copyText(){
    jsonTool.copyText(props.value)
  }
  
</script>
<style lang="less">
.el-popper.is-customized {
  /* Set padding to ensure the height is 32px */
  padding: 6px 12px;
  background: linear-gradient(90deg, rgb(159, 229, 151), rgb(204, 229, 129));
}

.el-popper.is-customized .el-popper__arrow::before {
  background: linear-gradient(45deg, #b2e68d, #bce689);
  right: 0;
}
.el-popper {
  outline: none;  
  max-width: 60%!important;
   &.tooltips{
    border-radius: 0;
    box-shadow:none;
    padding:0 4px;
    }
  }
</style>