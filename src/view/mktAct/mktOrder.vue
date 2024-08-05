<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { mktOrder } from "@/api/mktAct/mktAct";
import { MktOrderFace } from "@/interface/mktAct";

import { mktTypes, lockFlags, disStatus, checkOutStatus } from "@/api/cfg";
import { vipInfoList } from "@/api/vip/vipManage";
import { vipInfoFace } from "@/interface/vip";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "营销机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "受理机构",
    propName: "acqOrgCode",
    propCode: "acqOrgName",
    width: "200px",
  },
  {
    label: "系统订单号",
    propName: "orderNo",
    width: "200px",
  },
  {
    label: "商户订单号",
    propName: "merOrderNo",
    width: "150px",
  },
  {
    label: "营销类型",
    propName: "orderType",
    options: mktTypes,
  },

  {
    label: "请求交易参数",
    propName: "reqParams",
    width: "200px",
    overflow: true,
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "赠送积分",
    propName: "givePoint",
    // width: '200px',
  },

  {
    label: "当前优惠金额",
    propName: "currDisAmt",
    // width: '200px',
  },
  {
    label: "优惠券优惠金额",
    propName: "couponAmt",
    // width: '200px',
  },
  {
    label: "第三方优惠金额",
    propName: "otherDisAmt",
    // width: '200px',
  },
  {
    label: "锁定标志",
    propName: "lockFlag",
    options: lockFlags,
    width: "150px",
  },
  {
    label: "优惠状态",
    propName: "status",
    options: disStatus,
    width: "100px",
  },

  {
    label: "营销活动结果",
    propName: "mktVo",
    overflow: true,
    width: "200px",
  },
  {
    label: "状态",
    propName: "checkOutStatus",
    options: checkOutStatus,
    width: "100px",
  },

  // {
  //   label: '签到次数',
  //   propName: 'signCnt',
  // },
  // {
  //   label: '会员编号',
  //   propName: 'vipNo',
  // },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "营销机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    label: "受理机构",
    orgSelect: {},
    propName: "acqOrgCode",
    placeholder: "请选择机构",
  },
  {
    selectProps: {},
    label: "营销类型",
    propName: "orderType",
    options: mktTypes,
    placeholder: "请选择营销类型",
  },
  {
    selectProps: {},
    label: "优惠状态",
    propName: "status",
    options: disStatus,
    placeholder: "请选择优惠状态",
  },
  // {
  //   inputProps: {},
  //   label: '会员编号',
  //   propName: 'vipNo',
  //   placeholder: '请填写会员编号',
  // },
]);

const tableData = ref([] as MktOrderFace[]);
let search = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await mktOrder<MktOrderFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipInfoFace) {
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
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="mktOrder:query"
    >
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="120px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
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
