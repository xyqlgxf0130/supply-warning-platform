<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { VipMonthCarList } from "@/api/vip/vipCar";
import { MCarDataFace } from "@/interface/mTicket";
import {
  tCarType,
  plateType,
  carTypeList,
  bankDefault,
  carPropertiesList,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "会员编号",
    propName: "vipNo",
  },
  {
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    width: "100px",
  },
  {
    label: "状态",
    propName: "status",
    options: tCarType,
    width: "100px",
  },
  {
    label: "车牌号码",
    propName: "plateNo",
  },
  {
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    width: "100px",
  },
  {
    label: "车辆性质",
    propName: "carProperties",
    options: carPropertiesList,
  },
  {
    label: "月票车辆",
    propName: "isMonthCar",
    options: bankDefault,
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
]);

const searchFiled = refdata.itemsRef([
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
    options: tCarType,
    placeholder: "请选择状态",
  },
  {
    selectProps: {},
    label: "车牌颜色",
    propName: "plateType",
    options: plateType,
    placeholder: "请选择车牌颜色",
  },
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    options: carTypeList,
    placeholder: "请选择车辆类型",
  },
  {
    selectProps: {},
    label: "车辆性质",
    propName: "carProperties",
    options: carPropertiesList,
    placeholder: "请选择车辆性质",
  },
  {
    selectProps: {},
    label: "月票车辆",
    propName: "isMonthCar",
    options: bankDefault,
    placeholder: "请选择月票车辆",
  },
]);
const tableData = ref([] as MCarDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await VipMonthCarList<MCarDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}
function searchChange(searchParams: object) {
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
    <cu-action :form-items="searchFiled" @search="searchChange"> </cu-action>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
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
