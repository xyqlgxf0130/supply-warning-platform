<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { oneClickRescueList } from '@/api/vip/OneClickRescue';
import { answerQuestionList, answerDownload, cycleList } from '@/api/vip/answerQuestion';
import { answerQuestionFace, partyQuestionCycleFaceA } from '@/interface/vip';
import { statuss, isParty, openType } from '@/api/cfg';
import { message, Modal } from '@/utils/ui';
import { downloadTemp } from '@/api/export/xls';
import jsonTool from '@/utils/jsonTool';
import datetool from '@/utils/dateTool';
import { log } from 'console';
import { Refresh } from '@element-plus/icons-vue';
const txnSearchDate = datetool.dayRange(-1);

const loading = ref(false);
const innerLoading = ref(false);
const pageOptions = refdata.pageOptions();
const innerPageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const cycleVisible = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: '会员编号',
    propName: 'vipNo',
    propCode: 'vipName',
    width: '200px',
  },
  {
    label: '手机号',
    propName: 'mobilePhone',
    copy: true,
    width: '120px',
  },
  {
    label: '经度',
    propName: 'lng',
  },
  {
    label: '纬度',
    propName: 'lat',
  },
  {
    label: '详细地址',
    propName: 'addr',
  },
  // {
  //   label: '状态',
  //   propName: 'status',
  // },
  {
    label: '状态',
    propName: 'status',
    options: openType,
    // switchProps: {
    //   name: 'carPark:switch',
    //   onChange: statusChg,
    //   title: (scope: any) => (scope.status == '1' ? '停用' : '启用'),
    // },
    width: '100px',
  },
  {
    label: '备注',
    propName: 'memo',
  },
  {
    label: '创建人',
    propName: 'crtName',
  },
  {
    label: '创建时间',
    propName: 'crtTime',
    width: '180px',
  },
  {
    label: '更新人',
    propName: 'updName',
    width: '120px',
  },
  {
    label: '更新时间',
    propName: 'updTime',
    width: '180px',
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: '机构名称',
    propName: 'orgCode',
    placeholder: '请选择机构名称',
    orgSelect: {},
    rules: [
      {
        required: true,
        message: '请选择机构名称',
      },
    ],
    span: 16,
  },
  // {
  //   inputProps: {},
  //   label: '会员编号',
  //   propName: 'vipNo',
  //   placeholder: '请填写会员编号',
  //   span: 24,
  //   rules: [
  //     {
  //       required: true,
  //       message: '请填写会员名称',
  //     },
  //   ],
  // },
  {
    inputProps: {},
    label: '答题总次数',
    propName: 'number',
    placeholder: '请输入答题次数',
    span: 24,
    rules: [
      {
        required: true,
        message: '请填写会员名称',
      },
    ],
  },
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '答题时间',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'endTime',
    },
    placeholder: '时间范围答题总次数',
    span: 16,
    rules: [
      {
        required: true,
        message: '请填写时间范围',
      },
    ],
    // dateChange: getNowDate,
  },
  {
    selectProps: {},
    label: '状态',
    propName: 'status',
    placeholder: '请选择状态',
    options: statuss,
    rules: [
      {
        required: true,
        message: '请选择状态',
      },
    ],
    defaultValue: '1',
    span: 24,
  },
  {
    label: '描述',
    propName: 'memo',
    span: 24,
    visible: false,
  },
]);

const searchFiled = refdata.itemsRef([
  {
    datePicker: {
      isRange: true,
      showTime: true,
    },
    label: '答题时间',
    propName: 'txntimeRange',
    propNames: {
      start: 'startTime',
      end: 'endTime',
    },
    defaultValue: txnSearchDate,
    placeholder: '答题时间',
  },
  {
    inputProps: {},
    label: '会员号',
    propName: 'vipNo',
    placeholder: '请输入会员号',
  },
  {
    selectProps: {},
    // inputProps: {},
    label: '党员',
    propName: 'isParty',
    options: isParty,
    placeholder: '选择党员类型',
  },
]);

// const innerTableCols = refdata.columnsRef([
//   {
//     label: '会员编号',
//     propName: 'vipNo',
//     propCode: 'vipName',
//     width: '200px',
//   },
//   {
//     label: '答题数组',
//     propName: 'quesGroup',
//     width: '200px',
//     overflow: true,
//   },
//   {
//     label: '答题分值',
//     propName: 'answerPoint',
//     width: '160px',
//   },
//   {
//     label: '答题时间',
//     propName: 'answerTime',
//     width: '200px',
//   },
// ]);
const tableData = ref([] as answerQuestionFace[]);
const innerTableData = ref([] as partyQuestionCycleFaceA[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();

// 写一个定(时器 每一分钟刷新一次
let ser = ref();
function handleRefresh() {}

function tabooRefresh() {
  clearInterval(ser.value);
}
function setRefresh() {
  ser.value = setInterval(() => {
    getTableData();
  }, 60000);
}

// const fieldFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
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
  innerPageOptions.current = 1;
  getTableData();
}

// const questionInfo = ref({} as any);
// // 查看周期
// async function look(row: answerQuestionFace) {
//   questionInfo.value = row;
//   cycleVisible.value = true;
//   let { vipNo } = row;
//   loading.value = true;
//   let { pageSize, current } = innerPageOptions;
//   let params = { pageSize, page: current };
//   console.log('search', search.value);
//   let searchData = {
//     vipNo,
//     startTime: search.value.startTime,
//     endTime: search.value.endTime,
//   };
//   let data = await cycleList<partyQuestionCycleFaceA>(searchData, params);

//   console.log('cycleList', data);
//   innerTableData.value = data.rows;
//   innerPageOptions.total = data.total;
//   innerLoading.value = false;
// }

// function handleCancel() {
//   cycleVisible.value = false;
//   questionInfo.value = {};
// }

// function getInnerTableData() {
//   look(questionInfo.value);
// }
onMounted(() => {
  setRefresh();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button size="small" type="primary" @click="setRefresh">重新刷新</cu-button>
      <cu-button size="small" type="primary" @click="tabooRefresh">禁止刷新</cu-button>
    </cu-action>
    <!-- <cu-table rowKey="id" :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" @pagechange="getTableData"> -->
    <cu-table :columns="tableCols" actionWidth="140px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <!-- <cu-button @click="look(scope)" size="small" shape="round" name="answerQuestion:eye" iconName="eye" color="green"> </cu-button> -->
        </button-grp>
      </template>
    </cu-table>
    <!-- <cu-dialog width="800px" title="答题详情" :visible="cycleVisible" okText="" @cancel="handleCancel">
      <cu-table :columns="innerTableCols" actionWidth="140px" :pagination="innerPageOptions" @pagechange="getInnerTableData" :dataList="innerTableData" :loading="innerLoading" :defaultExpandAll="true"> </cu-table>
    </cu-dialog> -->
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
