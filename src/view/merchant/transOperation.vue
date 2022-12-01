<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { transOperationList } from "@/api/merchant/transOperation";
import { transOperationDataFace } from "@/interface/merchant";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "issuId",
    propCode: "orgName",
    width:'200px'
  },
  {
    label: "银行编号",
    propName: "bankId",
    width:'200px'
  },
  {
    label: "用户编号",
    propName: "userId",
    width:'180px'
  },
  {
    label: "操作类型",
    propName: "oprType",
    width:'200px'
  },
  {
    label: "旧参数",
    propName: "oldParams",
    width:'200px'
  },
  {
    label: "新参数",
    propName: "newParams",
    width:'200px'
  },
  {
    label: "状态",
    propName: "status",
    width:'200px'
  },
  {
    label: "失败信息",
    propName: "errMsg",
    width:'200px'
  },
  {
    label: "创建人",
    propName: "crtName",
  },
  {
    label: "创建时间",
    propName: "crtTime",
    width:'180px'
  },
  {
    label: "更新人",
    propName: "updName",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width:'180px'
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
    label: "用户编号",
    propName: "userId",
    placeholder: "请填写用户编号",
  },
  {
    selectProps: {},
    label: "操作类型",
    propName: "oprType",
    placeholder: "请选择操作类型",
  },
  {
    selectProps: {},
    label: "状态",
    propName: "status",
    placeholder: "请选择状态",
  },
]);

const tableData = ref([] as transOperationDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await transOperationList<transOperationDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: transOperationDataFace) {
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
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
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