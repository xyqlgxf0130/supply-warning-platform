<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getPrintDeviceList, addPrintDevice, editPrintDevice } from "@/api/merchant/printDevice"//接口
import { PrintDeviceDataFace, PrintDeviceFormFace, PrintDeviceQueryParamsFace } from "@/interface/merchant"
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
        width: '200px'
    },
    {
        label: '商户编号',
        propName: 'mchNo',
        width: '190px'
    },
    {
        label: '门店编号',
        propName: 'shopNo',
        width: '110px'
    },
    {
        label: '播报类型',
        propName: 'printType',
        width: '100px'
    },
    {
        label: '播报接口',
        propName: 'printMethod',
        width: '100px'
    },
    {
        label: '语音播报打印设备id',
        propName: 'deviceId',
        width: '160px'
    },
    {
        label: '语音播报用户id',
        propName: 'printUserId',
        width: '130px'
    },
    {
        label: '语音播报token',
        propName: 'printToken',
        width: '130px'
    },
    {
        label: '语音播报音量',
        propName: 'printVol',
        width: '120px'
    },
    {
        label: '打印页数',
        propName: 'printCnt',
        width: '100px'
    },
    {
        label: '语音播报收款消息后缀',
        propName: 'printSuffix',
        width: '180px'
    },
    {
        label: '语音播报打印模式',
        propName: 'printContext',
        width: '150px'
    },
    {
        label: '创建时间',
        propName: 'crtTime',
        width: '160px'
    },
    {
        label: '创建人',
        propName: 'crtName',
        width: '100px'
    },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '160px'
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
        label: '商户编号',
        propName: 'mchNo',
        placeholder: '请输入支付商户编号',
        rules: [
            {
                required: true,
                message: '请填写支付商户编号'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '门店编号',
        propName: 'shopNo',
        placeholder: '请输入门店编号',
        span: 24,
    },
    {
        inputProps: {},
        label: '播报类型',
        propName: 'printType',
        placeholder: '请输入播报类型',
        span: 24,
    },
    {
        inputProps: {},
        label: '播报接口',
        propName: 'printMethod',
        placeholder: '请输入播报接口',
        span: 24,
    },
    {
        inputProps: {},
        label: '打印设备id',
        propName: 'deviceId',
        placeholder: '请输入语音播报打印设备id',
        rules: [
            {
                required: true,
                message: '请输入语音播报打印设备id'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '用户id',
        propName: 'printUserId',
        placeholder: '请输入语音播报用户id',
        span: 24,
    },
    {
        inputProps: {},
        label: '播报token',
        propName: 'printToken',
        placeholder: '请输入语音播报token',
        span: 24,
    },
    {
        inputProps: {},
        label: '播报音量',
        propName: 'printVol',
        placeholder: '请输入语音播报音量',
        span: 24,
    },
    {
        numberProps: {},
        label: '打印页数',
        propName: 'printCnt',
        placeholder: '请输入打印页数',
        span: 24,
    },
    {
        selectProps: {},
        label: '收款消息后缀',
        propName: 'printSuffix',
        placeholder: '请输入语音播报收款消息后缀',
        options: [
            { label: "开启", value: 1 },
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '打印模式',
        propName: 'printContext',
        placeholder: '请输入语音播报打印模式',
        span: 24,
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
        label: '支付商户编号',
        propName: 'mchNo',
        placeholder: '请填写支付商户编号',
    },
    {
        inputProps: {},
        label: '语音播报打印设备id',
        propName: 'deviceId',
        placeholder: '请填写语音播报打印设备id',
    },
    {
        inputProps: {},
        label: '语音播报用户id',
        propName: 'printUserId',
        placeholder: '请填写语音播报用户id',
    },
    {
        inputProps: {},
        label: '门店编码',
        propName: 'shopNo',
        placeholder: '请填写门店编码',
    },
])

const tableData = ref([] as PrintDeviceDataFace[])
const form = ref({} as PrintDeviceFormFace)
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
    let data = await getPrintDeviceList<PrintDeviceDataFace>(seach.value, params)
    tableData.value = data.rows
    tableData.value.forEach(function (e) {
        e.printSuffix = e.printSuffix == 1 ? "开启" : ""
    })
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

function editFormChange(queryParams: PrintDeviceQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addPrintDevice(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editPrintDevice(params).then(res => {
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
async function edit(row: PrintDeviceDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    let { id, orgCode, mchNo, shopNo, printType, printMethod, deviceId, printUserId, printToken, printVol, printCnt, printSuffix, printContext } = row
    printSuffix = printSuffix == "开启" ? 1 : ""
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, mchNo, shopNo, printType, printMethod, deviceId, printUserId, printToken, printVol, printCnt, printSuffix, printContext })
        }
    })
}
//删除操作
// function del(row: PrintDeviceDataFace) {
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
            <cu-button name="print:add" type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 2500 }">

            <template #orgCode="{ scope }">
                <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
            </template>
            <template #action="{ scope }">
                <cu-button name="print:edit" icon="edit" @click="edit(scope)" type="" shape="round" size="small"></cu-button>
                <!-- <cu-button icon="edit" @click="del(scope)" type="" shape="round" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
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