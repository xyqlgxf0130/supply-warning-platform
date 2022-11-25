<template>
  <span>
     <el-select :key="comKey"
        style="min-width:160px"
        v-bind="props" 
        v-model="checkedVal"
        :clearable="allowClear"
        filterable  remote
        :remote-method="handleSearch"
    >
      <template v-for="(item, index) in optionData" :key="item.merNo" >
          <el-option :value="item.merNo" :label="item.merName"  
                      @click="onChange(item.merNo,item)">
            {{ item.merName }} 
            <span style="color: var(--el-text-color-secondary); font-size: 13px;" >
                【{{ item.merNo }}】
            </span>
          </el-option>
        </template>
      <!-- <a-select-option value="" >
          <div><span>上一页</span> <span>上一页</span></div>
      </a-select-option> -->
    </el-select> 
  </span>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name:'merSelect'
})
</script>
<script lang="ts" setup>
import { getMchPayList as getMchList } from "@/api/merchant/mchPay"//接口
// import { mchList as getMchList } from "@/api/basicInformation/mch"
import { MchPayDataFace } from "@/interface/merchant"
import {onMounted, ref,watch, computed,PropType } from 'vue'

const props = defineProps({
      /** 表格加载 */
      loading: {
        type: Boolean,
        default: false
      },
      modelValue:{
          type:[String,Number],
          default: null
      },
      allowClear:{
        type: Boolean,
        default: true
      },
      query:{
        type:Object,
      },
      size:{
          type:String,
          default:'small'
      },
      placeholder:{
          type:String,
          default:'请选择商户'
      },
      disabled:{
          type:Boolean,
          default:false
      },
      //外部数据
      data:{
          type:Array as PropType<MchPayDataFace[]>,
      },
      // fieldNames:{
      //     type:Object,
      //     default: function() {
      //           return {
      //               label:"merName",                
      //               key:"id",
      //               value:"merNo",
      //           }
      //       }
      // },
      /** 是否显示工具栏 */
      toolbar: {
        type: Boolean,
        default: true
      },
      /** 是否显示操作提示 */
      tips: {
        type: Boolean,
        default: false
      },
  })
    onMounted(()=>{
        getOptions()
    })
    // watch( ()=>props.data, (newValue:any) => {
    //       optionData.value = newValue
    // })
    var checkedVal = computed({
      get:()=>{
        getOptions()
        return props.modelValue
      },
      set:(code)=>{       
          emits( 'update:modelValue', code)
      }
    })

    const optionData= computed(()=>{
      //console.log("======mer optionData==========>", props.data)
        if(props.data) 
            return props.data
        return resData.value
    })
  
  const emits = defineEmits(['select', 'change', 'update:modelValue' ])
  const comKey = ref(0)
  const resData = ref([] as MchPayDataFace[])
  let searchText = ''
  async function getOptions(){
        let params = { pageSize:30, page: 1 }
        let query:any = {}
        if(props.query ) query=props.query
        query.merName=searchText
        let res = await getMchList<MchPayDataFace>( query, params)
        resData.value = res.rows
        comKey.value = comKey.value + 1
        //console.log('====mer=getOptions=======>',res, res.rows)
    }
    //查询机构对应的角色
  function onSelect(code:string, option:any){
        //nextTick(()=>{})    
        //console.log('=====mer onSelect=======>',code, option )
        emits('select',code)
  } 
  function onChange(code:string,option:any){
    // console.log('=====mer onSelect=======>',code, option )
        emits('change',code, option)
  }
  const handleSearch = (val: string) => {
    searchText = val
    getOptions()
  }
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