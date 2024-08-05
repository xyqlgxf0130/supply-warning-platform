<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { accTxnType, accProperty, carProperty, moneyTypes } from "@/api/cfg";
import {
  transAccLockList,
  transLockDownload,
} from "@/api/account/transAccLock";
import { transAccFace, sysAccTypeFace } from "@/interface/account";
import { sysTransList } from "@/api/merchant/transType";
import { sysAccTypeList } from "@/api/account/sysAccType";
import { transDataFace } from "@/interface/merchant";
import jsonTool from "@/utils/jsonTool";
import { useRoute, useRouter } from "vue-router";
import { message, Modal } from "@/utils/ui";

const router = useRouter();
const route = useRoute();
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
    label: "交易时间",
    propName: "updTime",
    width: "200px",
  },
  {
    label: "账号",
    propName: "account",
    width: "200px",
  },
  {
    label: "交易流水号",
    propName: "transId",
    width: "200px",
  },
  {
    label: "交易类型",
    propName: "txnType",
  },
  {
    label: "账户类型",
    propName: "accType",
  },
  {
    label: "资金类型",
    propName: "accProperty",
    options: accProperty,
  },
  {
    label: "交易金额",
    propName: "txnAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "余额",
    propName: "balAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "钱包类型",
    propName: "walletType",
    options: moneyTypes,
    width: "110px",
  },
  {
    label: "钱包编号",
    propName: "walletId",
    expand: true,
    width: "200px",
  },
  // {
  //   label: "车辆类型",
  //   propName: "carProperty",
  //   options: carProperty,
  // },
  {
    label: "银行编号",
    propName: "bankId",
    expand: true,
  },
  {
    label: "会员号",
    propName: "vipNo",
    propCode: "vipName",
    width: "280px",
  },
  {
    label: "商户信息",
    propName: "mch",
    width: "250px",
  },
  {
    label: "原消费单号",
    propName: "srcId",
    expand: true,
    with: "150px",
  },
  {
    label: "已处理金额",
    propName: "checkedAmt",
    precision: 2,
    expand: true,
  },
  {
    label: "清算日期",
    propName: "clearDate",
    expand: true,
  },
  {
    label: "结算日期",
    propName: "settleDate",
    expand: true,
  },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "账号",
    propName: "account",
    placeholder: "请填写账号",
  },
  {
    inputProps: {},
    label: "交易编号",
    propName: "transId",
    placeholder: "请填写交易编号",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    selectProps: {},
    label: "账户类型",
    propName: "accType",
    placeholder: "请选择账户类型",
  },
  {
    selectProps: {},
    label: "帐户性质",
    propName: "accProperty",
    options: accProperty,
    placeholder: "请选择帐户性质",
  },
]);

const tableData = ref([] as transAccFace[]);
let seach = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");
const searchForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  if (route.query.transId) {
    let transId = route.query.transId;
    seach.value.transId = transId;
    seach.value.startTime = "";
    seach.value.endTime = "";
    let startTime = "";
    let endTime = "";
    let txntimeRange = [startTime, endTime];
    if (searchForm.value) {
      searchForm.value.setFormVal({
        transId,
        startTime,
        endTime,
        txntimeRange,
      });
    }
    route.query.transId = "";
  }
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await transAccLockList<transAccFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: transAccFace) {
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

async function getAccType() {
  const acctype = await sysAccTypeList<sysAccTypeFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.accType.options = tableColsItems.accType.options =
    acctype.rows.map((item) => {
      return {
        label: item.name,
        value: item.id,
      };
    });
}

function putOut() {
  let exportPage = "xls/exportTransAccLockRecord";
  transLockDownload(exportPage, seach.value, "锁定流水汇总").then(() => {
    message.success("导出成功");
  });
}

onMounted(() => {
  getTxnType();
  getAccType();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="transAccLock:query"
    >
      <cu-button type="primary" @click="putOut"> 导 出 </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="120px"
      :dataList="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
    >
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
