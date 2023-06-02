<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { orderTypes, payTypes, txnStatus } from "@/api/cfg";
import {
  orderList,
  getMerOrder,
  orderCols,
  statisticss,
} from "@/api/order/order";
import { orderFace, OrderLookupFace } from "@/interface/order";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import refundForm from "./refund.vue";
import datetool from "@/utils/dateTool";
const txnSearchDate = datetool.dayRange(-7);
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const searchFiled = refdata.itemsRef([
  {
    label: "基础筛选",
    titleProps: {},
    propName: "title",
  },
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "交易时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "交易时间",
  },
  {
    inputProps: {},
    label: "商户编号",
    propName: "merNo",
    placeholder: "请填写商户编号",
  },
  {
    selectProps: {},
    label: "站点编号",
    propName: "shopNo",
    placeholder: "请选择",
  },
  {
    inputProps: {},
    label: "车牌号",
    propName: "carPlate",
    placeholder: "请填写车牌号",
  },
  {
    label: "订单筛选",
    titleProps: {},
    propName: "title",
  },
  {
    inputProps: {},
    label: "商户订单",
    propName: "merOrderNo",
    placeholder: "请填写商户订单",
  },
  {
    inputProps: {},
    label: "平台商户订单",
    propName: "txnOrderNo",
    placeholder: "请填写平台商户订单",
  },
  {
    selectProps: {},
    propName: "orderType",
    options: orderTypes,
    placeholder: "请选择订单类型",
  },
  {
    selectProps: {},
    propName: "payType",
    options: payTypes,
    placeholder: "请选择支付类型",
  },
  {
    selectProps: {},
    propName: "status",
    options: txnStatus,
    placeholder: "请选择支付状态",
  },
  {
    inputProps: {},
    label: "银行订单",
    propName: "platOrderNo",
    placeholder: "请填写平银行订单",
  },
  {
    label: "会员筛选",
    titleProps: {},
    propName: "title",
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员号",
  },
  // {
  //   inputProps: {},
  //   label: "pos编号",
  //   propName: "posNo",
  //   placeholder: "请填写pos编号",
  // },
  // {
  //   inputProps: {},
  //   label: "操作员",
  //   propName: "posTeller",
  //   placeholder: "请填写操作员",
  // },
]);

const tableCols = refdata.columnsRef(orderCols);
const tableData = ref([] as orderFace[]);
let seach = ref({} as { [key: string]: any });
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
  tableData.value = [];
  let data = await orderList<orderFace>(seach.value, params);
  tableCols.value = refdata.filterCols(orderCols, data.showCol);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: orderFace) {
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

async function handleLookup(row: orderFace) {
  let { merOrderNo, orgCode } = row;
  let data: OrderLookupFace = {
    merOrderNo,
    orgCode,
  };
  let dataList = await getMerOrder(data);
  message.success("查询成功");
  getTableData();
}

const refundRef = ref();
async function handleRefund(row: orderFace) {
  refundRef.value?.handleRefund(row, false);
}
//退款申请
async function handleRefundApp(row: orderFace) {
  refundRef.value?.handleRefund(row, true);
}

const buttons = [
  //
  {
    name: "order:apply",
    label: "退款申请",
    onClick: handleRefundApp,
    iconName: "refund",
    visible: (scope: orderFace) => {
      return scope.status == "S" && scope.orderType !== "03";
    },
  },
  {
    name: "order:refund",
    label: "退  款",
    onClick: handleRefund,
    color: "orange",
    iconName: "refund",
    visible: (scope: orderFace) => {
      return scope.status == "S" && scope.orderType !== "03";
    },
  },
  {
    name: "order:query",
    label: "查  询",
    onClick: handleLookup,
    color: "blue",
    iconName: "search",
    visible: (scope: orderFace) => {
      return scope.status == "T" || scope.status == "N" ? true : false;
    },
  },
];

function statistics() {
  let params = {
    shopNo: seach.value.shopNo,
    startTime: seach.value.startTime,
    endTime: seach.value.endTime,
  };
  statisticss(params).then((res) => {
    message.success("汇总成功");
  });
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
      :showCount="15"
    >
      <cu-button type="primary" @click="statistics"> 汇总 </cu-button>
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
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>

    <refund-form ref="refundRef"></refund-form>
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
