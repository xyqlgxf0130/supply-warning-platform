<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { querySumSett, Download, getOrgUsers } from "@/api/summery/index"; //接口
import { OrderPreDataFace } from "@/interface/summery";
import { refdata } from "@/hooks/refdata";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";

const loading = ref(false);
const txnSearchDate = datetool.dayRange(-7, "day");
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "交易日期",
    propName: "settDate",
    width: "120px",
  },
  {
    label: "用户信息",
    propName: "realName",
    propCode: "userName",
    width: "200px",
  },
  {
    label: "交易总额",
    propName: "txnAmtSum",
    precision: 2,
  },
  {
    label: "交易总笔数",
    propName: "txnCntSum",
  },
  {
    label: "总手续金额",
    propName: "feeSum",
    precision: 2,
  },
  {
    label: "结算金额",
    propName: "settAmtSum",
    precision: 2,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: false,
    },
    label: "交易日期",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    placeholder: "交易日期",
    defaultValue: txnSearchDate,
  },
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
    onSelect: getUserList
  },
  {
    selectProps: {},
    label: "用户姓名",
    propName: "userName",
    placeholder: "请选择用户姓名",
  },
  // {
  //   inputProps: {},
  //   label: "用户姓名",
  //   propName: "userName",
  //   placeholder: "请填写用户姓名",
  // },
]);
const payTypeCols = refdata.columnsRef([
  {
    label: "总金额",
    propName: "txnAmtSum",
  },
  {
    label: "总笔数",
    propName: "txnCntSum",
  },
  {
    label: "总手续金额",
    propName: "feeSum",
  },
  {
    label: "结算金额",
    propName: "settAmtSum",
  },
]);

const tableData = ref([] as OrderPreDataFace[]);
let search = ref({} as { [key: string]: any });
const mapData = ref([] as any);
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await querySumSett<OrderPreDataFace>(search.value, params);
  tableData.value = data.pageList.rows;
  mapData.value = data.orderPreVo;
  pageOptions.total = data.pageList.total;
  loading.value = false;
}

function searchChange(searchParams: OrderPreDataFace) {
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

function searchReset() {
  search.value = {};
}

// 获取用户列表
async function getUserList(value: string) {
  console.log('value', value)
  const userOptions:any = await getOrgUsers({orgCode:value})
  searchItems.userName.options = userOptions.map((item: any) => {
    return {
      label: item.realName,
      value: item.loginName,
    };
  });
}

// 导出
function putOut() {
  Download("/xls/querySumSettXls", search.value, "国药日汇总").then(() => {
    message.success("导出成功");
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      @reset="searchReset"
    >
      <cu-button size="small" type="primary" @click="putOut">导出</cu-button>
    </cu-action>
    <cu-card :items="payTypeCols" :data-list="mapData"></cu-card>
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
