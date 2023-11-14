<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { orderTypes, payTypes, txnStatus } from "@/api/cfg";
import {
  orderList,
  getMerOrder,
  orderCols,
  statisticss,
  Download,
} from "@/api/order/order";
import { orderFace, OrderLookupFace } from "@/interface/order";
import { posInfoList } from "@/api/merchant/posInfo";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace, posInfoDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import refundForm from "./refund.vue";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";
const txnSearchDate = datetool.dayRange(-7);

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const searchFiled = refdata.itemsRef([
  {
    label: "基础筛选",
    titleProps: {},
    propName: "title",
    onChange: getOrgValue,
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
    placeholder: "请填写完整商户编号",
  },
  {
    selectProps: {},
    label: "站点编号",
    propName: "shopNo",
    placeholder: "请选择",
    remoteMethod: searchShop,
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
    inputProps: {},
    label: "交易流水",
    propName: "otherOrderNo",
    placeholder: "请填写交易流水",
  },
  {
    inputProps: {},
    label: "操作员号",
    propName: "posTeller",
    placeholder: "请填写操作员号",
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

const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "站点",
    propName: "shopNo",
    placeholder: "请选择站点",
    rules: [
      {
        required: true,
        message: "请选择站点",
      },
    ],
    span: 24,
    remoteMethod: fieldShop,
    onChange: getPos,
  },
  {
    selectProps: {},
    label: "终端",
    propName: "posNo",
    placeholder: "请选择终端",
    rules: [
      {
        required: true,
        message: "请选择终端",
      },
    ],
    span: 24,
  },
  {
    datePicker: {
      // isRange: true,
      // showTime: true,
    },
    label: "交易时间",
    propName: "transDate",
    placeholder: "交易时间",
    rules: [
      {
        required: true,
        message: "请选择交易时间",
      },
    ],
    span: 24,
  },
]);

const tableCols = refdata.columnsRef(orderCols);
const tableData = ref([] as orderFace[]);
let seach = ref({} as { [key: string]: any });
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const editForm = ref<null | HTMLFormElement>(null);
const orgValue = ref("");

function getOrgValue(e: string) {
  orgValue.value = e;
  searchShop();
}

async function searchShop(value?: string) {
  const mchPayOptions = await shopList<ShopDataFace>(
    { queryParam: value, orgCode: orgValue.value },
    { page: 1, pageSize: 10 }
  );
  searchItems.shopNo.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
}

async function fieldShop(value: string) {
  if (value != "") {
    const mchPayOptions = await shopList<ShopDataFace>(
      { queryParam: value },
      { page: 1, pageSize: 10 }
    );
    actFormItems.shopNo.options = mchPayOptions.rows.map((item) => {
      return {
        label: item.shopName,
        value: item.shopNo,
      };
    });
  }
}

async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 10 }
  );
  actFormItems.shopNo.options = searchItems.shopNo.options =
    mchPayOptions.rows.map((item) => {
      return {
        label: item.shopName,
        value: item.shopNo,
      };
    });
}

async function getPos(value: string) {
  if (value != "") {
    const posOptions = await posInfoList<posInfoDataFace>(
      { shopNo: value },
      { page: 1, pageSize: 99 }
    );
    actFormItems.posNo.options = posOptions.rows.map((item) => {
      return {
        label: item.posName + "/" + item.posNo,
        value: item.posNo,
      };
    });
  }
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
  fieldData.value.forEach((item) => {
    switch (item.propName) {
      case "posNo":
        item.options = [];
        break;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = true;
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(onFormListChange);
  }
}

function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
}

function onFormListChange(queryParams: any) {
  if (!queryParams) {
    return;
  }
  let params = {
    shopNo: queryParams.shopNo,
    transDate: queryParams.transDate,
    posNo: queryParams.posNo,
  };
  statisticss(params).then((res) => {
    message.success("汇总成功");
    dlgVisible.value = false;
  });
}

// 导出
function putOut() {
  Download("/xls/order", seach.value, "当日交易").then(() => {
    message.success("导出成功");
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
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>

    <refund-form ref="refundRef"></refund-form>

    <cu-dialog
      title="汇总"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      width="500px"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
        btnHidden
      >
      </cu-form>
    </cu-dialog>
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
