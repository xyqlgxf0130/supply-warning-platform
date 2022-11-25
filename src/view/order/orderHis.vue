<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrderHis, getMerOrder, refund, refundApply, orderCols } from "@/api/order/order"
import { OrderHisDataFace, OrderLookupFace, OrderRefundFormFace, OrderRefundHandleFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message } from "@/utils/ui"
import { payTypes, txnStatus, replacePays, orderTypes, sceneTypes } from '@/api/cfg'
import dateTool from '@/utils/dateTool'
import refundForm from './refund.vue'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const txnSearchDate = dateTool.dayRange(-30)
const searchFiled = refdata.itemsRef([
    {
        label: '基础筛选：',
         titleProps: {},
        propName: 'orgTitle',
        //placeholder: '请选择商户，输入搜索',
    },
    {
        label: '机构名称',
        orgSelect: {},
        propName: 'orgCode',
        placeholder: '请选择机构名称',
    },
    {
        datePicker: {showTime:true, isRange: true},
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
                message: '请选择交易起始时间'
            }
        ],
    },
    {
        label: '',
         merSelect:{},    propName: 'merNo',
        placeholder: '请选择商户，输入搜索',
    },
    // {
    //     label: '',
    //     inputProps: {},
    //     propName: 'posNo',
    //     placeholder: 'pos编号',
    //     width:'100px'
    // },
    {
        label: '订单筛选：',
         titleProps: {},
        propName: 'orgTitle',
        //placeholder: '请选择商户，输入搜索',
    },
    {
        inputProps: {},
        label: '商户订单号',
        propName: 'merOrderNo',
        placeholder: '请填写商户订单编号',
    },
    {
        selectProps:{},
        label: '',
        propName: 'status',
        options: txnStatus,
        placeholder: '交易状态',
    },
    {
        label: '',
        selectProps:{},
        propName: 'payType',
        options: payTypes,
        placeholder: '支付渠道',
    },
    {
        selectProps:{},
        label: '',
        propName: 'orderType',
        options: orderTypes,
        placeholder: '订单类型',
    },
    {
        inputProps: {},
        label: '平台订单号',
        propName: 'vsOrderNo',
        placeholder: '请填写平台订单号',
    },
    {
        label: '银行订单号',
        inputProps: {},
        propName: 'txnOrderNo',
        placeholder: '请填写银行商户订单号',
    },
    // {
    //     label: '第三方订单编号',
    //     inputProps: {},
    //     propName: 'platOrderNo',
    //     placeholder: '请选择第三方订单编号',
    // },
    // {
    //     label: '门店编号',
    //     inputProps: {},
    //     propName: 'shopNo',
    //     placeholder: '请填写门店编号',
    // },
    // {
    //     label: '营销活动',
    //     inputProps: {},
    //     propName: 'actId',
    //     placeholder: '请填写营销id',
    // },
    {
        label: '会员筛选：',
         titleProps: {},
        propName: 'orgTitle',
        //placeholder: '请选择商户，输入搜索',
    },
    {
        label: '会员号',
        inputProps: {},
        propName: 'vipNo',
        placeholder: '请填写会员号',
    },
    {
        label: '支付手机号',
        inputProps: {},
        propName: 'phone',
        placeholder: '请填写支付手机号',
    },
    // {
    //     label: '二维码id',
    //     inputProps: {},
    //     propName: 'qrcode',
    //     placeholder: '请填写二维码id',
    // },

    // {
    //     label: '业务模块',
    //     inputProps: {},
    //     propName: 'merType',
    //     placeholder: '请填写业务模块',
    // },
])
//申请退款
const orderRefundData = refdata.itemsRef(
 [
    {
        tagProps: {},
        label: '商户订单号',
        propName: 'merOrderNo',
    },
    {
        tagProps: {},
        label: '状态',
        propName: 'status',
        options: txnStatus,
    },
    {
        inputProps: {},
        label: '退款金额',
        propName: 'payAmt',
        placeholder: '',
        rules: [
            {
                required: true,
                message: ''
            }
        ],
    },
])
//退款
const fieldData = refdata.itemsRef([
    {
        tagProps: {},
        label: '商户订单号',
        propName: 'merOrderNo',
    },
    {
        label: '机构名称',
        tagProps: {},
        propName: 'orgName',
    },
    {
        tagProps: {},
        label: '支付手机号',
        propName: 'phone',
    },
    {
        tagProps: {},
        label: '订单类型',
        propName: 'orderType',
        options: orderTypes,
    },
    {
        tagProps: {},
        label: '交易时间',
        propName: 'txnTime',
    },
    {
        tagProps: {},
        label: '支付类型',
        propName: 'payType',
        options: payTypes,
    },
    {
        tagProps: {},
        label: '交易金额',
        propName: 'txnAmt',
    },
    {
        tagProps: {},
        label: '场景类型',
        propName: 'sceneType',
        options: sceneTypes,
    },
    {
        tagProps: {},
        label: '实付金额',
        propName: 'payAmt',
    },
    {
        tagProps: {},
        label: '状态',
        propName: 'status',
        options: txnStatus,
    },
    {
        inputProps: {},
        label: '退款金额',
        propName: 'payAmt',
        placeholder: '',
        rules: [
            {
                required: true,
                message: ''
            }
        ],
    },
    {
        inputProps: {},
        label: '退款描述',
        propName: 'memo',
        placeholder: '请输入退款描述',
    },
])

