<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { carProperty, accStatus } from "@/api/cfg";
import { userAccountList, accountDownload } from "@/api/account/userAccount";
import { sysAccTypeList } from "@/api/account/sysAccType";
import { userAccountDataFace, sysAccTypeFace } from "@/interface/account";
import jsonTool from "@/utils/jsonTool";
import { useRoute } from "vue-router";
import { message, Modal } from "@/utils/ui";

const route = useRoute();
const walletId = route.query.walletId;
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
    label: "钱包编号",
    propName: "walletId",
    width: "200px",
  },
  {
    label: "账户类型",
    propName: "accType",
    width: "120px",
  },
  {
    label: "银行编号",
    propName: "bankId",
    width: "100px",
  },
  // {
  //   label: "车辆类型",
  //   propName: "carProperty",
  //   options: carProperty,
  // },
  {
    label: "余额",
    propName: "amt",
    precision: 2,
    width: "100px",
  },
  {
    label: "锁定金额",
    propName: "lockAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "上日余额",
    propName: "lastAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "上日锁定金额",
    propName: "lastLockAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "清算余额",
    propName: "clearAmt",
    precision: 2,
    width: "100px",
  },
  {
    label: "清算锁定金额",
    propName: "clearLockAmt",
    precision: 2,
    width: "120px",
  },
  {
    label: "状态",
    propName: "status",
    options: accStatus,
    width: "80px",
  },
  {
    label: "更新人",
    propName: "updName",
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
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "钱包编号",
    propName: "walletId",
    placeholder: "请填写钱包编号",
    defaultValue: walletId,
  },
  {
    inputProps: {},
    label: "银行编号",
    propName: "bankId",
    placeholder: "请填写银行编号",
  },
  {
    selectProps: {},
    label: "帐户类型",
    propName: "accType",
    placeholder: "请选择帐户类型",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    options: accStatus,
    placeholder: "请选择状态",
  },
]);

const tableData = ref([] as userAccountDataFace[]);
let seach = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");
const searchForm = ref();

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await userAccountList<userAccountDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: userAccountDataFace) {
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
  let exportPage = "xls/exportUserAccount";
  accountDownload(exportPage, seach.value, "账户资金汇总").then(() => {
    message.success("导出成功");
  });
}

onMounted(() => {
  getAccType();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="userAccount:query"
    >
      <cu-button type="primary" @click="putOut" name="userAccount:export">
        导 出
      </cu-button>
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
