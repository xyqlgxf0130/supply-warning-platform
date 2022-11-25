<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { posMachineList } from "@/api/basicInformation/posMachine"
import { posMachineDataFace,posMachineSelectFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { channelTypes,posStatus } from '@/api/cfg'

const loading = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
	    label: '机构',
	    propName: 'orgName',
        propCode:'orgCode',
		width:'200px'
	},
    {
	    label: '状态',
	    propName: 'status',
		options:posStatus,
		width:'80px'
	},
    {
		label: 'POS',
	    propName: 'posName',
	    propCode: 'posNo',
		width:'180px'
	},
    {
	    label: '商户名称',
	    propName: 'mname',
		width:'100px'
	},
    {
	    label: '商户号',
	    propName: 'merNo',
		width:'170px'
	},
    {
	    label: '渠道号',
	    propName: 'channelNo',
		width:'300px'
	},
    {
	    label: '渠道类型',
	    propName: 'channelType',
        options:channelTypes,
		width:'100px'
	},
    {
	    label: '编号',
	    propName: 'id',
		width:'150px'
	},
    {
	    label: '机具产权',
	    propName: 'belong',
		width:'150px'
	},
    {
	    label: '机具型号',
	    propName: 'model',
		width:'300px'
	},
     {
	    label: '机具序列号',
	    propName: 'serialNo',
		width:'200px'
	},
    {
	    label: '押金(单位:元)',
	    propName: 'depositFee',
		width:'110px'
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
        label: '机构名称',
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        orgSelect:{},   
    },
	{
		inputProps: {},
	    label: '商户号',
	    propName: 'merNo',
	    placeholder: '请填写商户号',
	},
    {
		inputProps: {},
	    label: 'pos号',
	    propName: 'posNo',
	    placeholder: '请填写pos号',
	},
	{
		inputProps: {},
	    label: 'pos名称',
	    propName: 'posName',
	    placeholder: '请填写pos名称',
	},
    {
		inputProps: {},
	    label: '渠道号',
	    propName: 'channelNo',
	    placeholder: '请填写渠道号',
	},
    {
		selectProps: {},
	    label: '渠道类型',
	    propName: 'channelType',
        options:channelTypes,
	    placeholder: '请选择渠道类型',
	},
    {
		inputProps: {},
	    label: '机具产权',
	    propName: 'belong',
	    placeholder: '请填写机具产权',
	},
    {
		inputProps: {},
	    label: '机具型号',
	    propName: 'model',
	    placeholder: '请填写机具型号',
	},
    {
		inputProps: {},
	    label: '机具序列号',
	    propName: 'serialNo',
	    placeholder: '请填写机具序列号',
	},
    {
		inputProps: {},
	    label: '押金',
	    propName: 'depositFee',
	    placeholder: '请填写押金',
	},
    {
		selectProps: {},
	    label: '状态',
	    propName: 'status',
        options:posStatus,
	    placeholder: '请填写渠道号',
	},
    {
		datePicker:{showTime:true},
	    label: '创建时间',
	    propName: 'crtTime',
	    placeholder: '请选择创建时间',
	},
])



const tableData = ref([] as posMachineDataFace[])
let seach = ref({} as { [key: string]: any })


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await posMachineList<posMachineDataFace>(seach.value,params)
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
function searchChange(searchParams: posMachineSelectFace) {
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