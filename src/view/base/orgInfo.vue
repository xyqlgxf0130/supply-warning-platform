<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrgTree, addOrg, editOrg, delOrg } from "@/api/base/org"
import { orgTableFace, paramsFace, queryParamsFace } from "@/interface/orgFace"
import { message, Modal } from "@/utils/ui"
import { tableCols, fieldData } from '@/hooks/useRefdata';
import { refdata } from '@/hooks/refdata';
import { ColumnFace, FormItemFace } from '@/components/types/uiFace';
import jsonTool from '@/utils/jsonTool';

const tableData = ref([] as orgTableFace[])
const form = refdata.formOper()
const editForm = ref<null | HTMLFormElement>(null);
const dlgVisible = ref(false)
const loading = ref(false)
//let expandedRowKeys=ref<string[]>(['root'])
let tabKey = ref<number>(0)

tableCols.value = [
    {
        label: '机构编号',
        propName: 'orgCode',
    },
    {
        label: '机构名称',
        propName: 'orgName',
        propCode: 'memo'
    },
    // {
    //     label: '机构名称',
    //     propCode: 'orgName',
    //     propName: 'memo',
    // },
    // {
    //     label: '操作',
    //     propName: 'action',
    //     slot:'action',
    // },

] as Array<ColumnFace>

fieldData.value = [
    // {
    //     label: form.value.operType?'':'机构编号', // 控件显示的文本
    //     name: 'orgCode',
    //     disabled: form.value.operType,
    // },
    {
        label: '机构编号:', // 控件显示的文本
        propName: 'orgCode',
        placeholder: '请输入机构编号', // 默认控件的空值文本
        disabled: false,
        rules: [
            {
                required: true,
                message: '请输入机构编号'
            }
        ],
        span: 24,
    },
    {
        label: '机构名称:', // 控件显示的文本
        propName: 'orgName',
        placeholder: '请输入机构名称', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入机构名称'
            }
        ],
        span: 24,
    },
    {
        label: '备注:', // 控件显示的文本
        propName: 'memo',
        placeholder: '请输入机构备注', // 默认控件的空值文本
        span: 24,
    },
] as Array<FormItemFace<orgTableFace>>
const fields = ref()
fields.value = {
    orgCode: {
        label: '机构编号', // 控件显示的文本
        name: 'orgCode',
        placeholder: '请输入机构编号', // 默认控件的空值文本
        disabled: false,
        rules: [
            {
                required: true,
                message: '请输入机构编号'
            }
        ]
    },
    orgName: {
        label: '机构名称', // 控件显示的文本
        name: 'orgName',
        placeholder: '请输入机构名称', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入机构名称'
            }
        ]
    },
}

/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let params: paramsFace = { orgCode: '01' }
    tableData.value = await getOrgTree<orgTableFace[]>(params)
    loading.value = false
    tabKey.value = tabKey.value + 1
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
        addOrg(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editOrg(params).then(res => {
            dlgVisible.value = false
            message.success('修改成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    }

}
function handleOk(e: HTMLElement) {
    if (!editForm.value) {
        return
    }
    //启动from表单里的提交editFormChange回调处理方法
    editForm.value.submitForm(editFormChange)
}
function handleCancel() {
    if (!editForm.value) {
        return
    }
    editForm.value.resetForm()
    dlgVisible.value = false
}

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
*/

function add(row: orgTableFace) {
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value = {
        parentCode: row.orgCode,
        operType: true,
        parentName: row.orgName,
    }
    dlgVisible.value = true
    fieldData.value[0].disabled = false
}
const editFormItems = jsonTool.arrayToProps(fieldData.value)
function edit(row: orgTableFace) {
    let { id, orgCode, orgName, memo } = row
    form.value = {
        operType: false,
        id
    }
    dlgVisible.value = true
    //fieldData.value[0].disabled=true
    nextTick(() => {
        if (!editForm.value) {
            return
        }
        editForm.value.setFormVal({ orgCode, orgName, memo })
        editFormItems.orgCode.disabled = true
    })
}

function del(row: orgTableFace) {
    Modal.confirm({
        message: '确定删除机构【' + row.orgName + '】？',
        onOk: () => {
            delOrg({ id: row.id }).then(() => {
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
onMounted(() => {
    getTableData()
})

const buttons = [
    {
        name: 'baseOrg:add', label: "", onClick: add, color: 'blue',
        shape: 'round', iconName: 'add',
    },
    { name: 'baseOrg:edit', label: "", onClick: edit, shape: 'round', iconName: 'edit' },
    {
        name: 'baseOrg:del', label: "", onClick: del, color: 'red', shape: 'round', iconName: 'del',
        visible: (scope: any) => { return scope.orgCode != 'root' }
    },
]
</script>


<template>
    <div>
        <cu-table :columns="tableCols" :dataList="tableData" rowKey="id" :loading="loading" :pagination="null"
            :show-number="false" :default-expand-all="true" keepHeight="226px">
            <template #action="{ scope }">
                <button-grp :actions="buttons" :scope="scope" />
                <!-- <cu-button class="action-btn"  @click="add(scope)" type="primary" shape="round"  size="small" >
                <template #icon><PlusOutlined /></template>
            </cu-button>
            <cu-button class="action-btn"  @click="edit(scope)" type="" shape="round" size="small">
                <template #icon><EditOutlined /></template>
            </cu-button>
            <cu-button class="action-btn"  @click="del(scope)" type="" shape="round" danger  size="small" v-if="scope.id != 'root' ">
                <template #icon><DeleteOutlined /></template>
            </cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel"
            width="500px">
            <cu-form :form-items='fieldData' ref="editForm" />
        </cu-dialog>
    </div>
</template>

