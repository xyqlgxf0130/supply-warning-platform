<template>
  <div>
    <el-dropdown :disabled="disabled" @click.prevent
        :placement="placement">
      <!-- <a class="ant-dropdown-link" shape="circle" @click.prevent>
          <setting-two-tone />  {{title}}
      </a>  background-color':'gray',  -->
    <el-button style="margin: 0 0;" circle :size="size">
      <svg-icon name="setting2" color="black"></svg-icon>
    </el-button>
    <template #dropdown>
       <el-dropdown-menu  v-if="props.actions.length">
          <!-- <el-dropdown-item>test</el-dropdown-item> -->
          <template v-for="(item, key ) in props.actions" >
            <el-dropdown-item  v-if="isVisible(item)" 
              :style="{'color':item.color, width:btnWidth}" 
                      @click="onClick(item)"
                      :size="item.size || 'default'"
                      :disabled="isDisabled(item)" >
                      <svg-icon v-if="item.iconName" className="btnIcon"
                            :name="item.iconName" :color="item.color" />
                      <span v-if="item.iconName && item.label" style="margin:0 8px 0 0;"></span>
                      {{item.label}} 
              </el-dropdown-item>
            </template>
        </el-dropdown-menu>
        <!-- <slot>
            <button-grp v-bind="props" ></button-grp>
        </slot> -->
      <div :style="{ 'display':'flex',
                      'flex-flow':props.flexFlow,
                      'align-items': props.align, 
                      'justify-content':'center',
                      'background-color':'lightGray',
                      'border-radius': '6px 6px',
                      'padding':'8px 8px', }" >  
            <slot>
              <button-grp v-bind="props" ></button-grp>
            </slot>
        </div>
    </template>
  </el-dropdown>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, ref, PropType } from 'vue'

export default defineComponent({
  name:'cuPopup'
})
</script>

<script lang="ts" setup>
import { usePermissionStore } from '@/store/permission';
import { BtnFace } from '@/components/types/uiFace';
const props = defineProps({
      title:{
          type: String ,
          default:''
      },
      scope:{
        type: Object,
        default:{},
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
        type:String,
        default: 'stretch' //'flex-start',
      },
      size:{
        type:String,
        default:'small',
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
      actions:{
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

  //const text=ref('CU示例')
  // const text=computed(()=>{
  // })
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
    if(props.flexFlow === 'column') return '92%'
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

  function onClick(item:any){
    //console.log('drop click===>', item)
    if(item?.onClick)
      item.onClick(props.scope)
  }

  let btnOptions = new Map()
  function getOption(key:any ){
      return btnOptions.get(key)
   }
  props.actions.forEach((item:any)=>{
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