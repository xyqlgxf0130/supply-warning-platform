<script lang="ts" setup>
import { onMounted, ref, nextTick, onUnmounted } from "vue";
import {
  OrderJoggleList,
  joggleDataDo,
  addJoggleData,
  updJoggleData,
  uploadImage,
  examine,
} from "@/api/order/invoiceOrder";
import { OrderJoggleFace } from "@/interface/order";
import { stationHexList, getStationHex } from "@/api/merchant/entryManage"; //接口
import { EntryDataFace } from "@/interface/merchant";
import {
  entryVehicleClass,
  payMethodList,
  ticketType,
  statusList,
  PlateInfo,
} from "@/api/cfg";
import { refdata } from "@/hooks/refdata";
import { shopList } from "@/api/merchant/shop";
import { ShopDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
import { ElLoading } from "element-plus";
const crtSearchDate = datetool.dayRange(0);

const loading = ref(false);
const dlgVisible = ref(false);
const isShow = ref(false);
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
  // {
  //   label: "打票标记",
  //   propName: "ticketType",
  //   options: ticketType,
  //   width: "100px",
  // },
  // {
  //   label: "发票号",
  //   propName: "invoiceId",
  //   width: "200px",
  // },
  {
    label: "发送标识",
    propName: "status",
    options: statusList,
    width: "150px",
  },
  // {
  //   label: "入口站hex编码",
  //   propName: "enStationHex",
  //   width: "200px",
  // },
  // {
  //   label: "入口时间",
  //   propName: "entryTime",
  //   width: "200px",
  // },
  // {
  //   label: "入口车辆牌照",
  //   propName: "entryVehicleLicense",
  // },
  // {
  //   label: "入口车型",
  //   propName: "entryVehicleClass",
  //   options: entryVehicleClass,
  //   width: "100px",
  // },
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
  {
    label: "创建时间",
    propName: "crtTime",
    width: "160px",
  },
  {
    label: "创建人",
    propName: "crtName",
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
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "创建时间",
    propName: "crttimeRange",
    propNames: {
      start: "startCrtTime",
      end: "endCrtTime",
    },
    placeholder: "创建时间",
    defaultValue: crtSearchDate,
  },
  {
    inputProps: {},
    label: "创建人",
    propName: "crtName",
    placeholder: "请填写创建人",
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
    maxlength: 32,
    minlength: 32,
    prepend: true,
    prependTitle: "G2503",
  },
  {
    selectProps: {},
    label: "入站口编号",
    propName: "enStationHex",
    placeholder: "请选择入站口",
    rules: [
      {
        required: true,
        message: "请选择入站口",
      },
    ],
    span: 12,
    remoteMethod: searchStation,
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
  // {
  //   selectProps: {},
  //   label: "出站口编号",
  //   propName: "exitStation",
  //   placeholder: "请选择本站",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请选择本站",
  //     },
  //   ],
  //   span: 12,
  //   showSpecs: true,
  // },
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
    slot: "carPlateNum",
  },
  // {
  //   label: "牌照信息",
  //   propName: "carPlate",
  //   placeholder: "请输入牌照信息比如 苏A2263C_0",
  //   rules: [
  //     {
  //       required: true,
  //       message: "请输入牌照信息比如 苏A2263C_0",
  //     },
  //   ],
  //   span: 12,
  //   pop: true,
  // },
  {
    label: "实收总费额(分)",
    propName: "totalToll",
    placeholder: "请输入实收总费额(分)",
    rules: [
      {
        required: true,
        message: "请输入实收总费额(分)",
      },
      {
        validator: (rule: any, value: any, callback: any) => {
          if (value && value.slice(-2) !== "00") {
            callback("金额后两位必须以0结尾");
          } else {
            callback();
          }
        },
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
  {
    uploadProps: {
      uploadMethod: uploadImage,
      maxCount: 5,
      listType: "banner",
      showFileList: false,
      multiple: true,
      imgWidth: 200,
      imgHeight: 200,
    },
    label: "上传图片",
    propName: "img",
    placeholder: "请上传图片",
    rules: [
      {
        required: true,
        message: "请上传图片",
      },
    ],
    span: 24,
  },
]);

const shenheData = refdata.itemsRef([
  {
    label: "交易ID号",
    propName: "id",
    span: 24,
    disabled: true,
  },
  {
    selectProps: {},
    label: "入站口编号",
    propName: "enStationHex",
    span: 24,
    disabled: true,
  },
  {
    datePicker: {
      isRange: false,
      showTime: true,
    },
    label: "入口时间",
    propName: "enTime",
    span: 24,
    disabled: true,
  },
  {
    selectProps: {},
    label: "出站口编号",
    propName: "exitStation",
    span: 24,
    showSpecs: true,
    disabled: true,
  },
  {
    datePicker: {
      isRange: false,
      showTime: true,
    },
    label: "出口时间",
    propName: "exTime",
    span: 24,
    disabled: true,
  },
  {
    selectProps: {},
    label: "车辆类型",
    propName: "carType",
    options: entryVehicleClass,
    span: 24,
    disabled: true,
  },
  {
    label: "牌照信息",
    propName: "carPlate",
    span: 24,
    pop: true,
    disabled: true,
  },
  {
    label: "实收总费额(分)",
    propName: "totalToll",
    span: 24,
    disabled: true,
  },
  {
    imgList: {
      width: "120px",
      height: "120px",
    },
    label: "上传图片",
    propName: "img",
    span: 24,
    onChange: choosePic,
  },
]);

const tableData = ref([] as OrderJoggleFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const shenheForm = ref<null | HTMLFormElement>(null);
const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const shenheItems = jsonTool.arrayToJson(shenheData.value, "propName");
const carNum = ref("");
const carFlag = ref("");

// 写一个定时器 每一分钟刷新一次
let timeInterval = ref();
// 重新刷新
function handleRefresh() {
  initRefresh();
  message.success("重新刷新成功");
}
// 禁止刷新
function tabooRefresh() {
  clearInterval(timeInterval.value);
  message.success("禁止刷新成功");
}
// 初始刷新
function initRefresh() {
  timeInterval.value = setInterval(() => {
    getTableData();
  }, 300000);
}

async function getshopData() {
  const mchPayOptions = await shopList<ShopDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  // actFormItems.exitStation.options =
  searchItems.exitStation.options = shenheItems.exitStation.options =
    mchPayOptions.rows.map((item) => {
      return {
        label: item.shopName,
        value: item.shopNo,
        flag: item.shopNo,
      };
    });
}

async function searchStation(query: any) {
  if (!query) {
    return;
  }
  const mchPayOptions = await stationHexList<EntryDataFace>(
    { hexName: query },
    { page: 1, pageSize: 20 }
  );
  actFormItems.enStationHex.options = mchPayOptions.rows.map((item) => {
    return {
      label: item.stationName + "/" + item.stationHex,
      value: item.stationHex,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let speechFlag = false;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await OrderJoggleList<OrderJoggleFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
  if (
    tableData.value.some(
      (item: any) => item.crtTime !== null && item.status === "5"
    )
  ) {
    let ssu = new window.SpeechSynthesisUtterance();
    ssu.lang = "zh-CN";
    ssu.text = "您有新的审核信息请及时处理";
    window.speechSynthesis.speak(ssu);
  } else {
    return;
  }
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
  carNum.value = "";
  carFlag.value = "";
}

function editFormChange(queryParams: OrderJoggleFace) {
  if (!queryParams) {
    return;
  }
  if (!carNum.value || !carFlag.value) {
    message.error("请填写车牌信息");
    return;
  }
  if (queryParams.id.length != 32) {
    message.error("请输入32位交易ID号！");
    return;
  }
  var enTime = new Date(queryParams.enTime);
  var exTime = new Date(queryParams.exTime);
  if (enTime >= exTime) {
    message.error("入口时间必须小于出口时间，请重新选择！");
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.id = "G2503" + params.id;
  params.carPlate = carNum.value + "_" + carFlag.value;
  if (form.value.operType) {
    addJoggleData(params).then((res) => {
      dlgVisible.value = false;
      carNum.value = "";
      carFlag.value = "";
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
      carNum.value = "";
      carFlag.value = "";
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
    img,
  } = row;
  let str = id.substring(5, id.length);
  form.value = {
    operType: false,
  };
  let enTime = entryTime;
  let exTime = exitTime;
  let carType = vehicleClass;
  let parts = mvLicense.split("_");
  carNum.value = parts[0];
  carFlag.value = parts[1];
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id: str,
        enStationHex,
        exitStation,
        enTime,
        exTime,
        carType,
        totalToll,
        img,
      });
    }
  });
}

const showPic = ref("");
const showPicList = ref([] as any);
function shenhe(row: OrderJoggleFace) {
  enteyData(row.enStationHex);
  let {
    id,
    enStationHex,
    exitStation,
    entryTime,
    exitTime,
    vehicleClass,
    mvLicense,
    totalToll,
    img,
  } = row;
  let enTime = entryTime;
  let exTime = exitTime;
  let carType = vehicleClass;
  let carPlate = mvLicense;
  isShow.value = true;
  nextTick(() => {
    if (shenheForm.value) {
      shenheForm.value.setFormVal({
        id,
        enStationHex,
        exitStation,
        enTime,
        exTime,
        carType,
        carPlate,
        totalToll,
        img: JSON.parse(img),
      });
    }
    if (JSON.parse(img)) {
      showPic.value = JSON.parse(img)[0];
    }
    showPicList.value = [showPic.value];
  });
}

async function enteyData(val: string) {
  const stationOptions: any = await getStationHex({ stationHex: val });
  shenheItems.enStationHex.options = [
    {
      label: stationOptions.stationName + "/" + stationOptions.stationHex,
      value: stationOptions.stationHex,
    },
  ];
}

function choosePic(e: string) {
  showPic.value = e;
  showPicList.value = [showPic.value];
}

function cancelShenhe() {
  if (shenheForm.value) {
    shenheForm.value.resetForm();
  }
  isShow.value = false;
}

const isFlag = ref("");
function okShenhe() {
  isFlag.value = "4";
  if (shenheForm.value) {
    shenheForm.value.submitForm(shenheFormChange);
  }
}

function failShenhe() {
  isFlag.value = "6";
  if (shenheForm.value) {
    shenheForm.value.submitForm(shenheFormChange);
  }
}

function shenheFormChange(queryParams: OrderJoggleFace) {
  if (!queryParams) {
    return;
  }
  queryParams.img = JSON.stringify(queryParams.img);
  queryParams.statusStr = isFlag.value;
  examine(queryParams).then((res) => {
    isShow.value = false;
    isFlag.value = "";
    showPic.value = "";
    showPicList.value = [];
    message.success("操作成功");
    setTimeout(() => {
      getTableData();
    }, 1000);
  });
}

function fail(row: OrderJoggleFace) {
  Modal.confirm({
    title: "确定打回审核？",
    ext: {
      showConfirmButton: "tOrderJoggle:examine",
    },
    onOk() {
      let params = row;
      params.img = JSON.stringify(params.img);
      params.statusStr = "6";
      examine(params).then((res) => {
        isFlag.value = "";
        message.success("操作成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function cancel(row: OrderJoggleFace) {
  Modal.confirm({
    title: "确定作废？",
    ext: {
      showConfirmButton: "tOrderJoggle:examine",
    },
    onOk() {
      let params = row;
      params.img = JSON.stringify(params.img);
      params.statusStr = "7";
      examine(params).then((res) => {
        isFlag.value = "";
        message.success("操作成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

onMounted(async () => {
  getshopData();
  await initRefresh();
});

onUnmounted(() => {
  clearInterval(timeInterval.value);
});

const buttons = [
  {
    name: "invoice:bianji",
    label: "修改",
    onClick: bianji,
    iconName: "edit",
    visible: (scope: OrderJoggleFace) => {
      return scope.status == "6";
    },
  },
  {
    name: "invoice:shenhe",
    label: "审核",
    onClick: shenhe,
    visible: (scope: OrderJoggleFace) => {
      return scope.status == "5";
    },
  },
  {
    name: "tOrderJoggle:joggleDataDo",
    label: "推送发票中心",
    onClick: edit,
    visible: (scope: OrderJoggleFace) => {
      return scope.status == "4";
    },
  },
  {
    name: "invoice:fail",
    label: "打回审核",
    onClick: fail,
    visible: (scope: OrderJoggleFace) => {
      return scope.status == "4";
    },
  },
  {
    name: "invoice:cancel",
    label: "作废",
    onClick: cancel,
    visible: (scope: OrderJoggleFace) => {
      return scope.status == "4";
    },
  },
];
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="tOrderJoggle:query"
    >
      <cu-button name="invoice:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button size="small" type="success" @click="handleRefresh"
        >重新刷新</cu-button
      >
      <cu-button size="small" type="danger" @click="tabooRefresh"
        >禁止刷新</cu-button
      >
    </cu-action>
    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
      actionWidth="150px"
    >
      <template #action="{ scope }">
        <cu-popup :actions="buttons" :scope="scope"></cu-popup>
      </template>
    </cu-table>

    <cu-dialog
      width="80%"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      :okName="
        form.operType
          ? 'tOrderJoggle:addJoggleData'
          : 'tOrderJoggle:updJoggleData'
      "
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="150px"
      >
        <template #carPlateNum>
          <div style="display: flex; align-items: flex-start">
            <p style="color: #f56c6c; margin-top: 0px; margin-left: -74px">*</p>
            <div style="width: 68px">牌照信息</div>
            <car-number v-model="carNum"></car-number>&nbsp;-&nbsp;
            <el-input
              style="width: 120px"
              type="text"
              v-model="carFlag"
              placeholder="车牌颜色"
              maxlength="2"
            >
              <template #suffix>
                <el-tooltip class="box-item" effect="dark" placement="right">
                  <template #content>
                    <div v-for="(item, index) in PlateInfo" :key="index">
                      {{ item.value }} - {{ item.label }}
                    </div>
                  </template>
                  <template #default>
                    <el-icon size="18">
                      <Warning />
                    </el-icon>
                  </template>
                </el-tooltip>
              </template>
            </el-input>
          </div>
        </template>
      </cu-form>
    </cu-dialog>

    <cu-dialog
      width="80%"
      title="订单信息"
      :visible="isShow"
      @cancel="cancelShenhe"
      @ok="okShenhe"
      @slotFun="failShenhe"
      cancelText=""
      okText="审核通过"
      slotFunText="审核不通过"
      okName="tOrderJoggle:examine"
      slotName="tOrderJoggle:examine"
    >
      <el-row :gutter="20" style="height: 650px">
        <el-col :span="11">
          <cu-form
            :form-items="shenheData"
            ref="shenheForm"
            :span="24"
            labelWidth="150px"
          >
          </cu-form
        ></el-col>
        <el-divider direction="vertical" style="height: 100%" />
        <el-col :span="11" style="overflow: auto; height: 100%">
          <!-- <img :src="showPic" style="width: 100%" alt="" srcset="" /> -->
          <el-image
            style="width: 100%"
            :src="showPic"
            :zoom-rate="1.2"
            :preview-src-list="showPicList"
            fit="cover"
          />
        </el-col>
      </el-row>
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
