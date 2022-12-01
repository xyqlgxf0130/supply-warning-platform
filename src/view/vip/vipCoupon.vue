<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { couponsType,useSubFlagType,useMultiFlagType,couponsStatus } from "@/api/cfg";
import { vipCouponList } from "@/api/vip/vipCoupon";
import { vipCouponFace } from "@/interface/vip";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width:'200px'
  },
  {
    label: "券号",
    propName: "couponNo",
    width:'200px'
  },
  {
    label: "券名称",
    propName: "couponName",
    width:'200px'
  },
  {
    label: "会员编号",
    propName: "vipNo",
    width:'200px'
  },
  {
    label: "活动编号",
    propName: "actId",
    width:'200px'
  },
  {
    label: "权益编号",
    propName: "actSubId",
  },
  {
    label: "券类型",
    propName: "couponType",
    options:couponsType
  },
  {
    label: "券面额",
    propName: "faceAmt",
    precision: 2,
  },
  {
    label: "购买金额",
    propName: "payAmt",
    precision: 2,
  },
  {
    label: "有效起始时间",
    propName: "startTime",
  },
  {
    label: "有效结束时间",
    propName: "expTime",
  },
  {
    label: "券使用条件",
    propName: "useCondition",
    width:'200px'
  },
  {
    label: "适用范围",
    propName: "useSubFlag",
    options:useSubFlagType
  },
  {
    label: "是否支持叠加",
    propName: "useMultiFlag",
    options:useMultiFlagType
  },
  {
    label: "商户订单号",
    propName: "merOrderNo",
  },
  {
    label: "状态",
    propName: "status",
    options:couponsStatus
  },
  {
    label: "活动受理机构",
    propName: "acqOrgCode",
    propCode: "acqOrgName",
    width:'200px'
  },
  {
    label: "核销商户订单编号",
    propName: "ckOrderNo",
  },
  {
    label: "优惠券次数",
    propName: "couponCnt",
  },
  {
    label: "已使用次数",
    propName: "useCnt",
    width:'150px'
  },
  {
    label: "剩余次数",
    propName: "surplusCnt",
  },
  {
    label: "创建人",
    propName: "crtName",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width:'180px'
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width:'180px'
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "券号",
    propName: "couponNo",
    placeholder: "请填写券号",
  },
  {
    inputProps: {},
    label: "券名称",
    propName: "couponName",
    placeholder: "请填写券名称",
  },
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    inputProps: {},
    label: "活动编号",
    propName: "actId",
    placeholder: "请填写活动编号",
  },
  {
    inputProps: {},
    label: "权益编号",
    propName: "actSubId",
    placeholder: "请填写权益编号",
  },
  {
    selectProps: {},
    label: "券类型",
    propName: "couponType",
    options: couponsType,
    placeholder: "请选择券类型",
  },
  {
    selectProps: {},
    label: "适用范围",
    propName: "useSubFlag",
    options: useSubFlagType,
    placeholder: "请选择适用范围",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: couponsStatus,
    placeholder: "请选择状态",
  },
  {
    selectProps: {},
    label: "是否支持叠加",
    propName: "useMultiFlag",
    options: useMultiFlagType,
    placeholder: "请选择是否支持叠加",
  },
  {
    label: "活动受理机构",
    orgSelect: {},
    propName: "acqOrgCode",
    placeholder: "请选择活动受理机构",
  },
  {
    inputProps: {},
    label: "商户订单号",
    propName: "merOrderNo",
    placeholder: "请填写商户订单号",
  },
  {
    inputProps: {},
    label: "核销商户订单号",
    propName: "ckOrderNo",
    placeholder: "请填写核销商户订单编号",
  },
]);

const tableData = ref([] as vipCouponFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipCouponList<vipCouponFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipCouponFace) {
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
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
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