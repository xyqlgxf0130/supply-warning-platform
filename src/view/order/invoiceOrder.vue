<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  OrderJoggleList,
  joggleDataDo,
  addJoggleData,
  updJoggleData,
} from "@/api/order/invoiceOrder";
import { OrderJoggleFace } from "@/interface/order";
import {
  entryVehicleClass,
  payMethodList,
  ticketType,
  statusList,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "交易ID号",
    propName: "id",
    width: "360px",
    copy: true,
  },
  {
    label: "出口站HEX编码",
    propName: "exitStation",
    propCode: "shopName",
  },
  {
    label: "出口时间",
    propName: "exitTime",
    width: "200px",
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
    width: "200px",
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
    width: "200px",
  },
  {
    label: "入口时间",
    propName: "entryTime",
    width: "200px",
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
  {
    inputProps: {},
    label: "交易ID号",
    propName: "id",
    placeholder: "请填写交易ID号",
  },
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
    selectProps: {},
    label: "出站编码",
    propName: "exitStation",
    placeholder: "请填写出站编码",
    showSpecs: true,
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
    label: "出站时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "出站时间",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "交易ID号",
    propName: "id",
    placeholder: "请输入出站口交易id（tradeid）",
    rules: [
      {
        required: true,
        message: "请输入出站口交易id（tradeid）",
      },
    ],
    span: 24,
  },
  {
    label: "入站口编号",
    propName: "enStationHex",
    placeholder: "请输入入站口编号（全国站代码 8位）",
    rules: [
      {
        required: true,
        message: "请输入入站口编号（全国站代码 8位）",
      },
    ],
    span: 12,
  },
  {
    datePicker: {
      isRange: false,
      showTime: true,
    },
    label: "入口时间",
    propName: "enTime",
    placeholder: "入口时间",
    span: 12,
    rules: [
      {
        required: true,
        message: "请选择入口时间",
      },
    ],
  },
  // {
  //   label: "入口车辆牌照",
  //   propName: "entryVehicleLicense",
  //   placeholder: "请输入入口车辆牌照",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入入口车辆牌照",
  //     },
  //   ],
  //   span: 12,
  // },
  // {
  //   selectProps: {},
  //   label: "入口车型",
  //   propName: "entryVehicleClass",
  //   placeholder: "请选择入口车型",
  //   options: entryVehicleClass,
  //   rules: [
  //     {
  //       required: true,
  //       message: "请选择入口车型",
  //     },
  //   ],
  //   span: 12,
  // },
  {
    selectProps: {},
    label: "出站口编号",
    propName: "exitStation",
    placeholder: "请选择本站",
    rules: [
      {
        required: true,
        message: "请选择本站",
      },
    ],
    span: 12,
    showSpecs: true,
  },
  {
    datePicker: {
      isRange: false,
      showTime: true,
    },
    label: "出口时间",
    propName: "exTime",
    placeholder: "出口时间",
    rules: [
      {
        required: true,
        message: "请选择出口时间",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    placeholder: "请选择车型",
    options: entryVehicleClass,
    rules: [
      {
        required: true,
        message: "请选择车型",
      },
    ],
    span: 12,
  },
  {
    label: "牌照信息",
    propName: "carPlate",
    placeholder: "请输入牌照信息比如 苏A2263C_0",
    rules: [
      {
        required: true,
        message: "请输入牌照信息比如 苏A2263C_0",
      },
    ],
    span: 12,
    pop: true,
  },
  {
    label: "实收总费额(分)",
    propName: "totalToll",
    placeholder: "请输入实收总费额(分)",
    rules: [
      {
        required: true,
        message: "请输入实收总费额(分)",
      },
    ],
    span: 12,
  },
  // {
  //   label: "ETC卡号",
  //   propName: "eCardId",
  //   placeholder: "请输入ETC卡号",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入ETC卡号",
  //     },
  //   ],
  //   span: 12,
  // },
  // {
  //   selectProps: {},
  //   label: "打票标记",
  //   propName: "ticketType",
  //   placeholder: "请选择打票标记",
  //   options: ticketType,
  //   rules: [
  //     {
  //       required: true,
  //       message: "请选择打票标记",
  //     },
  //   ],
  //   span: 12,
  // },
  // {
  //   label: "发票号",
  //   propName: "invoiceId",
  //   placeholder: "请输入发票号",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入发票号",
  //     },
  //   ],
  //   span: 12,
  //   visible: (val: any) => {
  //     return val.ticketType == "1";
  //   },
  // },
]);

const tableData = ref([] as OrderJoggleFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");

async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  actFormItems.exitStation.options = searchItems.exitStation.options =
    mchPayOptions.rows.map((item) => {
      return {
        label: item.shopName,
        value: item.shopNo,
        flag: item.shopNo,
      };
    });
}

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

function edit(row: OrderJoggleFace) {
  joggleDataDo(row).then((res) => {
    message.success("推送成功！");
  });
}

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  fieldData.value.forEach((item) => {
    if (item.propName == "id") {
      item.disabled = false;
    }
  });
  form.value.operType = true;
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
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    addJoggleData(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    params.enTime = params.enTime.replace(/T/g, " ");
    params.exTime = params.exTime.replace(/T/g, " ");
    updJoggleData(params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

function bianji(row: OrderJoggleFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "id") {
      item.disabled = true;
    }
  });
  let {
    id,
    enStationHex,
    exitStation,
    entryTime,
    exitTime,
    vehicleClass,
    mvLicense,
    totalToll,
  } = row;
  form.value = {
    operType: false,
  };
  let enTime = entryTime;
  let exTime = exitTime;
  let carType = vehicleClass;
  let carPlate = mvLicense;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        enStationHex,
        exitStation,
        enTime,
        exTime,
        carType,
        carPlate,
        totalToll,
      });
    }
  });
}

onMounted(() => {
  getshopData();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange">
      <cu-button name="invoice:add" type="primary" @click="add">
        新 增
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
          @click="bianji(scope)"
          size="small"
          shape="round"
          name="invoice:bianji"
          iconName="edit"
          color="blue"
          v-if="scope.status == '4'"
        >
        </cu-button>
        <cu-button
          @click="edit(scope)"
          size="small"
          shape="round"
          name="invoice:edit"
          label="推送发票中心"
          color="blue"
        >
        </cu-button>
      </template>
    </cu-table>

    <cu-dialog
      width="900px"
      :title="form.operType ? '新增' : '修改'"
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
