<template>
    <el-button v-show="authBtn(props.name)"
          :style="{'width':props.width,color:props.color}" 
          v-bind="props"
          :shape="props.shape?props.shape:(props.label?'round':'circle') " 
          :round="props.shape==='round'"
          :circle="props.shape==='circle'"
          :color="props.backgroud"
          > 
              <slot name="icon">
                <svg-icon v-if="props.iconName" 
                    :name="props.iconName"
                    :color="props.color" className="btnIcon" />
                <span v-if="props.iconName && (slots.default || props.label)" style="margin:0 6px 0 0;" />
              </slot>
            <slot>
              <template v-if="props.label">{{props.label}}</template>
            </slot>
      </el-button>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref, useSlots } from 'vue'
import {BtnFace}  from '@/components/types/uiFace'

export default defineComponent({
  name:'cuButton'
})
</script>

<script lang="ts" setup>
import { usePermissionStore } from '@/store/permission';

const props = defineProps({
      name:{
          type: String ,
          default:''
      },
      label:{
          type: String ,
          default:''
      },
      shape:{
          type: String ,
      },
      type:{
          type: String ,
      },
      size:{
        type: String as PropType< 'small'|'default'|'large' >,
         default:'small'
      },
      width:{
        type: String,
      },
      color:{
          type: String ,
      },
      backgroud:{
          type: String ,
      },
      onClick:{
        type:Function
      },
      iconName:{
        type: String,
        default:''
      },
      scope:{
        type: Object,
        default:{},
      },
      disabled:{
        type: [Boolean,Function],
        default: false
      },
      /** 是否显示 */
      visible: {
        type: [Boolean,Function],
        default:true
      },
      items:{
        type: Array,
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

  //const text=ref('CU示例')
  // const text=computed(()=>{
  // })
  const slots = useSlots()
  const store = usePermissionStore()
  function authBtn(name:string){
    //console.log("===>", name ,store.buttons[name])
    if(!name) return true
    if(  store.buttons[name] ){
       return true
     }
     return false
  }  
  const isVisible = computed(()=>(item:BtnFace)=>{
      let { visible } =item
      if(typeof visible == "function"){
          return visible(props.scope)
      }
      if( visible == null || visible == undefined ) return true
      return visible
  })

  let btnOptions = new Map()
  function getOption(key:any ){
      return btnOptions.get(key)
   }
  props.items.forEach((item:any)=>{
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
  .container {
    width: 100%;
    height: 100%;
    position: relative;
    background: #e9eef3;
  }
  .action-btn{
     margin-right:10px;
        &:last-child{
            margin-right:0px;
        }
    }
  .btnIcon {    
    width: 12px;
    height:12px;
  }
</style>