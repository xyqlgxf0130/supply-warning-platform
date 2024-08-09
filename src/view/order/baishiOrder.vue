<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { baishiList } from "@/api/order/baishi";
import { BaishiOrderFace } from "@/interface/order";
import { custFlags } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import { useRouter } from "vue-router";

const loading = ref(false);
const router = useRouter();
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(0);

const tableCols = refdata.columnsRef([
  {
    label: "部门",
    propName: "orgName",
    propCode: "orgCode",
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
    width: "200px",
  },
  {
    label: "客户名称",
    propName: "customerName",
    width: "150px",
  },
  {
    label: "查询标识",
    propName: "custFlag",
    options: custFlags,
    width: "130px",
  },
  {
    label: "已支付金额",
    propName: "payAmt",
    width: "150px",
    precision: 2,
  },
  {
    label: "实际已支付金额",
    propName: "txnAmt",
    width: "150px",
    precision: 2,
  },
  // {
  //   label: "城市",
  //   propName: "cTdm",
  //   width: "150px",
  // },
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
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "时间",
    propName: "timeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "时间",
  },
]);

const tableData = ref([] as BaishiOrderFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  tableData.value = [];
  let data = await baishiList<BaishiOrderFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: BaishiOrderFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
    if (!seach.value.timeRange) {
      delete seach.value.startTime;
      delete seach.value.endTime;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function detail(row: BaishiOrderFace) {
  router.push({
    path: "/orders",
    query: {
      transOrderId: row.id,
    },
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="baishi:query"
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
      actionWidth="120px"
    >
      <template #action="{ scope }">
        <cu-button
          @click="detail(scope)"
          label="明细"
          name="baishiOrder:detail"
          iconName="detail"
          color="blue"
        >
        </cu-button>
      </template>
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
