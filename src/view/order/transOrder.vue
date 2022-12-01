<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { carProperty,vipStatus } from "@/api/cfg";
import { transOrderList } from "@/api/order/transOrder";
import { transOrderFace } from "@/interface/order";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "issuId",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "订单号",
    propName: "orderNo",
    width: "200px",
  },
  {
    label: "单据交易类型",
    propName: "txnType",
    width: "200px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "交易扩展字段",
    propName: "extendInfo",
    width: "200px",
  },
  {
    label: "请求参数",
    propName: "requestParams",
    width: "200px",
  },
  {
    label: "状态",
    propName: "status",
    width: "200px",
  },
  {
    label: "创建人",
    propName: "crtName",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width: "180px",
  },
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
    inputProps: {},
    label: "订单号",
    propName: "orderNo",
    placeholder: "请填写订单号",
  },
  {
    selectProps: {},
    label: "单据交易类型",
    propName: "txnType",
    placeholder: "请选择单据交易类型",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
  },
]);

const tableData = ref([] as transOrderFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await transOrderList<transOrderFace>(
    seach.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: transOrderFace) {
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