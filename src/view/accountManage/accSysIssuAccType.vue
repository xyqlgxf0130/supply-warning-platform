<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accSysIssuAccTypeList } from "@/api/accountManage/accRptMchSettle"; //接口
import { accSysIssuAccTypeFace } from "@/interface/accountManage";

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
    label: "参数名称",
    propName: "argName",
  },
  {
    label: "参数值",
    propName: "argValue",
  },
  {
    label: "备注",
    propName: "memo",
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
    label: "参数名称",
    propName: "argName",
    placeholder: "请填写参数名称",
  },
  {
    inputProps: {},
    label: "参数值",
    propName: "argValue",
    placeholder: "请填写参数值",
  },
]);
const tableData = ref([] as accSysIssuAccTypeFace[]);
let search = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await accSysIssuAccTypeList<accSysIssuAccTypeFace>(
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
    <cu-action :form-items="searchFiled" @search="searchChange"> </cu-action>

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