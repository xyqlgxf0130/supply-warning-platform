<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getQrcodeUrlList, addQrcodeUrl, editQrcodeUrl, deleteQrcodeUrl } from "@/api/merchant/qrcodeUrl"//接口
import { getShopList } from "@/api/merchant/shop"
import { getMchPayList } from "@/api/merchant/mchPay"
import { QrcodeUrlDataFace, QrcodeUrlFormFace, QrcodeUrlQueryParamsFace, MchPayDataFace, ShopDataFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { uppStatusStr, qrcodeTypeStr, statusOpts } from '@/api/cfg'
import { refdata } from '@/hooks/refdata'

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
        label: '二维码类型',
        propName: 'type',
        key: 'type',
        options: qrcodeTypeStr,
        width: '110px'
    },
    {
        label: '二维码url地址',
        propName: 'qrcodeUrl',
        width: '300px',
        overflow: true
    },
    // {
    //     label: '二维码图片名',
    //     propName: 'qrcodeName',
    //     width:'130px'
    // },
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
        span: 24,
        replaceFields: {
            children: "children",
            label: "orgName",
            key: "id",
            value: "orgCode",
        },
    },
    {
        selectProps: {},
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
        span: 24,
    },
    {
        inputProps: {},
        label: 'url地址',
        propName: 'qrcodeUrl',
        placeholder: '请输入二维码url地址',
        rules: [
            {
                required: true,
                message: '请输入二维码url地址'
            }
        ],
        span: 24,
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
    {
        selectProps: {},
        label: '二维码类型',
        propName: 'type',
        placeholder: '请选择二维码类型',
        options: qrcodeTypeStr
    },
])

const tableData = ref([] as QrcodeUrlDataFace[])
const form = ref({} as QrcodeUrlFormFace)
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
    let data = await getQrcodeUrlList<QrcodeUrlDataFace>(seach.value, params)
    tableData.value = data.rows
    // console.log("data.rows", data.rows)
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

function editFormChange(queryParams: QrcodeUrlQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addQrcodeUrl(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editQrcodeUrl(params).then(res => {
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
        if (item.propName == "orgCode") {
            item.disabled = false
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: QrcodeUrlDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    let { id, orgCode, qrcodeUrl, type } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, qrcodeUrl, type })
        }
    })
}

function statusChg(checked: Boolean, row: MchPayDataFace) {
    row.status = checked ? 2 : 3
    editQrcodeUrl(row).then(() => {
        getTableData()
        message.success('修改成功');
    })
}
//删除操作
function del(row: QrcodeUrlDataFace) {
    let id = row.id
    Modal.confirm({
        title: '确定删除操作？',
        onOk() {
            deleteQrcodeUrl(id).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
        onCancel() {
        },

    });
}

onMounted(() => {

})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button name="qrcodeUrl:add" type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 1200 }">

            <template #action="{ scope }">
                <button-grp>
                    <cu-button name="qrcodeUrl:edit" icon="edit" @click="edit(scope)" color="blue" shape="round" size="small"></cu-button>
                    <cu-button name="qrcodeUrl:delete" icon="delete" @click="del(scope)" color="orange" shape="round" danger size="small">
                    </cu-button>
                </button-grp>
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" width="520px" :visible="dlgVisible" @ok="handleOk"
            @cancel="handleCancel">
            <cu-form :form-items='fieldData' ref="editForm">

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