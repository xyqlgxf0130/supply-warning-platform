<script lang="ts" setup>
import { onMounted, ref, nextTick, computed } from "vue";
import { refdata } from "@/hooks/refdata";
import {
  printDeviceList,
  editPrintDevice,
  addPrintDevice,
  delPrintDevice,
  downloadTemp,
  testPushData,
  upload,
  bindBatch,
} from "@/api/merchant/printDevice";
import { deviceChannelTypes, printMethodList, printTemplates } from "@/api/cfg";
import { PrintDeviceDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { mchPayList } from "@/api/merchant/mchPay";
import { shopList } from "@/api/merchant/shop"; //门店接口
import { MchPayDataFace, ShopDataFace } from "@/interface/merchant";
import { ChannelList } from "@/api/merchant/channel";
import { ChannelDataFace } from "@/interface/merchant";
import { posInfoList } from "@/api/merchant/posInfo";
import { posInfoDataFace } from "@/interface/merchant";

const select1 = ref("");
const select2 = ref("");
const choosed = computed(() => {
  return (
    select1.value == "" ||
    select1.value == undefined ||
    select2.value == "" ||
    select2.value == undefined
  );
});
const loading = ref(false);
const type = ref("list");
const channelList = ref([] as any);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const cardCol = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "商户编号",
    propName: "mchNo",
    width: "190px",
  },
  {
    label: "门店编号",
    propName: "shopNo",
    width: "110px",
  },
  {
    label: "播报类型",
    propName: "printType",
    width: "100px",
  },
  {
    label: "播报接口",
    propName: "printMethod",
    width: "100px",
  },
  {
    label: "语音播报打印设备id",
    propName: "deviceId",
    width: "160px",
  },
]);
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "渠道号",
    propName: "channelCode",
    options: channelList,
    width: "160px",
  },
  {
    label: "沃银SN号",
    propName: "woyeeSn",
    width: "160px",
  },
  {
    label: "设备SN号",
    propName: "deviceId",
  },
  {
    label: "商户编号",
    propName: "mchNo",
  },
  {
    label: "门店编号",
    propName: "shopNo",
  },
  {
    label: "终端编号",
    propName: "posNo",
  },
  {
    label: "二维码编号",
    propName: "qrCode",
  },
  // {
  //   label: "播报类型",
  //   propName: "printType",
  //   width: "100px",
  // },
  {
    label: "打印模板",
    propName: "printTemplate",
    options: printTemplates,
    width: "100px",
  },
  {
    label: "绑定状态",
    propName: "bindFlag",
    slot: "bindFlag",
  },
  {
    label: "播报接口",
    propName: "printMethod",
    options: printMethodList,
    width: "100px",
  },
  // {
  //   label: "语音播报用户id",
  //   propName: "printUserId",
  //   width: "130px",
  // },
  // {
  //   label: "语音播报token",
  //   propName: "printToken",
  //   width: "130px",
  // },
  // {
  //   label: "语音播报音量",
  //   propName: "printVol",
  //   width: "120px",
  // },
  {
    label: "打印页数",
    propName: "printCnt",
    width: "100px",
  },
  // {
  //   label: "语音播报收款消息后缀",
  //   propName: "printSuffix",
  //   width: "180px",
  // },
  // {
  //   label: "语音播报打印模式",
  //   propName: "printContext",
  //   width: "150px",
  // },
  {
    label: "更新时间",
    propName: "updTime",
    width: "160px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "100px",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 12,
    onSelect: getOrg,
  },
  {
    selectProps: {},
    label: "渠道",
    propName: "channelCode",
    placeholder: "请选择渠道",
    rules: [
      {
        required: true,
        message: "请选择渠道",
      },
    ],
    span: 12,
    onChange: getIsShow,
  },
  {
    radioBtn: {},
    label: "是否商户校验",
    propName: "isChecked",
    options: [
      { label: "是", value: "1" },
      { label: "否", value: "2" },
    ],
    rules: [
      {
        required: true,
        message: "请选择是否商户校验",
      },
    ],
    defaultValue: "1",
    span: 12,
    onChange: getChecked,
  },
  {
    selectProps: {},
    label: "打印模板",
    propName: "printTemplate",
    options: printTemplates,
    placeholder: "请选择打印模板",
    rules: [
      {
        required: true,
        message: "请选择打印模板",
      },
    ],
    span: 12,
  },
  {
    label: "商户号",
    propName: "mchNo",
    slot: "mchNo",
    span: 12,
  },
  {
    selectProps: {},
    label: "门店号",
    propName: "shopNo",
    placeholder: "请选择门店号",
    span: 12,
    remoteMethod: getShopNoData,
    onChange: getShopNo,
  },
  {
    selectProps: {},
    label: "终端号",
    propName: "posNo",
    placeholder: "请选择终端号",
    span: 12,
    remoteMethod: getPosNoData,
  },
  {
    inputProps: {},
    label: "二维码编号",
    propName: "qrCode",
    placeholder: "请输入二维码编号",
    span: 12,
  },
  {
    inputProps: {},
    label: "沃银SN号",
    propName: "woyeeSn",
    placeholder: "请输入沃银SN号",
    rules: [
      {
        required: true,
        message: "请输入沃银SN号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "设备SN号",
    propName: "deviceId",
    placeholder: "请输入设备SN号",
    rules: [
      {
        required: true,
        message: "请输入设备SN号",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "设备key",
    propName: "printSecret",
    placeholder: "请输入设备key",
    rules: [
      {
        required: true,
        message: "请输入设备key",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "播报方法",
    propName: "printMethod",
    placeholder: "请选择播报方法",
    options: [
      { label: "打印", value: "print" },
      { label: "播报", value: "notify" },
    ],
    rules: [
      {
        required: true,
        message: "请选择播报方法",
      },
    ],
    span: 12,
  },
  {
    inputProps: {},
    label: "播报音量",
    propName: "printVol",
    placeholder: "请输入语音播报音量",
    span: 12,
  },
  {
    numberProps: {},
    label: "打印页数",
    propName: "printCnt",
    placeholder: "请输入打印页数",
    span: 12,
  },
  {
    inputProps: {},
    label: "用户id",
    propName: "printUserId",
    placeholder: "请输入用户id",
    rules: [
      {
        required: true,
        message: "请输入用户id",
      },
    ],
    disabled: true,
    span: 12,
  },
  {
    inputProps: {},
    label: "用户token",
    propName: "printToken",
    rules: [
      {
        required: true,
        message: "请输入用户token",
      },
    ],
    placeholder: "请输入用户token",
    disabled: true,
    span: 12,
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
    label: "支付商户编号",
    propName: "mchNo",
    placeholder: "请填写支付商户编号",
  },
  {
    inputProps: {},
    label: "语音播报打印设备id",
    propName: "deviceId",
    placeholder: "请填写语音播报打印设备id",
  },
  {
    inputProps: {},
    label: "语音播报用户id",
    propName: "printUserId",
    placeholder: "请填写语音播报用户id",
  },
  {
    inputProps: {},
    label: "门店编码",
    propName: "shopNo",
    placeholder: "请填写门店编码",
  },
  {
    selectProps: {},
    label: "渠道",
    propName: "channelCode",
    placeholder: "请选择渠道",
  },
]);

const uploadData = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    onChange: onOrgSelect,
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 12,
  },
  {
    label: "渠道",
    selectProps: {},
    propName: "channelCode",
    placeholder: "请选择渠道",
    onChange: onChannelSelect,
    rules: [
      {
        required: true,
        message: "请选择渠道",
      },
    ],
    span: 12,
  },
  {
    label: "上传",
    uploadProps: {
      uploadMethod: uploadBatch,
      fileType: "xls",
      listType: "xls",
      query: {},
      name: "tPrintDevice:batchDeviceInfo",
    },
    disabled: choosed,
    span: 12,
  },
]);

const actFormItems = jsonTool.arrayToJson(fieldData.value, "propName");
const updFormItems = jsonTool.arrayToJson(uploadData.value, "propName");
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableData = ref([] as PrintDeviceDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const uploadForm = ref<null | HTMLFormElement>(null);
const tableDataForm = ref<null | HTMLFormElement>(null);
const mchNoValue = ref("");
const mchNoList = ref([] as any);
const isCeked = ref("1");
const orgCode = ref("");
const shopNo = ref("");

function getOrg(e: string) {
  orgCode.value = e;
  getMchPayData();
  getShopNoData();
}

const selectedRowKeys = ref([] as string | number[]);
function onSelectChange(selectedKeys: string | number[]) {
  selectedRowKeys.value = [];
  selectedRowKeys.value = selectedKeys;
}

function getIsShow(e: any) {
  channelList.value.forEach((item: any) => {
    if (item.value == e) {
      nextTick(() => {
        if (editForm.value) {
          editForm.value.setFormVal({
            printUserId: item.id,
            printToken: item.token,
          });
        }
      });
    }
  });
}

function getChecked(e: string) {
  isCeked.value = e;
  mchNoValue.value = "";
}

async function getMchPayData(query?: string) {
  const mchPayOptions = await mchPayList<MchPayDataFace>(
    { orgCode: orgCode.value, merName: query },
    { page: 1, pageSize: 20 }
  );
  mchNoList.value = mchPayOptions.rows;
}

async function getChannelData() {
  const channelOptions = await ChannelList<ChannelDataFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  let channelItem = actFormItems.channelCode;
  let updlItem = updFormItems.channelCode;
  let searchItem = searchFormItems.channelCode;
  channelItem.options =
    updlItem.options =
    searchItem.options =
      channelOptions.rows.map((item) => {
        return {
          label: item.channelName,
          value: item.channelNo,
          id: item.userId,
          token: item.userToken,
        };
      });
  channelList.value = channelItem.options;
}

/**
 * 获取门店信息数组
 * 参数 merNo：value
 * @param value
 */
async function getShopNoData(query?: string) {
  const shopOptions = await shopList<ShopDataFace>(
    { orgCode: orgCode.value, shopName: query },
    { page: 1, pageSize: 20 }
  );
  let shopItem = actFormItems.shopNo;
  shopItem.options = shopOptions.rows.map((item) => {
    return {
      label: item.shopName,
      value: item.shopNo,
    };
  });
}

function getShopNo(e: string) {
  shopNo.value = e;
  getPosNoData();
}

async function getPosNoData(query?: string) {
  const posOptions = await posInfoList<posInfoDataFace>(
    { orgCode: orgCode.value, shopNo: shopNo.value, posName: query },
    { page: 1, pageSize: 20 }
  );
  let posItem = actFormItems.posNo;
  posItem.options = posOptions.rows.map((item) => {
    return {
      label: item.posName,
      value: item.posNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await printDeviceList<PrintDeviceDataFace>(seach.value, params);
  tableData.value = data.rows;
  tableData.value.forEach(function (e) {
    e.printSuffix = e.printSuffix == 1 ? "开启" : "";
  });
  pageOptions.total = data.total;
  loading.value = false;
  selectedRowKeys.value = [];
  if (tableDataForm.value) {
    tableDataForm.value.clearSelectKeys();
  }
  orgCode.value = "";
  shopNo.value = "";
}

function searchChange(searchParams: PrintDeviceDataFace) {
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

function edit(row: PrintDeviceDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "channelCode") {
      item.disabled = true;
    }
  });
  let {
    printTemplate,
    id,
    orgCode,
    channelCode,
    mchNo,
    shopNo,
    posNo,
    qrCode,
    woyeeSn,
    deviceId,
    printUserId,
    printToken,
    printSecret,
    printMethod,
    printVol,
    printCnt,
    printSuffix,
  } = row;
  mchNoValue.value = mchNo;
  printSuffix = printSuffix == "开启" ? 1 : "";
  form.value = {
    operType: false,
    id,
  };
  let foundObj = mchNoList.value.find((obj: any) => obj.merNo === mchNo);
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        isChecked: foundObj ? "1" : "2",
        orgCode,
        channelCode,
        mchNo,
        shopNo,
        posNo,
        qrCode,
        woyeeSn,
        deviceId,
        printUserId,
        printToken,
        printSecret,
        printMethod,
        printVol,
        printCnt,
        printSuffix,
        printTemplate,
      });
    }
  });
}

