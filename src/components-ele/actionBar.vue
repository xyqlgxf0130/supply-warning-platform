<template>
    <!-- 'border-radius': '6px 6px',  -->
      <div :style="{ 'display':'flex',
                      'flex-flow':props.flexFlow,
                      'align-items': props.align, 
                      'justify-content':props.justify,
                      'background-color':props.background,
                      'margin':'8px 80px 0 8px', }" >  
      
          <button-grp style="margin-left: 20px;"><slot></slot></button-grp>
          <slot name="search">
            <button-grp> 
                <cu-button plain iconName="search" type="primary" @click="handleOk">{{props.okText}}</cu-button>
                <cu-button plain v-if="resetText"  @click="handleReset">{{resetText}}</cu-button>
                <cu-button text v-if="scope && scope.more" icon="arrowDown">更多条件</cu-button>
            </button-grp>
          </slot>
          <!-- <button-grp><slot name="right"></slot></button-grp> -->
      </div>
</template>
<script lang="ts">
import { computed, defineComponent, ref, PropType, } from 'vue'

export default defineComponent({
  name:'actionBar'
})
</script>

<script lang="ts" setup>
import { usePermissionStore } from '@/store/permission';
import { BtnFace } from '@/components/types/uiFace';
const props = defineProps({
      // title:{
      //     type: String ,
      //     default:''
      // },
      scope:{
        type: Object,
      },
      okText:{
        type:String,
        default:'查 询',
      },
      resetText:{
        type:String,
        default:'重 置',
      },
      onOk:{
        type:Function,
        default:(val:any)=>{}
      },
      onReset:{
        type:Function,
        default:()=>{}
      },
      disabled:{
        type: Boolean,
        default: false
      },
      flexFlow:{
        type:String,
        default:'row',
      },
      align:{
        type: String,
        default: 'center', //'center' 'flex-start','stretch'
      },
      justify:{
        type:String,
        default:'flex-end',  //'flex-start','stretch''space-between'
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

  function handleOk(){
    if(props.scope)
      props.scope?.submitForm(props.onOk)
    else props!.onOk()
  }
  function handleReset(){
    props.scope?.resetForm()
    props!.onReset()
  }

  const store = usePermissionStore()
  function authBtn(code:string=''){
    //console.log("===>", code,store.buttons)
     if(  store.buttons[code] ){
       return true
     }
     return true
  }  
  const btnWidth=computed(()=>{
    if(props.width) return props.width
    if(props.flexFlow === 'row') return 'atuo'
    return '92%'
  })
  const isVisible = computed(()=>(item:BtnFace)=>{
      let { visible } =item
      if(typeof visible == "function"){
          let x = visible(props.scope)
          return x && authBtn(item.name)
      }
      if( visible === undefined || visible == null) {
           return authBtn(item.name)
      }
      return visible && authBtn(item.name)
  })  
  const isDisabled = computed(()=>(item:BtnFace)=>{
      let { disabled } =item
      if(typeof disabled == "function"){
          return disabled(props.scope)
      }
      return disabled
  })  
  function onClick(item:any){
    if(item?.onClick)
      item.onClick(props.scope)
  }

  let btnOptions = new Map()
  function getOption(key:any ){
      return btnOptions.get(key)
   }
  props.actionList.forEach((item:any)=>{
       btnOptions.set(item[props.fieldNames.name],item)
       //console.log("=======tagOptions===========>", item)
  })

  function test(){
    console.debug("=====test drop menu==========>")
  }
  // const emits = defineEmits(['ok','cancel'])
  // function handleCancel(event:any){
  //   emits('cancel', event ) 
  // }
  
</script>

<style scoped lang="less">
    /** 操作提示样式 */
  .tips-info {
    background: #fff;
    background-color:#e1e6e9d5;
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