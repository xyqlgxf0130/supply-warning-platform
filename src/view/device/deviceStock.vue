<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getDeviceTypeList } from "@/api/device/deviceType"//接口
import { getDeviceStockList, addDeviceStock, editDeviceStock, deleteDeviceStock } from "@/api/device/deviceStock"//接口
import { DeviceStockDataFace, DeviceStockFormFace, DeviceStockQueryParamsFace, DeviceTypeDataFace } from "@/interface/deviceFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { statusSwitch } from '@/api/cfg'
import jsonTool from '@/utils/jsonTool'
import { refdata } from '@/hooks/refdata'
import ButtonGrp from '@/components-ele/buttonGrp.vue'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgName',
    propCode: 'orgCode',
    wdith: '180px'
  },
  {
    label: '设备编号',
    propName: 'deviceNo',
  },
  {
    label: '设备类型',
    propName: 'deviceTypeId',
  },
  {
    label: '设备数量',
    propName: 'deviceNum',
  },
  {
    label: 'numFlag',
    propName: 'numFlag',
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
  {
    label: '操作',
    key: 'action',
    width: '100px',
    fixed: 'right'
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
    onChange: getDeviceTypeOptions
  },
  {
    selectProps:{},
    label: '设备类型',
    propName: 'deviceTypeId',
    placeholder: '请选择设备类型',
    rules: [
      {
        required: true,
        message: '请选择设备类型'
      }
    ]
  },
  {
    inputProps: {},
    label: '设备编号',
    propName: 'deviceNo',
    placeholder: '请输入类型编号',
    rules: [
      {
        required: true,
        message: '请输入类型编号'
      },
      // {
      //   max: 5, message: '最多为5位'
      // }
    ]
  },
  {
    numberProps:{},
    label: '设备数量',
    propName: 'deviceNum',
    placeholder: '请输入设备数量',
    rules: [
      {
        required: true,
        message: '请输入设备数量'
      },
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
    onChange: getDeviceTypeOptions
  },
  {
    selectProps:{},
    label: '设备类型',
    propName: 'deviceTypeId',
    placeholder: '请选择设备类型',
  },
  {
    inputProps: {},
    label: '设备编号',
    propName: 'deviceNo',
    placeholder: '请输入类型编号',
  },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as DeviceStockDataFace[])
const form = ref({} as DeviceStockFormFace)
let search = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);

/**
 * 获取数据相关
 * start
*/
/**
 * 获取小区名称 searchFiled 和 fieldData部分  同时还要获取设备类型
 * 参数：orgCode: value, status: 2
 * @param value 
 */
async function getDeviceTypeOptions(value: string, editValue?: string) {
  const deviceOptions = await getDeviceTypeList<DeviceTypeDataFace>({ orgCode: value, status: 2 }, { page: 1, pageSize: 999 })
  let deviceTypeItem = actFormItems.deviceTypeId
  let seachDeviceTypeItem = actSearchItems.deviceTypeId
  deviceTypeItem.options = deviceOptions.rows.map(item => {
    return {
      label: item.typeName,
      value: item.typeCode
    }
  })
  seachDeviceTypeItem.options = deviceOptions.rows.map(item => {
    return {
      label: item.typeName,
      value: item.typeCode
    }
  })
}

async function getTableData() {
  loading.value = true
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getDeviceStockList<DeviceStockDataFace>(search.value, params)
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

function editFormChange(queryParams: DeviceStockQueryParamsFace) {
  if (!queryParams) {
    return
  }
  let params = Object.assign(queryParams, form.value)
  console.log('params', params)
  if (form.value.addType) {
    // delete params.id;
    addDeviceStock(params).then(res => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        getTableData()
      }, 1000)

    })
  } else {
    editDeviceStock(params).then(res => {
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
  // form.value.status = '1'
  form.value.addType = true
  dlgVisible.value = true
}
//修改
async function edit(row: DeviceStockDataFace) {
  fieldData.value.forEach(item => {
    if (item.propName == "orgCode") {
      item.disabled = true
    }
  })
  // let { id, orgCode, typeCode, typeName, memo } = row
  form.value.addType = false
  dlgVisible.value = true
  nextTick(() => {
    if (editForm.value) {
      // editForm.value.setFormVal({ id, orgCode, typeCode, typeName, memo })
    }
  })
}
//删除操作
function del(row: DeviceStockDataFace) {
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      deleteDeviceStock(row.id).then(() => {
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
        <cu-button type="primary" icon="plus" @click="add">新 增</cu-button>
    </cu-action>

    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
      @pagechange="getTableData"  actionWidth="120px" >
      
      <template #action="{ scope }">
        <button-grp>
        <cu-button icon="edit" @click="edit(scope)" color="" shape="round" size="small"></cu-button>
        <cu-button icon="delete" @click="del(scope)" color="orange" shape="round" size="small"></cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form  :form-items='fieldData' ref="editForm"></cu-form>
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