function add() {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode" || item.propName == "channelCode") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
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
  mchNoValue.value = "";
  dlgVisible.value = false;
}

function editFormChange(queryParams: PrintDeviceDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  params.mchNo = mchNoValue.value;
  if (form.value.operType) {
    delete params.id;
    addPrintDevice(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editPrintDevice(params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: PrintDeviceDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delPrintDevice(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function changeType() {
  if (type.value == "list") {
    type.value = "card";
  } else {
    type.value = "list";
  }
}

function downTmpXls() {
  downloadTemp("deviceInfo", "设备批量导入模版");
}

const isShowUpd = ref(false);
function uploadTmpXls() {
  if (uploadForm.value) {
    uploadForm.value.resetForm();
  }
  isShowUpd.value = true;
}

function onOrgSelect(e: any) {
  select1.value = e;
}

function onChannelSelect(e: any) {
  select2.value = e;
}

async function uploadBatch(data: FormData, params: any) {
  params.orgCode = select1.value;
  params.channelNo = select2.value;
  upload(data, params).then((res) => {
    message.success("上传成功");
    if (uploadForm.value) {
      uploadForm.value.resetForm();
    }
    isShowUpd.value = false;
    select1.value = "";
    select2.value = "";
    setTimeout(() => {
      location.reload();
    }, 1000);
  });
}

function voiceTest() {
  if (selectedRowKeys.value.length == 0) {
    message.error("请选择要测试的设备");
    return false;
  }
  Modal.confirm({
    title: "确定测试？",
    ext: {
      showConfirmButton: "tPrintDevice:pushData",
    },
    onOk() {
      testPushData({ deviceIds: selectedRowKeys.value }).then(() => {
        message.success("测试成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

function deviceBind() {
  if (selectedRowKeys.value.length == 0) {
    message.error("请选择要绑定的设备");
    return false;
  }
  Modal.confirm({
    title: "确定绑定？",
    ext: {
      showConfirmButton: "tPrintDevice:bindBatch",
    },
    onOk() {
      bindBatch({ deviceIds: selectedRowKeys.value }).then(() => {
        message.success("绑定成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

onMounted(() => {
  getChannelData();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="tPrintDevice:query"
    >
      <cu-button name="printDevice:add" type="primary" @click="add">
        新 增
      </cu-button>
      <cu-button
        size="small"
        type="danger"
        name="printDevice:import"
        @click="uploadTmpXls"
        >批量新增</cu-button
      >
      <cu-button name="printDevice:download" @click="downTmpXls">
        下载模板
      </cu-button>
      <cu-button name="printDevice:voice" type="primary" @click="voiceTest">
        语音测试
      </cu-button>
      <cu-button name="printDevice:bind" type="danger" @click="deviceBind">
        设备绑定
      </cu-button>
      <cu-button
        type="primary"
        name="printDevice:change"
        @click="changeType"
        style="margin-left: 10px"
      >
        视图切换
      </cu-button>
    </cu-action>
    <div v-if="type == 'list'">
      <cu-table
        rowKey="deviceId"
        ref="tableDataForm"
        :columns="tableCols"
        actionWidth="120px"
        :dataList="tableData"
        :pagination="pageOptions"
        :loading="loading"
        :defaultExpandAll="true"
        @pagechange="getTableData"
        @select-change="onSelectChange"
        :showCheckbox="true"
      >
        <template #bindFlag="{ scope }">
          <el-tag type="success" v-if="scope.bindFlag == '2'">已绑定</el-tag>
          <el-tag type="danger" v-else>未绑定</el-tag>
        </template>
        <template #action="{ scope }">
          <button-grp>
            <cu-button
              @click="edit(scope)"
              size="small"
              shape="round"
              name="printDevice:edit"
              iconName="edit"
              color="blue"
            >
            </cu-button>
            <cu-button
              @click="del(scope)"
              size="small"
              shape="round"
              name="printDevice:del"
              iconName="del"
              color="red"
            >
            </cu-button>
          </button-grp>
        </template>
      </cu-table>
    </div>
    <div v-else class="cardBox">
      <cuCardList
        :dataList="tableData"
        :itemsCol="cardCol"
        :pagination="pageOptions"
        @pagechange="getTableData"
        @editCard="edit"
        @delCard="del"
      ></cuCardList>
    </div>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      :okName="form.operType ? 'tPrintDevice:add' : 'tPrintDevice:edit'"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="120px"
      >
        <template #mchNo>
          <div style="display: flex; margin-left: -64px">
            <span><i style="color: red; margin-right: 4px">*</i>商户号</span>
            <el-select
              v-if="isCeked == '1'"
              v-model="mchNoValue"
              class="m-2"
              placeholder="请选择商户"
              style="margin-left: 12px"
              clearable
              :remoteMethod="getMchPayData"
              filterable
              remote
            >
              <el-option
                v-for="item in mchNoList"
                :key="item.merNo"
                :label="item.merName"
                :value="item.merNo"
              />
            </el-select>
            <el-input
              v-model="mchNoValue"
              placeholder="请输入商户号"
              clearable
              v-else
              style="width: 252px; height: 33px; margin-left: 12px"
            />
          </div>
        </template>
      </cu-form>
    </cu-dialog>

    <cu-dialog
      width="800px"
      title="批量新增"
      :visible="isShowUpd"
      okText=""
      @cancel="isShowUpd = false"
    >
      <cu-form
        :form-items="uploadData"
        ref="uploadForm"
        :span="24"
        labelWidth="120px"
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
