<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getOrderQueryPayType } from "@/api/order/order"
import { OrderQueryPayTypeDataFace } from "@/interface/orderFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { checkFlags, payTypes } from '@/api/cfg'
import datetool from '@/utils/dateTool'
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
    // {
    //     label: '业务模块',
    //     propName: 'merType',
    // },
    {
        label: '交易金额',
        propName: 'txnAmtSum',
        align: 'right',
        precision: 2,
        width: '100px',
    },
    {
        label: '交易笔数',
        propName: 'txnCntSum',
        align: 'right',
        width: '100px',
    },
    // {
    //     label: '创建时间',
    //     propName: 'crtTime',
    // },
    {
        label: '对账状态',
        propName: 'checkFlag',
        options: checkFlags,
    },
    // {
    //     label: 'typeName',
    //     propName: 'typeName',
    // },
])

const txnSearchDate = ref<any>([])
txnSearchDate.value = [datetool.dayStart(-30), datetool.dayEnd()]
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
])

const tableData = ref([] as OrderQueryPayTypeDataFace[])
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
    let data = await getOrderQueryPayType<OrderQueryPayTypeDataFace>(seach.value, params)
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
            @pagechange="getTableData" :scroll="{ x: 1200 }">
            <template #orgCode="{ scope }">
                <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
            </template>
            <template #mer="{ scope }">
                <span>{{ `${scope.merNo} / ${scope.merName}` }}</span>
            </template>
            <template #checkFlag="{ scope }">
                <cu-tag :options="checkFlags" :value="scope.checkFlag"></cu-tag>
            </template>
            <template #payType="{ scope }">
                <cu-tag :options="payTypes" :value="scope.payType"></cu-tag>
            </template>
        </cu-table>
    </div>
</template>