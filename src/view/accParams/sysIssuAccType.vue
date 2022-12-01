<script lang="ts" setup>
import { onMounted, ref, nextTick } from "vue";
import { refdata } from "@/hooks/refdata";
import { cashFlag } from "@/api/cfg";
import {
  sysIssuAccTypeList,
  addIssuAccType,
  editIssuAccType,
  delIssuAccType,
} from "@/api/account/sysIssuAccType";
import { sysAccTypeList } from "@/api/account/sysAccType";
import { sysIssuAccTypeFace, sysAccTypeFace } from "@/interface/account";
import { message, Modal } from "@/utils/ui";
import jsonTool from "@/utils/jsonTool";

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
    label: "账户类型",
    propName: "accType",
    width: "300px",
  },
  {
    label: "体现标志",
    propName: "cashFlag",
    options: cashFlag,
    width: "150px",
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
    label: "机构",
    orgSelect: {},
    propName: "orgCode",
    placeholder: "请选择机构",
  },
  {
    selectProps: {},
    label: "账户类型",
    propName: "accType",
    placeholder: "请选择账户类型",
  },
  {
    selectProps: {},
    label: "体现标志",
    propName: "cashFlag",
    options: cashFlag,
    placeholder: "请选择体现标志",
  },
]);
const fieldData = refdata.itemsRef([
  {
    label: "机构名称",
    propName: "orgCode",
    placeholder: "请选择机构名称",
    orgSelect: {},
    rules: [
      {
        required: true,
        message: "请选择机构名称",
      },
    ],
  },
  {
    selectProps: {},
    label: "帐户类型",
    propName: "accType",
    placeholder: "请选择帐户类型",
    rules: [
      {
        required: true,
        message: "请选择帐户类型",
      },
    ],
    span: 12,
  },
  {
    selectProps: {},
    label: "体现标志",
    propName: "cashFlag",
    placeholder: "请选择体现标志",
    options: cashFlag,
    rules: [
      {
        required: true,
        message: "请选择体现标志",
      },
    ],
    span: 12,
  },
]);

const tableData = ref([] as sysIssuAccTypeFace[]);
const form = refdata.formOper();
let seach = ref({} as { [key: string]: any });
const editForm = ref<null | HTMLFormElement>(null);
const searchFormItems = jsonTool.arrayToJson(searchFiled.value, "propName");
const tableColsItems = jsonTool.arrayToJson(tableCols.value, "propName");
const fieldItems = jsonTool.arrayToJson(fieldData.value, "propName");

async function getTableData() {
  loading.value = true;
  let { pageSize, current } = pageOptions;
  let params = { pageSize, page: current };
  let data = await sysIssuAccTypeList<sysIssuAccTypeFace>(seach.value, params);
  tableData.value = data.rows;
  pageOptions.total = data.total;
  loading.value = false;
}

function searchChange(searchParams: sysIssuAccTypeFace) {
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
        if (item.propName == "orgCode") {
            item.disabled = false
        }
    })
  if (editForm.value) {
    editForm.value.resetForm();
  }
  form.value.operType = true;
  dlgVisible.value = true;
}

function edit(row: sysIssuAccTypeFace) {
  fieldData.value.forEach(item => {
        if (item.propName == "orgCode") {
            item.disabled = true
        }
    })
  let { id, orgCode, accType, cashFlag } = row;
  form.value.operType = false;
  dlgVisible.value = true;
  nextTick(() => {
    if (editForm.value) {
      editForm.value.setFormVal({ id, orgCode, accType, cashFlag });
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

function editFormChange(queryParams: sysIssuAccTypeFace) {
  if (!queryParams) {
    return;
  }
  let params = Object.assign(queryParams, form.value);
  if (form.value.operType) {
    // delete params.id;
    addIssuAccType(params).then((res) => {
      dlgVisible.value = false;
      message.success("新增成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  } else {
    editIssuAccType(params.id, params).then((res) => {
      dlgVisible.value = false;
      message.success("修改成功");
      setTimeout(() => {
        getTableData();
      }, 1000);
    });
  }
}

//删除操作
function del(row: sysIssuAccTypeFace) {
  console.log("row", row);
  Modal.confirm({
    title: "确定删除操作？",
    onOk() {
      delIssuAccType(row.id).then(() => {
        message.success("删除成功");
        setTimeout(() => {
          getTableData();
        }, 1000);
      });
    },
    onCancel() {},
  });
}

async function getAccType() {
  const acctype = await sysAccTypeList<sysAccTypeFace>(
    {},
    {
      page: 1,
      pageSize: 99,
    }
  );
  searchFormItems.accType.options = tableColsItems.accType.options = fieldItems.accType.options = acctype.rows.map((item) => {
    return {
      label: item.name,
      value: item.id,
    };
  });
}

onMounted(() => {
  getAccType();
});
</script>


<template>
  <div>
    <cu-action
      :form-items="searchFiled"
      @search="searchChange"
      ref="searchForm"
    >
      <cu-button name="sysIssuAccType:add" type="primary" @click="add">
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
            name="sysIssuAccType:edit"
            iconName="edit"
            color="blue"
          >
          </cu-button>
          <cu-button
            @click="del(scope)"
            size="small"
            shape="round"
            name="sysIssuAccType:del"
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
