<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getShopList, addShop, editShop } from "@/api/merchant/shop"
import { getMchPayList } from "@/api/merchant/mchPay"
import { ShopDataFace, ShopFormFace, ShopQueryParamsFace, MchPayDataFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, } from "@/utils/ui"
import { provinceCityFace } from '@/interface/indexFace'
import dayjs from "dayjs"
import { email, mobile, integer } from "@/utils/ui/RegExp"
import { shopStatus, statusSwitch } from '@/api/cfg'
import { getProvinceCity } from '@/api/base/index'
import jsonTool from '@/utils/jsonTool'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '机构号',
        propName: 'orgName',
        propCode: 'orgCode',
        width: '200px'
    },
    // {
    //     label: '支付商户编号',
    //     propName: 'merNo',
    //     width:'150px'
    // },
    {
        label: '门店',
        propName: 'shopName',
        propCode: 'shopNo',
        width: '300px'
    },
    {
        label: '注册名称',
        propName: 'regName',
        width: '200px'
    },
    // {
    //     label: '业务模块',
    //     propName: 'merType',
    //     width:'100px'
    // },
    {
        label: '地区',
        propName: 'provinceName',
        propShow: ['cityName','areaName'],
        width: '250px'
    },
    {
        label: '状态',
        propName: 'status',
        //slot: 'status',
        switchProps:{
            name:"shop:status",
            onChange:statusChg,
        },
        options:shopStatus,
        width: '100px'
    },
    {
        label: '楼层',
        propName: 'floor',
        width: '100px'
    },
    {
        label: '商铺简称',
        propName: 'mchAlias',
        width: '200px'
    },
    {
        label: '店铺图标',
        propName: 'mchPic',
        width: '100px'
    },
    {
        label: '商户地址',
        propName: 'maddress',
        width: '200px'
    },
    {
        label: '联系人',
        propName: 'linkMan',
        width: '100px'
    },
    {
        label: '联系电话',
        propName: 'linkTel',
        width: '120px'
    },
    {
        label: '电子邮箱',
        propName: 'emall',
        width: '190px'
    },
    {
        label: '签约时间',
        propName: 'signDate',
        width: '120px'
    },
    {
        label: '合同到期日期',
        propName: 'expDate',
        width: '120px'
    },
    {
        label: '合同编号',
        propName: 'contractNo',
        width: '150px'
    },
    {
        label: '开户行全称',
        propName: 'settleBank',
        width: '200px'
    },
    {
        label: '银行账号',
        propName: 'bankName',
        width: '150px'
    },
    {
        label: '账号名称',
        propName: 'settleAccnoName',
        width: '150px'
    },
    {
        label: '结算账号',
        propName: 'settleAccno',
        width: '150px'
    },
    {
        label: '店铺介绍',
        propName: 'mchDesc',
        width: '150px'
    },
    {
        label: '创建时间',
        propName: 'crtTime',
        width: '160px'
    },
    {
        label: '创建人',
        propName: 'crtName',
        width: '100px'
    },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '160px'
    },
    {
        label: '更新人',
        propName: 'updName',
        width: '100px'
    },
])

