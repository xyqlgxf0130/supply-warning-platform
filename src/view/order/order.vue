<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrder, getMerOrder, refundApply, refund, orderCols, } from "@/api/order/order"
import { DataFace, OrderLookupFace, OrderRefundFormFace, OrderRefundHandleFace, RefundFormFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from "@/components/types/uiFace"
import { message } from "@/utils/ui"
import { txnStatus, orderTypes, payTypes, replacePays, sceneTypes } from "@/api/cfg"
import datetool from '@/utils/dateTool'
import { exportOrder, downloadFile } from "@/api/export/xls"
import refundForm from './refund.vue'
import { refdata } from '@/hooks/refdata'
import jsonTool from '@/utils/jsonTool'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const txnSearchDate = datetool.dayRange(-7)

//申请退款
const orderRefundData = refdata.itemsRef([
    {
        tagProps: {},
        label: '商户订单号',
        propName: 'merOrderNo',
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

const searchFiled = refdata.itemsRef([
    {
        label: '基础筛选',
        titleProps: {},
        propName: 'title',
        //placeholder: '请选择商户，输入搜索',
    },
    {
        label: '机构',
        orgSelect: {},
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        onChange: getOptionData
    },
    {
        //type:'datetimeRange',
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
        placeholder: '请求时间',
        rules: [
            {
                required: true,
                message: '请选择交易起始时间'
            }
        ],
    },
    {
        label: '',
        merSelect: {},
        propName: 'merNo',
        placeholder: '请选择商户，输入搜索',
        query: {}
    },
    // {
    //     inputProps:{},
    //     label: '加油订单号',
    //     propName: 'vsOrderNo',
    //     placeholder: '请填写加油订单号',
    // },
    {
        label: '订单筛选：',
        titleProps: {},
        propName: 'orderTag',
        //placeholder: '请选择商户，输入搜索',
    },
    {
        inputProps: {},
        label: '商户订单',
        propName: 'merOrderNo',
        placeholder: '请填写商户订单编号',
    },
    {
        selectProps: {},
        label: '',
        propName: 'status',
        options: txnStatus,
        placeholder: '交易状态',
    },
    {
        label: '',
        selectProps: {},
        propName: 'payType',
        options: payTypes,
        placeholder: '支付渠道',
    },
    // {
    //     label: '',
    //     type: 'feeType',
    //     propName: 'feeType',
    //     placeholder: '缴费类型',
    //     width: '98px',
    // },
    {
        selectProps: {},
        label: '',
        propName: 'orderType',
        options: orderTypes,
        placeholder: '订单类型',
    },
    {
        label: '银行订单',
        inputProps: {},
        propName: 'txnOrderNo',
        placeholder: '请填写银行商户订单号',
    },
    // {
    //     label: '第三方订单编号',
    //     inputProps:{},
    //     propName: 'platOrderNo',
    //     placeholder: '请填写第三方订单编号',
    // },
    // {
    //     label: '门店编号',
    //     inputProps:{},
    //     propName: 'shopNo',
    //     placeholder: '请填写门店编号',
    // },
    // {
    //     inputProps:{},
    //     label: '渠道编号',
    //     propName: 'payChannelNo',
    //     placeholder: '请填写渠道编号',
    // },
    // {
    //     label: '营销id',
    //     inputProps:{},
    //     propName: 'actId',
    //     placeholder: '请填写营销id',
    // },
    {
        label: '会员筛选：',
        titleProps: {},
        propName: 'vipTag',
        //placeholder: '请选择商户，输入搜索',
    },
    {
        label: '付款手机号',
        inputProps: {},
        propName: 'phone',
        placeholder: '付款手机号',
    },
    {
        label: '',
        inputProps: {},
        propName: 'vipNo',
        placeholder: '请填写会员号',
    },

    // {
    //     label: '二维码编号',
    //     inputProps:{},
    //     propName: 'qrcode',
    //     placeholder: '请填写二维码编号',
    // },
    // {
    //     label: 'pos编号',
    //     inputProps:{},
    //     propName: 'posNo',
    //     placeholder: '请填写pos编号',
    // },

    // {
    //     label: '业务模块',
    //     inputProps:{},
    //     propName: 'merType',
    //     placeholder: '请填写业务模块',
    // },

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
        label: '应缴人',
        propName: 'replaceName',
    },
    {
        tagProps: {},
        label: '应缴人手机',
        propName: 'replacePhone',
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
        label: '实付金额',
        propName: 'payAmt',
    },
    {
        tagProps: {},
        label: '状态',
        propName: 'status',
        options: txnStatus,
    },
    // {
    //     tagProps:{},
    //     label: '接入模式',
    //     propName: 'sceneType',
    //     options: sceneTypes,
    // },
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
        label: '交易描述',
        propName: 'memo',
        placeholder: '请输入退款描述',
    },

])
// const refundInfo = ref({} as DataFace)
const tableData = ref([] as DataFace[])
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

// getOrder<DataFace>(seach.value, {pageSize:1, page: 1}).then(
//     (data)=>{ 
//         refdata.filterCols(tableCols,data.showCol,cols)
//         //showCols(data.showCol)
//     })

// const orderFrom = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
*/

const tableCols = refdata.columnsRef(orderCols)

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    tableData.value = []
    let data = await getOrder<DataFace>(seach.value, params)
    //data.showCol="orgCode, txnTime,merNo, action "
    tableCols.value = refdata.filterCols(orderCols, data.showCol)
    //console.log('tableCols.value  filter===>', tableCols.value )
    tableData.value = data.rows
    pageOptions.total = data.total
    loading.value = false
}

function handleSearch(pagination?: PaginationFace) {
    if (pagination) {
        let { pageSize, current } = pagination
        pageOptions.pageSize = pageSize
        pageOptions.current = current
        getTableData()
    }
    else {
        pageOptions.current = 1
        // sFormRef.value.submitForm(searchChange)
    }
}
let sAction = ''
const sFormRef = ref()
function exportXls(e: any) {
    sAction = 'exp'
    sFormRef.value.submitForm()
}

function searchChange(searchParams: object) {
    if (sAction === 'exp') {
        sAction = ''
        exportOrder(searchParams)
        return
    }
    if (searchParams) {// 执行查询
        seach.value = searchParams
    } else {
        // 执行了重置，一般默认重新请求整个不带参数的列表
        seach.value = {}
    }
    pageOptions.current = 1
    getTableData()
}

const searchItems = jsonTool.arrayToProps(searchFiled.value)
async function getOptionData(code: string) {
    // const mchPayOptions = await getMchPayList<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 20, })
    let query = { orgCode: code }
    //searchEle.feeType.query = query
    searchItems.merNo.query = query
}

// function handleChg(row: DataFace) { }
//查询
async function handleLookup(row: DataFace) {
    let { merOrderNo } = row
    // console.log("merOrderNo", merOrderNo)
    let data: OrderLookupFace = {
        merOrderNo,
    }
    // console.log("data",data)
    let dataList = await getMerOrder(data)
    message.success('查询成功');
    getTableData()
    // console.log("dataList",dataList);
}

//直接退款
const form = ref({} as RefundFormFace)
const refundRef = ref()
async function handleRefund(row: DataFace) {
    refundRef.value?.handleRefund(row, false)
}
//退款申请
async function handleRefundApp(row: DataFace) {
    refundRef.value?.handleRefund(row, true)
}

onMounted(() => {
    //getTableData()
})
const buttons = [//
    {
        name: 'refund:apply', label: "退款申请", onClick: handleRefundApp, iconName: 'refund',
        visible: (scope: DataFace) => { return (scope.status == 'S' && scope.orderType !== '03') }
    },
    {
        name: 'refund', label: "退  款", onClick: handleRefund, color: 'orange', iconName: 'refund',
        visible: (scope: DataFace) => { return (scope.status == 'S' && scope.orderType !== '03') }
    },
    {
        name: 'order:query', label: "查  询", onClick: handleLookup, color: 'blue', iconName: 'search',
        visible: (scope: DataFace) => { return scope.status == 'T' || scope.status == 'N' ? true : false }
    },
]

</script>

<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button name="order:export" type='primary' iconName="xls" @click="exportXls">导 出</cu-button>
        </cu-action>
        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData">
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

.orderInfo {
    margin-bottom: 30px;
}
</style>