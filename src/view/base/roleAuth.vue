<script lang="ts">
import { defineComponent, PropType } from 'vue'
export default defineComponent({
  name: 'roleAuth'
})
</script>
<script lang="ts" setup>
import { ref,nextTick, defineExpose, defineProps,onMounted, computed } from 'vue'
//import { DataFace, queryParamsFace,authFromFace} from "@/interface/roleFace"
import  { PaginationFace, OptionFace } from "@/components/types/uiFace"
import { DataFace as moduleDataFace} from "@/interface/moduleFace"
import { DataFace as menuDataFace} from "@/interface/menuFace"
import { getElementList, } from "@/api/base/menu"
import { refdata } from '@/hooks/refdata';
import { getmenuTree } from '@/api/base/menu'
import eleManage from './menuElement.vue'
import { getModuleList } from "@/api/base/menu"

const checkedKeys = ref([] as string[])
const treeRef = ref()
 
    /**
     * 浮窗相关操作
     * end
     * 授权相关操作
     * strat
    */
   const props=defineProps({
        // moduleId:{
        //      type:[String,Number],     
        // },
        roleMenu:{
            type:Array,
            default:[]
        }
   })

   let module = '' //tabsModule.value
   //const fieldNames: TreeProps['fieldNames'] = {children:'children', title:'title', key:'id' }
    let menuTree = ref([] as menuDataFace[])
    let menuData:any={}
    const eleTable =ref()
    const selectedKeys=ref([] as String[])
    async function getMenuOptions(){
        let moduleId = tabsModule.value//props.moduleId
        menuTree.value =[]
        let data = await getmenuTree<menuDataFace[]>({moduleId})
        menuTree.value = data
        
    } 
    const comKey = ref(1)
    const menuOptions=computed(()=>{  
        //console.log('==getAuthByRoleId333====>',props.roleMenu) 
        chkMenu(props.roleMenu) 
        comKey.value = comKey.value +1
        return menuTree.value
    })
    function chkMenu(roleMenu:any){
        menuData=[]
        menuData = roleMenu.find((item:any) => {
                return item.moduleId == tabsModule.value;
        })
        //console.log('props.roleMenu===>', menuData, props.roleMenu)
        if(menuData){
            //console.log("menuData--》",data.length, data)
            let tmp:any[]=[]
            tmp = tmp.concat( menuData.menuIds? menuData.menuIds : [] )  
            delSubMenu(menuTree.value, tmp)
            checkedKeys.value = tmp
            //console.log("===delSubMenu-checkedKeys====》",checkedKeys.value)
        }
    }
    function delSubMenu(data:any, ids:any[] ){
        //console.log("delSub--》",ids)
        let tmp=[]
        data?.forEach((item:any)=>{
            //console.log("====del sub===id====>", item, item.id)
            let key = item.id || item.key  
            if(item.children && item.children.length){                
                 let pos = ids.indexOf(key)    
                if(pos>-1) {
                    ids.splice(pos,1)
                }
                delSubMenu(item.children,ids)
            }
        })
    }
    const moduleOptions:any=ref(ref([] as OptionFace[]))
    const tabsModule =ref<string|number>("")
    async function getOptions(){
        let data= await getModuleList<moduleDataFace>({}, { page: 1, pageSize: 99 })
        moduleOptions.value = data.rows.map(item=>{ return { label:item.moduleName,value:item.moduleId }})   
        tabsModule.value = moduleOptions.value[0].value        
        getMenuOptions()
    }
    function chgSys(val:any){
        //console.log('chgSys===>',val)
        tabsModule.value = val
        getMenuOptions()
    }

    let moduleFiled = refdata.itemsRef<moduleDataFace>(
        [
            {
                label: '',
                propName: 'moduleId',
                placeholder: '选择模块',
                options: moduleOptions,
                selectProps:{},
                //size:"default",
                onChange: chgSys,
                width: '180px'
            },
        ])

    const eltableCols = refdata.columnsRef([
        {
            label: '功能按钮',
            propName: 'name',
            width:'220px',
            propCode:'code',
        },
    ])

    const emits = defineEmits(['change'])
    //function changemenu(Keys:string[],e:any )
    function changemenu(node:any, evt:any,){
        //console.log("==1111==>", node, "===222...", evt,)
       if(menuData) menuData.menuIds = []
       evt.checkedKeys?.forEach((item:String)=>{
           menuData.menuIds.push(item)
       })
       evt.halfCheckedKeys.forEach((x:String)=>{
           menuData.menuIds.push(x)
       })
       checkedKeys.value = evt.checkedKeys 
        //emits('change', menuData, evt.checkedKeys, )
        //console.log("changemenu=====>",e)
    }
    function changeElem(Keys:string[]){
        // let data = authFrom.menu.find((item) => {
        //     return item.moduleId == tabsModule.value;
        // })
       // console.log('changeElem... changed: ', Keys);
       if(menuData) menuData.elementIds = Keys
       
    }
    const menu:any = ref({})
    const menuLayer = ref(0)
    function treeClick(data:any, node:any, ){//(row: menuDataFace) {
        //console.log( "treeClick...", data, '==node==>',node,)
        menu.value = {id: data.id, title:data.label}
        eleTable.value?.search(data.id, menuData.elementIds) 
        //console.log('treeClick==>', menuData?.elementIds)
        //searchEle(menu.value.id)
    }
    const elementData =ref([])
    async function searchEle(menuId: string) {
        //console.log("search func...", menuId, )
        let data = await getElementList<any>(menuId)
        elementData.value = data.records

        eleTable.value.setSelectedKeys(menuData?.elementIds)
    }
    onMounted(()=>{
        //console.log('=====roule auth mounted================')  
        getOptions()  
    })
    defineExpose({
        getOptions,
    })
</script>

<template>
  <div> 
      <div style="display:flex;flex-flow:row;justify-content: flex-start;" >
        <div>
            <cu-form :form-items="moduleFiled" :inline="true" size="default" ref="sFormRefRef"></cu-form>
            <el-tree style="width:220px; "  :key="1000 + comKey"
                ref="treeRef"
                :height="580"
                node-key="id"
                :data="menuOptions"
                @check="changemenu"
                show-checkbox
                @node-click="treeClick"
                :defaultExpandAll="true"
                :expand-on-click-node="false"
                :default-checked-keys="checkedKeys"
            />
        </div>
        <ele-manage style="align-items: center;" 
            :menu="menu" :isEditable="false"  @check="changeElem" ref="eleTable">
        </ele-manage> 
        <!-- <div>  
            <tu-tag>《{{menu.title}}》</tu-tag>
            <cu-table :columns="eltableCols" :dataList="elementData" 
                :pagination="null" 
                :show-number="false"
                :showCheckbox="true" 
                ref="eleTable" >
            </cu-table>
        </div> -->
       </div>
  </div>
</template>

<style lang="less" scoped>
    .action-btn{
        margin-right:10px;
        &:last-child{
            margin-right:0px;
        }
    }
</style>