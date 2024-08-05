<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { countByPosTellerAndShiftNo, Download } from "@/api/summery/index"; //接口
import { TellerShiftNoDataFace } from "@/interface/summery";
import { queryShopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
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
    label: "站点",
    propName: "shopNo",
    propCode: "shopName",
    width: "300px",
  },
  {
    label: "操作人",
    propName: "posTeller",
    propCode: "tellerName",
    width: "300px",
  },
  {
    label: "班次",
    propName: "shiftNo",
    propCode: "shiftName",
    width: "300px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
  },
  {
    label: "交易笔数",
    propName: "txnCnt",
  },
  {
    label: "退款金额",
    propName: "refundAmt",
    precision: 2,
  },
  {
    label: "退款笔数",
    propName: "refundCnt",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "交易日期",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "交易日期",
  },
  {
    selectProps: {},
    label: "站点",
    propName: "shopNo",
    placeholder: "请选择",
  },
  {
    inputProps: {},
    label: "班次号",
    propName: "shiftNo",
    placeholder: "请填写班次号",
  },
  {
    inputProps: {},
    label: "操作人编号",
    propName: "posTeller",
    placeholder: "请填写操作人编号",
  },
]);

const tableData = ref([] as TellerShiftNoDataFace[]);
let search = ref({} as { [key: string]: any });
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");

async function getshopData() {
  const shopOptions: any = await queryShopList();
  searchItems.shopNo.options = shopOptions.map((item: any) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await countByPosTellerAndShiftNo<TellerShiftNoDataFace>(
    search.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: TellerShiftNoDataFace) {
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

onMounted(() => {
  getshopData();
});

// 导出
function putOut() {
  Download("/xls/exportByPosTellerAndShiftNo", search.value, "操作员汇总").then(
    () => {
      message.success("导出成功");
    }
  );
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      @reset="searchReset"
      name="statisticsOrder:countByPosTellerAndShiftNo"
    >
      <cu-button size="small" type="primary" @click="putOut">导出</cu-button>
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
