<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accRptCompanyLedgerList } from "@/api/accountManage/accountManage"; //接口
import { accRptCompanyLedgerFace } from "@/interface/accountManage";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构名称",
    propName: "orgCode",
    propCode: "orgName",
    width: "250px",
  },
  {
    label: "企业编号",
    propName: "vipNo",
  },
  {
    label: "银行编码",
    propName: "bankId",
  },
  {
    label: "清算日期",
    propName: "clearDate",
  },
  {
    label: "帐户总余额",
    propName: "amt",
    precision: 2,
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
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
    label: "银行编码",
    propName: "bankId",
    placeholder: "请填写银行编码",
  },
  {
    inputProps: {},
    label: "企业编号",
    propName: "vipNo",
    placeholder: "请填写企业编号",
  },
]);
const tableData = ref([] as accRptCompanyLedgerFace[]);
let search = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await accRptCompanyLedgerList<accRptCompanyLedgerFace>(
    search.value,
    params
  );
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

onMounted(() => {});
</script>


<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="accRptCompanyLedger:query"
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