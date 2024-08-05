<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { orderTypes, payTypes, txnStatus } from "@/api/cfg";
import {
  orderPreList,
  addPre,
  editPre,
  refundPre,
  refundAudit,
  Download,
  getOrgUsers,
  queryOrderPre,
} from "@/api/order/orderPre";
import { OrderPreFace } from "@/interface/order";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";
import { useRouter } from "vue-router";
const txnSearchDate = datetool.dayRange(-7);

const loading = ref(false);
const isShow = ref(false);
const dlgVisible = ref(false);
const qrVisible = ref(false);
const qrUrl = ref("");
const router = useRouter();
const pageOptions = refdata.pageOptions();
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    onSelect: getUserList,
  },
  {
    selectProps: {},
    label: "用户姓名",
    propName: "userName",
    placeholder: "请选择用户姓名",
  },
  {
    selectProps: {},
    label: "订单类型",
    propName: "orderType",
    options: orderTypes,
    placeholder: "请选择订单类型",
  },
  {
    selectProps: {},
    label: "支付状态",
    propName: "status",
    options: txnStatus,
    placeholder: "请选择支付状态",
  },
  {
    datePicker: {
      isRange: true,
      showTime: false,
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
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "230px",
  },
  {
    label: "用户",
    propName: "userName",
    propCode: "realName",
    width: "300px",
  },
  {
    label: "订单类型",
    propName: "orderType",
    options: orderTypes,
    width: "100px",
  },
  {
    label: "金额",
    propName: "amount",
    width: "120px",
  },
  {
    label: "手续费",
    propName: "fee",
  },
  {
    label: "支付方式",
    propName: "payType",
    options: payTypes,
  },
  {
    label: "支付订单号",
    propName: "merOrderNoPay",
    width: "200px",
    copy: true,
  },
  {
    label: "支付状态",
    propName: "status",
    options: txnStatus,
    width: "90px",
  },
  {
    label: "创建人",
    propName: "crtName",
    width: "130px",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width: "180px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    numberProps: {
      min: 0,
      step: 0.01,
      precision: 2,
    },
    label: "金额",
    propName: "amount",
    placeholder: "请输入金额",
    rules: [
      {
        required: true,
        message: "请输入金额",
      },
    ],
    span: 12,
  },
]);
const refundData = refdata.itemsRef([
  {
    numberProps: {
      min: 0,
      step: 0.01,
      precision: 2,
    },
    label: "金额",
    propName: "amount",
    placeholder: "请输入金额",
    rules: [
      {
        required: true,
        message: "请输入金额",
      },
    ],
    span: 12,
  },
]);
const auditData = refdata.itemsRef([
  {
    inputProps: {},
    label: "退款备注",
    propName: "memo",
    placeholder: "请输入退款备注",
  },
]);

const tableData = ref([] as OrderPreFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const refundForm = ref<null | HTMLFormElement>(null);
const auditForm = ref<null | HTMLFormElement>(null);
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const form = refdata.formOper();

// 获取用户列表
async function getUserList(value: string) {
  const userOptions: any = await getOrgUsers({ orgCode: value });
  searchItems.userName.options = userOptions.map((item: any) => {
    return {
      label: item.loginName + " - " + item.realName,
      value: item.loginName,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await orderPreList<OrderPreFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: OrderPreFace) {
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

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: OrderPreFace) {
  let { id, amount } = row;

  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, amount });
    }
  });
  // editFormItems.id.disabled = true;
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
  qrVisible.value = false;
  qrUrl.value = "";
  isAudit.value = false;
}

