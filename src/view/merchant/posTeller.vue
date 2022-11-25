<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getPosTellerList, addPosTeller, editPosTeller } from "@/api/merchant/posTeller"//接口
import { PosTellerDataFace, PosTellerFormFace, PosTellerQueryParamsFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { tellerFuncStr } from '@/api/cfg'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '机构编码',
        propName: 'orgName',
        propCode: 'orgCode',
        // width: '200px'
    },
    {
        label: '终端编号',
        propName: 'posNo',
        // width: '100px'
    },
    {
        label: '终端名称',
        propName: 'posName',
        // width: '150px'
    },
    {
        label: '终端操作员编号',
        propName: 'tellerNo',
        // width: '130px'
    },
    {
        label: '终端操作员名称',
        propName: 'tellerName',
        // width: '150px',
    },
    // {
    //     label: '用户功能权限',
    //     propName: 'tellerFunc',
    //     key:'tellerFunc',
    //     width:'150px'
    // },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '180px'
    },
    {
        label: '更新人',
        propName: 'updName',
        width: '100px'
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
        label: '终端编号',
        propName: 'posNo',
        placeholder: '请输入终端编号',
        rules: [
            {
                required: true,
                message: '请填写终端编号'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '终端名称',
        propName: 'posName',
        placeholder: '请输入终端名称',
        span: 24,
    },
    {
        inputProps: {},
        label: '终端操作员编号',
        propName: 'tellerNo',
        placeholder: '请输入终端操作员编号',
        rules: [
            {
                required: true,
                message: '请填写终端操作员编号'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '终端操作员名称',
        propName: 'tellerName',
        placeholder: '请输入终端操作员名称',
        span: 24,
    },
    {
        inputProps: {},
        label: '密码',
        propName: 'pwd',
        placeholder: '请输入密码',
        span: 24,
    },
    // {
    //     label: '用户功能权限',
    //     selectProps:{},
    //     propName: 'tellerFunc',
    //     placeholder: '请选择用户功能权限',
    //     options: tellerFuncStr
    // }, 
])
const searchFiled = refdata.itemsRef([
    {
        label: '机构名称',
        orgSelect: {},
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        replaceFields: {
            children: "children",
            label: "orgName",
            key: "id",
            value: "orgCode",
        },
    },
    {
        inputProps: {},
        label: '终端编号',
        propName: 'posNo',
        placeholder: '请填写终端编号',
    },
    {
        inputProps: {},
        label: '终端操作员编号',
        propName: 'tellerNo',
        placeholder: '请填写终端操作员编号',
    },
    {
        inputProps: {},
        label: '终端操作员名称',
        propName: 'tellerName',
        placeholder: '请填写终端操作员名称',
    },
])

const tableData = ref([] as PosTellerDataFace[])
const form = ref({} as PosTellerFormFace)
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
    let data = await getPosTellerList<PosTellerDataFace>(seach.value, params)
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

function editFormChange(queryParams: PosTellerQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addPosTeller(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editPosTeller(params).then(res => {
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
        if (item.propName == "orgCode") {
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
async function edit(row: PosTellerDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    let { id, orgCode, posNo, tellerNo, posName, tellerName, tellerFunc, pwd } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, posNo, tellerNo, posName, tellerName, tellerFunc, pwd })
        }
    })
}
//删除操作
// function del(row: PosTellerDataFace) {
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
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" action-width="120px">

            <!-- <template #orgCode="{ scope }">
                <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
            </template>
            <template #tellerFunc="{ scope }">
                <cu-tag :options="tellerFuncStr" :value="scope.tellerFunc"></cu-tag>
            </template> -->
            <template #action="{ scope }">
                <cu-button icon="edit" @click="edit(scope)" type="" shape="round" size="small"></cu-button>
                <!-- <cu-button icon="edit" @click="del(scope)" type="" shape="round" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" width="600px" @ok="handleOk"
            @cancel="handleCancel">
            <cu-form :form-items='fieldData' ref="editForm" label-width="150px">

            </cu-form>
        </cu-dialog>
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