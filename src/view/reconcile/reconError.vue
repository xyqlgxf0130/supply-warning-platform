<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import datetool from "@/utils/dateTool";
import { getDzError } from "@/api/reconcile/reconcile"; //接口
import { ReconErrorFace } from "@/interface/reconcile";
import { txnTypes, payTypes, txnStatus, chkFlags } from "@/api/cfg";
const txnSearchDate = datetool.dayRange(-7);
const loading = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgName",
    propCode: "orgCode",
    width: "150px",
  },
  {
    label: "商户编号",
    propName: "merNo",
    width: "180px",
  },
  {
    label: "商户订单号",
    propName: "merOrderNo",
    width: "260px",
  },
  {
    label: "服务流水号",
    propName: "acqOrderNo",
    width: "250px",
  },
  {
    label: "平台订单号",
    propName: "platOrderNo",
    width: "260px",
  },
  {
    label: "终端号",
    propName: "posNo",
    width: "150px",
  },
  {
    label: "交易类型",
    propName: "txnType",
    options: txnTypes,
    width: "120px",
  },
  {
    label: "支付类型",
    propName: "payType",
    options: payTypes,
    width: "120px",
  },
  {
    label: "原订单金额",
    propName: "orderAmt",
    precision: 2,
    width: "150px",
  },
  {
    label: "对账校验手续费",
    propName: "checkFee",
    precision: 2,
    width: "150px",
  },
  {
    label: "交易时间",
    propName: "txnDate",
    width: "180px",
  },
  {
    label: "对账日期",
    propName: "chkDate",
    width: "180px",
  },
  {
    label: "对账标识",
    propName: "chkFlag",
    options: chkFlags,
    width: "100px",
  },
  {
    label: "交易状态",
    propName: "txnStatus",
    options: txnStatus,
    width: "120px",
  },
  {
    title: "银行金额",
    name: "bankAmt",
    precision: 2,
    width: "180px",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择发放机构",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "对账时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "对账时间",
  },
  {
    inputProps: {},
    label: "商户编号",
    propName: "merNo",
    placeholder: "请填写商户编号",
  },
  {
    inputProps: {},
    label: "商户端订单号",
    propName: "merOrderNo",
    placeholder: "请填写商户端订单号",
  },
  {
    inputProps: {},
    label: "服务端流水号",
    propName: "acqOrderNo",
    placeholder: "请填写服务端流水号",
  },
  {
    inputProps: {},
    label: "平台订单号",
    propName: "platOrderNo",
    placeholder: "请填写平台订单号",
  },
  {
    selectProps: {},
    label: "对账标识",
    propName: "chkFlag",
    options: chkFlags,
    placeholder: "请选择平台类型",
  },
]);
const tableData = ref([] as ReconErrorFace[]);
let search = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getDzError<ReconErrorFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
/**
 * 获取数据相关
 * end
 */

onMounted(() => {});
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