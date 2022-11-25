<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive, createVNode, defineComponent } from 'vue'
import { getmenuTree, addmenu, editmenu, delmenu, getModuleList, getElementList, addElement, editElement, delElement } from "@/api/base/menu"
import { DataFace, queryParamsFace, ElementFace, } from "@/interface/menuFace"
import { DataFace as moduleDataFace } from '@/interface/moduleFace'
import { OptionFace, FormItemFace } from "@/components/types/uiFace"
import { message,Modal, } from "@/utils/ui"
import { refdata } from '@/hooks/refdata'
import jsonTool from '@/utils/jsonTool'
import eleManage from './menuElement.vue'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const tableCols=refdata.columnsRef([
    {
        label: '菜单',
        propName: 'title',
        minWidth:'320px',
        propCode:'code',
    },
    // {
    //     label: '编码',
    //     propName: 'code',
    //     width:'180px'
    // },
    // {
    //     label: 'icon',
    //     propName: 'icon',

    // },
    // {
    //     label: '操作',
    //     propName: 'action',  
    //     width:'160px'
    // },
    // {
    //     label: '功能按钮',
    //     propName:'ele',
    //     slot: 'ele', 
    //     width:'520'
    // },
])

const fieldData = refdata.itemsRef([
    {
        label: '编码', // 控件显示的文本
        propName: 'code',
        placeholder: '请输入路径编码', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入路径编码'
            }
        ]
    },
    {
        label: '菜单名称', // 控件显示的文本
        propName: 'title',
        placeholder: '请输入功能名称', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入功能名称'
            }
        ]
    },
    {
        label: '图标名称', // 控件显示的文本
        propName: 'icon',
        placeholder: '请输入图标名称', // 默认控件的空值文本
        defaultValue: ''
        // rules: [
        //     {
        //         required: true,
        //         message: '请输入图标名称'
        //     }
        // ]
    },
    // {
    //     label: '排序', // 控件显示的文本
    //     propName: 'sort',
    //     placeholder: '请输入排序', // 默认控件的空值文本
    //     //defaultValue: 99
    // },
])
const editFormFields=jsonTool.arrayToJson(fieldData.value,'propName')
const tableData = ref([] as DataFace[])
const form = refdata.formOper()
let moduleOptions:OptionFace[] = [] //ref([] as OptionFace[])
let tableKey = ref<number>(0)

let search = reactive({
    moduleId: ""
} as { [key: string]: any })

const searchFiled = refdata.itemsRef([
    {
        label: '模块', // 控件显示的文本
        propName: 'moduleId',
        placeholder: '选择模块',
        options:moduleOptions,
        selectProps:{},
        width:'auto',
        onChange:getTableData
    },
])

const editForm = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
*/
const sFormRefRef = ref()
async function getTableData() {
    await sFormRefRef.value.submitForm((queryParams:any)=>{
        search.moduleId = queryParams.moduleId
    })
    loading.value = true
    let data = await getmenuTree<DataFace[]>(search)
    tableData.value = data
    loading.value = false
    tableKey.value = tableKey.value + 1
    dataLayer(tableData.value)
}
function dataLayer(data:any[], layer=1){
    data.forEach((item:any)=>{
        item.layer = layer
        if(item.children){
            dataLayer(item.children,layer+1)
        }
    })
}
async function getOptions() {
    let data = await getModuleList<moduleDataFace>({}, { page: 1, pageSize: 99 })
    moduleOptions  = data.rows.map(item => { return { label: item.moduleName, value: item.moduleId } })
    searchFiled.value[0].options =  moduleOptions 
    sFormRefRef.value.setFormVal({
        moduleId : moduleOptions[0].value
    })
    //console.log('=====searchFiled. module=====>', searchFiled.value[0].options)
    //search.moduleId = moduleOptions[0].value
}
/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
*/
function editFormChange(queryParams: queryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    console.log(params)
    if (form.value.operType) {
        addmenu(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editmenu(params).then(res => {
            dlgVisible.value = false
            message.success('修改成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
        })
    }
}
function handleOk(e: HTMLElement) {
    //启动from表单里的提交editFormChange回调处理方法
    if (editForm.value) {
        editForm.value.submitForm(editFormChange)
    }
}
function handleCancel() {
    if (editForm.value) {
        editForm.value.resetForm()
    }
    dlgVisible.value = false
}


/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
*/

function add(row: DataFace) {
    if (editForm.value) {
        editForm.value.resetForm()
    }
    editFormFields.code.disabled = false
    form.value = {
        operType: true,
        parentId: row.id,
        moduleId: search.moduleId        
    }
    dlgVisible.value = true
}
function edit(row: DataFace) {
    let { id, code, title, icon} = row
    form.value = {
        operType: false,
        id,
    }
    // let fieldItem = fieldData.value.find(item => {
    //     return item.propName == 'code'
    // })
    // if (fieldItem) {
    //     fieldItem.disabled = true
    // }
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {   
            editFormFields.code.disabled = true
            editForm.value.setFormVal({ title, code, icon })
        }

    })
}
function del(row: DataFace) {
    Modal.confirm({
        title: '确定删除菜单【'+row.title+'】？',
        onOk: ()=>{
            delmenu({ id: row.id }).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
    });
}

/**
* 浮窗相关操作
* end
*/
const menu = ref()
const isSubMenu = ref(true)
const eleTable = ref()
async function rowClick(row: DataFace) {
    menu.value = row
    isSubMenu.value = row?.children ? (row.children?.length > 0) : false
    nextTick(()=>{
       eleTable.value?.search(menu.value?.id)
    })
}

onMounted(async () => {
    await getOptions()
    getTableData()
})
</script>

<template>    
    <div class="menu-container">
        <div class="menu-table">
            <cu-form :inline="true" :form-items="searchFiled" ref="sFormRefRef" ></cu-form>
            <cu-table rowKey="id" :columns="tableCols" :dataList="tableData" :loading="loading"
                :pagination="null" :show-number="false"  actionWidth="auto"              
                :default-expand-all="true" @row-click="rowClick" keepHeight="226px">
                <template #action="{ scope }">
                    <button-grp>
                    <cu-button  @click="add(scope)" v-if="scope.layer<3"  shape="round" color="blue"
                         size="small" iconName="add">
                    </cu-button>
                    <cu-button   @click="edit(scope)" iconName="edit" shape="round" size="small"></cu-button>
                    <cu-button  @click="del(scope)" iconName="del" shape="round" color="red" size="small"
                        v-if="scope.code !== 'adminSys'"  
                        :disabled="scope.children?true:false">           
                    </cu-button>
                    </button-grp>
                </template>
            </cu-table>
            <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
                <cu-form  :form-items='fieldData' ref="editForm" >

                </cu-form>
            </cu-dialog>
        </div>
        <div class="action-list">
            <ele-manage :menu="menu" :is-SubMenu="isSubMenu" ref="eleTable"></ele-manage>
        </div>
    </div>
</template>



<style lang="less" scoped>
.menu-container {
    display: flex;
    justify-content: space-between;
    margin: 12px 0;

    .menu-table {
        width: 60%;
    }

    .action-list {
        width: 45%;
        position: relative;
        margin-left: 2px;
        margin-top: 16px;
        //left: 55%
    }
}

.action-btn {
    margin-right: 10px;

    &:last-child {
        margin-right: 0px;
    }
}
</style>