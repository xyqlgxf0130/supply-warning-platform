<script lang="ts" setup>
import { ref } from "vue";
import { queryInvoiceTrans } from "@/api/order/invoiceOrder";
import { troubleInvoiceFace } from "@/interface/order";
import { troubletransTypes, invoiceFlags, billStatuss } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";
import {
  getInvoiceHeader,
  invoiceOpen,
  invoiceQuery,
  invoiceOpenRetry,
  redSave,
  redSaveQuery,
  redConfirm,
  redCancel,
  red,
  elecRed,
} from "@/api/invoice/invoice";
import { invoiceHeader } from "@/interface/invoice";
import { message, Modal } from "@/utils/ui";

const txnSearchDate = datetool.dayRange(0);
const loading = ref(false);
const invoiceVisible = ref(false);
const picVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "260px",
  },
  {
    label: "企业",
    propName: "companyName",
    propCode: "companyNo",
    width: "230px",
  },
  {
    label: "交易类型",
    propName: "transType",
    options: troubletransTypes,
    width: "120px",
  },
  {
    label: "发票订单号",
    propName: "transId",
    width: "200px",
  },
  {
    label: "交易订单号",
    propName: "merOrderNo",
    width: "200px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "联系方式",
    propName: "mobilePhone",
    width: "120px",
  },
  {
    label: "开票状态",
    propName: "invoiceFlag",
    options: invoiceFlags,
    width: "120px",
  },
  {
    label: "发票号码",
    propName: "invoiceNo",
    width: "200px",
  },
  {
    label: "发票流水号",
    propName: "invoiceId",
    width: "200px",
  },
  {
    label: "发票图片",
    propName: "invoiceImg",
    imageProps: true, //是否是图片
    preview: true, // 图片是否预览
    width: "260px",
  },
  // {
  //   label: "发票地址",
  //   propName: "invoiceUrl",
  //   width: "260px",
  //   copy: true,
  // },
  {
    label: "发票抬头id",
    propName: "headId",
    width: "200px",
  },
  {
    label: "错误信息",
    propName: "invoiceFailMsg",
    width: "200px",
  },
  // {
  //   label: "发票代码",
  //   propName: "invoiceCode",
  //   width: "200px",
  // },
  {
    label: "红字确认单编号",
    propName: "billNo",
    width: "200px",
  },
  {
    label: "红字确认单uuid",
    propName: "billUuid",
    width: "200px",
  },
  {
    label: "红字确认单状态",
    propName: "billStatus",
    options: billStatuss,
    width: "140px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "160px",
  },
  // {
  //   label: "更新人",
  //   propName: "updName",
  //   width: "100px",
  // },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    propName: "orgCode",
    placeholder: "请选择机构",
    orgSelect: {},
  },
  {
    inputProps: {},
    label: "联系方式",
    propName: "mobilePhone",
    placeholder: "请填写联系方式",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "transType",
    options: troubletransTypes,
    placeholder: "请选择交易类型",
  },
  {
    selectProps: {},
    label: "开票状态",
    propName: "invoiceFlag",
    options: invoiceFlags,
    placeholder: "请选择开票状态",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "交易时间",
    propName: "reqTime",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "交易时间",
  },
]);
const invoiceData = refdata.itemsRef([
  {
    selectProps: {},
    label: "发票抬头",
    propName: "invoiceId",
    placeholder: "请填写发票抬头",
    span: 24,
    rules: [
      {
        required: true,
        message: "请填写发票抬头",
      },
    ],
  },
]);

