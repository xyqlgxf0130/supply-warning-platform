<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMchTypeList, addMchType, editMchType } from "@/api/merchant/mchType"//接口
import { MchTypeDataFace, MchTypeFormFace, MchTypeQueryParamsFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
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
    {
        label: '类型编号',
        propName: 'merTypeCode',
    },
    {
        label: '类型名称',
        propName: 'typeName',
    },
    // {
    //     label: '正率',
    //     propName: 'posRate',
    // },
    // {
    //     label: '线路速率',
    //     propName: 'lineRate',
    // },
    // {
    //     label: 'url地址',
    //     propName: 'urlPath',
    //     ellipsis:true
    // },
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
        label: '类型编号',
        propName: 'merTypeCode',
        placeholder: '请输入类型编号',
        rules: [
            {
                required: true,
                message: '请输入类型编号'
            },
            {
                max: 2, message: '最多为2位'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '类型名称',
        propName: 'typeName',
        placeholder: '请输入类型名称',
        rules: [
            {
                required: true,
                message: '请输入类型名称'
            }
        ],
        span: 24,
    },
    // {
    //     inputProps: {},
    //     label: '正率',
    //     propName: 'posRate',
    //     placeholder: '请输入正率',
    //     rules: [
    //         {
    //             max:4,message:'最多为4位'
    //         },
    //         {
    //             pattern:integer,message:'请输入纯数字'
    //         }
    //     ]
    // },
    // {
    //     inputProps: {},
    //     label: '线路速率',
    //     propName: 'lineRate',
    //     placeholder: '请输入线路速率',
    //     rules: [
    //         {
    //             max:4,message:'最多为4位'
    //         },
    //         {
    //             pattern:integer,message:'请输入纯数字'
    //         }
    //     ]
    // },
    // {
    //     inputProps: {},
    //     label: 'url地址',
    //     propName: 'urlPath',
    //     placeholder: '请输入url地址',
    //     rules:[
    //         {pattern:URL,message:'请输入正确的网址'}
    //     ]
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
        label: '类型编号',
        propName: 'merTypeCode',
        placeholder: '请输入类型编号',
        rules: [
            {
                max: 2, message: '最多为2位'
            }
        ]
    },
    {
        inputProps: {},
        label: '类型名称',
        propName: 'typeName',
        placeholder: '请输入类型名称',
    },
])

const tableData = ref([] as MchTypeDataFace[])
const form = ref({} as MchTypeFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
async function getOptions() {
}

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getMchTypeList<MchTypeDataFace>(seach.value, params)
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

function editFormChange(queryParams: MchTypeQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addMchType(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editMchType(params).then(res => {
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
async function edit(row: MchTypeDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    let { id, orgCode, merTypeCode, typeName, posRate, lineRate, urlPath, orgName } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, merTypeCode, typeName, posRate, lineRate, urlPath, orgName })
        }
    })
}
//删除操作
// function del(row: MchTypeDataFace) {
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
    getOptions()
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 1200 }">

            <template #action="{ scope }">
                <cu-button icon="edit" @click="edit(scope)" type="" shape="round" size="small"></cu-button>
                <!-- <cu-button icon="edit" @click="del(scope)" type="" shape="round" danger size="small">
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