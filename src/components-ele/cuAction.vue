<template>
      <div >  
    <!-- 'border-radius': '6px 6px',  -->
        <el-card style="padding: -20px 0" v-show="formItems && formItems.length">
          <cu-form  :form-items="formItems"  :inline="inline" ref='sFormRef'></cu-form>  
        </el-card>
        <div :style="{ 'display':'flex',
                      'flex-flow':flexFlow,
                      'align-items': props.align, 
                      'justify-content':props.justify,
                      'background-color':props.background,
                      'margin':'8px 80px 0 8px', }">
          <button-grp style="margin-left: 10px;"><slot></slot></button-grp>
          <slot name="search">
            <button-grp v-show="formItems && formItems.length"> 
                <cu-button plain iconName="search" type="primary" @click="handleSearch">{{props.searchLabel}}</cu-button>
                <cu-button plain v-if="resetLabel"  @click="handleReset">{{props.resetLabel}}</cu-button>
                <!-- <cu-button text icon="arrowDown">更多条件</cu-button> -->
            </button-grp>
          </slot>   
          <!-- <button-grp><slot name="right"></slot></button-grp> -->         
        </div>
      </div>
</template>
<script lang="ts">
import { computed, defineComponent, ref, PropType, } from 'vue'

export default defineComponent({
  name:'cuAction'
})
</script>

<script lang="ts" setup>
import { usePermissionStore } from '@/store/permission';
import { BtnFace } from '@/components/types/uiFace';
import { FormItemFace } from "@/components/types/uiFace"
import { onMounted } from 'vue'
import jsonTool from '@/utils/jsonTool';

const props = defineProps({
      formItems: {
        type:Array as PropType<FormItemFace[]>,
        default:[]
      },
      isMount:{
        default:true,
        type:Boolean
      },
      inline: {
        type: Boolean,
        default: true
      },
      // scope:{
      //   type: Object,
      // },
      searchLabel:{
        type:String,
        default:'查 询',
      },
      resetLabel:{
        type:String,
        default:'重 置',
      },
      // onOk:{
      //   type:Function,
      //   default:(val:any)=>{}
      // },
      // onReset:{
      //   type:Function,
      //   default:()=>{}
      // },
      disabled:{
        type: Boolean,
        default: false
      },
      // flexFlow:{
      //   type:String,
      //   default:'row',
      // },
      align:{
        type: String,
        default: 'center', //'center' 'flex-start','stretch'
      },
      justify:{
        type:String,
        default:'space-between',  //'flex-start','stretch''space-between','flex-end'
      },
      size:{
        type:String,
        default:'small',
      },
      background:{
        type:String,
      },
      width:{
        type:String,
      },
      placement:{
          type: String ,
          default:'left'
      },
      /** 是否显示 */
      visible: {
        type: Boolean,
      },
      actionList:{
        type: Array as PropType<BtnFace[]>,
        default: []
      },
      fieldNames:{
        type:Object,
        default:()=>{
          return {
            name: 'name',
            label:'label'
          }
        }
      }
  })

  // function handleOk(){
  //   if(props.scope)
  //     props.scope?.submitForm(props.onOk)
  //   else props!.onOk()
  // }

  const store = usePermissionStore()
  function authBtn(code:string=''){
    //console.log("===>", code,store.buttons)
     if(  store.buttons[code] ){
       return true
     }
     return true
  }  
  const flexFlow = ref('row')
  const btnWidth=computed(()=>{
    if(props.width) return props.width
    if(flexFlow.value === 'row') return 'auto'
    return '92%'
  })
  // const isVisible = computed(()=>(item:BtnFace)=>{
  //     let { visible } =item
  //     if(typeof visible == "function"){
  //         let x = visible(props.scope)
  //         return x && authBtn(item.name)
  //     }
  //     if( visible === undefined || visible == null) {
  //          return authBtn(item.name)
  //     }
  //     return visible && authBtn(item.name)
  // })  
  // const isDisabled = computed(()=>(item:BtnFace)=>{
  //     let { disabled } =item
  //     if(typeof disabled == "function"){
  //         return disabled(props.scope)
  //     }
  //     return disabled
  // })
  let btnOptions = new Map()
  function getOption(key:any ){
      return btnOptions.get(key)
   }
  props.actionList.forEach((item:any)=>{
       btnOptions.set(item[props.fieldNames.name],item)
       //console.log("=======tagOptions===========>", item)
  })
  const emits = defineEmits(['search','reset'])
  function handleSearch(){
    sFormRef.value?.submitForm((params:any)=>{
      let queryParams = jsonTool.deleteNull(params)
      emits('search', queryParams)
    })
  }
  function handleReset(){
    sFormRef.value?.resetForm()
    emits('reset')
  }
  function setFormVal(val:any){
    sFormRef.value?.setFormVal(val)
  }
  function getFormVal(){
    return sFormRef.value?.getFormVal()
  }

  const sFormRef =ref()
  onMounted(() => {
    if(props.isMount){
      handleSearch()
    }
  })
  defineExpose({
      setFormVal,
      getFormVal,
  })
  
</script>

<style scoped lang="less">
    /** 操作提示样式 */
  .tips-info {
    background: #fff;
    background-color:#e1e6e9d5;
    color: #31708f;
    padding: 5px 10px;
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

  :deep(.el-card__body){
    padding: 12px 10px 8px 10px;
  }
</style>