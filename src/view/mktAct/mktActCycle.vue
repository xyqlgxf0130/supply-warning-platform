<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue'
import { getMktActList, getMktActCycleList, addMktActCycle, editMktActCycle, getMktActDetailList } from "@/api/mktAct/mktAct"//接口
import { DataFace, DetailDataFace, CycleDataFace, CycleParamsFace, CycleFormFace } from "@/interface/mktAct"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { actStatus, cycleTypes, actCycles } from "@/api/cfg"
import { Console } from 'console'
import { useRouter, useRoute } from 'vue-router'
import jsonTool from '@/utils/jsonTool'

import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
  {
    label: '活动名称',
    propName: 'actName',
    width: '150px'
  },
  {
    label: '权益名称',
    propName: 'rightsName',
    width: '150px'
  },
  {
    label: '周期类型',
    propName: 'cycleType',    
    options: actCycles,
    width: '150px'
  },
  {
    label: '活动周期',
    propName: 'actCycle',
    key: 'actCycle',
    width: '150px'
  },

  {
    label: '周期数',
    propName: 'cycleNum',
    width: '150px'
  },

  {
    label: '总额控制',
    propName: 'cycleJson',
    width: '150px'
  },
  {
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    width: '150px'
  },
  {
    label: '创建时间',
    propName: 'crtTime',
    width: '160px'
  },
  {
    label: '创建人',
    propName: 'crtName',
    width: '100px'
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '160px'
  },
  {
    label: '更新人',
    propName: 'updName',
    width: '100px'
  },

])

const fieldData = refdata.itemsRef([
  {
    selectProps:{},
    label: '活动名称',
    propName: 'actId',
    placeholder: '请选择活动名称',
    rules: [
      {
        required: true,
        message: '请选择活动名称'
      }
    ],
    disabled: false,
    defaultValue: useRoute().query.actId
  },
  {
    selectProps:{},
    label: '权益名称',
    propName: 'rightsId',
    placeholder: '请选择权益名称',
    defaultValue: useRoute().query.id,
    rules: [
      {
        required: true,
        message: '请选择权益名称'
      }
    ],
  },
  {
    selectProps:{},
    label: '周期类型',
    propName: 'cycleType',
    placeholder: '周期类型',
    options: cycleTypes,
    rules: [
      {
        required: true,
        message: '请选择周期类型'
      }
    ],
  },
  {
    selectProps:{},
    label: '活动周期',
    propName: 'actCycle',
    placeholder: '请选择活动周期',
    rules: [
      {
        required: true,
        message: '请选择活动周期'
      }
    ],
  },
  {
    numberProps:{},
    label: '周期数',
    propName: 'cycleNum',
    placeholder: '请输入周期数',
    rules: [
      {
        required: true,
        message: '请输入周期数'
      }
    ],
  },
  {
    numberProps:{},
    label: '金额',
    propName: 'amt',
    placeholder: '请输入金额',
    rules: [
      {
        required: true,
        message: '请输入金额'
      }
    ],
  },
  {
    numberProps:{},
    label: '次数',
    propName: 'cnt',
    placeholder: '请输入次数',
    rules: [
      {
        required: true,
        message: '请输入次数'
      }
    ],
  },
  {
    numberProps:{},
    label: '数量',
    propName: 'num',
    placeholder: '请输入数量',
    rules: [
      {
        required: true,
        message: '请输入数量'
      }
    ],
  },
  {
    selectProps:{},
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    placeholder: '请选择活动状态',
    defaultValue: "S",
    disabled: true,
    rules: [
      {
        required: true,
        message: '请选择活动状态'
      }
    ],
  },
])
const searchFiled = refdata.itemsRef([
  {
    selectProps:{},
    label: '活动名称',
    propName: 'actId',
    placeholder: '请选择权益名称',
    width: '300px',
    defaultValue: useRoute().query.actId
  },
  {
    selectProps:{},
    label: '权益名称',
    propName: 'rightsId',
    placeholder: '请选择权益名称',
    width: '300px',
    defaultValue: useRoute().query.id
  },
])
const cycleFormItems = jsonTool.arrayToJson(fieldData.value, 'propName')
const cycleSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const tableData = ref([] as CycleDataFace[])
const form = ref({} as CycleFormFace)
let search = ref({} as { [key: string]: any })
const editForm = ref<null | HTMLFormElement>(null);
const route = useRoute()
const router = useRouter()
const actId = route.query.actId
const rightsId = route.query.id


