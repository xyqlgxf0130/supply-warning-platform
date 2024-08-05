<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { carProperty, vipStatus, vipType } from "@/api/cfg";
import { userWalletInfoList } from "@/api/merchant/userWallet";
import { userWalletInfoDataFace } from "@/interface/merchant";
import { file } from "@/api/fileApi";
import * as accBatch from "@/api/sys/accBatch";
import { downloadTemp } from "@/api/export/xls";
import { message } from "@/utils/ui/";
import { dateTool } from "@/utils/dateTool";

const loading = ref(false);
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
    label: "用户编号",
    propName: "vipNo",
    width: "200px",
  },
  {
    label: "状态",
    propName: "status",
    options: vipStatus,
    width: "200px",
  },
  {
    label: "用户类型",
    propName: "vipType",
    options: vipType,
    width: "200px",
  },

  {
    label: "钱包名称",
    propName: "name",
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
const prevDateTime = dateTool.dayEnd("-1");
const prevDate = prevDateTime.substring(0, 10);

const searchField = refdata.itemsRef([
  {
    label: "清算日期",
    datePicker: {},
    propName: "clearDateStr",
    placeholder: "请选择日期",
    rules: [
      {
        required: true,
        message: "请选择日期",
      },
    ],
    onChange: onOrgSelect,
    span: 10,
    defaultValue: prevDate,
  },
  {
    label: "清算时间",
    datePicker: {
      showTime: true,
      // isRange:true,
    },
    propName: "clearMaxTime",
    placeholder: "清算交易最大时间",
    rules: [
      {
        required: true,
        message: "请选择时间",
      },
    ],
    onChange: onOrgSelect,
    span: 12,
    defaultValue: prevDateTime,
  },
  // {
  //   label: "批量充值",
  //   uploadProps: {
  //     uploadMethod: chargeUpload,
  //     fileType: "xls",
  //     listType: "xls",
  //     query: {},
  //   },
  //   propName: "import",
  //   disabled: true,
  // },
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
    numberProps: {},
    label: "交易额度",
    propName: "txnAmt",
    placeholder: "请输入交易额度",
    rules: [
      {
        required: true,
        message: "请选择机构",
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
  let data: any = {}; // await queryVip(searchParams);
  if (data.code === "-1") return;
  dlgVisible.value = data.code === undefined;
  vipData.value = {
    orgCode: data.vipInfo.orgCode,
    vipNo: data.vipInfo.vipNo, //可用金额
    mobilePhone: data.vipInfo.mobilePhone,
    nickName: data.vipInfo.nickName,
    name: data.acc.name,
    amt: data.acc.amt, //金额
    avaAmt: data.acc.avaAmt, //可用金额

    vipType: data.vipInfo.vipType,
    status: data.acc.status,
  };
  // console.log('==>', dlgVisible.value )
}
const searchForm = ref();
const oper = ref();
const operTitle = ref("");
const dlgVisible = ref(false);

function setClearDate() {
  oper.value = accBatch.setClearDate;
  operTitle.value = "设置清算日期";
  searchForm?.value.submitForm(submitChkForm);
}
function initTmp() {
  oper.value = accBatch.initTmp;
  operTitle.value = "初始化临时表";
  searchForm?.value.submitForm(submitChkForm);
}
function checkAccountTrans() {
  oper.value = accBatch.checkAccountTrans;
  operTitle.value = "账户交易检查";
  searchForm?.value.submitForm(submitChkForm);
}
function checkAllAmt() {
  oper.value = accBatch.checkAllAmt;
  operTitle.value = "账户总分平衡";
  searchForm?.value.submitForm(submitChkForm);
}
function toHis() {
  oper.value = accBatch.toHis;
  operTitle.value = "交易转历史";
  searchForm?.value.submitForm(submitChkForm);
}
function nextClearReady() {
  oper.value = accBatch.nextClearReady;
  operTitle.value = "下一个清算日";
  searchForm?.value.submitForm(submitChkForm);
}
function personalLedger() {
  oper.value = accBatch.personalLedger;
  operTitle.value = "个人账户总账";
  searchForm?.value.submitForm(submitChkForm);
}
function companyLedger() {
  oper.value = accBatch.companyLedger;
  operTitle.value = "公司账户总账";
  searchForm?.value.submitForm(submitChkForm);
}
function companyBillCreate() {
  oper.value = accBatch.companyBillCreate;
  operTitle.value = "企业账单";
  searchForm?.value.submitForm(submitChkForm);
}
function personalClearCreate() {
  oper.value = accBatch.personalClearCreate;
  operTitle.value = "个人账单";
  searchForm?.value.submitForm(submitChkForm);
}
function mchClearInfo() {
  oper.value = accBatch.mchClearInfo;
  operTitle.value = "个人账单";
  searchForm?.value.submitForm(submitChkForm);
}

const chgForm = ref();
function handleOk() {
  chgForm.value.submitForm(submitChkForm);
}
function handleCancel() {
  dlgVisible.value = false;
}

const res = ref();
async function submitChkForm(searchParams: any) {
  let params = Object.assign(searchParams, vipData.value);
  let data = await oper.value(params);
  message.success("交易成功！");
  dlgVisible.value = false;
  res.value = {
    txnType: operTitle.value,
    message: "交易成功",
  };
}

function downloadBatchTemp() {
  downloadTemp("chargeTemplate", "批量充值模版");
}

function onOrgSelect(code: String) {
  let uploadItem = searchField.value[1];
  uploadItem.disabled = !code;
  uploadItem.uploadProps.query = {
    orgCode: code,
  };
}
async function chargeUpload(data: FormData, params: any) {
  let uploadItem = searchField.value[1];
  params = uploadItem.uploadProps.query;
  let url = "/userAccount/chargeBatch";
  const res = await file.upload(data, params, url);
  // if (res == true) isShowInto.value = false;
  setTimeout(() => {
    getTableData();
  }, 1000);
}
</script>

<template>
  <div>
    <cu-card>
      <cu-form :form-items="searchField" ref="searchForm"></cu-form>
    </cu-card>

    <cu-card>
      <div>
        <cu-button
          size="default"
          color="#409eff"
          @click="setClearDate"
          name="check:setClearDate"
          >设置清算日期</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="initTmp"
          name="check:initTmp"
          >初始化临时表</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="checkAccountTrans"
          name="check:checkAccountTrans"
          >交易明细检查</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="checkAllAmt"
          name="check:checkAllAmt"
          >账户总分平衡</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="toHis"
          name="check:toHis"
          >交易转历史</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="nextClearReady"
          name="check:nextClearReady"
          >下一个清算日</cu-button
        >
        <br /><br />
        <cu-button
          size="default"
          color="#409eff"
          @click="companyLedger"
          name="check:companyLedger"
          >企业账户统计</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="personalLedger"
          name="check:personalLedger"
          >个人账户统计</cu-button
        >

        <cu-button
          size="default"
          color="#409eff"
          @click="companyBillCreate"
          name="check:companyBillCreate"
          >企业账单</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="personalClearCreate"
          name="check:personalClearCreate"
          >个人账单</cu-button
        >
        <cu-button
          size="default"
          color="#409eff"
          @click="mchClearInfo"
          name="check:mchClearInfo"
          >商户结算单</cu-button
        >
      </div>
    </cu-card>

    <cu-descriptions
      :items="resultCols"
      :value="res"
      :column="2"
    ></cu-descriptions
    ><br />
    <!-- <cu-dialog
      width="680px"
      :title="operTitle"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-descriptions :items="vipCols" :value="vipData" ></cu-descriptions><br/>
      <cu-form :form-items="walletChgField" ref="chgForm" :span="12"></cu-form>
    </cu-dialog> -->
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