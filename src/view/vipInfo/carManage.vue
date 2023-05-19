<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType } from "@/api/cfg";
import { monthCarInfo } from "@/api/mTicket/index";
import { MCarDataFace } from "@/interface/mTicket";
import { statuss, plateType, carTypeList } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "申请人",
    propName: "applyName",
  },
  {
    label: "状态",
    propName: "status",
    options: statuss,
  },
  {
    label: "联系电话",
    propName: "mobilePhone",
  },
  {
    label: "车类型",
    propName: "carType",
    options: carTypeList,
  },
  {
    label: "车牌号",
    propName: "plateNo",
  },
  {
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
  },
  {
    label: "ETC号",
    propName: "cardNumber",
  },
  {
    label: "月票开始时间",
    propName: "applyStartDate",
  },
  {
    label: "月票结束时间",
    propName: "applyEndDate",
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "申请人",
    propName: "applyName",
    placeholder: "请填写申请人",
  },
  {
    inputProps: {},
    label: "联系电话",
    propName: "mobilePhone",
    placeholder: "请填写联系电话",
  },
  {
    inputProps: {},
    label: "车牌号",
    propName: "plateNo",
    placeholder: "请填写车牌号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: statuss,
    placeholder: "请选择状态",
  },
  // {
  //   selectProps: {},
  //   label: "车牌颜色",
  //   propName: "plateType",
  //   options: plateType,
  //   placeholder: "请选择车牌颜色",
  // },
  // {
  //   selectProps: {},
  //   label: "车类型",
  //   propName: "carType",
  //   options: carTypeList,
  //   placeholder: "请选择车类型",
  // },
]);

const tableData = ref([] as MCarDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await monthCarInfo<MCarDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: MCarDataFace) {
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
