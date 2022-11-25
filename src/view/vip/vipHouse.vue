<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
// 下面这条要删除
// import { delUser } from "@/api/base/user"
import { getVipCommunityList } from "@/api/vip/vipCommunity"
import { getVipBuildingList } from "@/api/vip/vipBuilding"
import { getVipUnitList } from "@/api/vip/vipUnit"
import { getVipHouseList, addVipHouse, editVipHouse } from "@/api/vip/vipHouse"
import { vipCommunityDataFace, vipBuildingDataFace, vipUnitDataFace, vipHouseDataFace, vipHouseFormFace, vipHouseQueryParamsFace } from "@/interface/vipFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal } from "@/utils/ui"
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
        label: '单元',
        propName: 'unitName',
        propCode: 'unitCode',
        width: '200px'
    },
    {
        label: '楼层',
        propName: 'houseFloor',
        width: '100px'
    },
    {
        label: '门牌号',
        propName: 'houseCode',
        width: '100px'
    },
    {
        label: '状态',
        propName: 'status',
        switchProps: {
            name: "vipHouse:status",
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
        onChange: getVipCommunityOptions
    },
    {
        label: '小区名称',
        selectProps: {},
        propName: 'communityCode',
        placeholder: '请选择小区名称',
        span: 24,
        onChange: getVipBuildingOptions,
    },
    {
        label: '楼栋名称',
        selectProps: {},
        propName: 'buildingCode',
        placeholder: '请选择楼栋名称',
        span: 24,
        onChange: getVipUnitOptions,
    },
    {
        selectProps: {},
        label: '单元名称',
        propName: 'unitCode',
        placeholder: '请选择单元名称',
        span: 24,
    },
    {
        inputProps: {},
        label: '楼层',
        propName: 'houseFloor',
        placeholder: '请输入楼层',
        rules: [
            {
                required: true,
                message: '请输入楼层'
            }
        ],
        span: 24,
    },
    {
        inputProps: {},
        label: '门牌号',
        propName: 'houseCode',
        placeholder: '请输入门牌号',
        rules: [
            {
                required: true,
                message: '请输入门牌号'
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
        onChange: getVipCommunityOptions
    },
    {
        selectProps: {},
        label: '小区',
        propName: 'communityCode',
        placeholder: '小区名称',
        width: '160px',
        onChange: getVipBuildingOptions,
    },
    {
        selectProps: {},
        label: '楼栋',
        propName: 'buildingCode',
        placeholder: '楼栋名称',
        idth: '160px',
        onChange: getVipUnitOptions,
    },
    {
        selectProps: {},
        label: '单元',
        propName: 'unitCode',
        idth: '120px',
        placeholder: '单元名称',
    },
    {
        inputProps: {},
        label: '门牌号',
        propName: 'houseCode',
        placeholder: '请填写门牌号',
    },
    {
        label: '楼层',
        inputProps: {},
        propName: 'houseFloor',
        placeholder: '请填写楼层',
    },
    {
        selectProps: {}, // 控件类型
        label: '状态', // 控件显示的文本
        propName: 'status',
        options: statusSwitch,
        placeholder: '请选择状态',
    },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as vipHouseDataFace[])
const form = ref({} as vipHouseFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const searchRef = ref<null | HTMLFormElement>(null);

/**
 * 获取小区名称 searchFiled 和 fieldData部分
 * 参数：orgCode: value, status: 2
 * @param value 
 */
async function getVipCommunityOptions(value?: string, editValue?: string) {
    const communityOptions = await getVipCommunityList<vipCommunityDataFace>({ orgCode: value, status: 2 }, { page: 1, pageSize: 99, })
    let communityItem = actFormItems.communityCode
    let seachCommunityItem = actSearchItems.communityCode
    if (communityItem) {
        communityItem.options = communityOptions.rows.map(item => {
            return {
                label: item.communityName,
                value: item.communityCode
            }
        })
        if (editValue) {
            communityItem.defaultValue = editValue
        }
    }
    if (seachCommunityItem) {
        seachCommunityItem.options = communityOptions.rows.map(item => {
            return {
                label: item.communityName,
                value: item.communityCode
            }
        })
    }
}

/**
 * 获取楼栋名称 searchFiled 和 fieldData部分
 * 参数：communityCode: value, orgCode, status: 2
 * @param value 
 */
async function getVipBuildingOptions(value?: string, editValue?: string) {
    if (editForm.value) {
        var orgCode = editForm.value.getFormVal().orgCode
    }
    if (searchRef.value) {
        console.log(searchRef.value.getFormVal())
        var orgCode = searchRef.value.getFormVal().orgCode;
    }
    const buildingOptions = await getVipBuildingList<vipBuildingDataFace>({ communityCode: value, orgCode: orgCode, status: 2 }, { page: 1, pageSize: 99, })
    let buildingItem = actFormItems.buildingCode
    let seachBuildingItem = actSearchItems.buildingCode
    if (buildingItem) {
        buildingItem.options = buildingOptions.rows.map(item => {
            return {
                label: item.buildingName,
                value: item.buildingCode
            }
        })
        if (editValue) {
            buildingItem.defaultValue = editValue
        }
    }
    if (seachBuildingItem) {
        seachBuildingItem.options = buildingOptions.rows.map(item => {
            return {
                label: item.buildingName,
                value: item.buildingCode
            }
        })
    }
}

/**
 * 获取单元名称 searchFiled 和 fieldData部分
 * 参数：buildingCode: value,orgCode,communityCode,status: 2
 * @param value 
 */
async function getVipUnitOptions(value?: string) {
    if (editForm.value) {
        var orgCode = editForm.value.getFormVal().orgCode
        var communityCode = editForm.value.getFormVal().communityCode
    }
    if (searchRef.value) {
        var orgCode = searchRef.value.getFormVal().orgCode
        var communityCode = searchRef.value.getFormVal().communityCode
    }
    const unitOptions = await getVipUnitList<vipUnitDataFace>({ buildingCode: value, orgCode: orgCode, communityCode: communityCode, status: 2 }, { page: 1, pageSize: 99, })
    let unitItem = actFormItems.unitCode
    let seachUnitItem = actSearchItems.unitCode
    if (unitItem) {
        unitItem.options = unitOptions.rows.map(item => {
            return {
                label: item.unitName,
                value: item.unitCode
            }
        })
    }
    if (seachUnitItem) {
        seachUnitItem.options = unitOptions.rows.map(item => {
            return {
                label: item.unitName,
                value: item.unitCode
            }
        })
    }
}

async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getVipHouseList<vipHouseDataFace>(seach.value, params)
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

function editFormChange(queryParams: vipHouseQueryParamsFace) {
    if (!queryParams) {
        return
    }
    let params = Object.assign(queryParams, form.value)
    if (form.value.addType) {
        delete params.id;
        addVipHouse(params).then(res => {
            dlgVisible.value = false
            message.success('新增成功');
            setTimeout(() => {
                getTableData()
            }, 1000)

        })
    } else {
        editVipHouse(params).then(res => {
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
            case 'buildingCode':
                item.disabled = false
                item.options = []
                break;
            case 'unitCode':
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
async function edit(row: vipHouseDataFace) {
    let { id, orgCode, houseFloor, communityCode, buildingCode, houseCode, unitCode, status } = row
    fieldData.value.forEach(item => {
        switch (item.propName) {
            case 'orgCode':
                item.disabled = true
                break;
            case 'communityCode':
                item.disabled = true
                getVipCommunityOptions(orgCode, communityCode)
                break;
            case 'buildingCode':
                item.disabled = true
                getVipBuildingOptions(communityCode, buildingCode)

                break;
            case 'unitCode':
                item.disabled = true
                getVipUnitOptions()
                break;
        }
    })
    form.value.addType = false
    dlgVisible.value = true
    nextTick(() => {
        if (editForm.value) {
            editForm.value.setFormVal({ id, orgCode, communityCode, buildingCode, houseFloor, houseCode, unitCode, status })
        }
    })
}

function statusChg(checked: Boolean, row: any) {
    row.status = checked ? 2 : 3
    editVipHouse(row).then(() => {
        getTableData()
        message.success('状态切换成功');
    })
}

//删除操作
// function del(row: vipHouseDataFace) {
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
        <cu-action :form-items="searchFiled" @search="searchChange" ref="searchRef">
            <cu-button type="primary" icon="plus" @click="add">
                新增房屋
            </cu-button>
        </cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData" :scroll="{ x: 1600 }">

            <template #action="{ scope }">
                <cu-button @click="edit(scope)" icon="edit" shape="round" size="small">
                </cu-button>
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