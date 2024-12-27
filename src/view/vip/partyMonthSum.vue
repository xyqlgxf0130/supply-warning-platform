<script lang="ts" setup>
import { ref } from "vue";
import { partyOrderStatic } from "@/api/vip/partyFeeManage";
import { refdata } from "@/hooks/refdata";
import { jsonTool } from "@/utils/jsonTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "总笔数",
    propName: "totalRecords",
  },
  {
    label: "总金额",
    propName: "totalPayAmt",
    width: "200px",
  },
  {
    label: "党支部",
    propName: "departName",
    width: "200px",
  },
  {
    label: "月份",
    propName: "statisticalDate",
    width: "200px",
  },
  {
    label: "成功支付笔数",
    propName: "totalSuccRecords",
  },
  {
    label: "成功支付金额",
    propName: "totalSuccPayAmt",
  },
  {
    label: "失败支付笔数",
    propName: "totalFailRecords",
  },
  {
    label: "失败支付金额",
    propName: "totalFailPayAmt",
  },
  {
    label: "支付中笔数",
    propName: "totalProcRecords",
  },
  {
    label: "支付中金额",
    propName: "totalProcPayAmt",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "党支部",
    departmentSelect: {},
    propName: "departNo",
    placeholder: "请选择党支部",
  },
  {
    monthPicker: {
      isRange: true,
    },
    label: "收费月份",
    propName: "chooseDate",
    placeholder: "收费月份",
  },
  {
    monthPicker: {
      isRange: true,
    },
    label: "支付月份",
    propName: "chooseTime",
    placeholder: "支付月份",
  },
]);

const tableData = ref([] as any[]);
let search = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  if (search.value.chooseDate) {
    search.value.payDateStart = search.value.chooseDate[0];
    search.value.payDateEnd = search.value.chooseDate[1];
  } else {
    search.value.payDateStart = "";
    search.value.payDateEnd = "";
  }
  if (search.value.chooseTime) {
    search.value.payTimeStart = search.value.chooseTime[0];
    search.value.payTimeEnd = search.value.chooseTime[1];
  } else {
    search.value.payTimeStart = "";
    search.value.payTimeEnd = "";
  }

  let data: any = await partyOrderStatic(jsonTool.trim(search.value), params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: any) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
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
    >
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="120px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
    </cu-table>
  </div>
</template>

<style lang="less" scoped>
</style>
