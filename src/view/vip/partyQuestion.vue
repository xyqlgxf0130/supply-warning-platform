<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { partyQuestionList, addPartyQuestion } from '@/api/vip/partyQuestion';
import { partyQuestionFace } from '@/interface/vip';
import { quesTypes, openType } from '@/api/cfg';
import { message, Modal } from '@/utils/ui';
import jsonTool from '@/utils/jsonTool';

const loading = ref(false);
const pageOptions = refdata.pageOptions();
const dlgVisible = ref(false);
const tableCols = refdata.columnsRef([
  {
    label: '机构',
    propName: 'orgCode',
    propCode: 'orgName',
    width: '200px',
  },
  {
    label: '题库类型',
    propName: 'quesType',
    options: quesTypes,
    width: '80px',
  },
  {
    label: '题目内容',
    propName: 'quesName',
    width: '500px',
    overflow: true,
  },

  {
    label: '正确答案',
    propName: 'rightKey',
    width: '100px',
  },
  {
    label: '题目选项',
    propName: 'quesAnswer',
    overflow: true,
    width: '450px',
  },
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
    label: '会员编号',
    propName: 'vipNo',
    // width: '200px',
  },
  {
    label: '更新人',
    propName: 'updName',
    // width: '180px',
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
    span: 12,
  },
  {
    radioBtn: {},
    label: '状态',
    propName: 'status',
    options: openType,
    placeholder: '请选择状态',
    rules: [
      {
        required: true,
        message: '请选择状态',
      },
    ],
    defaultValue: '1',
    span: 12,
  },
  {
    radioBtn: {},
    label: '题目类型',
    propName: 'quesType',
    options: quesTypes,
    placeholder: '请选择题目类型',
    rules: [
      {
        required: true,
        message: '请选择题目类型',
      },
    ],
    // defaultValue: '1',
    span: 12,
  },
  {
    label: '停车场编号',
    propName: 'parkingNo',
    placeholder: '请输入停车场编号',
    rules: [
      {
        required: true,
        message: '请输入停车场编号',
      },
    ],
    span: 12,
  },
  {
    label: '停车场名称',
    propName: 'parkingName',
    placeholder: '请输入停车场名称',
    rules: [
      {
        required: true,
        message: '请输入停车场名称',
      },
    ],
    span: 12,
  },

  {
    label: '经度',
    propName: 'longitude',
    placeholder: '请输入经度',
    rules: [
      {
        required: true,
        message: '请输入经度',
      },
    ],
    span: 12,
  },
  {
    label: '纬度',
    propName: 'latitude',
    placeholder: '请输入纬度',
    rules: [
      {
        required: true,
        message: '请输入纬度',
      },
    ],
    span: 12,
  },
  {
    label: '停车场地址',
    propName: 'parkingAddress',
    placeholder: '请输入停车场地址',
    rules: [
      {
        required: true,
        message: '请输入停车场地址',
      },
    ],
    span: 24,
  },
  {
    label: '联系电话',
    propName: 'mobilePhone',
    placeholder: '请输入联系电话',
    rules: [
      {
        required: true,
        message: '请输入联系电话',
      },
    ],
    span: 12,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: '机构',
    orgSelect: {},
    propName: 'orgCode',
    placeholder: '请选择机构',
  },
]);

const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);
const tableData = ref([] as partyQuestionFace[]);
let search = ref({} as { [key: string]: any });
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, 'propName');

let answer = [];
async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await partyQuestionList<partyQuestionFace>(search.value, params);
  tableData.value = data.rows.map(item => {
    let quesAnswer = '';
    JSON.parse(item.quesAnswer).forEach((item2: { id: any; answer: any }) => {
      quesAnswer += `${item2.id}:${item2.answer};`;
    });
    return { ...item, quesAnswer };
  });
  // 处理题目选项
  // console.log(tableData.value);

  console.log(tableData.value);
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: partyQuestionFace) {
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

function statusChg(checked: Boolean, row: any) {
  row.status = checked ? '1' : '2';
  // editCarPark(row.id, row).then(() => {
  //   getTableData();
  //   message.success('状态切换成功');
  // });
}

function editFormChange(queryParams: partyQuestionFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addPartyQuestion(params).then(res => {
      dlgVisible.value = false;
      message.success('新增成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    // editCarPark(params.id, params).then(res => {
    //   dlgVisible.value = false;
    //   message.success('修改成功');
    //   setTimeout(() => {
    //     getTableData();
    //   }, 1000);
    // });
  }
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
  dlgVisible.value = false;
}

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
</script>

<template>
  <div>
    <cu-action :form-items="searchFiled" @search="searchChange" ref="searchForm">
      <cu-button name="partyQuestion:add" type="primary" @click="add"> 新 增 </cu-button>
    </cu-action>
    <cu-table rowKey="id" :columns="tableCols" actionWidth="120px" :dataList="tableData" :pagination="pageOptions" :loading="loading" @pagechange="getTableData"> </cu-table>
    <cu-dialog width="700px" :title="form.operType ? '新增' : '修改'" :visible="dlgVisible" @ok="handleOk" @cancel="handleCancel">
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
