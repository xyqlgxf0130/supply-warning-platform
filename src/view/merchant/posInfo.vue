<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMchPayList } from "@/api/merchant/mchPay"
import { getPosInfoList, addPosInfo, editPosInfo } from "@/api/merchant/posInfo"//接口
import { PosInfoDataFace, PosInfoFormFace, PosInfoQueryParamsFace, MchPayDataFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { statusSwitch, channelTypes, statusOpts } from '@/api/cfg'
import jsonTool from '@/utils/jsonTool'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '机构编码',
        propName: 'orgName',
        propCode: 'orgCode',
        width: '200px'
    },
    {
        label: '终端编号',
        propName: 'posNo',
        width: '100px'
    },
    {
        label: '终端名称',
        propName: 'posName',
        width: '100px'
    },
    {
        label: '商户号',
        propName: 'merNo',
        width: '150px'
    },
    {
        label: '渠道号',
        propName: 'channelNo',
        width: '100px'
    },
    {
        label: '状态',
        propName: 'status',
        switchProps:{
            name:"shop:status",
            onChange:statusChg,
        },
        options:statusSwitch,
        width: '100px'
    },
    {
        label: '渠道类型',
        propName: 'channelType',
        options:channelTypes,
        width: '100px'
    },
    {
        label: '机具产权',
        propName: 'belong',
        width: '100px'
    },
    {
        label: '机具型号',
        propName: 'model',
        width: '100px'
    },
    {
        label: '机具序列号',
        propName: 'serialNo',
        width: '110px'
    },
    {
        label: '押金（元）',
        propName: 'depositFee',
        align: 'right',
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
        onChange: getMchPayData
    },
    {
        selectProps:{},
        label: '商户号',
        propName: 'merNo',
        placeholder: '请输入商户号',
    },
    {
        inputProps: {},
        label: '终端编号',
        propName: 'posNo',
        placeholder: '请输入终端编号',
        rules: [
            {
                required: true,
                message: '请填写终端编号'
            }
        ],
    },
    {
        inputProps: {},
        label: '终端名称',
        propName: 'posName',
        placeholder: '请输入终端名称',
    },
    {
        inputProps: {},
        label: '渠道号',
        propName: 'channelNo',
        placeholder: '请输入渠道号',
    },
    {
        label: '渠道类型',
        selectProps:{},
        propName: 'channelType',
        placeholder: '请选择渠道类型',
        options: channelTypes
    },
    {
        inputProps: {},
        label: '机具产权',
        propName: 'belong',
        placeholder: '请输入机具产权',
    },
    {
        inputProps: {},
        label: '机具型号',
        propName: 'model',
        placeholder: '请输入机具型号',
    },
    {
        inputProps: {},
        label: '机具序列号',
        propName: 'serialNo',
        placeholder: '请输入机具序列号',
    },
    {
        numberProps:{},
        label: '押金（元）',
        propName: 'depositFee',
        placeholder: '请输入押金',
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
        inputProps: {},
        label: '商户号',
        propName: 'merNo',
        placeholder: '请填写商户号',
    },
    {
        inputProps: {},
        label: 'POS号',
        propName: 'posNo',
        placeholder: '请填写POS号',
    },
    {
        inputProps: {},
        label: 'pos名称',
        propName: 'posName',
        placeholder: '请填写pos名称',
    },
    {
        inputProps: {},
        label: '机具序列号',
        propName: 'serialNo',
        placeholder: '请填写机具序列号',
    },
    {
        label: '状态',
        selectProps:{},
        propName: 'status',
        options: statusSwitch
    },
])

const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as PosInfoDataFace[])
const form = ref({} as PosInfoFormFace)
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
async function getMchPayData(value: string, merNo?: string) {
    const mchPayOptions = await getMchPayList<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    let mchPayItem = actFormItems.merNo
    mchPayItem.options = mchPayOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })
    if (merNo) {
        mchPayItem.defaultValue = merNo
    }
}

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getPosInfoList<PosInfoDataFace>(seach.value, params)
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

function editFormChange(queryParams: PosInfoQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addPosInfo(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editPosInfo(params).then(res => {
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
async function edit(row: PosInfoDataFace) {
    let { id, posNo, merNo, channelNo, channelType, posName, orgCode, belong, model, serialNo, depositFee, status } = row
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, posNo, merNo, channelNo, channelType, posName, orgCode, belong, model, serialNo, depositFee, status })
        }
    })
}

function statusChg(checked: Boolean, row: any) {
    console.log("checked", checked);
    row.status = checked ? 2 : 3
    editPosInfo(row).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}

//删除操作
// function del(row: PosInfoDataFace) {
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
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{x:2000}">
            
            <template #action="{ scope }">
                <cu-button icon="edit" @click="edit(scope)" type="" shape="round" size="small"></cu-button>
                <!-- <cu-button icon="edit" @click="del(scope)" type="" shape="round" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel"
            >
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