<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { balanceDirs,clearFlags,billFlags,shopIsDefault } from "@/api/cfg";
import {
  sysTransList,
  addType,
  editType,
  delType,
} from "@/api/merchant/transType";
import { transDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
{
    label: "交易编码",
    propName: "id",
    width: "150px",
  },
  {
    label: "类型名称",
    propName: "name",
    width: "300px",
  },
  {
    label: "平衡标志",
    propName: "balanceDir",
    options: balanceDirs,
    width: "180px",
  },
  {
    label: "锁定金额标志",
    propName: "lockBalanceDir",
    options: balanceDirs,
    width: "180px",
  },
  {
    label: "清算类型",
    propName: "clearFlag",
    options: clearFlags,
    width: "100px",
  },
  {
    label: "账单类型",
    propName: "billFlag",
    options: billFlags,
    width: "100px",
  },
  {
    label: "是否记录明细",
    propName: "transAccFlag",
    options: shopIsDefault,
    width: "180px",
  },
  {
    label: "是否记录锁定明细",
    propName: "transLockFlag",
    options: shopIsDefault,
    width: "180px",
  },
  {
    label: "是否展示",
    propName: "showFlag",
    options: shopIsDefault,
    width: "100px",
  },
  {
    label: "是否结算",
    propName: "settleFlag",
    options: shopIsDefault,
    width: "100px",
  },
  {
    label: "是否充值",
    propName: "chargeFlag",
    options: shopIsDefault,
    width: "100px",
  },
]);
const searchFiled = refdata.itemsRef([
{
    inputProps: {},
    label: "类型名称",
    propName: "name",
    placeholder: "请填写类型名称",
  },
  {
    selectProps: {},
    label: "平衡标志",
    propName: "balanceDir",
    options: balanceDirs,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "锁定金额标志",
    propName: "lockBalanceDir",
    options: balanceDirs,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "清算类型",
    propName: "clearFlag",
    options: clearFlags,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "账单类型",
    propName: "billFlag",
    options: billFlags,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "是否记录明细",
    propName: "transAccFlag",
    options: shopIsDefault,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "是否记录锁定明细",
    propName: "transLockFlag",
    options: shopIsDefault,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "是否展示",
    propName: "showFlag",
    options: shopIsDefault,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "是否结算",
    propName: "settleFlag",
    options: shopIsDefault,
    placeholder: "请选择",
  },
  {
    selectProps: {},
    label: "是否充值",
    propName: "chargeFlag",
    options: shopIsDefault,
    placeholder: "请选择",
  },
]);
const fieldData = refdata.itemsRef([
{
    label: "交易编码",
    propName: "id",
    placeholder: "请输入交易编码",
    rules: [
      {
        required: true,
        message: "请输入交易编码",
      },
    ],
    span: 12,
  },
  {
    label: "类型名称",
    propName: "name",
    placeholder: "请输入类型名称",
    rules: [
      {
        required: true,
        message: "请输入类型名称",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "平衡标志",
    propName: "balanceDir",
    placeholder: "请选择平衡标志",
    options: balanceDirs,
    rules: [
      {
        required: true,
        message: "请选择平衡标志",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "锁定金额标志",
    propName: "lockBalanceDir",
    placeholder: "请选择锁定金额标志",
    options: balanceDirs,
    rules: [
      {
        required: true,
        message: "请选择锁定金额标志",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "清算类型",
    propName: "clearFlag",
    placeholder: "请选择清算类型",
    options: clearFlags,
    rules: [
      {
        required: true,
        message: "请选择清算类型",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "账单类型",
    propName: "billFlag",
    placeholder: "请选择账单类型",
    options: billFlags,
    rules: [
      {
        required: true,
        message: "请选择账单类型",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "是否记录明细",
    propName: "transAccFlag",
    placeholder: "请选择是否记录明细",
    options: shopIsDefault,
    rules: [
      {
        required: true,
        message: "请选择是否记录明细",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "是否记录锁定明细",
    propName: "transLockFlag",
    placeholder: "请选择是否记录锁定明细",
    options: shopIsDefault,
    rules: [
      {
        required: true,
        message: "请选择是否记录锁定明细",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "是否展示",
    propName: "showFlag",
    placeholder: "请选择是否展示",
    options: shopIsDefault,
    rules: [
      {
        required: true,
        message: "请选择是否展示",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "是否结算",
    propName: "settleFlag",
    placeholder: "请选择是否结算",
    options: shopIsDefault,
    rules: [
      {
        required: true,
        message: "请选择是否结算",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "是否充值",
    propName: "chargeFlag",
    placeholder: "请选择是否充值",
    options: shopIsDefault,
    rules: [
      {
        required: true,
        message: "请选择是否充值",
      },
    ],
    span: 12,
  },
]);


const tableData = ref([] as transDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysTransList<transDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: transDataFace) {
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

function add() {
  fieldData.value.forEach(item => {
        if (item.propName == "id") {
            item.disabled = false
        }
    })
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: transDataFace) {
  fieldData.value.forEach(item => {
        if (item.propName == "id") {
            item.disabled = true
        }
    })
  let { id, name, balanceDir, lockBalanceDir,clearFlag,billFlag,transAccFlag,transLockFlag,showFlag,settleFlag,chargeFlag } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, name, balanceDir, lockBalanceDir,clearFlag,billFlag,transAccFlag,transLockFlag,showFlag,settleFlag,chargeFlag });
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
  dlgVisible.value = false;
}

function editFormChange(queryParams: transDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addType(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editType(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: transDataFace) {
  console.log("row", row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delType(row.id).then(() => {
        message.success("删除成功");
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
        <cu-button name="transType:add" type="primary" @click="add">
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
              name="transType:edit"
              iconName="edit"
              color="blue"
            >
            </cu-button>
            <cu-button
              @click="del(scope)"
              size="small"
              shape="round"
              name="transType:del"
              iconName="del"
              color="red"
            >
            </cu-button>
          </button-grp>
        </template>
      </cu-table>
      <cu-dialog
        width="960px"
        :title="form.operType ? '新增' : '修改'"
        :visible="dlgVisible"
        @ok="handleOk"
        @cancel="handleCancel"
      >
        <cu-form :form-items="fieldData" ref="editForm" :span="24" label-width="150px">
        </cu-form>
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