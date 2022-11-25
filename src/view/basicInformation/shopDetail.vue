<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { shopTypeDetailList } from "@/api/basicInformation/shopTypeDetail"
import { shopTypeDetailDataFace } from '@/interface/basicInformationFace'
import { shopDetailList, shopDetailAdd, shopDetailEdit, shopDetailDel } from "@/api/basicInformation/shopDetail"
import { shopDetailDataFace, shopDetailSelectFace, shopDetailAddEditFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { shopIsDefault, posStatus, certType, asyncQueueType, macFlagType, signType } from '@/api/cfg'
import { message, Modal, } from "@/utils/ui"
import jsonTool from '@/utils/jsonTool'
import dayjs from "dayjs"
import city from '@/utils/city'
import { Console } from 'console'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
	{
		label: '机构',
		propName: 'orgName',
		propCode: 'orgCode',
		width: '200px'
	},
	{
		label: '商户',
		propName: 'merName',
		propCode: 'merNo',
		width: '180px'
	},
	{
		label: '商户类型名称',
		propName: 'merName',
		width: '110px'
	},
	{
		label: '省',
		propName: 'provinceName',
		width: '130px'
	},
	{
		label: '市',
		propName: 'cityName',
		width: '170px'
	},
	{
		label: '商户地址',
		propName: 'maddress',
		width: '300px'
	},
	{
		label: '联系人',
		propName: 'linkMan',
		width: '100px'
	},
	{
		label: '联系人手机号',
		propName: 'linkTel',
		width: '150px'
	},
	{
		label: '商户行业类型',
		propName: 'mcc',
		width: '150px'
	},
	{
		label: '商户类型',
		propName: 'merType',
		width: '120px'
	},
	{
		label: '电子邮箱',
		propName: 'email',
		width: '200px'
	},
	{
		label: '签约时间',
		propName: 'signDate',
		width: '130px'
	},
	{
		label: '合同到期日期',
		propName: 'expDate',
		width: '130px'
	},
	{
		label: '合同编号',
		propName: 'contractNo',
		width: '150px'
	},
	{
		label: '商户交易信息是否放入到异步队列中',
		propName: 'asyncQueue',
		options: asyncQueueType,
		width: '250px'
	},
	{
		label: '队列名称',
		propName: 'queueName',
		width: '110px'
	},
	{
		label: '参数MD5签名加密密钥',
		propName: 'posMd5Key',
		width: '200px'
	},
	{
		label: '机构ID',
		propName: 'orgId',
		width: '110px'
	},
	{
		label: '传真',
		propName: 'fax',
		width: '110px'
	},
	{
		label: '法定代表人',
		propName: 'lawMan',
		width: '110px'
	},
	{
		label: '法人有效证件种类',
		propName: 'certType',
		options: certType,
		width: '140px'
	},
	{
		label: '法人有效证件号码',
		propName: 'certNo',
		width: '140px'
	},
	{
		label: '开户行全称',
		propName: 'settleBank',
		width: '110px'
	},
	{
		label: '账号',
		propName: 'settleAccno',
		width: '110px'
	},
	{
		label: '银行账号',
		propName: 'bankName',
		width: '110px'
	},
	{
		label: '状态',
		propName: 'status',
		options: posStatus,
		width: '80px'
	},
	{
		label: '商户是否默认商户',
		propName: 'isDefault',
		options: shopIsDefault,
		width: '140px'
	},
	{
		label: '签名类型',
		propName: 'signType',
		options: signType,
		width: '110px'
	},
	{
		label: '商户终端验证标志',
		propName: 'macFlag',
		options: macFlagType,
		width: '140px'
	},
	{
		label: '开户行账号户名',
		propName: 'settleAccnoName',
		width: '130px'
	},
	{
		label: '管理员默认密码',
		propName: 'managerPwd',
		width: '130px'
	},
	{
		label: '创建人',
		propName: 'crtName',
		width: '100px'
	},
	{
		label: '创建时间',
		propName: 'crtTime',
		width: '130px'
	},
	{
		label: '更新人',
		propName: 'updName',
		width: '100px'
	},
	{
		label: '更新时间',
		propName: 'updTime',
		width: '130px'
	},
])

