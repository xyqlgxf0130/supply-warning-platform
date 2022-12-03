<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { carProperty, vipStatus } from "@/api/cfg";
import { userWalletInfoList } from "@/api/merchant/userWallet";
import { userWalletInfoDataFace } from "@/interface/merchant";
import { file } from "@/api/fileApi";
import { charge,adjust } from "@/api/account/userAccount";
import {downloadTemp} from "@/api/export/xls"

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
    label: "钱包名称",
    propName: "name",
    width: "200px",
  },
  {
    label: "银行编号",
    propName: "bankId",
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
    label: "手机号",
    propName: "phone",
    width: "200px",
  },
  {
    label: "通知次数",
    propName: "lowAmtNotifyNum",
    precision: 2,
    width: "100px",
  },
  // {
  //   label: "可用金额",
  //   propName: "avaAmt",
  //   precision: 2,
  //   width: "100px",
  // },
  // {
  //   label: "所有金额",
  //   propName: "amt",
  //   precision: 2,
  //   width: "100px",
  // },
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
  {
    label: "更新人",
    propName: "updName",
    width: "180px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "issuId",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "钱包名称",
    propName: "name",
    placeholder: "请填写钱包名称",
  },
  {
    inputProps: {},
    label: "银行编号",
    propName: "bankId",
    placeholder: "请填写银行编号",
  },
  {
    inputProps: {},
    label: "用户编号",
    propName: "vipNo",
    placeholder: "请填写用户编号",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: vipStatus,
    placeholder: "请选择状态",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "phone",
    placeholder: "请填写手机号",
  },
  // {
  //   inputProps: {},
  //   label: "营销活动编号",
  //   propName: "actId",
  //   placeholder: "请填写营销活动编号",
  // },
]);

const walletChgData = refdata.itemsRef([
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
    span: 8,
  },
  {
    label: "批量充值",
    uploadProps: {
      uploadMethod: chargeUpload,
      fileType: "xls",
      listType: "text",
      query: {},
    },
    propName: "import",
    disabled: true,
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
    span: 8,
    rules: [
      {
        required: true,
        message: "请选择机构",
      },
    ],
  },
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
  let data = await userWalletInfoList<userWalletInfoDataFace>(seach.value, params);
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

const walletForm =  ref()
const oper = ref()
function chargeTap(){
  oper.value = charge
  walletForm?.value.submitForm(handleOk)
}
function adjustTap(){
  oper.value = adjust
  walletForm?.value.submitForm(handleOk)
}

async function handleOk(searchParams: userWalletInfoDataFace) {
  let data = await oper.value(searchParams);

}

function downloadBatchTemp(){
  downloadTemp( 'chargeTemplate.xlsx', '批量充值模版')
}

function onOrgSelect(code: String) {
  let uploadItem = walletChgData.value[1];
  uploadItem.disabled = !code;
  uploadItem.uploadProps.query = {
    orgCode: code,
  };
}
async function chargeUpload(data: FormData, params: any) {
  let uploadItem = walletChgData.value[1];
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
      <cu-form :form-items="walletChgData" ref="walletForm"></cu-form>
    </cu-card>  
    
    <cu-card>
      <div style="text-align: right" >
        <cu-button size="default" color="#409eff" @click="downloadBatchTemp">批量充值模版</cu-button>
        <cu-button size="default" color="#409eff" @click="chargeTap">充值</cu-button>
        <cu-button size="default" color="#409eff" @click="adjustTap">账户调整</cu-button>
      </div> 
    </cu-card>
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