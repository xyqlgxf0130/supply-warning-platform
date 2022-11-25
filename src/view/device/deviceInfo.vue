<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getDeviceCompanyList } from "@/api/device/deviceCompany"
import { getVipCommunityList } from "@/api/vip/vipCommunity"
import { getVipBuildingList } from "@/api/vip/vipBuilding"
import { getVipUnitList } from "@/api/vip/vipUnit"
import { getVipHouseList } from "@/api/vip/vipHouse"
import { getDeviceTypeList } from "@/api/device/deviceType"//接口
import { getDeviceInfoList, addDeviceInfo, editDeviceInfo, deleteDeviceInfo } from "@/api/device/deviceInfo"//接口
import { DeviceInfoDataFace, DeviceInfoFormFace, DeviceInfoQueryParamsFace, DeviceTypeDataFace, DeviceCompanyDataFace } from "@/interface/deviceFace"
import { vipCommunityDataFace, vipBuildingDataFace, vipUnitDataFace, vipHouseDataFace } from "@/interface/vipFace"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { deviceStatus, deviceTypes } from '@/api/cfg'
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
    width: '180px',
  },
  {
    label: '设备名称',
    propName: 'modelName',
  },
  {
    label: '设备编号',
    propName: 'deviceNo',
  },
  {
    label: '设备序列号',
    propName: 'deviceSn',
  },
  {
    label: '设备图片',
    propName: 'deviceImg',
  },
  {
    label: '设备类型',
    propName: 'typeName',
    width: '90px'
  },
  {
    label: '单价',
    propName: 'price',
    width: '100px'
  },
  {
    label: '状态',
    propName: 'status',
    switchProps: {
      name: "shop:status",
      onChange: statusChg,
    },
    options: deviceStatus,
    width: '100px'
  },
  {
    label: '设备供应商',
    propName: 'companyName',
    propCode: 'companyNo',
  },

  {
    label: '地址',
    propName: 'communityName',
    propShow: ['buildingName', 'unitName', 'houseCode'],
    width: '250px',
  },

  {
    label: '出厂日期',
    propName: 'deliveryDate',
    width: '180px'
  },
  {
    label: '安装日期',
    propName: 'installDate',
    width: '180px'
  },
  {
    label: '报废时间',
    propName: 'scrapDate',
    width: '180px'
  },
  {
    label: '备注',
    propName: 'memo',
    width: '180px'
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
    onChange: getVipCommunityOptions
  },
  {
    label: '小区名称',
    selectProps: {},
    propName: 'communityCode',
    placeholder: '请选择小区名称',
    onChange: getVipBuildingOptions,

  },
  {
    label: '楼栋名称',
    selectProps: {},
    propName: 'buildingCode',
    placeholder: '请选择楼栋名称',
    onChange: getVipUnitOptions,
  },
  {
    selectProps: {},
    label: '单元名称',
    propName: 'unitCode',
    placeholder: '请选择单元名称',
    onChange: getVipHouseOptions,
  },
  {
    selectProps: {},
    label: '房间号',
    propName: 'houseCode',
    placeholder: '请选择单元名称',
  },
  {
    inputProps: {},
    label: '设备名称',
    propName: 'deviceName',
    placeholder: '请输入设备名称',
    rules: [
      {
        required: true,
        message: '请输入设备名称'
      }
    ]
  },
  {
    inputProps: {},
    label: '设备编号',
    propName: 'deviceNo',
    placeholder: '请输入设备编号',
    rules: [
      {
        required: true,
        message: '请输入设备编号'
      }
    ]
  },
  {
    numberProps: {},
    label: '设备单价',
    propName: 'price',
    precision: 2,
    placeholder: '请输入设备单价',
    rules: [
      {
        required: true,
        message: '请输入设备单价'
      },
    ]
  },
  {
    selectProps: {},
    label: '设备类型',
    propName: 'deviceTypeId',
    placeholder: '请选择设备类型',
    rules: [
      {
        required: true,
        message: '请选择设备设备类型'
      }
    ]
  },
  {
    selectProps: {},
    label: '供应商',
    propName: 'companyNo',
    placeholder: '请选择设备供应商',
    rules: [
      {
        required: true,
        message: '请选择设备供应商'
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
    onChange: getVipCommunityOptions
  },
  {
    label: '小区名称',
    selectProps: {},
    propName: 'communityCode',
    placeholder: '请选择小区名称',
    onChange: getVipBuildingOptions,
  },
  {
    label: '楼栋名称',
    selectProps: {},
    propName: 'buildingCode',
    placeholder: '请选择楼栋名称',
    onChange: getVipUnitOptions,
  },
  {
    selectProps: {},
    label: '单元名称',
    propName: 'unitCode',
    placeholder: '请选择单元名称',
    onChange: getVipHouseOptions,
  },
  {
    selectProps: {},
    label: '房间号',
    propName: 'houseCode',
    placeholder: '请选择单元名称',
  },
  {
    inputProps: {},
    label: '设备名称',
    propName: 'deviceName',
    placeholder: '请输入设备名称',
  },
  {
    inputProps: {},
    label: '设备编号',
    propName: 'deviceNo',
    placeholder: '请输入设备编号',
  },
  {
    numberProps: {},
    label: '设备单价',
    propName: 'typeCode',
    placeholder: '请输入设备单价',
  },
  {
    selectProps: {},
    label: '设备类型',
    propName: 'deviceTypeId',
    placeholder: '请选择设备类型',
  },
  {
    inputProps: {},
    label: '供应商编号',
    propName: 'companyNo',
    placeholder: '请输入设备供应商编号',
  },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const actFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const tableData = ref([] as DeviceInfoDataFace[])
const form = ref({} as DeviceInfoFormFace)
let seach = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const searchRef = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
*/
/**
 * 获取小区名称 searchFiled 和 fieldData部分  同时还要获取设备类型
 * 参数：orgCode: value, status: 2
 * @param value 
 */
async function getVipCommunityOptions(value: string, editValue?: string) {
  getDeviceCompany(value)
  const communityOptions = await getVipCommunityList<vipCommunityDataFace>({ orgCode: value, status: 2 }, { page: 1, pageSize: 999, })
  const deviceOptions = await getDeviceTypeList<DeviceTypeDataFace>({ orgCode: value, status: 2 }, { page: 1, pageSize: 999, })
  let communityItem = actFormItems.communityCode
  let seachCommunityItem = actSearchItems.communityCode
  let deviceTypeItem = actFormItems.deviceTypeId
  let seachDeviceTypeItem = actSearchItems.deviceTypeId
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
    var orgCode = searchRef.value.getFormVal().orgCode;
  }
  const buildingOptions = await getVipBuildingList<vipBuildingDataFace>({ communityCode: value, orgCode: orgCode, status: 2 }, { page: 1, pageSize: 1000, })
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

async function getVipHouseOptions(value?: string, editValue?: string) {
  // console.log("house", value)
  if (editForm.value) {
    var orgCode = editForm.value.getFormVal().orgCode
    var communityCode = editForm.value.getFormVal().communityCode
    var buildingCode = editForm.value.getFormVal().buildingCode
  }
  if (searchRef.value) {
    var orgCode = searchRef.value.getFormVal().orgCode
    var communityCode = searchRef.value.getFormVal().communityCode
    var buildingCode = searchRef.value.getFormVal().buildingCode
  }
  const houseOptions = await getVipHouseList<vipHouseDataFace>({ unitCode: value, orgCode: orgCode, communityCode: communityCode, buildingCode: buildingCode, status: 2 }, { page: 1, pageSize: 99, })
  // console.log("houseOptions", houseOptions)
  let houseItem = actFormItems.houseCode
  let seachHouseItem = actSearchItems.houseCode
  if (houseItem) {
    houseItem.options = houseOptions.rows.map(item => {
      return {
        label: item.houseCode,
        value: item.houseCode
      }
    })
  }
  if (seachHouseItem) {
    seachHouseItem.options = houseOptions.rows.map(item => {
      return {
        label: item.houseCode,
        value: item.houseCode
      }
    })
  }


}

// 获取供应商
async function getDeviceCompany(value: string) {
  const CompanyOptions = await getDeviceCompanyList<DeviceCompanyDataFace>({ orgCode: value, }, { page: 1, pageSize: 999, })
  let companyNoItem = actFormItems.companyNo
  let seachCompanyNoItem = actSearchItems.companyNo
  if (companyNoItem) {
    companyNoItem.options = CompanyOptions.rows.map(item => {
      return {
        label: item.companyName,
        value: item.companyNo
      }
    })
  }
  if (seachCompanyNoItem) {
    seachCompanyNoItem.options = CompanyOptions.rows.map(item => {
      return {
        label: item.companyName,
        value: item.companyNo
      }
    })
  }
}

async function getTableData() {
  loading.value = true
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getDeviceInfoList<DeviceInfoDataFace>(seach.value, params)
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

function editFormChange(queryParams: DeviceInfoQueryParamsFace) {
  if (!queryParams) {
    return
  }
  let params = Object.assign(queryParams, form.value)
  console.log('params', params)
  if (form.value.addType) {
    // delete params.id;
    addDeviceInfo(params).then(res => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        getTableData()
      }, 1000)

    })
  } else {
    editDeviceInfo(params).then(res => {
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
async function edit(row: DeviceInfoDataFace) {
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
function del(row: DeviceInfoDataFace) {
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      deleteDeviceInfo(row.id).then(() => {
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
  row.status = checked ? 2 : 1
  editDeviceInfo(row).then(() => {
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
      actionWidth="120px" @pagechange="getTableData" :scroll="{ x: 4000 }">

      <template #action="{ scope }">
        <button-grp>
          <cu-button icon="edit" @click="edit(scope)" color="" shape="round" size="small"></cu-button>
          <cu-button icon="delete" @click="del(scope)" color="orange" shape="round" size="small"></cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible" width="800px" @ok="handleOk"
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