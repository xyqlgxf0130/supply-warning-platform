<template>
<!--  :style="{display:'flex','flex-flow':props.flexFlow,
                   'align-items': props.align,
                    'justify-content':'flex-start',}" -->
  <span v-show="props.visible" >
    <el-button-group :size="props.size" >
      <slot>
          <template v-for="(item, key ) in props.actions" :key="key || item.name">             
            <el-button  :style="{'color':item.color, width:btnWidth}" 
                    :circle="item.shape==='circle'"
                    :round="item.shape==='round'"
                    @click="onClick(item)"
                    :size="item.size || 'small'" 
                    :disabled="isDisabled(item)"  
                    v-if="isVisible(item)">
                    <svg-icon v-if="item.iconName" 
                          className="btnIcon"
                          :name="item.iconName" :color="item.color" /> 
                        <span v-if="item.label" style="margin:0 8px 0 0;"></span>
                    <span v-if="item.label">{{item.label}}</span>
            </el-button>
          </template>
        </slot>
    </el-button-group>
  </span>
</template>
<script lang="ts">
import { computed, defineComponent, ref, PropType, useSlots } from 'vue'
export default defineComponent({
  name:'buttonGrp'
})
</script>

<script lang="ts" setup>
import { usePermissionStore } from '@/store/permission'
import {BtnFace}  from '@/components/types/uiFace'
const props = defineProps({
      title:{
          type: String ,
          default:''
      },
      size:{
        type: String as PropType< 'samll'|'default'|'large' >,
        default:'small' //samll default
      },
      scope:{
        type: Object,
        default:{},
      },
      // disabled:{
      //   type: Boolean,
      //   default: false
      // },
      // flexFlow:{
      //   type:String,
      //   default:'row',
      // },
      // align:{
      //   type:String,
      //   default:'center',
      // },
      width:{
        type:String,
      },
      /** 是否显示 */
      visible: {
        type: Boolean,
        default:true,
      },
      actions:{
        type: Array as PropType<BtnFace[]>,
        default: []
      },
  })

  //const text=ref('CU示例')
  // const text=computed(()=>{
  // })
  const slots = useSlots()
  const store = usePermissionStore()
  function authBtn(name:string=''){
    // console.log("=====>", name, store.buttons )
    if(!name) return true
    if( store.buttons[name] ){
       return true
     }
     return false
  }
  function onClick(item:any){
    if(item?.onClick)
      item.onClick(props.scope)
  }
  const btnWidth=computed(()=>{
    if(props.width) return props.width
    //if(props.flexFlow === 'column') return '92%'
    return 'atuo'
  })
  const isVisible = (item:BtnFace)=>{
      let { visible } =item
      if(typeof visible == "function"){
          let x = visible(props.scope)
          return x && authBtn(item.name)
      }
      if( visible === undefined || visible == null) {
           return authBtn(item.name)
      }
      return visible && authBtn(item.name)
  }
  const isDisabled = (item:BtnFace)=>{
      let { disabled } =item
      if(typeof disabled == "function"){
          return disabled(props.scope)
      }
      return disabled
  }

  let btnOptions = new Map()
  function getOption(key:any ){
      return btnOptions.get(key)
   }
  //  console.log("=======btnOptions===========>", props.items)
  props.actions.forEach((item:any)=>{
       btnOptions.set(item['name'],item)
      //  console.log("=======btnOptions===========>", item)
  })
  // const emits = defineEmits(['ok','cancel'])
  // function handleCancel(event:any){
  //   emits('cancel', event ) 
  // }
  
</script>

<style scoped lang="less">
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

  .btnIcon {
    width: 12px;
    height: 12px;
  }
</style>