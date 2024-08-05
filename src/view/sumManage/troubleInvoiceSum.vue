<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { queryInvoiceTransSum } from "@/api/summery/index"; //接口
import { TroubleInvocieDataFace } from "@/interface/summery";
import { refdata } from "@/hooks/refdata";
import jsonTool from "@/utils/jsonTool";
import { troubletransTypes } from "@/api/cfg";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "300px",
  },
  {
    label: "交易时间",
    propName: "txnDate",
  },
  {
    label: "交易类型",
    propName: "transType",
    options: troubletransTypes,
    width: "120px",
  },
  {
    label: "开票金额",
    propName: "txnAmtSum",
    precision: 2,
  },
  {
    label: "开票笔数",
    propName: "txnCnt",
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
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "交易时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "交易时间",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "transType",
    options: troubletransTypes,
    placeholder: "请选择交易类型",
  },
]);

const tableData = ref([] as TroubleInvocieDataFace[]);
let search = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await queryInvoiceTransSum<TroubleInvocieDataFace>(
    search.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: TroubleInvocieDataFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.txntimeRange) {
      delete search.value.startTime;
      delete search.value.endTime;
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
      name="invoice:queryInvoiceTransSum"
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
