<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getVipCommunityList, addVipCommunity, editVipCommunity } from "@/api/vip/vipCommunity"//接口
import { vipCommunityDataFace, vipCommunityFormFace, vipCommunityQueryParamsFace } from "@/interface/vipFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal } from "@/utils/ui"
import { statusOpts, statusSwitch } from '@/api/cfg'
import { refdata } from '@/hooks/refdata'
const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
    {
        label: '机构',
        propName: 'orgName',
        propCode: 'orgCode',
        width: '200px'
    },
    {
        label: '小区',
        propName: 'communityName',
        propCode: 'communityCode',
        width: '300px'
    },
    {
        label: '状态',
        propName: 'status',
        switchProps: {
            name: "vipCommunity:status",
            onChange: statusChg,
        },
        options: statusSwitch,
        width: '100px'
    },
    {
        label: '创建时间',
        propName: 'crtTime',
        width: '160px'
    },
    {
        label: '创建人',
        propName: 'crtName',
        width: '120px'
    },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '160px'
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
        replaceFields: {
            children: "children",
            label: "orgName",
            key: "id",
            value: "orgCode",
        },
        span: 24
    },
    {
        inputProps: {},
        label: '小区编号',
        propName: 'communityCode',
        placeholder: '请输入小区编号',
        rules: [
            {
                required: true,
                message: '请输入小区编号'
            }
        ],
        span: 24
    },
    {
        inputProps: {},
        label: '小区名称',
        propName: 'communityName',
        placeholder: '请输入小区名称',
        rules: [
            {
                required: true,
                message: '请输入小区名称'
            }
        ],
        span: 24
    },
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
        label: '小区编码',
        propName: 'communityCode',
        placeholder: '请填写小区编码',
    },
    {
        label: '小区名称',
        inputProps: {},
        propName: 'communityName',
        placeholder: '请填写小区名称',
    },
    {
        selectProps: {}, // 控件类型
        label: '状态', // 控件显示的文本
        propName: 'status',
        options: statusSwitch,
        placeholder: '状态',
    },
])

const tableData = ref([] as vipCommunityDataFace[])
const form = ref({} as vipCommunityFormFace)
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
    let data = await getVipCommunityList<vipCommunityDataFace>(seach.value, params)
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

function editFormChange(queryParams: vipCommunityQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addVipCommunity(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editVipCommunity(params).then(res => {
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
        if (item.propName == "orgCode" || item.propName == "loginName") {
            item.disabled = false
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
        // editForm.value.setFormVal({ status: 1 })
    }
    form.value.status = 1
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: vipCommunityDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "loginName") {
            item.disabled = true
        }
    })
    let { id, communityCode, communityName, orgCode, status } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, communityCode, communityName, orgCode, status })
        }
    })
}
function statusChg(checked: Boolean, row: any) {
    row.status = checked ? 2 : 3
    editVipCommunity(row).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}
//删除操作
// function del(row: vipCommunityDataFace) {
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
            <cu-button type="primary" icon="plus" @click="add">
                新增小区
            </cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData">
            <template #toolbar class="inner-toolbar">
            </template>

            <template #action="{ scope }">
                <cu-button @click="edit(scope)" icon="edit" shape="round" size="small"></cu-button>
                <!-- <cu-button class="action-btn" @click="del(scope)" type="" shape="round" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" width="500px" @ok="handleOk"
            @cancel="handleCancel">
            <cu-form :form-items='fieldData' ref="editForm">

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