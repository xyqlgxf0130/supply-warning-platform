<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { answerQuestionList, answerDownload } from "@/api/vip/answerQuestion";
import { answerQuestionFace } from "@/interface/vip";
import { isPartys } from "@/api/cfg";
import { message } from "@/utils/ui";
import datetool from "@/utils/dateTool";
const txnSearchDate = datetool.dayRange(-1);

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "250px",
  },

  {
    label: "会员",
    propName: "vipNo",
    propCode: "vipName",
    width: "250px",
  },
  {
    label: "手机号",
    propName: "mobilePhone",
    copy: true,
  },
  {
    label: "党员",
    propName: "isParty",
    options: isPartys,
  },
  {
    label: "总分",
    propName: "sumAnswerPoint",
  },
  {
    label: "次数",
    propName: "number",
  },
  {
    label: "平均分",
    propName: "avgAnswerPoint",
  },
  {
    label: "答题总时长",
    propName: "sumDuration",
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
    label: "党员",
    propName: "isParty",
    options: isPartys,
    placeholder: "选择党员类型",
  },
]);

const tableData = ref([] as answerQuestionFace[]);
let search = ref({} as { [key: string]: any });
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await answerQuestionList<answerQuestionFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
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
  answerDownload("xls/exportQuesAnswer", search.value, "答题结果").then(() => {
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
      name="partyQuestionAnswer:query"
    >
      <cu-button
        size="small"
        type="primary"
        name="answerQuestion:export"
        @click="putOut"
        >导出</cu-button
      >
    </cu-action>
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
