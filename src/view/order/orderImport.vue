<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMchPayList as getMchInfoList } from "@/api/merchant/mchPay"
import { MchPayDataFace as MchInfoDataFace, } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { refdata } from '@/hooks/refdata';
import jsonTool from '@/utils/jsonTool'
import { file } from '@/api/fileApi'

const dlgVisible = ref(false)
const uploadProps = ref({
    uploadMethod: upload,
    fileType: 'xls',
    listType: '',
    query: {}
})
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
        onChange: onOrgSelect,
    },
    {
        uploadProps: {
            uploadMethod: upload,
            fileType: 'xls',
            listType: 'text',
            query: {}
        },
        label: '上传文件',
        propName: 'roderInfo',
        rules: [
            {
                required: true,
                message: '请上传文件'
            }
        ],
        disabled: true,
        span: 24,
    },
])

function onOrgSelect(code: String) {
    console.log('onOrgSelect==>', code)
    let uploadItem = fieldData.value[1]
    uploadItem.disabled = !code
    uploadItem.uploadProps.query = { orgCode: code }
    //console.log('onOrgSelect==>', fieldData.value[1].query)
}

//const searchItems = jsonTool.arrayToJson(searchFiled.value, 'fieldName')
const formItems = jsonTool.arrayToJson(fieldData.value, 'fieldName')
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/

/**
 * 获取支付商户数组
 * 参数 orgCode：value
 * @param value 
 */
async function getMchInfoData(value: string, merNo?: string) {
    const mchInfoOptions = await getMchInfoList<MchInfoDataFace>({ orgCode: value, }, { page: 1, pageSize: 99 })
    // console.log("mchPayOptions", mchInfoOptions)
    let mchInfoItem = formItems.merNo
    //let mchInfoSearchItem = searchItems.merNo
    mchInfoItem.options = mchInfoOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })
    if (merNo) {
        mchInfoItem.defaultValue = merNo
    }
    // mchInfoSearchItem.options = mchInfoOptions.rows.map(item => {
    //     return {
    //         label: item.merName,
    //         value: item.merNo
    //     }
    // })
}
const pageOptions = refdata.pageOptions()
async function getTableData() {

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
const form = ref()
function editFormChange(queryParams: any) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)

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
    let orgCodeItem = formItems.orgCode
    let statusItem = formItems.status
    orgCodeItem.disabled = false
    statusItem.disabled = true
    statusItem.defaultValue = '1'
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.addType = true
    dlgVisible.value = true
}

function downTmpXls() {
    let tidUrl = '/orderBill/download?fileName=ktTemplate'
    file.download(tidUrl, '缴费账单模板')
}
function upload(data: FormData, params: any,) {
    let url = '/orderBill/importOrder'
    file.upload(data, params, url)
}

onMounted(() => {

})
</script>


<template>
    <div>
        <el-card class="card-info">
            <div slot="header" class="clearfix">
                <span>缴费账单导入</span>
                <cu-button style="float: right;" @click="downTmpXls" color="#409eff" size='default'>
                    下载模板
                </cu-button>
            </div>
            <cu-divider></cu-divider>
            <cu-form bordered :form-items="fieldData" ref="sFormRef">
            </cu-form>
        </el-card>
        <!-- <cu-button @click="downTmpXls" color="blue" size='default'>
            下载模板
        </cu-button>
        <cu-divider></cu-divider>
        <cu-form bordered :form-items="fieldData" ref="sFormRef" style="width:360px">
        </cu-form> -->
    </div>
</template>


<style lang="less">
.el-card__body {
    display: block
}
</style>
<style lang="less" scoped>
.card-info {
    width: 500px;
    margin: 20px;
    // display: flex;
    // flex-direction: column;

    .button-box {
        width: 500px;
        margin: 0 auto;
        text-align: center;

        .add-submit {
            margin-left: 20px;
        }
    }

    .btn-submit {
        width: 500px;
        margin: 0 auto;
        text-align: center;
    }
}
</style>