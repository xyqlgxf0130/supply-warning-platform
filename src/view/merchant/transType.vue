<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { balanceDirs,clearFlags,billFlags } from "@/api/cfg";
import {
  sysTransList,
  addType,
  editType,
  delType,
} from "@/api/merchant/transType";
import { transDataFace } from "@/interface/merchant";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "类型名称",
    propName: "name",
    width: "300px",
  },
  {
    label: "平衡方向",
    propName: "balanceDir",
    options: balanceDirs,
    width: "100px",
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
    label: "平衡方向",
    propName: "balanceDir",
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
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
</script>


<template>
    <div>
      <cu-action
        :form-items="searchFiled"
        @search="searchChange"
        ref="searchForm"
      >
        <cu-button name="notice:add" type="primary" @click="add">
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
              name="notice:edit"
              iconName="edit"
              color="blue"
            >
            </cu-button>
            <cu-button
              @click="del(scope)"
              size="small"
              shape="round"
              name="notice:del"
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
        <cu-form :form-items="fieldData" ref="editForm" :span="24">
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