const fieldData = refdata.itemsRef([
	{
		label: '机构名称',
		propName: 'orgCode',
		placeholder: '请选择机构名称',
		orgSelect: {},
		rules: [
			{
				required: true,
				message: '请选择机构名称'
			}
		],
		span: 12
	},
	{
		inputProps: {},
		label: '机构ID',
		propName: 'orgId',
		placeholder: '请填写机构ID',
		span: 12,
	},
	{
		inputProps: {},
		label: '商户名称',
		propName: 'merName',
		placeholder: '请填写商户名称',
		rules: [
			{
				required: true,
				message: '请填写商户名称'
			}
		],
		span: 12
	},
	{
		inputProps: {},
		label: '商户编号',
		propName: 'merNo',
		placeholder: '请填写商户编号',
		rules: [
			{
				required: true,
				message: '请填写商户编号'
			}
		],
		span: 12
	},
	{
		cascaderProps: {},
		label: '省市',
		placeholder: '请选择省市',
		propName: 'provinceCity',
		options: city.data,
		width: "200px",
		span: 12
	},
	{
		selectProps: {},
		label: '状态',
		propName: 'status',
		options: posStatus,
		placeholder: '请选择状态',
		rules: [
			{
				required: true,
				message: '请选择状态'
			}
		],
		span: 6
	},
	{
		selectProps: {},
		label: '默认商户',
		propName: 'isDefault',
		options: shopIsDefault,
		placeholder: '请选择',
		rules: [
			{
				required: true,
				message: '请选择'
			}
		],
		span: 6
	},
	{
		inputProps: {},
		label: '商户地址',
		propName: 'maddress',
		placeholder: '请填写商户地址',
		span: 12
	},
	{
		inputProps: {},
		label: '联系人',
		propName: 'linkMan',
		placeholder: '请填写联系人',
		span: 6
	},
	{
		inputProps: {},
		label: '联系人手机号',
		propName: 'linkTel',
		placeholder: '请填写联系人手机号',
		span: 6
	},
	{
		inputProps: {},
		label: '商户行业类型',
		propName: 'mcc',
		placeholder: '请填写商户行业类型',
		span: 6
	},
	{
		selectProps: {},
		label: '商户类型',
		propName: 'merType',
		placeholder: '请选择商户类型',
		span: 6
	},
	{
		inputProps: {},
		label: '电子邮箱',
		propName: 'email',
		placeholder: '请填写电子邮箱',
		span: 12
	},
	{
		inputProps: {},
		label: '合同编号',
		propName: 'contractNo',
		placeholder: '请填写合同编号',
		span: 12
	},
	{
		datePicker: {},
		label: '签约时间',
		propName: 'signDate',
		placeholder: '请选择签约时间',
		span: 6
	},
	{
		datePicker: {},
		label: '合同到期日期',
		propName: 'expDate',
		placeholder: '请选择合同到期日期',
		span: 6
	},
	{
		selectProps: {},
		label: '交易信息异步',
		propName: 'asyncQueue',
		options: asyncQueueType,
		placeholder: '请选择',
		span: 6
	},
	{
		inputProps: {},
		label: '队列名称',
		propName: 'queueName',
		placeholder: '请填写队列名称',
		span: 6
	},
	{
		inputProps: {},
		label: 'MD5密钥',
		propName: 'posMd5Key',
		placeholder: '请填写参数MD5签名加密密钥',
		span: 12
	},
	{
		inputProps: {},
		label: '传真',
		propName: 'fax',
		placeholder: '请填写传真',
		span: 12
	},
	{
		inputProps: {},
		label: '法定代表人',
		propName: 'lawMan',
		placeholder: '请填写法定代表人',
		span: 12
	},
	{
		selectProps: {},
		label: '法人证件种类',
		propName: 'certType',
		options: certType,
		placeholder: '请选择法人有效证件种类',
		span: 12
	},
	{
		inputProps: {},
		label: '法人证件号码',
		propName: 'certNo',
		placeholder: '请填写法人有效证件号码',
		span: 12
	},
	{
		inputProps: {},
		label: '开户行全称',
		propName: 'settleBank',
		placeholder: '请填写开户行全称',
		span: 12
	},
	{
		inputProps: {},
		label: '开户行户名',
		propName: 'settleAccnoName',
		placeholder: '请填写开户行账号户名',
		span: 12
	},
	{
		inputProps: {},
		label: '账号',
		propName: 'settleAccno',
		placeholder: '请填写账号',
		span: 12
	},
	{
		inputProps: {},
		label: '银行账号',
		propName: 'bankName',
		placeholder: '请填写银行账号',
		span: 12
	},
	{
		selectProps: {},
		label: '签名类型',
		propName: 'signType',
		options: signType,
		placeholder: '请选择签名类型',
		span: 12
	},
	{
		selectProps: {},
		label: '终端验证标志',
		propName: 'macFlag',
		options: macFlagType,
		placeholder: '请选择商户终端验证标志',
		span: 12
	},
])

