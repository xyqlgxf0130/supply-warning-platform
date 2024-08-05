<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { accTxnType, transStatus, moneyTypes } from "@/api/cfg";
import {
  transBillList,
  preChargeAudit,
  transDownload,
} from "@/api/order/trans";
import { transFace } from "@/interface/order";
import { sysTransList } from "@/api/merchant/transType";
import { transDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";
import { message } from "@/utils/ui/";
import { useRoute, useRouter } from "vue-router";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(-30);
const router = useRouter();
const route = useRoute();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "交易时间",
    propName: "updTime",
    width: "180px",
  },
  {
    label: "订单号",
    propName: "id",
    width: "200px",
  },
  // {
  //   label: "单据号",
  //   propName: "transOrderId",
  //   width:'200px'
  // },
  {
    label: "交易类型",
    propName: "txnType",
  },
  // {
  //   label: '钱包类型',
  //   propName: 'walletType',
  //   options: moneyTypes,
  //   width: '110px',
  // },
  // {
  //   label: '会员号',
  //   propName: 'vipNo',
  //   propCode: 'vipName',
  //   width: '280px',
  // },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "100px",
  },
  // {
  //   label: '实付金额',
  //   propName: 'payAmt',
  //   precision: 2,
  //   width: '120px',
  // },
  {
    label: "返利金额",
    propName: "disctAmt",
    precision: 2,
    width: "100px",
  },
  // {
  //   label: '余额',
  //   propName: 'balAmt',
  //   precision: 2,
  //   width: '100px',
  // },
  {
    label: "订单状态",
    propName: "status",
    options: transStatus,
  },
  // {
  //   label: '钱包编号',
  //   propName: 'walletId',
  //   width: '200px',
  // },
  // {
  //   label: '银行编号',
  //   propName: 'bankId',
  // },
  // {
  //   label: '原订单号',
  //   propName: 'srcId',
  //   width: '200px',
  // },
  // {
  //   label: '已处理金额',
  //   propName: 'checkedAmt',
  //   precision: 2,
  // },
  // {
  //   label: "交易种类",
  //   propName: "category",
  // },
  // {
  //   label: '清算日期',
  //   propName: 'clearDate',
  // },
  // {
  //   label: '手续费',
  //   propName: 'fee',
  //   precision: 2,
  // },
  // {
  //   label: '结算日期',
  //   propName: 'settleDate',
  // },
  // {
  //   label: "平台订单号",
  //   propName: "platformTransId1",
  // },
  // {
  //   label: "平台状态",
  //   propName: "platformStatus1",
  // },
  // {
  //   label: "平台信息",
  //   propName: "platformMsg1",
  // },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
]);
const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "请求时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    // defaultValue: txnSearchDate,
    placeholder: "请求时间",
  },
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  // {
  //   inputProps: {},
  //   label: '单据号',
  //   propName: 'transOrderId',
  //   placeholder: '请填写单据号',
  // },
  // {
  //   inputProps: {},
  //   label: '平台订单号',
  //   propName: 'platformTransId1',
  //   placeholder: '请填写平台订单号',
  // },
  // {
  //   inputProps: {},
  //   label: '钱包编号',
  //   propName: 'walletId',
  //   placeholder: '请填写钱包编号',
  // },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    selectProps: {},
    label: "订单状态",
    propName: "status",
    options: transStatus,
    placeholder: "请选择订单状态",
  },
]);

const tableData = ref([] as transFace[]);
let seach = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");

const searchForm = ref<null | HTMLFormElement>(null);
// 跳转到此页面默认直接搜索

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  // console.log('walletId', route.query.walletId);
  if (route.query.walletId) {
    let walletId = route.query.walletId;
    seach.value.walletId = walletId;
    seach.value.startTime = "";
    seach.value.endTime = "";
    let startTime = "";
    let endTime = "";
    let txntimeRange = [startTime, endTime];
    if (searchForm.value) {
      searchForm.value.setFormVal({
        walletId,
        startTime,
        endTime,
        txntimeRange,
      });
    }
    route.query.walletId = "";
  }
  let data = await transBillList<transFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: transFace) {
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

async function getTxnType() {
  const txnType = await sysTransList<transDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.txnType.options = tableColsItems.txnType.options =
    txnType.rows.map((item) => {
      return {
        label: item.name,
        value: item.id,
      };
    });
}

const txnCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    // width: '100px',
  },
  {
    label: "交易时间",
    propName: "updTime",
    // width: '180px',
  },
  {
    label: "订单号",
    propName: "id",
    // width: '200px',
  },
  {
    label: "交易类型",
    propName: "txnType",
  },
  // {
  //   label: '钱包类型',
  //   propName: 'walletType',
  //   options: moneyTypes,
  //   width: '110px',
  // },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    // width: '100px',
  },
  // {
  //   label: '实付金额',
  //   propName: 'payAmt',
  //   precision: 2,
  //   width: '120px',
  // },
  {
    label: "返利金额",
    propName: "disctAmt",
    precision: 2,
    // width: '100px',
  },
  // {
  //   label: '余额',
  //   propName: 'balAmt',
  //   precision: 2,
  //   width: '100px',
  // },
  {
    label: "订单状态",
    propName: "status",
    options: transStatus,
    span: 2,
  },
  {
    label: "交易凭证",
    propName: "certificatePath",
    imageProps: true, //是否是图片
    preview: true, // 图片是否预览
    span: 2,
  },
]);

const walletChgField = refdata.itemsRef([
  {
    inputProps: {},
    label: "交易id",
    propName: "id",
    placeholder: "请输入交易额度",
    rules: [
      {
        required: true,
        message: "请选择机构",
      },
    ],
  },
]);
const operTitle = ref("充值审核");
const dlgVisible = ref(false);
const chgForm = ref();
function handleOk() {
  // chgForm.value.submitForm(submitChgForm)
  submitChgForm({ id: txnData.value.id });
}
function handleCancel() {
  dlgVisible.value = false;
}
const res = ref();
const txnData = ref();
async function submitChgForm(searchParams: any) {
  let params = Object.assign(searchParams, txnData.value);
  let data = await preChargeAudit(params);
  // console.log('==>', data )
  // if(data.code === '0')
  message.success("交易成功！");
  dlgVisible.value = false;
  res.value = {
    txnType: operTitle.value,
    txnAmt: params.txnAmt,
    message: "交易成功",
  };
  setTimeout(() => {
    getTableData();
  }, 1000);
}
function chkTxn(row: any) {
  txnData.value = row;
  console.log("row", row);
  dlgVisible.value = true;
}

function putOut() {
  let exportPage = "xls/exportTransBillRecord";
  transDownload(exportPage, seach.value, "资金审核汇总").then(() => {
    message.success("导出成功");
  });
}

onMounted(() => {
  getTxnType();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="transBill:query"
    >
      <cu-button type="primary" @click="putOut"> 导 出 </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="120px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }" v-if="true">
        <button-grp style="display: flex; justify-content: center">
          <cu-button
            @click="chkTxn(scope)"
            color="#3366FF"
            shape="round"
            size="small"
            icon-name="eye"
            label="审核"
            name="billCheck:apply"
            v-if="scope.status === 'O'"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>

    <cu-dialog
      width="700px"
      :title="operTitle"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-descriptions :items="txnCols" :value="txnData"> </cu-descriptions>
      <!-- <br /> -->
      <!-- <cu-form :form-items="walletChgField" ref="chgForm" :span="12"></cu-form> -->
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
