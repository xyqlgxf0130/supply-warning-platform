<template>
      <el-divider :style="{'color':fontColor,'border-color': color,'font-weight':fontWeight,} " 
          v-show="visible"  
          :type = 'type'
          :direction="direction" 
          :content-position="position" >
          <slot></slot>
      </el-divider>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref } from 'vue'
export default defineComponent({
  name:'cuDivider'
})
</script>

<script lang="ts" setup>
import { canteenLogData } from '@/view/dashHooks/eCharts'
import { log } from 'console'
const props = defineProps({
      direction:{
          type: String , //"vertical
      },
      type:{
        type:String,
      },
      position:{
        type: String,
        default:'center' 
      },
      /** 颜色 */
      color: {
        type: String,
      },
      fontColor:{
        type: String,
        default: 'blue'
      },
      fontWeight:{
        type: String,
        default: '560'       
      },
      /** 是否显示 */
      visible: {
        type: Boolean,
        default: true
      },
  })

// console.log('visible', props.visible)

  //const text=ref('CU示例')
    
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

</style>