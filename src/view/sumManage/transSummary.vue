<script lang="ts" setup>
import { ref, onMounted, reactive } from "vue";
import { queryTransSum, Download } from "@/api/summery/index"; //接口
import { TransSumDataFace } from "@/interface/summery";
import { refdata } from "@/hooks/refdata";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "交易日期",
    propName: "transDate",
  },
  {
    label: "充值总金额",
    propName: "chargeSum",
  },
  {
    label: "栖霞消费金额",
    propName: "qxSaleAmt",
  },
  {
    label: "主线消费金额",
    propName: "zxSaleAmt",
  },
  {
    label: "方山消费金额",
    propName: "fsSaleAmt",
  },
  {
    label: "总计消费金额",
    propName: "saleSum",
  },
  {
    label: "公务卡消费金额",
    propName: "gwSaleAmt",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isMonth: "month",
    },
    label: "交易时间",
    propName: "crtTime",
    placeholder: "交易时间",
  },
]);
const payTypeCols = refdata.columnsRef([
  {
    label: "钱包总余额",
    propName: "accSum",
    precision: 2,
  },
]);

const tableData = ref([] as TransSumDataFace[]);
let search = ref({} as { [key: string]: any });
let mapData: any = reactive({
  accSum: "",
});

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await queryTransSum<TransSumDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  mapData.accSum = data.rows[0].accSum;
  loading.value = false;
}

function searchChange(searchParams: TransSumDataFace) {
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

function searchReset() {
  search.value = {};
}

// 导出
function putOut() {
  Download("/xls/exportTransSum", search.value, "交易汇总").then(() => {
    message.success("导出成功");
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      @reset="searchReset"
      name="trans:querySum"
    >
      <cu-button
        size="small"
        type="primary"
        name="transSum:export"
        @click="putOut"
        >导出</cu-button
      >
    </cu-action>
    <cu-card :items="payTypeCols" :data-list="mapData"></cu-card>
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
