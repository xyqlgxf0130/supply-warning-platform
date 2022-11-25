<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrderHis, getMerOrder, refund, refundApply } from "@/api/order/order"
import { OrderHisDataFace, OrderLookupFace, OrderRefundFormFace, OrderRefundHandleFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message } from "@/utils/ui"
import { payTypes, txnStatus, replacePays, orderTypes, sceneTypes } from '@/api/cfg'
import datetool from '@/utils/dateTool'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef(
    [
        // {
        //     label: '机构',
        //     propName: 'orgCode',
        //     key: 'orgCode',
        //     width: '120px'
        // },
        {
            label: '交易时间',
            propName: 'txnTime',
            width: '165px'
        },
        {
            label: '商户',
            propName: 'merName',
            width: '180px',
            propCode: 'merNo'
        },
        {
            label: '商户订单号',
            propName: 'merOrderNo',
            width: '180px',
            copy: true,
        },
        // {
        //     label: '订单类型',
        //     propName: 'orderType',
        //     key: 'orderType',
        //     width: '60px'
        // },
        {
            label: '交易金额',
            propName: 'txnAmt',
            width: '90px',
            precision: 2,
        },
        {
            label: '实付金额',
            propName: 'payAmt',
            width: '90px',
            precision: 2,
        },
        {
            label: '支付类型',
            propName: 'payType',
            options: payTypes,
            width: '90px'
        },
        {
            label: '应缴人',
            propName: 'replaceName',
            propCode: 'replacePhone',
            width: '180px'
        },
        {
            label: '状态',
            propName: 'status',
            options: txnStatus,
            width: '80px',
        },
        // {
        //     label: '支付手机号',
        //     propName: 'phone',
        //     width: '100px'
        // },
        // {
        //     label: '代缴类型',
        //     propName: 'replacePay',
        //     key: 'replacePay',
        //     width: '100px',
        // },
        // {
        //     label: '平台订单号',
        //     propName: 'vsOrderNo',
        //     width:'170px'
        // }, 
        {
            label: '银行流水号 ',
            propName: 'txnOrderNo',
            width: '200px'
        },
        // {
        //     label: 'pos编号',
        //     propName: 'posNo',
        //     width: '100px'
        // },
        // {
        //     label: '场景类型',
        //     propName: 'sceneType',
        //     key: 'sceneType',
        //     width: '60px'
        // },
        // {
        //     label: '消费用户编号',
        //     propName: 'payAccount',
        // 	width:'220px'
        // },
        // {
        //     label: '原交易商户订单编号',
        //     propName: 'srcOrderNo',
        // 	width:'160px'
        // },
        // {
        //     label: '优惠订单号',
        //     propName: 'mktOrderNo',
        // 	width:'160px'
        // },
        // {
        //     label: '优惠计算状态',
        //     propName: 'mktStatus',
        // 	width:'160px'
        // },
        // {
        //     label: '支付退款状态',
        //     propName: 'refundStatus',
        // 	width:'160px'
        // },
        // {
        //     label: 'payParams',
        //     propName: 'payParams',
        // 	width:'160px',
        //     ellipsis:true
        // },
        // {
        //     label: '异步支付回调地址',
        //     propName: 'noticeUrl',
        //     width:'100px',
        //     ellipsis:true
        // }, 
        {
            label: '备注',
            propName: 'memo',
            width: '160px'
        },
        // {
        //     label: '交易上送时间',
        //     propName: 'reqTime',
        // 	width:'160px'
        // },
        // {
        //     label: '创建时间',
        //     propName: 'crtTime',
        // 	width:'160px'
        // },
        // {
        //     label: '更新时间',
        //     propName: 'updTime',
        // 	width:'160px'
        // },


    ])
