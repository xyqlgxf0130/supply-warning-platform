<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { OrderJoggleList,joggleDataDo } from "@/api/order/invoiceOrder";
import { OrderJoggleFace } from "@/interface/order";
import {
    entryVehicleClass,payMethodList,ticketType,statusList
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "出口站HEX编码",
    propName: "exitStation",
  },
  {
    label: "出口时间",
    propName: "exitTime",
    width:'200px'
  },
  {
    label: "车型",
    propName: "vehicleClass",
    options: entryVehicleClass,
    width: "100px",
  },
  {
    label: "车辆牌照",
    propName: "mvLicense",
    width: "140px",
  },
  {
    label: "移动支付平台订单号",
    propName: "mblPayPlatNumber",
  },
  {
    label: "实收总费额(分)",
    propName: "totalToll",
    precision: 2,
  },
  {
    label: "付费方式",
    propName: "payMethod",
    options: payMethodList,
    width: "100px",
  },
  {
    label: "打票标记",
    propName: "ticketType",
    options: ticketType,
    width: "100px",
  },
  {
    label: "发票号",
    propName: "invoiceId",
  },
  {
    label: "发送标识",
    propName: "status",
    options: statusList,
    width: "150px",
  },
  {
    label: "入口站hex编码",
    propName: "enStationHex",
    width:'200px'
  },
  {
    label: "入口时间",
    propName: "entryTime",
    width:'200px'
  },
  {
    label: "入口车辆牌照",
    propName: "entryVehicleLicense",
  },
  {
    label: "入口车型",
    propName: "entryVehicleClass",
    options: entryVehicleClass,
    width: "100px",
  },
]);

const searchFiled = refdata.itemsRef([
  // {
  //   inputProps: {},
  //   label: "移动支付平台订单号",
  //   propName: "mblPayPlatNumber",
  //   placeholder: "请填写移动支付平台订单号",
  // },
  // {
  //   selectProps: {},
  //   label: "入口车型",
  //   propName: "entryVehicleClass",
  //   options: entryVehicleClass,
  //   placeholder: "请选择入口车型",
  // },
  // {
  //   inputProps: {},
  //   label: "手机号",
  //   propName: "mobilePhone",
  //   placeholder: "请填写手机号",
  // },
  {
    inputProps: {},
    label: "车辆牌照",
    propName: "mvLicense",
    placeholder: "请填写车辆牌照",
  },
  {
    inputProps: {},
    label: "出站编码",
    propName: "exitStation",
    placeholder: "请填写出站编码",
  },
  // {
  //   selectProps: {},
  //   label: "付费方式",
  //   propName: "payMethod",
  //   options: payMethodList,
  //   placeholder: "请选择付费方式",
  // },
  // {
  //   inputProps: {},
  //   label: "发票号",
  //   propName: "invoiceId",
  //   placeholder: "请填写发票号",
  // },
  {
    selectProps: {},
    label: "发送标识",
    propName: "status",
    options: statusList,
    placeholder: "请选择发送标识",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '出站时间',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'endTime',
    },
    placeholder: '出站时间',
  },
]);
const tableData = ref([] as OrderJoggleFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await OrderJoggleList<OrderJoggleFace>(seach.value, params);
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

function edit(row:OrderJoggleFace){
    joggleDataDo(row).then(res => {
    })
}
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
    >
    <template #action="{ scope }">
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="invoice:edit"
            label="操作"
            color="blue"
          >
          </cu-button>
      </template>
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
