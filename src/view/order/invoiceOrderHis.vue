<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  queryTemp,
  getAllDataHis,
  doJoggleData,
} from "@/api/order/invoiceOrder";
import { OrderJoggleFace } from "@/interface/order";
import { MCarDataFace } from "@/interface/mTicket";
import { VipMonthCarList } from "@/api/vip/vipCar";
import {
  entryVehicleClass,
  payMethodList,
  statusList,
  invoiceCheckFlag,
  plateType,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
const txnSearchDate = datetool.dayRange(0);

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "交易ID号",
    propName: "id",
    width: "320px",
    copy: true,
  },
  {
    label: "出口站HEX编码",
    propName: "exitStation",
    propCode: "shopName",
    width: "180px",
  },
  {
    label: "出口时间",
    propName: "exitTime",
    width: "180px",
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
    label: "金额(分)",
    propName: "totalToll",
    precision: 2,
    width: "140px",
  },
  {
    label: "付费方式",
    propName: "payMethod",
    options: payMethodList,
    width: "100px",
  },
  {
    label: "发送标识",
    propName: "status",
    options: statusList,
    width: "150px",
  },
  {
    label: "存在标识",
    propName: "checkFlag",
    options: invoiceCheckFlag,
    width: "150px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
  {
    label: "修改次数",
    propName: "cnt",
    width: "100px",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "交易ID号",
    propName: "id",
    placeholder: "请填写交易ID号",
  },
  {
    inputProps: {},
    label: "车辆牌照",
    propName: "mvLicense",
    placeholder: "请填写车辆牌照",
  },
  {
    selectProps: {},
    label: "出站编码",
    propName: "exitStation",
    placeholder: "请填写出站编码",
    showSpecs: true,
  },
  {
    selectProps: {},
    label: "发送标识",
    propName: "status",
    options: statusList,
    placeholder: "请选择发送标识",
  },
  {
    selectProps: {},
    label: "存在标识",
    propName: "checkFlag",
    options: invoiceCheckFlag,
    placeholder: "请选择存在标识",
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "出站时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "出站时间",
    defaultValue: txnSearchDate,
  },
]);
const fieldData = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "出站时间",
    propName: "exitTime",
    propNames: {
      start: "exitTimeStart",
      end: "exitTimeEnd",
    },
    placeholder: "出站时间",
    rules: [
      {
        required: true,
        message: "请选择出站时间",
      },
    ],
    span: 24,
    disabledDate:true
  },
  {
    selectProps: {},
    label: "车牌号",
    propName: "carPlate",
    placeholder: "请选择车牌号",
    rules: [
      {
        required: true,
        message: "请选择车牌号",
      },
    ],
    span: 12,
    showSpecs: true,
    remoteMethod: searchCar,
  },
]);

const tableData = ref([] as OrderJoggleFace[]);
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");

async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  searchItems.exitStation.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.shopName,
      value: item.shopNo,
      flag: item.shopNo,
    };
  });
}

async function searchCar(query: any) {
  if (!query) {
    return;
  }
  const mchCarOptions = await VipMonthCarList<MCarDataFace>(
    { plateNo: query },
    { page: 1, pageSize: 99 }
  );
  actFormItems.carPlate.options = mchCarOptions.rows.map((item) => {
    plateType.map((site) => {
      if (item.plateType == site.value) {
        item.plateTypeAmt = site.label;
      }
    });
    return {
      label: item.plateNo,
      value: item.plateNo,
      flag: item.plateTypeAmt,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await queryTemp<OrderJoggleFace>(seach.value, params);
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

function edit(row: OrderJoggleFace) {
  doJoggleData(row).then((res) => {
    message.success("推送成功！");
  });
}

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  dlgVisible.value = true;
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
}

function editFormChange(queryParams: OrderJoggleFace) {
  if (!queryParams) {
    return;
  }
  getAllDataHis(queryParams).then((res) => {
    dlgVisible.value = false;
    message.success("获取成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

onMounted(() => {
  getshopData();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="invoiceHis:add" type="primary" @click="add">
        获取数据
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
      actionWidth="180px"
    >
      <template #action="{ scope }">
        <cu-button
          @click="edit(scope)"
          size="small"
          shape="round"
          name="invoiceHis:send"
          label="推送"
          color="blue"
        >
        </cu-button>
      </template>
    </cu-table>

    <cu-dialog
      width="600px"
      title="新增"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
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
