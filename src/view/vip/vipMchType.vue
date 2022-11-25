<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getVipList } from "@/api/vip/vipMchType"
import { DataFace } from "@/interface/vipFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { vipStatus } from "@/api/cfg"
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
    {
        label: '机构',
        propName: 'orgName',
        propCode: 'orgCode',
        width: '220px'
    },
    {
        label: '会员编号',
        propName: 'vipNo',
        width: '190px',
        copy: true,
    },
    {
        label: '会员姓名',
        propName: 'nickName',
        width: '120px'
    },
    {
        label: '手机号',
        propName: 'mobilePhone',
        width: '120px'
    },
    {
        label: '状态',
        propName: 'status',
        options: vipStatus,
        width: '80px'
    },
    // {
    //     label:'缴费类型',
    //     propName: 'mchTypeCode',
    //     width:'50px'
    // },
    // {
    //     label:'缴费名称',
    //     propName: 'typeName',
    //     width:'60px'
    // },

    {
        label: '应缴人名称',
        propName: 'replaceName',
        propCode: 'replacePhone',
        width: '220px'
    },
    // {
    //     label:'卡号',
    //     propName: 'cardNo',
    //     width:'100px'
    // },
    // {
    //     label:'省编号',
    //     propName: 'provinceCode',
    //     width:'80px'
    // },
    // {
    //     label:'省名称',
    //     propName: 'provinceName',
    //     width:'80px'
    // },
    // {
    //     label:'市编号',
    //     propName: 'cityCode',
    //     width:'80px'
    // },
    // {
    //     label:'市名称',
    //     propName: 'cityName',
    //     width:'80px'
    // },
    // {
    //     label:'区编号',
    //     propName: 'areaCode',
    //     width:'80px'
    // },
    // {
    //     label:'区名称',
    //     propName: 'areaName',
    //     width:'80px'
    // },
    // {
    //     label:'小区编号',
    //     propName: 'communityCode',
    //     width:'100px'
    // },
    {
        label: '小区名称',
        propName: 'communityName',
        width: '160px'
    },
    // {
    //     label:'栋编号',
    //     propName: 'buildingCode',
    //     width:'100px'
    // },
    {
        label: '栋名称',
        propName: 'buildingName',
        width: '120px'
    },
    {
        label: '门牌号',
        propName: 'doorplate',
        width: '100px'
    },
    {
        label: '详细地址',
        propName: 'addr',
        width: '220px',
        ellipsis: true
    },
    {
        label: '备注',
        propName: 'remark',
        width: '100px',
        ellipsis: true
    },
    {
        label: '更新时间',
        propName: 'updTime',
        width: '180px'
    }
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
        inputProps: {}, // 控件类型
        label: '会员编号', // 控件显示的文本
        propName: 'vipNo',
        placeholder: '请填写会员编号',
    },
    {
        inputProps: {}, // 控件类型
        label: '会员姓名', // 控件显示的文本
        propName: 'nickName',
        placeholder: '请填写会员姓名',
    },
    {
        label: '手机号',
        inputProps: {},
        propName: 'mobilePhone',
        placeholder: '请填写手机号',
    },
    {
        selectProps: {}, // 控件类型status
        label: '状态', // 控件显示的文本
        propName: 'status',
        options: vipStatus,
        placeholder: '会员状态',
    },
    // {
    //     label: '缴费名称',
    //     inputProps: {},
    //     propName: 'typeName',
    //     placeholder: '请选择缴费名称',
    // },
    // {
    //     label: '卡号',
    //     inputProps: {},
    //     propName: 'cardNo',
    //     placeholder: '请填写卡号',
    // },
    {
        inputProps: {}, // 控件类型
        label: '应缴人名称', // 控件显示的文本
        propName: 'replaceName',
        placeholder: '请填写应缴人名称',
    },
    {
        inputProps: {},
        label: '应缴人电话',
        propName: 'replacePhone',
        placeholder: '请填写应缴人电话',
    },
])

const tableData = ref([] as DataFace[])
let search = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
async function getTableData() {
    loading.value = true
    let { pageSize, current } = pageOptions
    let params = { pageSize, page: current }
    let data = await getVipList<DataFace>(search.value, params)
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
        search.value = searchParams
    } else {
        // 执行了重置，一般默认重新请求整个不带参数的列表
        search.value = {}
    }
    pageOptions.current = 1
    getTableData()
}

// function handleOk(e: HTMLElement) {
//     //启动from表单里的提交editFormChange回调处理方法
//     if (editForm.value) {
//         editForm.value.submitForm(editFormChange)
//     }
// }
function handleCancel() {
    if (editForm.value) {
        editForm.value.resetForm()
    }
    dlgVisible.value = false
}
const sFormRef = ref()
onMounted(() => {

})
</script>


<template>
    <div>
        <cu-action :form-items="searchFiled" @search="searchChange"></cu-action>

        <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
            @pagechange="getTableData">
        </cu-table>
    </div>
</template>