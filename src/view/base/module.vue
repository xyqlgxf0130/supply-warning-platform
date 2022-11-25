<script lang="ts" setup>
import { onMounted, ref, nextTick, createVNode } from 'vue'
import { getModuleList, addModule, editModule, delModule } from "@/api/base/menu"
import { DataFace, queryParamsFace } from "@/interface/moduleFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal } from "@/utils/ui"
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef<DataFace>([
    {
        label: '编号',
        propName: 'moduleId',
    },
    {
        label: '模块名称',
        propName: 'moduleName',
    },
    {
        label: '备注',
        propName: 'memo',

    },
    // {
    //     label: '操作',
    //     propName: 'action',
    //     slot: 'action',
    // },

])
const fieldData = refdata.itemsRef([
    {
        label: '模块Id', // 控件显示的文本
        propName: 'moduleId',
        placeholder: '请输入模块Id', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入模块Id'
            }
        ],
        disabled: false,
        span: 24
    },
    {
        label: '模块名称', // 控件显示的文本
        propName: 'moduleName',
        placeholder: '请输入模块名称', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入模块名称'
            }
        ],
        span: 24
    },
    {
        label: '备注', // 控件显示的文本
        propName: 'memo',
        placeholder: '请输入备注', // 默认控件的空值文本
        span: 24
    },

])

const searchFiled = refdata.itemsRef<DataFace>(
    [
        {
            label: '模块名称', // 控件显示的文本
            propName: 'moduleName',
            placeholder: '模块名称',
        },
    ])

const tableData = ref([] as DataFace[])
const form = refdata.formOper()
const editForm = ref<null | HTMLFormElement>(null);


/**
 * 获取数据相关
 * start
*/

let search = {}
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getModuleList<DataFace>(search, params)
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
const sFormRefRef = ref()
function searchChange(searchParams: object) {
    if (searchParams) { // 执行查询
        search = searchParams
    } else {
        // 执行了重置，一般默认重新请求整个不带参数的列表
        search = {}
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

function editFormChange(queryParams: queryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.operType) {
        addModule(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editModule(params).then(res => {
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
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.operType = true
    let fieldItem = fieldData.value.find(item => {
        return item.propName == 'moduleId'
    })
    if (fieldItem) {
        fieldItem.disabled = false
    }
    dlgVisible.value = true
}
function edit(row: DataFace) {
    let { moduleId, moduleName, memo } = row
    form.value.operType = false
    let fieldItem = fieldData.value.find(item => {
        return item.propName == 'moduleId'
    })
    if (fieldItem) {
        fieldItem.disabled = true
    }
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ moduleName, memo, moduleId })
        }

    })
}
function del(row: DataFace) {
    Modal.confirm({
        title: '确定删除【' + row.moduleName + '】？',
        onOk() {
            delModule({ moduleId: row.moduleId }).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
        onCancel() {
        },
    });
}

/**
* 浮窗相关操作
* end
*/

onMounted(() => {
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button name="module:add" type="primary" @click="add">
                新增
            </cu-button>
        </cu-action>
        <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions"
            :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
            <template #action="{ scope }" v-if="true">
                <button-grp>
                    <cu-button @click="edit(scope)" size="small" shape="round" name="module:edit" iconName="edit"
                        color="blue">

                    </cu-button>
                    <!-- v-if="scope.moduleId !=='adminSys'" -->
                    <cu-button @click="del(scope)" size="small" shape="round" name="module:del"
                        :disabled="scope.moduleId === 'adminSys'" iconName="del" color="red">
                    </cu-button>
                </button-grp>
            </template>
        </cu-table>
        <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" width="500px" @ok="handleOk"
            @cancel="handleCancel">
            <cu-form :form-items='fieldData' ref="editForm"></cu-form>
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