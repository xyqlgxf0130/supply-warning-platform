<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { invoiceTitleList } from "@/api/invoice/invoiceTitle"
import { InvoiceTitleDataFace,InvoiceTitleSelectFace } from '@/interface/invoiceFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { enterpriseType } from '@/api/cfg'

const loading = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
	    label: '会员号',
	    propName: 'vipNo',
		width:'150px'
	},
    {
		label: '客户手机号',
	    propName: 'phone',
		width:'150px'
	},
    {
	    label: '企业类型',
	    propName: 'type',
        options:enterpriseType,
		width:'100px'
	},
    {
	    label: '客户邮箱地址',
	    propName: 'email',
		width:'170px'
	},
    {
	    label: '发票抬头',
	    propName: 'title',
		width:'300px'
	},
    {
	    label: '客户税号',
	    propName: 'taxTariff',
		width:'200px'
	},
    {
	    label: '客户地址',
	    propName: 'taxAddress',
		width:'350px'
	},
    {
	    label: '客户电话',
	    propName: 'taxPhone',
		width:'150px'
	},
    {
	    label: '开户行名称',
	    propName: 'bankName',
		width:'300px'
	},
     {
	    label: '开户行账号',
	    propName: 'bankNum',
		width:'200px'
	},
    {
	    label: '是否默认',
	    propName: 'defaultFlag',
		width:'100px'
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
	    label: '发票抬头',
	    propName: 'title',
	    placeholder: '请填写发票抬头',
	},
    {
		inputProps: {},
	    label: '客户税号',
	    propName: 'taxTariff',
	    placeholder: '请填写客户税号',
	},
	{
		inputProps: {},
	    label: '客户地址',
	    propName: 'taxAddress',
	    placeholder: '请填写客户地址',
	},
    {
		inputProps: {},
	    label: '开户行名称',
	    propName: 'bankName',
	    placeholder: '请填写开户行名称',
	},
    {
		datePicker:{showTime:true},
	    label: '创建时间',
	    propName: 'crtTime',
	    placeholder: '请选择创建时间',
	},
])



const tableData = ref([] as InvoiceTitleDataFace[])
let seach = ref({} as { [key: string]: any })


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await invoiceTitleList<InvoiceTitleDataFace>(seach.value,params)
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
function searchChange(searchParams: InvoiceTitleSelectFace) {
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
            <template #orgCode="{ scope }">
                <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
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
</style>