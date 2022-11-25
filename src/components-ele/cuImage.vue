<template v-if="props.visible">
    <!-- <el-tooltip >
        <template #title>
          <span>{{props.src}}</span>
        </template>
    </el-tooltip>         -->
    <el-image  v-bind="props"  :style="{width: props.width, height: props.height}"
      :preview-src-list="srcList" />
</template>
<script lang="ts">
import {computed, defineComponent,onMounted} from 'vue'
  export default defineComponent({
    name:'cuImage'
  })
</script>

<script lang="ts" setup>
const props = defineProps({
      src:{
          type: String ,
      },
      previewSrc:{
        type: Array ,
      },
      width:{
        type:String,
      },
      height:{
        type:String,
      },
      /** 是否显示 */
      visible: {
        type: Boolean,
        default: true
      },
      preview: {
        type: Boolean,
        default: false
      },
  })

  let tagOptions = new Map()
  function getOption(key:any ){
      return tagOptions.get(key)
  }
  const srcList = computed(()=>{
    if(props.previewSrc) return props.previewSrc
    if(props.preview) return [props.src]
    return []
  })
  // if(props.options)
  //   props.options.forEach((item:any)=>{
  //       //const { id,name} = item
  //       tagOptions.set(item[props.fieldNames.value],item)
  //       //console.log("=======tagOptions===========>", item)
  //   })
  
  onMounted(()=>{
    //console.log('=====image =====>', props.src)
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

</style>