const fieldData = refdata.itemsRef([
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
        onChange: getMchPayData
    },
    {
         merSelect:{},
        label: '商户',
        propName: 'merNo',
        placeholder: '请选择商户',
    },
    {
        inputProps: {},
        label: '门店编号',
        propName: 'shopNo',
        placeholder: '请输入门店编号',
    },
    {
        inputProps: {},
        label: '门店名称',
        propName: 'shopName',
        placeholder: '请输入门店名称',
        rules: [
            {
                required: true,
                message: '请填写门店名称'
            }
        ],
    },
    {
        inputProps: {},
        label: '注册名称',
        propName: 'regName',
        placeholder: '请输入注册名称',
    },
    {
        inputProps: {},
        label: '楼层',
        propName: 'floor',
        placeholder: '请输入楼层',
        rules: [
            {
                max: 3, message: '最多为3位'
            },
            {
                pattern: integer, message: '请输入纯数字'
            }
        ]
    },
    {
        inputProps: {},
        label: '商铺简称',
        propName: 'mchAlias',
        placeholder: '请输入商铺简称',
    },
    {
        inputProps: {},
        label: '店铺图标',
        propName: 'mchPic',
        placeholder: '请输入店铺图标',
    },
    {
        type: 'cascader',
        label: '省市区',
        propName: 'provinceCity',
        placeholder: '请选择省市区',
        rules: [
            {
                required: true,
                message: '请选择省市区'
            }
        ],
        replaceFields: {
            children: "children",
            label: "label",
            key: "value",
            value: "value",
        },
    },
    {
        inputProps: {},
        label: '商户地址',
        propName: 'maddress',
        placeholder: '请输入商户地址',
    },
    {
        inputProps: {},
        label: '联系人',
        propName: 'linkMan',
        placeholder: '请输入联系人',
        rules: [
            {
                max: 5, message: '五个字以内'
            }
        ]
    },
    {
        inputProps: {},
        label: '联系电话',
        propName: 'linkTel',
        placeholder: '请输入联系人手机号码',
        rules: [
            {
                pattern: mobile, message: '不是手机号'
            }
        ]
    },
    {
        inputProps: {},
        label: '电子邮箱',
        propName: 'emall',
        placeholder: '请输入电子邮箱',
        rules: [
            {
                pattern: email, message: '不是邮箱'
            }
        ]
    },
    {
        inputProps: {},
        label: '商户类型',
        propName: 'merType',
        placeholder: '请输入商户类型',
        rules: [
            {
                max: 4, message: '不能超过4位'
            }
        ]
    },
    {
        type: 'datetime',
        label: '签约时间',
        propName: 'sign_date',
        placeholder: '请输入签约时间',
    },
    {
        type: 'datetime',
        label: '合同到期日期',
        propName: 'exp_date',
        placeholder: '请输入合同到期日期',
    },
    {
        inputProps: {},
        label: '合同编号',
        propName: 'contractNo',
        placeholder: '请输入合同编号',
    },
    {
        inputProps: {},
        label: '开户行全称',
        propName: 'settleBank',
        placeholder: '请输入开户行全称',
    },
    {
        inputProps: {},
        label: '银行账号',
        propName: 'bankName',
        placeholder: '请输入银行账号',
    },
    {
        inputProps: {},
        label: '结算账号',
        propName: 'settleAccno',
        placeholder: '请输入账号',
    },
    {
        inputProps: {},
        label: '账号户名',
        propName: 'settleAccnoName',
        placeholder: '请输入开户行账号户名',
    },
    {
        inputProps: {},
        label: '店铺介绍',
        propName: 'mchDesc',
        placeholder: '请输入店铺介绍',
    },
])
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
    // {
    //     inputProps: {},
    //     label: '商户类型',
    //     propName: 'merType',
    //     placeholder: '请填写商户类型',
    // },
    {
        inputProps: {},
        label: '门店编号',
        propName: 'shopNo',
        placeholder: '请填写商户编码',
    },
    {
        inputProps: {},
        label: '门店名称',
        propName: 'shopName',
        placeholder: '请填写商户名称',
    },
    {
        selectProps:{},
        label: '状态',
        propName: 'status',
        placeholder: '请选择状态',
        options: statusSwitch
    },
    {
        inputProps: {},
        label: '联系人',
        propName: 'linkMan',
        placeholder: '请填写联系人',
    },
    {
        inputProps: {},
        label: '联系电话',
        propName: 'linkTel',
        placeholder: '请填写联系人手机号码',
    },
])
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as ShopDataFace[])
const form = ref({} as ShopFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
async function getOptions() {

}
/**
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value 
 */
async function getMchPayData(value: string) {
    const mchPayOptions = await getMchPayList<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    let mchPayItem = actFormItems.merNo
    if (mchPayItem)
        mchPayItem.options = mchPayOptions.rows
}

async function getPrCi() {//查询省市区
    const options = await getProvinceCity<provinceCityFace[]>()
    let orgItem = actFormItems.provinceCity
    if (orgItem) {
        orgItem.options = options
    }
}

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getShopList<ShopDataFace>(seach.value, params)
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

/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/

function editFormChange(queryParams: ShopQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)

    if (params.sign_date) {
        params.signDate = params.sign_date.format("YYYY-MM-DD")
    }
    if (params.exp_date) {
        params.expDate = params.exp_date.format("YYYY-MM-DD")
    }
    if (params.provinceCity) {
        params.province = params.provinceCity[0]
        params.city = params.provinceCity[1]
        params.area = params.provinceCity[2]
    }


    if (form.value.addType) {
        delete params.id;
        addShop(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editShop(params).then(res => {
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

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
*/
function add() {
    fieldData.value.forEach(item => {
        switch (item.propName) {
            case 'orgCode':
                item.disabled = false
                break;
            case 'merNo':
                item.disabled = false
                item.options = []
                break;
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
    }
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ status: 1 })
        }
    })
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: ShopDataFace) {
    fieldData.value.forEach(item => {
        switch (item.propName) {
            case 'orgCode':
                item.disabled = true
                break;
            case 'merNo':
                // item.disabled = true
                getMchPayData(row.orgCode)
                break;
        }
    })
    let { id, orgCode, shopNo, shopName, regName, floor, mchAlias, mchPic, status, province, city, area, maddress, linkMan, linkTel, emall, merType, signDate, expDate, contractNo, settleBank, bankName, settleAccno, settleAccnoName, mchDesc, merNo } = row
    form.value.addType = false
    dlgVisible.value = true
    var sign_date: Date | any = ""
    if (signDate) {
        sign_date = dayjs(signDate, 'YYYY:MM:DD')
    }
    var exp_date: Date | any = ""
    if (expDate) {
        exp_date = dayjs(expDate, 'YYYY:MM:DD')
    }
    var provinceCity: any = []
    provinceCity[0] = province;
    provinceCity[1] = city;
    provinceCity[2] = area;

    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, shopNo, shopName, regName, floor, mchAlias, mchPic, status, province, city, area, provinceCity, maddress, linkMan, linkTel, emall, merType, sign_date, exp_date, contractNo, settleBank, bankName, settleAccno, settleAccnoName, mchDesc, merNo })
        }
    })
}
function statusChg(checked: Boolean, row: any) {
    console.log("checked", checked);
    row.status = checked ? 2 : 3
    editShop(row).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}
//删除操作
// function del(row: ShopDataFace) {
//     Modal.confirm({
//         title: '确定删除操作？',
//         onOk() {
//             delUser({ userId: row.status }).then(() => {
//                 message.success('删除成功');
//                 setTimeout(() => {
//                     getTableData()
//                 }, 1000)
//             })
//         },
//         onCancel() {
//         },
//        
//     });
// }




onMounted(() => {
    getOptions()
    getPrCi()
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{x:4000}">
            
            <template #provinceName="{ scope }">
                <span>{{ `${scope.provinceName} - ${scope.cityName} - ${scope.areaName}` }}</span>
            </template>

            <template #action="{ scope }">
                <cu-button icon="edit" @click="edit(scope)" type="" shape="round" size="small">
                </cu-button>
                <!-- <cu-button icon="edit" @click="del(scope)" type="" shape="round" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
            <cu-form  :form-items='fieldData' ref="editForm" >

            </cu-form>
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