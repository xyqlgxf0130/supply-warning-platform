<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrderSum } from "@/api/order/order"
import { OrderSumDataFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { getFeeTypeList } from "@/api/merchant/feeType"//接口
import { FeeTypeDataFace } from "@/interface/merchant"
import { checkFlags, payTypes } from '@/api/cfg'
import datetool from '@/utils/dateTool'
import jsonTool from '@/utils/jsonTool'

import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()

const tableCols =refdata.columnsRef([
    {
        label: '交易日期',
        propName: 'txnDate',
        width: '120px'
    },
    {
        label: '机构',
        propName: 'orgName',
        propCode: 'orgCode',
        wdith: '220px'
    },
    {
        label: '收款商户',
        propName: 'merName',
        propCode:'merNo',
        wdith: '260px'
    },
    {
        label: '支付类型',
        propName: 'payType',
        options: payTypes,
        width: '100px'
    },
    {
        label: '缴费类型',
        propName: 'typeName',
        propCode: 'feeType',
        width: '100px'
    },
    {
        label: '交易笔数',
        propName: 'txnCnt',
        align: 'right',
        width: '100px'
    },
    {
        label: '交易金额',
        propName: 'txnAmt',
        precision: 2,
        width: '100px'
    },
    {
        label: '对账状态',
        propName: 'checkFlag',
        options: checkFlags,
    },
])
// const txnSearchDate=ref<any>([])
// txnSearchDate.value=[datetool.dayStart(-7), datetool.dayEnd()]
const txnSearchDate = datetool.dayRange(-30)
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
        propName: 'feeType',
        placeholder: '请输入缴费类型',
    },
    {
        inputProps: {},
        label: '商户编号',
        propName: 'merNo',
        placeholder: '请输入商户编号',
    },
    // {
    //     inputProps: {},
    //     label: '门店信息',
    //     propName: 'shopNo',
    //     placeholder: '请输入门店编号',
    // },
    // {
    //     type: 'datetime',
    //     label: '开始时间',
    //     propName: 'startTime',
    //     placeholder: '请选择开始时间',
    // },
    // {
    //     type: 'datetime',
    //     label: '结束时间',
    //     propName: 'endTime',
    //     placeholder: '请选择结束时间',
    // },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
//const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as OrderSumDataFace[])
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
/**
 * 获取缴费类型
 * 参数 orgCode：value
 * @param value 
 */
async function getMchPayData(value: string) {
    const freeType = await getFeeTypeList<FeeTypeDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    let freeTypeItem = actSearchItems.feeType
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
    let data: any = await getOrderSum(seach.value, params)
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
        //console.log("startTime", searchParams)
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
    //getOptions()
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="handleSearch" >
            <template #orgCode="{ scope }">
                <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
            </template>
            <template #mer="{ scope }">
                <span>{{ `${scope.merNo} / ${scope.merName}` }}</span>
            </template>
            <template #payType="{ scope }">
                <cu-tag :options="payTypes" :value="scope.payType"></cu-tag>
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