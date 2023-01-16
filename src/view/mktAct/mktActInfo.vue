<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { mktActInfo } from '@/api/mktAct/mktAct';
import { MktActInfoFace } from '@/interface/mktAct';
import { showFlags, actTypes, useSubFlagType, useMultiFlagType, merFlags, sumTypes, actStatus, vehicleTypes, martekTypes, hdCycleFlags, userPoints } from '@/api/cfg';
import { refdata } from '@/hooks/refdata';
import datetool from '@/utils/dateTool';
import { useRouter } from 'vue-router';

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(-7);
const tableCols = refdata.columnsRef([
  {
    label: '发放机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '受理机构',
    propName: 'acqOrgCode',
    propCode: 'acqOrgName',
    width: '200px',
  },
  {
    label: '活动名称',
    propName: 'actName',
    width: '200px',
  },
  {
    label: '活动别称',
    propName: 'actShowName',
    width: '200px',
  },
  {
    label: '活动展示',
    propName: 'showFlag',
    options: showFlags,
    width: '90px',
  },
  // {
  //   label: '活动编号',
  //   propName: 'actId',
  //   width: '200px',
  // },
  {
    label: '活动类型',
    propName: 'actType',
    options: actTypes,
    width: '100px',
  },
  {
    label: '活动范围',
    propName: 'subFlag',
    options: useSubFlagType,
    width: '130px',
  },
  {
    label: '开始时间',
    propName: 'start',
    width: '180px',
  },
  {
    label: '截止时间',
    propName: 'exp',
    width: '180px',
  },
  {
    label: '支持活动叠加',
    propName: 'multiFlag',
    options: useMultiFlagType,
    width: '100px',
  },
  {
    label: '活动优先级',
    propName: 'priority',
    width: '110px',
  },

  {
    label: '商户控制类型',
    propName: 'merFlag',
    options: merFlags,
    width: '110px',
  },
  {
    label: '数量类型',
    propName: 'sumType',
    options: sumTypes,
    width: '100px',
  },
  {
    label: '活动总数',
    propName: 'sumNum',
    precision: 2,
    width: '120px',
  },
  {
    label: '已用数量',
    propName: 'useNum',
    width: '150px',
  },
  {
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    width: '100px',
  },
  {
    label: '预测配置id',
    propName: 'promiseId',
  },
  {
    label: '营销模式',
    propName: 'martekType',
    options: martekTypes,
  },

  {
    label: '活动图片',
    propName: 'actImg',
    width: '100px',
  },
  {
    label: '分享标题',
    propName: 'shareTitle',
    width: '100px',
  },
  {
    label: '支付渠道',
    propName: 'vehicleType',
    options: vehicleTypes,
  },

  // {
  //   label: '活动参数',
  //   propName: 'actParam',
  //   width: '200px',
  //   overflow: true,
  // },

  {
    label: '周期控制',
    propName: 'cycleFlag',
    options: hdCycleFlags,
  },
  {
    label: '日控制次数',
    propName: 'dayLimitCnt',
  },
  {
    label: '活动是否消耗积分',
    propName: 'userPoints',
    options: userPoints,
  },

  {
    label: '活动说明',
    propName: 'memo',
    overflow: true,
    width: '200px',
  },
  {
    label: '审核时间',
    propName: 'auditTime',
    width: '180px',
  },
  {
    label: '审核人',
    propName: 'auditName',
  },
  {
    label: '审核内容',
    propName: 'auditMemo',
  },

  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '发行机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择发行机构',
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
  },
  {
    label: '受理机构',
    orgSelect: {},
    propName: 'acqOrgCode',
    placeholder: '请选择受理机构',
    replaceFields: {
      children: 'children',
      label: 'orgName',
      key: 'id',
      value: 'orgCode',
    },
  },
  {
    inputProps: {},
    label: '活动名称',
    propName: 'actName',
    placeholder: '请填写活动名称',
  },
  {
    inputProps: {},
    label: '活动编号',
    propName: 'actId',
    placeholder: '请填写活动编号',
  },
  {
    selectProps: {},
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    placeholder: '请选择活动状态',
  },
  {
    selectProps: {},
    label: '活动类型',
    propName: 'actType',
    options: actTypes,
    placeholder: '请选择活动类型',
  },
]);
const router = useRouter();
const tableData = ref([] as MktActInfoFace[]);
let search = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktActInfo<MktActInfoFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MktActInfoFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.orgCode) {
      delete search.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
function add() {
  router.push('/add-mkt-act');
}

//修改
function edit(row: MktActInfoFace) {
  router.push({
    path: '/add-mkt-act',
    query: {
      actId: row.actId,
    },
  });
}

// 删除操作
// function del(row: MktActInfoFace) {
//   let id = row.id
//   console.log("row", row.id);
//   Modal.confirm({
//     title: () => '确定删除操作？',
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
//     class: 'test',
//   });
// }
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="mktActInfo:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="mktActInfo:edit" iconName="edit" color="blue"> </cu-button>
          <!-- <cu-button
              @click="del(scope)"
              size="small"
              shape="round"
              name="transType:del"
              iconName="del"
              color="red"
            >
            </cu-button> -->
        </button-grp>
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
