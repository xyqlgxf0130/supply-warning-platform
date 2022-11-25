<template>
  <div v-show="visible"> 
   <el-popconfirm 
        :title="title"
        :disabled="disabled"
        @confirm="confirm" >
      <template #reference>   
            <!--inline-prompt  :inactive-text="label" -->
        <el-switch
          v-model="active"
          size="small"
          :disabled="disabled"
          :active-text="label"
        />
      </template>
  </el-popconfirm>
    <!-- <a-popconfirm
      :title="title"
      ok-text="确认"
      cancel-text="取消"
      @confirm="confirm"
      @cancel="cancel"
      :disabled="disabled" 
    >
        <a-switch :checked="checked" :checked-children="label" :un-checked-children="label" @change="statusChange"
                    :disabled="disabled"
                />  
    </a-popconfirm> -->
    <!-- <a-tag :color="color" >{{text}}</a-tag> -->
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, PropType, ref } from 'vue'
import {usePermissionStore} from '@/store/permission'
import { message } from '@/utils/ui';
export default defineComponent({
  name:'cuSwitch'
})
</script>

<script lang="ts" setup>
const props = defineProps({
      options:{
        type:Array,
        default:[]
      },
      name:{
        type: String,
        default: ''
      },
      value:{
        type: [Number, String, Boolean],
        //default: ''
      },
      scope:{
        type: Object,
        default:{},
      },
      disabled:{
        type: Boolean,
        default: false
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
      title:{
        type: [String,Function],
        default: '是否确认修改状态？'
      },
      fieldNames:{
        type:Object,
        default:()=>{
          return {
            value: 'value',
            label: 'label',
            active: 'active'
          }
        }
      }
  })

  //const text=ref('CU示例')
  const label = ref()
  const active=computed({
      get:()=>{
        let item = getOption(props.value)   
        let isActive = false
        if(item){
          label.value =  item[props.fieldNames.label]
          isActive = item[props.fieldNames.active]
        }else{
          label.value = props.value?.toString()
        }
        //console.log("=======tag computed===========>", item)
        return isActive
      },
      set:(val:any)=>{
        //console.log('switch...', val)
      } 
    })
  const title = computed(()=>{
    // console.log(typeof props.title,props.scope )
    // console.log(  props!.title )
      let tmp = active?'请确认是否停用！' : '请确认是否启用！'
      if(typeof props.title ==='function')  tmp = props.title(props.scope)
      return tmp || "是否确认状态变更？"
  })

  const store = usePermissionStore()
  function authBtn(name:string){
    if(  store.buttons[name] ){
       return true
     }
     return false
  }
  const disabled=computed(()=>{
    //console.log('==props.name=>', props.name, )
    return props.disabled || (!authBtn(props.name))
  })

  let emits = defineEmits(['change'])
  const confirm = (e: MouseEvent) => {    
     //console.log("=confirm==>", checked.value );
     emits('change', !active.value, props.scope)
      //console.log("='Click on Yes'==>");
  }

  const cancel = (e: MouseEvent) => {
      //console.log("=Click on No==>")
  }
  function statusChange(checked: boolean | string | number, event: Event){
    //console.log("====cu==switch=============>",checked)
      //emits('change', checked, props.scope)
      return false
    }

  let optsMap = new Map()
  function getOption(key:any ){
      return optsMap.get(key)
   }
  props.options.forEach((item:any)=>{
       //const { id,name} = item
       optsMap.set(item[props.fieldNames.value],item)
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