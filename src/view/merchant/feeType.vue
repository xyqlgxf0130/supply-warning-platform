<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getFeeTypeList, addFeeType, editFeeType } from "@/api/merchant/feeType"//接口
import { FeeTypeDataFace, FeeTypeFormFace, FeeTypeQueryParamsFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { orgTableFace } from '@/interface/orgFace'
import jsonTool from '@/utils/jsonTool'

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
        label: '类型名称',
        propName: 'feeTypeName',
        propCode: 'feeTypeCode',
        // width: '150px'
    },
    // {
    //     label: '类型名称',
    //     propName: 'feeTypeName',
    //     width:'150px'
    // },
    {
        label: '图标',
        propName: 'urlPath',
        // width: '58px',
        imageProps: {},
    },
    // {
    //     label: '创建时间',
    //     propName: 'crtTime',
    //     width:'160px'
    // },
    // {
    //     label: '创建人',
    //     propName: 'crtName',
    //     width:'100px'
    // },
    {
        label: '更新时间',
        propName: 'updTime',
        // width: '160px'
    },
    {
        label: '更新人',
        propName: 'updName',
        // width: '100px'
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
        //allowClear:false,
        onChange: changeOrg,
    },
    {
        inputProps: {},
        label: '类型编号',
        propName: 'feeTypeCode',
        placeholder: '请填写类型编号',
        rules: [
            {
                required: true,
                message: '请选择机构名称'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '类型名称',
        propName: 'feeTypeName',
        placeholder: '请填写类型名称',
        rules: [
            {
                required: true,
                message: '请选择机构名称'
            }
        ],
        span: 24,
    },
    // {
    //     inputProps: {},
    //     label: '图片地址',
    //     propName: 'urlPath',
    //     placeholder: '请填写图片地址',
    // }, 
    {
        type: 'upload',
        label: '图片上传',
        propName: 'urlPath',
        placeholder: '请填写图片地址',
        disabled: true,
        span: 24,
    },
])
let formItems = jsonTool.arrayToJson(fieldData.value, 'propName')
function changeOrg(code: string) {
    //console.log(code, formItems)
    formItems.urlPath.disabled = !code
    formItems.urlPath.query = {
        orgCode: code,
    }
}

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
        propName: 'feeTypeCode',
        placeholder: '请填写类型编号',
    },
    {
        inputProps: {},
        label: '类型名称',
        propName: 'feeTypeName',
        placeholder: '请填写类型名称',
    },
])

const tableData = ref([] as FeeTypeDataFace[])
const form = ref({} as FeeTypeFormFace)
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
    let data = await getFeeTypeList<FeeTypeDataFace>(seach.value, params)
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

function editFormChange(queryParams: FeeTypeQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addFeeType(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editFeeType(params).then(res => {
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
    }
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: FeeTypeDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "loginName") {
            item.disabled = true
        }
    })
    let { id, orgCode, feeTypeCode, feeTypeName, urlPath } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, feeTypeCode, feeTypeName, urlPath })
        }
    })
}
//删除操作
// function del(row: FeeTypeDataFace) {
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

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading" rowKey='id'
            @pagechange="getTableData" actionWidth="150px">
            <!-- <template #toolbar class="inner-toolbar">
                <div class="toolbar-btns">
                    <cu-button type="primary" icon="plus" @click="add">
                        新增
                    </cu-button>
                </div>
            </template> -->

            <template #img="{ scope }">
                <cu-image :src='scope.urlPath' :preview='false' />
            </template>
            <template #action="{ scope }">
                <cu-button icon="edit" @click="edit(scope)" type="" shape="round" size="small"> </cu-button>
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel"
            width="600px">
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