const tableData = ref([] as troubleInvoiceFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const invoiceFormItem = jsonTool.arrayToJson(invoiceData.value, "propName");
const invoiceForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await queryInvoiceTrans<troubleInvoiceFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

// 开票
function handleInvoiceOpen(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  form.value.orgCode = orgCode;
  form.value.merOrderNo = merOrderNo;
  invoiceVisible.value = true;
  invoiceHeaderList(orgCode);
}
// 发票抬头列表
async function invoiceHeaderList(orgCode: string) {
  const options = await getInvoiceHeader<invoiceHeader>(
    { orgCode: orgCode },
    { page: 1, pageSize: 99 }
  );
  let invoiceIdItem = invoiceFormItem.invoiceId;
  invoiceIdItem.options = options.rows.map((item: any) => {
    return {
      label: item.buyerName,
      value: item.id,
    };
  });
}

function handleInvoiceOk(e: HTMLElement) {
  if (invoiceForm.value) {
    invoiceForm.value.submitForm(onFormInvoiceChange);
  }
}

function onFormInvoiceChange(queryParams: any) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  invoiceOpen(params).then((res) => {
    message.success("开票成功");
    invoiceVisible.value = false;
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function handleCancel() {
  if (invoiceForm.value) {
    invoiceForm.value.resetForm();
  }
  invoiceVisible.value = false;
  picVisible.value = false;
}

// 开票查询
function searchInvoice(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo, invoiceLine } = row;
  let params = {
    orgCode,
    merOrderNo,
    invoiceLine,
  };
  invoiceQuery(params).then((res) => {
    message.success("查询成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

// 开票重试
function handleOpenRetry(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  invoiceOpenRetry(params).then((res) => {
    message.success("开票成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

// 开票预览
const invoiceImg = ref("");
const invoiceUrl = ref("");
function handleInvoiceLook(row: troubleInvoiceFace) {
  picVisible.value = true;
  invoiceImg.value = row.invoiceImg;
  invoiceUrl.value = row.invoiceUrl;
}

// 下载
function handleDownload() {
  window.location.href = invoiceUrl.value;
}

// 红票申请
function redApplication(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  redSave(params).then((res) => {
    message.success("申请成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

// 电票红冲
function elecRedApplication(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  elecRed(params).then((res) => {
    message.success("申请成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function redSearch(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  redSaveQuery(params).then((res) => {
    message.success("查询成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function redConfirms(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  redConfirm(params).then((res) => {
    message.success("确认成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function redCancels(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  redCancel(params).then((res) => {
    message.success("取消成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function reds(row: troubleInvoiceFace) {
  let { orgCode, merOrderNo } = row;
  let params = {
    orgCode,
    merOrderNo,
  };
  red(params).then((res) => {
    message.success("红冲开票成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

const buttons = [
  // {
  //   name: "troubleInvoice:open",
  //   label: "开  票",
  //   onClick: handleInvoiceOpen,
  //   color: "blue",
  //   iconName: "invoicing",
  //   visible: (scope: troubleInvoiceFace) => {
  //     return scope.invoiceFlag == "0" || scope.invoiceFlag == null;
  //   },
  // },
  {
    name: "troubleInvoice:search",
    label: "开票查询",
    onClick: searchInvoice,
    color: "blue",
    iconName: "invoice2",
    visible: (scope: troubleInvoiceFace) => {
      return (
        scope.invoiceFlag == "1" ||
        scope.invoiceFlag == "5" ||
        scope.transType == "redfast"
      );
    },
  },
  {
    name: "troubleInvoice:openRetry",
    label: "开票重试",
    onClick: handleOpenRetry,
    color: "red",
    iconName: "invoice1",
    visible: (scope: troubleInvoiceFace) => {
      return scope.invoiceFlag == "3" || scope.invoiceFlag == "4";
    },
  },
  {
    name: "troubleInvoice:invoiceLook",
    label: "票据预览",
    onClick: handleInvoiceLook,
    color: "green",
    iconName: "invoice2",
    visible: (scope: troubleInvoiceFace) => {
      return scope.invoiceFlag == "2";
    },
  },
  {
    name: "troubleInvoice:elecRed",
    label: "电票红冲",
    onClick: elecRedApplication,
    color: "red",
    iconName: "red",
    visible: (scope: troubleInvoiceFace) => {
      return scope.invoiceLine == "p";
    },
  },
  {
    name: "troubleInvoice:redApplication",
    label: "红冲申请",
    onClick: redApplication,
    color: "red",
    iconName: "red",
    visible: (scope: troubleInvoiceFace) => {
      return scope.transType == "open" && scope.invoiceLine == "pc";
    },
  },
  {
    name: "troubleInvoice:redSearch",
    label: "红冲申请查询",
    onClick: redSearch,
    color: "red",
    iconName: "red",
    visible: (scope: troubleInvoiceFace) => {
      return scope.transType == "red" && scope.invoiceLine == "pc";
    },
  },
  {
    name: "troubleInvoice:reds",
    label: "红冲开票",
    onClick: reds,
    color: "red",
    iconName: "red",
    visible: (scope: troubleInvoiceFace) => {
      return (
        scope.transType == "red" &&
        scope.billStatus == "01" &&
        scope.invoiceLine == "pc"
      );
    },
  },
  {
    name: "troubleInvoice:redConfirm",
    label: "红冲确认",
    onClick: redConfirms,
    color: "red",
    iconName: "red",
    visible: (scope: troubleInvoiceFace) => {
      return (
        scope.transType == "red" &&
        scope.invoiceLine == "pc" &&
        (scope.billStatus == "02" || scope.billStatus == "03")
      );
    },
  },
  {
    name: "troubleInvoice:redCancel",
    label: "红冲取消",
    onClick: redCancels,
    color: "red",
    iconName: "red",
    visible: (scope: troubleInvoiceFace) => {
      return (
        scope.transType == "red" &&
        scope.invoiceLine == "pc" &&
        (scope.billStatus == "02" || scope.billStatus == "03")
      );
    },
  },
];
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange"> </cu-action>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
      actionWidth="120px"
    >
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>

    <!-- 开票 -->
    <cu-dialog
      title="开票"
      :visible="invoiceVisible"
      @ok="handleInvoiceOk"
      @cancel="handleCancel"
      width="500px"
    >
      <cu-form
        :form-items="invoiceData"
        ref="invoiceForm"
        :span="24"
        labelWidth="150px"
        btnHidden
      ></cu-form>
    </cu-dialog>

    <!-- 开票预览 -->
    <cu-dialog
      title="票据预览"
      :visible="picVisible"
      @ok="handleDownload"
      @cancel="handleCancel"
      okText="下载"
      width="800px"
    >
      <cu-image
        :src="invoiceImg"
        :preview="true"
        width="700px"
        height="500px"
      ></cu-image>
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
