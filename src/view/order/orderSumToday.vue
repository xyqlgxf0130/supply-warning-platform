<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrderSumToday } from "@/api/order/order"
import { OrderSumTodayDataFace } from "@/interface/orderFace"
import { getFeeTypeList } from "@/api/merchant/feeType"//接口
import { FeeTypeDataFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { checkFlags, payTypes } from '@/api/cfg'
import datetool from '@/utils/dateTool'
import jsonTool from '@/utils/jsonTool'

import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
    {
        label: '交易日期',
        propName: 'txnDate',
    },
    {
        label: '机构',
        propName: 'orgCode',
        key: 'orgCode'
    },
    {
        label: '支付类型',
        propName: 'payType',
        width: '100px'
    },
    {
        label: '缴费类型',
        propName: 'feeType',
        width: '100px'
    },
    // {
    //     label: '支付类型',
    //     propName: 'payType',
    //     width:'100px'
    // },
    // {
    //     label: '业务模块',
    //     propName: 'merType',
    //     width:'100px'
    // },
    // {
    //     label: '交易金额',
    //     propName: 'txnAmt',
    //     align:'right'
    // },
    // {
    //     label: '交易笔数',
    //     propName: 'txnCnt',
    //     align:'right'
    // },
    // {
    //     label: '创建时间',
    //     propName: 'crtTime',
    // },
    {
        label: '交易笔数',
        propName: 'txnCntSum',
        align: 'right'
    },
    {
        label: '交易金额',
        propName: 'txnAmtSum',
        align: 'right'
    },
    {
        label: '对账状态',
        propName: 'checkFlag',
        key: 'checkFlag'
    },
    {
        label: '收款商户',
        propName: 'merNo',
        key: 'mer'
    },
    {
        label: '创建时间',
        propName: 'crtTime',
    },

    // {
    //     label: 'typeName',
    //     propName: 'typeName',
    // },
])

const txnSearchDate = datetool.dayRange(-7)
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
        onChange: getMchPayData,
    },
    {
        datePicker:{
            isRange:true,
            showTime:true,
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
    {
        selectProps:{},
        label: '缴费类型',
        propName: 'merType',
        placeholder: '请选择缴费类型',
        // options: feeTypeList,
    },
    {
        selectProps:{},
        label: '支付类型',
        propName: 'payType',
        placeholder: '请输入支付类型',
        options: payTypes,
    },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const tableData = ref([] as OrderSumTodayDataFace[])
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
// const merNoList = ref([])
// const feeTypeList = ref([])
//获取缴费类型
async function getMchPayData(value?: number) {
    const freeType = await getFeeTypeList<FeeTypeDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    let freeTypeItem = actSearchItems.merType
    if (freeTypeItem) {
        freeTypeItem.options = freeType.rows.map(item => {
            return {
                label: item.feeTypeName,
                value: item.feeTypeCode
            }
        })
    }
}
/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data: any = await getOrderSumToday(seach.value, params)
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

function handleCancel() {
    if (editForm.value) {
        editForm.value.resetForm()
    }
    dlgVisible.value = false
}

const sFormRef = ref()
onMounted(() => {
    //getTableData()
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
             @pagechange="getTableData" :scroll="{ x: 1500 }">
            <template #orgCode="{ scope }">
                <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
            </template>
            <template #mer="{ scope }">
                <span>{{ `${scope.merNo} / ${scope.merName}` }}</span>
            </template>
            <template #feeType="{ scope }">
                <span>{{ `${scope.feeType} / ${scope.typeName}` }}</span>
            </template>
            <template #checkFlag="{ scope }">
                <cu-tag :options="checkFlags" :value="scope.checkFlag"></cu-tag>
            </template>
        </cu-table>
    </div>
</template>