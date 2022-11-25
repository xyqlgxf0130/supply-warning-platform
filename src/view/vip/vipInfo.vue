<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getVipList } from "@/api/vip/vip"
import { DataFace } from '@/interface/vipFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { sexStr, vipStatus, vipType, idType } from '@/api/cfg'

const loading = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
	{
		label: '机构号',
		propName: 'orgName',
		propCode: 'orgCode',
		// width: '200px'
	},
	{
		label: '会员编号',
		propName: 'vipNo',
		// width: '130px'
	},
	{
		label: '真实姓名',
		propName: 'vipName',
		// width: '130px'
	},
	{
		label: '手机号',
		propName: 'mobilePhone',
		copy: true,
		// width: '130px'
	},
	// {
	// 	label: '会员来源',
	// 	propName: 'type',
	// 	options: vipType,
	// 	// width: '110px',
	// },
	// {
	// 	label: '状态',
	// 	propName: 'status',
	// 	options: vipStatus,
	// 	// width: '100px',

	// },
	{
		label: '昵称',
		propName: 'nickName',
		// width: '100px'
	},
	// {
	// 	label: '性别',
	// 	propName: 'sex',
	// 	options: sexStr,
	// 	// width: '100px'
	// },
	{
		label: '注册时间',
		propName: 'crtTime',
		// width: '180px'
	},
])

const searchFiled = refdata.itemsRef([
	{
		label: '机构名称',
		orgSelect: {},
		propName: 'orgCode',
		placeholder: '请选择机构名称',
	},
	{
		inputProps: {},
		label: '会员号',
		propName: 'vipNo',
		placeholder: '会员号',
	},
	{
		inputProps: {},
		label: '手机号',
		propName: 'mobilePhone',
		placeholder: '请填写手机号',
	},
	{
		selectProps: {},
		label: '会员来源',
		propName: 'vipType',
		options: vipType,
		placeholder: '请选择会员类型',
	},
	{
		selectProps: {},
		label: '会员状态',
		propName: 'status',
		options: vipStatus,
		placeholder: '请选择会员状态',
	},
	{
		inputProps: {},
		label: '真实姓名',
		propName: 'vipName',
		placeholder: '请填写真实姓名',
	},
	{
		inputProps: {},
		label: '昵称',
		propName: 'nickName',
		placeholder: '请填写昵称',
	},
])

const tableData = ref([] as DataFace[])
let search = ref({} as { [key: string]: any })


async function getTableData() {
	loading.value = true
	let { pageSize, current } = pageOptions
	let params = { pageSize, page: current }
	let data = await getVipList<DataFace>(search.value, params)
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
function searchChange(searchParams: DataFace) {
	if (searchParams) {
		// 执行查询
		search.value = searchParams
		if (!search.value.orgCode) {
			delete search.value.orgCode;
		}
	} else {
		// 执行了重置，一般默认重新请求整个不带参数的列表
		search.value = {}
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
			@pagechange="getTableData" :scroll="{ x: 4000 }">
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