/**
 * 获取数据相关
 * start
*/
async function getOptions() {
  //获取活动表
  const options = await getMktActList<DataFace>({}, { page: 1, pageSize: 99, })
  //获取权益列表
  const rightsOptions = await getMktActDetailList<DetailDataFace>({}, { page: 1, pageSize: 99, })

  let ActIdItem = cycleFormItems.actId
  let searchActIdItem = cycleSearchItems.actId
  let rightsItem = cycleFormItems.rightsId
  let seachRightsItem = cycleSearchItems.rightsId

  ActIdItem.options = options.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId
    }
  })
  searchActIdItem.options = options.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId
    }
  })
  rightsItem.options = rightsOptions.rows.map(item => {
    return {
      label: item.rightsName,
      value: item.id
    }
  })
  seachRightsItem.options = rightsOptions.rows.map(item => {
    return {
      label: item.rightsName,
      value: item.id
    }
  })
  if (actId && rightsId) {
    ActIdItem.disabled = true
    rightsItem.disabled = true
  }
}


async function getTableData() {
  // console.log(search.value)
  loading.value = true
  if (actId && rightsId) {
    search.value.actId = actId
    search.value.rightsId = rightsId
  }
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getMktActCycleList<CycleDataFace>(search.value, params)

  tableData.value = data.rows
  // console.log("tableData", tableData.value)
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
    // console.log("searchParams", searchParams)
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

function editFormChange(queryParams: CycleParamsFace) {
  if (!queryParams) {
    return
  }
  let params = Object.assign(queryParams, form.value)
  let cycle = {
    amt: params.amt,
    cnt: params.cnt,
    num: params.num
  }
  params.cycleJson = JSON.stringify(cycle)
  if (form.value.addType) {
    // delete params.id;
    addMktActCycle(params).then(res => {
      dlgVisible.value = false
      message.success('新增成功');
      setTimeout(() => {
        getTableData()
      }, 1000)

    })
  } else {
    editMktActCycle(params).then(res => {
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
  if (editForm.value) {
    editForm.value.resetForm()
  }
  form.value.addType = true
  dlgVisible.value = true
}



//修改
async function edit(row: CycleDataFace) {
  let { id, actCycle, cycleJson, cycleNum, cycleType, rightsId, status } = row
  let { amt, cnt, num } = JSON.parse(cycleJson)
  form.value.addType = false
  dlgVisible.value = true
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, actCycle, cycleNum, cycleType, rightsId, status, amt, cnt, num })
    }
  })
}
const sFormRef= ref()
onMounted(() => {
  getTableData()
  getOptions()
})
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
        <cu-button type="primary" icon="plus" @click="add">新 增</cu-button>
    </cu-action>

    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
      @pagechange="getTableData" :scroll="{ x: 2000 }">
      <template #toolbar class="inner-toolbar"></template>
      <template #cycleType="{ scope }">
        <cu-tag :options="cycleTypes" :value="scope.cycleType"></cu-tag>
      </template>
      <template #actCycle="{ scope }">
        <cu-tag :options="actCycles" :value="scope.actCycle"></cu-tag>
      </template>
      <template #status="{ scope }">
        <cu-tag :options="actStatus" :value="scope.status"></cu-tag>
      </template>
      <template #action="{ scope }">
        <cu-button  @click="edit(scope)" type="" shape="round" size="small">
          修 改
        </cu-button>
        <!-- <cu-button class="action-btn" @click="del(scope)" type="" shape="round" danger size="small">
          删除
        </cu-button> -->
      </template>
    </cu-table>
    <cu-dialog :title="form.addType ? '新增' : '修改'" :visible="dlgVisible"
             @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items='fieldData' ref="editForm" >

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