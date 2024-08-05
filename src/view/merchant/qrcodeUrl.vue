<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { qrcodeTypeStr } from "@/api/cfg";
import {
  qrcodeUrlList,
  addQrcodeUrl,
  editQrcodeUrl,
  delQrcodeUrl,
} from "@/api/merchant/qrcodeUrl";
import { QrcodeUrlDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "机构",
    propName: "orgCode",
    propCode: "orgName",
    width: "200px",
  },
  {
    label: "二维码类型",
    propName: "type",
    key: "type",
    options: qrcodeTypeStr,
  },
  {
    label: "二维码url地址",
    propName: "qrcodeUrl",
    overflow: true,
  },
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
    selectProps: {},
    label: "二维码类型",
    propName: "type",
    placeholder: "请选择二维码类型",
    options: qrcodeTypeStr,
    rules: [
      {
        required: true,
        message: "请选择二维码类型",
      },
    ],
    span: 24,
  },
  {
    inputProps: {},
    label: "url地址",
    propName: "qrcodeUrl",
    placeholder: "请输入二维码url地址",
    rules: [
      {
        required: true,
        message: "请输入二维码url地址",
      },
    ],
    span: 24,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    label: "机构名称",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构名称",
  },
  {
    selectProps: {},
    label: "二维码类型",
    propName: "type",
    placeholder: "请选择二维码类型",
    options: qrcodeTypeStr,
  },
]);

const tableData = ref([] as QrcodeUrlDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await qrcodeUrlList<QrcodeUrlDataFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: QrcodeUrlDataFace) {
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
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: QrcodeUrlDataFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  let { id, orgCode, qrcodeUrl, type } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ orgCode, qrcodeUrl, type });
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

function editFormChange(queryParams: QrcodeUrlDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addQrcodeUrl(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editQrcodeUrl(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: QrcodeUrlDataFace) {
  console.log("row", row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delQrcodeUrl(row.id).then(() => {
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
      name="tQrcodeUrl:query"
    >
      <cu-button name="qrcodeUrl:add" type="primary" @click="add">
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
            name="qrcodeUrl:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="qrcodeUrl:del"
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
