<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  qrcodeParamsList,
  addQrcodeParams,
  editQrcodeParams,
  delQrcodeParams,
} from "@/api/merchant/qrcodeParams"; //接口
import { QrcodeParamsDataFace } from "@/interface/merchant";
import { message, Modal } from "@/utils/ui";
import { appTypeStr, headNameList } from "@/api/cfg";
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
    width: "200px",
  },
  {
    label: "浏览器头",
    propName: "headName",
    options: headNameList,
  },
  {
    label: "url回调地址",
    propName: "headUrl",
  },
  {
    label: "app类型",
    propName: "type",
    options: appTypeStr,
  },
  {
    label: "更新时间",
    propName: "updTime",
  },
  {
    label: "更新人",
    width: "100px",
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
    label: "浏览器头",
    propName: "headName",
    placeholder: "浏览器头",
    options: headNameList,
  },
  {
    inputProps: {},
    label: "url回调地址",
    propName: "headUrl",
    placeholder: "请填写url回调地址",
  },
  {
    selectProps: {},
    label: "app类型",
    propName: "type",
    placeholder: "app类型",
    options: appTypeStr,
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
  },
  {
    selectProps: {},
    label: "浏览器头",
    propName: "headName",
    placeholder: "请选择浏览器头",
    options: headNameList,
    rules: [
      {
        required: true,
        message: "请选择浏览器头",
      },
    ],
  },
  {
    inputProps: {},
    label: "url回调地址",
    propName: "headUrl",
    placeholder: "请输入url回调地址",
    rules: [
      {
        required: true,
        message: "请填写url回调地址",
      },
    ],
  },
  {
    selectProps: {},
    label: "app类型",
    propName: "type",
    placeholder: "请选择app类型",
    options: appTypeStr,
    rules: [
      {
        required: true,
        message: "请选择app类型",
      },
    ],
  },
]);

const tableData = ref([] as QrcodeParamsDataFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await qrcodeParamsList<QrcodeParamsDataFace>(seach.value, params);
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

function editFormChange(queryParams: QrcodeParamsDataFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.addType) {
    // delete params.id;
    addQrcodeParams(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editQrcodeParams(params.id, params).then((res) => {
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
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.addType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: QrcodeParamsDataFace) {
  let { id, orgCode, headName, headUrl, type } = row;
  fieldData.value.forEach((item) => {
    if (item.propName == "orgCode") {
      item.disabled = true;
    }
  });
  form.value.addType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        id,
        orgCode,
        headName,
        headUrl,
        type,
      });
    }
  });
}

//删除操作
function del(row: QrcodeParamsDataFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delQrcodeParams(row.id).then(() => {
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
      name="tBrowserHeader:query"
    >
      <cu-button name="qrcodeParams:add" type="primary" @click="add">
        新 增
      </cu-button>
    </cu-action>
    <cu-table
      :columns="tableCols"
      actionWidth="180px"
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
            name="qrcodeParams:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="qrcodeParams:del"
            iconName="del"
            color="red"
          >
          </cu-button>
        </button-grp>
      </template>
    </cu-table>
    <cu-dialog
      width="500px"
      :title="form.operType ? '新增' : '修改'"
      :visible="dlgVisible"
      @ok="handleOk"
      @cancel="handleCancel"
    >
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :span="24"
        labelWidth="120px"
      >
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