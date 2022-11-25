<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { invoiceInformationList } from "@/api/invoice/invoiceInformation"
import { InvoiceInformationDataFace,InvoiceInformationSelectFace } from '@/interface/invoiceFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { invoiceStatus } from '@/api/cfg'

const loading = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
	    label: '发票状态',
	    propName: 'status',
        options:invoiceStatus,
		width:'100px'
	},
    {
	    label: '站点',
	    propName: 'stationName',
        propCode: 'stationNo',
		width:'200px'
	},
    {
	    label: '客户税号',
	    propName: 'taxTariff',
		width:'180px'
	},
    {
	    label: '客户抬头',
	    propName: 'taxName',
		width:'200px'
	},
	{
	    label: '开票金额',
	    propName: 'taxAmount',
		width:'130px'
	},
    {
	    label: '会员号',
	    propName: 'vipNo',
		width:'150px'
	},
    {
	    label: '开票时间',
	    propName: 'printTime',
		width:'160px'
	},
    {
	    label: '发票代码',
	    propName: 'invoiceCode',
		width:'150px'
	},
    {
	    label: '发票下载地址',
	    propName: 'invoiceAddr',
		width:'570px'
	},
     {
	    label: '服务器上发票名字',
	    propName: 'invoiceName',
		width:'250px'
	},
    {
	    label: '会员ic卡号',
	    propName: 'vipCard',
		width:'150px'
	},
	{
	    label: '开户行名称',
	    propName: 'bankName',
		width:'250px'
	},
	{
	    label: '开户行账号',
	    propName: 'bankNum',
		width:'130px'
	},
    {
	    label: '业务系统流水号',
	    propName: 'serialNo',
		width:'260px'
	},
    {
	    label: '创建人',
	    propName: 'crtName',
		width:'100px'
	},
    {
	    label: '创建时间',
	    propName: 'crtTime',
		width:'100px'
	},
    {
	    label: '更新人',
	    propName: 'updName',
		width:'100px'
	},
    {
	    label: '更新时间',
	    propName: 'updTime',
		width:'100px'
	},
])

const searchFiled = refdata.itemsRef([
	{
		inputProps: {},
	    label: '站点编号',
	    propName: 'stationNo',
	    placeholder: '请填写站点编号',
	},
    {
		inputProps: {},
	    label: '站点名称',
	    propName: 'stationName',
	    placeholder: '请填写站点名称',
	},
    {
		selectProps: {},
	    label: '发票状态',
	    propName: 'status',
        options:invoiceStatus,
	    placeholder: '请选择发票状态',
	},
    {
		datePicker:{showTime:true},
	    label: '开票时间',
	    propName: 'printTime',
	    placeholder: '请选择开票时间',
	},
    {
		inputProps: {},
	    label: '发票代码',
	    propName: 'invoiceCode',
	    placeholder: '请填写发票代码',
	},
    {
		inputProps: {},
	    label: '会员ic卡号',
	    propName: 'vipCard',
	    placeholder: '请填写会员ic卡号',
	},
    {
		inputProps: {},
	    label: '客户税号',
	    propName: 'taxTariff',
	    placeholder: '请填写客户税号',
	},
    {
		inputProps: {},
	    label: '开户行名称',
	    propName: 'bankName',
	    placeholder: '请填写开户行名称',
	},
])

const tableData = ref([] as InvoiceInformationDataFace[])
let seach = ref({} as { [key: string]: any })


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await invoiceInformationList<InvoiceInformationDataFace>(seach.value,params)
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
function searchChange(searchParams: InvoiceInformationSelectFace) {
    if (searchParams) {
        // 执行查询
        seach.value = searchParams
		if(!seach.value.orgCode){
            delete seach.value.orgCode;
        }
    } else {
        // 执行了重置，一般默认重新请求整个不带参数的列表
        seach.value = {}
    }
    pageOptions.current = 1
    getTableData()
}


onMounted(() => {
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>
        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{x:4000}">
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
</style>