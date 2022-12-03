<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { vipType, vipstatus, idType, sexStr } from "@/api/cfg";
import { vipInfoList } from "@/api/vip/vipManage";
import { vipInfoFace } from "@/interface/vip";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  // {
  //   label: "会员名称",
  //   propName: "vipName",
  // },
  {
    label: "手机号",
    propName: "mobilePhone",
    width: "200px",
  },
  {
    label: "会员编号",
    propName: "vipNo",
    width: "200px",
  },
  {
    label: "会员类型",
    propName: "vipType",
    options: vipType,
  },
  // {
  //   label: "证件类型",
  //   propName: "idType",
  //   options: idType,
  // },
  // {
  //   label: "证件编号",
  //   propName: "idNum",
  //   width: "150px",
  // },
  {
    label: "昵称",
    propName: "nickName",
    width: "200px",
  },
  // {
  //   label: "电子邮箱",
  //   propName: "email",
  // },
  // {
  //   label: "性别",
  //   propName: "sex",
  //   options: sexStr,
  // },
  // {
  //   label: "头像地址",
  //   propName: "avatarUrl",
  // },
  // {
  //   label: "会员状态",
  //   propName: "status",
  //   options: vipstatus,
  // },
  // {
  //   label: "推荐人编号",
  //   propName: "vipRec",
  // },
  {
    label: "备注",
    propName: "remark",
    width: "200px",
  },
  {
    label: "openId",
    propName: "openId",
  },
  // {
  //   label: "更新人",
  //   propName: "updName",
  // },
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
    selectProps: {},
    label: "会员类型",
    propName: "vipType",
    options: vipType,
    placeholder: "请选择会员类型",
  },
  {
    inputProps: {},
    label: "推荐人编号",
    propName: "vipRec",
    placeholder: "请填写推荐人编号",
  },
  {
    selectProps: {},
    label: "会员状态",
    propName: "status",
    options: vipstatus,
    placeholder: "请选择会员状态",
  },
  {
    inputProps: {},
    label: "会员名称",
    propName: "vipName",
    placeholder: "请填写会员名称",
  },
  {
    selectProps: {},
    label: "证件类型",
    propName: "idType",
    options: idType,
    placeholder: "请选择证件类型",
  },
  {
    inputProps: {},
    label: "证件编号",
    propName: "idNum",
    placeholder: "请填写证件编号",
  },
  {
    selectProps: {},
    label: "性别",
    propName: "sex",
    options: sexStr,
    placeholder: "请选择性别",
  },
]);

const tableData = ref([] as vipInfoFace[]);
let seach = ref({} as { [key: string]: any });

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await vipInfoList<vipInfoFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: vipInfoFace) {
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