<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { getMktActList, editMktAct } from "@/api/mktAct/mktAct"//接口
import { DataFace } from "@/interface/mktAct"
import { PaginationFace, FormItemFace } from '@/components/types/uiFace'
import { message, Modal, } from "@/utils/ui"
import { actTypes, actStatus, showFlags, subFlag, multiFlag, merFlags, sumTypes, martekTypes, vehicleTypes, payTypes, statusOpts } from "@/api/cfg"
import { useRouter } from 'vue-router'
import { refdata } from '@/hooks/refdata'

const loading = ref(false)
const dlgVisible = ref(false)
const pageOptions = refdata.pageOptions()

const tableCols = refdata.columnsRef([
  {
    label: '发放机构',
    propName: 'orgName',
    propCode: 'orgCode',
    width: '160px'
  },
  {
    label: '受理机构',
    propName: 'acqOrgName',
    propCode: 'acqOrgCode',
    width: '160px'
  },
  {
    label: '活动名称',
    propName: 'actName',
    width: '100px',
    copy: true,
  },
  {
    label: '活动别称',
    propName: 'actShowName',
    width: '120px'
  },
  {
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    // switchProps:{
    //   name:"actStatus:switch",
    //   onChange: statusChg,
    // },
    width: '100px',
  },
  {
    label: '展示？',
    propName: 'showFlag',
    switchProps: {
      name: "actShow:switch",
      onChange: showFlagChg,
      title: (scope: any) => (scope.showFlag == 'Y' ? '确认不展示！' : '确认展示！')
    },
    options: showFlags,
    width: '80px',
  },
  {
    label: '活动类型',
    propName: 'actType',
    options: actTypes,
    width: '100px'
  },
  {
    label: '活动范围',
    propName: 'subFlag',
    options: subFlag,
    width: '120px',
    expand: true,
  },
  {
    label: '开始时间',
    propName: 'start',
    width: '160px'
  },
  {
    label: '截止时间',
    propName: 'exp',
    width: '160px'
  },
  {
    label: '可叠加?',
    propName: 'multiFlag',
    options: multiFlag,
    width: '80px',
  },

  {
    label: '商户限制',
    propName: 'merFlag',
    options: merFlags,
    width: '100px',
    expand: true,
  },
  {
    label: '数量单位',
    propName: 'sumType',
    options: sumTypes,
    width: '100px'
  },
  {
    label: '活动总数',
    propName: 'sumNum',
    width: '100px'
  },
  {
    label: '已用数量',
    propName: 'useNum',
    width: '100px'
  },
  {
    label: '预测配置id',
    propName: 'promiseId',
    width: '100px',
    expand: true,
  },
  {
    label: '营销模式',
    propName: 'martekType',
    options: martekTypes,
    width: '100px'
  },
  {
    label: '活动图片',
    propName: 'actPic',
    width: '100px',
    expand: true,
  },
  {
    label: '分享图片',
    propName: 'actSharePic',
    width: '100px',
    // iconName:'pic',
    expand: true,
  },
  {
    label: '分享标题',
    propName: 'shareTitle',
    width: '100px'
  },
  // {
  //   label: '活动参数',
  //   propName: 'actParam',
  //   width: '80px'
  // },
  {
    label: '支付渠道',
    propName: 'payType',
    options: payTypes,
    width: '100px',
    expand: true,
  },
  // {
  //   label: '备注',
  //   propName: 'memo',
  //   width: '80px'
  // },
])

const searchFiled = refdata.itemsRef([
  {
    label: '发放机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择发放机构',
  },
  {
    label: '受理机构',
    orgSelect: {},
    propName: 'acqOrgCode',
    placeholder: '请选择受理机构',
  },
  {
    inputProps: {},
    label: '活动名称',
    propName: 'actName',
    placeholder: '请填写活动名称',
  },
  {
    selectProps: {},
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    placeholder: '活动状态',
  },
  {
    selectProps: {},
    label: '活动类型',
    propName: 'actType',
    options: actTypes,
    placeholder: '活动类型',
  },
])
const route = useRouter()
const tableData = ref([] as DataFace[])
let search = ref({} as { [key: string]: any })

/**
 * 获取数据相关
 * start
*/
async function getTableData() {
  loading.value = true
  let { pageSize, current } = pageOptions
  let params = { pageSize, page: current }
  let data = await getMktActList<DataFace>(search.value, params)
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
  route.push('/add-mkt-act')
}

//修改
function edit(row: DataFace) {
  route.push({
    path: '/add-mkt-act',
    query: {
      actId: row.actId
    }
  })
}

// 删除操作
// function del(row: MchFeeDataFace) {
//   let id = row.id
//   console.log("row", row.id);
//   Modal.confirm({
//     label: () => '确定删除操作？',
//     onOk() {
//       deleteMchFee(id).then(() => {
//         message.success('删除成功');
//         setTimeout(() => {
//           getTableData()
//         }, 1000)
//       })
//     },
//     onCancel() {
//     },
//    
//   });
// }
function statusChg(checked: Boolean, row: any) {
  console.log("checked", checked);
  row.status = checked ? 'S' : 'F'
  editMktAct(row).then(() => {
    getTableData()
    message.success('状态切换成功');
  },
    () => {
      getTableData()
    })
}
function showFlagChg(checked: Boolean, row: any) {
  console.log("checked", checked);
  row.showFlag = checked ? 'Y' : 'N'
  editMktAct(row).then(() => {
    getTableData()
    message.success('状态切换成功');
  },
    () => {
      getTableData()
    })
}

const sFormRef = ref()
onMounted(() => {
})
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button type="primary" icon="plus" @click="add">新 增</cu-button>
    </cu-action>

    <cu-table :columns="tableCols" :data-list="tableData" :pagination="pageOptions" :loading="loading" rowKey='actId'
      @pagechange="getTableData">
      <template #action="{ scope }">
        <cu-button @click="edit(scope)" type="" shape="round" size="small">
          修改
        </cu-button>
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