<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { vipType,vipstatus,idType,sexStr } from "@/api/cfg";
import { vipPointList } from "@/api/vip/vipPoint";
import { vipPointFace } from "@/interface/vip";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width:'200px'
  },
  {
    label: "会员编号",
    propName: "vipNo",
    width:'200px'
  },
  {
    label: "会员积分编号",
    propName: "pointNo",
    width:'200px'
  },
  {
    label: "起始日期",
    propName: "pointPer",
  },
  {
    label: "结束日期",
    propName: "pointEnd",
  },
  {
    label: "有效期",
    propName: "expDate",
    width:'200px'
  },
  {
    label: "累计总积分",
    propName: "pointTotal",
  },
  {
    label: "剩余积分",
    propName: "point",
  },
  {
    label: "已使用积分",
    propName: "pointUse",
  },
  {
    label: "上日剩余积分",
    propName: "pointLast",
    width:'150px'
  },
  {
    label: "营销活动",
    propName: "actId",
  },
  {
    label: "状态",
    propName: "status",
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
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    inputProps: {},
    label: "会员编号",
    propName: "vipNo",
    placeholder: "请填写会员编号",
  },
  {
    inputProps: {},
    label: "营销活动号",
    propName: "actId",
    placeholder: "请填写营销活动号",
  },
  {
    inputProps: {},
    label: "会员积分编号",
    propName: "pointNo",
    placeholder: "请填写会员积分编号",
  },
]);

const tableData = ref([] as vipPointFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipPointList<vipPointFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipPointFace) {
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