const txnSearchDate = datetool.dayRange(-30)
const searchFiled = ([
    {
        label: '基础筛选：',
        titleProps: {},
        propName: '',
        //placeholder: '请选择商户，输入搜索',
    },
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
        placeholder: ['开始时间', '结束时间'],
        rules: [
            {
                required: true,
                message: '请选择交易起始时间'
            }
        ],
    },
    // {
    //     label: '机构名称',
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
        label: '',
        merSelect: {},
        propName: 'merNo',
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
        label: '',
        selectProps: {},
        propName: 'payType',
        options: payTypes,
        placeholder: '支付渠道',
    },
    {
        selectProps: {},
        label: '',
        propName: 'status',
        options: txnStatus,
        placeholder: '交易状态',
    },
    // {
    //     selectProps:{},
    //     label: '订单类型',
    //     propName: 'orderType',
    //     options: orderTypes,
    //     placeholder: '请选择订单类型',
    // },
    // {
    //     inputProps: {},
    //     label: '平台订单号',
    //     propName: 'vsOrderNo',
    //     placeholder: '请填写平台订单号',
    // },
    {
        label: '银行订单号',
        inputProps: {},
        propName: 'txnOrderNo',
        placeholder: '请填写银行商户订单号',
    },
    {
        label: '会员筛选：',
        titleProps: {},
        propName: 'orgTitle',
        //placeholder: '请选择商户，输入搜索',
    },
    // {
    //     label: '会员号',
    //     inputProps: {},
    //     propName: 'vipNo',
    //     placeholder: '请填写会员号',
    // },
    {
        label: '应缴手机号',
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
            span: 24
        },
        {
            tagProps: {},
            label: '状态',
            propName: 'status',
            options: txnStatus,
            span: 24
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
            span: 24
        },
    ])
//退款
const fieldData = refdata.itemsRef(
    [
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
            label: '商户编号',
            propName: 'merNo',
        },
        {
            tagProps: {},
            label: '支付商户名称',
            propName: 'merName',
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

/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getOrderHis<OrderHisDataFace>(seach.value, params)
    tableData.value = data.rows
    pageOptions.total = data.total
    loading.value = false
}

function handleSearch(pagination: PaginationFace) {
    if (pagination) {
        let { pageSize, current } = pagination
        pageOptions.pageSize = pageSize
        pageOptions.current = current
        getTableData()
    }
    else {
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
    // console.log("dataList",dataList);
}

//直接退款
const form = ref({} as OrderRefundFormFace)
const refundInfo = ref({} as OrderHisDataFace)
async function handleRefund(row: OrderHisDataFace) {
    refundInfo.value = row
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal(row)
        }
    })
}

async function onRefundOkChange(queryParams: OrderRefundFormFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    // console.log("params", params)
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
function handleRefundOk(e: HTMLElement) {
    //启动from表单里的提交editFormChange回调处理方法
    if (editForm.value) {
        editForm.value.submitForm(OrderRefundOkChange)
    }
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
    orderFrom.value?.submitForm(OrderRefundOkChange)
}
function OrderRefundCancel() {
    if (orderFrom.value) {
        orderFrom.value.resetForm()
    }
    isShow.value = false
}

const buttons = [
    {
        name: 'orderRefund', label: "退款申请", onClick: handleOrderRefund, color: '', iconName: 'refund',
        visible: (scope: OrderHisDataFace) => { return scope.status == 'S' ? true : false }
    },
    {
        name: 'refund', label: "退款", onClick: handleRefund, color: 'orange', iconName: 'refund',
        visible: (scope: OrderHisDataFace) => { return scope.status == 'S' ? true : false }
    },
    {
        name: 'query', label: "查询", onClick: handleLookup, color: 'blue', iconName: 'search',
        visible: (scope: OrderHisDataFace) => { return scope.status == 'T' || scope.status == 'N' ? true : false }
    },
]

const sFormRef = ref()
onMounted(() => {
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 1800 }">
            <template #action="{ scope }">
                <cu-popup :actions="buttons" :scope="scope"></cu-popup>
            </template>
        </cu-table>
        <cu-dialog title="退款" :visible="dlgVisible" @ok="handleRefundOk" @cancel="handleRefundCancel">
            <cu-form :form-items="fieldData" ref="editForm" />
        </cu-dialog>
        <cu-dialog title="退款申请" :visible="isShow" width="500px" @ok="OrderRefundOk" @cancel="OrderRefundCancel">
            <cu-form :form-items="orderRefundData" ref="orderFrom" />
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