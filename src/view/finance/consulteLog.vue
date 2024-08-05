<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { consulteLogList } from "@/api/finance/consulte";
import { ConsulteLogFace } from "@/interface/finance";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgName",
    propCode: "orgCode",
    width: "200px",
  },
  {
    label: "理财产品",
    propName: "financingName",
    propCode: "financingId",
    width: "200px",
  },
  {
    label: "会员编号",
    propName: "vipNo",
  },
  {
    label: "openld",
    propName: "openId",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
  },
  {
    label: "咨询订单",
    propName: "financingUserId",
  },
  {
    label: "回访备注",
    propName: "followUpDesc",
  },
  {
    label: "创建人",
    propName: "crtUser",
  },
  {
    label: "创建时间",
    propName: "crtTime",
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
    label: "理财产品名称",
    propName: "financingName",
    placeholder: "请填写理财产品名称",
  },
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    inputProps: {},
    label: "手机号",
    propName: "mobilePhone",
    placeholder: "请填写手机号",
  },
  {
    inputProps: {},
    label: "咨询订单",
    propName: "financingUserId",
    placeholder: "请填写咨询订单",
  },
]);

const tableData = ref([] as ConsulteLogFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await consulteLogList<ConsulteLogFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: ConsulteLogFace) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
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
      name="financingUserLog:query"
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
