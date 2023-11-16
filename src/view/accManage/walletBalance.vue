<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { walletQuerySalary,walletDownload } from "@/api/merchant/userWallet";
import { WalletBalanceDataFace } from "@/interface/merchant";
import { vipDepartList } from '@/api/base/vipDepart';
import { vipDepartFace } from '@/interface/baseuserFace';
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "会员",
    propName: "vipNo",
    propCode: "vipName",
    width: "400px",
  },
  // {
  //   label: "部门",
  //   propName: "departNo",
  //   propCode: "departName",
  //   width: "400px",
  // },
  {
    label: "余额",
    propName: "amt",
  },
  {
    label: "累计消费金额",
    propName: "saleAmt",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    inputProps: {},
    label: "会员名称",
    propName: "vipName",
    placeholder: "请填写会员名称",
  },
  // {
  //   selectProps: {},
  //   label: '部门',
  //   propName: 'departNo',
  //   placeholder: '请选择部门',
  // },
]);

const tableData = ref([] as WalletBalanceDataFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");

// 获取部门
async function getDepartOptions() {
  let params = { pageSize:99, page: 1 };
  const departOptions = await vipDepartList<vipDepartFace>({},params);
  searchFormItems.departNo.options = departOptions.rows.map((item) => {
    return {
      label: item.departName,
      value: item.departNo,
    };
  });
}

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await walletQuerySalary<WalletBalanceDataFace>(
    search.value,
    params
  );
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: WalletBalanceDataFace) {
  if (searchParams) {
    // 执行查询
    search.value = searchParams;
    if (!search.value.orgCode) {
      delete search.value.orgCode;
    }
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    search.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function putOut() {
  let exportPage = 'xls/exportUserAccountSalary';
  // 方山食堂单独接口
  walletDownload(exportPage, search.value, '钱包余额汇总').then(() => {
    message.success('导出成功');
  });
}

onMounted(() => {
  // getDepartOptions();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button type="primary" @click="putOut" name="walletBalance:export">
        导 出
      </cu-button>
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
