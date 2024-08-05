<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import {
  getReduceInfo,
  addReduce,
  editReduce,
  delReduce,
  getMktActInfo,
} from "@/api/mktAct/mktAct";
import { ReduceFace, MktActInfoFace } from "@/interface/mktAct";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";
import { refdata } from "@/hooks/refdata";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
  {
    label: "活动名称",
    propName: "actId",
  },
  {
    label: "概率值",
    propName: "probability",
  },
  {
    label: "最小立减金额",
    propName: "minReduAmt",
  },
  {
    label: "最大立减金额",
    propName: "maxReduAmt",
  },
]);
const fieldData = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    placeholder: "请选择活动名称",
    span: 24,
    rules: [
      {
        required: true,
        message: "请选择活动名称",
      },
    ],
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最小立减金额",
    propName: "minReduAmt",
    placeholder: "最小立减金额",
    rules: [
      {
        required: true,
        message: "请输入最小立减金额",
      },
    ],
    span: 24,
  },
  {
    numberProps: {
      min: 0,
    },
    label: "最大立减金额",
    propName: "maxReduAmt",
    placeholder: "最大立减金额",
    rules: [
      {
        required: true,
        message: "请输入最大立减金额",
      },
    ],
    span: 24,
  },
  {
    numberProps: {
      max: 1,
      min: 0.0001,
      step: 0.0001,
      precision: 4,
    },
    label: "概率",
    propName: "probability",
    placeholder: "请输入概率",
    rules: [
      {
        required: true,
        message: "请输入概率",
      },
    ],
    span: 24,
  },
]);
const searchFiled = refdata.itemsRef([
  {
    selectProps: {},
    label: "活动名称",
    propName: "actId",
    placeholder: "请选择活动名称",
  },
]);

const tableData = ref([] as ReduceFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const fieldItems = jsonTool.arrayToJson(fieldData.value, "propName");
const searchItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableItems = jsonTool.arrayToJson(tableCols.value, "propName");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await getReduceInfo<ReduceFace>(seach.value, params);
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

/**
 * 获取数据相关
 * end
 * 浮窗提交和取消操作
 * start
 */

function editFormChange(queryParams: ReduceFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    delete params.id;
    addReduce(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editReduce(params, params.id).then((res) => {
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
    if (item.propName == "actId") {
      item.disabled = false;
    }
  });
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}
//修改
async function edit(row: ReduceFace) {
  fieldData.value.forEach((item) => {
    if (item.propName == "actId") {
      item.disabled = true;
    }
  });
  let { id, actId, minReduAmt, maxReduAmt, probability } = row;
  form.value = {
    operType: false,
    id,
  };
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({
        actId,
        minReduAmt,
        maxReduAmt,
        probability,
      });
    }
  });
}
//删除操作
function del(row: ReduceFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delReduce(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

async function getOptions() {
  //获取活动表
  const options = await getMktActInfo<MktActInfoFace>(
    {},
    { page: 1, pageSize: 99 }
  );
  fieldItems.actId.options =
    searchItems.actId.options =
    tableItems.actId.options =
      options.rows.map((item) => {
        return {
          label: item.actName,
          value: item.actId,
        };
      });
}

onMounted(() => {
  getOptions();
});
</script>

<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      name="mktRandomRedu:query"
    >
      <cu-button name="reduce:add" type="primary" icon="plus" @click="add"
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
    >
      <template #action="{ scope }">
        <button-grp>
          <cu-button
            iconName="edit"
            @click="edit(scope)"
            shape="round"
            size="small"
            name="reduce:edit"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="reduce:del"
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
      <cu-form
        :form-items="fieldData"
        ref="editForm"
        :inline="true"
        label-width="120px"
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
