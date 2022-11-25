<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getQrcodeList, addQrcode, editQrcode } from "@/api/merchant/qrcode"//接口
import { getShopList } from "@/api/merchant/shop"
import { getMchPayList } from "@/api/merchant/mchPay"
import { QrcodeDataFace, QrcodeFormFace, QrcodeQueryParamsFace, MchPayDataFace, ShopDataFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { uppStatusStr, qrcodeTypeStr, statusOpts, statusSwitch } from '@/api/cfg'
import jsonTool from '@/utils/jsonTool'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '机构',
        propName: 'orgName',
        propCode: 'orgCode',
        width: '200px'
    },
    {
        label: '二维码id',
        propName: 'qrcodeId',
        width: '180px',
        overflow:true,
    },
    {
        label: '门店号',
        propName: 'shopNo',
        width: '160px'
    },
    {
        label: '收款商户',
        //propName: 'merName',
        propName: 'merNo',
        width: '220px'
    },
    {
        label: '银行编号',
        propName: 'bankCode',
        width: '100px'
    },
    {
        label: '银行名称',
        propName: 'bankName',
        width: '100px'
    },
    {
        label: '状态',
        propName: 'status',
        switchProps:{
            name:"qrcodeInfo:status",
            onChange:statusChg,
        },
        options:statusSwitch,
        width: '100px'
    },
    // {
    //     label: '二维码url地址',
    //     propName: 'qrcodeUrl',
    //     width:'150px',
    //     ellipsis:true
    // },
    // {
    //     label: '二维码图片名',
    //     propName: 'qrcodeName',
    //     width:'130px'
    // },
    {
        label: '二维码类型',
        propName: 'type',
        options:qrcodeTypeStr,
        width: '110px'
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
        rules: [
            {
                required: true,
                message: '请选择机构名称'
            }
        ],
        replaceFields: {
            children: "children",
            label: "orgName",
            key: "id",
            value: "orgCode",
        },
        onChange: getMchPayData,
    },
    // {
    //     inputProps: {},
    //     label: '二维码id',
    //     propName: 'qrcodeId',
    //     placeholder: '请输入二维码id',
    //     rules: [
    //         {
    //             required: true,
    //             message: '请填写二维码id'
    //         }
    //     ],
    // },
    {
        selectProps:{},
        label: '商户编号',
        propName: 'merNo',
        placeholder: '请输入商户编号',
        // options:merNoList,
        rules: [
            {
                required: true,
                message: '请选择商户编号'
            }
        ],
        onChange: getShopNoData,
    },
    {
        selectProps:{},
        label: '门店编码',
        propName: 'shopNo',
        placeholder: '请输入门店编码',
    },
    {
        inputProps: {},
        label: '银行编号',
        propName: 'bankCode',
        placeholder: '请输入银行编号',
    },
    {
        inputProps: {},
        label: '银行名称',
        propName: 'bankName',
        placeholder: '请输入银行名称',
    },
    {
        selectProps:{},
        label: '状态',
        propName: 'status',
        placeholder: '请选择状态',
        options: statusOpts,
        rules: [
            {
                required: true,
                message: '请选择状态'
            }
        ],
    },
    // {
    //     inputProps: {},
    //     label: '二维码url地址',
    //     propName: 'qrcodeUrl',
    //     placeholder: '请输入二维码url地址',
    // },
    // {
    //     inputProps: {},
    //     label: '二维码图片名',
    //     propName: 'qrcodeName',
    //     placeholder: '请输入二维码图片名',
    // },
    {
        selectProps:{},
        label: '二维码类型',
        propName: 'type',
        placeholder: '请选择二维码类型',
        options: qrcodeTypeStr,
        rules: [
            {
                required: true,
                message: '请选择二维码类型'
            }
        ],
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
        onChange: getMchPayData
    },
    // {
    //     inputProps: {},
    //     label: '机构号',
    //     propName: 'orgCode',
    //     placeholder: '请填写机构号',
    // },
    {
        selectProps:{},
        label: '商户号',
        propName: 'merNo',
        placeholder: '请填写商户号',
        onChange: getShopNoData,
    },
    {
        selectProps:{},
        label: '门店号',
        propName: 'shopNo',
        placeholder: '请填写门店号',
    },
    {
        selectProps:{},
        label: '状态',
        propName: 'status',
        placeholder: '状态',
        options: statusOpts,
    },
    {
        selectProps:{},
        label: '二维码类型',
        propName: 'type',
        placeholder: '二维码类型',
        options: qrcodeTypeStr,
    },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as QrcodeDataFace[])
