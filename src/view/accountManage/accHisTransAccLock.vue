<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accHisTransAccLock } from "@/api/reconcile/reconcile"; //接口
import { accHisTransAccFace } from "@/interface/reconcile";
import { sysAccTypeList } from "@/api/account/sysAccType"; //账户类型
import { sysAccTypeFace } from "@/interface/account";
import { userWalletInfoList } from "@/api/merchant/userWallet"; //钱包
import { userWalletInfoDataFace } from "@/interface/merchant";
import { sysTransList } from "@/api/merchant/transType"; //交易类型
import { transDataFace } from "@/interface/merchant";
import { accProperty } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { useRoute } from "vue-router";
const route = useRoute();
const loading = ref(false);
const pageOptions = refdata.pageOptions();

const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgName",
    propCode: "orgCode",
    width: "150px",
  },
  {
    label: "交易编码",
    propName: "transId",
    width: "180px",
  },
  {
    label: "交易类型",
    propName: "txnType",
    width: "180px",
  },
  {
    label: "账号",
    propName: "account",
    width: "200px",
  },
  {
    label: "帐户类型",
    propName: "accType",
    width: "180px",
  },
  {
    label: "帐户性质",
    propName: "accProperty",
    options: accProperty,
    width: "180px",
  },
  {
    label: "钱包编码",
    propName: "walletId",
    width: "180px",
  },
  {
    label: "银行编码",
    propName: "bankId",
    width: "180px",
  },
  {
    label: "会员号",
    propName: "userId",
    width: "180px",
  },
  {
    label: "商户信息",
    propName: "mch",
    width: "180px",
  },
  {
    label: "退款原消费单号",
    propName: "srcId",
    width: "180px",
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
    label: "已处理金额",
    propName: "checkedAmt",
    precision: 2,
  },
  {
    label: "清算日期",
    propName: "clearDate",
    width: "180px",
  },
  {
    label: "结算日期",
    propName: "settleDate",
    width: "180px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "180px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "200px",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择发放机构",
  },
  {
    inputProps: {},
    label: "交易编码",
    propName: "transId",
    placeholder: "请填写交易编码",
  },
  {
    inputProps: {},
    label: "账号",
    propName: "account",
    placeholder: "请填写账号",
  },
  {
    selectProps: {},
    label: "钱包编码",
    propName: "walletId",
    placeholder: "请选择钱包编码",
  },
  {
    selectProps: {},
    label: "交易类型",
    propName: "txnType",
    placeholder: "请选择交易类型",
  },
  {
    inputProps: {},
    label: "银行编码",
    propName: "bankId",
    placeholder: "请填写银行编码",
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "userId",
    placeholder: "请填写会员号",
  },
  {
    inputProps: {},
    label: "退款原消费单号",
    propName: "srcId",
    placeholder: "请填写退款原消费单号",
  },
]);
const tableData = ref([] as accHisTransAccFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");
const searchForm = ref<null | HTMLFormElement>(null);
/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  if (route.query.transId) {
    let transId = route.query.transId;
    search.value.transId = transId;
    search.value.startTime = "";
    search.value.endTime = "";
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
  let data = await accHisTransAccLock<accHisTransAccFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}
/**
 * 获取数据相关
 * end
 */
async function getAccType() {
  const acctype = await sysAccTypeList<sysAccTypeFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  tableColsItems.accType.options = acctype.rows.map((item) => {
    return {
      label: item.name,
      value: item.id,
    };
  });
}

async function getWalletInfo() {
  const walletInfo = await userWalletInfoList<userWalletInfoDataFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  // searchFormItems.walletId.options = tableColsItems.walletId.options =
  //   walletInfo.rows.map((item) => {
  //     return {
  //       label: item.name,
  //       value: item.id,
  //     };
  //   });
}

async function getTransType() {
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

onMounted(() => {
  getAccType();
  getWalletInfo();
  getTransType();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="accHisTransAccLock:query"
    >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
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
