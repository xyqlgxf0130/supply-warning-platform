<script lang="ts" setup>
import { ref, onMounted, reactive } from "vue";
import { refdata } from "@/hooks/refdata";
import { answerAvary, cycleList } from "@/api/vip/answerQuestion";
import { vipDepartList } from "@/api/base/vipDepart";
import { vipDepartFace } from "@/interface/baseuserFace";
import { answerQuestionFace } from "@/interface/vip";
import { message, Modal } from "@/utils/ui";
import datetool from "@/utils/dateTool";
import jsonTool from "@/utils/jsonTool";
const txnSearchDate = datetool.dayRange(-1);

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "会员编号",
    propName: "vipNo",
    propCode: "vipName",
    width: "300px",
  },
  {
    label: "部门",
    propName: "departNo",
    propCode: "departName",
    width: "300px",
  },
  {
    label: "答题数组",
    propName: "quesGroup",
    overflow: true,
  },
  {
    label: "答题分值",
    propName: "answerPoint",
  },
  {
    label: "答题用时",
    propName: "answerDuration",
  },
  {
    label: "答题时间",
    propName: "answerTime",
    width: "300px",
  },
]);

const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: "答题时间",
    propName: "txntimeRange",
    propNames: {
      start: "startTime",
      end: "endTime",
    },
    defaultValue: txnSearchDate,
    placeholder: "答题时间",
  },
  {
    inputProps: {},
    label: "会员号",
    propName: "vipNo",
    placeholder: "请输入会员号",
  },
  {
    selectProps: {},
    label: "部门",
    propName: "departNo",
    placeholder: "请选择部门",
    width: "200px",
  },
]);
const sumCols = refdata.columnsRef([
  {
    label: "总人数",
    propName: "sumAmt",
  },
]);

const tableData = ref([] as answerQuestionFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const other: any = reactive({});
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await cycleList<answerQuestionFace>(search.value, params);
  tableData.value = data.rows;
  other.sumAmt = data.showCol;
  pageOptions.total = data.total;
  loading.value = false;
}

// 获取部门
async function getDepartOptions() {
  let params = { pageSize: 99, page: 1 };
  const departOptions = await vipDepartList<vipDepartFace>({}, params);
  searchFormItems.departNo.options = departOptions.rows.map((item) => {
    return {
      label: item.departName,
      value: item.departNo,
    };
  });
}

function searchChange(searchParams: answerQuestionFace) {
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

// 导出
function putOut() {
  answerAvary("xls/expQuesAnswerList", search.value, "答题管理").then(() => {
    message.success("导出成功");
  });
}

onMounted(() => {
  getDepartOptions();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
      name="partyQuestionAnswer:queryDetial"
    >
      <cu-button
        size="small"
        type="primary"
        name="answerQuestion:export"
        @click="putOut"
        >导出</cu-button
      >
    </cu-action>
    <cu-card :items="sumCols" :data-list="other"></cu-card>
    <cu-table
      :columns="tableCols"
      actionWidth="140px"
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
