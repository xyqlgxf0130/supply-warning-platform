<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrder, getMerOrder, refund, refundApply } from "@/api/order/order"
import { DataFace, OrderLookupFace, OrderRefundFormFace, OrderRefundHandleFace, RefundFormFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal } from "@/utils/ui"
import { statusOpts, orderTypes, payTypes, replacePays, sceneTypes } from "@/api/cfg"
import datetool from '@/utils/dateTool'
import { queryExpFile, downloadFile } from "@/api/export/xls"
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
    // {
    //     label: '机构',
    //     propName: 'orgCode',
    //     key: 'orgCode',
    //     width: '160px'
    // },
    {
        label: '申请时间',
        propName: 'crtTime',
    },
    {
        label: '文件名',
        propName: 'fileName',
    },
    {
        label: '状态',
        propName: 'status',
        slot: 'status',
        width: '120px'
    },

    // {
    //     label: '商户编号',
    //     propName: 'merNo',
    //     width: '100px'
    // },
    // {
    //     label: '商户名称',
    //     propName: 'merName',
    //     width: '110px'
    // },
    {
        label: '操作员',
        propName: 'userId',
        width: '160px',
    },
])
const txnSearchDate = ref<any>([])
txnSearchDate.value = [datetool.dayStart(-1), datetool.dayEnd()]

const searchFiled = refdata.itemsRef([
    // {
    //     label: '基础筛选：',
    //      titleProps: {},
    //     propName: 'orgTag',
    //     //placeholder: '请选择商户，输入搜索',
    // },
    {
        datePicker: {
            isRange: true,
            showTime: true,
        },
        label: '请求时间',
        propName: 'txntimeRange',
        propNames: {
            start: 'startTime',
            end: 'endTime',
        },
        defaultValue: txnSearchDate,
        rules: [
            {
                required: true,
                message: '请选择起始时间'
            }
        ],
    },
    // {
    //     label: '机构',
    //    orgSelect: {},
    //     propName: 'orgCode',
    //     placeholder: '请选择机构名称',
    //     replaceFields: {
    //         children: "children",
    //         label: "orgName",
    //         key: "id",
    //         value: "orgCode",
    //     },
    // },    
    {
        selectProps: {},
        label: '',
        propName: 'status',
        options: statusOpts,
        placeholder: '状态',
    }
])
// const refundInfo = ref({} as DataFace)
const tableData = ref([] as DataFace[])
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
// const orderFrom = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    //后台默认seach.value.userId =  adminUserId
    let data = await queryExpFile<any>(seach.value, params)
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
let sAction = ''
const sFormRef = ref()
function download(row: any) {
    downloadFile(row.path, '当日交易')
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


// function handleChg(row: DataFace) { }
//查询
// async function handleLookup(row: DataFace) {
//     let { merOrderNo } = row
//     let data: OrderLookupFace = {
//         merOrderNo,
//     }
//     let dataList = await getMerOrder(data)
//     message.success('查询成功');
//     // console.log("dataList",dataList);
// }

//直接退款
// const form = ref({} as OrderRefundFormFace)
// const form = ref({} as RefundFormFace)
// async function handleRefund(row: DataFace) {
//     dlgVisible.value = true
//     form.value = {
//         addType: true
//     }
//     nextTick(() => {
//         if (editForm.value) {
//             editForm.value.setFormVal(row)
//         }
//     })
// }
//退款申请
// async function handleRefundApp(row: DataFace) {
//     dlgVisible.value = true
//     nextTick(() => {
//         if (editForm.value) {
//             editForm.value.setFormVal(row)
//         }
//     })
// }

// async function onRefundOkChange(queryParams: OrderRefundFormFace) {
//     if (!queryParams) {
//         return
//     }
//     let params = Object.assign(queryParams, form.value)
//     // console.log("params", params)
//     if (form.value.addType) {
//         let { merOrderNo, payAmt, memo } = params
//         let amount = payAmt
//         let info: OrderRefundHandleFace = {
//             merOrderNo,
//             amount,
//             memo
//         }
//         let data = await refund(info)
//         dlgVisible.value = false
//         message.success('退款成功');
//     } else {
//         let { merOrderNo, payAmt } = params
//         let amount = payAmt
//         let info: OrderRefundHandleFace = {
//             merOrderNo,
//             amount
//         }
//         let res = await refundApply(info)
//         dlgVisible.value = false
//         message.success('申请成功');
//     }
// }

// function handleCancel() {
//     if (editForm.value) {
//         editForm.value.resetForm()
//     }
//     dlgVisible.value = false
// }

onMounted(() => {
    //getTableData()
})

// const buttons = [//
//     { name: 'app:btn_edit', label: "退款申请", onClick: handleRefundApp, visible: (scope: DataFace) => { return (scope.status == 'S' && scope.orderType !== '03') } },
//     { name: 'refund', label: "退  款", onClick: handleRefund, color: 'red', visible: (scope: DataFace) => { return (scope.status == 'S' && scope.orderType !== '03') } },
//     { name: 'query', label: "查  询", onClick: handleLookup, color: 'blue', visible: (scope: DataFace) => { return scope.status == 'T' || scope.status == 'N' ? true : false } },
// ]

</script>

<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>
        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            actionWidth="auto" @pagechange="getTableData">
            <template #action="{ scope }">
                <cu-button type="primary" @click="download(scope)" v-if="scope.status === '2'">
                    下载
                </cu-button>
            </template>
        </cu-table>

    </div>
</template>
<style lang="less" scoped>
.action-btn {
    margin-right: 10px;

    &:last-child {
        margin-right: 0px;
    }
}

.orderInfo {
    margin-bottom: 30px;
}
</style>