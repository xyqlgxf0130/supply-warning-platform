<script lang="ts" setup>
import { onMounted, ref, nextTick } from 'vue';
import { refdata } from '@/hooks/refdata';
import { sysBankstatus } from '@/api/cfg';
import {
  sysBankList,
  addBankInfo,
  editBankInfo,
  delBankInfo,
} from '@/api/basicInformation/sysBank';
import { sysBankDataFace } from '@/interface/basicInformation';
import { message, Modal } from '@/utils/ui';
import jsonTool from '@/utils/jsonTool';

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: '银行编号',
    propName: 'id',
  },
  {
    label: '银行名称',
    propName: 'name',
  },
  {
    label: '状态',
    propName: 'status',
    options: sysBankstatus,
  },
  {
    label: '更新人',
    propName: 'updName',
  },
  {
    label: '更新时间',
    propName: 'updTime',
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: '银行名称',
    propName: 'name',
    placeholder: '请填写银行名称',
  },
  {
    selectProps: {},
    label: '状态',
    propName: 'status',
    options: sysBankstatus,
    placeholder: '请选择状态',
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: '银行编号',
    propName: 'id',
    placeholder: '请输入银行编号',
    rules: [
      {
        required: true,
        message: '请输入银行编号',
      },
    ],
    span: 24,
  },
  {
    label: '银行名称',
    propName: 'name',
    placeholder: '请输入银行名称',
    rules: [
      {
        required: true,
        message: '请输入银行名称',
      },
    ],
    span: 24,
  },
  {
    selectProps: {},
    label: '状态',
    propName: 'status',
    placeholder: '请选择状态',
    options: sysBankstatus,
    rules: [
      {
        required: true,
        message: '请选择状态',
      },
    ],
    span: 24,
  },
]);

const tableData = ref([] as sysBankDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysBankList<sysBankDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: sysBankDataFace) {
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
const editFormItems = jsonTool.arrayToProps(fieldData.value);
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  editFormItems.id.disabled = false;
  form.value.operType = true;
  dlgVisible.value = true;
}
function edit(row: sysBankDataFace) {
  let { id, name, status } = row;

  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, name, status });
    }
  });
  editFormItems.id.disabled = true;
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

function editFormChange(queryParams: sysBankDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addBankInfo(params).then((res) => {
      dlgVisible.value = false;
      message.success('新增成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editBankInfo(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success('修改成功');
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: sysBankDataFace) {
  // console.log('row', row);
  Modal.confirm({
    title: '确定删除操作？',
    onOk() {
      delBankInfo(row.id).then(() => {
        message.success('删除成功');
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="sysBank:add" type="primary" @click="add">
        新 增
      </cu-button>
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
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            @click="edit(scope)"
            size="small"
            shape="round"
            name="sysBank:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysBank:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="600px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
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
