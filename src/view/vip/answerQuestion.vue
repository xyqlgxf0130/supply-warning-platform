<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { answerQuestionList, answerDownload, addPartyQuestionCycle, editPartyQuestionCycle, delPartyQuestionCycle, cycleList, cycleDataSum } from '@/api/vip/answerQuestion';
import { answerQuestionFace, sumAnswersFace, cycleSearchFace } from '@/interface/vip';
import { statuss } from '@/api/cfg';
import { message, Modal } from '@/utils/ui';
import { downloadTemp } from '@/api/export/xls';
import jsonTool from '@/utils/jsonTool';
import datetool from '@/utils/dateTool';
import { log } from 'console';
const txnSearchDate = datetool.dayRange(-1);

const loading = ref(false);
const innerLoading = ref(false);
const pageOptions = refdata.pageOptions();
const innerPageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const cycleVisible = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },

  {
    label: '会员号',
    propName: 'vipNo',
    propCode: 'vipName',
    width: '200px',
  },
  {
    label: '开始时间',
    propName: 'startTime',
    width: '200px',
  },
  {
    label: '结束时间',
    propName: 'endTime',
    width: '200px',
  },
  // {
  //   label: "会员等级",
  //   propName: "vipLevel",
  //   options: vipLevels,
  //   width: "100px",
  // },
  // {
  //   label: "会员类型",
  //   propName: "vipType",
  //   options: vipType,
  //   width: "120px",
  // },
  {
    label: '手机号',
    propName: 'mobilePhone',
    copy: true,
    width: '120px',
  },

  // {
  //   label: "企业会员",
  //   propName: "companyType",
  //   options: companyTypes,
  //   width: "120px",
  // },

  // {
  //   label: "是否是党员",
  //   propName: "isParty",
  //   options: whetherTypes,
  //   width: "120px",
  // },

  // {
  //   label: "状态",
  //   propName: "status",
  //   options: openType,
  //   // switchProps: {
  //   //   name: 'carPark:switch',
  //   //   onChange: statusChg,
  //   //   title: (scope: any) => (scope.status == '1' ? '停用' : '启用'),
  //   // },
  //   width: "100px",
  // },
  // {
  //   label: "备注",
  //   propName: "remark",
  //   // width: '200px',
  // },
  // {
  //   label: "openId",
  //   propName: "openId",
  //   // width: '180px',
  // },
  // {
  //   label: "证件类型",
  //   propName: "idType",
  //   // width: '180px',
  // },
  // {
  //   label: "证件号",
  //   propName: "idNum",
  //   // width: '180px',
  // },
  // {
  //   label: "部门编号",
  //   propName: "departNo",
  //   propCode: "departName",
  //   width: "200px",
  // },
  // {
  //   label: "推荐会员编号",
  //   propName: "vipRec",
  //   width: "120px",
  // },
  // {
  //   label: "昵称",
  //   propName: "nickName",
  //   width: "120px",
  // },
  // {
  //   label: "更新时间",
  //   propName: "updTime",
  //   width: "180px",
  // },
  {
    label: '答题数组',
    propName: 'quesGroup',
    overflow: true,
  },
  {
    label: '答题结果集',
    propName: 'quesAnswer',
    overflow: true,
  },
  {
    label: '答题分值',
    propName: 'answerPoint',
  },
  {
    label: '答题时间',
    propName: 'answerTime',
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
  {
    inputProps: {},
    label: '会员编号',
    propName: 'vipNo',
    placeholder: '请填写会员编号',
    span: 24,
    rules: [
      {
        required: true,
        message: '请填写会员名称',
      },
    ],
  },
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
]);

const innerSearchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: '答题周期',
    propName: 'cycleTime',
    placeholder: '请选择答题周期',
    span: 24,
    width: '300px',
  },
]);

const innerTableCols = refdata.columnsRef([
  {
    label: '机构号',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '会员编号',
    propName: 'vipNo',
    propCode: 'vipName',
    width: '200px',
  },
  {
    label: '答题起始时间',
    propName: 'startTime',
    width: '200px',
  },
  {
    label: '答题结束时间',
    propName: 'endTime',
    width: '200px',
  },
  {
    label: '周期内能答题总次数',
    propName: 'number',
    width: '200px',
  },
  {
    label: '平均分',
    propName: 'avgAnswerPoint',
    width: '200px',
  },
  {
    label: '总分',
    propName: 'sumAnswerPoint',
    width: '200px',
  },
]);
const tableData = ref([] as answerQuestionFace[]);
const innerTableData = ref([] as sumAnswersFace[]);
let search = ref({} as { [key: string]: any });
let innerSearch = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const innerSearchForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
const innerSearchFiledItems = jsonTool.arrayToJson(innerSearchFiled.value, 'propName');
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

