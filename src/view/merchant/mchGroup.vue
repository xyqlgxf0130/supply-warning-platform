<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMchGroupList, addMchGroup, editMchGroup } from "@/api/merchant/mchGroup"//接口
import { MchGroupDataFace, MchGroupFormFace, MchGroupQueryParamsFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import mchMultiVue from './mchMulti.vue'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '机构',
        propName: 'orgName',
        propCode: 'orgCode',
        width: '220px'
    },
    // {
    //     label: '商户组id',
    //     propName: 'merGroupId',
    // },
    {
        label: '商户组名称',
        propName: 'groupName',
    },
    {
        label: '更新时间',
        propName: 'updTime',
    },
    {
        label: '更新人',
        propName: 'updName',
    },
])
const fieldData = refdata.itemsRef([
    {
        label: '机构名称',
        orgSelect: {},
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        rules: [
            {
                required: true,
                message: '请选择机构名称'
            }
        ],
        span: 24,
        replaceFields: {
            children: "children",
            label: "orgName",
            key: "id",
            value: "orgCode",
        },
    },
    {
        inputProps: {},
        label: '商户组名称',
        propName: 'groupName',
        placeholder: '请输入商户组名称',
        rules: [
            {
                required: true,
                message: '请输入商户组名称'
            }
        ],
        span: 24,
    },
    // {

    //     inputProps: {
    //         type: 'textarea',
    //     },
    //     label: '商户号',
    //     propName: 'merNo',
    //     placeholder: '请输入商户号',
    // },
])
const searchFiled = refdata.itemsRef([
    {
        label: '机构名称',
        orgSelect: {},
        propName: 'orgCode',
        placeholder: '请选择机构名称',
    },
    {
        inputProps: {},
        label: '组名',
        propName: 'groupName',
        placeholder: '请填写组名',
    },
    {
        label: '商户号',
        merSelect: {},
        propName: 'merNo',
        placeholder: '请填写商户号',
    },
])

const tableData = ref([] as MchGroupDataFace[])
const form = ref({} as MchGroupFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getMchGroupList<MchGroupDataFace>(seach.value, params)
    tableData.value = data.rows
    pageOptions.total = data.total
    loading.value = false
}

function handleSearch(pagination: PaginationFace) {
    let { pageSize, current } = pagination
    pageOptions.pageSize = pageSize
    pageOptions.current = current
    getTableData()
}
function searchChange(searchParams: object) {
    if (searchParams) {
        // 执行查询
        seach.value = searchParams
    } else {
        // 执行了重置，一般默认重新请求整个不带参数的列表
        seach.value = {}
    }
    pageOptions.current = 1
    getTableData()
}
/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/

function editFormChange(queryParams: MchGroupQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addMchGroup(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editMchGroup(params).then(res => {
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
function add() {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "merGroupId") {
            item.disabled = false
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: MchGroupDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    let { merGroupId, orgCode, groupName, merNo } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ merGroupId, orgCode, groupName, merNo })
        }
    })
}
const mchMulti = ref()
let editRow: any = {}
function showMch(row: any) {
    editRow = row
    mchMulti.value?.setCheckedKeys(JSON.parse(row.merNo))
}
function mchOk(selectedKeys: (string | number)[]) {
    editRow.merNo = JSON.stringify(selectedKeys)
    console.log('====editRow.merNo =====>', selectedKeys)
    form.value.addType = false
    editFormChange(editRow)
}

//删除操作
// function del(row: MchAppDataFace) {
//     Modal.confirm({
//         title: '确定删除操作？',
//         onOk() {
//             delUser({ userId: row.status }).then(() => {
//                 message.success('删除成功');
//                 setTimeout(() => {
//                     getTableData()
//                 }, 1000)
//             })
//         },
//         onCancel() {
//         },
//        
//     });
// }

onMounted(() => {
})
const buttons = [
    { name: 'baseUser:edit', label: "修改", onClick: edit, color: 'blue', shape: 'round', iconName: 'edit', },
    {
        name: 'baseUser:del', label: "商户", onClick: showMch, color: '', shape: 'round', iconName: 'shop',
        disabled: (scope: any) => { return scope.userId === 'root' }
    },
]  
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :row-actions="buttons">

            <!-- <template #orgCode="{scope}">
                <span>{{`${scope.orgCode} / ${scope.orgName}`}}</span>
            </template>
            <template #action="{ scope }">
                <cu-popup>                    
                    <cu-button icon="edit" @click="edit(scope)"  color="blue" size="small">修改</cu-button>                    
                    <cu-button @click="showMch(scope)" 
                            icon-name="setting"  size="small">商户</cu-button>
                </cu-popup>
            </template> -->
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" width="500px"
            @cancel="handleCancel">
            <cu-form :form-items='fieldData' ref="editForm">

            </cu-form>
        </cu-dialog>
        <mch-multi-vue ref="mchMulti" @change="mchOk"></mch-multi-vue>
    </div>
</template>



<style lang="less" scoped>
.action-btn {
    margin-right: 10px;

    &:last-child {
        margin-right: 0px;
    }
}
</style>