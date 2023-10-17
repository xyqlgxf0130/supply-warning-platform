<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { carProperty, vipStatus, appTypeStr } from "@/api/cfg";
import { uploadImage } from "@/api/basicInformation/img";
import { userWalletInfoList } from "@/api/merchant/userWallet";
import { userWalletInfoDataFace } from "@/interface/merchant";
import { file } from "@/api/fileApi";
import * as wallet from "@/api/account/userAccount";
import { downloadTemp } from "@/api/export/xls";
import { message } from "@/utils/ui/";

const loading = ref(false);
const choosed = ref(true);
const pageOptions = refdata.pageOptions();
const resultCols = refdata.columnsRef([
  {
    label: "交易类型",
    propName: "txnType",
    width: "200px",
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    width: "200px",
  },
  {
    label: "交易信息",
    propName: "message",
  },
]);
const vipCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "200px",
  },
  {
    label: "用户",
    propName: "vipNo",
    propCode: "vipName",
    width: "200px",
  },
  {
    label: "用户渠道",
    propName: "vipType",
    options: appTypeStr,
    width: "200px",
  },
  {
    label: "钱包名称",
    propName: "name",
    width: "200px",
  },
  {
    label: "钱包状态",
    propName: "status",
    options: vipStatus,
    width: "200px",
  },
  // {
  //   label: "银行编号",
  //   propName: "bankId",
  //   width: "200px",
  // },
  {
    label: "可用金额",
    propName: "avaAmt",
    // precision: 2,
    width: "100px",
  },
  {
    label: "账户金额",
    propName: "amt",
    // precision: 2,
    width: "100px",
  },
  // {
  //   label: "锁定金额",
  //   propName: "lockAmt",
  //   precision: 2,
  //   width: "100px",
  // },
  // {
  //   label: "服务费金额",
  //   propName: "feeAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "商户已优惠金额",
  //   propName: "merYhAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "营销已优惠金额",
  //   propName: "marketingYhAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "累计充值金额",
  //   propName: "chargeAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "累计消费金额",
  //   propName: "saleAmt",
  //   precision: 2,
  //   width: "150px",
  // },
  // {
  //   label: "时间单位",
  //   propName: "timeUnit",
  // },
  // {
  //   label: "时间间隔",
  //   propName: "timeNum",
  // },
  // {
  //   label: "更新人",
  //   propName: "updName",
  //   width: "180px",
  // },
  // {
  //   label: "更新时间",
  //   propName: "updTime",
  //   width: "180px",
  // },
]);
const payCols = refdata.columnsRef([
  {
    label: "充值总笔数",
    propName: "txnCnt",
  },
  {
    label: "充值总金额",
    propName: "txnAmt",
  },
]);
const searchField = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    rules: [
      {
        required: true,
        message: "请选择机构",
      },
    ],
    onChange: onOrgSelect,
    span: 10,
  },
  {
    label: "批量充值申请",
    uploadProps: {
      uploadMethod: preChargeBatch,
      fileType: "xls",
      listType: "xls",
      query: {},
    },
    propName: "import",
    disabled: choosed,
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
    span: 10,
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填手机号",
    span: 10,
  },
  {
    selectProps: {},
    label: "用户渠道",
    propName: "vipType",
    options: appTypeStr,
    placeholder: "用户渠道",
    span: 10,
    // defaultValue: '2',
  },
  // {
  //   inputProps: {},
  //   label: "银行编号",
  //   propName: "bankId",
  //   placeholder: "银行编号",
  //   span: 10,
  // },
]);

const walletChgField = refdata.itemsRef([
  {
    uploadProps: {
      uploadMethod: uploadImageInfo,
      listType: "picture-card",
      showFileList: true,
      maxCount: 1,
    },
    label: "图片",
    propName: "imagePath",
    placeholder: "请选择图片",
    span: 24,
  },
  {
    numberProps: {},
    label: "交易额度",
    propName: "txnAmt",
    placeholder: "请输入交易额度",
    rules: [
      {
        required: true,
        message: "请输入交易额度",
      },
    ],
  },
]);

