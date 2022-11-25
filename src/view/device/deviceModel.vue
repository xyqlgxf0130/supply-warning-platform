<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getDeviceCompanyList, addDeviceCompany, editDeviceCompany, deleteDeviceCompany } from "@/api/device/deviceCompany"//接口
import { DeviceCompanyDataFace, DeviceCompanyFormFace, DeviceCompanyQueryParamsFace } from "@/interface/deviceFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { statusSwitch, companyTypes } from '@/api/cfg'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgName',
    propCode: 'orgCode',
    width: '180px'
  },
  {
    label: '供应商编号',
    propName: 'companyNo',
    width: '100px'
  },
  {
    label: '供应商名称',
    propName: 'companyName',
    width: '100px'
  },
  {
    label: '供应商类型',
    propName: 'companyType',
    options: companyTypes,
    width: '120px'
  },
  {
    label: '供应商地址',
    propName: 'companyAddress',
    width: '200px'
  },
  {
    label: '联系人',
    propName: 'linkMan',
    width: '120px'
  },
  {
    label: '联系电话',
    propName: 'linkPhone',
    copy: true,
    width: '120px'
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
    label: '备注',
    propName: 'memo',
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
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    selectProps: {},
    label: '供应商类型',
    propName: 'companyType',
    placeholder: '请选择供应商类型',
    options: companyTypes,
    rules: [
      {
        required: true,
        message: '请选择供应商类型'
      },
      // {
      //   max: 5, message: '最多为5位'
      // }
    ]
  },
  {
    inputProps: {},
    label: '供应商名称',
    propName: 'companyName',
    placeholder: '请输入供应商名称',
    rules: [
      {
        required: true,
        message: '请输入供应商名称'
      },
    ]
  },
  {
    inputProps: {},
    label: '供应商编号',
    propName: 'companyNo',
    placeholder: '供应商编号',
    rules: [
      {
        required: true,
        message: '供应商编号'
      },
      // {
      //   max: 5, message: '最多为5位'
      // }
    ]
  },
  {
    inputProps: {},
    label: '供应商地址',
    propName: 'companyAddress',
    placeholder: '请输入供应商地址',
    span: 24,
    rules: [
      {
        required: true,
        message: '请输入供应商地址'
      }
    ]
  },
  {
    inputProps: {},
    label: '联系人',
    propName: 'linkMan',
    placeholder: '请输入联系人',
    rules: [
      {
        required: true,
        message: '请输入联系人'
      }
    ]
  },
  {
    inputProps: {},
    label: '联系电话',
    propName: 'linkPhone',
    placeholder: '请输入联系电话',
    rules: [
      {
        required: true,
        message: '请输入联系电话'
      }
    ]
  },
  {
    inputProps: {},
    label: '备注',
    propName: 'memo',
    placeholder: '请输入备注',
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
  },
  {
    selectProps: {},
    label: '供应商类型',
    propName: 'companyType',
    placeholder: '请选择供应商类型',
    options: companyTypes,
  },
  {
    inputProps: {},
    label: '供应商名称',
    propName: 'companyName',
    placeholder: '请输入供应商名称',
  },
  {
    inputProps: {},
    label: '供应商编号',
    propName: 'companyNo',
    placeholder: '供应商编号',
  },
  {
    inputProps: {},
    label: '供应商地址',
    propName: 'companyAddress',
    placeholder: '请输入供应商地址',
  },
  {
    inputProps: {},
    label: '联系人',
    propName: 'linkMan',
    placeholder: '请输入联系人',
  },
  {
    inputProps: {},
    label: '联系电话',
    propName: 'linkPhone',
    placeholder: '请输入联系电话',
  },
])

const tableData = ref([] as DeviceCompanyDataFace[])
const form = ref({} as DeviceCompanyFormFace)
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
  let data = await getDeviceCompanyList<DeviceCompanyDataFace>(search.value, params)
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

/**
* 获取数据相关
* end
* 浮窗提交和取消操作
* start
*/

function editFormChange(queryParams: DeviceCompanyQueryParamsFace) {
  if (!queryParams) {
    return
  }
  let params = Object.assign(queryParams, form.value)
  console.log('params', params)
  if (form.value.addType) {
    // delete params.id;
    addDeviceCompany(params).then(res => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        getTableData()
      }, 1000)

    })
  } else {
    editDeviceCompany(params).then(res => {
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
  form.value.status = '1'
  form.value.addType = true
  dlgVisible.value = true
}
//修改
async function edit(row: DeviceCompanyDataFace) {
  fieldData.value.forEach(item => {
    if (item.propName == "orgCode") {
      item.disabled = true
    }
  })
  let { id, orgCode, companyName, companyNo, companyType, companyAddress, linkMan, linkPhone, memo } = row
  form.value.addType = false
  dlgVisible.value = true
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, orgCode, companyName, companyNo, companyType, companyAddress, linkMan, linkPhone, memo })
    }
  })
}
//删除操作
function del(row: DeviceCompanyDataFace) {
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      deleteDeviceCompany(row.id).then(() => {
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
function statusChg(checked: Boolean, row: any) {
  console.log("checked", checked);
  row.status = checked ? 2 : 3
  editDeviceCompany(row).then(() => {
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
      <cu-button type="primary" icon="plus" @click="add">新 增</cu-button>
    </cu-action>

    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
      @pagechange="getTableData" actionWidth="120px">

      <template #action="{ scope }">
        <button-grp>
          <cu-button icon="edit" @click="edit(scope)" type="" shape="round" size="small"></cu-button>
          <cu-button icon="delete" @click="del(scope)" color="orange" shape="round" size="small"></cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" width="700px" @ok="handleOk"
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