const form = ref({} as QrcodeFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const qrVisible = ref(false)
/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getQrcodeList<QrcodeDataFace>(seach.value, params)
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
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value 
 */
async function getMchPayData(value: string, merNo?: string) {
    const mchPayOptions = await getMchPayList<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    // let mchPayItem = fieldData.value.find(item => {
    //     return item.propName == "merNo"
    // })
    let mchPayItem = actFormItems.merNo
    let mchPaySearchItem = actSearchItems.merNo
    mchPayItem.options = mchPayOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })
    if (merNo) {
        mchPayItem.defaultValue = merNo
    }
    mchPaySearchItem.options = mchPayOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })
}
/**
 * 获取门店信息数组
 * 参数 merNo：value
 * @param value 
 */
async function getShopNoData(value: string, shopNo?: string) {
    const shopOptions = await getShopList<ShopDataFace>({ merNo: value, }, { page: 1, pageSize: 99, })
    // let shopItem = fieldData.value.find(item => {
    //     return item.propName == "shopNo"
    // })
    let shopItem = actFormItems.shopNo
    let shopSearchItem = actSearchItems.shopNo
    shopItem.options = shopOptions.rows.map(item => {
        return {
            label: item.shopName,
            value: item.shopNo
        }
    })
    if (shopNo) {
        shopItem.defaultValue = shopNo
    }
    shopSearchItem.options = shopOptions.rows.map(item => {
        return {
            label: item.shopName,
            value: item.shopNo
        }
    })
}
/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/

function editFormChange(queryParams: QrcodeQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addQrcode(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editQrcode(params).then(res => {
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
    qrVisible.value = false
    qrUrl.value = ''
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
                break;

        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: QrcodeDataFace) {
    let { id, orgCode, qrcodeId, shopNo, merNo, bankCode, bankName, status, qrcodeUrl, qrcodeName, type } = row
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    fieldData.value.forEach(item => {
        switch (item.propName) {
            case 'orgCode':
                item.disabled = true
                break;
            case 'merNo':
                item.disabled = true
                getShopNoData(orgCode, shopNo)
                break;

        }
    })
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, qrcodeId, shopNo, merNo, bankCode, bankName, status, qrcodeUrl, qrcodeName, type })
        }
    })
}

const qrUrl  = ref('')
function showQr(row: QrcodeDataFace){
    qrUrl.value = row.qrcodeUrl
    qrVisible.value = true
}

function statusChg(checked: Boolean, row: MchPayDataFace) {
    row.status = checked ? 2 : 3
    editQrcode(row).then(() => {
        getTableData()
        message.success('修改成功');
    })
}
//删除操作
// function del(row: QrcodeDataFace) {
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

})

const buttons = [//
    { label: "二维码",name:"qrcodeInfo:qrcode", onClick: showQr,  iconName:'qrcode' },
    { label: "修 改",name:"qrcodeInfo:edit", onClick: edit, color: 'orange', iconName:'edit' }
]
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button name="qrcodeInfo:add" type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 2000 }">
            
            <template #action="{ scope }">
                <cu-popup :actions="buttons" :scope="scope"></cu-popup>
                <!-- <cu-popup>  
                    <cu-button @click="showQr(scope)"  color="blue"  iconName="scan1">
                        二维码
                    </cu-button>
                    <cu-button icon="edit"  @click="edit(scope)" shape=""  >
                        修 改
                    </cu-button>
                </cu-popup> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
            <cu-form :form-items='fieldData' ref="editForm" ></cu-form>
        </cu-dialog>
        <cu-dialog title="二维码图片" :visible="qrVisible"  @cancel="handleCancel" @ok="handleCancel" width="380px">
           <qrImg :code="qrUrl"></qrImg>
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