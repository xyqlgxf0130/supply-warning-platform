<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { orderTypes, payTypes, txnStatus } from "@/api/cfg";
import { orderList, auditOrder, orderCols } from "@/api/order/order";
import { orderFace, OrderAuditFace } from "@/interface/order";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
const txnSearchDate = datetool.dayRange(-7);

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
    inputProps: {},
    label: "站点编号",
    propName: "shopNo",
    placeholder: "请填写站点编号",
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
    placeholder: "请选择付款渠道",
  },
  {
    selectProps: {},
    propName: "status",
    options: txnStatus,
    defaultValue: "V",
    placeholder: "请选择支付状态",
  },
  {
    inputProps: {},
    label: "银行订单",
    propName: "platOrderNo",
    placeholder: "请填写银行订单",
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

const descCols = refdata.columnsRef([
  { label: "机构", propName: "orgName" },
  { label: "商户订单号", propName: "merOrderNo" },
  { label: "付款渠道", propName: "payType", options: payTypes },
  { label: "交易时间", propName: "txnTime" },
  { label: "交易金额", propName: "txnAmt" },
  { label: "实付金额", propName: "payAmt" },
  { label: "应缴人", propName: "replaceName", propCode: "phone" },
  { label: "状态", propName: "status", options: txnStatus },
  { label: "入账商户", propName: "merName", propCode: "merNo", span: 2 },
  { label: "备注", propName: "memo", span: 2 },
]);

const tableCols = refdata.columnsRef(orderCols);
const refundInfo = ref({} as orderFace);
const tableData = ref([] as orderFace[]);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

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
    seach.value.orderType = "03";
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {
      orderType: "03",
    };
  }
  pageOptions.current = 1;
  getTableData();
}

//审核
async function handleAudit(row: orderFace) {
  refundInfo.value = row;
  dlgVisible.value = true;
}

// async function handleAuditOk() {
//   let { merOrderNo, orgCode } = refundInfo.value;
//   let info: OrderAuditFace = {
//     merOrderNo,
//     orgCode,
//   };
//   let data = await auditOrder(info);
//   message.success("审核成功");
//   dlgVisible.value = false;
// }
// function handleAuditNot(e: HTMLElement) {
//   console.log("您已经拒绝申请");
// }

const isFlag = ref("");
function handleAuditOk() {
  isFlag.value = "1";
  auditFun();
}

function failShenhe() {
  isFlag.value = "2";
  auditFun();
}

async function auditFun() {
  let { merOrderNo, orgCode } = refundInfo.value;
  let info: OrderAuditFace = {
    merOrderNo,
    orgCode,
    statue: isFlag.value,
  };
  let data = await auditOrder(info);
  message.success("操作成功");
  dlgVisible.value = false;
  isFlag.value = "";
  getTableData();
}

function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = false;
}

// const exmButtons = [
//   { name: "refundAudit:close", label: "取消", onClick: handleCancel },
//   {
//     name: "refundAudit:ok",
//     label: "通过",
//     onClick: handleAuditOk,
//     danger: true,
//   },
//   {
//     name: "refundAudit:refuse",
//     label: "拒绝",
//     onClick: handleAuditNot,
//     type: "primary",
//   },
// ];
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      :showCount="15"
    >
      <!-- <cu-button name="notice:add" type="primary" @click="add">
        新 增
      </cu-button> -->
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
        <cu-button
          name="refundAudit:check"
          color="blue"
          shape="round"
          @click="handleAudit(scope)"
          v-if="scope.status === 'V'"
        >
          审核
        </cu-button>
      </template>
    </cu-table>
    <cu-dialog
      title="退款审核"
      :visible="dlgVisible"
      @ok="handleAuditOk"
      @cancel="handleCancel"
      @slotFun="failShenhe"
      cancelText=""
      okText="审核通过"
      slotFunText="审核不通过"
      okName="tOrder:audit"
      slotName="tOrder:audit"
    >
      <cu-descriptions width="380px" :value="refundInfo" :items="descCols" />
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