const searchFiled = refdata.itemsRef([
	{
		label: '机构名称',
		propName: 'orgCode',
		placeholder: '请选择机构名称',
		orgSelect: {},
	},
	{
		numberProps: {},
		label: '商户号',
		propName: 'merNo',
		placeholder: '请填写商户号',
		width: "180px"
	},
	{
		inputProps: {},
		label: '商户类型名称',
		propName: 'merName',
		placeholder: '请填写商户类型名称',
		width: "200rpx"
	},
	{
		inputProps: {},
		label: '省',
		propName: 'province',
		placeholder: '请填写省',
	},
	{
		selectProps: {},
		label: '状态',
		propName: 'status',
		options: posStatus,
		placeholder: '请选择状态',
		width: "100px"
	},
	{
		inputProps: {},
		label: '商户地址',
		propName: 'maddress',
		placeholder: '请填写商户地址',
	},
])



const tableData = ref([] as shopDetailDataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const fieldItems = jsonTool.arrayToJson(fieldData.value, 'propName')


async function getTableData() {
	loading.value = true
	let { pageSize, current } = pageOptions
	let params = { pageSize, page: current }
	let data = await shopDetailList<shopDetailDataFace>(seach.value, params)
	data.rows.forEach(function (res) {
		res.signDate = dayjs(res.signDate).format("YYYY-MM-DD");
		res.expDate = dayjs(res.expDate).format("YYYY-MM-DD");
		res.provinceCity = []
		res.provinceCity[0] = res.province;
		res.provinceCity[1] = res.city;
		// console.log("vvvvvv",res.provinceCity);return;
		
		for (let i = 0; i < city.data.length; i++) {
			if (city.data[i].value == res.province) {
				res.provinceName = city.data[i].label      //省
				for (let j = 0; j < city.data[i].children.length; j++) {
					if (city.data[i].children[j].value == res.city) {
						res.cityName = city.data[i].children[j].label  //市
						break
					}
				}
				break
			}
		}
	})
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
function searchChange(searchParams: shopDetailSelectFace) {
	if (searchParams) {
		// 执行查询
		seach.value = searchParams
		if (!seach.value.orgCode) {
			delete seach.value.orgCode;
		}
	} else {
		// 执行了重置，一般默认重新请求整个不带参数的列表
		seach.value = {}
	}
	pageOptions.current = 1
	getTableData()
}

function add(row: shopDetailAddEditFace) {
	fieldData.value.forEach(item => {
		if (item.propName == "orgCode" || item.propName == "merTypeCode") {
			item.disabled = false
		}
	})
	if (editForm.value) {
		editForm.value.resetForm()
	}

	form.value.operType = true
	dlgVisible.value = true
}


async function edit(row: shopDetailAddEditFace) {
	fieldData.value.forEach(item => {
		if (item.propName == "orgCode" || item.propName == "merTypeCode") {
			item.disabled = true
		}
	})
	let { id, orgCode, merNo, merName, province, city, maddress, linkMan, linkTel, mcc, merType, email, signDate, expDate, contractNo, asyncQueue, queueName, posMd5Key, orgId, fax, lawMan, certType, certNo, settleBank, settleAccno, bankName, status, isDefault, signType, macFlag, settleAccnoName, orgName, provinceCity} = row
	form.value = {
		operType: false,
		id
	}
	dlgVisible.value = true
	nextTick(() => {
		if (editForm.value) {
			editForm.value.setFormVal({ orgCode, merNo, merName, province, city, maddress, linkMan, linkTel, mcc, merType, email, signDate, expDate, contractNo, asyncQueue, queueName, posMd5Key, orgId, fax, lawMan, certType, certNo, settleBank, settleAccno, bankName, status, isDefault, signType, macFlag, settleAccnoName, orgName, provinceCity})
		}
	})
}


function del(row: shopDetailAddEditFace) {
	Modal.confirm({
		title: '确定删除商户【' + row.merName + '】？',
		onOk() {
			shopDetailDel(row.id as number).then(() => {
				message.success('删除成功');
				setTimeout(() => {
					getTableData()
				}, 1000)
			})
		},
	});
}
function editFormChange(queryParams: shopDetailAddEditFace) {
	if (!queryParams) {
		return
	}

	let params = Object.assign(queryParams, form.value)
	params.signDate = dayjs(params.signDate).format("YYYYMMDD");
	params.expDate = dayjs(params.expDate).format("YYYYMMDD");
	params.province = params.provinceCity[0];
	params.city = params.provinceCity[1];

	if (form.value.operType) {
		delete params.id;
		shopDetailAdd(params).then(res => {
			dlgVisible.value = false
			message.success('新增成功');
			setTimeout(() => {
				getTableData()
			}, 1000)
		})
	} else {
		shopDetailEdit(params, params.id as number).then(res => {
			dlgVisible.value = false
			message.success('修改成功');
			setTimeout(() => {
				getTableData()
			}, 1000)

		})
	}

}
function handleOk(e: HTMLElement) {
	//启动from表单里的提交editFormChange回调处理方法
	if (editForm.value) {
		editForm.value.submitForm(editFormChange)
	}
}
function handleCancel() {
	if (editForm.value) {
		editForm.value.resetForm()
	}
	dlgVisible.value = false
}

//获取商户类型数据
async function getShopTypeData() {
	const MktActOptions = await shopTypeDetailList<shopTypeDetailDataFace>({}, { pageSize: 10000, page: 1 })
	let fieldMerGroupIdItem = fieldItems.merType
	fieldMerGroupIdItem.options = MktActOptions.rows.map(item => {
		return {
			label: item.typeName,
			value: item.merTypeCode
		}
	})
}


onMounted(() => {
	getShopTypeData()
})
</script>


<template>
	<div>
		<cu-action :form-items="searchFiled" @search="searchChange">
			<cu-button name="baseUser:add" type="primary" @click="add">
				新 增
			</cu-button>
		</cu-action>
		<cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions"
			:loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
			<template #action="{ scope }" v-if="true">
				<button-grp>
					<cu-button @click="edit(scope)" size="small" shape="round" name="module:edit" iconName="edit"
						color="blue">

					</cu-button>
					<!-- v-if="scope.moduleId !=='adminSys'" -->
					<cu-button @click="del(scope)" size="small" shape="round" name="module:del"
						:disabled="scope.moduleId === 'adminSys'" iconName="del" color="red">
					</cu-button>
				</button-grp>
			</template>
		</cu-table>
		<cu-dialog width="1000px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk"
			@cancel="handleCancel">
			<cu-form :form-items="fieldData" ref="editForm" :span="20" labelWidth="100px"></cu-form>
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