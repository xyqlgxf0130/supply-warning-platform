<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { getVipList } from "@/api/townVip/vipTownJoin"; //接口
import { vipTownJoinDataFace } from "@/interface/vipTown";
import { message, Modal } from "@/utils/ui";
import { sexStr, typeStr, statusJoinType } from "@/api/cfg";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "地区",
    propName: "provinceName",
    propShow: ["cityName", "districtName"],
    width: "250px",
  },
  {
    label: "机构",
    propName: "townName",
    propCode: "townCode",
    width: "250px",
  },
  {
    label: "户号",
    propName: "householdCode",
    width: "120px",
  },
  {
    label: "姓名",
    propName: "realName",
  },
  {
    label: "电话",
    propName: "phone",
    width: "120px",
  },
  {
    label: "身份证号",
    propName: "idCard",
    width: "200px",
  },
  {
    label: "性别",
    propName: "sex",
    options: sexStr,
    width: "60px",
  },
  {
    label: "状态",
    propName: "status",
    options: statusJoinType,
    width: "100px",
  },
  {
    label: "参保日期",
    propName: "insuredTime",
    width: "200px",
  },
  {
    label: "过期日期",
    propName: "expTime",
    width: "200px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "200px",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    label: "乡镇名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择乡镇",
    replaceFields: {
      children: "children",
      label: "orgName",
      key: "id",
      value: "orgCode",
    },
  },
  {
    inputProps: {},
    label: "户号",
    propName: "householdCode",
    placeholder: "请输入户号",
  },
  {
    inputProps: {},
    label: "姓名",
    propName: "realName",
    placeholder: "请输入姓名",
  },
  {
    inputProps: {},
    label: "身份证号",
    propName: "idCard",
    placeholder: "身份证号",
  },
  {
    inputProps: {},
    label: "电话",
    propName: "phone",
    placeholder: "请输入电话号码",
  },
  {
    selectProps: {},
    label: "类型",
    propName: "type",
    placeholder: "成员类型",
    options: statusJoinType,
  },
]);
const tableData = ref([] as vipTownJoinDataFace[]);
let seach = ref({} as { [key: string]: any });

/**
 * 获取数据相关
 * start
 */
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getVipList<vipTownJoinDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: object) {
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
/**
 * 获取数据相关
 * end
 */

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