const tableData = ref([] as OrderHisDataFace[])
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const tableCols = refdata.columnsRef(orderCols)

/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getOrderHis<OrderHisDataFace>(seach.value, params)
    tableCols.value = refdata.filterCols(orderCols, data.showCol)
    tableData.value = data.rows
    pageOptions.total = data.total
    loading.value = false
}

function handleSearch(pagination: PaginationFace) {
    if(pagination){
        let { pageSize, current } = pagination
        pageOptions.pageSize = pageSize
        pageOptions.current = current
        getTableData()
    }
    else{
        pageOptions.current = 1
        sFormRef.value.submitForm(searchChange)
    }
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

//查询
async function handleLookup(row: OrderHisDataFace) {
    let { merOrderNo } = row
    let data: OrderLookupFace = {
        merOrderNo
    }
    let dataList = await getMerOrder(data)
    message.success('查询成功');
}

//直接退款
const form = ref({} as OrderRefundFormFace)
const refundInfo = ref({} as OrderHisDataFace)
// async function handleRefund(row: OrderHisDataFace) {
//     refundInfo.value = row
//     dlgVisible.value = true
//     nextTick(() => {
//         if (editForm.value) {
//             editForm.value.setFormVal(row)
//         }
//     })
// }
const refundRef = ref()
async function handleRefund(row: OrderHisDataFace) { 
    refundRef.value.handleRefund(row,false)
}
//退款申请
async function handleRefundApp(row: OrderHisDataFace) {
    if (refundRef.value) {
        refundRef.value.handleRefund(row,true)
    }
}


async function onRefundOkChange(queryParams: OrderRefundFormFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    let { merOrderNo, payAmt, memo } = params
    let amount = payAmt
    let info: OrderRefundHandleFace = {
        merOrderNo,
        amount,
        memo
    }
    let data = await refund(info)
    dlgVisible.value = false
    message.success('退款成功');
}
function handleRefundCancel() {
    if (editForm.value) {
        editForm.value.resetForm()
    }
    dlgVisible.value = false
}


//退款申请
let isShow = ref(false)
const orderFrom = ref<null | HTMLFormElement>(null);
async function handleOrderRefund(row: OrderHisDataFace) {
    refundInfo.value = row
    isShow.value = true
    nextTick(() => {
        if (orderFrom.value) {
            orderFrom.value.setFormVal(row)
        }
    })
}
async function OrderRefundOkChange(queryParams: OrderRefundFormFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    let { merOrderNo, payAmt } = params
    let amount = payAmt
    let info: OrderRefundHandleFace = {
        merOrderNo,
        amount
    }
    let res = await refundApply(info)
    message.success('申请成功');
    isShow.value = false
    // console.log("res", res);
}
function OrderRefundOk(e: HTMLElement) {
    //启动from表单里的提交editFormChange回调处理方法
    if (orderFrom.value) {
        orderFrom.value.submitForm(e)
    }
}
function OrderRefundCancel() {
    if (orderFrom.value) {
        orderFrom.value.resetForm()
    }
    isShow.value = false
}

const buttons = [
    { name: 'refundhis', label: "退款申请", onClick: handleRefundApp, type: 'default', 
                visible: (scope: OrderHisDataFace) => { return scope.status == 'S' ? true : false } },
    { name: 'refundhis:apply', label: "退款", onClick: handleRefund, color:'orange', 
                visible: (scope: OrderHisDataFace) => { return scope.status == 'S' ? true : false } },
    { name: 'orderhis:query', label: "查询", onClick: handleLookup, type: 'primary', 
                visible: (scope: OrderHisDataFace) => { return scope.status == 'T' || scope.status == 'N' ? true : false } },
]

const sFormRef = ref()
onMounted(() => {
    //getTableData()
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 3800 }">
            <template #orgCode="{ scope }">
                <span>{{ scope.orgCode }} / {{ scope.orgName }}</span>
            </template>
            <template #mer="{ scope }">
                <span>{{ scope.merNo }} / {{ scope.merName }}</span>
            </template>
            <template #sceneType="{ scope }">
                <cu-tag :options="sceneTypes" :value="scope.sceneType"></cu-tag>
            </template>
            <template #status="{ scope }">
                <cu-tag :options="txnStatus" :value="scope.status"></cu-tag>
            </template>
            <template #replacePay="{ scope }">
                <cu-tag :options="replacePays" :value="scope.replacePay"></cu-tag>
            </template>
            <template #orderType="{ scope }">
                <cu-tag :options="orderTypes" :value="scope.orderType"></cu-tag>
            </template>
            <template #payType="{ scope }">
                <cu-tag :options="payTypes" :value="scope.payType"></cu-tag>
            </template>
            <template #replacePhone="{ scope }">
                <span>{{ `${scope.replacePhone} / ${scope.replaceName}` }}</span>
            </template>
            <template #action="{ scope }">
                <cu-popup :actions="buttons" :scope="scope"></cu-popup>
            </template>
        </cu-table>
        <refund-form ref="refundRef"></refund-form>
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