<script lang="ts" setup>
import { ref, onMounted, reactive } from "vue";
import { settTransDate, Download } from "@/api/summery/index"; //接口
import { SettTransDataFace } from "@/interface/summery";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";
import { shopList } from "@/api/merchant/shop"; //门店接口
import { message, Modal } from "@/utils/ui";

const txnSearchDate = datetool.dayRange(-7, "day");
const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "交易日期",
    propName: "transDate",
    width: "160px",
  },
  {
    label: "门店",
    propName: "shopName",
    propCode: "shopNo",
    width: "200px",
  },
  {
    label: "交易总金额",
    propName: "txnAmtSum",
    precision: 2,
  },
  {
    label: "交易总笔数",
    propName: "txnCntSum",
  },
  {
    label: "支付宝总金额",
    propName: "aliPatAmt",
    precision: 2,
  },
  {
    label: "微信总金额",
    propName: "wxPatAmt",
    precision: 2,
  },
  {
    label: "云闪付总金额",
    propName: "ysfPatAmt",
    precision: 2,
  },
  {
    label: "数币总金额",
    propName: "sbPatAmt",
    precision: 2,
  },
  {
    label: "优惠券总金额",
    propName: "couPatAmt",
    precision: 2,
  },
  {
    label: "活动总金额",
    propName: "hdPatAmt",
    precision: 2,
  },
  {
    label: "预付卡总金额",
    propName: "yfkPatAmt",
    precision: 2,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    onSelect: searchMerNo,
  },
  {
    selectProps: {},
    label: "门店",
    propName: "shopNo",
    placeholder: "请填写门店",
    remoteMethod: searchShopData,
  },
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
    defaultValue: txnSearchDate,
  },
]);
const payTypeCols = refdata.columnsRef([
  {
    label: "交易总金额",
    propName: "txnAmtSum",
  },
  {
    label: "交易总笔数",
    propName: "txnCntSum",
  },
  {
    label: "支付宝总金额",
    propName: "aliPatAmt",
  },
  {
    label: "微信总金额",
    propName: "wxPatAmt",
  },
  {
    label: "云闪付总金额",
    propName: "ysfPatAmt",
  },
  {
    label: "数币总金额",
    propName: "sbPatAmt",
  },
  {
    label: "优惠券总金额",
    propName: "couPatAmt",
  },
  {
    label: "活动总金额",
    propName: "hdPatAmt",
  },
  {
    label: "预付卡总金额",
    propName: "yfkPatAmt",
  },
]);
const actSearchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as SettTransDataFace[]);
const mapData = ref([] as any);
let search = ref({} as { [key: string]: any });
const searchOrgCode = ref("");

function searchMerNo(e: string) {
  searchOrgCode.value = e;
  searchShopData();
}

async function searchShopData(query?: string) {
  const options = await shopList(
    { orgCode: searchOrgCode.value, shopName: query },
    { page: 1, pageSize: 20 }
  );
  actSearchItems.shopNo.options = options.rows.map((item: any) => {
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
  let data = await settTransDate<SettTransDataFace>(search.value, params);
  tableData.value = data.paged.rows;
  mapData.value = data.tOrderSettVos;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: SettTransDataFace) {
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
  Download("/xls/settTransDate", search.value, "门店汇总").then(() => {
    message.success("导出成功");
  });
}

let print = reactive({
  id: "printCar", //绑定打印区域id
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      @reset="searchReset"
      name="statisticsOrder:settTransDate"
    >
      <cu-button v-print="print" type="primary">打印</cu-button>
      <cu-button size="small" type="primary" @click="putOut">导出</cu-button>
    </cu-action>
    <div id="printCar" class="print">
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
  </div>
</template>

<style media="print" lang="less">
@page {
  size: auto;
  margin: 3mm;
}
@media print {
  html {
    background-color: #ffffff;
    height: auto;
    margin: 0px;
  }

  body {
    border: solid 1px #ffffff;
    margin: 10mm 15mm 10mm 15mm;
  }
  table {
    table-layout: auto !important;
  }

  .el-table__header-wrapper .el-table__header {
    width: 100% !important;
    border: solid 1px #f2f2f2;
  }
  .el-table__body-wrapper .el-table__body {
    width: 100% !important;
  }
  #pagetable table {
    table-layout: fixed !important;
  }
}
</style>
<style lang="less" scoped>
.action-btn {
  margin-right: 10px;

  &:last-child {
    margin-right: 0px;
  }
}
</style>
