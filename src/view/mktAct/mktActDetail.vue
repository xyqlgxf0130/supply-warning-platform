<script lang="ts" setup>
import { onMounted, ref, nextTick, reactive } from 'vue'
import { getMktActDetailList, getMktActList } from "@/api/mktAct/mktAct"//接口
import { DataFace, DetailDataFace } from "@/interface/mktAct"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message,Modal, } from "@/utils/ui"
import { rightsTypes, calcTypes, actStatus, subFlag, multiFlag, giveTypes } from "@/api/cfg"
import { Console } from 'console'
import { useRouter, useRoute } from 'vue-router'
import jsonTool from '@/utils/jsonTool'

import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible=ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
  {
    label: '权益名称',
    propName: 'rightsName',
    width: '150px'
  },
  {
    label: '权益类型',
    propName: 'rightsType',
    options: rightsTypes,
    width: '120px',
  },
  {
    label: '权益状态',
    propName: 'status',
    options: actStatus,
    width: '100px'
  },
  {
    label: '算法',
    propName: 'calcType',
    options: calcTypes,
    width: '100px'
  },
  {
    label: '使用范围',
    propName: 'useSubFlag',
    options: subFlag,
    width: '100px',
  },
  {
    label: '券使用条件',
    propName: 'useCondition',
    width: '150px'
  },
  {
    label: '前置条件处理',
    propName: 'calcCondition',
    width: '400px'
  },
  {
    label: '权益图片',
    propName: 'rightsImg',
    //imageProps:{},
    width: '150px'
  },
  // {
  //   label: '活动id',
  //   propName: 'actId',
  //   key: 'actId',
  //   width: '150px'
  // },

  {
    label: '生效时间',
    propName: 'useStart',
    width: '150px'
  },
  {
    label: '截止时间',
    propName: 'useExp',
    width: '150px'
  },

  {
    label: '叠加使用?',
    propName: 'useMultiFlag',
    key: 'useMultiFlag',
    width: '150px'
  },
  {
    label: '优先级',
    propName: 'usePriority',
    width: '150px'
  },
  {
    label: '有效期类型',
    propName: 'giveType',
    options: giveTypes,
    width: '120px'
  },
  {
    label: '有效天数',
    propName: 'giveDay',
    width: '150px',
    align: 'right'
  },
  // {
  //   label: '活动说明',
  //   propName: 'memo',
  //   width: '150px'
  // },

  // {
  //   label: '创建时间',
  //   propName: 'crtTime',
  //   width: '160px'
  // },
  // {
  //   label: '创建人',
  //   propName: 'crtName',
  //   width: '100px'
  // },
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

const searchFiled = refdata.itemsRef([
  {
    selectProps:{},
    label: '活动名称',
    propName: 'actId',
    placeholder: '活动名称',
    width: '300px',
    defaultValue: useRoute().query.actId
  },
])
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, 'propName')
const tableData = ref([] as DetailDataFace[])
let search = ref({} as { [key: string]: any })
const route = useRoute()
const router = useRouter()
const actId = route.query.actId

/**
 * 获取数据相关
 * start
*/
async function getOptions() {
  //获取活动表
  const options = await getMktActList<DataFace>({}, { page: 1, pageSize: 99, })
  let searchActIdItem = actSearchItems.actId
  searchActIdItem.options = options.rows.map(item => {
    return {
      label: item.actName,
      value: item.actId
    }
  })
}

async function getTableData() {
  loading.value = true
  if (actId) {
    search.value.actId = actId
  }
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getMktActDetailList<DetailDataFace>(search.value, params)
  tableData.value = data.rows
  // console.log("data.rows", data.rows)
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

function add() {
  router.push({
    path: '/add-mkt-act-detail',
    query: {
      actId: actId
    }
  })
}


//修改
async function edit(row: DetailDataFace) {
  router.push({
    path: '/add-mkt-act-detail',
    query: {
      id: row.id
    }
  })
}
const sFormRef = ref()
onMounted(() => {
  //getTableData()
  getOptions()
})
</script>


<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
        <cu-button type="primary" icon="plus" @click="add">新 增</cu-button>
    </cu-action>
    
    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading"
      @pagechange="getTableData" >
      <template #toolbar class="inner-toolbar"> </template>
      <template #rightsType="{ scope }">
        <cu-tag :options="rightsTypes" :value="scope.rightsType"></cu-tag>
      </template>
      <template #calcType="{ scope }">
        <cu-tag :options="calcTypes" :value="scope.calcType"></cu-tag>
      </template>
      <template #status="{ scope }">
        <cu-tag :options="actStatus" :value="scope.status"></cu-tag>
      </template>
      <template #useSubFlag="{ scope }">
        <cu-tag :options="subFlag" :value="scope.useSubFlag"></cu-tag>
      </template>
      <template #useMultiFlag="{ scope }">
        <cu-tag :options="multiFlag" :value="scope.useMultiFlag"></cu-tag>
      </template>
      <template #giveType="{ scope }">
        <cu-tag :options="giveTypes" :value="scope.giveType"></cu-tag>
      </template>

      <template #action="{ scope }">
        <cu-button @click="edit(scope)"  shape="round" size="small">
          修 改
        </cu-button>
        <!-- <cu-button class="action-btn" @click="del(scope)" type="" shape="round" danger size="small">
          <template #icon>
            <DeleteOutlined />
          </template>
        </cu-button> -->
      </template>
    </cu-table>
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