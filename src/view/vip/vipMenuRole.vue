<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { vipInfoList } from "@/api/vip/vipManage";
import { vipMenuRoleFace } from "@/interface/vip";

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
    label: "会员号",
    propName: "vipNo",
  },
  {
    label: "小程序菜单编号",
    propName: "menuId",
  },
  {
    label: "菜单名称",
    propName: "menuName",
  },
  {
    label: "菜单类型",
    propName: "menuType",
  },
  {
    label: "菜单路径",
    propName: "menuPath",
  },
  {
    label: "菜单图片",
    propName: "menuImg",
  },
  {
    label: "优先级顺序",
    propName: "priority",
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
    label: "会员号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },

  {
    inputProps: {},
    label: "菜单编号",
    propName: "menuId",
    placeholder: "小程序菜单编号",
  },
  {
    inputProps: {},
    label: "菜单名称",
    propName: "menuName",
    placeholder: "小程序菜单名称",
  },

  {
    selectProps: {},
    label: "菜单类型",
    propName: "menuType",
    // options: vipType,
    placeholder: "小程序菜单类型",
  },
  {
    numberProps: {},
    label: "优先级顺序",
    propName: "priority",
    placeholder: "优先级顺序",
  },
]);

const tableData = ref([] as vipMenuRoleFace[]);
let search = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipInfoList<vipMenuRoleFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipMenuRoleFace) {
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
