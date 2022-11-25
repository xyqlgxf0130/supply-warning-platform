<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getDeviceTypeList, addDeviceType, editDeviceType, deleteDeviceType } from "@/api/device/deviceType"//接口
import { DeviceTypeDataFace, DeviceTypeFormFace, DeviceTypeQueryParamsFace } from "@/interface/deviceFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { statusSwitch } from '@/api/cfg'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgName',
    propCode: 'orgCode',
    width: '160px',
  },
  {
    label: '类型编号',
    propName: 'typeCode',
  },
  {
    label: '类型名称',
    propName: 'typeName',
  },
  {
    label: '状态',
    propName: 'status',
    slot: 'status',
    width: '100px'
  },
  {
    label: '备注',
    propName: 'memo',
  },
  {
    label: '更新时间',
    propName: 'updTime',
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
  },
  {
    inputProps: {},
    label: '类型编号',
    propName: 'typeCode',
    placeholder: '请输入类型编号',
    rules: [
      {
        required: true,
        message: '请输入类型编号'
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: '类型名称',
    propName: 'typeName',
    placeholder: '请输入类型名称',
    rules: [
      {
        required: true,
        message: '请输入类型名称'
      }
    ],
    span: 24,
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
    inputProps: {},
    label: '类型编号',
    propName: 'typeCode',
    placeholder: '请输入类型编号',
    // rules: [
    //   {
    //     max: 2, message: '最多为2位'
    //   }
    // ]
  },
  {
    inputProps: {},
    label: '类型名称',
    propName: 'typeName',
    placeholder: '请输入类型名称',
  },
])

const tableData = ref([] as DeviceTypeDataFace[])
const form = ref({} as DeviceTypeFormFace)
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
  let data = await getDeviceTypeList<DeviceTypeDataFace>(seach.value, params)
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

function editFormChange(queryParams: DeviceTypeQueryParamsFace) {
  if (!queryParams) {
    return
  }
  let params = Object.assign(queryParams, form.value)
  console.log('params', params)
  if (form.value.addType) {
    // delete params.id;
    addDeviceType(params).then(res => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        getTableData()
      }, 1000)

    })
  } else {
    editDeviceType(params).then(res => {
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
async function edit(row: DeviceTypeDataFace) {
  fieldData.value.forEach(item => {
    if (item.propName == "orgCode") {
      item.disabled = true
    }
  })
  let { id, orgCode, typeCode, typeName, memo } = row
  form.value.addType = false
  dlgVisible.value = true
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, orgCode, typeCode, typeName, memo })
    }
  })
}
//删除操作
function del(row: DeviceTypeDataFace) {
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      deleteDeviceType(row.id).then(() => {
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
  editDeviceType(row).then(() => {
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
      actionWidth="120px" @pagechange="getTableData">

      <template #orgCode="{ scope }">
        <span>{{ `${scope.orgCode} / ${scope.orgName}` }}</span>
      </template>
      <template #status="{ scope }">
        <cu-switch :options="statusSwitch" :value="scope.status" :scope="scope" @change="statusChg"
          name="deviceType:switch" :title="scope.status == 2 ? '请确认是否停用！' : '请确认是否启用！'" />
      </template>
      <template #action="{ scope }">
        <button-grp>
          <cu-button icon="edit" @click="edit(scope)" color="" shape="round" size="small"></cu-button>
          <cu-button icon="delete" @click="del(scope)" color="orange" shape="round" size="small"></cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" width="500px" @ok="handleOk"
      @cancel="handleCancel">
      <cu-form :form-items='fieldData' ref="editForm"></cu-form>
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