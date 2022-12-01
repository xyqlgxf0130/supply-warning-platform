<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { accProperty, accSeries } from "@/api/cfg";
import {
  sysAccTypeList,
  addAccType,
  editAccType,
  delAccType,
} from "@/api/account/sysAccType";
import { sysAccTypeFace } from "@/interface/account";
import { message, Modal } from "@/utils/ui";

const loading = ref(false);
const dlgVisible = ref(false);
const pageOptions = refdata.pageOptions();
const tableCols = refdata.columnsRef([
{
    label: "账户编码",
    propName: "id",
    width: "150px",
  },
  {
    label: "账户名称",
    propName: "name",
    width: "300px",
  },
  {
    label: "资金属性",
    propName: "property",
    options: accProperty,
    width: "100px",
  },
  {
    label: "账户系列",
    propName: "series",
    options: accSeries,
    width: "100px",
  },
  {
    label: "更新人",
    propName: "updName",
    width: "100px",
  },
  {
    label: "更新时间",
    propName: "updTime",
    width: "180px",
  },
]);
const searchFiled = refdata.itemsRef([
  {
    inputProps: {},
    label: "账户名称",
    propName: "name",
    placeholder: "请填写账户名称",
  },
  {
    selectProps: {},
    label: "资金属性",
    propName: "property",
    options: accProperty,
    placeholder: "请选择资金属性",
  },
  {
    selectProps: {},
    label: "账户系列",
    propName: "series",
    options: accSeries,
    placeholder: "请选择账户系列",
  },
]);
const fieldData = refdata.itemsRef([
{
    label: "帐户编码",
    propName: "id",
    placeholder: "请输入帐户编码",
    rules: [
      {
        required: true,
        message: "请输入帐户编码",
      },
    ],
    span: 12,
  },
  {
    label: "帐户名称",
    propName: "name",
    placeholder: "请输入帐户名称",
    rules: [
      {
        required: true,
        message: "请输入帐户名称",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "资金属性",
    propName: "property",
    placeholder: "请选择资金属性",
    options: accProperty,
    rules: [
      {
        required: true,
        message: "请选择资金属性",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "账户系列",
    propName: "series",
    placeholder: "请选择账户系列",
    options: accSeries,
    rules: [
      {
        required: true,
        message: "请选择账户系列",
      },
    ],
    span: 12,
  },
]);

const tableData = ref([] as sysAccTypeFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysAccTypeList<sysAccTypeFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: sysAccTypeFace) {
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

function edit(row: sysAccTypeFace) {
  fieldData.value.forEach(item => {
        if (item.propName == "id") {
            item.disabled = true
        }
    })
  let { id, name, property, series } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, name, property, series });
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

function editFormChange(queryParams: sysAccTypeFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addAccType(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editAccType(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: sysAccTypeFace) {
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delAccType(row.id).then(() => {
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
      <cu-button name="sysAccType:add" type="primary" @click="add">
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
            name="sysAccType:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysAccType:del"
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