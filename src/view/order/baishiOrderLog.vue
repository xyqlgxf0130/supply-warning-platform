<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { baishiLogList } from "@/api/order/baishi";
import { BaishiOrderFace } from "@/interface/order";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
  {
    label: "部门",
    propName: "orgName",
    propCode: "orgCode",
    width: "260px",
  },
  {
    label: "商户订单号",
    propName: "merOrderNo",
    width: "200px",
  },
  {
    label: "交易参考号",
    propName: "refNo",
    width: "200px",
  },
  {
    label: "流水号",
    propName: "flowId",
    width: "200px",
  },
  {
    label: "订单编号",
    propName: "billNo",
    width: "200px",
  },
  {
    label: "订单金额",
    propName: "amount",
    width: "150px",
    precision: 2,
  },
  {
    label: "客户编号",
    propName: "merchantNo",
    width: "130px",
  },
  {
    label: "客户名称",
    propName: "customerName",
    width: "200px",
  },
  {
    label: "已支付金额",
    propName: "payAmt",
    width: "150px",
    precision: 2,
  },
  {
    label: "返回状态码",
    propName: "returnCode",
    width: "150px",
  },
  {
    label: "城市",
    propName: "cTdm",
    width: "150px",
  },
  {
    label: "地址",
    propName: "position",
    width: "300px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "140px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "部门",
    propName: "orgCode",
    placeholder: "请选择部门",
    orgSelect: {},
  },
  {
    label: "订单编号",
    propName: "billNo",
    placeholder: "请填写订单编号",
    inputProps: {},
  },
  {
    label: "客户编号",
    propName: "merchantNo",
    placeholder: "请填写客户编号",
    inputProps: {},
  },
  {
    label: "商户订单号",
    propName: "merOrderNo",
    placeholder: "请填写商户订单号",
    inputProps: {},
  },
]);

const tableData = ref([] as BaishiOrderFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  tableData.value = [];
  let data = await baishiLogList<BaishiOrderFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: BaishiOrderFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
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
      name="baishi:queryLog"
    >
    </cu-action>
    <cu-table
      :columns="tableCols"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
      :scroll="{ x: 1500 }"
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
