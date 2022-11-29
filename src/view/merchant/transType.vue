<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { openType } from "@/api/cfg";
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
const searchFiled = refdata.itemsRef([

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