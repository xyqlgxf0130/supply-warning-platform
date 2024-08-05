<script lang="ts" setup>
import { onMounted, ref, nextTick, computed } from "vue";
import { refdata } from "@/hooks/refdata";
import { printLogList } from "@/api/merchant/printDevice";
import { PrintDeviceLogDataFace } from "@/interface/merchant";
import { payOrRefunds, logStatus } from "@/api/cfg";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "设备SN号",
    propName: "deviceId",
  },
  {
    label: "商户名称",
    propName: "mchName",
    width: "200px",
  },
  {
    label: "门店名称",
    propName: "storeName",
    width: "240px",
  },
  {
    label: "交易时间",
    propName: "tradeTime",
    width: "200px",
  },
  {
    label: "支付类型",
    propName: "payOrRefund",
    options: payOrRefunds,
    width: "100px",
  },
  {
    label: "状态",
    propName: "status",
    options: logStatus,
    width: "100px",
  },
  {
    label: "订单金额",
    propName: "tradeAmount",
    width: "100px",
  },
  {
    label: "实际金额",
    propName: "payAmount",
    width: "100px",
  },
  {
    label: "原订单金额",
    propName: "oriTradeAmount",
    width: "100px",
  },
  {
    label: "播报内容",
    propName: "content",
    width: "160px",
  },
  {
    label: "交易流水号",
    propName: "tradeNo",
    width: "240px",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width: "200px",
  },
  {
    label: "商家订单号",
    propName: "mchOrderNo",
    width: "240px",
  },
  {
    label: "原始交易订单号",
    propName: "oriTradeNo",
    width: "240px",
  },
  {
    label: "交易类型",
    propName: "tradeType",
    width: "100px",
  },
  {
    label: "交易状态",
    propName: "tradeStatus",
    width: "100px",
  },
  {
    label: "备注",
    propName: "memo",
    width: "100px",
  },
  {
    label: "发送报文",
    propName: "printText",
    width: "200px",
    overflow: true,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    inputProps: {},
    label: "商户名称",
    propName: "mchName",
    placeholder: "请填写商户名称",
  },
  {
    inputProps: {},
    label: "门店名称",
    propName: "storeName",
    placeholder: "请填写门店名称",
  },
  {
    inputProps: {},
    label: "设备SN号",
    propName: "deviceId",
    placeholder: "请填写设备SN号",
  },
  {
    selectProps: {},
    label: "支付类型",
    propName: "payOrRefund",
    placeholder: "支付类型",
    options: payOrRefunds,
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "状态",
    options: logStatus,
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "创建时间",
    propName: "crtTime",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "创建时间",
  },
]);

const tableData = ref([] as PrintDeviceLogDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await printLogList<PrintDeviceLogDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: PrintDeviceLogDataFace) {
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
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="printLog:query"
    >
    </cu-action>
    <cu-table
      ref="tableDataForm"
      :columns="tableCols"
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