const tableData = ref([] as userWalletInfoDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await userWalletInfoList<userWalletInfoDataFace>(
    seach.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: userWalletInfoDataFace) {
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

let vipData = ref();
async function queryVipInfo(searchParams: any) {
  let data: any = await wallet.queryVip(searchParams);
  if (data.code === "-1") return;
  dlgVisible.value = data.code === undefined;
  vipData.value = {
    orgCode: data.vipInfo.orgCode,
    orgName: data.vipInfo.orgName,
    vipNo: data.vipInfo.vipNo,
    vipName: data.vipInfo.vipName, //可用金额
    mobilePhone: data.vipInfo.mobilePhone,
    nickName: data.vipInfo.nickName,
    vipType: data.vipInfo.vipType,
    name: data.acc ? data.acc.name : null,
    amt: data.acc ? data.acc.amt : null, //金额
    avaAmt: data.acc ? data.acc.avaAmt : null, //可用金额
    status: data.acc ? data.acc.status : null,
  };

  console.log("==>", vipData.value);
}
const walletForm = ref();
const oper = ref();
const operTitle = ref("");
const dlgVisible = ref(false);

function chargeTap() {
  oper.value = wallet.charge;
  operTitle.value = "立即充值";
  walletForm?.value.submitForm(queryVipInfo);
}
function preChargeTap() {
  oper.value = wallet.preCharge;
  operTitle.value = "充值申请";
  walletForm?.value.submitForm(queryVipInfo);
}
function adjustTap() {
  oper.value = wallet.adjust;
  operTitle.value = "调账";
  walletForm?.value.submitForm(queryVipInfo);
}

const chgForm = ref();
function handleOk() {
  chgForm.value.submitForm(submitChgForm);
}
function handleCancel() {
  dlgVisible.value = false;
}
/**
 * 上传凭证
 */
// 上传图片

const imagePath = ref("");
async function uploadImageInfo(data: FormData, params: any) {
  let uploadItem = walletChgField.value[0];
  params = uploadItem.uploadProps.query;
  const result: any = await uploadImage(data, params);
  imagePath.value = result[0].detail;
  // console.log('result', imagePath.value);
}
const res = ref();
async function submitChgForm(searchParams: any) {
  let params = Object.assign(searchParams, vipData.value);
  params.certificatePath = imagePath.value;
  console.log("params", params);
  // return false;
  // 前面有将对应接口方法 赋值在 oper 中，这里直接用oper.value即可调用相应的接口
  let data = await oper.value(params);
  console.log("==>", data);
  // if(data.code === '0')
  message.success("交易成功！");
  dlgVisible.value = false;
  res.value = {
    txnType: operTitle.value,
    txnAmt: params.txnAmt,
    message: "交易成功",
  };
}

function downloadBatchTemp() {
  downloadTemp("chargeTemplate.xlsx", "批量充值模版");
}

function onOrgSelect(code: String) {
  choosed.value = false
  let uploadItem = searchField.value[1];
  uploadItem.disabled = !code;
  uploadItem.uploadProps.query = {
    orgCode: code,
  };
}

const payTxn: any = ref({});
const isShow = ref(false);
async function preChargeBatch(data: FormData, params: any) {
  let uploadItem = searchField.value[1];
  params = uploadItem.uploadProps.query;
  if (!params.orgCode) {
    message.warning("请选择机构");
    return;
  }
  let url = "/userAccount/chargeBatch";
  payTxn.value = await file.upload(data, params, url);
  isShow.value = true;
}

function payOk() {
  isShow.value = false;
  location.reload();
}
</script>

<template>
  <div>
    <cu-card>
      <cu-form :form-items="searchField" ref="walletForm"></cu-form>
    </cu-card>

    <cu-card>
      <div>
        <cu-button
          size="default"
          color="#409eff"
          name="walletChg:charge"
          @click="chargeTap"
          >立即充值</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          name="walletChg:preCharge"
          @click="preChargeTap"
          >充值申请</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          name="walletChg:adjust"
          @click="adjustTap"
          >账户调整</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          name="walletChg:chargeBatch"
          @click="downloadBatchTemp"
          >批量充值模版</cu-button
        >
      </div>
    </cu-card>

    <cu-dialog
      width="680px"
      :title="operTitle"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-descriptions :items="vipCols" :value="vipData"></cu-descriptions
      ><br />
      <cu-form :form-items="walletChgField" ref="chgForm" :span="12"></cu-form>
    </cu-dialog>

    <cu-dialog
      width="680px"
      title="充值信息"
      :visible="isShow"
      @ok="payOk"
      @cancel="payOk"
      cancelText=""
    >
      <cu-descriptions :items="payCols" :value="payTxn"></cu-descriptions>
    </cu-dialog>

    <cu-descriptions
      :items="resultCols"
      :value="res"
      :column="2"
    ></cu-descriptions
    ><br />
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
