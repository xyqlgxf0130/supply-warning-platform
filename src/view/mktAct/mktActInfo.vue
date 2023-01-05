<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { mktActInfo } from '@/api/mktAct/mktAct';
import { MktActInfoFace } from '@/interface/mktAct';
import { showFlags, actTypes, useSubFlagType, useMultiFlagType, merFlags, sumTypes, actStatus, vehicleTypes, martekTypes, hdCycleFlags, userPoints } from '@/api/cfg';
import { vipInfoFace } from '@/interface/vip';
import { refdata } from '@/hooks/refdata';
import datetool from '@/utils/dateTool';

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(-7);
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '活动编号',
    propName: 'actId',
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
    label: '是否展示',
    propName: 'showFlag',
    options: showFlags,
    width: '90px',
  },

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
    label: '活动优先级',
    propName: 'priority',
    width: '110px',
  },
  {
    label: '是否叠加',
    propName: 'multiFlag',
    options: useMultiFlagType,
    width: '100px',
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
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    width: '100px',
  },
  {
    label: '活动总金额',
    propName: 'sumNum',
    precision: 2,
    width: '120px',
  },
  {
    label: '活动针对类型',
    propName: 'vehicleType',
    options: vehicleTypes,
  },
  {
    label: '已使用金额或次数',
    propName: 'useNum',
    width: '150px',
  },
  // {
  //   label: '活动图片',
  //   propName: 'actImg',
  // },
  {
    label: '活动参数',
    propName: 'actParam',
    width: '200px',
    overflow: true,
  },
  {
    label: '营销模式',
    propName: 'martekType',
    options: martekTypes,
  },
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
  {
    label: '预测配置id',
    propName: 'promiseId',
  },
  {
    label: '受理机构',
    propName: 'acqOrgCode',
    propCode: 'acqOrgName',
    width: '200px',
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
    label: '机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构',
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
    label: '活动类型',
    propName: 'actType',
    options: actTypes,
    placeholder: '请选择活动类型',
  },
  {
    selectProps: {},
    label: '活动范围',
    propName: 'subFlag',
    options: useSubFlagType,
    placeholder: '请选择活动范围',
  },
  {
    selectProps: {},
    label: '活动状态',
    propName: 'status',
    options: actStatus,
    placeholder: '请选择活动状态',
  },
  // {
  //   datePicker: {
  //     isRange: true,
  //     showTime: true,
  //   },
  //   label: '活动时间',
  //   propName: 'txntimeRange',
  //   propNames: {
  //     start: 'startTime',
  //     end: 'endTime',
  //   },
  //   defaultValue: txnSearchDate,
  //   placeholder: '活动时间',
  // },
]);

const tableData = ref([] as MktActInfoFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktActInfo<MktActInfoFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipInfoFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
    if (!seach.value.orgCode) {
      delete seach.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm"> </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData"> </cu-table>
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
