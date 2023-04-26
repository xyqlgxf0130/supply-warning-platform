<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { partyQuestionCycleList,addPartyQuestionCycle,editPartyQuestionCycle ,delPartyQuestionCycle,cycleDataSum, cycleList} from '@/api/vip/partyQuestionCycle';
import { partyQuestionCycleFace,sumAnswersFace} from '@/interface/vip';
import { statuss } from '@/api/cfg';
import { message, Modal } from '@/utils/ui';
import { downloadTemp } from '@/api/export/xls';
import jsonTool from '@/utils/jsonTool';
import datetool from '@/utils/dateTool';
import { log } from 'console';
const txnSearchDate = datetool.dayRange(-1);

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const cycleVisible = ref(false);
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
    orgSelect: {},
    label: '机构号',
    propName: 'orgCode',
    onSelect:  getCycleList,
    placeholder: '请选择机构号',
    span: 24,
    width: '200px',
  },
  // {
  //   selectProps: {},
  //   label: '答题周期',
  //   propName: 'cycleTime',
  //   placeholder: '请选择答题周期',
  //   onSelect:  getCycleDataSumList,
  //   span: 24,
  //   width: '300px',
  // },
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
]);

const tableCols = refdata.columnsRef([
  {
    label: '机构号',
    propName: 'orgCode',
    propCode: 'orgName',
    // width: '200px',
  },
  {
    label: '周期内能答题总次数',
    propName: 'number',
    width: '200px',
  },
   {
    label: '答题开始时间',
    propName: 'startTime',
    // width: '200px',
  },
   {
    label: '答题结束时间',
    propName: 'endTime',
    // width: '200px',
  },
    {
    label: '状态',
    propName: 'status',
    options: statuss,
    width: '80px',
  },
   {
    label: '描述',
    propName: 'memo',
    // width: '200px',
  },
]);
const tableData = ref([] as partyQuestionCycleFace[]);
let search = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const form = refdata.formOper();
const fieldFormItems = jsonTool.arrayToJson(fieldData.value, 'propName');
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName');
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await partyQuestionCycleList<partyQuestionCycleFace>(search.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: partyQuestionCycleFace) {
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

const searchOrgCode = ref('');
// orgCode 请求数据
async function getCycleList(row: partyQuestionCycleFace) {
  let { orgCode } = row;
  let data = await cycleList<string[]>(orgCode);
    // 处理
  searchFormItems.cycleTime.defaultValue = '';
  searchFormItems.cycleTime.options = data.map(item => {
    // 原本item显示 2023-4-23 00:00:00 ~ 2023-4-25 00:00:00
    // 将item显示成 2023年4月23日 ~ 2023年4月25日的形式
    let hangedItemArray = item.split('~');
    let changedItem = hangedItemArray[0].split(' ')[0] + '~' + hangedItemArray[1].split(' ')[0];
    return {
      label: changedItem,
      value: item,
    };
  });

  searchOrgCode.value = orgCode;
  search.value.orgCode = orgCode;
  console.log('innerSearch', search.value);
  // 获取周期接口 得到周期列表，然后放入变成下拉框
  getCycleDataSumList()
}

// 默认不传时间，显示所有周期的汇总
async function getCycleDataSumList() {
  loading.value = true;
  let data = await cycleDataSum<partyQuestionCycleFace[]>(search.value);
  console.log('getInnerTableData',data);
  tableData.value = data;
  loading.value = false;
}

// 数据提交
// 时间回填
let dateRange: Date[] = [];
function editFormChange(queryParams: partyQuestionCycleFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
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
    if (item.propName == 'orgCode') {
      item.disabled = false;
    }
  });
  form.value.operType = true;
  dlgVisible.value = true;
}
// 修改显示
function edit(row: partyQuestionCycleFace) {
  fieldData.value.forEach(item => {
    if (item.propName == 'orgCode') {
      item.disabled = true;
    }
  });
  let { id, orgCode, number,startTime, endTime, status, memo } = row;
  // 时间回填
  dateRange = [startTime, endTime];
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ orgCode, number, status, memo, txntimeRange: dateRange });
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
    editForm.value.setFormVal({
      cycleTime: '',
    });
  }
  dlgVisible.value = false;
}


//删除操作
function del(row: partyQuestionCycleFace) {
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

onMounted(() => {
    getCycleDataSumList();
});
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="answerQuestion:add" type="primary" @click="add">新 增</cu-button>
    </cu-action>
    <cu-table :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" :defaultExpandAll="true" @pagechange="getTableData">
      <template #action="{ scope }">
        <button-grp>
          <cu-button @click="edit(scope)" size="small" shape="round" name="answerQuestion:edit" iconName="edit" color="blue"> </cu-button>
          <cu-button @click="del(scope)" size="small" shape="round" name="answerQuestion:del" iconName="del" color="red"> </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog width="600px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
      <cu-form :form-items="fieldData" ref="editForm" :span="24"> </cu-form>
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
