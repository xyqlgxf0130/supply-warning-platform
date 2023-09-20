<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { queryByPosNo, Download } from "@/api/summery/index"; //接口
import { PosNoDataFace } from "@/interface/summery";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "交易日期",
    propName: "transDate",
    width: "200px",
  },
  {
    label: "站点",
    propName: "shopNo",
    propCode: "shopName",
    width: "250px",
  },
  {
    label: "pos",
    propName: "posNo",
    propCode: "posName",
    width: "250px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    width: "200px",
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
    label: "pos名称",
    propName: "posName",
    placeholder: "请填写pos名称",
  },
  {
    inputProps: {},
    label: "pos号",
    propName: "posNo",
    placeholder: "请填写pos号",
  },
]);

const tableData = ref([] as PosNoDataFace[]);
let search = ref({} as { [key: string]: any });
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");

async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  searchItems.shopNo.options = mchPayOptions.rows.map((item) => {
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
  let data = await queryByPosNo<PosNoDataFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: PosNoDataFace) {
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
  Download("/xls/exportPosNo", search.value, "站点终端汇总").then(
    () => {
      message.success("导出成功");
    }
  );
}

onMounted(() => {
  getshopData();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      @reset="searchReset"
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
