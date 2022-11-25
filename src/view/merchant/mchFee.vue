<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMchFeeList, getMchFee, addMchFee, editMchFee, deleteMchFee } from "@/api/merchant/mchFee"//接口
import { getFeeTypeSelect } from "@/api/merchant/feeType"//接口
import { getMchSelect } from "@/api/merchant/mchPay"
import { MchFeeDataFace, MchFeeFormFace, MchFeeQueryParamsFace, MchPayDataFace, FeeTypeDataFace } from "@/interface/merchant"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import jsonTool from '@/utils/jsonTool'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '机构编码',
        propName: 'orgName',
        propCode: 'orgCode',
        // width: '200px'
    },
    {
        label: '缴费类型',
        propName: 'feeTypeName',
        propCode: 'feeTypeCode',
        // width: '150px'
    },
    {
        label: '收款商户',
        propName: 'merName',
        propCode: 'merNo',
        // width: '280px'
    },
    // {
    //     label: '创建时间',
    //     propName: 'crtTime',
    //     width:'160px'
    // },
    // {
    //     label: '创建人',
    //     propName: 'crtName',
    //     width:'100px'
    // },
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
        onChange: getMchPayData,
    },
    {
        selectProps: {},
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
        span: 24,
    },
    {
        selectProps: {},
        label: '类型编号',
        propName: 'feeTypeCode',
        placeholder: '请选择类型名称',
        rules: [
            {
                required: true,
                message: '请选择类型名称'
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
        onChange: getMchPayData
    },
    {
        selectProps: {},
        label: '商户编号',
        propName: 'merNo',
        placeholder: '请填写商户编号',
    },
    {
        selectProps: {},
        label: '类型编号',
        propName: 'feeTypeCode',
        placeholder: '请填写类型编号',
    }
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as MchFeeDataFace[])
const form = ref({} as MchFeeFormFace)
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
    let data = await getMchFeeList<MchFeeDataFace>(seach.value, params)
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

function editFormChange(queryParams: MchFeeQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    console.log("params", params)
    // return false
    if (form.value.addType) {
        delete params.id;
        addMchFee(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editMchFee(params).then(res => {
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
async function edit(row: MchFeeDataFace) {
    let { id, orgCode, feeTypeCode, feeTypeName, merNo, merName } = row
    fieldData.value.forEach(item => {
        switch (item.propName) {
            case 'orgCode':
                item.disabled = true
                getMchPayData(orgCode, merNo, feeTypeCode)
                break;
            case 'merNo':
                item.disabled = true
                break;
        }
    })
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, merNo, feeTypeCode, feeTypeName, merName })
        }
    })
}

/**
 * 获取商户组和类型
 * 参数 orgCode：value
 * @param value 
 */
async function getMchPayData(value: string, merNo?: string, feeTypeCode?: string) {
    const mchPayOptions = await getMchSelect<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    const freeType = await getFeeTypeSelect<FeeTypeDataFace>({ orgCode: value, }, { page: 1, pageSize: 99, })
    let mchPayItem = actFormItems.merNo
    let freeTypeItem = actFormItems.feeTypeCode
    mchPayItem.options = mchPayOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })
    if (merNo) {
        mchPayItem.defaultValue = merNo
    }
    freeTypeItem.options = freeType.rows.map(item => {
        return {
            label: item.feeTypeName,
            value: item.feeTypeCode
        }
    })
    if (feeTypeCode) {
        freeTypeItem.defaultValue = feeTypeCode
    }
    let mchPaySearchItem = actSearchItems.merNo
    let freeTypeSearchItem = actSearchItems.feeTypeCode
    mchPaySearchItem.options = mchPayOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })
    freeTypeSearchItem.options = freeType.rows.map(item => {
        return {
            label: item.feeTypeName,
            value: item.feeTypeCode
        }
    })
}
// 删除操作
function del(row: MchFeeDataFace) {
    let id = row.id
    console.log("row", row.id);
    Modal.confirm({
        title: '确定删除【' + row.feeTypeName + '】？',
        onOk() {
            deleteMchFee(id).then(() => {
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
            <cu-button type="primary" icon="plus" @click="add">新增</cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" actionWidth="120px">


            <template #action="{ scope }">
                <button-grp>
                    <cu-button icon="edit" @click="edit(scope)" color="blue" shape="round" size="small"></cu-button>
                    <cu-button icon="delete" @click="del(scope)" shape="round" color="orange" size="small"></cu-button>
                </button-grp>
            </template>
        </cu-table>
        <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" width="500px" @ok="handleOk"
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