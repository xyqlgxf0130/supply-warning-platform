<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { appTypeStr } from "@/api/cfg";
import { wxAppList, addWxApp, editWxApp, delWxApp } from "@/api/merchant/wxApp";
import { wxAppDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "应用程序id",
    propName: "appId",
  },
  {
    label: "应用程序密钥",
    propName: "appSecret",
  },
  {
    label: "类型",
    propName: "appType",
    options: appTypeStr,
  },
  {
    label: "注释",
    propName: "appDesc",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "类型",
    propName: "appType",
    options: appTypeStr,
    placeholder: "请选择类型",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "应用程序id",
    propName: "appId",
    placeholder: "请输入程序id",
    rules: [
      {
        required: true,
        message: "请输入程序id",
      },
    ],
    span: 12,
  },
  {
    label: "应用程序密钥",
    propName: "appSecret",
    placeholder: "请输入程序密钥",
    rules: [
      {
        required: true,
        message: "请输入程序密钥",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "类型",
    propName: "appType",
    placeholder: "请选择",
    options: appTypeStr,
    rules: [
      {
        required: true,
        message: "请选择类型",
      },
    ],
    span: 12,
  },
  {
    label: "注释",
    propName: "appDesc",
    placeholder: "请输入注释",
    span: 12,
  },
]);

const tableData = ref([] as wxAppDataFace[]);
let seach = ref({} as { [key: string]: any });
const form = refdata.formOper();
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await wxAppList<wxAppDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: wxAppDataFace) {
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

function edit(row: wxAppDataFace) {
  let { appId, appSecret, appType, appDesc } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        appId,
        appSecret,
        appType,
        appDesc,
      });
    }
  });
}

function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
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

function editFormChange(queryParams: wxAppDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addWxApp(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editWxApp(params.appId, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: wxAppDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delWxApp(row.appId).then(() => {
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
      <cu-button name="wxApp:add" type="primary" @click="add"> 新 增 </cu-button>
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
            name="wxApp:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="wxApp:del"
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
      <cu-form :form-items="fieldData" ref="editForm" :span="24" labelWidth="120px"> </cu-form>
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