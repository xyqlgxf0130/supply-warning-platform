<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getDeviceLogList, addDeviceLog, editDeviceLog, deleteDeviceLog } from "@/api/device/deviceLog"//接口
import { DeviceLogDataFace, DeviceLogFormFace, DeviceLogQueryParamsFace } from "@/interface/deviceFace"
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
    propCode: 'orgCode'
  },
  {
    label: '设备类型',
    propName: 'deviceTypeId',
  },
  {
    label: '设备编号',
    propName: 'deviceNo',
  },
  // {
  //   label: '状态',
  //   propName: 'status',
  //   options: statusSwitch,
  //   width: '100px'
  // },
  {
    label: '备注',
    propName: 'memo',
    width: '300px'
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
      {
        max: 5, message: '最多为5位'
      }
    ]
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
    ]
  },
  {
    inputProps: {},
    label: '备注',
    propName: 'memo',
    placeholder: '请输入备注',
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

const tableData = ref([] as DeviceLogDataFace[])
const form = ref({} as DeviceLogFormFace)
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
  let data = await getDeviceLogList<DeviceLogDataFace>(search.value, params)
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

function editFormChange(queryParams: DeviceLogQueryParamsFace) {
  if (!queryParams) {
    return
  }
  let params = Object.assign(queryParams, form.value)
  console.log('params', params)
  if (form.value.addType) {
    // delete params.id;
    addDeviceLog(params).then(res => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        getTableData()
      }, 1000)

    })
  } else {
    editDeviceLog(params).then(res => {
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

onMounted(() => {
})
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <!-- <cu-button type="primary" icon="plus" @click="add">新 增</cu-button> -->
    </cu-action>

    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
      @pagechange="getTableData">
    </cu-table>
    <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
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