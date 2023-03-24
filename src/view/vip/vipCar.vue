<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { vipCarList } from "@/api/vip/vipCar";
import { vipCarFace } from "@/interface/vip";
import { plateType, carType } from "@/api/cfg";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "会员号",
    propName: "vipNo",
    width: "200px",
  },
  {
    label: "车辆品牌",
    propName: "carBrand",
    width: "200px",
  },
  {
    label: "车牌号",
    propName: "plateNo",
    width: "200px",
  },
  {
    label: "车辆类型",
    propName: "carType",
    options: carType,
  },
  {
    label: "车牌类型",
    propName: "plateType",
    options: plateType,
  },
  {
    label: "开始日期",
    propName: "startDate",
  },
  {
    label: "结束日期",
    propName: "endDate",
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
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    options: carType,
    placeholder: "请选择车辆类型",
  },
  {
    selectProps: {},
    label: "车牌类型",
    propName: "plateType",
    options: plateType,
    placeholder: "请选择车牌类型",
  },
]);

const tableData = ref([] as vipCarFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipCarList<vipCarFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipCarFace) {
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
