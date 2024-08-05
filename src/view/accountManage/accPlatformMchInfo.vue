<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { refdata } from "@/hooks/refdata";
import { accPlatformMchInfoList } from "@/api/accountManage/accountManage"; //接口
import { accPlatformMchInfoFace } from "@/interface/accountManage";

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
    label: "平台编码",
    propName: "platformId",
  },
  {
    label: "商户号",
    propName: "mid",
  },
  {
    label: "商户密钥",
    propName: "mchKey",
  },
  {
    label: "pos号",
    propName: "posNo",
  },
  {
    label: "操作员号",
    propName: "operNo",
  },
  {
    label: "取现渠道",
    propName: "cashChannel",
  },
  {
    label: "appId",
    propName: "appId",
  },
  {
    label: "备注",
    propName: "memo",
    width: "250px",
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
    label: "商户号",
    propName: "mid",
    placeholder: "请填写商户号",
  },
  {
    inputProps: {},
    label: "平台编码",
    propName: "platformId",
    placeholder: "请填写平台编码",
  },
  {
    inputProps: {},
    label: "pos号",
    propName: "posNo",
    placeholder: "请填写pos号",
  },
  {
    inputProps: {},
    label: "操作员号",
    propName: "operNo",
    placeholder: "请填写操作员号",
  },
  {
    inputProps: {},
    label: "取现渠道",
    propName: "cashChannel",
    placeholder: "请填写取现渠道",
  },
  {
    inputProps: {},
    label: "appId",
    propName: "appId",
    placeholder: "请填写appId",
  },
]);
const tableData = ref([] as accPlatformMchInfoFace[]);
let search = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await accPlatformMchInfoList<accPlatformMchInfoFace>(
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
      name="accPlatformMchInfo:query"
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