function editFormChange(queryParams: OrderPreFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addPre(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPre(params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function showQr(row: OrderPreFace) {
  qrUrl.value = row.qrCode;
  // https://fqqtest.woyeepay.com/spay/#/merOrderNo=id
  qrVisible.value = true;
}

function refund(row: OrderPreFace) {
  let { id, amount } = row;
  isShow.value = true;
  nextTick(() => {
    if (refundForm.value) {
      refundForm.value.setFormVal({ id, amount });
    }
  });
}

function refundOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (refundForm.value) {
    refundForm.value.submitForm(refundFormChange);
  }
}
function refundCancel() {
  if (refundForm.value) {
    refundForm.value.resetForm();
  }
  isShow.value = false;
}

function refundFormChange(queryParams: OrderPreFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams);
  refundPre(params).then((res) => {
    isShow.value = false;
    message.success("退款申请成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

const isAudit = ref(false);
const AuditForm = ref({});
function examine(row: OrderPreFace) {
  let { id } = row;
  isAudit.value = true;
  nextTick(() => {
    if (auditForm.value) {
      auditForm.value.setFormVal({ id });
    }
  });
}
// 退款审核通过
function auditOk(e: HTMLElement) {
  AuditForm.value = {
    auditStatus: "S",
  };
  if (auditForm.value) {
    auditForm.value.submitForm(auditFormChange);
  }
}

// 退款审核不通过
function auditCancel() {
  AuditForm.value = {
    auditStatus: "E",
  };
  if (auditForm.value) {
    auditForm.value.submitForm(auditFormChange);
  }
}

// 审核通过/不通过提交
function auditFormChange(queryParams: OrderPreFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, AuditForm.value);
  // console.log('shenhe-params', params)
  refundAudit(params).then((res) => {
    isAudit.value = false;
    message.success("操作成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function detail(row: OrderPreFace) {
  router.push({
    path: "/orders",
    query: {
      merOrderNoPay: row.merOrderNoPay,
    },
  });
}

// 导出
function putOut() {
  Download("/xls/queryOrderPreXls", search.value, "预下单").then(() => {
    message.success("导出成功");
  });
}

// 查询操作
function searchAct(row: OrderPreFace) {
  let params = {
    id: row.id,
    orgCode: row.orgCode,
  };
  queryOrderPre(params).then((res) => {
    message.success("查询成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

const buttons = [
  {
    name: "orderPre:queryOrderPre",
    label: "查询",
    onClick: searchAct,
    iconName: "search",
    visible: (scope: OrderPreFace) => {
      return scope.status == "T";
    },
  },
  {
    name: "orderPre:qrcode",
    label: "二维码",
    onClick: showQr,
    iconName: "qrcode",
    visible: (scope: OrderPreFace) => {
      return scope.status == "T" && scope.orderType == "02";
    },
  },
  {
    name: "orderPre:detail",
    label: "支付明细",
    onClick: detail,
    iconName: "detail",
    visible: (scope: OrderPreFace) => {
      return scope.status == "S";
    },
  },
  {
    name: "orderP:refund",
    label: "退款申请",
    onClick: refund,
    iconName: "refund",
    visible: (scope: OrderPreFace) => {
      return scope.status == "S" && scope.orderType == "02";
    },
  },
  {
    name: "orderPre:examine",
    label: "退款审核",
    onClick: examine,
    iconName: "examine",
    visible: (scope: OrderPreFace) => {
      return scope.status == "T" && scope.orderType == "03";
    },
  },
  {
    name: "orderPre:edit",
    label: "修改金额",
    onClick: edit,
    iconName: "edit",
    visible: (scope: OrderPreFace) => {
      return scope.status == "T" && scope.orderType == "02";
    },
  },
];
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      :showCount="15"
      name="orderPre:query"
    >
      <cu-button name="orderPre:add" type="primary" @click="add">
        收款金额
      </cu-button>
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
    <cu-dialog
      width="600px"
      :title="form.operType ? '收款金额' : '修改'"
      :visible="dlgVisible"
      :okName="form.operType ? 'orderPre:addPre' : 'orderPre:editPre'"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
    </cu-dialog>
    <cu-dialog
      width="600px"
      title="退款申请"
      :visible="isShow"
      okName="orderPre:refund"
      @ok="refundOk"
      @cancel="refundCancel"
    >
      <cu-form :form-items="refundData" ref="refundForm" :span="24"> </cu-form>
    </cu-dialog>
    <cu-dialog
      width="600px"
      title="退款审核"
      :visible="isAudit"
      okText="审核通过"
      slotFunText="审核不通过"
      cancelText=""
      @ok="auditOk"
      @cancel="handleCancel"
      @slotFun="auditCancel"
      okName="orderPre:refundAudit"
      slotName="orderPre:refundAudit"
    >
      <cu-form :form-items="auditData" ref="auditForm" :span="24"> </cu-form>
    </cu-dialog>
    <cu-dialog
      title="二维码图片"
      :visible="qrVisible"
      @cancel="handleCancel"
      @ok="handleCancel"
      width="380px"
    >
      <qrImg :code="qrUrl"></qrImg>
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
