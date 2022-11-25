<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { getOrder, getMerOrder, refundApply, refund } from "@/api/order/order";
import {
  DataFace,
  OrderLookupFace,
  OrderRefundFormFace,
  OrderRefundHandleFace,
  RefundFormFace,
} from "@/interface/orderFace";
import { PaginationFace, FormItemFace } from "@/components/types/uiFace";
import { message } from "@/utils/ui";
import { refdata } from "@/hooks/refdata";
import {
  txnStatus,
  orderTypes,
  payTypes,
  replacePays,
  sceneTypes,
} from "@/api/cfg";
import datetool from "@/utils/dateTool";
import { exportOrder, downloadFile } from "@/api/export/xls";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();

//申请退款
const orderRefundData = refdata.itemsRef([
  {
    numberProps: {},
    label: "退款金额",
    propName: "amount",
    placeholder: "",
    rules: [
      {
        required: true,
        message: "",
      },
    ],
  },
  {
    inputProps: {},
    label: "退款备注",
    propName: "memo",
    placeholder: "请输入退款描述",
  },
]);
//退款
const fieldData = refdata.itemsRef([
  {
    tagProps: {},
    label: "商户订单号",
    propName: "merOrderNo",
  },
  {
    label: "机构名称",
    tagProps: {},
    propName: "orgName",
  },
  {
    tagProps: {},
    label: "商户编号",
    propName: "merNo",
  },
  {
    tagProps: {},
    label: "商户名称",
    propName: "merName",
  },
  {
    tagProps: {},
    label: "应缴人",
    propName: "replaceName",
  },
  {
    tagProps: {},
    label: "应缴人手机",
    propName: "replacePhone",
  },
  // {
  //     tagProps:{},
  //     label: '订单类型',
  //     propName:'orderType',
  //     options: orderTypes,
  // },
  {
    tagProps: {},
    label: "交易时间",
    propName: "txnTime",
  },
  {
    tagProps: {},
    label: "支付渠道",
    propName: "payType",
    options: payTypes,
  },
  {
    precision: 2,
    label: "交易金额",
    propName: "txnAmt",
  },
  {
    precision: 2,
    label: "实付金额",
    propName: "payAmt",
  },
  {
    tagProps: {},
    label: "状态",
    propName: "status",
    options: txnStatus,
  },
  // {
  //     tagProps:{},
  //     label: '接入模式',
  //     propName:'sceneType',
  //     options: sceneTypes,
  // },
  {
    precision: 2,
    label: "已退金额",
    propName: "refundAmt",
    placeholder: "",
    rules: [
      {
        required: true,
        message: "",
      },
    ],
  },
  {
    tagProps: {},
    label: "缴费类型",
    propName: "feeType",
  },
  {
    inputProps: {},
    label: "交易描述",
    propName: "memo",
    placeholder: "请输入退款描述",
  },
]);
// const refundInfo = ref({} as DataFace)
const tableData = ref([] as DataFace[]);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
// const orderFrom = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getOrder<DataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function handleSearch(pagination: PaginationFace) {
  let { pageSize, current } = pagination;
  pageOptions.pageSize = pageSize;
  pageOptions.current = current;
  getTableData();
}
let sAction = "";
const sFormRef = ref();
function exportXls(e: any) {
  sAction = "exp";
  sFormRef.value.submitForm(e);
}

function searchChange(searchParams: object) {
  if (sAction === "exp") {
    sAction = "";
    exportOrder(searchParams);
    return;
  }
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
const editItems = jsonTool.arrayToProps(fieldData.value);
async function getOptionData(code: string) {
  // const mchPayOptions = await getMchPayList<MchPayDataFace>({ orgCode: value, }, { page: 1, pageSize: 20, })
  let query = { orgCode: code };
  //const feetype = sFormRef.value.getFormItem('feeType')
  editItems.feetype.query = query;
  //const mer = sFormRef.value.getFormItem('merNo')
  editItems.mer.query = query;
}

// function handleChg(row: DataFace) { }
//查询
async function handleLookup(row: DataFace) {
  let { merOrderNo } = row;
  // console.log("merOrderNo", merOrderNo)
  let data: OrderLookupFace = {
    merOrderNo,
  };
  // console.log("data",data)
  let dataList = await getMerOrder(data);
  message.success("查询成功");
  // console.log("dataList",dataList);
}

//退款&&退款申请
const srcRow: any = ref({});
const form = ref({} as RefundFormFace);
function handleRefund(row: DataFace, isApply = true) {
  srcRow.value = row;
  dlgVisible.value = true;
  form.value = {
    addType: isApply,
  };
  let info: OrderRefundHandleFace = {
    merOrderNo: row.merOrderNo,
    amount: row.payAmt - row.refundAmt,
    memo: "",
  };
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal(info);
    }
  });
}

async function onRefundChange(queryParams: OrderRefundFormFace) {
  if (!queryParams) {
    return;
  }
  if (!queryParams.amount) {
    queryParams.amount = srcRow.value.payAmt - srcRow.value.refundAmt;
  }
  if (!queryParams.memo) {
    queryParams.memo = "";
  }
  let params = Object.assign(queryParams, form.value);
  let { merOrderNo, amount, memo } = params;
  let info: OrderRefundHandleFace = {
    merOrderNo,
    amount,
    memo,
  };
  try {
    if (form.value.addType) {
      let res = await refundApply(info);
      dlgVisible.value = false;
      message.success("申请成功");
    } else {
      let data = await refund(info);
      dlgVisible.value = false;
      message.success("退款成功");
    }
  } catch (err) {
    console.log(err);
  }
}

function handleRefundOk(e: any) {
  //启动from表单里的提交editFormChange回调处理方法
  editForm.value?.submitForm(onRefundChange);
  dlgVisible.value = false;
}
function handleCancel() {
  editForm.value?.resetForm();
  dlgVisible.value = false;
}

onMounted(() => {});

defineExpose({
  handleRefund,
});
</script>
<script lang="ts">
import { defineComponent } from "vue";
export default defineComponent({
  propName: "refund",
});
</script>
<template>
  <div>
    <cu-dialog
      :title="form.addType ? '申请退款' : '退款'"
      :visible="dlgVisible"
      @ok="handleRefundOk"
      @cancel="handleCancel"
    >
      <cu-descriptions :items="fieldData" :value="srcRow"></cu-descriptions>
      <div style="margin: 0px 0 16px 0; border-top: 1px solid lightgray"></div>
      <!-- <cu-divider></cu-divider> -->
      <cu-form :form-items="orderRefundData" :col-span="12" ref="editForm">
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

.orderInfo {
  margin-bottom: 30px;
}
</style>