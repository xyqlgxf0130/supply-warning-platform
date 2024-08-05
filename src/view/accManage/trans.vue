<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { accTxnType, transStatus, carProperty, moneyTypes } from "@/api/cfg";
import { transList, transDownload } from "@/api/order/trans";
import { transFace } from "@/interface/order";
import { sysTransList } from "@/api/merchant/transType";
import { transDataFace } from "@/interface/merchant";
import { sysBankList } from "@/api/basicInformation/sysBank";
import { sysBankDataFace } from "@/interface/basicInformation";
import jsonTool from "@/utils/jsonTool";
import datetool from "@/utils/dateTool";
import { message, Modal } from "@/utils/ui";
import { useRoute, useRouter } from "vue-router";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const txnSearchDate = datetool.dayRange(-1);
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
    propName: "orderNo",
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
  {
    label: "钱包类型",
    propName: "walletType",
    options: moneyTypes,
    width: "110px",
  },
  {
    label: "会员号",
    propName: "vipNo",
    propCode: "realName",
    width: "280px",
  },
  // {
  //   label: "车辆类型",
  //   propName: "carProperty",
  //   options: carProperty,
  // },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "实付金额",
    propName: "payAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "返利金额",
    propName: "disctAmt",
    precision: 2,
    width: "100px",
  },
  // {
  //   label: "账单金额",
  //   propName: "orderAmt",
  //   precision: 2,
  //   width:'100px'
  // },
  // {
  //   label: "商户优惠金额",
  //   propName: "merYhAmt",
  //   precision: 2,
  //   width:'120px'
  // },
  // {
  //   label: "营销优惠金额",
  //   propName: "marketingYhAmt",
  //   precision: 2,
  //   width:'120px'
  // },
  {
    label: "余额",
    propName: "balAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "订单状态",
    propName: "status",
    options: transStatus,
  },
  {
    label: "钱包编号",
    propName: "walletId",
    width: "200px",
  },
  {
    label: "银行编号",
    propName: "bankId",
  },
  {
    label: "商户信息",
    propName: "mch",
    width: "180px",
  },
  {
    label: "原消费单号",
    propName: "srcId",
    width: "200px",
  },
  {
    label: "已处理金额",
    propName: "checkedAmt",
    precision: 2,
  },
  // {
  //   label: "交易种类",
  //   propName: "category",
  // },
  {
    label: "清算日期",
    propName: "clearDate",
  },
  {
    label: "手续费",
    propName: "fee",
    precision: 2,
  },
  {
    label: "结算日期",
    propName: "settleDate",
  },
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
    defaultValue: txnSearchDate,
    placeholder: "请求时间",
  },
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "单据号",
    propName: "transOrderId",
    placeholder: "请填写单据号",
  },
  {
    inputProps: {},
    label: "平台订单号",
    propName: "platformTransId1",
    placeholder: "请填写平台订单号",
  },
  {
    inputProps: {},
    label: "钱包编号",
    propName: "walletId",
    placeholder: "请填写钱包编号",
  },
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
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
  {
    selectProps: {},
    label: "银行编号",
    propName: "bankId",
    placeholder: "请选择银行",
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
  let data = await transList<transFace>(seach.value, params);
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

async function getBank() {
  const bank = await sysBankList<sysBankDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.bankId.options = bank.rows.map((item) => {
    return {
      label: item.name,
      value: item.id,
    };
  });
}

// 跳转钱包交易
function toTransAcc(row: transFace) {
  router.push({
    path: "/trans-acc",
    query: {
      transId: row.orderNo,
    },
  });
}

// 跳转钱包交易
function toTransAccLock(row: transFace) {
  router.push({
    path: "/trans-accLock",
    query: {
      transId: row.orderNo,
    },
  });
}

function putOut() {
  let exportPage = "xls/exportTrans";
  transDownload(exportPage, seach.value, "钱包交易汇总").then(() => {
    message.success("导出成功");
  });
}

onMounted(() => {
  getTxnType();
  getBank();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="trans:query"
    >
      <cu-button type="primary" @click="putOut"> 导 出 </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="180px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      :defaultExpandAll="true"
      @pagechange="getTableData"
    >
      <template #action="{ scope }" v-if="true">
        <button-grp style="display: flex; justify-content: center">
          <cu-button
            @click="toTransAcc(scope)"
            color="#3366FF"
            shape="round"
            size="small"
            icon-name="eye"
            label="流水"
          >
          </cu-button>
          <cu-button
            @click="toTransAccLock(scope)"
            color="#3366FF"
            shape="round"
            size="small"
            icon-name="eye"
            label="锁定流水"
          >
          </cu-button>
        </button-grp>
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