// 数据提交
// 时间回填
let dateRange: Date[] = [];
function editFormChange(queryParams: answerQuestionFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  console.log('params11111', params);
  console.log('dateRange', dateRange);
  if (params.startTime < dateRange[0]) {
    message.error('新时间要在上一时间之后');
    // console.log('新时间要在前一周期前');
    return;
  }
  // return false;
  if (form.value.operType) {
    // delete params.id;
    addPartyQuestionCycle(params).then(res => {
      dlgVisible.value = false;
      message.success('新增成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    if (dateRange) {
    }
    editPartyQuestionCycle(params.id, params).then((res: any) => {
      message.success('修改成功');
      dlgVisible.value = false;
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

// 新增显示
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode' || item.propName == 'vipNo') {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}
// 修改显示
function edit(row: answerQuestionFace) {
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode' || item.propName == 'vipNo') {
      item.disabled = true;
    }
  });
  let { id, orgCode, number, vipNo, startTime, endTime, status, memo } = row;
  // 时间回填
  dateRange = [startTime, endTime];
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ orgCode, number, vipNo, startTime, endTime, status, memo, txntimeRange: dateRange });
    }
  });
}

function handleOk(e: HTMLElement) {
  //启动from表单里的提交editFormChange回调处理方法
  if (editForm.value) {
    editForm.value.submitForm(editFormChange);
  }
}
function handleCancel() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  if (innerSearchForm.value) {
    innerSearchForm.value.setFormVal({
      cycleTime: '',
    });
  }

  dlgVisible.value = false;
  cycleVisible.value = false;
}
// 导出
function putOut() {
  answerDownload('xls/exportQuesAnswer', search.value, '答题结果').then(() => {
    message.success('导出成功');
  });
}

//删除操作
function del(row: answerQuestionFace) {
  // console.log('row', row);
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      delPartyQuestionCycle(row.id).then(() => {
        message.success('删除成功');
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

const searchVipNo = ref('');
// 查看周期
async function look(row: answerQuestionFace) {
  cycleVisible.value = true;
  let { vipNo } = row;
  let data = await cycleList<string[]>(vipNo);
  // console.log('data', data);
  // 处理
  innerSearchFiledItems.cycleTime.defaultValue = '';
  innerSearchFiledItems.cycleTime.options = data.map(item => {
    // 原本item显示 2023-4-23 00:00:00 ~ 2023-4-25 00:00:00
    // 将item显示成 2023年4月23日 ~ 2023年4月25日的形式
    let hangedItemArray = item.split('~');
    let changedItem = hangedItemArray[0].split(' ')[0] + '~' + hangedItemArray[1].split(' ')[0];
    return {
      label: changedItem,
      value: item,
    };
  });

  searchVipNo.value = vipNo;
  innerSearch.value.vipNo = vipNo;
  console.log('innerSearch', innerSearch.value);
  // 获取周期接口 得到周期列表，然后放入变成下拉框
  getInnerTableData();
}

// 默认不传时间，显示所有周期的汇总
async function getInnerTableData() {
  console.log('走图标');
  innerLoading.value = true;
  console.log('innerSearch', innerSearch.value);
  let data = await cycleDataSum<sumAnswersFace[]>(innerSearch.value);
  innerTableData.value = data;
  innerLoading.value = false;
}

function InnerSearchChange(searchParams: cycleSearchFace) {
  console.log('走搜的');
  if (searchParams.cycleTime) {
    // cycleTime的值为字符串 "2023-4-23 00:00:00 ~ 2023-4-25 23:59:59"
    // 变成数组 一个为startTime  一个为 endTime
    const cycleTimeArray = searchParams.cycleTime.split('~');
    // 执行查询
    innerSearch.value.startTime = cycleTimeArray[0];
    innerSearch.value.endTime = cycleTimeArray[1];
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    innerSearch.value = {
      vipNo: searchVipNo.value,
    };
  }
  // innerPageOptions.current = 1;
  getInnerTableData();
}
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="answerQuestion:add" type="primary" @click="add">新 增</cu-button>
      <cu-button size="small" type="primary" name="answerQuestion:export" @click="putOut">导出</cu-button>
    </cu-action>
    <!-- <cu-table rowKey="id" :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" @pagechange="getTableData"> -->
    <cu-table :columns="tableCols" actionWidth="140px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="look(scope)" size="small" shape="round" name="answerQuestion:eye" iconName="eye" color="green"> </cu-button>
          <cu-button @click="edit(scope)" size="small" shape="round" name="answerQuestion:edit" iconName="edit" color="blue"> </cu-button>
          <cu-button @click="del(scope)" size="small" shape="round" name="answerQuestion:del" iconName="del" color="red"> </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog width="600px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
    </cu-dialog>
    <cu-dialog width="800px" title="查看周期" :visible="cycleVisible" @ok="handleCancel" @cancel="handleCancel">
      <cu-action :form-items="innerSearchFiled" @search="InnerSearchChange" ref="innerSearchForm"> </cu-action>
      <cu-table :columns="innerTableCols" actionWidth="140px" :dataList="innerTableData" :loading="innerLoading" :defaultExpandAll="true" @pagechange="getInnerTableData"> </cu-table>
    </cu-dialog>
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
