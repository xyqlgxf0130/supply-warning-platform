<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { posMachineList } from "@/api/basicInformation/posMachine"
import { posMachineDataFace } from '@/interface/basicInformationFace'
import { stationOilMachList, stationOilMachAdd, stationOilMachEdit, stationOilMachDel } from "@/api/basicInformation/stationOilMach"
import { stationOilMachDataFace, stationOilMachSelectFace, stationOilMachAddEditFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { message, Modal, } from "@/utils/ui"
import jsonTool from '@/utils/jsonTool'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '油机',
        propName: 'machName',
        propCode: 'machNo',
        width: '250px'
    },
    {
        label: '所属pos',
        propName: 'posNo',
        width: '150px'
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
        label: '机构名称',
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        orgSelect: {},
        onChange: getFposMachineData
    },
    {
        selectProps: {},
        label: '所属pos',
        propName: 'posNo',
        placeholder: '请填写所属pos',
    },
    {
        inputProps: {},
        label: '油机名称',
        propName: 'machName',
        placeholder: '请填写油机名称',
        rules: [
            {
                required: true,
                message: '请填写油机名称'
            }
        ],
    },
    {
        inputProps: {},
        label: '油机编号',
        propName: 'machNo',
        placeholder: '请填写油机编号',
    },
])

const searchFiled = refdata.itemsRef([
    {
        label: '机构名称',
        propName: 'orgCode',
        placeholder: '请选择机构名称',
        orgSelect: {},
        onChange: getSposMachineData
    },
    {
        selectProps: {},
        label: '所属pos',
        propName: 'posNo',
        placeholder: '请填写所属pos',
    },
    {
        inputProps: {},
        label: '油机名称',
        propName: 'machName',
        placeholder: '请填写油机名称',
    },
    {
        inputProps: {},
        label: '油机编号',
        propName: 'machNo',
        placeholder: '请填写油机编号',
    },
])



const tableData = ref([] as stationOilMachDataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const searchForm = ref<null | HTMLFormElement>(null);
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const fieldItems = jsonTool.arrayToJson(fieldData.value, 'propName')


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await stationOilMachList<stationOilMachDataFace>(seach.value, params)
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
function searchChange(searchParams: stationOilMachSelectFace) {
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

function add(row: stationOilMachAddEditFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = false
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
    }
    form.value.operType = true
    dlgVisible.value = true
}
async function edit(row: stationOilMachAddEditFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
    let { machNo, machName, posNo, id } = row
    form.value = {
        operType: false,
        id
    }
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ machNo, machName, posNo })
        }
    })
}
function del(row: stationOilMachAddEditFace) {
    Modal.confirm({
        title: '确定删除油机【' + row.machName + '】？',
        onOk() {
            stationOilMachDel(row.id).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
    });
}
function editFormChange(queryParams: stationOilMachAddEditFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.operType) {
        stationOilMachAdd(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
        })
    } else {
        stationOilMachEdit(params, params.id).then(res => {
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

//初始获取pos机值
async function getposMachineData() {
    const posMachineOptions = await posMachineList<posMachineDataFace>({ status: 1 }, { pageSize: 10000, page: 1 })

    searchFormItems.posNo.options = fieldItems.posNo.options = posMachineOptions.rows.map(item => {
        return {
            label: item.posName,
            value: item.posNo
        }
    })
}

//获取添加修改的pos机数据
async function getFposMachineData(orgCode: number) {
    const posMachineOptions = await posMachineList<posMachineDataFace>({ orgCode: orgCode, status: 1 }, { pageSize: 10000, page: 1 })

    fieldItems.posNo.options = posMachineOptions.rows.map(item => {
        return {
            label: item.posName,
            value: item.posNo
        }
    })
      nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ posNo:'' })
        }
    })
}
//获取查询的的pos机数据
async function getSposMachineData(orgCode: number) {
    const posMachineOptions = await posMachineList<posMachineDataFace>({ orgCode: orgCode, status: 1 }, { pageSize: 10000, page: 1 })

    searchFormItems.posNo.options = posMachineOptions.rows.map(item => {
        return {
            label: item.posName,
            value: item.posNo
        }
    })

     nextTick(() => {
        if (searchForm.value) {
            searchForm.value.setFormVal({ posNo:'' })
        }
    })

}


onMounted(() => {
    getposMachineData()
})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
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