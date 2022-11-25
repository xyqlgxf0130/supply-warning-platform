<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getVipBuildingList, addVipBuilding, editVipBuilding } from "@/api/vip/vipBuilding"//接口
import { getVipCommunityList } from "@/api/vip/vipCommunity"//接口
import { vipBuildingDataFace, vipBuildingFormFace, vipBuildingQueryParamsFace, vipCommunityDataFace } from "@/interface/vipFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal } from "@/utils/ui"
import { statusSwitch, statusOpts } from '@/api/cfg'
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
        label: '小区',
        propName: 'communityName',
        propCode: 'communityCode',
        width: '300px'
    },
    {
        label: '楼栋',
        propName: 'buildingName',
        propCode: 'buildingCode',
        width: '200px'
    },
    {
        label: '状态',
        propName: 'status',
        switchProps: {
            name: "vipBuilding:status",
            onChange: statusChg,
        },
        options: statusSwitch,
        width: '100px'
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
        onChange: getVipCommunityOptions
    },
    {
        selectProps: {},
        label: '小区名称',
        propName: 'communityCode',
        placeholder: '小区名称',
        rules: [
            {
                required: true,
                message: '请选择小区名称'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '楼栋编号',
        propName: 'buildingCode',
        placeholder: '楼栋编号',
        rules: [
            {
                required: true,
                message: '请输入楼栋编号',
                // vlie:(value,callBack:VoidFunction)=>{
                //     if(!mobile.test(value)){
                //         callBack()
                //     }else{
                //         callBack()
                //     }
                // }
            },
            {
                max: 3, message: '楼栋号最多为3位'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '楼栋名称',
        propName: 'buildingName',
        placeholder: '请输入楼栋名称',
        rules: [
            {
                required: true,
                message: '请输入楼栋名称'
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
        onChange: getVipCommunityOptions
    },
    {
        selectProps: {},
        label: '小区名称',
        propName: 'communityCode',
        placeholder: '小区名称',
        width: '120px',
    },
    {
        inputProps: {},
        label: '楼栋编号',
        propName: 'buildingCode',
        placeholder: '楼栋编号',
    },
    {
        label: '楼栋名称',
        inputProps: {},
        propName: 'buildingName',
        placeholder: '楼栋名称',
    },
    {
        selectProps: {}, // 控件类型
        label: '状态', // 控件显示的文本
        propName: 'status',
        options: statusOpts,
        placeholder: '状态',
    },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as vipBuildingDataFace[])
const form = ref({} as vipBuildingFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取小区名称 searchFiled 和 fieldData部分
 * 参数：orgCode: value, status: 2
 * @param value 
 */
async function getVipCommunityOptions(value?: string, editValue?: string) {
    const communityOptions = await getVipCommunityList<vipCommunityDataFace>({ orgCode: value, status: 2 }, { page: 1, pageSize: 99 })
    let communityItem = actFormItems.communityCode
    let seachCommunityItem = actSearchItems.communityCode
    communityItem.options = communityOptions.rows.map(item => {
        return {
            label: item.communityName,
            value: item.communityCode
        }
    })
    if (editValue) {
        communityItem.defaultValue = editValue
    }
    seachCommunityItem.options = communityOptions.rows.map(item => {
        return {
            label: item.communityName,
            value: item.communityCode
        }
    })
}

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getVipBuildingList<vipBuildingDataFace>(seach.value, params)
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

function editFormChange(queryParams: vipBuildingQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addVipBuilding(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editVipBuilding(params).then(res => {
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
            case 'communityCode':
                item.disabled = false
                item.options = []
                break;
        }
    })
    if (editForm.value) {
        editForm.value.resetForm()
        // editForm.value.setFormVal({ status: 1 })
    }
    form.value.status = 1
    form.value.addType = true
    dlgVisible.value = true
}
//修改
async function edit(row: vipBuildingDataFace) {
    let { id, orgCode, communityCode, buildingName, buildingCode, status } = row
    fieldData.value.forEach(item => {
        switch (item.propName) {
            case 'orgCode':
                item.disabled = true
                break;
            case 'communityCode':
                item.disabled = true
                getVipCommunityOptions(orgCode, communityCode)
                break;
        }
    })
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, communityCode, buildingName, buildingCode, status })
        }
    })
}

function statusChg(checked: Boolean, row: any) {
    row.status = checked ? 2 : 3
    editVipBuilding(row).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}

//删除操作
// function del(row: vipBuildingDataFace) {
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
            <cu-button type="primary" icon="plus" @click="add">
                新增楼栋
            </cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData">

            <template #action="{ scope }">
                <cu-button @click="edit(scope)" icon="edit" shape="round" size="small"></cu-button>
                <!-- <cu-button class="action-btn" @click="del(scope)" type="" shape="round" danger size="small">
                    <template #icon>
                        <DeleteOutlined />
                    </template>
                </cu-button> -->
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