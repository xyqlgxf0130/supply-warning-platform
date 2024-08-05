<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getFeeTypeList,
  addFeeType,
  editFeeType,
  deleteFeeType,
  uploadImage,
} from "@/api/merchant/feeType";
import { FeeTypeDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { openType } from "@/api/cfg";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    wdith: "400px",
  },
  {
    label: "类型名称",
    propName: "feeTypeCode",
    propCode: "feeTypeName",
  },
  //   {
  //     label: "图标",
  //     propName: "urlPath",
  //   },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    propName: "updName",
  },
]);

const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "类型名称",
    propName: "feeTypeName",
    placeholder: "请输入类型名称",
    rules: [
      {
        required: true,
        message: "请填写类型名称",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "类型编号",
    propName: "feeTypeCode",
    placeholder: "请输入类型编号",
    rules: [
      {
        required: true,
        message: "请填写类型编号",
      },
    ],
    span: 24,
  },
  //   {
  //     uploadProps: {
  //       uploadMethod: uploadImage,
  //       listType: "picture-card",
  //       showFileList: true,
  //       maxCount: 1,
  //     },
  //     label: "图片",
  //     propName: "urlPath",
  //     placeholder: "请选择图片",
  //     span: 24,
  //   },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "机构",
  },
  {
    inputProps: {},
    label: "类型名称",
    propName: "feeTypeName",
    placeholder: "请填写类型名称",
  },
  {
    inputProps: {},
    label: "类型编号",
    propName: "feeTypeCode",
    placeholder: "请填写类型编号",
  },
]);
const tableData = ref([] as FeeTypeDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getFeeTypeList<FeeTypeDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}
function searchChange(searchParams: object) {
  if (searchParams) {
    // 执行查询
    seach.value = searchParams;
  } else {
    // 执行了重置，一般默认重新请求整个不带参数的列表
    seach.value = {};
  }
  pageOptions.current = 1;
  getTableData();
}

function editFormChange(queryParams: FeeTypeDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);

  if (form.value.operType) {
    delete params.id;
    addFeeType(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editFeeType(params, params.id).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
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

/**
 * 浮窗提交和取消操作
 * end
 * 浮窗相关操作
 * start
 */
function add() {
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: FeeTypeDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, feeTypeName, feeTypeCode, urlPath } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;

  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        orgCode,
        feeTypeName,
        feeTypeCode,
        urlPath,
      });
    }
  });
}
//删除操作
function del(row: FeeTypeDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      deleteFeeType(row.id).then(() => {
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
      name="feeType:query"
    >
      <cu-button name="feeType:add" type="primary" icon="plus" @click="add"
        >新增</cu-button
      >
    </cu-action>

    <cu-table
      :columns="tableCols"
      :data-list="tableData"
      :pagination="pageOptions"
      :loading="loading"
      @pagechange="getTableData"
      :scroll="{ x: 4000 }"
      actionWidth="160px"
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            iconName="edit"
            @click="edit(scope)"
            shape="round"
            size="small"
            name="feeType:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="feeType:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
      width="500px"
    >
      <cu-form :form-items="fieldData" ref="editForm" label-width="120px">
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
