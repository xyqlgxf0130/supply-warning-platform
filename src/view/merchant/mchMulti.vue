<script lang="ts">
import { emit } from 'process'
import { computed, defineComponent, PropType } from 'vue'

export default defineComponent({
  propName: 'mchMulti'
})
</script>
<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMchPayList, addMchPay, editMchPay } from "@/api/merchant/mchPay"//接口
import { MchPayDataFace, MchPayFormFace, MchPayQueryParamsFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"

import { refdata} from '@/hooks/refdata';
import { URL } from '@/utils/ui/RegExp'
import { sceneTypes, statusOpts, statusSwitch } from '@/api/cfg'

const dlgVisible = refdata.boolRef()
const loading = refdata.boolRef()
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
        propName: 'merNo',
        key: 'merNo',
        width: '260px'
    },
    {
        label: '状态',
        propName: 'status',
        options:  statusOpts,
        width: '100px'
    },
])

const fieldData = refdata.itemsRef([
    {
        label: '机构',
       orgSelect: {},
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        rules: [
            {
                required: true,
                message: '请选择机构名称'
            }
        ],
    },
    // {
    //     inputProps: {},
    //     label: '商户编码',
    //     propName: 'merNo',
    //     placeholder: '请输入商户编码',
    //     rules: [
    //         {
    //             required: true,
    //             message: '请输入商户编码'
    //         }
    //     ]
    // },
    {
        inputProps: {},
        label: '商户名称',
        propName: 'merName',
        placeholder: '请输入支付商户名称',
        rules: [
            {
                required: true,
                message: '请输入商户名称'
            }
        ]
    },
    {
        inputProps: {},
        label: '密钥',
        propName: 'posMd5Key',
        placeholder: '请输入MD5签名加密密钥',
        rules: [
            {
                required: true,
                message: '请输入参数MD5签名加密密钥'
            }
        ]
    },
    {
        inputProps: {},
        label: '支付URL',
        propName: 'payUrl',
        placeholder: '请输入支付Url',
        span: 24,
        rules: [
            {
                pattern: URL, message: '请输入正确的url地址'
            }
        ]
    },
    {
        inputProps: {},
        label: '回调Url',
        propName: 'notifyUrl',
        placeholder: '请输入回调Url',
        span: 24,
        rules: [
            {
                pattern: URL, message: '请输入正确的url地址'
            }
        ]
    },
    {
        inputProps: {},
        label: '证书名称',
        propName: 'certName',
        placeholder: '请输入证书名称',
    },
    {
        inputProps: {},
        label: '银行操作员',
        propName: 'merTeller',
        placeholder: '请输入招商银行操作员',
    },
    {
        inputProps: {},
        label: '银行终端号',
        propName: 'merPosNo',
        placeholder: '请输入招商银行操作员',
    },
    {
        label: '支付场景',
        selectProps:{},
        propName: 'sceneType',
        placeholder: '请选择sceneType',
        options: sceneTypes,
        rules: [
            {
                required: true,
                message: '请选择sceneType'
            }
        ]
    },
])
const searchFiled = refdata.itemsRef([
    {
        label: '机构',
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
        label: '商户状态',
        selectProps:{},
        propName: 'status',
        placeholder: '商户状态',
        options: statusSwitch,
        defaultValue: '2',
    },
    // {
    //     label: '商户编码',
    //     inputProps: {},
    //     propName: 'merNo',
    //     placeholder: '请填写商户编码',
    // },
    {
        label: '商户名称',
        inputProps: {},
        propName: 'merName',
        placeholder: '请填写支付商户名称',
    },
])

const tableData = ref([] as MchPayDataFace[])
const form = ref({} as MchPayFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
// async function getOptions() {
// const options = await useOptions<orgTableFace[]>("orgCode")
// let orgItem = fieldData.value.find(item => {
//     return item.propName == "orgCode"
// })
// let seachOrgItem = searchFiled.value.find(item => {
//     return item.propName == "orgCode"
// })

// if (orgItem) {
//     orgItem.options = options
// }

// if (seachOrgItem) {
//     seachOrgItem.options = options
// }
// }

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getMchPayList<MchPayDataFace>(seach.value, params)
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

const emits = defineEmits(['change', 'update:selectedKeys'])
type Key = string | number;
const merTable = ref()
const selectedRowKeys = ref([] as Key[])

function onSelectChange(selectedKeys: Key[]) {
  selectedRowKeys.value = selectedKeys; 
};

const mchVisible=ref(false)
function setCheckedKeys(selectedKeys: Key[]) {
  selectedRowKeys.value = selectedKeys ? selectedKeys : []
  mchVisible.value = true
  nextTick(()=>{ 
      merTable.value?.setSelectedKeys(selectedRowKeys.value)
  })
}
function handleMchOk(){
    emits("change", selectedRowKeys.value)
    mchVisible.value = false
}

/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/

function editFormChange(queryParams: MchPayQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addMchPay(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
            dlgVisible.value = false
        })
    } else {
        editMchPay(params).then(res => {
            dlgVisible.value = false
            message.success('修改成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
            dlgVisible.value = false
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
    mchVisible.value = false
}

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
*/
function add() {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "merNo" || item.propName == "posMd5Key") {
            item.disabled = false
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
    form.value.status = '1'
    dlgVisible.value = true
}
//修改
async function edit(row: MchPayDataFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "merNo" || item.propName == "posMd5Key") {
            item.disabled = true
        }
    })
    let { id, orgCode, merTeller, status, merNo, merName, posMd5Key, chanId, payUrl, notifyUrl, certName, sceneType, merPosNo } = row
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, merTeller, status, merNo, merName, posMd5Key, chanId, payUrl, notifyUrl, certName, sceneType, merPosNo })
        }
    })
}
function statusChg(checked: Boolean, row: MchPayDataFace) {
    row.status = checked ? 2 : 3
    editMchPay(row).then(() => {
        getTableData()
        message.success('修改成功');
    })
}
//删除操作
// function del(row: MchPayDataFace) {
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
defineExpose({
    setCheckedKeys,
})
onMounted(() => {
    //getTableData()
    // getOptions()
})

</script>

<template>
    <div>        
        <cu-dialog title="商户选择" :visible="mchVisible" @ok="handleMchOk" @cancel="handleCancel">
            <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>

            <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
                rowKey="merNo"
                :selectedRowKeys='selectedRowKeys'
                @selectChange="onSelectChange" ref="merTable"
                @pagechange="getTableData" :showCheckbox="true" >
               
            </cu-table> 
        </cu-dialog>
        <!-- <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel"
            width="800px">
            <cu-form  :form-items='fieldData' ref="editForm" >

            </cu-form>
        </cu-dialog> -->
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