<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { addressDefault } from "@/api/cfg";
import { addressList } from "@/api/shopGoods/address";
import { AddressDataFace } from "@/interface/shopGoods";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "会员编号",
    propName: "userId",
  },
  {
    label: "姓名",
    propName: "receiverName",
  },
  {
    label: "手机号",
    propName: "receiverPhone",
  },
  {
    label: "地区",
    propName: "province",
    propShow: ["city", "area"],
    width: "250px",
  },
  {
    label: "详细地址",
    propName: "receiverAddress",
  },
  {
    label: "是否默认",
    propName: "defaultType",
    options: addressDefault,
  },
  {
    label: "更新时间",
    propName: "updTime",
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
    label: "姓名",
    propName: "receiverName",
    placeholder: "请填写姓名",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "receiverPhone",
    placeholder: "请填写手机号",
  },
]);

const tableData = ref([] as AddressDataFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await addressList<AddressDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: AddressDataFace) {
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
