<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { shopGroupList } from "@/api/basicInformation/shopGroup"
import { shopGroupDataFace } from '@/interface/basicInformationFace'
import { shopDetailList} from "@/api/basicInformation/shopDetail"
import { shopDetailDataFace} from '@/interface/basicInformationFace'
import { shopGroupGatherList, shopGroupGatherAdd, shopGroupGatherEdit, shopGroupGatherDel } from "@/api/basicInformation/shopGroupGather"
import { shopGroupGatherDataFace, shopGroupGatherSelectFace, shopGroupGatherAddEditFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { message, Modal, } from "@/utils/ui"
import jsonTool from '@/utils/jsonTool'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '商户',
        propName: 'merName',
        propCode: 'merNo',
        width: '300px'
    },
    {
        label: '商户分组',
        propName: 'groupName',
        propCode: 'merGroupId',
        width: '270px'
    },
    {
        label: '创建人',
        propName: 'crtName',
        width: '100px'
    },
    {
        label: '创建时间',
        propName: 'crtTime',
        width: '180px'
    },
    {
        label: '更新人',
        propName: 'updName',
        width: '100px'
    },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '180px'
    },
])

const fieldData = refdata.itemsRef([
    {
        selectProps: {},
        label: '商户分组',
        propName: 'merGroupId',
        placeholder: '请选择商户分组',
    },
    {
        selectProps: {},
        label: '商户',
        propName: 'merNo',
        placeholder: '请选择商户',
    },
])

const searchFiled = refdata.itemsRef([
    {
        selectProps: {},
        label: '商户分组',
        propName: 'merGroupId',
        placeholder: '请选择商户分组',
    },
    {
        selectProps: {},
        label: '商户',
        propName: 'merNo',
        placeholder: '请选择商户',
    },
    {
        datePicker: { showTime: true },
        label: '创建时间',
        propName: 'crtTime',
        placeholder: '请选择创建时间',
    },
])



const tableData = ref([] as shopGroupGatherDataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const fieldItems = jsonTool.arrayToJson(fieldData.value, 'propName')


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await shopGroupGatherList<shopGroupGatherDataFace>(seach.value, params)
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
function searchChange(searchParams: shopGroupGatherSelectFace) {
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

function add(row: shopGroupGatherAddEditFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "loginName") {
            item.disabled = false
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.operType = true
    dlgVisible.value = true
}
async function edit(row: shopGroupGatherAddEditFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "loginName") {
            item.disabled = true
        }
    })
    let { merGroupId, groupName,id,merNo } = row
    form.value = {
        operType: false,
        id
    }
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ groupName, merGroupId,merNo })
        }
    })
}
function del(row: shopGroupGatherAddEditFace) {
    Modal.confirm({
        title: '确定删除分组集合【' + row.groupName +'-'+ row.merName + '】？',
        onOk() {
            shopGroupGatherDel(row.id as number).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
    });
}
function editFormChange(queryParams: shopGroupGatherAddEditFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.operType) {
        shopGroupGatherAdd(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
        })
    } else {
        shopGroupGatherEdit(params, params.id).then(res => {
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

//获取分组数据
async function getMchGroupData() {
    const MktActOptions = await shopGroupList<shopGroupDataFace>({}, { pageSize: 10000, page: 1 })

    fieldItems.merGroupId.options = searchFormItems.merGroupId.options = MktActOptions.rows.map(item => {
        return {
            label: item.groupName,
            value: item.merGroupId
        }
    })

    const merActOptions = await shopDetailList<shopDetailDataFace>({}, { pageSize: 10000, page: 1 })
    console.log("ssss",merActOptions);
    fieldItems.merNo.options = searchFormItems.merNo.options = merActOptions.rows.map(item => {
        return {
            label: item.merName,
            value: item.merNo
        }
    })

}


onMounted(() => {
    getMchGroupData()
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
        <cu-dialog width="500px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk"
            @cancel="handleCancel">
            <cu-form :form-items="fieldData" ref="editForm" :span="24"></cu-form>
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