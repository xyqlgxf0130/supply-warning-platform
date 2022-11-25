<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { wxAppAdRotationList, wxAppAdRotationAdd, wxAppAdRotationEdit, wxAppAdRotationDel,uploadImage } from "@/api/basicInformation/wxAppAdRotation"
import { wxAppAdRotationDataFace, wxAppAdRotationSelectFace, wxAppAdRotationAddEditFace } from '@/interface/basicInformationFace'
import { PaginationFace } from '@/components/types/uiFace'
import { refdata } from '@/hooks/refdata'
import { message, Modal, } from "@/utils/ui"
import { openType } from '@/api/cfg'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()
const tableCols = refdata.columnsRef([
    {
        label: '轮播抬头',
        propName: 'imageTitle',
        width: '100px'
    },
    {
        label: '状态',
        propName: 'status',
        options: openType,
        width: '100px',
        switchProps: {
            name: "shop:status",
            onChange: statusChg,
            title:(scope:any)=>( scope.status == '1' ? '停用' : '启用')
        },
    },
    {
        label: '轮播图地址',
        propName: 'imagePath',
        width: '300px',
        overflow: true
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
        inputProps: {},
        label: '轮播抬头',
        propName: 'imageTitle',
        placeholder: '请填写轮播抬头',
        rules: [
            {
                required: true,
                message: '请填写轮播抬头'
            }
        ],
        span:12
    },
    {
        selectProps: {},
        label: '状态',
        propName: 'status',
        options:openType,
        placeholder: '请选择状态',
        rules: [
            {
                required: true,
                message: '请选择状态'
            }
        ],
        span:12
    },
    {
        uploadProps: {
            uploadMethod: uploadImage,            
	        params : {index:'1' },
        },
        label: '图片',
        propName: 'imagePath',
        placeholder: '请选择图片',
        rules: [
	        {
	            required: true,
	            message: '请上传图片'
	        }
	    ],
        visible:dlgVisible,
        // onChange:()=>{
        //     console.log("onchange")
        // }
    },
    // {
    //     label: '图片',
    //     propName: 'imagePath',
    // },
])

const searchFiled = refdata.itemsRef([
    {
        inputProps: {},
        label: '轮播抬头',
        propName: 'imageTitle',
        placeholder: '请填写轮播抬头',
    },
    {
        selectProps: {},
        label: '状态',
        propName: 'status',
        options:openType,
        placeholder: '请选择状态',
    },
    {
        datePicker: { showTime: true },
        label: '创建时间',
        propName: 'crtTime',
        placeholder: '请选择创建时间',
    },
])



const tableData = ref([] as wxAppAdRotationDataFace[])
const form = refdata.formOper()
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);


async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await wxAppAdRotationList<wxAppAdRotationDataFace>(seach.value, params)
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
function searchChange(searchParams: wxAppAdRotationSelectFace) {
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

function add(row: wxAppAdRotationAddEditFace) {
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
async function edit(row: wxAppAdRotationAddEditFace) {
    fieldData.value.forEach(item => {
        if (item.propName == "orgCode" || item.propName == "loginName") {
            item.disabled = true
        }
    })
    let { id,status,imageTitle,imagePath } = row
    form.value = {
        operType: false,
        id,
    }
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({status,imageTitle,imagePath})
        }
    })
}
function del(row: wxAppAdRotationAddEditFace) {
    Modal.confirm({
        title: '确定删除轮播图【' + row.imageTitle + '】？',
        onOk() {
            wxAppAdRotationDel(row.id).then(() => {
                message.success('删除成功');
                setTimeout(() => {
                    getTableData()
                }, 1000)
            })
        },
    });
}
function editFormChange(queryParams: wxAppAdRotationAddEditFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.operType) {
        delete params.id;
        wxAppAdRotationAdd(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)
        })
    } else {
        wxAppAdRotationEdit(params, params.id).then(res => {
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
function statusChg(checked: Boolean, row: any) {
    row.status = checked ? "1" : "2"
    wxAppAdRotationEdit(row,row.id).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}

onMounted(() => {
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
        <cu-dialog width="700px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk"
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