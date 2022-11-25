<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
// 下面这条要删除
import { getPartnerList, addPartner, editPartner, delPartner } from "@/api/base/partner"
import { DataFace, queryParamsFace } from "@/interface/partnerFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { statusSwitch } from '@/api/cfg'
import jsonTool from '@/utils/jsonTool'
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
        label: '编号',
        propName: 'partnerCode',
        width: '100px'
    },
    {
        label: '名称',
        propName: 'partnerName',
        width: '150px'
    },
    {
        label: '状态',
        propName: 'status',
        switchProps: {
            name: "shop:status",
            onChange: statusChg,
        },
        options: statusSwitch,
        width: '100px'
    },
    {
        label: '密钥',
        propName: 'partnerKey',
        width: '130px',
        overflow: true,
    },
    {
        label: '过期时间',
        propName: 'expDate',
        width: '150px'
    },
    {
        label: '备注',
        propName: 'memo',
        width: '150px'
    },
    {
        label: '创建时间',
        propName: 'crtTime',
        width: '180px'
    },
    {
        label: '创建人',
        propName: 'crtName',
        width: '100px'
    },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '180px'
    },
    {
        label: '更新人',
        propName: 'updName',
        width: '100px'
    },
    // {
    //     label: '操作',
    //     propName: 'action', 
    //     slot: 'action',        			
    //     width:'80px',
    //     fixed:'right'
    // },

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
        span: 24
    },
    {
        label: '合作方编号', // 控件显示的文本
        propName: 'partnerCode',
        placeholder: '请输入合作方编号', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入合作方编号'
            }
        ],
        span: 24
    },
    {
        label: '合作方名称', // 控件显示的文本
        propName: 'partnerName',
        placeholder: '请输入合作方名称', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入合作方名称'
            }
        ],
        span: 24
    },
    {
        label: '备注', // 控件显示的文本
        propName: 'memo',
        placeholder: '请输入备注', // 默认控件的空值文本
        span: 24
    },
    {  // 控件类型
        label: '过期时间', // 控件显示的文本
        propName: 'expDate',
        placeholder: '请选择过期时间', // 默认控件的空值文本        
        datePicker: {
            showTime: false,
        },
        rules: [
            {
                required: true,
                message: '请选择过期时间'
            }
        ],
        span: 24
    },
    {
        label: '合作方密钥', // 控件显示的文本
        propName: 'partnerKey',
        placeholder: '请输入合作方密钥', // 默认控件的空值文本
        rules: [
            {
                required: true,
                message: '请输入合作方密钥'
            }
        ],
        span: 24
    },
    // {
    //     label: '状态', // 控件显示的文本
    //     propName: 'status',
    //     options: statusSwitch,
    //     placeholder: '请选择状态',
    //     rules: [
    //         {
    //             required: true,
    //             message: '请选择状态'
    //         }
    //     ],
    // },

])
const formFieds = jsonTool.arrayToJson(fieldData.value, 'propName')
const searchFiled = refdata.itemsRef([
    {
        label: '',
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        orgSelect: {},
    },
    {
        label: '',
        propName: 'partnerCode',
        placeholder: '请填写合作方编号',
        inputProps: {}
    },
    {
        label: '', // 控件显示的文本
        propName: 'partnerName',
        placeholder: '请填写合作方名称',
        inputProps: {},
    },
    {
        label: '', // 控件显示的文本
        propName: 'status',
        options: statusSwitch,
        placeholder: '请选择状态',
        selectProps: {},
    },
])

const tableData = ref([] as DataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getPartnerList<DataFace>(seach.value, params)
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

const sFormRefRef = ref()
function search() {
    sFormRefRef.value.submitForm(searchChange)
}
function searchReset() {
    sFormRefRef.value.resetForm()
}
function searchChange(searchParams: object) {
    if (searchParams) {
        // 执行查询
        seach.value = searchParams
        for (var key in seach.value) {
            if (seach.value[key] === '') {
                delete seach.value[key]
            }
        }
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

function editFormChange(queryParams: queryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    //params.expDate = params.expDate.format("YYYY-MM-DD") 
    if (form.value.operType) {
        delete params.id;
        addPartner(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
        })
    } else {
        editPartner(params).then(res => {
            dlgVisible.value = false
            message.success('修改成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    }

}
function handleOk() {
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
    formFieds.partnerCode.disabled = false
    formFieds.partnerKey.disabled = false
    formFieds.orgCode.disabled = false
    form.value.operType = true
    form.value.status = '1'
    // nextTick(() => {
    //     if (editForm.value) {
    //         editForm.value.setFormVal({ status: '1' })
    //     }
    // })
    dlgVisible.value = true
}
//修改
async function edit(row: DataFace) {
    let { id, orgCode, partnerCode, partnerName, memo, partnerKey, expDate, status } = row
    //expDate = dayjs(expDate, 'YYYY:MM:DD');
    form.value = {
        operType: false
    }
    dlgVisible.value = true
    formFieds.partnerCode.disabled = true
    formFieds.partnerKey.disabled = true
    formFieds.orgCode.disabled = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, partnerCode, partnerName, memo, partnerKey, expDate, status })

        }
    })
}
function statusChg(checked: Boolean, row: any) {
    row.status = checked ? 2 : 3
    editPartner(row).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}
//删除操作
function del(row: DataFace) {
    Modal.confirm({
        title: '确定删除【' + row.partnerName + '】？',
        onOk() {
            delPartner(row.id).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
    });
}

onMounted(() => {
})
</script>

<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange">
            <cu-button type="primary" name="partner:add" @click="add">
                新 增
            </cu-button>
        </cu-action>
        <!-- <action-bar>
            <button-grp> 
                <cu-button @click="add" icon="plus"  plain type="primary">新 增</cu-button>                
            </button-grp>
            <button-grp>
                <cu-button  iconName="search" type="primary" plain @click="search">查 询</cu-button>
                <cu-button  @click="searchReset" plain>重 置</cu-button>
            </button-grp>
        </action-bar> -->
        <cu-table :columns="tableCols" :dataList="tableData" :pagination="pageOptions" :loading="loading"
            :defaultExpandAll="true" @pagechange="handleSearch" :scroll="{ x: 1500 }">

            <template #action="{ scope }">
                <cu-button @click="edit(scope)" shape="round" size="small" iconName="edit"></cu-button>
                <!-- <cu-button @click="del(scope)" shape="round" size="small" iconName="del"></cu-button> -->
            </template>
        </cu-table>
        <cu-dialog :title="form.operType ? '新增' : '修改'" width="600px" :visible="dlgVisible" @ok="handleOk"
            @cancel="handleCancel">
            <cu-form :form-items="fieldData" ref="editForm"></cu-form>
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